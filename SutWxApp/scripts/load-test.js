/**
 * 文件名: load-test.js
 * 版本号: 3.5.19
 * 更新日期: 2026-11-23
 * 描述: staging 负载与缓存演练（QA-009）。纯 Node 无外部依赖，并发请求指定端点，
 *       统计状态码、延迟、缓存头与 X-RateLimit-* 行为，输出 JSON 基线报告。
 *
 * 用法：node scripts/load-test.js --base-url=https://staging.example.com
 *         [--requests=200] [--concurrency=10] [--path=/api/health]
 *         [--output=reports/load-baseline.json]
 *
 * 注意：仅做测量，不修改服务端状态；请在 staging 执行，勿对生产压测。
 */

const fs = require("fs");
const http = require("http");
const https = require("https");

function parseArgs(argv) {
  const args = { baseUrl: "", requests: 200, concurrency: 10, targetPath: "/api/health", output: "" };
  for (const item of argv) {
    if (!item.startsWith("--")) continue;
    const [key, ...rest] = item.slice(2).split("=");
    const value = rest.join("=");
    if (key === "base-url") args.baseUrl = value.replace(/\/$/, "");
    else if (key === "requests") args.requests = Math.max(1, Number(value) || 200);
    else if (key === "concurrency") args.concurrency = Math.max(1, Number(value) || 10);
    else if (key === "path") args.targetPath = value;
    else if (key === "output") args.output = value;
  }
  return args;
}

function requestOnce(url) {
  return new Promise((resolve) => {
    const started = Date.now();
    const client = url.startsWith("https:") ? https : http;
    const req = client.get(url, { timeout: 10000 }, (res) => {
      let bytes = 0;
      res.on("data", (chunk) => { bytes += chunk.length; });
      res.on("end", () => {
        resolve({
          status: res.statusCode || 0,
          ms: Date.now() - started,
          bytes,
          rateLimit: {
            limit: res.headers["x-ratelimit-limit"] || null,
            remaining: res.headers["x-ratelimit-remaining"] || null,
            reset: res.headers["x-ratelimit-reset"] || null,
          },
          cacheControl: res.headers["cache-control"] || null,
        });
      });
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", (err) => {
      resolve({ status: 0, ms: Date.now() - started, bytes: 0, error: err.message, rateLimit: {}, cacheControl: null });
    });
  });
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const index = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[index];
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.baseUrl) {
    console.error("缺少 --base-url，示例：node scripts/load-test.js --base-url=https://staging.example.com");
    process.exit(2);
  }
  const url = args.baseUrl + args.targetPath;
  const queue = Array.from({ length: args.requests }, () => url);
  const results = [];

  async function worker() {
    while (queue.length) {
      const current = queue.shift();
      if (current) results.push(await requestOnce(current));
    }
  }

  const started = Date.now();
  await Promise.all(Array.from({ length: Math.min(args.concurrency, args.requests) }, worker));

  const elapsedMs = Date.now() - started;
  const latencies = results.map((r) => r.ms).sort((a, b) => a - b);
  const statuses = {};
  const rateLimitSamples = [];
  const cacheControls = new Set();
  for (const r of results) {
    statuses[r.status] = (statuses[r.status] || 0) + 1;
    if (r.rateLimit && r.rateLimit.limit != null) rateLimitSamples.push(r.rateLimit);
    if (r.cacheControl) cacheControls.add(r.cacheControl);
  }

  const report = {
    generatedAt: new Date().toISOString(),
    target: url,
    config: { requests: args.requests, concurrency: args.concurrency },
    summary: {
      elapsedMs,
      requestsPerSecond: Number(((args.requests / elapsedMs) * 1000).toFixed(2)),
      statusCodes: statuses,
      latencyMs: {
        min: latencies[0] || 0,
        p50: percentile(latencies, 50),
        p95: percentile(latencies, 95),
        p99: percentile(latencies, 99),
        max: latencies[latencies.length - 1] || 0,
      },
      rateLimit: {
        headerPresent: rateLimitSamples.length > 0,
        sampleLimit: rateLimitSamples[0] ? rateLimitSamples[0].limit : null,
        throttled: (statuses[429] || 0),
      },
      cacheControlValues: [...cacheControls],
    },
    notes: "缓存命中率需在服务端统计；本脚本记录 Cache-Control 响应头作为基线证据。",
  };

  const text = JSON.stringify(report, null, 2);
  console.log(text);
  if (args.output) {
    fs.mkdirSync(require("path").dirname(args.output), { recursive: true });
    fs.writeFileSync(args.output, text, "utf8");
    console.error(`报告已写入 ${args.output}`);
  }
  // 存在网络错误或非 2xx 时以非 0 退出，便于 CI 发现问题
  const hasFailure = Object.entries(statuses).some(([code]) => Number(code) === 0 || Number(code) >= 400);
  if (hasFailure) process.exit(1);
}

main().catch((err) => {
  console.error(`演练异常：${err && err.message}`);
  process.exit(2);
});
