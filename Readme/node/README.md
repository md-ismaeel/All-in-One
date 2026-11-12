# Node.js + Express.js Backend Engineering Practice Guide

> A complete learning roadmap + practice notebook + project guide + interview-prep document.
> **Path:** Beginner → Intermediate → Advanced → Production → Backend Engineer.
> **Style:** Code first. Build things. Break things. Fix them.

**Baseline versions (adjust to current LTS):** Node.js 24 LTS · Express 5 · PostgreSQL 16+ · Redis 7+ · ES Modules everywhere.

---

## Table of Contents

1. [Learning Philosophy & How to Use This Repo](#1-learning-philosophy--how-to-use-this-repo)
2. [Prerequisites & Repository Layout](#2-prerequisites--repository-layout)
3. [Node.js Fundamentals](#3-nodejs-fundamentals)
4. [Environment Setup](#4-nodejs-environment-setup)
5. [Core Modules](#5-nodejs-core-modules)
6. [Asynchronous Node.js](#6-asynchronous-nodejs)
7. [Modules & Project Architecture](#7-modules-and-project-architecture)
8. [HTTP Fundamentals](#8-http-fundamentals)
9. [Express Fundamentals](#9-expressjs-fundamentals)
10. [Express Middleware](#10-express-middleware)
11. [REST API Development](#11-rest-api-development)
12. [Database Integration](#12-database-integration)
13. [ORMs & Query Builders](#13-orm--query-builders)
14. [Authentication](#14-authentication)
15. [Authorization](#15-authorization)
16. [Security](#16-security)
17. [Validation](#17-validation)
18. [Error Handling](#18-error-handling)
19. [Logging](#19-logging)
20. [Testing](#20-testing)
21. [API Documentation](#21-api-documentation)
22. [File Uploads](#22-file-uploads)
23. [Email & Background Jobs](#23-email-and-background-jobs)
24. [Redis](#24-redis)
25. [Real-Time Backend](#25-real-time-backend)
26. [Performance Optimization](#26-performance-optimization)
27. [Streams](#27-streams)
28. [Scalability](#28-scalability)
29. [System Design](#29-system-design)
30. [Payments](#30-payments)
31. [Multi-Tenant SaaS](#31-multi-tenant-saas)
32. [Docker](#32-docker)
33. [CI/CD](#33-cicd)
34. [Cloud Deployment (AWS)](#34-cloud-deployment-aws)
35. [Observability](#35-observability)
36. [Production Architecture](#36-production-architecture)
37. [Code Quality](#37-code-quality)
38. [Advanced Node.js](#38-advanced-nodejs)
39. [Backend Design Patterns](#39-backend-design-patterns)
40. [Microservices](#40-microservices)
41. [Practical Projects](#41-practical-projects)
42. [Practice Exercises (100+)](#42-practice-exercises)
43. [Debugging Practice](#43-debugging-practice)
44. [Interview Preparation](#44-interview-preparation)
45. [Backend Engineer Checklist](#45-backend-engineer-checklist)
46. [12-Week Roadmap](#46-12-week-learning-roadmap)
47. [Daily Practice Template](#47-daily-practice-template)
48. [Concept Notes Template](#48-backend-engineering-notes-template)
49. [Final Capstone Project](#49-final-capstone-project)
50. [Final Notes](#50-final-notes)

---

# 1. Learning Philosophy & How to Use This Repo

## The loop

```mermaid
flowchart LR
  A[Read concept] --> B[Run the example]
  B --> C[Break it on purpose]
  C --> D[Do the exercise]
  D --> E[Write notes in your own words]
  E --> F[Apply in a project]
  F --> A
```

## Rules

1. **Type every example.** Never paste and move on.
2. **Break things deliberately.** Remove an `await`, send bad JSON, kill the DB. Observe.
3. **Ask "why" at the internals level.** What does the event loop do here? What does Postgres do with this query?
4. **Every topic ends with something running**: a script, an endpoint, a test.
5. **Do not adopt a tool before you feel the problem it solves.** (Redis before you have a slow read. Queues before you have a slow side-effect. Microservices almost never early.)
6. **Security, tests, and logging are not "later" topics.** Introduce them from week 3 onward.

## Topic format used throughout

| Block         | Meaning                        |
| ------------- | ------------------------------ |
| **What**      | Definition                     |
| **Why**       | The problem it solves          |
| **How**       | Internals / mechanics          |
| **Example**   | Runnable code                  |
| **Exercise**  | Hands-on task                  |
| **Mistakes**  | Common pitfalls                |
| **Use case**  | Where it appears in production |
| **Interview** | Questions worth knowing        |

---

# 2. Prerequisites & Repository Layout

**You should know:** variables, functions, arrays/objects, destructuring, spread, arrow functions, classes, closures, `this`, template literals, array methods (`map/filter/reduce`), basic Git, and basic terminal usage.

**JavaScript self-check (do these in under 30 minutes, without Googling):**

```js
// 1. What does this print and why?
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
// 2. Implement debounce(fn, ms)
// 3. Flatten [1,[2,[3,[4]]]] without .flat()
// 4. Explain: const a = {x:1}; const b = a; b.x = 2; console.log(a.x)
// 5. Write a class with a private field (#) and a static method
```

**Suggested study repository:**

```text
backend-mastery/
├── README.md                  # this file
├── notes/                     # daily + concept notes (templates in §47, §48)
├── 01-node-fundamentals/
├── 02-async/
├── 03-http-express/
├── 04-databases/
├── 05-auth-security/
├── 06-testing/
├── 07-infra-docker-ci/
├── projects/
│   ├── 01-cli-notes/
│   ├── ...
│   └── capstone/
└── exercises/
```

---

# 3. Node.js Fundamentals

## 3.1 What is Node.js?

**What:** A JavaScript _runtime_ built on Chrome's **V8** engine plus **libuv** (async I/O) and a standard library (`fs`, `http`, ...). It lets JavaScript run outside the browser.

**Why it matters:** One language across stack, excellent for I/O-heavy workloads (APIs, proxies, real-time), huge ecosystem (npm).

## 3.2 Architecture

```mermaid
flowchart TB
  subgraph Node["Node.js Process"]
    JS["Your JS code"] --> V8["V8: parses, JITs, runs JS, GC"]
    V8 <--> Bindings["Node C++ bindings / APIs"]
    Bindings --> LIBUV["libuv: event loop + thread pool + OS async I/O"]
  end
  LIBUV --> OS["OS: sockets, epoll/kqueue/IOCP, file system"]
  LIBUV --> TP["Thread pool (default 4): fs, dns.lookup, crypto, zlib"]
```

| Component        | Role                                                                          |
| ---------------- | ----------------------------------------------------------------------------- |
| **V8**           | Compiles JS to machine code (JIT), manages heap, garbage collection           |
| **libuv**        | Event loop, async network I/O (OS-level), thread pool for blocking operations |
| **Bindings**     | C++ glue exposing OS functionality to JS                                      |
| **Core modules** | `fs`, `net`, `http`, `stream`, ...                                            |

## 3.3 Runtime vs Browser JavaScript

|         | Browser                | Node.js                                                |
| ------- | ---------------------- | ------------------------------------------------------ |
| Globals | `window`, `document`   | `globalThis`, `process`, `Buffer`                      |
| APIs    | DOM, `fetch`, Web APIs | `fs`, `http`, `child_process` (also `fetch` since v18) |
| Modules | ESM                    | CommonJS + ESM                                         |
| Sandbox | Strong                 | Full OS access (your responsibility!)                  |

## 3.4 Event-driven, non-blocking, single-threaded model

- **Single-threaded JS execution:** one call stack runs your JavaScript.
- **Non-blocking I/O:** when you call `fs.readFile`, Node delegates the work and continues. When done, a callback is queued.
- **Event-driven:** things happen in response to events (request received, file read, timer fired).

> "Single-threaded" refers to _your JS_. Node internally uses threads (libuv pool, V8 GC threads).

## 3.5 The Event Loop

```mermaid
flowchart TB
  S([Start]) --> T["timers: setTimeout / setInterval callbacks"]
  T --> P["pending callbacks"]
  P --> I["idle, prepare (internal)"]
  I --> PO["poll: retrieve new I/O events, run I/O callbacks"]
  PO --> C["check: setImmediate callbacks"]
  C --> CL["close callbacks: socket.on('close')"]
  CL --> T
  M["Between EVERY phase callback: process.nextTick queue, then Promise microtask queue"] -.-> T
```

**Key terms**

| Term                           | Meaning                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------- |
| **Call stack**                 | Where currently executing functions live (LIFO)                                               |
| **Callback (macrotask) queue** | Callbacks from timers, I/O, `setImmediate`                                                    |
| **Microtask queue**            | Promise `.then/.catch`, `queueMicrotask`; runs after current operation, before next macrotask |
| **`process.nextTick` queue**   | Runs even before promise microtasks                                                           |

**Order of execution experiment:**

```js
// order.js
console.log("1 sync");
setTimeout(() => console.log("6 timeout"), 0);
setImmediate(() => console.log("7 immediate"));
Promise.resolve().then(() => console.log("4 promise"));
process.nextTick(() => console.log("3 nextTick"));
queueMicrotask(() => console.log("5 microtask"));
console.log("2 sync");
```

Expected: `1, 2, 3, 4, 5, 6, 7` (timeout vs immediate order is not guaranteed from the main module; inside an I/O callback `setImmediate` is always first).

## 3.6 Process vs Thread, CPU-bound vs I/O-bound

|               | Process                    | Thread                |
| ------------- | -------------------------- | --------------------- |
| Memory        | Isolated                   | Shared within process |
| Creation cost | Higher                     | Lower                 |
| Node tools    | `child_process`, `cluster` | `worker_threads`      |

| Workload      | Examples                                       | Node fit                                             |
| ------------- | ---------------------------------------------- | ---------------------------------------------------- |
| **I/O-bound** | DB queries, HTTP calls, file reads             | Excellent                                            |
| **CPU-bound** | Image resize, hashing, big JSON transforms, ML | Poor on main thread → use workers / separate service |

**Block the event loop demonstration:**

```js
import http from "node:http";
http
  .createServer((req, res) => {
    if (req.url === "/block") {
      const end = Date.now() + 5000;
      while (Date.now() < end) {}
    }
    res.end("ok");
  })
  .listen(3000);
// Hit /block, then in another tab hit / : it hangs. Why?
```

## 3.7 Advantages & Limitations

| Advantages                     | Limitations                                         |
| ------------------------------ | --------------------------------------------------- |
| Fast for concurrent I/O        | CPU-heavy tasks block the loop                      |
| One language front + back      | Callback/async complexity if misused                |
| Massive ecosystem              | Dependency quality & supply-chain risk              |
| Great for real-time, streaming | Weaker built-in structure (you design architecture) |

**Exercise 3.A:** Predict output, then run `order.js`. Add `fs.readFile(__filename, cb)` with a `setImmediate` and `setTimeout` inside the callback. Explain results.
**Common mistakes:** thinking Node "is multi-threaded for requests"; running sync crypto/JSON.parse on huge payloads in handlers.
**Interview:** _Explain the event loop. Why can one thread serve thousands of connections?_

---

# 4. Node.js Environment Setup

## 4.1 Install & version management

```bash
# Recommended: a version manager
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash   # macOS/Linux
nvm install --lts && nvm use --lts && nvm alias default 'lts/*'
node -v && npm -v

# Alternatives: fnm, volta (Windows: nvm-windows, fnm)
echo "24" > .nvmrc   # pin per project
```

Use **LTS (even-numbered)** versions for production.

## 4.2 npm, npx, package.json

```bash
mkdir api && cd api
npm init -y
npm i express
npm i -D eslint prettier vitest
npx eslint --init       # npx runs a package binary without global install
```

```json
{
  "name": "api",
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js",
    "test": "vitest run",
    "lint": "eslint .",
    "format": "prettier --write ."
  },
  "dependencies": {},
  "devDependencies": {}
}
```

| File / Concept                 | Notes                                                    |
| ------------------------------ | -------------------------------------------------------- |
| `package-lock.json`            | Exact resolved tree. **Commit it.** Use `npm ci` in CI.  |
| `node_modules/`                | Never commit.                                            |
| `dependencies`                 | Needed at runtime                                        |
| `devDependencies`              | Tests, linters, build tools                              |
| **SemVer** `MAJOR.MINOR.PATCH` | `^1.4.2` = `>=1.4.2 <2.0.0`; `~1.4.2` = `>=1.4.2 <1.5.0` |

## 4.3 Useful commands

```bash
npm install <pkg>        # add dependency
npm i -D <pkg>           # dev dependency
npm uninstall <pkg>
npm update               # within semver ranges
npm outdated             # see what's behind
npm ci                   # clean, reproducible install (CI/Docker)
npm audit                # known vulnerabilities
npm audit fix
npm ls --depth=0
npm run <script>
npx npm-check-updates -u # bump ranges (review changes!)
```

## 4.4 `.gitignore` and environment variables

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
*.log
.DS_Store
```

```ini
# .env.example (commit this, never .env)
NODE_ENV=development
PORT=3000
DATABASE_URL=postgres://app:app@localhost:5432/app
REDIS_URL=redis://localhost:6379
JWT_ACCESS_SECRET=change-me
```

Node 20+ supports `node --env-file=.env`. Validate env at startup (see §17).

**Best practices:** pin Node version, commit lockfile, review new dependencies (maintenance, downloads, deps count), run `npm audit` in CI, avoid `npm i -g` for project tools.

**Exercise 4.A:** Create a project, add 2 deps + 2 dev deps, write 4 scripts, pin Node via `.nvmrc`, and deliberately install a package with a `^` range then inspect the lockfile diff.
**Mistake:** committing `.env`; using `npm install` instead of `npm ci` in CI.

---

# 5. Node.js Core Modules

## 5.1 `fs`

```text
Purpose: file system access
Important APIs: fs/promises readFile, writeFile, appendFile, readdir, stat, mkdir, rm, createReadStream/createWriteStream
Real-world: config loading, uploads, log files, report generation
```

```js
import { readFile, writeFile, readdir, stat, mkdir } from "node:fs/promises";
await mkdir("./tmp", { recursive: true });
await writeFile("./tmp/a.json", JSON.stringify({ hi: 1 }));
console.log(JSON.parse(await readFile("./tmp/a.json", "utf8")));
for (const f of await readdir("./tmp"))
  console.log(f, (await stat(`./tmp/${f}`)).size);
```

**Practice:** Recursively list a directory and print total size per extension. Never use `readFileSync` in request handlers.

## 5.2 `path`

```text
Purpose: safe path manipulation across OSes
APIs: join, resolve, basename, dirname, extname, parse, relative
Real-world: building upload paths, preventing path traversal
```

```js
import path from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url)); // ESM has no __dirname (Node 21+: import.meta.dirname)
const safe = path.join(__dirname, "uploads", path.basename(userFilename)); // basename blocks ../
```

**Practice:** Write `resolveInside(base, userPath)` that throws if the result escapes `base`.

## 5.3 `http`

```text
Purpose: low-level HTTP server/client (what Express builds on)
APIs: createServer, req.method/url/headers, res.writeHead/end, http.request
Real-world: health endpoints, proxies, understanding frameworks
```

```js
import http from "node:http";
http
  .createServer((req, res) => {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ status: "ok" }));
    }
    res.writeHead(404).end();
  })
  .listen(3000);
```

**Practice:** Build a server that routes `/`, `/time`, `/echo` (POST JSON) with no framework.

## 5.4 `url`

```js
const u = new URL("https://x.com/search?q=node&page=2");
u.searchParams.get("q"); // 'node'
u.searchParams.set("page", "3");
```

**Use case:** parsing query strings, building redirect URLs, validating callback URLs (SSRF/open-redirect defense). **Practice:** write `withParams(url, obj)`.

## 5.5 `events`

```js
import { EventEmitter, once } from "node:events";
class OrderBus extends EventEmitter {}
const bus = new OrderBus();
bus.on("order.created", (o) => console.log("email", o.id));
bus.on("error", console.error); // unhandled 'error' event crashes the process
bus.emit("order.created", { id: 1 });
```

**Use case:** decoupling modules; streams/HTTP servers are emitters. **Mistake:** forgetting `error` listeners, listener leaks (`MaxListenersExceededWarning`). **Practice:** Build a typed event bus with `off`, `once`.

## 5.6 `crypto`

```js
import {
  randomBytes,
  createHash,
  createHmac,
  scrypt,
  timingSafeEqual,
  randomUUID,
} from "node:crypto";
const token = randomBytes(32).toString("hex");
const sha = createHash("sha256").update("data").digest("hex");
const sig = createHmac("sha256", process.env.WEBHOOK_SECRET)
  .update(body)
  .digest("hex"); // webhook verification
// compare secrets in constant time:
timingSafeEqual(Buffer.from(a), Buffer.from(b)); // lengths must match
```

**Use case:** tokens, HMAC signatures, file checksums, password hashing (prefer argon2/bcrypt libs or `scrypt`). **Never** invent your own crypto. **Practice:** implement signed URLs with expiry via HMAC.

## 5.7 `os`

```js
import os from "node:os";
console.log(
  os.cpus().length,
  os.totalmem(),
  os.freemem(),
  os.hostname(),
  os.platform(),
);
```

**Use case:** sizing worker pools (`availableParallelism()`), diagnostics endpoint. **Practice:** print a system summary.

## 5.8 `stream` & `buffer`

```js
import { Readable } from "node:stream";
const buf = Buffer.from("héllo", "utf8");
buf.length; // bytes, not characters (6)
buf.toString("base64");
Buffer.concat([buf, Buffer.alloc(2)]);
```

Covered deeply in [§27](#27-streams). **Mistake:** `Buffer.allocUnsafe` leaking old memory if not fully overwritten; concatenating chunks via string (breaks multibyte chars).

## 5.9 `util`

```js
import { promisify, inspect, parseArgs, styleText } from "node:util";
import { readFile } from "node:fs";
const read = promisify(readFile);
const { values } = parseArgs({
  options: { name: { type: "string" }, verbose: { type: "boolean" } },
});
console.log(inspect({ a: { b: { c: {} } } }, { depth: null, colors: true }));
```

**Use case:** CLI tools, promisifying legacy callbacks. **Practice:** CLI that takes `--file` and `--lines`.

## 5.10 `process`

```js
process.env.NODE_ENV;
process.argv;
process.cwd();
process.exit(1);
process.uptime();
process.memoryUsage();
process.hrtime.bigint();
process.on("SIGTERM", () => {
  /* graceful shutdown */
});
process.on("unhandledRejection", (err) => {
  console.error(err);
  process.exit(1);
});
process.on("uncaughtException", (err) => {
  console.error(err);
  process.exit(1);
});
```

**Use case:** graceful shutdown, config, crash policy. After `uncaughtException`, state is unreliable → log and exit; let the orchestrator restart.

## 5.11 `child_process`

```js
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
const { stdout } = await promisify(execFile)("git", ["rev-parse", "HEAD"]); // args array = no shell injection
const p = spawn("ffmpeg", ["-i", "in.mp4", "out.webm"]);
p.stderr.on("data", (d) => process.stderr.write(d));
```

**Security:** never pass user input into `exec()` strings. **Use case:** ffmpeg, git, PDF tools, running scripts. **Practice:** wrap `ffmpeg`/`ls` and stream output.

## 5.12 `worker_threads`

```js
// main.js
import { Worker } from "node:worker_threads";
const run = (n) =>
  new Promise((res, rej) => {
    const w = new Worker(new URL("./fib-worker.js", import.meta.url), {
      workerData: n,
    });
    w.once("message", res);
    w.once("error", rej);
  });
console.log(await run(42));

// fib-worker.js
import { parentPort, workerData } from "node:worker_threads";
const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));
parentPort.postMessage(fib(workerData));
```

**Use case:** CPU-bound work (image processing, parsing, hashing) without blocking requests. Use a **pool** (e.g., `piscina`) rather than a worker per request. **Practice:** serve `/fib/:n` with and without workers and compare concurrent latency.

---

# 6. Asynchronous Node.js

## 6.1 Evolution: callbacks → promises → async/await

```js
// Callback (error-first convention)
import fs from "node:fs";
fs.readFile("a.txt", "utf8", (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

// Callback hell
getUser(id, (e, u) =>
  getOrders(u.id, (e, o) =>
    getItems(o[0].id, (e, i) => {
      /* pyramid of doom */
    }),
  ),
);

// Promises
getUser(id)
  .then((u) => getOrders(u.id))
  .then((o) => getItems(o[0].id))
  .catch(console.error);

// async/await — preferred
try {
  const u = await getUser(id);
  const o = await getOrders(u.id);
  const i = await getItems(o[0].id);
} catch (err) {
  /* one place for errors */
}
```

## 6.2 Promise combinators

| Method               | Resolves when      | Rejects when                  | Use                                     |
| -------------------- | ------------------ | ----------------------------- | --------------------------------------- |
| `Promise.all`        | all fulfill        | **any** rejects (fast-fail)   | independent calls that all must succeed |
| `Promise.allSettled` | all settle         | never                         | batch jobs; report partial success      |
| `Promise.race`       | first settles      | first settles w/ rejection    | timeouts                                |
| `Promise.any`        | first **fulfills** | all reject (`AggregateError`) | fastest mirror/replica                  |

```js
// Sequential vs parallel — common performance bug
const a = await fetchA();
const b = await fetchB(); // ~ tA + tB
const [a2, b2] = await Promise.all([fetchA(), fetchB()]); // ~ max(tA, tB)

// Timeout via AbortSignal
const res = await fetch(url, { signal: AbortSignal.timeout(3000) });

// Controlled concurrency (no unbounded Promise.all over 10k items!)
async function mapLimit(items, limit, fn) {
  const results = [];
  let i = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return results;
}
```

## 6.3 Error propagation

```js
async function a() {
  throw new Error("boom");
}
a(); // ❌ unhandled rejection → process crash in modern Node
await a().catch(() => {}); // ✅ handled
// Errors inside setTimeout/event callbacks are NOT caught by an outer try/catch:
try {
  setTimeout(() => {
    throw new Error("x");
  }, 0);
} catch {} // never catches
```

**Mistakes:** forgetting `await` (fire-and-forget bugs), `await` inside `forEach` (doesn't wait — use `for...of` or `Promise.all(map)`), swallowing errors with empty `catch`, `return` vs `return await` inside try/catch.

## 6.4 Timers & event-loop ordering

| API                              | Queue           | Runs                                  |
| -------------------------------- | --------------- | ------------------------------------- |
| `process.nextTick`               | nextTick queue  | after current op, before promises     |
| `Promise.then`, `queueMicrotask` | microtask queue | after nextTick, before next macrotask |
| `setTimeout(fn, 0)`              | timers phase    | ≥1ms later                            |
| `setImmediate`                   | check phase     | right after poll phase                |

```js
// Execution-order exercises — predict BEFORE running
setTimeout(() => console.log("A"), 0);
Promise.resolve().then(() => console.log("B"));
(async () => {
  console.log("C");
  await null;
  console.log("D");
})();
process.nextTick(() => console.log("E"));
console.log("F");
// Answer: C F E B D A

import fs from "node:fs";
fs.readFile(import.meta.filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate")); // always first here
});

// Starvation: recursive nextTick/microtask loops starve I/O
function loop() {
  process.nextTick(loop);
} // ❌ never reaches I/O
```

**Exercises 6.A–6.D**

- A: Convert a callback-based file-copy chain to async/await.
- B: Write `retry(fn, {retries, backoffMs})` with exponential backoff + jitter.
- C: Implement `withTimeout(promise, ms)` using `Promise.race`, then rewrite with `AbortController`.
- D: Write 5 snippets mixing nextTick/promise/timeout/immediate; predict output, verify.

---

# 7. Modules and Project Architecture

## 7.1 CommonJS vs ES Modules

```js
// CommonJS
const express = require("express");
module.exports = { add }; // exports.add = ...
// ESM (use this for new projects): package.json -> "type": "module"
import express from "express";
export const add = (a, b) => a + b;
export default function main() {}
// Dynamic import (works in both; returns a Promise)
const { default: heavy } = await import("./heavy.js");
// Interop: ESM can import CJS; CJS must use dynamic import() for ESM
```

|                 | CJS           | ESM                                         |
| --------------- | ------------- | ------------------------------------------- |
| Loading         | sync, runtime | async, static analysis                      |
| `__dirname`     | yes           | `import.meta.dirname` / `fileURLToPath`     |
| Top-level await | no            | yes                                         |
| File extension  | optional      | **required** in relative imports (`./a.js`) |

**Circular dependencies:** A imports B imports A → one sees a partially initialized module (`undefined` exports in CJS, TDZ error in ESM). Fix: extract shared code to a third module, or inject dependencies.

## 7.2 Project structures

```text
src/
├── config/         # env parsing, constants (validated at startup)
├── controllers/    # HTTP in/out only: parse req, call service, shape res
├── services/       # business logic (no req/res)
├── repositories/   # data access (SQL/ORM lives here only)
├── models/         # entities / schemas
├── routes/         # route definitions → controllers
├── middleware/     # auth, validation, errors, rate limit
├── validators/     # zod/joi schemas
├── utils/          # pure helpers
├── errors/         # custom error classes
├── database/       # pool, migrations, seeds
├── jobs/           # queues, workers, schedulers
├── app.js          # builds Express app (no listen) — testable
└── server.js       # listen + graceful shutdown
```

| Situation                                   | Choose                                                                                     |
| ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Prototype, <10 endpoints, one dev           | **Simple:** routes + a few handlers, direct DB calls                                       |
| Business rules, multiple devs, tests needed | **Layered:** controller → service → repository                                             |
| Large domain, many teams                    | **Feature/module folders** (`modules/users/{routes,service,repo}`), i.e., modular monolith |

```js
// app.js — separate from server.js so tests can import app without opening a port
import express from "express";
export function buildApp({ userService }) {
  const app = express();
  app.use(express.json());
  app.get("/health", (_, res) => res.json({ status: "ok" }));
  return app;
}
// server.js
import { buildApp } from "./app.js";
const server = buildApp({}).listen(process.env.PORT ?? 3000);
process.on("SIGTERM", () => server.close(() => process.exit(0)));
```

---

# 8. HTTP Fundamentals

```mermaid
sequenceDiagram
  Client->>Server: GET /api/v1/users/42 HTTP/1.1<br/>Host, Accept, Authorization
  Server-->>Client: 200 OK<br/>Content-Type: application/json<br/>{ "id": 42 }
```

## 8.1 Anatomy

```http
POST /api/v1/users?notify=true HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJ...
Cookie: sid=abc123

{"email":"a@b.com","name":"Ada"}
```

| Part         | Notes                                            |
| ------------ | ------------------------------------------------ |
| Method       | action semantic                                  |
| Path params  | `/users/:id` → identifies a resource             |
| Query params | `?page=2&sort=-createdAt` → filter/paginate/sort |
| Headers      | metadata (auth, content type, caching, cookies)  |
| Body         | payload (POST/PUT/PATCH)                         |

## 8.2 Methods

| Method | Purpose                 | Safe | Idempotent     | Body     |
| ------ | ----------------------- | ---- | -------------- | -------- |
| GET    | read                    | ✅   | ✅             | no       |
| POST   | create / action         | ❌   | ❌             | yes      |
| PUT    | replace entire resource | ❌   | ✅             | yes      |
| PATCH  | partial update          | ❌   | not guaranteed | yes      |
| DELETE | remove                  | ❌   | ✅             | optional |

**Idempotent:** repeating the request yields the same server state (critical for retries). **Stateless:** each request carries everything needed; server keeps no per-client session memory (enables horizontal scaling).

## 8.3 Status codes

| Code | Meaning               | Use                                                  |
| ---- | --------------------- | ---------------------------------------------------- |
| 200  | OK                    | successful read/update                               |
| 201  | Created               | POST created resource (+ `Location` header)          |
| 204  | No Content            | successful DELETE / empty response                   |
| 400  | Bad Request           | malformed request                                    |
| 401  | Unauthorized          | **unauthenticated** (missing/invalid credentials)    |
| 403  | Forbidden             | authenticated but not allowed                        |
| 404  | Not Found             | resource doesn't exist (also used to hide existence) |
| 409  | Conflict              | duplicate / version conflict                         |
| 422  | Unprocessable Entity  | well-formed but semantically invalid (validation)    |
| 429  | Too Many Requests     | rate limited (+ `Retry-After`)                       |
| 500  | Internal Server Error | unexpected bug                                       |
| 502  | Bad Gateway           | invalid response from upstream                       |
| 503  | Service Unavailable   | overloaded / maintenance / dependency down           |

## 8.4 Cookies, CORS, TLS, versions

- **Cookies:** `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`.
- **CORS:** browser-enforced policy. Server opts in via `Access-Control-Allow-Origin` etc. Preflight (`OPTIONS`) for non-simple requests. CORS is **not** server-side access control.
- **HTTP/1.1:** text, keep-alive, head-of-line blocking. **HTTP/2:** binary, multiplexing, header compression. **HTTP/3:** over QUIC/UDP. Usually terminated at the load balancer/reverse proxy.
- **HTTPS/TLS:** handshake negotiates keys using certificates (CA-signed); gives confidentiality, integrity, server authentication. Terminate TLS at proxy/LB in most deployments.
- **Content-Type:** `application/json`, `multipart/form-data`, `application/x-www-form-urlencoded`.

**Exercises 8.A–8.C:** (A) `curl -v` five public APIs and annotate headers. (B) Build a raw `http` server that returns correct 404/405/415/400. (C) Demonstrate a CORS preflight failure from a browser page, then fix it.

```bash
curl -i -X POST localhost:3000/users -H 'Content-Type: application/json' -d '{"name":"Ada"}'
```

---

# 9. Express.js Fundamentals

**What:** Minimal, unopinionated web framework over Node's `http`: routing + middleware pipeline. **Express 5** is current: async handler errors/rejections are forwarded to error middleware automatically.

```bash
npm i express
```

```js
import express from "express";
const app = express();

app.use(express.json({ limit: "100kb" })); // application-level middleware
app.use("/static", express.static("public")); // static files

app.get("/", (req, res) => res.send("hello"));

app.get("/users/:id", (req, res) => {
  // route params
  res.json({ id: req.params.id, q: req.query.q }); // query params
});

app.post("/users", (req, res) => {
  // body
  res.status(201).json({ received: req.body });
});

import { Router } from "express";
const router = Router(); // modular routing
router.get("/", (req, res) => res.json([]));
router.use((req, res, next) => {
  console.log("router mw");
  next();
}); // router-level
app.use("/api/v1/items", router);

app.use((req, res) => res.status(404).json({ error: "Not found" })); // 404 handler
app.use((err, req, res, next) => {
  // error middleware: 4 args
  console.error(err);
  res.status(err.status ?? 500).json({ error: "Internal error" });
});

app.listen(3000, () => console.log("http://localhost:3000"));
```

| Request (`req`)                                       | Response (`res`)                                      |
| ----------------------------------------------------- | ----------------------------------------------------- |
| `req.params`, `req.query`, `req.body`                 | `res.status().json()`, `res.send()`, `res.sendFile()` |
| `req.headers`, `req.get(h)`, `req.cookies`\*          | `res.set()`, `res.cookie()`\*, `res.redirect()`       |
| `req.ip`, `req.method`, `req.path`, `req.originalUrl` | `res.end()`, `res.download()`                         |

\*cookies need `cookie-parser` (parsing) — `res.cookie` is built in.

**Mistakes:** sending two responses (`Cannot set headers after they are sent`) — always `return res...`; registering routes after the 404 handler; forgetting `express.json()`; defining error middleware before routes; trusting `req.ip` behind a proxy without `app.set('trust proxy', ...)`.

**Exercise 9.A:** Build an in-memory Todo API with `Router`, 404 + error middleware, and `curl` every route.

---

# 10. Express Middleware

**What:** Functions `(req, res, next)` run in registration order, forming a pipeline. Each either ends the response or calls `next()` (or `next(err)` to jump to error handlers).

```mermaid
flowchart LR
  R[Request] --> M1[requestId] --> M2[logger] --> M3[helmet/cors] --> M4[json parser] --> M5[rate limit] --> M6[auth] --> RT[route handler] --> RES[Response]
  M6 -. error .-> EH[error handler]
  RT -. error .-> EH
```

**Order matters:** security headers → request id → logging → body parsing → rate limiting → auth → routes → 404 → error handler.

```js
import { randomUUID } from "node:crypto";

// Request ID
export const requestId = (req, res, next) => {
  req.id = req.get("x-request-id") ?? randomUUID();
  res.set("x-request-id", req.id);
  next();
};

// Logging (timing)
export const requestLogger = (req, res, next) => {
  const start = process.hrtime.bigint();
  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(
      JSON.stringify({
        id: req.id,
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        ms,
      }),
    );
  });
  next();
};

// Authentication (JWT) — see §14
import jwt from "jsonwebtoken";
export const authenticate = (req, res, next) => {
  const token = req.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token)
    return res
      .status(401)
      .json({ error: { code: "UNAUTHENTICATED", message: "Missing token" } });
  try {
    req.user = jwt.verify(token, process.env.JWT_ACCESS_SECRET, {
      algorithms: ["HS256"],
    });
    next();
  } catch {
    res
      .status(401)
      .json({
        error: { code: "INVALID_TOKEN", message: "Invalid or expired token" },
      });
  }
};

// Authorization factory
export const requireRole =
  (...roles) =>
  (req, res, next) =>
    roles.includes(req.user?.role)
      ? next()
      : res
          .status(403)
          .json({
            error: { code: "FORBIDDEN", message: "Insufficient permissions" },
          });

// Validation factory (zod) — see §17
export const validate = (schema) => (req, res, next) => {
  const r = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params,
  });
  if (!r.success)
    return res
      .status(422)
      .json({
        error: { code: "VALIDATION_ERROR", details: r.error.flatten() },
      });
  Object.assign(req, { validated: r.data });
  next();
};

// Rate limiting
import rateLimit from "express-rate-limit";
export const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

// Usage
app.use(requestId, requestLogger);
app.use("/api", apiLimiter);
app.delete("/api/v1/users/:id", authenticate, requireRole("admin"), deleteUser);
```

**Built-in:** `express.json()`, `express.urlencoded({ extended: false })`, `express.static()`, `express.raw()` (webhooks need the raw body for signature verification).

**Mistakes:** forgetting `next()` (request hangs); calling `next()` after sending a response; heavy sync work in middleware; `app.use(cors())` with wildcard + credentials.

**Exercises:** (1) `timing` middleware adding `Server-Timing`. (2) Per-route role guard. (3) Middleware that rejects non-JSON `Content-Type` with 415. (4) Maintenance-mode middleware toggled by env.

---

# 11. REST API Development

## 11.1 Principles

Resources (nouns) + uniform interface (HTTP verbs) + statelessness + representations (JSON) + cacheability. Pragmatic REST > dogma.

## 11.2 URL design

| ✅ Good                                                  | ❌ Bad                                   |
| -------------------------------------------------------- | ---------------------------------------- |
| `GET /api/v1/users`                                      | `GET /getAllUsers`                       |
| `POST /api/v1/users`                                     | `POST /createUser`                       |
| `GET /api/v1/users/42/orders` (nested, ≤2 levels)        | `GET /users/42/orders/7/items/3/reviews` |
| `POST /api/v1/orders/42/cancel` (action as sub-resource) | `PUT /cancelOrder?id=42`                 |

```text
GET    /api/v1/users        list
GET    /api/v1/users/:id    read
POST   /api/v1/users        create → 201 + Location
PUT    /api/v1/users/:id    replace
PATCH  /api/v1/users/:id    partial update
DELETE /api/v1/users/:id    delete → 204
```

## 11.3 List endpoints: pagination, filtering, sorting, search

```text
GET /api/v1/products?page=2&limit=20&sort=-price,name&category=books&minPrice=10&q=node
```

```js
router.get("/", async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20)); // cap it
  const [rows, total] = await Promise.all([
    repo.list({ page, limit }),
    repo.count(),
  ]);
  res.json({
    success: true,
    data: rows,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
});
```

| Pagination                               | Pros                 | Cons                                          |
| ---------------------------------------- | -------------------- | --------------------------------------------- |
| **Offset** (`LIMIT/OFFSET`)              | simple, jump to page | slow on deep pages, inconsistent under writes |
| **Cursor/keyset** (`WHERE id < $cursor`) | fast, stable         | no random page jump                           |

Whitelist sortable/filterable fields — never interpolate user input into SQL column names.

## 11.4 Response & error format

```json
{ "success": true, "data": { "id": 1, "email": "a@b.com" }, "meta": {} }
```

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [{ "field": "email", "issue": "Invalid email" }]
  }
}
```

## 11.5 Versioning, idempotency, partial updates

- **Versioning:** URL (`/api/v1`) is the most pragmatic. Avoid breaking changes: add fields, don't remove/rename. Deprecate with `Deprecation`/`Sunset` headers.
- **Idempotency keys** for POST creating money/orders: client sends `Idempotency-Key: <uuid>`; server stores key → response and replays on retry (see §30).
- **PATCH** semantics: send only changed fields; JSON Merge Patch (RFC 7396) is simplest. Validate allowed fields.
- **Optimistic concurrency:** `ETag`/`If-Match` or a `version` column → 409/412 on conflict.

**Exercise 11.A:** Build `/api/v1/products` with pagination + filtering + sorting + whitelist + consistent envelope. **Mistake:** returning 200 with `{error: ...}`; leaking DB column names; unbounded `limit`.

---

# 12. Database Integration

## 12.1 SQL vs NoSQL — where each fits

|            | SQL (PostgreSQL)                                       | NoSQL document (MongoDB)                                                              |
| ---------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Data shape | Relational, normalized                                 | Nested, flexible documents                                                            |
| Integrity  | Constraints, FKs, ACID transactions (mature)           | Per-document atomicity; multi-doc transactions available but costlier                 |
| Queries    | Joins, aggregation, SQL                                | Rich queries + aggregation pipeline                                                   |
| Strong fit | Orders, payments, accounting, multi-entity consistency | Content, catalogs with varied attributes, event/log-like data, rapid schema evolution |
| Risk       | Rigid migrations if poorly designed                    | Data duplication & weak integrity if modeled like SQL                                 |

Neither is universally better. **Default for most business backends: PostgreSQL** (it also has `jsonb` for flexible parts). Choose based on access patterns and consistency requirements.

## 12.2 PostgreSQL with `pg`

```bash
npm i pg
```

```js
// database/pool.js
import pg from "pg";
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10, // pool size: tune vs DB max_connections & instance count
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});
pool.on("error", (e) => console.error("idle client error", e));

// Parameterized queries — ALWAYS (prevents SQL injection; enables plan reuse)
export const getUser = async (id) => {
  const { rows } = await pool.query(
    "SELECT id, email FROM users WHERE id = $1",
    [id],
  );
  return rows[0] ?? null;
};

// Transaction helper
export async function withTx(fn) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  } // forgetting this leaks connections → app hangs
}

await withTx(async (c) => {
  await c.query(
    "UPDATE accounts SET balance = balance - $1 WHERE id = $2",
    [100, 1],
  );
  await c.query(
    "UPDATE accounts SET balance = balance + $1 WHERE id = $2",
    [100, 2],
  );
});
```

**Schema, constraints, indexes**

```sql
CREATE TABLE users (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin','staff','user')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE orders (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  status      TEXT NOT NULL DEFAULT 'pending',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);  -- composite for "my recent orders"

-- Join
SELECT u.email, count(o.id) AS orders, coalesce(sum(o.total_cents),0) AS spent
FROM users u LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id ORDER BY spent DESC LIMIT 10;

EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;
```

**Rules:** store money as integer cents (or `NUMERIC`), timestamps as `timestamptz`; index FKs and frequent filters; indexes cost writes; verify with `EXPLAIN`.

**Migrations:** versioned, forward-only SQL/JS files applied in order, tracked in a table. Tools: `node-pg-migrate`, Prisma Migrate, Knex migrations. Never edit an applied migration; add a new one. For zero downtime: expand → backfill → switch → contract.

```bash
npm i -D node-pg-migrate
npx node-pg-migrate create add-users-table
npx node-pg-migrate up
```

## 12.3 MongoDB with the official driver

```bash
npm i mongodb
```

```js
import { MongoClient, ObjectId } from "mongodb";
const client = new MongoClient(process.env.MONGO_URL, { maxPoolSize: 20 });
await client.connect();
const db = client.db("shop");
const products = db.collection("products");

await products.createIndex({ sku: 1 }, { unique: true });
await products.createIndex({ category: 1, price: -1 });

await products.insertOne({
  sku: "A1",
  name: "Book",
  price: 1200,
  tags: ["node"],
  attrs: { pages: 300 },
});
await products
  .find({ category: "books", price: { $lt: 2000 } })
  .sort({ price: -1 })
  .limit(20)
  .toArray();
await products.updateOne(
  { sku: "A1" },
  { $inc: { stock: -1 }, $set: { updatedAt: new Date() } },
);
await products.deleteOne({ _id: new ObjectId(id) });

// Aggregation
await db
  .collection("orders")
  .aggregate([
    { $match: { status: "paid" } },
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.sku",
        qty: { $sum: "$items.qty" },
        revenue: { $sum: { $multiply: ["$items.qty", "$items.price"] } },
      },
    },
    { $sort: { revenue: -1 } },
    { $limit: 5 },
  ])
  .toArray();

// Transaction (requires replica set)
const session = client.startSession();
try {
  await session.withTransaction(async () => {
    /* ops with { session } */
  });
} finally {
  await session.endSession();
}
```

**Schema modeling:** _embed_ data read together & bounded in size (order items, address); _reference_ when data is shared, large, or unbounded (user ↔ posts). Design around queries. **Mistake:** unbounded arrays; no indexes; passing raw `req.body` as a query (NoSQL injection: `{ "password": { "$ne": null } }`).

**Exercises:** (1) Create schema + migrations for users/products/orders. (2) Implement transfer between accounts with a transaction; simulate failure midway. (3) Compare `EXPLAIN` with/without an index on 1M seeded rows (`generate_series`). (4) Model a blog in both Postgres and Mongo; list trade-offs.

---

# 13. ORM / Query Builders

| Tool                       | Type                                | Strength                              | Watch out                                                               |
| -------------------------- | ----------------------------------- | ------------------------------------- | ----------------------------------------------------------------------- |
| **Prisma**                 | ORM, schema-first, generated client | Best DX, type-safety, migrations      | Complex raw/reporting queries; engine/generation step                   |
| **Sequelize**              | Classic ORM                         | Mature, many dialects                 | Weaker typing, dated ergonomics                                         |
| **TypeORM**                | ORM (decorators)                    | TS-centric, Active Record/Data Mapper | Maintenance/consistency concerns historically; evaluate before adopting |
| **Knex**                   | Query builder + migrations          | SQL-like control, lightweight         | No models/relations by itself                                           |
| (also) **Drizzle, Kysely** | SQL-first typed builders            | Thin, close to SQL                    | Smaller ecosystem than Prisma                                           |

**ORM benefits:** productivity, migrations, relations, type safety, injection-safe by default. **Limitations:** hidden queries, N+1, complex SQL awkward, abstraction leaks, perf overhead.

```prisma
// prisma/schema.prisma
datasource db { provider = "postgresql"; url = env("DATABASE_URL") }
generator client { provider = "prisma-client-js" }
model User  { id Int @id @default(autoincrement()) email String @unique name String orders Order[] createdAt DateTime @default(now()) }
model Order { id Int @id @default(autoincrement()) userId Int user User @relation(fields: [userId], references: [id]) totalCents Int createdAt DateTime @default(now()) @@index([userId, createdAt]) }
```

```js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
await prisma.user.create({ data: { email: "a@b.com", name: "Ada" } });
await prisma.user.findMany({
  where: { orders: { some: { totalCents: { gt: 1000 } } } },
  include: { orders: true },
  take: 20,
});
await prisma.$transaction([
  prisma.order.create({
    data: {
      /*...*/
    },
  }),
  prisma.user.update({
    where: { id: 1 },
    data: {
      /*...*/
    },
  }),
]);
```

```bash
npx prisma migrate dev --name init   # dev
npx prisma migrate deploy            # production
```

```js
// Knex
import knex from 'knex';
const db = knex({ client: 'pg', connection: process.env.DATABASE_URL });
await db('users').where({ role: 'admin' }).select('id', 'email').orderBy('id').limit(10);
await db.transaction(async (trx) => { await trx('a').update(...); await trx('b').insert(...); });
```

## The N+1 problem

```js
// ❌ 1 query + N queries
const users = await prisma.user.findMany();
for (const u of users)
  u.orders = await prisma.order.findMany({ where: { userId: u.id } });
// ✅ 1–2 queries
const users2 = await prisma.user.findMany({ include: { orders: true } });
// ✅ or batch with DataLoader / WHERE user_id = ANY($1)
```

Detect with query logging (`log: ['query']`), APM, or counting queries per request in tests.

**Exercise:** Implement the same `GET /users?include=orders` with raw `pg`, Knex, Prisma; log SQL; compare. Introduce an N+1 deliberately and fix it.

---

# 14. Authentication

**Authentication** = who are you? **Authorization** = what may you do? (§15).

## 14.1 Password handling

```bash
npm i argon2 jsonwebtoken
```

```js
import argon2 from "argon2";
const hash = await argon2.hash(password); // salts automatically; use argon2id (default)
const ok = await argon2.verify(hash, password);
```

Rules: never store/log plaintext; use argon2id or bcrypt (cost ≥12) — never plain SHA/MD5; enforce min length (≥12 is good practice), check against breached lists; generic login errors ("Invalid email or password"); same response time for unknown email (verify against a dummy hash).

## 14.2 Sessions vs JWT

|            | Server sessions (cookie + store)                      | JWT access tokens                              |
| ---------- | ----------------------------------------------------- | ---------------------------------------------- |
| State      | Server (Redis/DB)                                     | Client holds signed claims                     |
| Revocation | Easy (delete session)                                 | Hard until expiry (needs denylist / short TTL) |
| Scaling    | Needs shared store                                    | Stateless verify                               |
| Best for   | Server-rendered/web apps, first-party browser clients | Mobile/SPAs/APIs, service-to-service           |

Neither is "more secure" by default; implementation matters. Browser-only first-party apps are often simplest and safest with **HttpOnly session cookies**.

## 14.3 Access + refresh token flow (with rotation)

```mermaid
sequenceDiagram
  participant C as Client
  participant A as API
  participant D as DB/Redis
  C->>A: POST /auth/login (email, password)
  A->>D: store hashed refresh token (family id)
  A-->>C: access JWT (15m) + refresh token (HttpOnly cookie, 7d)
  C->>A: API call with access JWT
  C->>A: POST /auth/refresh (cookie)
  A->>D: validate, rotate: invalidate old, issue new
  A-->>C: new access + new refresh
  Note over A,D: Reuse of an old refresh token ⇒ revoke whole family (theft detected)
```

```js
import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "node:crypto";

const signAccess = (u) =>
  jwt.sign({ sub: String(u.id), role: u.role }, process.env.JWT_ACCESS_SECRET, {
    algorithm: "HS256",
    expiresIn: "15m",
    issuer: "my-api",
    audience: "my-app",
  });

const newRefresh = () => randomBytes(48).toString("base64url");
const hashToken = (t) => createHash("sha256").update(t).digest("hex"); // store only the hash

// Registration
router.post("/register", validate(registerSchema), async (req, res) => {
  const { email, password, name } = req.validated.body;
  if (await users.findByEmail(email))
    throw new ConflictError("EMAIL_TAKEN", "Email already registered");
  const user = await users.create({
    email,
    name,
    passwordHash: await argon2.hash(password),
  });
  res
    .status(201)
    .json({ success: true, data: { id: user.id, email: user.email } });
});

// Login
router.post("/login", loginLimiter, validate(loginSchema), async (req, res) => {
  const { email, password } = req.validated.body;
  const user = await users.findByEmail(email);
  const ok = user && (await argon2.verify(user.passwordHash, password));
  if (!ok)
    throw new UnauthorizedError(
      "INVALID_CREDENTIALS",
      "Invalid email or password",
    );
  const refresh = newRefresh();
  await tokens.save({
    userId: user.id,
    hash: hashToken(refresh),
    family: randomUUID(),
    expiresAt: addDays(7),
  });
  res.cookie("refresh_token", refresh, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/auth",
    maxAge: 7 * 864e5,
  });
  res.json({ success: true, data: { accessToken: signAccess(user) } });
});

// Logout: delete refresh token record + clear cookie
router.post("/logout", async (req, res) => {
  await tokens.deleteByHash(hashToken(req.cookies.refresh_token ?? ""));
  res.clearCookie("refresh_token", { path: "/auth" }).status(204).end();
});
```

## 14.4 Other flows

| Feature                | Implementation outline                                                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Password reset**     | Generate random token, store `sha256(token)` + expiry (15–60m) + single use; email link; on use: set new hash, invalidate token **and all sessions/refresh tokens**. Always respond "If the email exists, we sent a link". |
| **Email verification** | Same token pattern; `email_verified_at` column; block sensitive actions until verified.                                                                                                                                    |
| **Account lockout**    | Count failed logins per account+IP (Redis); exponential delay or temporary lock; beware lockout-as-DoS → prefer progressive delays + CAPTCHA + rate limit.                                                                 |
| **Session (cookie)**   | `express-session` + Redis store; regenerate session ID on login; `HttpOnly; Secure; SameSite`.                                                                                                                             |
| **MFA/OAuth**          | TOTP (`otplib`), OAuth2/OIDC via a vetted library or provider; don't hand-roll.                                                                                                                                            |

**Security considerations:** pin JWT `algorithms`, validate `iss/aud/exp`, keep access TTL short, strong secrets (≥256-bit) or asymmetric keys (RS256/EdDSA) when multiple verifiers, never put sensitive data in JWT payload (it's only encoded), store refresh tokens hashed, rotate + detect reuse, don't store tokens in `localStorage` for sensitive apps (XSS), rate-limit auth endpoints, log auth events.

**Exercises:** (1) Implement register/login/logout/refresh with rotation. (2) Write tests proving reuse of an old refresh token revokes the family. (3) Implement password reset with single-use expiring tokens. (4) Add Redis-based login throttling. (5) Attempt an `alg: none` token against your API — confirm rejection.

---

# 15. Authorization

## 15.1 RBAC

```js
const permissions = {
  admin: [
    "user:read",
    "user:write",
    "user:delete",
    "order:read",
    "order:write",
    "report:read",
  ],
  staff: ["user:read", "order:read", "order:write"],
  user: ["order:read:own", "order:write:own", "profile:write:own"],
};
export const can = (role, perm) => permissions[role]?.includes(perm) ?? false;

export const requirePermission = (perm) => (req, res, next) =>
  can(req.user.role, perm) ? next() : next(new ForbiddenError());
```

## 15.2 Resource ownership (the most common bug source: IDOR/BOLA)

```js
router.get("/orders/:id", authenticate, async (req, res) => {
  const order = await orders.findById(req.params.id);
  if (!order) throw new NotFoundError("ORDER_NOT_FOUND");
  const isOwner = order.userId === Number(req.user.sub);
  if (!isOwner && !can(req.user.role, "order:read"))
    throw new NotFoundError("ORDER_NOT_FOUND"); // 404 hides existence
  res.json({ success: true, data: order });
});
// Better: scope queries — WHERE id = $1 AND user_id = $2 — so unauthorized rows are never fetched.
```

## 15.3 Policy-based & multi-tenant

```js
// policies/order.policy.js
export const orderPolicy = {
  view: (user, order) =>
    user.tenantId === order.tenantId &&
    (user.role !== "user" || order.userId === user.id),
  cancel: (user, order) =>
    user.tenantId === order.tenantId &&
    order.status === "pending" &&
    (user.role === "admin" || order.userId === user.id),
};
export const authorize = (policy, action, load) => async (req, res, next) => {
  const resource = await load(req);
  if (!resource || !policy[action](req.user, resource))
    return next(new NotFoundError());
  req.resource = resource;
  next();
};
```

Multi-tenant authorization: **every** query includes `tenant_id`; tenant comes from the verified token or resolved host — never from an unverified body field. (§31)

| Model             | When                                                     |
| ----------------- | -------------------------------------------------------- |
| RBAC              | few stable roles                                         |
| Permissions-based | finer control, custom roles                              |
| ABAC / policy     | rules depend on attributes (owner, status, tenant, time) |
| Libraries         | CASL, Casbin, OPA (for centralized policy)               |

**Exercises:** Build Admin/Staff/User matrix for `/users` and `/orders`; test all combinations (401 vs 403 vs 404); write an IDOR test (user A reads user B's order → must fail).

---

# 16. Security

## 16.1 Baseline setup

```js
import helmet from "helmet";
import cors from "cors";
app.disable("x-powered-by");
app.set("trust proxy", 1); // only if behind exactly 1 proxy
app.use(helmet());
app.use(
  cors({
    origin: ["https://app.example.com"],
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));
```

## 16.2 Threat table

| Threat                                | What                                                     | Defense                                                                                              |
| ------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **SQL injection**                     | `"... WHERE id = " + req.query.id`                       | Parameterized queries; whitelist dynamic identifiers                                                 |
| **NoSQL injection**                   | `{ "$ne": null }` in body                                | Validate types (zod: `z.string()`), strip `$` operators, never pass raw body to queries              |
| **XSS**                               | Injected script in rendered output                       | Output encoding, CSP via helmet, sanitize HTML input (`sanitize-html`), HttpOnly cookies             |
| **CSRF**                              | Browser auto-sends cookies cross-site                    | `SameSite` cookies, CSRF tokens/double-submit, check `Origin`; bearer-header APIs are largely immune |
| **CORS misconfig**                    | `*` with credentials, reflected origins                  | Explicit allowlist                                                                                   |
| **Brute force / credential stuffing** | Many login attempts                                      | Rate limit, progressive delays, MFA, breached-password checks                                        |
| **BOLA/IDOR**                         | Access others' objects by ID                             | Ownership checks in every handler/query                                                              |
| **Mass assignment**                   | `User.create(req.body)` sets `role: 'admin'`             | Whitelist fields via validation schema                                                               |
| **SSRF**                              | Server fetches attacker-supplied URL (metadata service!) | Allowlist hosts, block private/link-local IPs, no redirects, egress rules, IMDSv2                    |
| **Prototype pollution**               | `__proto__` merged into objects                          | Validate; avoid deep-merge of untrusted data; `Object.create(null)`; keep deps updated               |
| **Path traversal**                    | `../../etc/passwd`                                       | `path.basename`, resolve & verify prefix                                                             |
| **Command injection**                 | `exec('convert ' + name)`                                | `execFile` with args array; no shell                                                                 |
| **ReDoS**                             | Catastrophic regex                                       | Avoid nested quantifiers; use `safe-regex`, input length caps                                        |
| **DoS via payload**                   | Huge body/uploads                                        | Body limits, timeouts, upload limits, rate limits                                                    |
| **Dependency vulns**                  | Compromised/outdated packages                            | `npm audit`, Dependabot/Renovate, lockfile, minimal deps, provenance                                 |
| **Secrets leakage**                   | Keys in git/logs                                         | Env vars + secret manager, scan with gitleaks, rotate                                                |

```js
// ❌ vulnerable
pool.query(`SELECT * FROM users WHERE email = '${req.body.email}'`);
// ✅
pool.query("SELECT * FROM users WHERE email = $1", [req.body.email]);

// SSRF guard sketch
import dns from "node:dns/promises";
import net from "node:net";
async function assertPublicHost(urlStr) {
  const u = new URL(urlStr);
  if (!["https:"].includes(u.protocol)) throw new Error("bad protocol");
  const { address } = await dns.lookup(u.hostname);
  if (
    net.isIP(address) &&
    /^(10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(
      address,
    )
  )
    throw new Error("private address");
}
// (Also re-check after redirects / pin resolved IP to defeat DNS rebinding.)
```

**OWASP API Security Top 10 (study each):** Broken Object-Level Authorization · Broken Authentication · Broken Object Property-Level Authorization · Unrestricted Resource Consumption · Broken Function-Level Authorization · Unrestricted Access to Sensitive Business Flows · SSRF · Security Misconfiguration · Improper Inventory Management · Unsafe Consumption of APIs.

**Secure cookies:** `HttpOnly; Secure; SameSite=Lax|Strict; Path; short Max-Age`; `__Host-` prefix when possible.
**JWT/session security:** see §14.4. **File uploads:** see §22.

**Security exercises (on your own local apps only):**

1. Write a deliberately SQL-injectable endpoint; exploit with `' OR '1'='1`; fix it; add a regression test.
2. Send `{"email":{"$ne":null},"password":{"$ne":null}}` to a Mongo login; fix with schema validation.
3. Demonstrate mass assignment (`role: 'admin'`); fix with a whitelist schema.
4. Reproduce IDOR across two users; fix with scoped queries.
5. Add helmet and inspect each header; explain each.
6. Run `npm audit`, triage results, and write down which are exploitable in your context.
7. Build a rate limiter test: 101st request → 429 with `Retry-After`.
8. Run `gitleaks` against your repo.

---

# 17. Validation

**Rule:** never trust client input; validate at the boundary, then work with typed/clean data. Prefer **Zod** (TS-friendly, composable); Joi (mature, rich); Yup (form-oriented, common with Formik).

```bash
npm i zod
```

```js
import { z } from "zod";

export const createUserSchema = z.object({
  body: z
    .object({
      email: z.string().trim().toLowerCase().email().max(254),
      password: z.string().min(12).max(128),
      name: z.string().trim().min(1).max(100),
      address: z
        .object({ city: z.string(), zip: z.string().regex(/^\d{5}$/) })
        .optional(), // nested
    })
    .strict(), // reject unknown keys → prevents mass assignment
});

export const listQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sort: z.enum(["createdAt", "-createdAt", "name"]).default("-createdAt"),
  }),
});
export const idParam = z.object({
  params: z.object({ id: z.coerce.number().int().positive() }),
});

// Custom validation
const password = z
  .string()
  .min(12)
  .refine(
    (v) => /\d/.test(v) && /[a-z]/.test(v) && /[A-Z]/.test(v),
    "Needs upper, lower, digit",
  );
const dates = z
  .object({ start: z.coerce.date(), end: z.coerce.date() })
  .refine((d) => d.end > d.start, {
    path: ["end"],
    message: "end must be after start",
  });

// Error formatting
const formatZod = (err) =>
  err.issues.map((i) => ({ field: i.path.join("."), message: i.message }));

// Validate environment at startup (fail fast)
export const env = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    PORT: z.coerce.number().default(3000),
    DATABASE_URL: z.string().url(),
    JWT_ACCESS_SECRET: z.string().min(32),
  })
  .parse(process.env);
```

Use the `validate(schema)` middleware from §10. **Validation ≠ sanitization:** also encode on output; sanitize rich text with a dedicated library.

**Exercises:** Validate signup, pagination query, ID param; return 422 with field-level errors; write 10 invalid-input tests; add `.strict()` and prove unknown fields are rejected.

---

# 18. Error Handling

## 18.1 Operational vs programmer errors

| Operational                                                             | Programmer                                              |
| ----------------------------------------------------------------------- | ------------------------------------------------------- |
| Expected at runtime: invalid input, not found, DB timeout, upstream 503 | Bugs: `undefined.x`, wrong args, logic errors           |
| Handle & respond                                                        | Log, alert, **fail fast** (restart process on uncaught) |

## 18.2 Custom error classes

```js
// errors/AppError.js
export class AppError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.code = code;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace?.(this, this.constructor);
  }
}
export class NotFoundError extends AppError {
  constructor(code = "NOT_FOUND", msg = "Resource not found") {
    super(404, code, msg);
  }
}
export class ValidationError extends AppError {
  constructor(details) {
    super(422, "VALIDATION_ERROR", "Invalid input", details);
  }
}
export class UnauthorizedError extends AppError {
  constructor(code = "UNAUTHENTICATED", msg = "Authentication required") {
    super(401, code, msg);
  }
}
export class ForbiddenError extends AppError {
  constructor(msg = "Forbidden") {
    super(403, "FORBIDDEN", msg);
  }
}
export class ConflictError extends AppError {
  constructor(code = "CONFLICT", msg = "Conflict") {
    super(409, code, msg);
  }
}
```

## 18.3 Global handler

```js
// middleware/errorHandler.js
export const notFound = (req, res) =>
  res
    .status(404)
    .json({
      success: false,
      error: {
        code: "ROUTE_NOT_FOUND",
        message: `${req.method} ${req.path} not found`,
      },
    });

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  // Translate known low-level errors
  if (err.type === "entity.parse.failed")
    err = new AppError(400, "INVALID_JSON", "Malformed JSON body");
  if (err.type === "entity.too.large")
    err = new AppError(413, "PAYLOAD_TOO_LARGE", "Payload too large");
  if (err.code === "23505")
    err = new ConflictError("DUPLICATE", "Resource already exists"); // pg unique_violation
  if (err.code === "23503")
    err = new AppError(409, "FK_VIOLATION", "Referenced resource missing"); // pg FK

  const operational = err instanceof AppError;
  const status = operational ? err.status : 500;

  req.log?.[status >= 500 ? "error" : "warn"](
    { err, reqId: req.id },
    "request failed",
  ); // log full details server-side

  res.status(status).json({
    success: false,
    error: {
      code: operational ? err.code : "INTERNAL_ERROR",
      message: operational ? err.message : "Something went wrong", // never leak internals
      ...(operational && err.details && { details: err.details }),
      requestId: req.id,
    },
  });
};
// app.use(routes); app.use(notFound); app.use(errorHandler);
```

**Async errors:** Express 5 forwards thrown errors/rejected promises from async handlers automatically. On Express 4 use a wrapper: `const wrap = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next)`.

**Process-level:** on `unhandledRejection`/`uncaughtException` log and exit; let Docker/K8s/PM2 restart. Graceful shutdown on `SIGTERM`: stop accepting, finish in-flight, close DB/Redis, exit.

```js
const server = app.listen(PORT);
const shutdown = async (sig) => {
  console.log(`${sig} received`);
  server.close(async () => {
    await pool.end();
    await redis.quit();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref(); // force after timeout
};
["SIGTERM", "SIGINT"].forEach((s) => process.on(s, () => shutdown(s)));
```

**Mistakes:** returning stack traces in production; using 500 for client errors; swallowing errors; different error shapes per endpoint; logging passwords/tokens in error objects.
**Exercise:** Implement the above; write tests for malformed JSON, oversized body, unique violation, unknown route, thrown `TypeError` (must be 500 w/o details).

---

# 19. Logging

| Level           | Use                                          |
| --------------- | -------------------------------------------- |
| `fatal`         | process can't continue                       |
| `error`         | operation failed, needs attention            |
| `warn`          | unexpected but handled (4xx spikes, retries) |
| `info`          | business events, request summaries           |
| `debug`/`trace` | development detail (off in prod)             |

**Structured (JSON) logs** are machine-searchable; avoid string-concatenated logs. **Pino** (fast, JSON, low overhead) is a great default; Winston is flexible (transports, formats).

```bash
npm i pino pino-http
npm i -D pino-pretty
```

```js
import pino from "pino";
import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "*.password",
      "*.token",
      "*.refreshToken",
    ],
    censor: "[REDACTED]",
  },
  ...(process.env.NODE_ENV !== "production" && {
    transport: { target: "pino-pretty" },
  }),
});

app.use(
  pinoHttp({
    logger,
    genReqId: (req, res) => {
      const id = req.headers["x-request-id"] ?? randomUUID();
      res.setHeader("x-request-id", id);
      return id;
    },
    customLogLevel: (req, res, err) =>
      err || res.statusCode >= 500
        ? "error"
        : res.statusCode >= 400
          ? "warn"
          : "info",
  }),
);
// handler: req.log.info({ userId }, 'order created');
```

```js
// Winston equivalent
import winston from "winston";
const w = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
  ),
  transports: [new winston.transports.Console()],
});
```

**Production practices:** log to **stdout** (12-factor) and let the platform ship logs (CloudWatch, Loki, ELK, Datadog); rotate files only if you must write files (`pino-roll`, `winston-daily-rotate-file`, or `logrotate`); include `requestId`, `userId`, `tenantId`; correlate across services by propagating `x-request-id`; redact secrets/PII; sample noisy logs; don't log bodies by default.

**AsyncLocalStorage** gives request-scoped context without passing `req` everywhere (see §38).
**Exercise:** Add Pino + request IDs, redact `authorization`, produce a request that errors, and trace it using only the request ID.

---

# 20. Testing

## 20.1 The pyramid

```mermaid
flowchart TB
  E2E["E2E (few): full stack, real deps, slow"] --> INT["Integration / API (some): app + real DB via Supertest"] --> UNIT["Unit (many): pure logic, fast, mocked edges"]
```

| Type        | Scope                                     | Tools                                  |
| ----------- | ----------------------------------------- | -------------------------------------- |
| Unit        | one function/service, deps mocked         | Vitest/Jest                            |
| Integration | modules + real DB/Redis                   | Vitest + Testcontainers/Docker Compose |
| API         | HTTP in → HTTP out against `app`          | Supertest                              |
| E2E         | deployed-like environment, critical flows | Supertest/Playwright/k6                |

**Vitest vs Jest:** Vitest is fast, ESM-native, Jest-compatible API — good default for new ESM projects. Jest remains widely used (CJS-first; ESM support is experimental-ish).

```bash
npm i -D vitest supertest @vitest/coverage-v8
```

```js
// tests/users.test.js
import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
  vi,
} from "vitest";
import request from "supertest";
import { buildApp } from "../src/app.js";
import { pool } from "../src/database/pool.js";

const app = buildApp();

beforeAll(async () => {
  /* run migrations against TEST database */
});
beforeEach(async () => {
  await pool.query("TRUNCATE users, orders RESTART IDENTITY CASCADE");
});
afterAll(async () => {
  await pool.end();
});

// factories/fixtures
const makeUser = (o = {}) => ({
  email: `u${Date.now()}@t.com`,
  password: "CorrectHorse123!",
  name: "T",
  ...o,
});
async function loginAs(role = "user") {
  const u = makeUser();
  await request(app).post("/api/v1/auth/register").send(u);
  if (role !== "user")
    await pool.query("UPDATE users SET role=$1 WHERE email=$2", [
      role,
      u.email,
    ]);
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({ email: u.email, password: u.password });
  return res.body.data.accessToken;
}

describe("POST /api/v1/users", () => {
  it("creates a user", async () => {
    const res = await request(app)
      .post("/api/v1/auth/register")
      .send(makeUser());
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ success: true });
    expect(res.body.data).not.toHaveProperty("passwordHash");
  });
  it("422 on invalid email", async () => {
    const res = await request(app)
      .post("/api/v1/auth/register")
      .send(makeUser({ email: "nope" }));
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
  it("409 on duplicate", async () => {
    const u = makeUser();
    await request(app).post("/api/v1/auth/register").send(u);
    expect(
      (await request(app).post("/api/v1/auth/register").send(u)).status,
    ).toBe(409);
  });
});

describe("authorization", () => {
  it("401 without token", async () =>
    expect((await request(app).get("/api/v1/users")).status).toBe(401));
  it("403 for non-admin delete", async () => {
    const t = await loginAs("user");
    expect(
      (
        await request(app)
          .delete("/api/v1/users/1")
          .set("Authorization", `Bearer ${t}`)
      ).status,
    ).toBe(403);
  });
  it("admin can delete", async () => {
    /* ... expect 204 */
  });
});

// Unit test with mocking
import { createOrder } from "../src/services/orderService.js";
it("sends email after order", async () => {
  const mailer = { send: vi.fn().mockResolvedValue(true) };
  const repo = { insert: vi.fn().mockResolvedValue({ id: 1 }) };
  await createOrder({ repo, mailer }, { userId: 1, items: [] });
  expect(mailer.send).toHaveBeenCalledOnce();
});
```

**Practices:** isolated test DB (separate database or Testcontainers; truncate between tests or wrap in transaction); deterministic data (factories, fixed clocks via `vi.useFakeTimers()`); test **error and auth paths** as much as happy paths; don't mock what you own heavily (prefer real DB in integration tests); keep tests independent; coverage is a _signal_, not a goal (aim ~80% meaningful on business logic; 100% is rarely worth it).

```bash
npx vitest run --coverage
```

**CI:** run unit + integration on every PR; E2E on main/staging.
**Exercises:** (1) Cover all CRUD + validation + auth paths of one resource. (2) Add a test that fails when someone forgets to scope a query by owner. (3) Mock the mailer & verify retry logic. (4) Add `vi.useFakeTimers` test for token expiry. (5) Measure coverage and write tests for the lowest-covered _business_ file.

---

# 21. API Documentation

**OpenAPI** (spec, YAML/JSON) describes endpoints, schemas, auth, errors. **Swagger UI** renders it; tools generate clients/mocks/contract tests. Treat the spec as a contract — keep it in sync (generate from Zod via `zod-to-openapi`, or write spec-first and validate against it).

```bash
npm i swagger-ui-express yaml
```

```yaml
# openapi.yaml
openapi: 3.0.3
info: { title: Shop API, version: 1.0.0 }
servers: [{ url: http://localhost:3000/api/v1 }]
components:
  securitySchemes:
    bearerAuth: { type: http, scheme: bearer, bearerFormat: JWT }
  schemas:
    User:
      type: object
      required: [id, email]
      properties:
        {
          id: { type: integer },
          email: { type: string, format: email },
          name: { type: string },
        }
    Error:
      type: object
      properties:
        success: { type: boolean, example: false }
        error:
          type: object
          properties:
            {
              code: { type: string, example: USER_NOT_FOUND },
              message: { type: string },
            }
security: [{ bearerAuth: [] }]
paths:
  /users/{id}:
    get:
      summary: Get a user
      parameters:
        [{ name: id, in: path, required: true, schema: { type: integer } }]
      responses:
        "200":
          {
            description: OK,
            content:
              {
                application/json:
                  { schema: { $ref: "#/components/schemas/User" } },
              },
          }
        "401":
          {
            description: Unauthenticated,
            content:
              {
                application/json:
                  { schema: { $ref: "#/components/schemas/Error" } },
              },
          }
        "404":
          {
            description: Not found,
            content:
              {
                application/json:
                  { schema: { $ref: "#/components/schemas/Error" } },
              },
          }
  /users:
    post:
      summary: Create a user
      security: []
      requestBody:
        required: true
        content:
          {
            application/json:
              {
                schema:
                  {
                    type: object,
                    required: [email, password],
                    properties:
                      {
                        email: { type: string },
                        password: { type: string, minLength: 12 },
                        name: { type: string },
                      },
                  },
              },
          }
      responses:
        "201": { description: Created }
        "422":
          {
            description: Validation error,
            content:
              {
                application/json:
                  { schema: { $ref: "#/components/schemas/Error" } },
              },
          }
```

```js
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import { readFileSync } from "node:fs";
app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(YAML.parse(readFileSync("./openapi.yaml", "utf8"))),
);
```

Expose `/docs` only where appropriate (disable or protect in production if the API is private).
**Exercise:** Document auth + one resource with all success/error responses; generate a TypeScript client with `openapi-typescript`; add a CI check validating the spec (`@redocly/cli lint`).

---

# 22. File Uploads

**Multipart/form-data** carries files + fields. **Multer** parses it (use `busboy` directly for streaming).

```bash
npm i multer @aws-sdk/client-s3 @aws-sdk/s3-request-presigner file-type
```

```js
import multer from "multer";
import { randomUUID } from "node:crypto";
import path from "node:path";

const ALLOWED = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["application/pdf", ".pdf"],
]);
const upload = multer({
  storage: multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) =>
      cb(null, randomUUID() + (ALLOWED.get(file.mimetype) ?? "")), // never trust original name
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    ALLOWED.has(file.mimetype)
      ? cb(null, true)
      : cb(new AppError(415, "UNSUPPORTED_TYPE", "File type not allowed")),
});

router.post(
  "/avatar",
  authenticate,
  upload.single("file"),
  async (req, res) => {
    // Client-provided MIME can be forged → verify magic bytes
    const { fileTypeFromFile } = await import("file-type");
    const real = await fileTypeFromFile(req.file.path);
    if (!real || !ALLOWED.has(real.mime)) {
      await fs.rm(req.file.path);
      throw new AppError(415, "UNSUPPORTED_TYPE", "Invalid file content");
    }
    res.status(201).json({ success: true, data: { key: req.file.filename } });
  },
);
```

**Security checklist:** size + count limits; extension/MIME allowlist **and** magic-byte check; random server-generated names; store outside web root and don't serve uploads from the app origin (serve via CDN/separate domain with `Content-Disposition`/proper `Content-Type`, `X-Content-Type-Options: nosniff`); malware scanning for user-shared files; strip image metadata (EXIF); never execute uploaded content; authorize downloads.

**Object storage + presigned URLs (preferred at scale)** — the client uploads **directly to S3**, so large files never hit your API.

```mermaid
sequenceDiagram
  Client->>API: POST /uploads {filename, contentType, size}
  API->>API: authorize, validate type/size, generate key
  API-->>Client: presigned PUT URL (expires 5 min)
  Client->>S3: PUT file directly
  Client->>API: POST /uploads/:id/complete
  API->>S3: HEAD object (verify), mark record ready
```

```js
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
const s3 = new S3Client({ region: process.env.AWS_REGION });
router.post("/uploads", authenticate, async (req, res) => {
  const { contentType } = req.body;
  if (!ALLOWED.has(contentType))
    throw new AppError(415, "UNSUPPORTED_TYPE", "Not allowed");
  const key = `tenants/${req.user.tenantId}/${randomUUID()}${ALLOWED.get(contentType)}`;
  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: process.env.BUCKET,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 300 },
  );
  res.json({ success: true, data: { url, key } });
});
```

**Exercise:** Build the local-upload API with all validations; then add the presigned flow (use LocalStack/MinIO locally); test that an `.exe` renamed `.png` is rejected.

---

# 23. Email and Background Jobs

## 23.1 Email

**SMTP** = protocol to send mail. In production use a transactional provider (SES, Postmark, SendGrid, Resend) with verified domain (SPF, DKIM, DMARC). Locally use **Mailpit/MailHog**.

```bash
npm i nodemailer
```

```js
import nodemailer from "nodemailer";
const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const tpl = {
  verify: ({ name, link }) => ({
    subject: "Verify your email",
    html: `<p>Hi ${escapeHtml(name)},</p><p><a href="${link}">Verify email</a> (expires in 1 hour)</p>`,
    text: `Verify: ${link}`,
  }),
  reset: ({ link }) => ({
    subject: "Reset your password",
    html: `<p><a href="${link}">Reset password</a>. Ignore if this wasn't you.</p>`,
    text: `Reset: ${link}`,
  }),
};
export const sendMail = (to, t) =>
  transport.sendMail({ from: '"Shop" <no-reply@shop.com>', to, ...t });
```

**Never send email inside the request path** — it's slow and fails. Enqueue it.

## 23.2 Background jobs with Redis + BullMQ

**Why queues:** respond fast, retry failures, smooth traffic spikes, isolate slow work, scale workers independently.

```mermaid
flowchart LR
  API[API] -- add job --> Q[(Redis queue)] --> W1[Worker 1] & W2[Worker 2]
  W1 -- fail after N retries --> DLQ[(Failed / dead-letter)]
```

```bash
npm i bullmq ioredis
```

```js
// jobs/queues.js
import { Queue, Worker, QueueEvents } from "bullmq";
import IORedis from "ioredis";
const connection = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
});

export const emailQueue = new Queue("email", {
  connection,
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 1000,
    removeOnFail: false,
  },
});

// producer (in service)
await emailQueue.add(
  "verify",
  { to: user.email, name: user.name, link },
  { jobId: `verify:${user.id}` },
); // jobId dedupes

// worker (separate process: node src/jobs/worker.js)
const worker = new Worker(
  "email",
  async (job) => {
    if (job.name === "verify")
      return sendMail(job.data.to, tpl.verify(job.data));
  },
  { connection, concurrency: 10 },
);
worker.on("failed", (job, err) =>
  logger.error({ jobId: job?.id, err }, "job failed"),
);

// delayed + repeatable
await emailQueue.add("digest", {}, { repeat: { pattern: "0 8 * * *" } });
```

**Retry strategies:** exponential backoff + jitter; cap attempts; distinguish **retryable** (timeouts, 5xx) from **permanent** (validation, 4xx) failures — throw `UnrecoverableError` to skip retries.
**Dead-letter queue (DLQ):** jobs that exhaust retries are kept in the failed set (or moved to a dedicated `*-dlq` queue); alert on DLQ growth; provide tooling to inspect and replay.
**Idempotent workers:** jobs may run **more than once** (at-least-once delivery) → make handlers safe to repeat (dedupe keys, upserts).
**Exercise:** Registration enqueues a verification email; simulate SMTP outage; observe retries and DLQ; replay failed jobs; add Bull Board dashboard.

---

# 24. Redis

**What:** In-memory data-structure server (strings, hashes, lists, sets, sorted sets, streams, pub/sub). Sub-millisecond latency. **Not** a primary database for critical data unless configured/accepted for durability trade-offs.

```bash
docker run -d -p 6379:6379 redis:7-alpine
```

```js
import { createClient } from "redis";
export const redis = createClient({ url: process.env.REDIS_URL });
redis.on("error", (e) => logger.error(e));
await redis.connect();

await redis.set("k", "v", { EX: 60 }); // TTL seconds
await redis.get("k");
await redis.del("k");
await redis.incr("counter");
await redis.expire("k", 30);
await redis.hSet("user:1", { name: "Ada", plan: "pro" });
await redis.zAdd("leaderboard", { score: 100, value: "ada" });
```

## Cache-aside pattern

```mermaid
flowchart LR
  R[Request] --> C{In cache?}
  C -- hit --> RET[Return]
  C -- miss --> DB[(DB)] --> SET[Store in cache with TTL] --> RET
  W[Write/update] --> INV[Invalidate/delete key]
```

```js
export async function getProduct(id) {
  const key = `product:v1:${id}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const row = await repo.findById(id);
  if (row)
    await redis.set(key, JSON.stringify(row), {
      EX: 300 + Math.floor(Math.random() * 60),
    }); // jitter avoids mass expiry
  else await redis.set(key, "null", { EX: 30 }); // negative caching
  return row;
}
export async function updateProduct(id, data) {
  const r = await repo.update(id, data);
  await redis.del(`product:v1:${id}`);
  return r;
}
```

**Cache problems:** _stampede_ (many misses at once → request coalescing/locks, stale-while-revalidate), _stale data_ (TTL + invalidate on write), _penetration_ (negative caching/bloom filter), _hot keys_. "There are only two hard things in computer science: cache invalidation and naming things."

| Use                  | Pattern                                                                                                                                                     |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sessions**         | `SET sess:<id> <json> EX 3600` (`connect-redis`)                                                                                                            |
| **Rate limiting**    | fixed window `INCR` + `EXPIRE`; better: sliding window/token bucket (`rate-limit-redis`, Lua scripts)                                                       |
| **Distributed lock** | `SET lock:x <token> NX PX 10000`; release only if token matches (Lua). Use Redlock cautiously; locks are for efficiency, use DB constraints for correctness |
| **Pub/Sub**          | `publish/subscribe` – fire-and-forget (no persistence). Use Streams/queues for durability                                                                   |
| **Leaderboards**     | sorted sets                                                                                                                                                 |

```js
// Simple fixed-window limiter
async function limit(key, max, windowSec) {
  const n = await redis.incr(key);
  if (n === 1) await redis.expire(key, windowSec);
  return n <= max;
}
// Pub/Sub (needs a dedicated subscriber connection)
const sub = redis.duplicate();
await sub.connect();
await sub.subscribe("notifications", (msg) => console.log("got", msg));
await redis.publish("notifications", JSON.stringify({ userId: 1 }));
```

**Exercise:** Add cache-aside to `GET /products/:id`; measure p50 before/after with `autocannon`; handle invalidation on update; implement a Redis-backed login limiter; simulate stampede with 200 concurrent requests on a cold key and fix it with a lock.

---

# 25. Real-Time Backend

| Tech                         | Direction                                 | Use                                                                  |
| ---------------------------- | ----------------------------------------- | -------------------------------------------------------------------- |
| **WebSocket**                | bi-directional, persistent                | chat, games, collaboration                                           |
| **Socket.IO**                | WS + fallbacks, rooms, acks, reconnection | chat/presence apps (adds protocol overhead; not plain-WS compatible) |
| **SSE** (Server-Sent Events) | server → client, over HTTP                | notifications, live feeds, progress; simpler & proxy-friendly        |

```bash
npm i socket.io
```

```js
import { createServer } from "node:http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: process.env.WEB_ORIGIN } });

io.use((socket, next) => {
  // authenticate the handshake
  try {
    socket.user = jwt.verify(
      socket.handshake.auth.token,
      process.env.JWT_ACCESS_SECRET,
    );
    next();
  } catch {
    next(new Error("unauthorized"));
  }
});

io.on("connection", (socket) => {
  socket.join(`user:${socket.user.sub}`); // personal room for notifications
  socket.on("room:join", async (roomId) => {
    if (!(await canJoin(socket.user, roomId))) return; // authorize every join
    socket.join(`room:${roomId}`);
    io.to(`room:${roomId}`).emit("presence", {
      userId: socket.user.sub,
      status: "online",
    });
  });
  socket.on("message:send", async ({ roomId, text }, ack) => {
    if (typeof text !== "string" || text.length > 2000)
      return ack?.({ ok: false });
    const msg = await messages.insert({
      roomId,
      userId: socket.user.sub,
      text,
    }); // persist first
    io.to(`room:${roomId}`).emit("message:new", msg);
    ack?.({ ok: true, id: msg.id });
  });
  socket.on("disconnect", () => {
    /* update presence */
  });
});
httpServer.listen(3000);

// Notify a user from anywhere (e.g., job worker via Redis adapter)
io.to(`user:${userId}`).emit("notification", { type: "order.shipped" });
```

```js
// SSE
app.get("/events", authenticate, (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.flushHeaders();
  const t = setInterval(
    () => res.write(`data: ${JSON.stringify({ t: Date.now() })}\n\n`),
    5000,
  );
  req.on("close", () => clearInterval(t));
});
```

**Scaling real-time:** connections are **stateful** → use sticky sessions _or_ a shared adapter (`@socket.io/redis-adapter`) so events reach sockets on other nodes; heartbeats/ping-pong to detect dead connections; limit connections per user; backpressure for slow clients; presence stored in Redis with TTL; persist messages before broadcast; plan for reconnect storms.
**Exercise:** Build a chat backend: auth handshake, rooms, persistence, typing indicators, presence, message history REST endpoint with cursor pagination; run 2 server instances with Redis adapter behind nginx.

---

# 26. Performance Optimization

> **Measure first.** "Premature optimization is the root of all evil." Find the bottleneck, change one thing, re-measure.

```mermaid
flowchart LR
  A[Define SLO: p95 < 300ms] --> B[Load test baseline] --> C[Profile / trace] --> D[Fix biggest bottleneck] --> E[Re-measure] --> B
```

| Area           | Techniques                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Event loop** | no sync I/O/CPU in handlers; offload to workers/queues; avoid huge `JSON.parse/stringify`; monitor loop lag                  |
| **DB**         | indexes, `EXPLAIN ANALYZE`, avoid N+1, select needed columns, batch queries, pagination (keyset), pool sizing, read replicas |
| **Caching**    | Redis, HTTP caching (`ETag`, `Cache-Control`), CDN                                                                           |
| **Network**    | `compression` (or at proxy), keep-alive, HTTP/2 at LB, smaller payloads                                                      |
| **Streaming**  | stream big files/exports instead of buffering                                                                                |
| **Memory**     | avoid leaks (unbounded caches/listeners/globals), pagination, streams                                                        |

**Latency percentiles:** p50 = median experience; **p95/p99** = tail latency (what unhappy users feel; averages hide it). Track per route, with error rate and throughput (RED: Rate, Errors, Duration).

```bash
npm i -g autocannon         # or: npx autocannon
autocannon -c 100 -d 30 http://localhost:3000/api/v1/products     # 100 connections, 30s
k6 run loadtest.js          # scenarios, thresholds
node --cpu-prof server.js   # CPU profile → open .cpuprofile in Chrome DevTools
node --inspect server.js    # chrome://inspect
clinic doctor -- node server.js; clinic flame -- node server.js
```

```js
// Event-loop lag
import { monitorEventLoopDelay } from "node:perf_hooks";
const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();
setInterval(() => {
  logger.info({ p99ms: h.percentile(99) / 1e6 }, "loop lag");
  h.reset();
}, 10_000).unref();

// Prisma/pg slow query logging; Postgres: enable pg_stat_statements
// SELECT query, calls, mean_exec_time FROM pg_stat_statements ORDER BY mean_exec_time DESC LIMIT 10;
```

**Finding bottlenecks:** (1) Is it CPU-bound (high CPU, loop lag) or I/O-bound (low CPU, waiting)? (2) Traces/timing per layer (handler → service → DB → external calls). (3) Slowest queries. (4) Memory growth over time (heap snapshots). (5) Check pool saturation & queueing.
**Exercise:** Seed 1M rows; create a slow endpoint; baseline with autocannon; find the cause using `EXPLAIN`; add index; add cache; re-measure; write a before/after table (p50/p95/p99, RPS).

---

# 27. Streams

**What:** Process data in chunks instead of loading everything in memory. **Why:** constant memory for huge files, lower time-to-first-byte, composable pipelines.

| Type          | Example                                                         |
| ------------- | --------------------------------------------------------------- |
| **Readable**  | `fs.createReadStream`, HTTP request (server), `Readable.from()` |
| **Writable**  | `fs.createWriteStream`, HTTP response (server)                  |
| **Duplex**    | TCP socket                                                      |
| **Transform** | `zlib.createGzip()`, CSV parser, custom                         |

**Backpressure:** when the consumer is slower than the producer, `write()` returns `false` → producer must pause until `'drain'`. `pipeline()` handles this and cleans up on errors (**prefer it over `.pipe()`**).

```js
import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";
import { Transform } from "node:stream";
import readline from "node:readline";

// Large-file processing: filter a multi-GB CSV with constant memory
const upper = new Transform({
  transform(chunk, enc, cb) {
    cb(null, chunk.toString().toUpperCase());
  }, // (beware multi-byte split; use setEncoding or readline for text lines)
});
await pipeline(
  createReadStream("huge.csv"),
  upper,
  createGzip(),
  createWriteStream("out.csv.gz"),
);

// Line-by-line
const rl = readline.createInterface({
  input: createReadStream("huge.csv"),
  crlfDelay: Infinity,
});
let errors = 0;
for await (const line of rl) if (line.includes("ERROR")) errors++;

// Custom Readable with async generator
import { Readable } from "node:stream";
const nums = Readable.from(
  (async function* () {
    for (let i = 0; i < 1e6; i++) yield `${i}\n`;
  })(),
);

// HTTP streaming: download large file / CSV export from DB
app.get("/download", (req, res) => {
  res.set({
    "Content-Type": "text/csv",
    "Content-Disposition": 'attachment; filename="export.csv"',
  });
  pipeline(createReadStream("big.csv"), res).catch(() => res.destroy());
});

// Stream DB rows with pg-query-stream
import QueryStream from "pg-query-stream";
app.get("/export", async (req, res) => {
  const client = await pool.connect();
  res.set("Content-Type", "text/csv");
  try {
    const stream = client.query(new QueryStream("SELECT id,email FROM users"));
    const toCsv = new Transform({
      objectMode: true,
      transform(r, _, cb) {
        cb(null, `${r.id},${r.email}\n`);
      },
    });
    await pipeline(stream, toCsv, res);
  } finally {
    client.release();
  }
});
```

**Mistakes:** `readFile` for large files; ignoring `'error'` events; using `.pipe()` without error handling; not releasing DB clients on aborted responses.
**Exercise:** Process a 2 GB generated log file: count status codes by minute using streams; show memory stays flat (`process.memoryUsage()`); compare with `readFile`.

---

# 28. Scalability

|      | Vertical                         | Horizontal                           |
| ---- | -------------------------------- | ------------------------------------ |
| How  | bigger machine                   | more instances                       |
| Pros | simple                           | resilience, near-linear capacity     |
| Cons | ceiling, single point of failure | needs stateless design, coordination |

```mermaid
flowchart TB
  C[Clients] --> CDN[CDN] --> LB[Load Balancer / Reverse proxy: nginx, ALB]
  LB --> A1[API 1] & A2[API 2] & A3[API 3]
  A1 & A2 & A3 --> R[(Redis: cache, sessions, rate limits)]
  A1 & A2 & A3 --> P[(Postgres primary)]
  P --> RR[(Read replica)]
  A1 & A2 & A3 --> Q[(Queue)] --> W[Workers]
```

**Stateless services:** no in-process sessions/uploads/caches that must survive — keep state in DB/Redis/object storage so any instance can serve any request.

| Technique                 | Notes / Trade-off                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Load balancer**         | L4/L7; health checks; algorithms (round-robin, least-conn); sticky sessions only if needed                 |
| **Reverse proxy**         | TLS termination, compression, static, buffering slow clients, rate limiting                                |
| **Node `cluster`**        | one process per core on one machine; in containers prefer one process per container + orchestrator scaling |
| **Worker threads**        | CPU parallelism inside a process                                                                           |
| **Queues**                | absorb spikes, decouple; adds eventual consistency                                                         |
| **DB replicas**           | scale reads; **replication lag** → read-your-writes issues (route recent-writer reads to primary)          |
| **Read/write split**      | repository chooses pool; complexity vs capacity                                                            |
| **Partitioning/sharding** | scale writes/data size; very high complexity — last resort                                                 |
| **Caching/CDN**           | cheapest scaling lever; invalidation complexity                                                            |
| **Microservices**         | scale teams/components independently; operational & distributed-systems cost (§40)                         |

```js
// cluster (when not using an orchestrator)
import cluster from "node:cluster";
import os from "node:os";
if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();
  cluster.on("exit", () => cluster.fork());
} else await import("./server.js");
```

**Service-to-service communication:** sync (REST/gRPC: simple, couples availability → timeouts, retries, circuit breakers) vs async (queues/events: resilient, eventual consistency, harder debugging).
**Order of scaling effort:** fix queries/indexes → cache → scale API horizontally → offload to queues/workers → replicas → partition → split services.
**Exercise:** Run 3 API containers behind nginx; prove statelessness by killing one mid-load; show a sticky-session-dependent bug (in-memory session) and fix it with Redis.

---

# 29. System Design

## 29.1 Framework (use for every design question)

1. **Clarify requirements** — functional (what) & non-functional (scale, latency, availability, consistency, durability, cost).
2. **Estimate** — users, RPS (peak = ~2–10× avg), storage/year, bandwidth, read:write ratio.
3. **API** — endpoints & data model.
4. **High-level design** — components & data flow.
5. **Deep dive** — bottlenecks, DB choice, caching, queues, failure modes.
6. **Trade-offs** — state what you gave up and why.

**Key concepts:** _Availability_ (uptime, redundancy, failover) · _Reliability_ (correct under faults) · _Consistency_ (strong vs eventual) · **CAP:** during a network **P**artition choose **C**onsistency or **A**vailability (it's not "pick 2 of 3" at all times) · _PACELC_ (else latency vs consistency) · _Idempotency_ · _Backpressure_ · _Rate limiting_ (token bucket/sliding window) · _API gateway_ (auth, routing, throttling) · _Service discovery_ (DNS/Consul/K8s) · _Observability_.

**DB selection:** relational for transactions/relations; document for flexible aggregates; key-value (Redis/Dynamo) for simple high-throughput lookups; wide-column (Cassandra) for massive write-heavy; search engine (Elasticsearch/OpenSearch) for full-text; time-series for metrics; object store for blobs.

## 29.2 Designs

### 1) URL Shortener

Requirements: create short link, redirect (read-heavy ~100:1), expiry, analytics; p99 redirect < 50 ms.

```mermaid
flowchart LR
  U[User] --> LB --> API
  API -->|GET /:code| RC[(Redis cache)]
  RC -- miss --> DB[(Postgres/DynamoDB: code→url)]
  API -->|click event| Q[(Queue)] --> AN[Analytics worker] --> OLAP[(Clickhouse/Postgres)]
```

Key decisions: code generation (base62 of a unique ID/counter, or random 7 chars + unique constraint & retry; avoid predictable sequential IDs if enumeration matters); `301` (cacheable, loses analytics) vs `302`; cache hot codes; async click counting; rate-limit creation; validate URLs (block malware/SSRF-like targets).

### 2) E-commerce backend

```mermaid
flowchart TB
  C[Clients] --> GW[API Gateway] --> CAT[Catalog] & CART[Cart] & ORD[Orders] & PAY[Payments] & INV[Inventory]
  ORD -- OrderCreated --> BUS[(Event bus)] --> INV & PAY & NOTIF[Notifications]
  CAT --> ES[(Search index)]
```

Key: inventory reservation (avoid overselling → `UPDATE ... SET stock = stock - $1 WHERE id=$2 AND stock >= $1`), order state machine (`pending → paid → shipped → delivered / cancelled`), idempotent checkout, price snapshot on order lines, cart in Redis/DB, search index fed by events, saga for payment/inventory.

### 3) Chat application

```mermaid
flowchart LR
  C1[Client] <--WS--> GW1[WS Gateway 1] & GW2[WS Gateway 2]
  GW1 & GW2 <--> PS[(Redis Pub/Sub / Kafka)]
  GW1 & GW2 --> MS[Message service] --> DB[(Messages: partition by conversation_id)]
  MS --> PUSH[Push notification service]
```

Key: persist then fan-out; ordering per conversation (sequence/ULID); delivery states (sent/delivered/read); offline users → push + sync on reconnect; presence via heartbeats in Redis w/ TTL; group fan-out strategy; storage partitioning by conversation.

### 4) Notification system

```mermaid
flowchart LR
  EV[Events/API] --> NS[Notification service: prefs, templates, dedupe] --> Q1[(Email queue)] & Q2[(SMS queue)] & Q3[(Push queue)]
  Q1 --> EW[Email worker→SES] ; Q2 --> SW[SMS worker→Twilio] ; Q3 --> PW[Push worker→FCM/APNs]
  EW & SW & PW --> LOG[(Delivery log + retries + DLQ)]
```

Key: user preferences & quiet hours, idempotency (don't double send), per-provider rate limits, retries with backoff, templating/i18n, priority queues (OTP > marketing), webhooks for delivery status.

### 5) Payment system

```mermaid
sequenceDiagram
  Client->>API: POST /payments (Idempotency-Key)
  API->>DB: insert payment (status=created)
  API->>PSP: create payment intent
  PSP-->>Client: client secret → confirms card client-side
  PSP->>API: webhook payment.succeeded (signed)
  API->>DB: verify signature, dedupe event id, update status in tx
  API->>Q: fulfil order / send receipt
```

Key: PSP is source of truth; webhook-driven state; idempotency; ledger (double-entry) for money movement; reconciliation job; never store card data (PCI scope reduction). (§30)

### 6) Multi-tenant SaaS

```mermaid
flowchart TB
  R[Request acme.app.com] --> GW[Gateway: resolve tenant] --> API[API: tenant context] --> POOL[(Shared DB: tenant_id + RLS)]
  API --> BIG[(Dedicated DB for enterprise tenants)]
  API --> RC[(Redis keys prefixed tenant:)]
```

Key: isolation model per tier; tenant in every query/cache key/log; noisy-neighbor limits (per-tenant rate limit/quotas); per-tenant config & feature flags. (§31)

**Exercises:** Do a full 45-minute write-up (requirements → estimates → API → diagram → deep dive → trade-offs) for each of the six; then implement a thin slice of #1 (shortener) with Redis caching.

---

# 30. Payments

## 30.1 Provider-agnostic concepts

| Concept            | Meaning                                                                                                               |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| **Payment intent** | Your server's record of "customer intends to pay X for Y"; carries state through the lifecycle                        |
| **States**         | `created → requires_action → processing → succeeded / failed / canceled` → `refunded / partially_refunded / disputed` |
| **Webhooks**       | PSP → your server async events; **source of truth** for outcome (client redirect can be faked/lost)                   |
| **Idempotency**    | Same request key ⇒ same result, no duplicate charge                                                                   |
| **Reconciliation** | Periodically compare your records with PSP/bank reports; fix drift                                                    |
| **Money type**     | integer minor units + currency code                                                                                   |

```mermaid
stateDiagram-v2
  [*] --> created
  created --> processing
  processing --> succeeded
  processing --> failed
  created --> canceled
  succeeded --> refunded
  succeeded --> disputed
```

**Rules:** never trust amounts from the client (compute server-side from order); verify webhook signatures (HMAC over the **raw** body); dedupe by event ID; handle out-of-order and duplicate events; respond 2xx quickly then process via queue; make state transitions guarded (can't go `failed → succeeded` unless PSP says so); keep an immutable payment-events table; log everything with correlation IDs; avoid touching raw card data (use hosted fields/tokens → PCI scope reduction); alert on webhook failures.

```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY, order_id BIGINT NOT NULL REFERENCES orders(id),
  amount_cents INT NOT NULL CHECK (amount_cents > 0), currency CHAR(3) NOT NULL,
  status TEXT NOT NULL, provider TEXT NOT NULL, provider_ref TEXT UNIQUE,
  idempotency_key TEXT UNIQUE, created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE payment_events (provider_event_id TEXT PRIMARY KEY, payment_id UUID, type TEXT, payload JSONB, received_at TIMESTAMPTZ DEFAULT now());
```

## 30.2 Idempotent create (generic)

```js
router.post("/payments", authenticate, async (req, res) => {
  const key = req.get("idempotency-key");
  if (!key)
    throw new AppError(400, "IDEMPOTENCY_KEY_REQUIRED", "Header required");
  const existing = await payments.findByKey(key);
  if (existing) return res.status(200).json({ success: true, data: existing }); // replay
  const order = await orders.findOwned(req.body.orderId, req.user.sub); // amount from DB, not client
  try {
    const p = await payments.insert({
      id: randomUUID(),
      orderId: order.id,
      amount: order.totalCents,
      currency: order.currency,
      status: "created",
      idempotencyKey: key,
    });
    const intent = await psp.createIntent(
      { amount: p.amount, currency: p.currency, metadata: { paymentId: p.id } },
      { idempotencyKey: key },
    );
    await payments.setProviderRef(p.id, intent.id);
    res
      .status(201)
      .json({
        success: true,
        data: { id: p.id, clientSecret: intent.clientSecret },
      });
  } catch (e) {
    if (e.code === "23505")
      return res
        .status(409)
        .json({ success: false, error: { code: "DUPLICATE_REQUEST" } });
    throw e;
  }
});
```

## 30.3 Webhook handler (generic pattern)

```js
// raw body needed for signature verification — mount BEFORE express.json() for this path
app.post(
  "/webhooks/psp",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const expected = createHmac("sha256", process.env.PSP_WEBHOOK_SECRET)
      .update(req.body)
      .digest("hex");
    const given = req.get("x-psp-signature") ?? "";
    if (
      given.length !== expected.length ||
      !timingSafeEqual(Buffer.from(given), Buffer.from(expected))
    )
      return res.sendStatus(400);
    const event = JSON.parse(req.body);
    const inserted = await pool.query(
      "INSERT INTO payment_events (provider_event_id, type, payload) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING 1",
      [event.id, event.type, event],
    );
    if (inserted.rowCount === 0) return res.sendStatus(200); // duplicate → already handled
    await paymentQueue.add("process-event", { eventId: event.id }); // process async, idempotently
    res.sendStatus(200);
  },
);
```

**Retry handling:** PSP retries until 2xx → your handler must be fast and idempotent. **Reconciliation job:** nightly fetch PSP transactions, diff against `payments`, flag mismatches.

## 30.4 Provider-specific (example only: Stripe)

Stripe maps to the above: `PaymentIntent` (intent), `stripe.webhooks.constructEvent(rawBody, sigHeader, secret)` (signature verification), `Idempotency-Key` header supported natively, `payment_intent.succeeded` / `.payment_failed` / `charge.refunded` events. Razorpay, PayPal, Adyen, etc. have analogous concepts — keep provider code behind an **adapter** (`PaymentProvider` interface) so your domain logic stays provider-agnostic.

**Exercise:** Build the above against a provider's **test mode** (or a mock PSP you write): duplicate-click test, duplicate-webhook test, out-of-order events test, amount-tampering test.

---

# 31. Multi-Tenant SaaS

**Multi-tenancy:** one application serving many customers (tenants) with logically isolated data/config.

| Model                                             | Isolation                                                                   | Cost/Ops                                   | Good for                           |
| ------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------- |
| **Shared DB, shared schema** (`tenant_id` column) | Logical (app + optional **RLS**)                                            | Cheapest, easiest to scale to many tenants | most SaaS, many small tenants      |
| **Schema-per-tenant**                             | Stronger                                                                    | Migrations ×N, catalog bloat at thousands  | tens–hundreds of mid tenants       |
| **Database-per-tenant**                           | Strongest (compliance, per-tenant backup/restore, noisy-neighbor isolation) | Highest ops/cost, connection mgmt          | enterprise/regulated tenants       |
| **Hybrid**                                        | Tier-based                                                                  | Complexity                                 | free/shared + enterprise/dedicated |

**Tenant identification:** subdomain (`acme.app.com`), custom domain, header (`X-Tenant-ID` — only trusted when authenticated and verified against membership), or JWT claim (`tid`). **Never** trust an unverified tenant ID from the body.

```js
// middleware/tenant.js
export const resolveTenant = async (req, res, next) => {
  const slug = req.hostname.split(".")[0];
  const tenant =
    (await tenantCache.get(slug)) ?? (await tenants.findBySlug(slug));
  if (!tenant || tenant.status !== "active")
    throw new NotFoundError("TENANT_NOT_FOUND");
  req.tenant = tenant;
  tenantContext.run({ tenantId: tenant.id }, next); // AsyncLocalStorage so repos/loggers know the tenant
};
// After authenticate: ensure token's tenant matches resolved tenant
export const assertTenantMatch = (req, _res, next) =>
  req.user.tid === req.tenant.id ? next() : next(new ForbiddenError());
```

```js
// repository ALWAYS scopes by tenant
export const projects = {
  list: (tenantId) =>
    pool
      .query("SELECT * FROM projects WHERE tenant_id=$1 ORDER BY id", [
        tenantId,
      ])
      .then((r) => r.rows),
  get: (tenantId, id) =>
    pool
      .query("SELECT * FROM projects WHERE tenant_id=$1 AND id=$2", [
        tenantId,
        id,
      ])
      .then((r) => r.rows[0]),
};
```

**Defense in depth: Postgres Row-Level Security**

```sql
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON projects USING (tenant_id = current_setting('app.tenant_id')::bigint);
-- per request/transaction:  SET LOCAL app.tenant_id = '42';
-- (app DB role must NOT be table owner / BYPASSRLS)
```

**Tenant-aware everything:** cache keys `t:{tenantId}:products:...`; logs include `tenantId`; rate limits/quotas per tenant (noisy neighbor); object storage prefix per tenant; background jobs carry `tenantId` and re-establish context; unique constraints are `(tenant_id, email)`; migrations must handle all tenants; per-tenant feature flags/plans; tenant offboarding/data export/deletion.
**Exercise:** Build a projects/tasks API with shared-schema tenancy + RLS; write a test where tenant A's admin tries to read tenant B's project by ID (expect 404) via API **and** via direct SQL with RLS enabled.

---

# 32. Docker

**Concepts:** _Image_ = immutable layered filesystem + metadata; _Container_ = running instance (isolated process); _Dockerfile_ = build recipe; _Compose_ = multi-container local orchestration; _Volume_ = persistent data.

```dockerfile
# Dockerfile — multi-stage, small, non-root
FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY src ./src
COPY package*.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s CMD wget -qO- http://localhost:3000/health/live || exit 1
CMD ["node", "src/server.js"]
```

(If using TypeScript/build step add a `build` stage and copy only `dist`.)

```text
# .dockerignore
node_modules
.git
.env
*.log
coverage
Dockerfile
docker-compose*.yml
```

```yaml
# docker-compose.yml (development)
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:app@db:5432/app
      REDIS_URL: redis://redis:6379
      NODE_ENV: development
    depends_on:
      db: { condition: service_healthy }
      redis: { condition: service_started }
    develop:
      watch: [{ action: sync, path: ./src, target: /app/src }]
  worker:
    build: .
    command: node src/jobs/worker.js
    environment:
      {
        DATABASE_URL: postgres://app:app@db:5432/app,
        REDIS_URL: redis://redis:6379,
      }
    depends_on: [db, redis]
  db:
    image: postgres:16-alpine
    environment:
      { POSTGRES_USER: app, POSTGRES_PASSWORD: app, POSTGRES_DB: app }
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      {
        test: ["CMD-SHELL", "pg_isready -U app"],
        interval: 5s,
        timeout: 3s,
        retries: 10,
      }
    ports: ["5432:5432"]
  redis:
    image: redis:7-alpine
volumes: { pgdata: {} }
```

```bash
docker compose up --build -d
docker compose logs -f api
docker compose exec db psql -U app
docker compose down -v
docker build -t shop-api:1.0.0 . && docker run --rm -p 3000:3000 --env-file .env shop-api:1.0.0
```

**Production practices:** pin base image versions (consider digests); multi-stage; non-root user; `npm ci --omit=dev`; no secrets in images/layers (inject at runtime); one process per container; handle `SIGTERM` (use `node` as PID 1 directly or `tini`/`--init`); health/readiness endpoints; resource limits; scan images (`trivy`, `docker scout`); small images (alpine/distroless/slim; note musl differences for native modules); log to stdout; read-only filesystem where possible; layer-order for cache (copy package files before source).
**Exercise:** Containerize your API with the above; run it with Postgres + Redis + worker; kill `db` and observe API behavior/health checks; reduce image size and record before/after.

---

# 33. CI/CD

**Git workflow:** trunk-based or GitHub Flow: short-lived branches → PR → review → CI green → merge → deploy. Conventional commits (§37). Protect `main` (required checks + reviews).

```yaml
# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push: { branches: [main] }
concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: postgres, POSTGRES_DB: test }
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-timeout 5s --health-retries 10
      redis:
        image: redis:7
        ports: ["6379:6379"]
    env:
      DATABASE_URL: postgres://postgres:postgres@localhost:5432/test
      REDIS_URL: redis://localhost:6379
      JWT_ACCESS_SECRET: ci-secret-ci-secret-ci-secret-ci-secret
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm audit --audit-level=high
      - run: npm run migrate:up
      - run: npm test -- --coverage
  docker:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write, id-token: write }
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with: { registry: ghcr.io, username: "${{ github.actor }}", password: "${{ secrets.GITHUB_TOKEN }}" }
      - uses: docker/build-push-action@v6
        with: { context: ., push: true, tags: "ghcr.io/${{ github.repository }}:${{ github.sha }}", cache-from: type=gha, cache-to: "type=gha,mode=max" }
  deploy-staging:
    needs: docker
    runs-on: ubuntu-latest
    environment: staging          # environment-scoped secrets + optional manual approval for production
    steps:
      - run: echo "Deploy image ${{ github.sha }} (e.g., aws ecs update-service via OIDC role)"
```

**Pipeline stages:** lint → unit/integration tests → security scan → build image → push registry → deploy staging → smoke tests → (approval) → deploy production → monitor/rollback.
**Environment management:** separate `dev/staging/prod` with their own secrets, DBs, domains; config via env vars; GitHub **Environments** for secrets/approvals; prefer **OIDC** to cloud over long-lived keys; run migrations as a controlled step; support rollback (previous image tag; backward-compatible migrations).
**Deployment strategies:** rolling, blue/green, canary; feature flags to decouple deploy from release.
**Exercise:** Create the pipeline for your project; make a PR that breaks a test and observe blocking; add a Docker build and push; add a staging deploy job (even a simulated one).

---

# 34. Cloud Deployment (AWS)

```mermaid
flowchart TB
  U[Users] --> R53[Route 53 DNS] --> CF[CloudFront CDN + WAF]
  CF -->|static/uploads| S3[(S3)]
  CF -->|/api| ALB[Application Load Balancer, HTTPS via ACM]
  subgraph VPC
    subgraph Public subnets
      ALB
      NAT[NAT Gateway]
    end
    subgraph Private subnets
      ECS1[ECS Fargate: API tasks x N]
      WRK[ECS Fargate: worker tasks]
      RDS[(RDS PostgreSQL Multi-AZ)]
      EC[(ElastiCache Redis)]
    end
  end
  ALB --> ECS1
  ECS1 --> RDS & EC & S3
  WRK --> RDS & EC
  ECS1 -.secrets.-> SM[Secrets Manager]
  ECS1 & WRK -.logs/metrics.-> CW[CloudWatch]
  IAM[IAM roles: task role / execution role] -.-> ECS1
```

| Service                                   | Role for a Node API                                                                                                                                                   |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **EC2**                                   | Raw VMs; most control & ops burden (patching, scaling, Node/process mgmt) — OK for simple/legacy or special needs                                                     |
| **ECS (Fargate)**                         | Run containers without managing servers; common default for Node APIs. (EKS if you need Kubernetes.)                                                                  |
| **RDS**                                   | Managed PostgreSQL: backups, Multi-AZ failover, read replicas, patching (Aurora for scale/perf)                                                                       |
| **S3**                                    | Object storage: uploads, exports, static assets, backups                                                                                                              |
| **CloudFront**                            | CDN, TLS at edge, caching, WAF integration                                                                                                                            |
| **ALB**                                   | L7 load balancing, health checks (`/health/ready`), TLS termination w/ ACM certs, path routing                                                                        |
| **Route 53**                              | DNS, health-based routing                                                                                                                                             |
| **IAM**                                   | Least-privilege roles: **task role** (what app can do, e.g., `s3:PutObject` on one bucket) vs **execution role** (pull image, write logs); no long-lived keys in code |
| **Secrets Manager / SSM Parameter Store** | DB creds, API keys; rotation; injected into task env at start                                                                                                         |
| **CloudWatch**                            | Logs, metrics, alarms, dashboards; (X-Ray/OTel for traces)                                                                                                            |
| **SQS/SNS/EventBridge**                   | Managed queues/pub-sub/events (alternative or complement to BullMQ)                                                                                                   |

**Deployment flow:** push image to **ECR** → update ECS task definition → rolling deploy behind ALB (min healthy %, health checks, circuit-breaker rollback) → autoscale on CPU/RPS/queue depth.
**Security & ops:** DB and Redis in private subnets (security groups allow only the API SG); HTTPS only; secrets not in env files; IAM least privilege; automated RDS backups + tested restore; Multi-AZ; separate AWS accounts per environment; IaC (Terraform/CDK) not click-ops; budgets/alerts; WAF + rate limiting at edge; IMDSv2 (SSRF defense).
**Cost reminder:** NAT gateways, idle RDS, and data transfer surprise people — set budgets.
**Exercise:** (Free tier/LocalStack) Deploy the container to ECS Fargate behind an ALB; RDS in private subnets; secrets from Secrets Manager; CloudWatch alarm on 5xx rate; document the architecture and the rollback procedure.

---

# 35. Observability

**Monitoring** = watching known signals against thresholds ("is the thing I predicted would break, broken?"). **Observability** = ability to ask _new_ questions of a running system from its telemetry (high-cardinality, correlated logs + metrics + traces) to debug unknown unknowns.

| Pillar      | Answers                                           | Tools                                      |
| ----------- | ------------------------------------------------- | ------------------------------------------ |
| **Logs**    | What happened (events, errors)                    | Pino → CloudWatch/Loki/ELK                 |
| **Metrics** | How is it trending (rates, latencies, saturation) | Prometheus + Grafana, CloudWatch           |
| **Traces**  | Where did time go across services                 | OpenTelemetry → Jaeger/Tempo/X-Ray/Datadog |

```js
// Health endpoints
app.get("/health/live", (_, res) => res.json({ status: "ok" })); // process is up; K8s/ECS restarts if failing
app.get("/health/ready", async (_, res) => {
  // can serve traffic; LB removes from rotation if failing
  try {
    await Promise.all([pool.query("SELECT 1"), redis.ping()]);
    res.json({ status: "ready" });
  } catch (e) {
    res.status(503).json({ status: "not_ready" });
  }
});
```

```js
// Prometheus metrics
import client from "prom-client";
client.collectDefaultMetrics();
const httpDuration = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "HTTP duration",
  labelNames: ["method", "route", "status"],
  buckets: [0.01, 0.05, 0.1, 0.3, 0.5, 1, 2, 5],
});
app.use((req, res, next) => {
  const end = httpDuration.startTimer();
  res.on("finish", () =>
    end({
      method: req.method,
      route: req.route?.path ?? "unmatched",
      status: res.statusCode,
    }),
  );
  next();
});
app.get("/metrics", async (_, res) =>
  res.type(client.register.contentType).send(await client.register.metrics()),
); // protect/internal only
```

Label by **route pattern** not raw URL (avoid cardinality explosion).

```js
// OpenTelemetry (tracing.js — load first: node --import ./tracing.js src/server.js)
import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
new NodeSDK({
  serviceName: "shop-api",
  traceExporter: new OTLPTraceExporter(),
  instrumentations: [getNodeAutoInstrumentations()],
}).start();
```

```yaml
# prometheus.yml
scrape_configs:
  - job_name: api
    static_configs: [{ targets: ["api:3000"] }]
```

**What to alert on (symptoms, not causes):** error rate (5xx), p95/p99 latency, saturation (CPU, memory, event-loop lag, DB pool wait, queue depth), availability probes, DLQ size, payment/webhook failures. Every alert should be actionable; link to a runbook.
**Error tracking:** Sentry (grouping, release tracking, source maps) for exceptions with context.
**SLI/SLO:** SLI = measured indicator (e.g., % requests < 300 ms); SLO = target (99.5%); error budget guides release pace.
**Exercise:** Add `/metrics`, run Prometheus + Grafana via Compose, build a dashboard (RPS, error %, p95), create an alert on 5xx > 2% for 5m; add OTel tracing and find a slow DB span.

---

# 36. Production Architecture

```mermaid
flowchart TB
  C[Client: web / mobile] --> CDN[CDN / WAF] --> LB[Load Balancer: TLS, health checks]
  LB --> API[API Servers xN: Node + Express]
  subgraph App["Inside each API server"]
    direction TB
    MW[Middleware: security, request-id, logging, rate limit, auth, validation] --> RT[Routes] --> CT[Controllers: HTTP only] --> SV[Services: business logic] --> RP[Repositories: data access]
  end
  API --> App
  RP --> DB[(PostgreSQL primary + replicas)]
  SV --> RD[(Redis: cache / rate limit / locks)]
  SV --> Q[(Queue: BullMQ/SQS)] --> WK[Background workers: email, payments, reports]
  WK --> DB
  API & WK --> OBS[Logs + Metrics + Traces + Alerts]
  API --> OS[(Object storage)]
```

| Layer             | Responsibility                                  | Must NOT                              |
| ----------------- | ----------------------------------------------- | ------------------------------------- |
| **CDN/WAF**       | cache static/public GETs, DDoS/bot protection   | hold business logic                   |
| **Load balancer** | distribute, TLS, health checks                  | keep state                            |
| **Middleware**    | cross-cutting concerns                          | contain business rules                |
| **Controllers**   | parse/validate input, call service, map to HTTP | contain SQL or business logic         |
| **Services**      | business rules, orchestration, transactions     | know about `req/res`                  |
| **Repositories**  | persistence queries, mapping                    | contain business decisions            |
| **Database**      | system of record                                | be bypassed by caches for correctness |
| **Redis**         | speed & ephemeral coordination                  | be sole source of critical truth      |
| **Queue/workers** | async/retriable/slow work                       | assume exactly-once delivery          |

**12-factor highlights:** config in env; stateless processes; logs to stdout; disposable processes (fast start, graceful stop); dev/prod parity; backing services as attached resources; admin tasks (migrations) as one-off processes.
**Production readiness checklist:** graceful shutdown ✔ health/readiness ✔ structured logs ✔ metrics/traces ✔ rate limiting ✔ timeouts on every outbound call ✔ retries with backoff + circuit breakers ✔ idempotent writes ✔ DB migrations backward-compatible ✔ backups tested ✔ secrets managed ✔ least privilege ✔ dependency scanning ✔ load tested ✔ runbooks ✔ rollback plan ✔.

---

# 37. Code Quality

```bash
npm i -D eslint @eslint/js globals prettier eslint-config-prettier husky lint-staged @commitlint/{cli,config-conventional}
```

```js
// eslint.config.js (flat config)
import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
export default [
  js.configs.recommended,
  prettier,
  {
    languageOptions: {
      globals: globals.node,
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-console": "warn",
      eqeqeq: "error",
      "prefer-const": "error",
      "no-return-await": "off",
    },
  },
];
```

```json
// .prettierrc
{ "singleQuote": true, "semi": true, "printWidth": 100, "trailingComma": "all" }
```

**ESLint** finds bugs/patterns; **Prettier** formats (don't argue about style). Run both in pre-commit (husky + lint-staged) **and** CI.

| Principle                  | Meaning (Node example)                                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Naming**                 | `camelCase` vars/functions, `PascalCase` classes, `UPPER_SNAKE` constants, `kebab-case` files; names reveal intent (`getActiveUsers` not `getData`) |
| **Clean code**             | small functions, one level of abstraction, early returns, no magic numbers, comments explain _why_                                                  |
| **SRP** (S)                | a service handles one responsibility (OrderService ≠ EmailSender)                                                                                   |
| **OCP** (O)                | extend via new strategy/adapter, not editing a switch in 10 places                                                                                  |
| **LSP** (L)                | substitutable implementations (any `PaymentProvider` works)                                                                                         |
| **ISP** (I)                | small focused interfaces/contracts                                                                                                                  |
| **DIP** (D)                | depend on abstractions; inject repo/mailer into services                                                                                            |
| **DRY**                    | don't duplicate _knowledge_ (don't over-abstract coincidental similarity)                                                                           |
| **KISS / YAGNI**           | simplest thing that works; don't build for imaginary futures                                                                                        |
| **Separation of concerns** | layers in §36                                                                                                                                       |

```js
// Dependency injection (plain functions/factories — no framework needed)
export const makeOrderService = ({
  orderRepo,
  paymentProvider,
  mailer,
  logger,
}) => ({
  async place(userId, items) {
    /* uses injected deps → easy to test with fakes */
  },
});
// composition root (server.js) wires real implementations; tests wire fakes
```

**Conventional commits:** `feat(auth): add refresh token rotation`, `fix(orders): prevent oversell`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`; `feat!:` / `BREAKING CHANGE:` footer. Enables changelogs & semantic versioning.
**Code review checklist:** correctness · tests · security (authz, validation, injection) · error handling · naming/readability · performance (N+1, unbounded loops) · observability (logs/metrics) · migrations safe · docs/API spec updated · small PR size.
**Exercise:** Refactor a 300-line route file into controller/service/repo with DI; add lint-staged + commitlint; review a teammate's (or your old) PR using the checklist.

---

# 38. Advanced Node.js

| Tool                  | Use when                                                            | Don't use when                                                               |
| --------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Worker threads**    | CPU-bound work (image/PDF processing, parsing, crypto, compression) | I/O-bound work (async already handles it); spawning per request (use a pool) |
| **Cluster**           | Utilize all cores on a VM without an orchestrator                   | Containers/K8s (scale containers instead)                                    |
| **Child processes**   | Run external programs/other runtimes; isolate risky/crashy work     | Simple tasks that a library handles; with unsanitized input in shells        |
| **Streams**           | Large/unbounded data, proxying, ETL                                 | Small payloads (adds complexity)                                             |
| **EventEmitter**      | In-process decoupling                                               | Cross-process/durable events (use queues/brokers)                            |
| **AsyncLocalStorage** | Request context (requestId, tenant, user) in logs/repos             | Passing a couple of params is simpler; hot paths where overhead matters      |
| **AbortController**   | Cancel fetch/timers/streams; timeouts; client disconnects           | —                                                                            |
| **Web Streams**       | Cross-runtime code, `fetch` bodies                                  | Node-native streams are fine otherwise (interop via `Readable.fromWeb`)      |
| **perf_hooks**        | Measure durations, event-loop delay                                 | —                                                                            |

```js
// AsyncLocalStorage
import { AsyncLocalStorage } from "node:async_hooks";
export const als = new AsyncLocalStorage();
app.use((req, res, next) =>
  als.run({ requestId: req.id, userId: req.user?.sub }, next),
);
export const ctx = () => als.getStore() ?? {};
logger.info({ ...ctx() }, "inside deep service code, no req needed");

// AbortController: cancel work when client disconnects
app.get("/slow", async (req, res) => {
  const ac = new AbortController();
  req.on("close", () => ac.abort());
  try {
    const r = await fetch("https://slow.example", { signal: ac.signal });
    res.json(await r.json());
  } catch (e) {
    if (e.name !== "AbortError") throw e;
  }
});

// Worker pool with piscina
import Piscina from "piscina";
const pool = new Piscina({
  filename: new URL("./resize-worker.js", import.meta.url).href,
});
app.post("/resize", async (req, res) =>
  res.json(await pool.run({ path: req.body.path })),
);

// Performance measurement
import { performance, PerformanceObserver } from "node:perf_hooks";
performance.mark("a");
await work();
performance.mark("b");
performance.measure("work", "a", "b");
```

## Memory & GC (V8 basics)

- V8 heap: **young generation** (short-lived, frequent cheap scavenges) and **old generation** (long-lived, mark-sweep/compact). Large allocations/retained references → longer GC pauses.
- Default heap limit depends on version/system; tune with `--max-old-space-size=<MB>` (in containers set below the container limit).
- **Leak sources:** unbounded caches/Maps, event listeners never removed, closures retaining large objects, timers never cleared, global arrays, per-request data stored in module scope.
- **Find leaks:** `process.memoryUsage()` trend → heap snapshots (`node --inspect`, compare 2–3 snapshots in DevTools; or `v8.writeHeapSnapshot()`), `--heap-prof`, look at retained size & retainers.
- **Hidden classes/shapes:** keep object shapes consistent; avoid `delete` on hot objects; don't mix types in arrays in hot paths.

```js
import v8 from "node:v8";
v8.writeHeapSnapshot(); // writes .heapsnapshot
console.log(process.memoryUsage().heapUsed / 1e6, "MB");
```

**Advanced event-loop behavior:** microtask/nextTick starvation (§6.4); long synchronous loops → partition work with `setImmediate` yielding; libuv threadpool saturation (4 threads by default; `UV_THREADPOOL_SIZE`) delays `fs`, `crypto.pbkdf2/scrypt`, `dns.lookup`, `zlib` — if many concurrent password hashes stall unrelated fs calls, that's why.
**Exercise:** (1) Build a deliberate memory leak (growing Map) and find it via snapshots. (2) Show thread-pool starvation with 20 concurrent `crypto.pbkdf2`. (3) Add ALS-based request context to logs. (4) Implement a worker pool endpoint and compare p99 vs main-thread.

---

# 39. Backend Design Patterns

```js
// MVC — Model (data), View (JSON representation/serializer), Controller (HTTP). In APIs: "view" = response shaping.

// Layered + Repository + Service
class UserRepository {
  // data-access abstraction
  constructor(pool) {
    this.pool = pool;
  }
  async findById(id) {
    return (
      (await this.pool.query("SELECT * FROM users WHERE id=$1", [id]))
        .rows[0] ?? null
    );
  }
}
class UserService {
  // business logic
  constructor({ userRepo, mailer }) {
    Object.assign(this, { userRepo, mailer });
  }
  async getOrThrow(id) {
    const u = await this.userRepo.findById(id);
    if (!u) throw new NotFoundError("USER_NOT_FOUND");
    return u;
  }
}

// Factory — create objects without exposing construction logic
const createStorage = (type) =>
  ({ local: () => new LocalStorage(), s3: () => new S3Storage() })[type]?.() ??
  (() => {
    throw new Error("unknown");
  })();

// Strategy — swap algorithms at runtime
const pricing = {
  regular: (t) => t,
  vip: (t) => t * 0.9,
  blackFriday: (t) => t * 0.7,
};
const price = (total, customerType) =>
  (pricing[customerType] ?? pricing.regular)(total);

// Adapter — wrap third-party API behind your interface
class StripeAdapter {
  constructor(sdk) {
    this.sdk = sdk;
  }
  async charge({ amount, currency }) {
    const i = await this.sdk.paymentIntents.create({ amount, currency });
    return { id: i.id, status: i.status };
  }
}
class RazorpayAdapter {
  /* same charge() signature */
}

// Observer / EventEmitter — in-process domain events
const events = new EventEmitter();
events.on("user.registered", (u) => emailQueue.add("welcome", u));
events.on("user.registered", (u) => analytics.track("signup", u.id));
events.emit("user.registered", user);

// Dependency Injection — constructor / factory injection; composition root wires everything (§37)

// Middleware / Chain of responsibility — Express itself.
// Unit of Work/Transaction script — withTx(fn) (§12)
// Circuit breaker — stop calling a failing dependency (library: opossum)
import CircuitBreaker from "opossum";
const breaker = new CircuitBreaker(callPsp, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 10_000,
});
breaker.fallback(() => ({ status: "unavailable" }));
```

**Event-driven architecture:** components communicate by publishing/consuming events (in-process emitter → durable broker like Kafka/SQS/RabbitMQ/Redis Streams). Pros: decoupling, scalability, extensibility. Cons: eventual consistency, tracing difficulty, duplicate/out-of-order handling, schema evolution. **Outbox pattern:** write the event to an `outbox` table in the same DB transaction as the state change; a relay publishes it — avoids "DB committed but event lost".
**When NOT to use patterns:** don't add Repository/Factory/Strategy until you feel the pain (duplication, testing difficulty, variation points).
**Exercise:** Implement payment provider Strategy + Adapter with two fake providers; add an Outbox table + relay worker; unit-test services with fake repositories (no DB).

---

# 40. Microservices

```mermaid
flowchart LR
  subgraph Monolith
    A[Users] --- B[Orders] --- C[Payments]
  end
  subgraph Modular["Modular Monolith: one deployable, strict module boundaries"]
    M1[users module] -.public API only.-> M2[orders module] -.-> M3[payments module]
  end
  subgraph Micro["Microservices: separate deployables + DBs"]
    S1[Users svc] --> D1[(DB)]
    S2[Orders svc] --> D2[(DB)]
    S3[Payments svc] --> D3[(DB)]
  end
```

|            | Monolith                 | Modular monolith               | Microservices                                                       |
| ---------- | ------------------------ | ------------------------------ | ------------------------------------------------------------------- |
| Deploy     | one                      | one                            | many                                                                |
| Boundaries | informal                 | enforced in code               | enforced by network                                                 |
| Data       | shared DB                | shared DB, module-owned tables | DB per service                                                      |
| Complexity | low                      | low–medium                     | **high** (network failures, versioning, observability, consistency) |
| Fits       | small team/early product | most products for a long time  | large orgs, independent scaling/deploy cadence, clear domains       |

**Start with a (modular) monolith.** Move to microservices when you have _real_ pain: independent scaling needs, team coordination bottlenecks, differing tech/compliance needs, fault isolation. A "distributed monolith" (services that must deploy together) is the worst of both worlds.

**Service boundaries:** align with business capabilities / bounded contexts (DDD), not technical layers or tables; each owns its data; no shared database.
**Communication:** sync REST/gRPC (timeouts, retries w/ backoff+jitter, circuit breakers, idempotency); async messaging (queues/events, at-least-once → idempotent consumers). **API gateway** for auth, routing, rate limiting, aggregation (BFF pattern).
**Distributed transactions:** no ACID across services → **Saga**: sequence of local transactions with compensations.

```mermaid
sequenceDiagram
  Order->>Order: create order (PENDING)
  Order->>Payment: reserve payment
  Payment-->>Order: PaymentSucceeded
  Order->>Inventory: reserve stock
  Inventory-->>Order: StockReservationFailed
  Order->>Payment: compensate: refund
  Order->>Order: mark CANCELLED
```

Choreography (services react to events; simple but hard to follow) vs orchestration (central coordinator; explicit flow).
**Also needed:** service discovery (DNS/K8s/Consul), centralized logging + distributed tracing + correlation IDs, contract testing (Pact), versioned APIs/events, CI/CD per service, config management, per-service SLOs.
**Exercise:** Take your e-commerce monolith, restructure into modules with explicit public interfaces + lint rule forbidding cross-module deep imports; then extract Notifications as a service consuming events from a queue; write down the new failure modes you introduced.

---

# 41. Practical Projects

> Each project: do it **after** the matching chapters. Build → test → document → (deploy). Keep a `README` and ADRs (short decision records) in each.

### Beginner

#### P1. CLI Notes App

- **Requirements:** add/list/search/delete notes from the terminal; persists to JSON file.
- **Features:** `notes add "text" --tag work`, `list`, `search`, `delete <id>`, export.
- **Schema:** `{ id, text, tags[], createdAt }` in `notes.json`.
- **Commands (endpoints):** `add | list | get | edit | delete | search | export`.
- **Structure:** `bin/notes.js`, `src/store.js`, `src/commands/*`.
- **Tech:** Node core (`fs/promises`, `util.parseArgs`, `readline`).
- **Milestones:** (1) add/list (2) delete/edit (3) search/tags (4) atomic writes (write temp → rename) (5) tests.
- **Testing:** unit tests for store with temp dir. **Security:** path handling, no `eval`. **Deploy:** publish as `npm link`/npm package. **Stretch:** encrypted notes (`crypto`), sync to a server.

#### P2. File Manager

- **Req/Features:** list, copy, move, delete, search by name/extension, size summary, dedupe by hash (streams).
- **Structure:** `src/{commands,lib}`; **Tech:** `fs`, `path`, `crypto`, `stream`.
- **Milestones:** list+stat → recursive walk → streaming hash → duplicate finder → dry-run/confirm flags.
- **Testing:** temp dirs; **Security:** prevent path traversal outside a configured root, handle symlinks.
- **Stretch:** watch mode (`fs.watch`), progress bars.

#### P3. Basic HTTP Server (no Express)

- **Req:** routing, JSON body parsing, static files, logging, 404/405/400/413 handling.
- **Endpoints:** `GET /`, `GET /time`, `POST /echo`, `GET /files/*`.
- **Structure:** `server.js`, `router.js`, `middleware.js`; **Tech:** `http`, `url`, `fs`, streams.
- **Milestones:** router → body parser w/ size limit → static streaming w/ `Content-Type`/ETag → graceful shutdown.
- **Testing:** `node:test` + `fetch`. **Security:** path traversal, body limits, timeouts. **Stretch:** keep-alive tuning, gzip.

#### P4. Simple REST API (in-memory → DB)

- **Req:** CRUD for `books`; validation; pagination; consistent errors.
- **Endpoints:** `GET/POST /api/v1/books`, `GET/PATCH/DELETE /api/v1/books/:id`.
- **Schema:** `books(id, title, author, isbn unique, year, created_at)`.
- **Structure:** `app.js, server.js, routes/, controllers/, services/, repositories/`.
- **Tech:** Express, Zod, Postgres (`pg`), Vitest+Supertest.
- **Milestones:** in-memory → validation → Postgres+migrations → tests → OpenAPI docs → Docker.
- **Security:** parameterized queries, body limits, helmet. **Deploy:** Compose. **Stretch:** ETag/conditional GET.

### Intermediate

#### P5. Task Management API

- **Features:** projects, tasks, labels, assignees, due dates, status workflow, filters/sort/search, comments.
- **Schema:** `users, projects, project_members, tasks(project_id, assignee_id, status, priority, due_at), labels, task_labels, comments`.
- **Endpoints:** `/projects`, `/projects/:id/tasks`, `/tasks/:id`, `/tasks/:id/comments`, `/tasks?status=&assignee=&due_before=&q=`.
- **Milestones:** CRUD → relations/joins → filtering/pagination → auth + membership authz → soft delete → activity log → tests.
- **Testing:** authz matrix (owner/member/outsider). **Security:** IDOR prevention. **Deploy:** Docker + CI. **Stretch:** recurring tasks via cron queue, webhooks.

#### P6. Blog API

- **Features:** posts (draft/published), categories, tags, comments w/ moderation, slugs, full-text search, RSS.
- **Schema:** `users, posts(slug unique, status, published_at), categories, tags, post_tags, comments(status)`; Postgres `tsvector` index.
- **Endpoints:** `GET /posts`, `GET /posts/:slug`, `POST /posts`, `PATCH /posts/:id`, `POST /posts/:id/publish`, `GET /feed.xml`.
- **Security:** sanitize markdown/HTML, author-only edits, rate limit comments. **Testing:** slug uniqueness, draft visibility. **Stretch:** cache published posts in Redis with invalidation, image uploads to S3.

#### P7. Authentication API

- **Features:** register, login, logout, refresh rotation, email verification, password reset, lockout, sessions list/revoke, optional TOTP MFA.
- **Schema:** `users, refresh_tokens(family_id, token_hash, revoked_at, expires_at), email_tokens, login_attempts`.
- **Endpoints:** `/auth/{register,login,logout,refresh,verify-email,forgot-password,reset-password}`, `/auth/sessions`.
- **Milestones:** hashing → login/JWT → refresh rotation + reuse detection → email flows via queue → throttling → MFA.
- **Testing:** token tampering, expiry (fake timers), reuse detection, enumeration resistance. **Security requirements:** everything in §14/§16. **Stretch:** OAuth (Google) login.

#### P8. E-commerce API

- **Features:** catalog, search, cart, checkout, orders, inventory, coupons, admin management, order emails.
- **Schema:** `products, variants, inventory, carts, cart_items, orders, order_items(price_snapshot), addresses, coupons, payments`.
- **Endpoints:** `/products`, `/cart`, `/cart/items`, `/checkout`, `/orders`, `/orders/:id/cancel`, `/admin/products`.
- **Milestones:** catalog → cart → transactional checkout (stock decrement w/ constraint) → order state machine → mock payments → emails (queue) → admin RBAC → caching.
- **Testing:** concurrency test: two buyers, 1 item left → exactly one succeeds. **Security:** server-side pricing, authz. **Stretch:** search with Postgres FTS/OpenSearch.

### Advanced

#### P9. Real-Time Chat Backend

- **Features:** auth, 1:1 + group rooms, history, presence, typing, read receipts, attachments, notifications.
- **Schema:** `users, conversations, participants, messages(conversation_id, seq, sender_id, body), receipts`.
- **Endpoints:** REST `/conversations`, `/conversations/:id/messages?before=`; WS events `message:send/new`, `typing`, `presence`.
- **Tech:** Socket.IO + Redis adapter, Postgres, Redis presence. **Milestones:** single node → persistence → rooms authz → Redis adapter + 2 nodes → rate limits → load test 5k connections.
- **Testing:** socket integration tests, reconnect/ordering. **Security:** per-room authz, message size limit, flood control. **Stretch:** end-to-end encryption design doc, push notifications.

#### P10. URL Shortener

- **Features:** create (custom alias optional), redirect, expiry, click analytics, QR, per-user dashboard, abuse reporting.
- **Schema:** `links(code unique, url, user_id, expires_at, created_at)`, `clicks(code, ts, country, ua_hash)` (partition by month).
- **Endpoints:** `POST /api/v1/links`, `GET /:code`, `GET /api/v1/links/:code/stats`, `DELETE /api/v1/links/:code`.
- **Milestones:** CRUD → Redis cache → async click queue → rate limiting → analytics aggregation → load test (target p99 < 50 ms cached).
- **Security:** URL validation, SSRF/unsafe domain blocklist, anti-enumeration, rate limits. **Stretch:** multi-region reads, bloom filter for non-existent codes.

#### P11. Payment Backend

- **Features:** create payment intents, webhooks, refunds, ledger, reconciliation, idempotency.
- **Schema:** `payments, payment_events, refunds, ledger_entries (double-entry), idempotency_keys`.
- **Endpoints:** `POST /payments`, `POST /payments/:id/refund`, `POST /webhooks/:provider`, `GET /payments/:id`.
- **Milestones:** state machine → idempotent create → webhook verify/dedupe → queue processing → refunds → reconciliation CLI → provider adapter swap.
- **Testing:** duplicate/out-of-order webhooks, tampered amounts, concurrent identical requests. **Security:** raw-body HMAC, secrets, PII/PCI minimization. **Stretch:** retries/dunning for subscriptions.

#### P12. Notification Service

- **Features:** email/SMS/push channels, templates, user preferences, scheduling, batching, delivery tracking, retries, DLQ.
- **Schema:** `templates, notifications, deliveries(status, attempts, provider_id), preferences, suppression_list`.
- **Endpoints:** `POST /notifications`, `GET /notifications/:id`, `PUT /users/:id/preferences`, `POST /webhooks/delivery`.
- **Milestones:** single channel → queue per channel → retries/backoff → preferences/quiet hours → dedupe → provider failover → dashboards.
- **Security:** per-service API keys, template injection prevention, unsubscribe links. **Stretch:** priority queues, rate-limit per provider.

#### P13. Multi-Tenant SaaS Backend

- **Features:** tenant onboarding, subdomains, users/roles per tenant, projects, quotas/plans, audit log, per-tenant rate limits.
- **Schema:** `tenants, memberships(role), plans, usage, audit_log` + tenant-scoped domain tables with RLS.
- **Milestones:** tenant resolution → scoped repos → RLS → per-tenant rate limit/quotas → ALS logging context → data export/offboarding → isolation test suite.
- **Security:** isolation tests are mandatory; cache key prefixing. **Stretch:** database-per-tenant for enterprise tier.

#### P14. Event-Driven Order Processing System

- **Services:** orders, inventory, payments, notifications communicating through a broker (RabbitMQ/SQS/Redis Streams/Kafka).
- **Features:** saga (reserve stock → charge → confirm / compensate), outbox pattern, idempotent consumers, DLQ, replay, tracing.
- **Schema:** each service owns its DB; `outbox`, `processed_messages(message_id)`.
- **Milestones:** modular monolith with events → outbox + relay → split inventory → saga compensations → chaos tests (kill a service mid-saga) → distributed tracing.
- **Testing:** failure injection, duplicate delivery, ordering. **Stretch:** event versioning/schema registry.

---

# 42. Practice Exercises

> Difficulty: 🟢 easy · 🟡 medium · 🔴 hard. Do them in order within each group. Write a test or a demonstration for each.

### Node.js fundamentals (1–8)

1. 🟢 Print `process.argv`, `process.env.HOME`, `os.platform()`, memory usage.
2. 🟢 Read a JSON file with `fs/promises`, modify a field, write it back atomically.
3. 🟢 Recursively list files in a directory with sizes using `path` + `fs`.
4. 🟡 Build a CLI (`util.parseArgs`) that counts words/lines/bytes of a file.
5. 🟡 Create a custom `EventEmitter` job-runner that emits `start/progress/done/error`.
6. 🟡 Hash a 1 GB file with `crypto` using streams; compare with `readFile` memory.
7. 🔴 Implement `resolveInside(base, userPath)` that defeats `../`, encoded traversal, and symlink escapes.
8. 🔴 Write a mini `npm run`-like task runner using `child_process`.

### Async programming (9–16)

9. 🟢 Convert callback `fs` code to promises, then to async/await.
10. 🟢 Predict & verify output of 5 snippets mixing `nextTick`, promises, timers, `setImmediate`.
11. 🟡 Implement `Promise.all`, `allSettled`, `race` yourself.
12. 🟡 `retry(fn, { retries, baseMs, jitter })` with exponential backoff.
13. 🟡 `withTimeout(promise, ms)` using `AbortController`.
14. 🟡 `mapLimit(items, concurrency, fn)` preserving order.
15. 🔴 Build an async task queue with priorities and concurrency control.
16. 🔴 Demonstrate microtask starvation and fix it with yielding.

### HTTP (17–24)

17. 🟢 `curl -v` a site; identify method, status, headers, caching info.
18. 🟢 Raw `http` server: `/health` JSON + proper 404.
19. 🟡 Parse JSON body manually with size limit and `413`.
20. 🟡 Serve static files with streaming and correct `Content-Type`.
21. 🟡 Implement `ETag` + `If-None-Match` → `304`.
22. 🟡 Demonstrate and fix a CORS preflight failure.
23. 🔴 Implement a tiny reverse proxy with `http.request` (streaming, header forwarding).
24. 🔴 Implement HTTP range requests (`206 Partial Content`) for video streaming.

### Express (25–34)

25. 🟢 Hello-world + 3 routes with params and query.
26. 🟢 Add `express.json`, a 404 handler, and error handler.
27. 🟡 Request-ID + timing + logging middleware.
28. 🟡 Split routes into `Router` modules with versioning.
29. 🟡 Build a `validate(zod)` middleware.
30. 🟡 Implement per-route rate limiting (in-memory).
31. 🟡 Serve `/docs` Swagger UI.
32. 🔴 Build your own tiny Express-like router with `use`, `get`, middleware chain, and error handling.
33. 🔴 Implement graceful shutdown with in-flight request tracking.
34. 🔴 Add a feature-flag middleware controlled by Redis.

### REST APIs (35–44)

35. 🟢 CRUD `todos` with correct status codes.
36. 🟢 Add pagination with `page/limit` and `meta`.
37. 🟡 Add sorting with a whitelist (`sort=-createdAt,title`).
38. 🟡 Add filtering (`status`, `priority`, date range) + search.
39. 🟡 Implement cursor/keyset pagination.
40. 🟡 `PATCH` with partial validation; reject unknown fields.
41. 🟡 Idempotency-Key support for `POST`.
42. 🔴 Optimistic concurrency with `ETag/If-Match` or `version` column.
43. 🔴 Bulk operations endpoint with partial success reporting (`207`-style body).
44. 🔴 Versioned API (`v1`/`v2`) with a breaking change handled via adapter.

### Databases (45–56)

45. 🟢 Create tables with constraints; insert/select via `pg` parameterized queries.
46. 🟢 Write 5 joins (inner, left, aggregate, subquery, CTE) on a sample schema.
47. 🟡 Write migrations (up/down) for 3 tables.
48. 🟡 Implement a money-transfer transaction; simulate a mid-way failure.
49. 🟡 Seed 1M rows; measure a query before/after index with `EXPLAIN ANALYZE`.
50. 🟡 Connection pool: reproduce pool exhaustion (forget `release`), fix it.
51. 🟡 Mongo: model a blog (embed vs reference), index, aggregate top tags.
52. 🟡 Reproduce N+1 with an ORM; fix with join/include.
53. 🔴 Implement keyset pagination with a composite index; compare to OFFSET at page 10,000.
54. 🔴 Demonstrate a lost-update race; fix via `SELECT ... FOR UPDATE`, atomic update, or version column.
55. 🔴 Zero-downtime migration: rename a column using expand/backfill/contract.
56. 🔴 Row-Level Security policy for tenant isolation + test.

### Authentication (57–64)

57. 🟢 Hash/verify passwords with argon2; show salts differ.
58. 🟡 Register/login returning a short-lived JWT.
59. 🟡 Cookie-based session using Redis store.
60. 🟡 Refresh token flow (hashed storage, cookie, rotation).
61. 🟡 Password-reset tokens: single-use, expiring, hashed.
62. 🟡 Email verification via queue.
63. 🔴 Refresh-token **reuse detection** that revokes the whole family.
64. 🔴 TOTP MFA enrollment/verification with backup codes.

### Authorization (65–70)

65. 🟢 `requireRole('admin')` middleware.
66. 🟡 Permission map + `requirePermission`.
67. 🟡 Ownership checks scoped in SQL (`WHERE id=$1 AND user_id=$2`).
68. 🟡 Policy functions with unit tests (table-driven).
69. 🔴 Multi-tenant authz: tenant claim + membership + role; isolation tests.
70. 🔴 Delegated access: share a resource with another user with view/edit permission.

### Security (71–80)

71. 🟢 Add helmet; document each header.
72. 🟡 Exploit and fix a SQL injection in a toy endpoint.
73. 🟡 Exploit and fix NoSQL operator injection.
74. 🟡 Mass assignment exploit/fix with strict schemas.
75. 🟡 Redis-based login throttling (IP + account).
76. 🟡 Upload API rejecting disguised executables via magic bytes.
77. 🟡 CORS allowlist; test with disallowed origin.
78. 🔴 SSRF-safe URL fetcher (DNS resolve, private-range block, redirect handling).
79. 🔴 Constant-time webhook signature verification + replay protection (timestamp tolerance).
80. 🔴 Threat model your capstone using STRIDE; list top 10 risks and mitigations.

### Testing (81–88)

81. 🟢 Unit tests for pure utility functions.
82. 🟡 Supertest API tests for CRUD.
83. 🟡 Test DB lifecycle: migrate → seed → truncate per test.
84. 🟡 Mock mailer/queue; assert calls and payloads.
85. 🟡 Auth tests: 401/403/404 matrix.
86. 🟡 Fake timers for token expiry/rate-limit windows.
87. 🔴 Concurrency test (two parallel checkouts, one item).
88. 🔴 Contract test between your API and OpenAPI spec (validate responses).

### Redis (89–92)

89. 🟢 TTL key expiry experiment (`SET EX`, `TTL`).
90. 🟡 Cache-aside with invalidation + hit/miss metrics.
91. 🟡 Sliding-window rate limiter with sorted sets or Lua.
92. 🔴 Distributed lock with token-checked release + stampede protection.

### Queues (93–95)

93. 🟡 BullMQ email job with retries/backoff.
94. 🟡 Delayed + repeatable job (daily digest).
95. 🔴 Idempotent worker + DLQ inspector/replay tool.

### Performance (96–98)

96. 🟡 Baseline with `autocannon`; find slowest endpoint; optimize; compare p50/p95/p99.
97. 🟡 Detect event-loop blocking via `monitorEventLoopDelay`; fix with worker.
98. 🔴 Find a memory leak via heap snapshots in a leaky server.

### Docker (99–102)

99. 🟢 Dockerize a Node app (non-root, `.dockerignore`).
100. 🟡 Compose: API + Postgres + Redis + worker with healthchecks.
101. 🟡 Multi-stage build; reduce image size by >50%; scan with Trivy.
102. 🔴 Make the container shut down gracefully on `docker stop` within 10 s.

### Deployment (103–106)

103. 🟡 GitHub Actions: lint + test + build on PRs.
104. 🟡 Build/push image to GHCR/ECR on merge.
105. 🔴 Deploy to ECS Fargate/Fly/Render with health-checked rolling deploy and rollback test.
106. 🔴 Add CloudWatch/Grafana alert for 5xx rate and test it by injecting failures.

### System design (107–112)

107. 🟡 Design a URL shortener (45 min, written).
108. 🟡 Design a rate limiter service.
109. 🟡 Design a notification system.
110. 🔴 Design a chat system for 10M users.
111. 🔴 Design a payment system with idempotency + reconciliation.
112. 🔴 Design multi-tenant SaaS with tiered isolation and noisy-neighbor protection.

---

# 43. Debugging Practice

## 43.1 Tools

| Tool                    | How                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **console**             | `console.log/error/table/time/trace/dir(obj,{depth:null})` — quick, but remove/replace with a logger               |
| **Node inspector**      | `node --inspect-brk src/server.js` → `chrome://inspect` or VS Code attach                                          |
| **VS Code debugger**    | `.vscode/launch.json` below                                                                                        |
| **Breakpoints**         | line, conditional (`user.id === 42`), logpoints (no code change), exception breakpoints (pause on uncaught)        |
| **Stack traces**        | read **top-down for the first frame in _your_ code**; `node --stack-trace-limit=50`; `Error.cause` chains          |
| **Memory**              | heap snapshots (3-snapshot technique), `--heap-prof`, `process.memoryUsage()`                                      |
| **CPU**                 | `--cpu-prof`, `clinic flame`, DevTools Profiler (look for wide flat bars)                                          |
| **Event-loop blocking** | `monitorEventLoopDelay`, `clinic doctor`, 0x flamegraphs                                                           |
| **Database**            | query logging, `EXPLAIN ANALYZE`, `pg_stat_activity` (blocked/long queries), `pg_stat_statements`, lock inspection |
| **API**                 | `curl -v`, Postman/Bruno/HTTPie, request IDs, compare against OpenAPI, check proxies/headers                       |

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "API",
      "program": "${workspaceFolder}/src/server.js",
      "runtimeArgs": ["--env-file=.env"],
      "skipFiles": ["<node_internals>/**"]
    },
    { "type": "node", "request": "attach", "name": "Attach", "port": 9229 }
  ]
}
```

**Method:** reproduce → minimize → hypothesize → verify (one change at a time) → fix → add regression test → write down root cause.

## 43.2 Intentionally broken code (find & fix)

```js
// BUG 1: Request hangs
app.get('/users/:id', async (req, res) => {
  const user = await repo.find(req.params.id);
  if (!user) res.status(404).json({ error: 'nf' });      // missing return
  res.json(user);                                        // → "Cannot set headers after they are sent"
});

// BUG 2: Pool exhaustion after ~10 requests
app.post('/transfer', async (req, res) => {
  const client = await pool.connect();
  await client.query('BEGIN');
  await client.query('UPDATE ...');                      // if this throws → no ROLLBACK, no release
  await client.query('COMMIT'); client.release();
  res.sendStatus(204);
});

// BUG 3: Items processed out of order / finishes before done
items.forEach(async (item) => { await save(item); });
res.json({ done: true });                                // responds before saves finish

// BUG 4: Event loop blocked
app.get('/report', (req, res) => {
  const data = JSON.parse(fs.readFileSync('huge.json', 'utf8'));
  res.json(data.rows.sort(heavyCompare));
});

// BUG 5: Memory leak
const cache = {};
app.get('/p/:id', async (req, res) => { cache[req.params.id + Date.now()] = await load(req.params.id); res.json(cache[...]); });

// BUG 6: Auth bypass
const token = req.headers.authorization;                 // forgot "Bearer " parsing
const payload = jwt.decode(token);                       // decode ≠ verify!

// BUG 7: Mass assignment + SQL injection
await pool.query(`UPDATE users SET ${Object.keys(req.body).map(k => `${k}='${req.body[k]}'`)} WHERE id=${req.params.id}`);

// BUG 8: Race condition (oversell)
const p = await db.product(id); if (p.stock > 0) await db.update(id, { stock: p.stock - 1 });

// BUG 9: Unhandled rejection crashes the process
emitter.on('data', async (d) => { await process(d); });  // thrown error → unhandledRejection

// BUG 10: Wrong error status & info leak
catch (e) { res.status(200).json({ error: e.stack, query: sql }); }
```

**Answers (cover until you've tried):** 1 add `return` · 2 `try/catch/finally` with `ROLLBACK` + `release` (use `withTx`) · 3 `await Promise.all(items.map(save))` before responding · 4 stream/paginate, async IO, worker for sort · 5 bounded LRU / TTL cache, sane keys · 6 parse the `Bearer` scheme and use `jwt.verify` with algorithm pinning · 7 whitelist fields via schema + parameterized query with static column list · 8 atomic `UPDATE ... SET stock=stock-1 WHERE id=$1 AND stock>0` and check `rowCount` · 9 wrap with try/catch and handle errors · 10 log internally, return generic body with a correct 5xx.

**Debug drills:** (1) Run a leaky server under `autocannon`; take 3 heap snapshots; identify the retainer. (2) Make `/block` endpoint; find it with `clinic doctor`. (3) Use `pg_stat_activity` to find a query stuck on a lock you created with two `psql` sessions. (4) Trace one request across API → queue → worker via request ID in logs.

---

# 44. Interview Preparation

## Beginner (30)

1. What is Node.js and why is it popular for backends?
2. Is Node.js a language, framework, or runtime? _(Runtime for JS.)_
3. What is V8?
4. What does "single-threaded" mean in Node.js?
5. What is non-blocking I/O?
6. What is the difference between synchronous and asynchronous code?
7. What is a callback? What is the error-first convention?
8. What is callback hell and how do you avoid it?
9. What is a Promise? Name its states.
10. What does `async/await` do under the hood? _(Syntactic sugar over promises; `await` suspends the async function, returning control to the event loop.)_
11. Difference between `require` and `import`?
12. What is `package.json`? `package-lock.json`?
13. `dependencies` vs `devDependencies`?
14. What is `npm ci` vs `npm install`?
15. What does `^1.2.3` mean in semver?
16. What is `process.env` used for? Why not hard-code secrets?
17. What is `__dirname` and how do you get it in ESM?
18. What is middleware in Express?
19. What are `req`, `res`, and `next`?
20. How do you handle errors in Express?
21. What is the difference between `app.use` and `app.get`?
22. What are route params vs query params?
23. What is `express.json()` for?
24. GET vs POST vs PUT vs PATCH vs DELETE?
25. What do 200, 201, 204, 400, 401, 403, 404, 500 mean?
26. What is REST?
27. What is CORS?
28. What is JWT? Is it encrypted? _(No: signed and base64url-encoded; contents are readable.)_
29. Why hash passwords? Why not encrypt them?
30. What is a database index (high level)?

## Intermediate (40)

1. Explain the event loop phases.
2. `process.nextTick` vs `Promise.then` vs `setImmediate` vs `setTimeout(0)` ordering?
3. What is the libuv thread pool, and what uses it?
4. What blocks the event loop? How do you detect and fix it?
5. `Promise.all` vs `allSettled` vs `race` vs `any`?
6. How do you limit concurrency across many async tasks?
7. What are streams? Why use them? What is backpressure?
8. `pipe` vs `pipeline`?
9. What is the difference between `exec`, `execFile`, `spawn`, `fork`?
10. When use worker threads vs cluster vs child processes?
11. What is graceful shutdown? How do you implement it?
12. How do you structure a large Express app?
13. Explain controller/service/repository responsibilities.
14. How does Express handle async errors (v4 vs v5)?
15. How do you design a REST endpoint for pagination, filtering, sorting?
16. Offset vs cursor pagination?
17. What is idempotency? Which methods are idempotent? How to make POST idempotent?
18. PUT vs PATCH?
19. 401 vs 403? 400 vs 422? When 404 instead of 403?
20. How do you version an API?
21. SQL injection: what and how to prevent?
22. NoSQL injection example and prevention?
23. XSS vs CSRF; how do cookies/`SameSite` affect CSRF?
24. How do you store passwords? Why argon2/bcrypt?
25. Sessions vs JWT trade-offs?
26. Explain access/refresh tokens and rotation.
27. How do you revoke a JWT?
28. RBAC vs ABAC; what is IDOR/BOLA?
29. What is a database transaction? ACID?
30. What are isolation levels? What anomalies (dirty/non-repeatable/phantom)?
31. What is the N+1 problem?
32. How do indexes work and when can they hurt?
33. What is connection pooling and why does it matter?
34. SQL vs NoSQL: how would you choose?
35. Embedding vs referencing in MongoDB?
36. What is cache-aside? Cache invalidation strategies? Cache stampede?
37. Redis data structures and use cases beyond caching?
38. Why use a job queue? What is at-least-once delivery?
39. Unit vs integration vs E2E tests; what to mock?
40. What is Docker image vs container; multi-stage builds; why non-root?

## Advanced (50)

1. Walk through what happens from an HTTP request arriving to the response in Node/Express (kernel → libuv → V8 → middleware).
2. How does Node handle 10k concurrent connections with one thread?
3. What starves the event loop: nextTick vs microtasks vs timers? Show an example.
4. How do you diagnose high p99 latency with low CPU? _(Likely I/O wait, pool exhaustion, GC, locks, downstream.)_
5. How do you find and fix a memory leak in production?
6. How does V8 GC work (generational, scavenge, mark-sweep-compact)? Impact on latency?
7. Explain `AsyncLocalStorage` and its cost.
8. How would you handle CPU-bound tasks in a Node API?
9. Explain Node streams internals: buffering, `highWaterMark`, flow modes.
10. How does `cluster` share a port? Downsides in containers?
11. How do you build a reliable webhook receiver?
12. Design idempotent payment creation end to end.
13. How do you prevent double-spend/oversell under concurrency? _(Atomic conditional updates, row locks, unique constraints, serializable isolation, retries.)_
14. Optimistic vs pessimistic locking?
15. Explain Postgres MVCC, vacuum, and bloat.
16. Explain `EXPLAIN ANALYZE` output; seq scan vs index scan vs bitmap; why might the planner ignore an index?
17. Composite index column order; covering indexes; partial indexes.
18. How do you perform zero-downtime schema migrations?
19. Read replicas: replication lag problems and mitigation.
20. Sharding/partitioning strategies and trade-offs.
21. CAP theorem and PACELC — real examples.
22. Strong vs eventual consistency; read-your-writes; causal consistency.
23. Design a rate limiter (token bucket vs sliding window; distributed implementation).
24. Redis persistence (RDB/AOF), eviction policies, cluster vs sentinel.
25. Distributed locks: correctness issues (fencing tokens, clock drift) — when not to use them.
26. Exactly-once delivery: myth vs practice (idempotent consumers + dedupe).
27. Outbox pattern — what problem does it solve?
28. Saga: choreography vs orchestration; compensating actions.
29. Monolith vs modular monolith vs microservices — decision criteria.
30. How do you handle partial failure/timeouts/retries across services? (circuit breaker, bulkhead, backoff + jitter, deadlines.)
31. Kafka vs RabbitMQ vs SQS vs Redis Streams.
32. Design a notification system at scale.
33. Design a URL shortener (ID generation, caching, analytics).
34. Design a chat system (fan-out, ordering, presence, storage).
35. Design multi-tenant SaaS isolation models.
36. How do you secure JWT-based APIs? (alg pinning, key rotation/JWKS, audience, short TTL, revocation strategy)
37. OAuth2 / OIDC flows: Authorization Code + PKCE vs Client Credentials.
38. SSRF — how it happens in Node and how to defend (including DNS rebinding).
39. Prototype pollution — how and how to defend.
40. ReDoS and request-size DoS mitigation.
41. OWASP API Top 10 — discuss 5 in depth.
42. How do you manage secrets across environments?
43. Horizontal scaling of WebSockets (adapter, sticky sessions, pub/sub).
44. Observability: logs vs metrics vs traces; RED/USE methods; SLI/SLO/error budgets.
45. Kubernetes/ECS: liveness vs readiness vs startup probes; graceful termination sequence.
46. Blue/green vs canary vs rolling; DB migration compatibility.
47. How would you design CI/CD for a monorepo of services?
48. Load balancer algorithms; L4 vs L7; connection draining.
49. How do you load test and interpret results (coordinated omission, saturation curves, Little's Law)?
50. You inherit a slow, flaky Node API with no tests — what is your 30/60/90-day plan?

## Model answers (important ones)

**Event loop:** Node runs JS on one thread. libuv's loop cycles through phases — timers → pending callbacks → poll (I/O) → check (`setImmediate`) → close. After each callback, Node drains `process.nextTick` then the promise-microtask queue. Slow sync code blocks everything since no other callback can run.

**Why one thread handles many connections:** Sockets are non-blocking; the OS notifies readiness (epoll/kqueue/IOCP). The loop only runs short JS callbacks, never waiting on I/O. Waiting time is spent by the OS/DB, not the thread.

**nextTick vs setImmediate vs setTimeout(0):** nextTick (and promise microtasks) run immediately after the current operation, before the loop proceeds; `setTimeout(0)` fires in the timers phase (≥1 ms); `setImmediate` fires in the check phase after poll. In the main module, timeout-vs-immediate order is nondeterministic; inside an I/O callback, immediate is first.

**401 vs 403:** 401 = not authenticated (no/invalid credentials); 403 = authenticated but not permitted. Use 404 when revealing existence is itself sensitive.

**Preventing SQL injection:** parameterized queries/prepared statements (user data never concatenated into SQL), whitelist dynamic identifiers (sort columns), least-privilege DB user, validate input, ORM (safe by default but beware raw queries).

**Sessions vs JWT:** Sessions keep state server-side (easy revocation, needs shared store). JWTs are self-contained & verifiable without lookup (scales simply, hard to revoke before expiry → short TTL + refresh tokens + denylist when needed). For first-party browser apps, HttpOnly cookie sessions are often simplest and safest.

**Refresh rotation:** Each refresh issues a new refresh token and invalidates the old. Reusing an old one signals theft → revoke the whole token family and force re-login. Store only hashes of refresh tokens.

**Idempotency:** An operation whose repetition has the same effect as one execution. GET/PUT/DELETE are idempotent by spec; POST isn't — add an `Idempotency-Key`, persist key→response under a unique constraint, return the stored response on replay.

**Preventing oversell:** Do the check-and-decrement atomically: `UPDATE products SET stock=stock-1 WHERE id=$1 AND stock>0` and verify `rowCount===1`. Alternatives: `SELECT ... FOR UPDATE` in a transaction, or optimistic versioning with retry. Don't read-then-write in app code.

**N+1:** Fetching a list (1 query) then querying per item (N queries). Fix with JOIN/`include`/batching (`WHERE id = ANY($1)`) or DataLoader.

**Cache-aside + stampede:** App checks cache, on miss reads DB and populates with TTL; writes invalidate. Stampede = many concurrent misses on an expired hot key → mitigate with request coalescing/locking, TTL jitter, stale-while-revalidate.

**At-least-once & idempotent consumers:** Brokers can redeliver after failures/timeouts. Make handlers idempotent (dedupe on message ID in the same transaction as the side effect, upserts) rather than hoping for exactly-once.

**Microservices vs modular monolith:** Microservices buy independent deployment/scaling and team autonomy at the cost of distributed-system complexity (network failure, data consistency, observability, ops). Start modular monolith; split when a boundary has distinct scaling, ownership, or compliance pressure.

**CAP:** In a network partition, a distributed system must choose consistency (reject/err some requests) or availability (serve possibly stale). Without partitions you can have both — the trade-off then is latency vs consistency (PACELC).

**Liveness vs readiness:** Liveness = "process is not wedged; restart me if failing". Readiness = "dependencies OK, send me traffic; remove me from LB if failing". Don't put downstream DB checks in liveness (causes restart storms).

**Backpressure:** When a producer outruns a consumer, buffers grow. Streams signal via `write()` returning `false` + `'drain'`; `pipeline` handles it. Same principle applies to queues (bounded queues, concurrency limits, load shedding).

**Worker threads vs cluster vs child_process:** Workers = CPU parallelism within one process (shared memory via `SharedArrayBuffer`/transfer). Cluster = multiple processes sharing a server port (scale across cores). Child process = run separate programs/isolated workloads.

---

# 45. Backend Engineer Checklist

Progress left→right, top→bottom. Don't tick unless you've **built and tested** it.

```text
── Foundation ─────────────────────────────────────
[ ] JavaScript fundamentals (closures, async, classes, modules)
[ ] Node.js fundamentals (runtime, core modules, npm)
[ ] Event loop (can predict execution order, explain phases)
[ ] Async patterns (promises, concurrency limits, cancellation)
[ ] HTTP (methods, status codes, headers, caching, CORS, TLS)
[ ] Git & terminal fluency

── Build APIs ─────────────────────────────────────
[ ] Express (routing, middleware, error handling)
[ ] REST APIs (pagination, filtering, versioning, idempotency)
[ ] Validation (Zod/Joi) + consistent error format
[ ] PostgreSQL (schema, joins, indexes, transactions, migrations)
[ ] MongoDB (modeling, indexes, aggregation)
[ ] ORM/query builder (Prisma/Knex) & N+1 awareness
[ ] Logging (structured, request IDs, redaction)
[ ] Testing (unit, integration, API; auth & error paths)

── Secure & Protect ───────────────────────────────
[ ] Authentication (hashing, JWT/sessions, refresh rotation, reset flows)
[ ] Authorization (RBAC, ownership, policies, tenant isolation)
[ ] Security (OWASP API Top 10, injection, SSRF, uploads, headers, rate limits)
[ ] Secrets & config management

── Scale & Operate ────────────────────────────────
[ ] Redis (caching, rate limiting, locks)
[ ] Queues & background jobs (retries, DLQ, idempotency)
[ ] Streams & large data handling
[ ] File uploads / object storage / presigned URLs
[ ] Real-time (WebSockets/SSE) basics & scaling
[ ] Performance (profiling, load testing, p95/p99, query tuning)
[ ] Docker & Compose
[ ] CI/CD (lint, test, build, deploy)
[ ] AWS (ECS/EC2, RDS, S3, ALB, IAM, Secrets Manager, CloudWatch)
[ ] Observability (metrics, tracing, health checks, alerts)

── Architect ──────────────────────────────────────
[ ] Layered architecture, DI, design patterns
[ ] System design (can whiteboard 6 canonical systems)
[ ] Payments & webhooks (idempotency, reconciliation)
[ ] Multi-tenancy
[ ] Event-driven design (outbox, sagas)
[ ] Modular monolith vs microservices judgement
[ ] Production architecture & readiness (graceful shutdown, rollback, runbooks)
[ ] Capstone deployed, monitored, documented
```

---

# 46. 12-Week Learning Roadmap

**Pace:** 2–3 h/day, 6 days/week, Day 7 = review + rest. **Split:** ~15% reading, ~70% coding, ~15% review/notes. Interview prep: 20 min/day from Week 3.

| Wk  | Theme                                                                  | Mini project                              |
| --- | ---------------------------------------------------------------------- | ----------------------------------------- |
| 1   | Node fundamentals, npm, core modules                                   | CLI Notes (P1)                            |
| 2   | Async, event loop, streams intro, modules                              | File Manager (P2)                         |
| 3   | HTTP + Express + middleware                                            | Basic server (P3) → Express rewrite       |
| 4   | REST design, validation, errors, logging                               | REST API (P4) in-memory                   |
| 5   | PostgreSQL, migrations, transactions, ORM                              | P4 on Postgres + Prisma/Knex variant      |
| 6   | Authentication & authorization                                         | Auth API (P7)                             |
| 7   | Security + testing                                                     | Harden + test P5 Task API                 |
| 8   | Redis, queues, email, uploads                                          | Add caching + email queue + uploads to P5 |
| 9   | Performance, streams, real-time                                        | Load-test + Chat backend (P9) basics      |
| 10  | Docker, CI/CD, docs                                                    | Containerize + pipeline + OpenAPI         |
| 11  | AWS, observability, scalability                                        | Deploy to AWS + dashboards/alerts         |
| 12  | System design, payments, multi-tenancy, capstone start, interview prep | Capstone slice + mock interviews          |

### Weekly detail

**Week 1 — Node fundamentals**

- _Topics:_ §3–5. _Daily:_ D1 install/npm/scripts · D2 `fs/path/os` · D3 `events/util/process` · D4 `crypto/child_process` · D5 CLI project · D6 review.
- _Exercises:_ 1–8. _Mini project:_ P1. _Review:_ event-loop diagram from memory. _Interview:_ beginner Q1–10.

**Week 2 — Async & modules**

- _Topics:_ §6–7, §27 (intro). _Daily:_ D1 callbacks→promises · D2 combinators · D3 retry/timeout/mapLimit · D4 ESM/CJS & structure · D5 streams intro · D6 project.
- _Exercises:_ 9–16. _Project:_ P2. _Review:_ ordering puzzles. _Interview:_ beginner 11–20 + intermediate 1–6.

**Week 3 — HTTP & Express**

- _Topics:_ §8–10. _Daily:_ D1 HTTP with `curl` · D2 raw server · D3 Express routing · D4 middleware chain · D5 error middleware · D6 project.
- _Exercises:_ 17–34. _Project:_ P3 + Express port. _Review:_ status codes table. _Interview:_ beginner 18–30.

**Week 4 — REST, validation, errors, logging**

- _Topics:_ §11, §17–19. _Daily:_ D1 resource design · D2 pagination/filter/sort · D3 Zod · D4 error system · D5 Pino · D6 project.
- _Exercises:_ 35–44. _Project:_ P4 (in-memory). _Review:_ error format doc. _Interview:_ intermediate 12–20.

**Week 5 — Databases**

- _Topics:_ §12–13. _Daily:_ D1 SQL schema/joins · D2 `pg` + pool · D3 transactions · D4 migrations + indexes/EXPLAIN · D5 Prisma/Knex + N+1 · D6 Mongo intro.
- _Exercises:_ 45–56. _Project:_ P4 on Postgres. _Review:_ SQL joins cheat sheet. _Interview:_ intermediate 29–35.

**Week 6 — AuthN/AuthZ**

- _Topics:_ §14–15. _Daily:_ D1 hashing/register/login · D2 JWT · D3 refresh rotation · D4 reset/verify flows · D5 RBAC/ownership · D6 project.
- _Exercises:_ 57–70. _Project:_ P7. _Review:_ threat list for auth. _Interview:_ intermediate 24–28.

**Week 7 — Security & Testing**

- _Topics:_ §16, §20. _Daily:_ D1 OWASP API Top 10 · D2 injection labs · D3 headers/CORS/rate limits · D4 Vitest + Supertest · D5 auth/error tests · D6 harden P5.
- _Exercises:_ 71–88. _Project:_ P5 with ≥80% business-logic coverage. _Interview:_ intermediate 21–23, 39.

**Week 8 — Redis, queues, email, uploads**

- _Topics:_ §22–24. _Daily:_ D1 Redis basics/cache-aside · D2 rate limit/locks · D3 BullMQ · D4 Nodemailer templates · D5 uploads/S3 presign · D6 integrate.
- _Exercises:_ 89–95, 76. _Project:_ extend P5/P6. _Interview:_ intermediate 36–38.

**Week 9 — Performance, streams, real-time**

- _Topics:_ §25–27. _Daily:_ D1 load testing · D2 profiling/EXPLAIN · D3 streaming exports · D4 Socket.IO basics · D5 presence/rooms · D6 chat project.
- _Exercises:_ 96–98. _Project:_ P9 (single node). _Interview:_ intermediate 3–10; advanced 1–9.

**Week 10 — Docker, CI/CD, docs**

- _Topics:_ §21, §32–33, §37. _Daily:_ D1 Dockerfile · D2 Compose · D3 GH Actions · D4 OpenAPI · D5 lint/format/hooks · D6 pipeline for project.
- _Exercises:_ 99–104. _Interview:_ intermediate 40; advanced 45–47.

**Week 11 — AWS, observability, scale**

- _Topics:_ §28, §34–35. _Daily:_ D1 AWS concepts/IAM · D2 ECR/ECS/ALB · D3 RDS/Secrets · D4 metrics/Grafana · D5 tracing/alerts · D6 deploy & break things.
- _Exercises:_ 105–106. _Interview:_ advanced 43–48.

**Week 12 — System design, payments, tenancy, capstone, interviews**

- _Topics:_ §29–31, §36, §40, §49. _Daily:_ D1–D2 system-design drills · D3 payments/webhooks · D4 multi-tenancy · D5 capstone slice · D6 mock interview.
- _Exercises:_ 107–112. _Interview:_ advanced 10–50 (pick 5/day) + model answers.

> After Week 12: continue the capstone to production quality, then P11–P14. Re-do weakest chapters with harder exercises.

---

# 47. Daily Practice Template

````markdown
# Day X — YYYY-MM-DD

## Topics

-

## What I Learned

-

## Code

<!-- link to commit/folder, paste the most interesting snippet -->

## Practice

- [ ] Exercise #\_\_
- [ ] Exercise #\_\_

## Problems I Faced

-

## How I Solved Them

-

## Important Commands

```bash

```
````

## Interview Questions

- Q:
  A:

## Notes

## Next Steps

- [ ]

````

---

# 48. Backend Engineering Notes Template

```markdown
# Concept Name

## Definition
(1–2 sentences, own words)

## Why It Matters
(what problem does it solve? what breaks without it?)

## How It Works
(mechanics / diagram / internals)

## Example
```js
// minimal runnable example
````

## Real-World Use Case

(where have you seen this in production?)

## Common Mistakes

-

## Best Practices

-

## Interview Questions

-

## Practice Task

- [ ]

````

---

# 49. Final Capstone Project

## **Multi-Tenant E-Commerce SaaS Backend ("ShopForge")**

*Merchants sign up, get a store (`acme.shopforge.com`), manage products/inventory/orders, accept payments, and receive notifications. Customers browse and buy.*

## 49.1 Scope

| Area | Requirement |
|---|---|
| Core | Node.js, Express 5, PostgreSQL, Redis, REST `/api/v1` |
| Tenancy | subdomain resolution, shared schema + RLS, per-tenant quotas/rate limits |
| Auth | argon2, JWT access + rotating refresh, email verify, password reset, lockout |
| RBAC | `owner`, `admin`, `staff`, `customer` per tenant; resource ownership for customers |
| Features | catalog, variants, inventory, cart, checkout, orders, coupons, reviews, merchant dashboard stats |
| Payments | provider adapter, intents, signed webhooks, idempotency, refunds, reconciliation job |
| Async | BullMQ: emails, webhook processing, stock alerts, exports, scheduled reports |
| Uploads | product images via S3 presigned URLs + validation |
| Quality | Zod validation, global error handling, Pino logging w/ ALS context, Vitest+Supertest, ≥80% on services |
| Docs | OpenAPI + Swagger UI |
| Ops | Docker/Compose, GitHub Actions, AWS (ECS/RDS/ElastiCache/S3/ALB/CloudFront), Prometheus/Grafana/OTel, alerts |
| Perf | Redis caching (catalog), keyset pagination, indexes, load test targets |

## 49.2 Architecture

```mermaid
flowchart TB
  C[Storefront / Dashboard] --> CF[CloudFront + WAF] --> ALB[ALB]
  ALB --> API[API: Express]
  API --> RDS[(PostgreSQL + RLS)]
  API --> RD[(Redis: cache, rate limits, locks)]
  API --> Q[(BullMQ)] --> WK[Workers: email, webhooks, exports, reports]
  WK --> RDS
  API --> S3[(S3 images/exports)]
  PSP[Payment provider] -- webhooks --> API
  API & WK --> OBS[Prometheus / Grafana / OTel / CloudWatch]
````

## 49.3 Database schema (core)

```sql
CREATE TABLE tenants (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, plan TEXT NOT NULL DEFAULT 'free', status TEXT NOT NULL DEFAULT 'active', created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE users (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email CITEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, name TEXT, email_verified_at TIMESTAMPTZ, failed_logins INT DEFAULT 0, locked_until TIMESTAMPTZ, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE memberships (tenant_id BIGINT REFERENCES tenants(id), user_id BIGINT REFERENCES users(id), role TEXT NOT NULL CHECK (role IN ('owner','admin','staff','customer')), PRIMARY KEY (tenant_id, user_id));
CREATE TABLE refresh_tokens (id UUID PRIMARY KEY, user_id BIGINT REFERENCES users(id), family_id UUID NOT NULL, token_hash TEXT UNIQUE NOT NULL, expires_at TIMESTAMPTZ NOT NULL, revoked_at TIMESTAMPTZ, replaced_by UUID);
CREATE TABLE products (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id), sku TEXT NOT NULL, name TEXT NOT NULL, description TEXT, price_cents INT NOT NULL CHECK (price_cents >= 0), currency CHAR(3) NOT NULL, stock INT NOT NULL CHECK (stock >= 0), status TEXT DEFAULT 'active', image_keys TEXT[], created_at TIMESTAMPTZ DEFAULT now(), UNIQUE (tenant_id, sku));
CREATE INDEX idx_products_tenant_created ON products (tenant_id, created_at DESC, id DESC);
CREATE TABLE carts (id UUID PRIMARY KEY, tenant_id BIGINT NOT NULL, user_id BIGINT, updated_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE cart_items (cart_id UUID REFERENCES carts(id) ON DELETE CASCADE, product_id BIGINT REFERENCES products(id), qty INT CHECK (qty > 0), PRIMARY KEY (cart_id, product_id));
CREATE TABLE orders (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, tenant_id BIGINT NOT NULL, user_id BIGINT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', total_cents INT NOT NULL, currency CHAR(3) NOT NULL, shipping_address JSONB, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE order_items (order_id BIGINT REFERENCES orders(id), product_id BIGINT, name_snapshot TEXT, unit_price_cents INT, qty INT, PRIMARY KEY (order_id, product_id));
CREATE TABLE payments (id UUID PRIMARY KEY, tenant_id BIGINT NOT NULL, order_id BIGINT REFERENCES orders(id), amount_cents INT, currency CHAR(3), status TEXT, provider TEXT, provider_ref TEXT UNIQUE, idempotency_key TEXT UNIQUE);
CREATE TABLE payment_events (provider_event_id TEXT PRIMARY KEY, payment_id UUID, type TEXT, payload JSONB, received_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE outbox (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, tenant_id BIGINT, topic TEXT, payload JSONB, created_at TIMESTAMPTZ DEFAULT now(), published_at TIMESTAMPTZ);
CREATE TABLE audit_log (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, tenant_id BIGINT, actor_id BIGINT, action TEXT, entity TEXT, entity_id TEXT, meta JSONB, at TIMESTAMPTZ DEFAULT now());
-- Enable RLS on all tenant_id tables with policy: tenant_id = current_setting('app.tenant_id')::bigint
```

## 49.4 API specification (summary)

| Method & Path                                                  | Auth      | Roles                         | Notes                                         |
| -------------------------------------------------------------- | --------- | ----------------------------- | --------------------------------------------- |
| `POST /auth/register` `/login` `/refresh` `/logout`            | –         | –                             | rate limited, lockout                         |
| `POST /auth/verify-email` `/forgot-password` `/reset-password` | –         | –                             | queue emails                                  |
| `POST /tenants`                                                | ✔         | –                             | onboarding: creates tenant + owner membership |
| `GET /products` `GET /products/:id`                            | optional  | any                           | cached, keyset pagination, filters            |
| `POST/PATCH/DELETE /products`                                  | ✔         | owner/admin/staff             | validation, audit log                         |
| `POST /uploads/presign`                                        | ✔         | owner/admin/staff             | type/size allowlist                           |
| `GET/PUT /cart` `POST /cart/items`                             | ✔         | customer                      | server-side pricing                           |
| `POST /checkout`                                               | ✔         | customer                      | idempotency key, atomic stock reserve         |
| `GET /orders` `GET /orders/:id`                                | ✔         | customer (own) / staff+ (all) | scoped queries                                |
| `POST /orders/:id/cancel`                                      | ✔         | owner of order / admin        | state machine                                 |
| `POST /payments/:id/refund`                                    | ✔         | admin+                        | idempotent                                    |
| `POST /webhooks/payments`                                      | signature | –                             | raw body, dedupe, queue                       |
| `GET /admin/stats`                                             | ✔         | admin+                        | cached aggregates                             |
| `GET /health/live` `/health/ready` `/metrics`                  | internal  | –                             | –                                             |

Response envelope: `{ success, data, meta }` / `{ success:false, error:{ code, message, details, requestId } }`.

## 49.5 Folder structure

```text
shopforge/
├── src/
│   ├── modules/
│   │   ├── auth/       {routes,controller,service,repo,schemas,policies}.js
│   │   ├── tenants/
│   │   ├── catalog/
│   │   ├── cart/
│   │   ├── orders/
│   │   ├── payments/   (providers/{stripe,mock}.js)
│   │   └── uploads/
│   ├── shared/
│   │   ├── config/ database/ middleware/ errors/ utils/ logger/ context/
│   ├── jobs/           {queues.js, worker.js, processors/*.js}
│   ├── app.js
│   └── server.js
├── migrations/  tests/{unit,integration,e2e}/  openapi.yaml
├── docker/ Dockerfile docker-compose.yml
├── .github/workflows/ci.yml
├── infra/ (terraform|cdk)
└── docs/ (ADRs, runbooks, architecture.md)
```

## 49.6 Milestones

| #   | Milestone                                                           | Done when                                                      |
| --- | ------------------------------------------------------------------- | -------------------------------------------------------------- |
| M1  | Skeleton: config validation, logger, errors, health, Docker Compose | `docker compose up` works; CI runs lint/test                   |
| M2  | Auth (register/login/refresh rotation/verify/reset)                 | tests incl. reuse detection                                    |
| M3  | Tenancy: resolution, memberships, RLS, ALS context                  | cross-tenant isolation tests pass                              |
| M4  | Catalog + uploads + caching                                         | keyset pagination; presigned uploads; cache invalidation tests |
| M5  | Cart + checkout + orders (atomic stock)                             | concurrency test: no oversell                                  |
| M6  | Payments: adapter, intents, webhooks, refunds                       | duplicate/out-of-order webhook tests                           |
| M7  | Async: emails, outbox relay, scheduled reports, DLQ tooling         | retries/DLQ demonstrated                                       |
| M8  | Hardening: rate limits, quotas, headers, audit log, threat model    | security checklist 100%                                        |
| M9  | Observability: metrics, traces, dashboards, alerts                  | alert fires in drill                                           |
| M10 | Performance: load test, tuning                                      | targets met (below)                                            |
| M11 | AWS deploy via CI/CD with rollback                                  | staged deploy + rollback test                                  |
| M12 | Docs: OpenAPI, ADRs, runbooks, architecture write-up                | a stranger can run & deploy it                                 |

## 49.7 Security checklist

```text
[ ] Passwords: argon2id; breached-password check; generic login errors
[ ] JWT: pinned alg, short TTL, iss/aud checks; refresh tokens hashed + rotated + reuse detection
[ ] Rate limits: auth, checkout, webhooks (by IP + account + tenant)
[ ] Tenant isolation: every query scoped + RLS + isolation tests + tenant-prefixed cache keys
[ ] AuthZ: policy tests for every role × endpoint; IDOR tests
[ ] Validation: strict Zod on body/query/params; no mass assignment
[ ] Injection: parameterized SQL only; no raw interpolation; lint rule
[ ] Uploads: presigned with type/size constraints; magic-byte verification post-upload; separate domain
[ ] Webhooks: raw-body HMAC, constant-time compare, timestamp tolerance, event dedupe
[ ] Payments: server-side amounts; idempotency; no card data stored
[ ] Headers/CORS: helmet, strict origin allowlist, secure cookies
[ ] Secrets: Secrets Manager; none in git/images; rotation plan; gitleaks in CI
[ ] Dependencies: audit + Renovate/Dependabot; lockfile; minimal deps
[ ] Infra: private subnets, SG least privilege, IAM least privilege, IMDSv2, WAF, TLS everywhere
[ ] Logging: PII/secret redaction; audit log for admin actions
[ ] Backups: automated, encrypted, restore tested
[ ] SSRF: any URL-fetching feature goes through the safe fetcher
```

## 49.8 Testing strategy

- **Unit (fast, many):** services with fake repos, policies (table-driven), pricing/coupon logic, state machines, token utilities.
- **Integration (real Postgres+Redis via Compose/Testcontainers):** repositories, RLS, transactions, migrations up/down, queue processors.
- **API (Supertest):** every endpoint: success, validation 422, 401/403/404, conflict 409, rate-limit 429.
- **Concurrency:** parallel checkouts on last item; duplicate idempotency keys; duplicate webhooks.
- **Security regression:** cross-tenant access attempts, IDOR, mass assignment, injection payloads.
- **Contract:** responses validated against `openapi.yaml`.
- **E2E smoke (staging):** register → create tenant → add product → buy (mock PSP) → webhook → order paid → email captured.
- **Load/soak:** k6 scenarios + 1-hour soak watching memory/event-loop lag.
- **Gates:** CI blocks on lint, tests, audit(high), coverage threshold on services.

## 49.9 Deployment architecture & scaling strategy

- **Deploy:** GitHub Actions → build image → push ECR → ECS Fargate rolling update behind ALB (health-checked, auto-rollback on failures). Workers as a separate ECS service. RDS PostgreSQL Multi-AZ (private), ElastiCache Redis (private), S3 + CloudFront for images, Secrets Manager, CloudWatch + Prometheus/Grafana (or AMP/AMG).
- **Performance targets (example SLOs):** catalog GET p95 < 150 ms (cached) / < 300 ms (uncached); checkout p95 < 500 ms; availability 99.9%; error rate < 0.5%.
- **Scaling path:**
  1. Fix queries/indexes; Redis caching for catalog and tenant lookup.
  2. Horizontal API scaling on CPU/RPS; stateless (no in-memory sessions).
  3. Workers scale on queue depth; per-queue concurrency.
  4. Read replicas for dashboards/exports (watch replication lag; route read-your-writes to primary).
  5. Partition large tables (`orders`, `audit_log`, `payment_events`) by time/tenant.
  6. Per-tenant quotas + noisy-neighbor protection; move whales to dedicated DB (hybrid tenancy).
  7. Extract only proven-hot modules (e.g., notifications/search) into services using the outbox + events.

## 49.10 Stretch goals

Search via OpenSearch · subscriptions/billing for tenants (SaaS plans) · webhooks _for_ merchants (outbound, signed, retried) · GraphQL gateway · multi-region read path · feature flags · OpenTelemetry-driven SLO dashboards · chaos drills (kill Redis/DB/worker; verify degraded behavior).

---

# 50. Final Notes

## How to know you're job-ready

- You can **build** a secure, tested, documented, containerized API from an empty folder in a day.
- You can **debug** event-loop blocking, memory leaks, slow queries, and pool exhaustion with real tools.
- You can **explain trade-offs** (SQL vs NoSQL, JWT vs sessions, monolith vs microservices, cache vs correctness) without dogma.
- You can **whiteboard** a system design and name failure modes.
- You have a **deployed capstone** with dashboards and a runbook.

## Guiding principles

1. **Correctness → security → clarity → performance → cleverness** (in that order).
2. **Boring technology wins** — add Redis/queues/microservices when measurements and requirements demand them.
3. **Design for failure** — timeouts, retries with backoff, idempotency, graceful degradation.
4. **Everything observable** — if you can't see it, you can't fix it.
5. **Automate** — tests, linting, deploys, migrations.
6. **Write things down** — notes (§47–48), ADRs, runbooks.

## Recommended references (verify current versions/docs)

- Node.js docs (nodejs.org/docs) · Express docs (expressjs.com) · MDN HTTP guide
- PostgreSQL docs · Use The Index, Luke · MongoDB manual
- OWASP API Security Top 10 · OWASP Cheat Sheet Series
- _Designing Data-Intensive Applications_ (Kleppmann) · _The Twelve-Factor App_
- Node.js Best Practices (goldbergyoni/nodebestpractices)

> **Technology freshness note:** library choices (Prisma/Drizzle, Vitest/Jest, Pino/Winston, BullMQ, etc.) and cloud services evolve. Check each project's maintenance status and docs before adopting, and prefer the simplest tool that solves your actual problem.

---

_Happy building. Ship small, test everything, measure before optimizing._ 🚀
