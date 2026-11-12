# Next.js Full-Stack Engineering Practice Guide

> A complete learning roadmap + practice notebook + project guide + interview-prep document for **Next.js (App Router)**.
> **Path:** Beginner → Intermediate → Advanced → Production → Full-Stack Engineer.
> **Style:** Code first. Build. Break. Fix. Ship.

**Baseline (verify against current docs before starting):** Next.js **16.x** · React **19.2** · TypeScript 5.x · Node.js 20.9+ (use current LTS) · Turbopack (default bundler) · App Router · PostgreSQL · Tailwind CSS.

> ⚠️ **Next.js moves fast.** This guide targets the Next.js 16 model (explicit caching via **Cache Components** and `"use cache"`, `proxy.ts` instead of `middleware.ts`, async request APIs). Where behavior differs in Next.js 15 or earlier, it is flagged. Always cross-check [nextjs.org/docs](https://nextjs.org/docs) and the release notes, and keep your Next.js/React versions patched (RSC-related security advisories have been issued in the past).

---

## Table of Contents

1. [Learning Philosophy & How to Use This Repo](#1-learning-philosophy--how-to-use-this-repo)
2. [Prerequisites: JavaScript, TypeScript, React](#2-prerequisites-javascript-typescript-react)
3. [Web Rendering Fundamentals](#3-web-rendering-fundamentals)
4. [Setup & Project Structure](#4-setup--project-structure)
5. [Routing (App Router)](#5-routing-app-router)
6. [Server Components vs Client Components](#6-server-components-vs-client-components)
7. [Data Fetching](#7-data-fetching)
8. [Caching & Cache Components](#8-caching--cache-components)
9. [Mutations: Server Functions / Server Actions](#9-mutations-server-functions--server-actions)
10. [Forms & Optimistic UI](#10-forms--optimistic-ui)
11. [Layouts, Loading, Error & Not-Found UI](#11-layouts-loading-error--not-found-ui)
12. [Styling & UI Systems](#12-styling--ui-systems)
13. [Images, Fonts, Metadata & SEO](#13-images-fonts-metadata--seo)
14. [Route Handlers (API Endpoints)](#14-route-handlers-api-endpoints)
15. [Proxy (`proxy.ts`)](#15-proxy-proxyts)
16. [Authentication](#16-authentication)
17. [Authorization & the Data Access Layer](#17-authorization--the-data-access-layer)
18. [Security](#18-security)
19. [Validation](#19-validation)
20. [Databases & ORMs](#20-databases--orms)
21. [Client-Side State & Data](#21-client-side-state--data)
22. [Configuration & Environment](#22-configuration--environment)
23. [Testing](#23-testing)
24. [Performance Optimization](#24-performance-optimization)
25. [Accessibility](#25-accessibility)
26. [Internationalization](#26-internationalization)
27. [File Uploads & Storage](#27-file-uploads--storage)
28. [Email, Background Work & Webhooks](#28-email-background-work--webhooks)
29. [Real-Time Features](#29-real-time-features)
30. [Observability & Logging](#30-observability--logging)
31. [Docker & Self-Hosting](#31-docker--self-hosting)
32. [Deployment: Vercel, AWS, Adapters](#32-deployment-vercel-aws-adapters)
33. [CI/CD](#33-cicd)
34. [Architecture & Project Organization](#34-architecture--project-organization)
35. [Advanced React & Next.js](#35-advanced-react--nextjs)
36. [Pages Router, Legacy & Migration](#36-pages-router-legacy--migration)
37. [Code Quality](#37-code-quality)
38. [Practical Projects](#38-practical-projects)
39. [Practice Exercises (100+)](#39-practice-exercises)
40. [Debugging Practice](#40-debugging-practice)
41. [Interview Preparation](#41-interview-preparation)
42. [Engineer Checklist](#42-nextjs-engineer-checklist)
43. [12-Week Roadmap](#43-12-week-learning-roadmap)
44. [Daily Practice Template](#44-daily-practice-template)
45. [Notes Template](#45-notes-template)
46. [Final Capstone Project](#46-final-capstone-project)
47. [Final Notes](#47-final-notes)

---

# 1. Learning Philosophy & How to Use This Repo

```mermaid
flowchart LR
  A[Read concept] --> B[Run the example] --> C[Break it on purpose] --> D[Do the exercise] --> E[Write notes] --> F[Apply in a project] --> A
```

**Rules**

1. **Type every example.** No copy-paste-and-move-on.
2. **Always ask: where does this code run?** Server, client, build time, or request time? This single question explains 80% of Next.js.
3. **Look at the network tab and the HTML source** (View Source / `curl`) for every feature. Understand what is sent to the browser.
4. **Break things deliberately**: make a component dynamic, forget `Suspense`, read `cookies()` in a cached function, and read the error.
5. **Prefer the default and the simple.** Don't reach for client state libraries, global stores, or API layers before Server Components + Server Functions fail you.
6. **Security and tests are not "later" topics.** Treat every Server Function as a public endpoint from day one.

**Topic format used throughout:** What · Why · How it works · Example · Exercise · Mistakes · Real-world use · Interview.

---

# 2. Prerequisites: JavaScript, TypeScript, React

Next.js is React + a server runtime + a build system. If React is shaky, Next.js will feel like magic (and then break unpredictably).

**You need:** modern JS (destructuring, spread, modules, `async/await`, closures), **TypeScript basics** (types, interfaces, generics, unions, `unknown`, narrowing, utility types), and **React fundamentals**:

| React concept                     | Be able to explain/do                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| Components & props                | pure function of props → UI                                                         |
| State (`useState`, `useReducer`)  | updates are queued, immutable updates                                               |
| Effects (`useEffect`)             | sync with external systems; dependency array; cleanup                               |
| Refs, context                     | escape hatches, avoiding prop drilling                                              |
| Keys & reconciliation             | why keys matter                                                                     |
| Controlled vs uncontrolled inputs | forms                                                                               |
| Custom hooks                      | reuse stateful logic                                                                |
| Rendering model                   | render ≠ commit; Strict Mode double-render in dev                                   |
| React 19 additions                | `use()`, `useActionState`, `useOptimistic`, `useFormStatus`, Actions, `ref` as prop |

**Self-check (30 min, no docs):**

```tsx
// 1. Build a debounced search input with a list and loading state (no libs).
// 2. Why does this loop forever?  useEffect(() => { setCount(count + 1) });
// 3. Write a generic <List<T>> component with a renderItem prop.
// 4. Type a function: pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>
// 5. Explain: why must state updates be immutable in React?
```

**Suggested study repo**

```text
nextjs-mastery/
├── README.md
├── notes/
├── 01-rendering-lab/
├── 02-routing/
├── 03-data-and-caching/
├── 04-mutations-forms/
├── 05-auth-security/
├── 06-testing/
├── 07-deploy/
├── projects/
└── capstone/
```

---

# 3. Web Rendering Fundamentals

## 3.1 Rendering strategies

| Strategy                                  | When HTML is generated                            | Pros                                                 | Cons                                    | Typical use                     |
| ----------------------------------------- | ------------------------------------------------- | ---------------------------------------------------- | --------------------------------------- | ------------------------------- |
| **CSR** (client-side rendering)           | In the browser after JS loads                     | Simple hosting, rich interactivity                   | Slow first paint, weak SEO without work | dashboards behind login         |
| **SSR** (server-side rendering)           | On each request                                   | Fresh data, good SEO                                 | Server cost, TTFB depends on data       | personalized pages              |
| **SSG** (static generation)               | At build time                                     | Fastest, CDN-cacheable                               | Stale until rebuild                     | marketing, docs, blog           |
| **ISR** (incremental static regeneration) | Build + background regeneration                   | Static speed + freshness                             | Cache invalidation complexity           | catalogs, news                  |
| **Streaming**                             | Server sends HTML in chunks as data resolves      | Fast first bytes, progressive UI                     | Needs `Suspense` boundaries             | slow data below the fold        |
| **PPR / Cache Components**                | Static shell + dynamic holes streamed per request | Static speed _and_ dynamic content on the same route | New mental model                        | e-commerce product pages, feeds |

## 3.2 Hydration

The server sends HTML (fast to see) → browser downloads JS → React **hydrates**: attaches event handlers to existing DOM. Mismatch between server and client output causes **hydration errors** (e.g., `Date.now()`, `Math.random()`, `window` checks during render). Server Components reduce hydration cost because they send **no JS** for their code.

## 3.3 React Server Components (RSC)

```mermaid
flowchart LR
  subgraph Server
    RSC[Server Components: async, access DB/secrets, zero client JS] --> PAYLOAD[RSC payload + HTML]
  end
  PAYLOAD --> Browser
  subgraph Browser
    CC[Client Components: hydrate, state, effects, event handlers]
  end
  RSC -. renders and passes props to .-> CC
```

- **Server Components** (default in App Router): run only on the server (at build or request time); can be `async`; can read DB/files/secrets; their code is **not shipped to the browser**.
- **Client Components** (`"use client"`): rendered on server for initial HTML _and_ hydrated in the browser; can use state, effects, browser APIs, event handlers.
- Props crossing the boundary must be **serializable**.

## 3.4 What Next.js adds on top of React

File-system routing · layouts · server rendering & streaming · caching layers · Server Functions (mutations) · route handlers · image/font/script optimization · metadata/SEO APIs · proxy (request interception) · bundling (Turbopack) · deployment targets.

**Exercise 3.A:** Build one page three ways (CSR with `useEffect`, SSR, static). For each: `curl` the URL and compare the HTML; throttle network in DevTools and record first paint.
**Mistakes:** thinking "SSR = slow"/"SSG = always best"; making everything a Client Component; using `window` in render.
**Interview:** _Explain SSR vs SSG vs ISR vs CSR, and what hydration is. What problem do Server Components solve?_

---

# 4. Setup & Project Structure

```bash
node -v                                   # 20.9+ (prefer current LTS)
npx create-next-app@latest my-app         # TypeScript, ESLint, Tailwind, App Router, Turbopack (recommended defaults)
cd my-app
npm run dev                               # http://localhost:3000
```

```json
// package.json (scripts)
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

> In Next.js 16 `next lint` is removed and `next build` no longer runs linting; run ESLint (or Biome) directly in CI.

```ts
// next.config.ts
import type { NextConfig } from "next";

const config: NextConfig = {
  cacheComponents: true, // Next.js 16 explicit-caching model (see §8)
  reactCompiler: true, // optional: React Compiler auto-memoization (needs babel-plugin-react-compiler)
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
  },
  output: "standalone", // smaller self-hosted/Docker output (see §31)
};
export default config;
```

## 4.1 Project structure

```text
my-app/
├── app/                      # routes (App Router)
│   ├── layout.tsx            # root layout (required: <html>, <body>)
│   ├── page.tsx              # "/"
│   ├── globals.css
│   ├── (marketing)/          # route group (no URL segment)
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   └── error.tsx
│   ├── api/                  # route handlers (route.ts)
│   ├── sitemap.ts  robots.ts  manifest.ts
│   └── not-found.tsx
├── components/               # shared UI (ui/, forms/, layout/)
├── lib/                      # db client, utils, auth, validators
├── server/                   # server-only code: data access layer, services (import 'server-only')
├── actions/                  # Server Functions grouped by domain ('use server')
├── public/                   # static assets served at /
├── proxy.ts                  # request interception (was middleware.ts)
├── next.config.ts
├── tsconfig.json
└── .env.local  .env.example
```

**Special files (per route segment):** `page.tsx` `layout.tsx` `template.tsx` `loading.tsx` `error.tsx` `global-error.tsx` `not-found.tsx` `route.ts` `default.tsx` (parallel routes) `opengraph-image.tsx` `icon.tsx`.

**Colocation:** only `page.tsx`/`route.ts` make a segment publicly routable. You can colocate components, tests and helpers inside `app/` safely. Prefix folders with `_` (`_components`) to make intent explicit.

**Exercise 4.A:** Scaffold the app; add `/about`, `/blog`, `/blog/[slug]`; delete boilerplate; commit; add `typecheck` + `lint` scripts and make them pass.
**Mistake:** committing `.env.local`; leaving `"use client"` at the top of a layout.

---

# 5. Routing (App Router)

## 5.1 Basics

| File                                | URL                                          |
| ----------------------------------- | -------------------------------------------- |
| `app/page.tsx`                      | `/`                                          |
| `app/about/page.tsx`                | `/about`                                     |
| `app/blog/[slug]/page.tsx`          | `/blog/hello`                                |
| `app/shop/[...slug]/page.tsx`       | `/shop/a/b/c` (catch-all)                    |
| `app/docs/[[...slug]]/page.tsx`     | `/docs` and `/docs/a/b` (optional catch-all) |
| `app/(marketing)/pricing/page.tsx`  | `/pricing` (group is invisible)              |
| `app/@modal/(.)photo/[id]/page.tsx` | parallel + intercepting routes               |

```tsx
// app/blog/[slug]/page.tsx
// In Next.js 15+/16, params and searchParams are Promises.
export default async function Post({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams; // reading searchParams makes the route dynamic
  return (
    <h1>
      {slug} {preview && "(preview)"}
    </h1>
  );
}

// Pre-render known params at build time
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}
```

## 5.2 Navigation

```tsx
import Link from "next/link";
<Link href="/blog/hello" prefetch>
  Read
</Link>; // client-side navigation + prefetch

("use client");
import { useRouter, usePathname, useSearchParams } from "next/navigation";
const router = useRouter();
router.push("/dashboard");
router.replace("/login");
router.refresh();
router.back();

// Server-side
import { redirect, notFound, permanentRedirect } from "next/navigation";
if (!post) notFound(); // renders not-found.tsx, 404
redirect("/login"); // 307 (in actions/handlers can be 303)
```

`useSearchParams()` in a Client Component on a statically-rendered route needs a `<Suspense>` boundary.

## 5.3 Layouts & templates

- **Layout:** wraps child segments; **persists** across navigations (state preserved, no remount).
- **Template:** like layout but **remounts** on each navigation (reset state, re-run effects, enter animations).
- Layouts can't read `searchParams`, and don't re-render on navigation between child pages.

```tsx
// app/layout.tsx
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "MyApp", template: "%s | MyApp" },
  description: "...",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

## 5.4 Advanced routing

| Feature                               | Use                                                                  |
| ------------------------------------- | -------------------------------------------------------------------- |
| **Route groups** `(name)`             | different layouts per area (marketing vs app) without affecting URLs |
| **Parallel routes** `@slot`           | independent regions (dashboard panels), each with own loading/error  |
| **Intercepting routes** `(.)`, `(..)` | open a detail page as a modal while keeping the URL shareable        |
| **Dynamic segments**                  | `[id]`, `[...all]`, `[[...all]]`                                     |
| **Private folders** `_name`           | opt out of routing                                                   |
| **Rewrites/redirects**                | `next.config.ts` `redirects()` / `rewrites()` / `headers()`          |

**Exercise 5.A:** Build a blog with `[slug]`, `generateStaticParams`, a `(marketing)` group with its own layout, and a photo gallery whose photo opens in a modal via intercepting + parallel routes (refresh shows the full page).
**Mistakes:** reading `params.slug` synchronously (error in 16); making a layout depend on per-request data; using `<a>` instead of `<Link>` (full reload).

---

# 6. Server Components vs Client Components

|                                             | Server Component (default) | Client Component (`'use client'`)                  |
| ------------------------------------------- | -------------------------- | -------------------------------------------------- |
| Runs                                        | server only                | server (initial HTML) + browser                    |
| `async/await` in component                  | ✅                         | ❌ (use `use()` with a promise, or a data library) |
| DB/secrets/filesystem                       | ✅                         | ❌                                                 |
| `useState/useEffect/useRef`, event handlers | ❌                         | ✅                                                 |
| Browser APIs (`window`, `localStorage`)     | ❌                         | ✅ (inside effects/handlers)                       |
| JS sent to browser                          | none for its own code      | yes                                                |

**Decision rule:** start with Server; add `'use client'` only at the **smallest leaf** that needs interactivity.

```tsx
// app/products/page.tsx  (Server Component)
import { db } from "@/server/db";
import { AddToCartButton } from "./add-to-cart-button";

export default async function Products() {
  const products = await db.product.findMany({ take: 20 });
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} — ${(p.priceCents / 100).toFixed(2)}
          <AddToCartButton productId={p.id} /> {/* tiny client island */}
        </li>
      ))}
    </ul>
  );
}
```

```tsx
// app/products/add-to-cart-button.tsx
"use client";
import { useState, useTransition } from "react";
import { addToCart } from "@/actions/cart";

export function AddToCartButton({ productId }: { productId: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => start(() => addToCart(productId))}
    >
      {pending ? "Adding…" : "Add"}
    </button>
  );
}
```

**Composition patterns**

```tsx
// ✅ Pass Server Components as children into Client Components (they stay server-rendered)
"use client";
export function Modal({ children }: { children: React.ReactNode }) {
  /* state + overlay */ return <div>{children}</div>;
}
// <Modal><ServerRenderedContent /></Modal>

// ❌ You can't import a Server Component inside a Client Component file.
// ✅ Context providers belong in a small Client Component that wraps {children} in the layout.
```

**Keep server code server-only:**

```bash
npm i server-only
```

```ts
// server/db.ts
import "server-only"; // build error if imported into a Client Component
```

Never put secrets in `NEXT_PUBLIC_*` variables (inlined into browser JS).

**Mistakes:** `'use client'` on a whole page "to make an error go away"; passing functions/class instances as props across the boundary (not serializable—except Server Functions); using `useEffect` to fetch data you could fetch on the server; importing a server-only module into a client file.
**Exercise 6.A:** Take a client-heavy page and shrink its client bundle: move data fetching to the server, isolate interactivity into leaves, and compare bundle sizes (`next build` output / analyzer).

---

# 7. Data Fetching

## 7.1 In Server Components (default approach)

```tsx
// Direct DB / ORM call
export default async function Page() {
  const users = await db.user.findMany();
  return <UserList users={users} />;
}

// fetch from an external API
export default async function Page() {
  const res = await fetch("https://api.example.com/items");
  if (!res.ok) throw new Error("Failed to load items"); // caught by error.tsx
  const items: Item[] = await res.json();
  return <Items items={items} />;
}
```

No need for an internal API route to feed your own Server Components—call the data layer directly.

## 7.2 Parallel vs sequential (waterfalls)

```tsx
// ❌ waterfall: B waits for A
const user = await getUser(id);
const posts = await getPosts(id);

// ✅ parallel
const [user, posts] = await Promise.all([getUser(id), getPosts(id)]);

// ✅ start early, await later (also enables streaming)
const postsPromise = getPosts(id);
const user = await getUser(id);
return (
  <>
    <Profile user={user} />
    <Suspense fallback={<Skeleton />}>
      <Posts promise={postsPromise} />
    </Suspense>
  </>
);
```

## 7.3 Streaming with Suspense

```tsx
import { Suspense } from "react";
export default function Dashboard() {
  return (
    <>
      <Header /> {/* instant */}
      <Suspense fallback={<StatsSkeleton />}>
        <Stats />
      </Suspense>{" "}
      {/* streams in when ready */}
      <Suspense fallback={<FeedSkeleton />}>
        <Feed />
      </Suspense>
    </>
  );
}
```

`loading.tsx` is shorthand for wrapping a segment's `page` in `<Suspense>`.

## 7.4 Passing a promise to a Client Component with `use()`

```tsx
// Server
<Suspense fallback={<p>Loading…</p>}>
  <Comments promise={getComments(id)} />
</Suspense>;
// Client
("use client");
import { use } from "react";
export function Comments({ promise }: { promise: Promise<Comment[]> }) {
  const comments = use(promise);
  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}>{c.text}</li>
      ))}
    </ul>
  );
}
```

## 7.5 Request-time (dynamic) APIs

`cookies()`, `headers()`, `draftMode()`, `params`, `searchParams`, `connection()` are **async** and mark the render as request-time. Under Cache Components you must wrap such uncached request-time work in `<Suspense>` (§8).

```tsx
import { cookies, headers } from "next/headers";
const theme = (await cookies()).get("theme")?.value ?? "light";
const ua = (await headers()).get("user-agent");
```

## 7.6 Client-side fetching

Use when data is user-driven, polling, or needs cache/revalidation semantics in the browser: **TanStack Query** or **SWR** (see §21). Don't use `useEffect(fetch)` by hand beyond toy examples (races, no caching, no dedupe).

**Exercise 7.A:** Build a dashboard with 3 independent data sources of different latencies (200 ms, 1 s, 3 s). Show: (1) sequential waterfall; (2) `Promise.all`; (3) per-widget `Suspense` streaming. Record time-to-first-byte and time-to-all-content.
**Mistakes:** awaiting everything at the top of the page; fetching in client effects instead of the server; building an internal REST API only to call it from your own server components.

---

# 8. Caching & Cache Components

## 8.1 Mental model (Next.js 16)

Next.js 15 cached `fetch` and route handlers **implicitly** (often confusing). Next.js 16's **Cache Components** model is **explicit, opt-in**:

- By default, code runs **at request time** (dynamic).
- You opt specific components/functions into caching with the **`"use cache"`** directive.
- The page is split into a **static shell** (prerendered at build) plus **dynamic holes** that stream in per request (Partial Prerendering is now part of this model). Anything dynamic **must be inside `<Suspense>`** (or be cached), otherwise Next.js reports an error about uncached data accessed outside Suspense.

```ts
// next.config.ts
const config: NextConfig = { cacheComponents: true };
```

## 8.2 `"use cache"`

```tsx
import { cacheLife, cacheTag } from "next/cache";

// Cache a function
export async function getProducts() {
  "use cache";
  cacheLife("hours"); // built-in profiles: seconds, minutes, hours, days, weeks, max (or custom)
  cacheTag("products"); // tag for targeted invalidation
  return db.product.findMany();
}

// Cache a component
export async function PriceTable() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  const rows = await getPrices();
  return <Table rows={rows} />;
}

// Cache a whole page/layout: put 'use cache' at the top of the file
```

**Rules**

- Arguments and return values must be **serializable**; arguments become part of the **cache key**.
- **Don't read request-time data (`cookies()`, `headers()`, `searchParams`) inside a cached scope.** Read it outside and pass the needed values in as arguments (they become part of the key).
- Never cache user-specific data under a key that isn't user-specific. Cache shared/public data; keep personalized data dynamic (inside Suspense).

```tsx
// ✅ static shell + dynamic hole
export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <Suspense fallback={<Skeleton />}>
        <ProductDetails params={params} />
      </Suspense>{" "}
      {/* cached inside, keyed by id */}
      <Suspense fallback={<p>…</p>}>
        <PersonalizedRecs />
      </Suspense>{" "}
      {/* dynamic: reads cookies */}
    </>
  );
}
async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductCard product={await getProduct(id)} />;
}
async function getProduct(id: string) {
  "use cache";
  cacheTag(`product:${id}`);
  cacheLife("hours");
  return db.product.findUnique({ where: { id } });
}
```

## 8.3 Invalidation

| API                         | Where                            | Behavior                                                                                                                                                                   |
| --------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `revalidateTag(tag, 'max')` | Server Functions, Route Handlers | Marks tagged data stale; **stale-while-revalidate** (serves stale, refreshes in background). Next.js 16: the single-argument form is deprecated—pass a cache-life profile. |
| `updateTag(tag)`            | **Server Functions only**        | **Read-your-writes**: expires immediately so the user sees their change in the same request. Use after the user's own mutation.                                            |
| `refresh()`                 | Server Functions                 | Refresh **uncached/dynamic** data on the current page without touching cache.                                                                                              |
| `revalidatePath(path)`      | Server Functions, Route Handlers | Invalidate a route's cached output.                                                                                                                                        |

```ts
"use server";
import { updateTag, revalidateTag } from "next/cache";
export async function updateProduct(id: string, data: ProductInput) {
  await db.product.update({ where: { id }, data });
  updateTag(`product:${id}`); // user sees their edit immediately
  revalidateTag("products", "max"); // lists refresh in the background for everyone
}
```

## 8.4 Other caches (know they exist)

- **Browser:** HTTP caching (`Cache-Control`, `ETag`) for static assets and responses.
- **Client Router Cache:** in-browser cache of visited/prefetched route payloads for instant back/forward and navigations.
- **CDN/edge cache:** for static output and cacheable responses.
- **Request memoization:** `React.cache(fn)` dedupes identical calls within **one** render pass (e.g., `getUser()` called from layout, page, and component hits the DB once).

```ts
import { cache } from "react";
export const getCurrentUser = cache(async () => {
  /* verify session, load user */
});
```

## 8.5 Debugging caching

`next build` output shows which routes are static/partial/dynamic; log inside cached functions to see when they actually run; check response headers; test with `next build && next start` (dev mode behaves differently).

**Exercise 8.A:** Build a product catalog: cached list (`hours`, tag `products`), cached detail (tag per id), dynamic cart badge (cookies) streamed in a `Suspense` hole. Add an admin Server Function that edits a product and uses `updateTag` + `revalidateTag`. Prove with logs when each function runs.
**Mistakes:** reading `cookies()` inside `"use cache"`; forgetting `Suspense` around dynamic data; caching per-user data globally; testing caching only in `next dev`; calling `revalidateTag` where you wanted instant consistency (use `updateTag`).
**Interview:** _What changed between Next.js 15 and 16 caching? When use `updateTag` vs `revalidateTag`?_

---

# 9. Mutations: Server Functions / Server Actions

**What:** Async functions marked `'use server'` that run on the server but can be called from the client (forms or event handlers). Next.js exposes each as an **HTTP POST endpoint**.

> 🔴 **Critical mindset:** A Server Function is a **public API endpoint**. Anyone can call it with arbitrary arguments. **Authenticate, authorize, and validate inside every one.** Never rely on "the button is hidden in the UI".

```ts
// actions/posts.ts
"use server";
import { z } from "zod";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/server/dal";

const Schema = z.object({
  title: z.string().trim().min(3).max(120),
  body: z.string().min(1).max(10_000),
});

export type ActionState = {
  ok: boolean;
  errors?: Record<string, string[]>;
  message?: string;
};

export async function createPost(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser(); // 1. authenticate
  const parsed = Schema.safeParse(Object.fromEntries(formData)); // 2. validate (never trust input)
  if (!parsed.success)
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  // 3. authorize (e.g., can this user post in this org?) — omitted here
  const post = await db.post.create({
    data: { ...parsed.data, authorId: user.id },
  });
  revalidateTag("posts", "max"); // 4. invalidate
  redirect(`/posts/${post.id}`); // 5. redirect (throws internally; call outside try/catch)
}
```

**Inline vs file-level:** `'use server'` at the top of a file exports only Server Functions; inline `'use server'` inside a function in a Server Component creates a closure over server variables (values are encrypted when sent to the client, but still don't close over secrets carelessly).

**Facts to know**

- Invoked through `POST`; Next.js checks `Origin` vs `Host` (CSRF mitigation). Configure `serverActions.allowedOrigins` when behind proxies with different hosts.
- Body size limit default is small (1 MB): `experimental.serverActions.bodySizeLimit` / `serverActions.bodySizeLimit` depending on version—check docs; use presigned uploads for large files (§27).
- Server Functions are queued/executed **sequentially per client** by default; don't use them for data **fetching/reads** (use Server Components or route handlers/queries).
- `redirect()`/`notFound()` throw special errors—**don't swallow them in `try/catch`**.
- Return **serializable, safe** data; never return raw DB rows with sensitive columns.
- Prefer returning `{ ok, errors }` for expected failures; `throw` only for unexpected ones (caught by `error.tsx`).

**Mistakes:** no auth check in the action; trusting hidden form fields (`userId`, `role`, `price`); returning password hashes; using actions to fetch data on mount; calling `redirect` inside `try/catch`.
**Exercise 9.A:** Build `createPost`, `updatePost`, `deletePost` with auth + zod + ownership checks. Write a script that calls the action endpoint directly (copy the request from DevTools) as another user to prove your checks work.

---

# 10. Forms & Optimistic UI

```tsx
// app/posts/new/form.tsx
"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPost, type ActionState } from "@/actions/posts";

const initial: ActionState = { ok: false };

function Submit() {
  const { pending } = useFormStatus(); // must be rendered INSIDE the <form>
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving…" : "Create"}
    </button>
  );
}

export function NewPostForm() {
  const [state, action, pending] = useActionState(createPost, initial);
  return (
    <form action={action} noValidate>
      <label>
        Title{" "}
        <input
          name="title"
          aria-invalid={!!state.errors?.title}
          aria-describedby="title-err"
        />
      </label>
      <p id="title-err" role="alert">
        {state.errors?.title?.[0]}
      </p>
      <label>
        Body <textarea name="body" />
      </label>
      <p role="alert">{state.errors?.body?.[0]}</p>
      <Submit />
    </form>
  );
}
```

Forms using `action={serverFunction}` work **before JS loads** (progressive enhancement).

**Optimistic updates**

```tsx
"use client";
import { useOptimistic, useTransition } from "react";
import { toggleLike } from "@/actions/likes";

export function Like({
  postId,
  liked,
  count,
}: {
  postId: string;
  liked: boolean;
  count: number;
}) {
  const [opt, setOpt] = useOptimistic({ liked, count }, (s, next: boolean) => ({
    liked: next,
    count: s.count + (next ? 1 : -1),
  }));
  const [, start] = useTransition();
  return (
    <button
      onClick={() =>
        start(async () => {
          setOpt(!opt.liked);
          await toggleLike(postId);
        })
      }
    >
      {opt.liked ? "♥" : "♡"} {opt.count}
    </button>
  );
}
```

UI reverts automatically if the action fails/ends and real props differ.

`next/form` provides `<Form action="/search">` for GET forms with client-side navigation and prefetch (search boxes).

**Libraries:** `react-hook-form` + `zod` for complex client-side forms (multi-step, field arrays). Always **re-validate on the server**.
**Exercise 10.A:** Build a todo list with optimistic add/toggle/delete, server validation errors displayed per field, and a no-JS fallback (disable JS in DevTools and verify it still works).

---

# 11. Layouts, Loading, Error & Not-Found UI

```tsx
// app/dashboard/loading.tsx   → automatic Suspense fallback for the segment
export default function Loading() {
  return <DashboardSkeleton />;
}

// app/dashboard/error.tsx     → error boundary for the segment (MUST be a Client Component)
("use client");
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
} // in production, error.message from server is generic; use error.digest to find the server log

// app/not-found.tsx → 404 UI; trigger with notFound()
export default function NotFound() {
  return <h1>Not found</h1>;
}

// app/global-error.tsx → catches errors in the root layout (must render <html><body>)
```

- Errors in `layout.tsx` are caught by the **parent** segment's `error.tsx`.
- Expected errors (validation, "not found") → return values or `notFound()`; unexpected → throw.
- `unauthorized()` / `forbidden()` helpers exist behind an experimental flag (`experimental.authInterrupts`)—check current docs before relying on them.

**Exercise 11.A:** Add `loading.tsx`, `error.tsx`, `not-found.tsx` to a data-driven segment; throw from a server component; observe digest in the browser vs server logs; wire an error reporter (Sentry) in `error.tsx` (`useEffect`).

---

# 12. Styling & UI Systems

| Option                                             | Notes                                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Tailwind CSS**                                   | Default in `create-next-app`; utility-first, zero runtime, works in Server Components |
| **CSS Modules**                                    | Scoped CSS, zero runtime, simple; great default                                       |
| **Global CSS**                                     | Import only in root layout                                                            |
| **Sass**                                           | `npm i sass` works out of the box                                                     |
| **shadcn/ui / Radix UI / Headless UI**             | Accessible primitives; shadcn copies components into your repo                        |
| **CSS-in-JS runtime (styled-components, Emotion)** | Needs client-side runtime/registry in RSC; prefer zero-runtime solutions for new apps |

```tsx
// Tailwind + variants helper
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...i: Parameters<typeof clsx>) => twMerge(clsx(i));

<button
  className={cn(
    "rounded px-4 py-2 font-medium",
    primary ? "bg-blue-600 text-white" : "bg-gray-100",
  )}
>
  Save
</button>;
```

**Dark mode:** `next-themes` (client provider) or CSS `prefers-color-scheme` + a cookie read on the server to avoid flash.
**Exercise 12.A:** Build a design-system mini kit (Button, Input, Card, Modal using Radix Dialog) with Tailwind variants, keyboard accessibility, and dark mode without flash.

---

# 13. Images, Fonts, Metadata & SEO

```tsx
import Image from 'next/image';
<Image src="/hero.jpg" alt="Team at work" width={1200} height={630} priority />       // above-the-fold LCP image
<Image src={url} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" />               // responsive; parent must be position:relative
```

Benefits: automatic resizing/modern formats (AVIF/WebP), lazy loading, layout-shift prevention. Remote images require `images.remotePatterns` (use `remotePatterns`, not the deprecated `domains`). Use meaningful `alt` text (empty only for decorative).

```tsx
// Fonts: self-hosted, no layout shift
import { Inter } from "next/font/google";
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
// <html className={inter.variable}>
```

```tsx
// Metadata
export const metadata: Metadata = {
  title: "Pricing",
  description: "…",
  alternates: { canonical: "/pricing" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, images: [`/blog/${slug}/opengraph-image`] },
  };
}

// app/sitemap.ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  return [
    { url: "https://example.com", lastModified: new Date() },
    ...posts.map((p) => ({
      url: `https://example.com/blog/${p.slug}`,
      lastModified: p.updatedAt,
    })),
  ];
}
// app/robots.ts → rules + sitemap URL
// app/blog/[slug]/opengraph-image.tsx → generated social images with ImageResponse
```

**JSON-LD:** render `<script type="application/ld+json">` with `JSON.stringify(data).replace(/</g, '\\u003c')` to prevent script injection.
**SEO checklist:** unique titles/descriptions, canonical URLs, semantic HTML, sitemap/robots, fast LCP/CLS/INP, structured data, SSR/SSG content in HTML (verify via View Source), `lang` attribute, proper redirects (301/308).
**Exercise 13.A:** Build a blog with per-post metadata, OG images, sitemap, robots, JSON-LD; run Lighthouse; get Performance and SEO ≥ 95.

---

# 14. Route Handlers (API Endpoints)

`app/**/route.ts` exports HTTP-method functions using Web `Request`/`Response`.

```ts
// app/api/v1/posts/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

const Query = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export async function GET(request: NextRequest) {
  const q = Query.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!q.success)
    return NextResponse.json(
      {
        success: false,
        error: { code: "VALIDATION_ERROR", details: z.flattenError(q.error) },
      },
      { status: 422 },
    );
  const rows = await listPosts(q.data);
  return NextResponse.json({ success: true, data: rows });
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser(request); // authenticate
  if (!user)
    return NextResponse.json(
      { success: false, error: { code: "UNAUTHENTICATED" } },
      { status: 401 },
    );
  const body = await request.json().catch(() => null); // handle malformed JSON
  /* validate → create → */ return NextResponse.json(
    { success: true, data: {} },
    { status: 201 },
  );
}

// app/api/v1/posts/[id]/route.ts
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  /* authz + delete */ return new Response(null, { status: 204 });
}
```

**When to use Route Handlers vs Server Functions vs Server Components**

| Need                                                                                     | Use                                 |
| ---------------------------------------------------------------------------------------- | ----------------------------------- |
| Read data to render UI                                                                   | Server Component (direct data call) |
| Mutate from your own UI                                                                  | Server Function                     |
| Public/third-party API, webhooks, mobile app backend, file streaming, health checks, RSS | **Route Handler**                   |
| Client-side data libs (SWR/TanStack) need an HTTP endpoint                               | Route Handler                       |

Route Handlers are **not cached by default** (in v15+/16; opt-in with `"use cache"`-style patterns for GET where appropriate). Webhooks need the raw body: `const raw = await request.text()` before verifying signatures.

```ts
// Webhook with signature verification
import { createHmac, timingSafeEqual } from "node:crypto";
export async function POST(req: Request) {
  const raw = await req.text();
  const sig = req.headers.get("x-signature") ?? "";
  const expected = createHmac("sha256", process.env.WEBHOOK_SECRET!)
    .update(raw)
    .digest("hex");
  if (
    sig.length !== expected.length ||
    !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  )
    return new Response("bad signature", { status: 400 });
  /* dedupe event id → enqueue → */ return new Response("ok");
}
```

**Streaming:** return a `ReadableStream` in `new Response(stream)` for large downloads/SSE.
**Exercise 14.A:** Build a versioned REST API (`/api/v1/...`) with consistent envelope, pagination, validation, auth, and a signed webhook receiver; test with `curl`.

---

# 15. Proxy (`proxy.ts`)

**Next.js 16 renamed `middleware.ts` → `proxy.ts`** (and the exported function `middleware` → `proxy`) to clarify it is a **network-boundary** layer. It runs on the **Node.js runtime** (the Edge runtime is not supported in `proxy`; keep a `middleware.ts` only if you must stay on Edge). Migrate with the official codemod.

```ts
// proxy.ts  (project root, or src/)
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Optimistic auth gate: cheap cookie presence check only
  const hasSession = request.cookies.has("session");
  if (pathname.startsWith("/dashboard") && !hasSession) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  const res = NextResponse.next();
  res.headers.set("x-request-id", crypto.randomUUID());
  return res;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"], // keep matchers narrow
};
```

**Good uses:** redirects/rewrites, locale detection, A/B routing, adding headers/request IDs, coarse "is there a session cookie?" gating, geo/tenant routing, bot/country blocking.
**Don't:** do heavy work/DB calls, treat it as your _only_ auth layer (it can be bypassed/misconfigured, doesn't cover Server Function calls the way you'd expect), or run long tasks. **Real authorization belongs next to the data** (§17).

```bash
npx @next/codemod@latest middleware-to-proxy .    # check current codemod name in docs
```

**Exercise 15.A:** Implement locale redirect + request-ID header + a `/dashboard` cookie gate. Then demonstrate (with `curl` and a forged cookie `session=x`) why the proxy check alone isn't security, and add a DAL check that rejects it.

---

# 16. Authentication

**Authentication = who are you? Authorization = what may you do?** (§17)

## 16.1 Options

| Approach                                                                          | Notes                                                                                |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Hosted provider** (Clerk, Auth0, WorkOS, Cognito, Supabase Auth…)               | Fastest, MFA/SSO/org features, vendor dependency/cost                                |
| **Library** (Better Auth, Auth.js, Lucia-style patterns)                          | Self-hosted control; check each project's current maintenance status before adopting |
| **DIY sessions** (cookies + DB/Redis, or signed/encrypted JWT cookies via `jose`) | Maximum control, maximum responsibility; great for learning                          |

**Recommendation for learning:** build DIY once (to understand it), then use a vetted library/provider for production unless you have a strong reason not to.

## 16.2 Stateless encrypted session cookie (DIY, with `jose`)

```bash
npm i jose argon2 server-only
```

```ts
// lib/session.ts
import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const key = new TextEncoder().encode(process.env.SESSION_SECRET); // ≥ 32 random bytes
const COOKIE = "__Host-session";

export async function createSession(userId: string, role: string) {
  const expires = new Date(Date.now() + 7 * 864e5);
  const token = await new SignJWT({ sub: userId, role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expires)
    .sign(key);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    expires,
  });
}
export async function readSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return { userId: payload.sub!, role: payload.role as string };
  } catch {
    return null;
  }
}
export async function deleteSession() {
  (await cookies()).delete(COOKIE);
}
```

For immediate revocation (logout everywhere, password change), prefer **database/Redis-backed sessions** (opaque random session ID in the cookie, record on the server) or add a `sessionVersion`/token-denylist check.

## 16.3 Sign-up / login Server Functions

```ts
// actions/auth.ts
"use server";
import argon2 from "argon2";
import { redirect } from "next/navigation";
import { z } from "zod";

const Login = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(1),
});
const DUMMY_HASH = "$argon2id$v=19$m=65536,t=3,p=4$..."; // precomputed; equalizes timing for unknown emails

export async function login(_: unknown, fd: FormData) {
  const p = Login.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: "Invalid email or password" };
  await rateLimit(`login:${p.data.email}`); // see §18
  const user = await db.user.findUnique({ where: { email: p.data.email } });
  const ok = await argon2.verify(
    user?.passwordHash ?? DUMMY_HASH,
    p.data.password,
  );
  if (!user || !ok) return { error: "Invalid email or password" }; // generic message
  await createSession(user.id, user.role);
  redirect(safeNext(fd.get("next"))); // validate redirect target (open-redirect!)
}
export async function logout() {
  await deleteSession();
  redirect("/");
}

// Open-redirect guard: only allow same-site relative paths
const safeNext = (v: FormDataEntryValue | null) =>
  typeof v === "string" && v.startsWith("/") && !v.startsWith("//")
    ? v
    : "/dashboard";
```

**Also implement:** email verification, password reset (single-use, hashed, expiring tokens; invalidate sessions on reset), lockout/progressive delay, optional MFA (TOTP), OAuth/OIDC login (Authorization Code + PKCE through a library), session list/revoke. Same patterns as a Node API (see companion backend guide §14).

**Security considerations:** `HttpOnly; Secure; SameSite` cookies; `__Host-` prefix; short lifetimes + rotation; never store tokens in `localStorage` for sensitive apps; hash with argon2id/bcrypt; generic error messages; rate limit auth endpoints; log auth events; regenerate session on privilege change.
**Exercise 16.A:** Implement register/login/logout with DB-backed sessions (opaque ID in cookie), email verification via a token, and a "sign out all devices" action. Test: forged cookie, expired session, reused reset token.

---

# 17. Authorization & the Data Access Layer

**Where to check?** Not just in `proxy.ts` and not just in UI. Check **at the data access point** so no code path can skip it.

```ts
// server/dal.ts  (Data Access Layer — the ONLY place that touches the DB for protected data)
import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/session";

export const getUser = cache(async () => {
  // memoized per request
  const s = await readSession();
  if (!s) return null;
  return db.user.findUnique({
    where: { id: s.userId },
    select: { id: true, name: true, email: true, role: true },
  }); // select only safe fields
});
export async function requireUser() {
  const u = await getUser();
  if (!u) redirect("/login");
  return u;
}
export async function requireRole(...roles: string[]) {
  const u = await requireUser();
  if (!roles.includes(u.role)) throw new Error("FORBIDDEN");
  return u;
}

// Ownership-scoped queries: unauthorized rows are never fetched
export async function getInvoice(id: string) {
  const u = await requireUser();
  return db.invoice.findFirst({ where: { id, ownerId: u.id } }); // not findUnique({id}) then check
}

// DTO: return exactly what the UI may see
export async function getProfileDTO(id: string) {
  const u = await requireUser();
  const row = await db.user.findUnique({ where: { id } });
  if (!row) return null;
  return {
    name: row.name,
    email: u.role === "admin" || u.id === row.id ? row.email : null,
  };
}
```

| Pattern                              | Notes                                                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| **RBAC**                             | `admin/staff/user` role checks in DAL/actions                                                          |
| **Ownership (IDOR/BOLA prevention)** | always scope queries by owner/tenant                                                                   |
| **Policy functions**                 | `can(user, 'invoice:refund', invoice)` table-driven tests                                              |
| **Multi-tenant**                     | resolve tenant from subdomain/session; every query filtered by `tenantId`; consider Postgres RLS       |
| **Layout ≠ security**                | layouts don't re-render on navigation, so a check in a layout alone can be skipped; check in pages/DAL |

**Exercise 17.A:** Build roles `admin/staff/user` for an invoices app. Write tests for the matrix (anon/user/staff/admin × list/read/update/delete) plus an IDOR test (user A requests user B's invoice → 404).

---

# 18. Security

## 18.1 Threat table (Next.js-specific emphasis)

| Threat                            | What                                                                     | Defense                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| **Unprotected Server Functions**  | They're public POST endpoints                                            | Auth + authz + validation in every one; rate limit                                                               |
| **IDOR/BOLA**                     | Access others' data by ID                                                | Scoped queries in DAL                                                                                            |
| **Leaking server data to client** | Props/DTOs contain secrets/PII                                           | DTOs, `select`, `server-only`, React Taint API (experimental)                                                    |
| **Secrets in `NEXT_PUBLIC_*`**    | Inlined into browser bundle                                              | Only non-secret values public                                                                                    |
| **XSS**                           | `dangerouslySetInnerHTML`, unsanitized HTML, JSON-LD injection           | React escapes by default; sanitize rich text (`sanitize-html`/DOMPurify); CSP with nonces; escape `<` in JSON-LD |
| **CSRF**                          | Cookie-authenticated mutation from other sites                           | `SameSite=Lax/Strict`; Server Functions check Origin/Host; for Route Handlers verify Origin/CSRF token           |
| **Open redirect**                 | `?next=https://evil.com`                                                 | Allow only same-site relative paths                                                                              |
| **SSRF**                          | Server fetches user-provided URLs (image proxy, webhooks, link previews) | Allowlist hosts, block private IPs, restrict `remotePatterns`                                                    |
| **Injection**                     | SQL/NoSQL/command                                                        | Parameterized queries/ORM, validate inputs                                                                       |
| **Brute force/abuse**             | login, forms, expensive actions                                          | Rate limiting (Redis/Upstash), CAPTCHA/Turnstile                                                                 |
| **Dependency/framework vulns**    | RSC/Next advisories, supply chain                                        | Keep Next/React patched, `npm audit`, Dependabot/Renovate, lockfile                                              |
| **Clickjacking/headers**          | Framing, sniffing                                                        | `Content-Security-Policy frame-ancestors`, `X-Content-Type-Options`, HSTS, Referrer-Policy                       |
| **File upload abuse**             | Malicious files                                                          | Type/size validation, presigned uploads, scan, separate domain                                                   |

```ts
// next.config.ts — security headers
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];
const config: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};
```

```ts
// CSP with per-request nonce (in proxy.ts) — sketch; dynamic rendering required for nonces
const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
const csp = `default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'; style-src 'self' 'nonce-${nonce}'; img-src 'self' blob: data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`;
// set on request headers (x-nonce) + response header Content-Security-Policy
```

CSP with nonces forces dynamic rendering of affected pages; weigh vs static performance, or use hash-based/`Content-Security-Policy-Report-Only` first.

```ts
// Rate limiting (Upstash example; any Redis works)
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
const limiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, "1 m"),
});
export async function rateLimit(key: string) {
  const { success } = await limiter.limit(key);
  if (!success) throw new Error("RATE_LIMITED");
}
```

```tsx
// Taint (experimental): prevent accidental passing of sensitive objects to client
import { experimental_taintObjectReference as taint } from "react"; // requires experimental.taint
taint("Do not pass user record to client", user);
```

**Security exercises (on your own apps only):**

1. Call a Server Function endpoint as an unauthenticated user with `curl`; fix by adding checks.
2. Find and exploit an IDOR in a toy invoices page; fix with scoped queries.
3. Put a secret in `NEXT_PUBLIC_X`, build, and grep `.next/static` for it; move it server-side.
4. Inject `<img onerror>` via a comment feature using `dangerouslySetInnerHTML`; fix by sanitizing/not using it.
5. Implement and test the open-redirect guard.
6. Add CSP in Report-Only mode, collect violations, then enforce.
7. Run `npm audit`; check your Next.js version against published advisories; upgrade.
8. Write a rate-limit test: 6th login in a minute → 429/blocked.

---

# 19. Validation

Validate **at every boundary**: Server Functions, Route Handlers, `searchParams`, `params`, env vars, webhooks. Use **Zod** (or Valibot/ArkType) for TypeScript inference; share schemas between client forms and server.

```ts
// lib/validators/user.ts
import { z } from "zod";
export const SignUp = z
  .object({
    email: z.string().trim().toLowerCase().email().max(254),
    password: z.string().min(12).max(128),
    name: z.string().trim().min(1).max(100),
  })
  .strict(); // reject unknown fields → mass-assignment protection
export type SignUpInput = z.infer<typeof SignUp>;

// searchParams validation
export const ListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  q: z.string().max(100).optional(),
  sort: z.enum(["new", "price"]).default("new"),
});

// Env validation (fail fast at boot)
export const env = z
  .object({
    DATABASE_URL: z.string().url(),
    SESSION_SECRET: z.string().min(32),
    NEXT_PUBLIC_APP_URL: z.string().url(),
  })
  .parse(process.env);
```

`FormData` caveats: all values are strings/`File`; checkboxes missing when unchecked; multi-value fields via `getAll`; use `z.coerce`.
**Exercise 19.A:** Create a shared zod schema used by react-hook-form on the client and the Server Function on the server; show that bypassing client validation still gets rejected server-side.

---

# 20. Databases & ORMs

| Tool                                               | Notes                                                              |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| **Prisma**                                         | Schema-first, great DX/types; generated client; migrations         |
| **Drizzle ORM**                                    | SQL-like TypeScript, lightweight, good for serverless/edge drivers |
| **Kysely / raw `pg`/`postgres`**                   | Maximum SQL control                                                |
| **Mongoose/Mongo driver**                          | Document model                                                     |
| **Supabase / Neon / PlanetScale-style hosted DBs** | Managed Postgres/MySQL; consider connection limits in serverless   |

**Serverless connection pitfalls:** every function instance may open its own connections → exhaust DB. Use a **pooler** (PgBouncer, Neon/Supabase pooling, Prisma Accelerate) or HTTP-based drivers; set small pools.

```ts
// lib/db.ts — singleton to survive dev hot-reload
import "server-only";
import { PrismaClient } from "@prisma/client";
const g = globalThis as unknown as { prisma?: PrismaClient };
export const db = g.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") g.prisma = db;
```

```prisma
model Post {
  id        String   @id @default(cuid())
  title     String
  body      String
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  createdAt DateTime @default(now())
  @@index([authorId, createdAt])
}
```

```ts
// Drizzle
import { drizzle } from "drizzle-orm/node-postgres";
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { eq } from "drizzle-orm";
const posts = pgTable("posts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
const rows = await drizzle(process.env.DATABASE_URL!)
  .select()
  .from(posts)
  .where(eq(posts.id, id));
```

**Rules:** DB access only in server code (`server-only`), via the DAL; avoid N+1 (`include`/joins/batching); paginate with keyset; transactions for multi-step writes; migrations in CI/deploy step (`prisma migrate deploy`); select minimal columns; index foreign keys and filters; back up.
**Exercise 20.A:** Model users/posts/comments, seed 100k rows, build a paginated feed (keyset), find and fix an N+1 using query logs, and compare Prisma vs Drizzle code for the same endpoint.

---

# 21. Client-Side State & Data

**Hierarchy of state (prefer the earlier):**

1. **URL** (`searchParams`) → shareable filters/pagination/tabs.
2. **Server data** (Server Components) → source of truth.
3. **Local component state** (`useState`/`useReducer`).
4. **Context** for rarely-changing global values (theme, user DTO).
5. **Client store** (Zustand/Jotai) for complex client-only state (editors, canvases, wizards).
6. **Server-state libraries** (TanStack Query/SWR) for client-driven fetching, polling, infinite scroll, mutations with cache.

```tsx
// URL state
"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
export function Search() {
  const router = useRouter(),
    pathname = usePathname(),
    sp = useSearchParams();
  return (
    <input
      defaultValue={sp.get("q") ?? ""}
      onChange={useDebounced((e) => {
        const p = new URLSearchParams(sp);
        p.set("q", e.target.value);
        router.replace(`${pathname}?${p}`);
      }, 300)}
    />
  );
}
```

```tsx
// TanStack Query provider (client)
"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
export function Providers({ children }: { children: React.ReactNode }) {
  const [qc] = useState(() => new QueryClient());
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
```

**Hydration-safe patterns:** read localStorage in `useEffect`; use cookies (readable on server) for theme/locale; avoid `Date.now()`/random in initial render; `suppressHydrationWarning` only for intentional single-element differences.
**Mistake:** global stores holding server data you should just re-fetch; sharing a store instance between requests on the server (module-level singletons leak across users!).
**Exercise 21.A:** Build a product list with URL-driven filters/sort/pagination (server-rendered), plus an infinite-scroll "recently viewed" widget using TanStack Query.

---

# 22. Configuration & Environment

| File                                                 | Loaded                      |
| ---------------------------------------------------- | --------------------------- |
| `.env`                                               | all environments            |
| `.env.local`                                         | local override (gitignored) |
| `.env.development` / `.env.production` / `.env.test` | per `NODE_ENV`              |
| `.env.example`                                       | **committed** template      |

- Variables are **server-only** unless prefixed `NEXT_PUBLIC_` (inlined at **build time** into client bundles—changing them requires a rebuild).
- Read server env at **runtime** in server code; in Docker/CI inject real values at runtime, build-time only for `NEXT_PUBLIC_*`.
- Validate with zod at startup (§19). Use `instrumentation.ts` `register()` for startup hooks (tracing, env checks).
- Secrets: platform secret store (Vercel env, AWS Secrets Manager), never in git/images.

```ts
// instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./lib/env"); /* init OTel/Sentry */
  }
}
```

**Exercise 22.A:** Add env validation that fails the build/boot on missing vars; prove a secret never appears in `.next/static`.

---

# 23. Testing

| Level           | Tools                                        | What                                                                                                      |
| --------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Unit**        | Vitest                                       | pure functions, validators, policies, DAL with fake DB                                                    |
| **Component**   | Vitest + React Testing Library               | **Client Components** and presentational components; (async Server Components are better covered via E2E) |
| **Integration** | Vitest + real DB (Docker/Testcontainers)     | Server Functions' logic, DAL, route handlers (call exported functions with `Request`)                     |
| **E2E**         | **Playwright**                               | full flows incl. Server Components, auth, forms, caching behavior                                         |
| **Visual/a11y** | Playwright snapshots, `@axe-core/playwright` | regressions, accessibility                                                                                |

```bash
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
npm i -D @playwright/test && npx playwright install
```

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    globals: true,
  },
});
```

```tsx
// components/__tests__/like.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
vi.mock("@/actions/likes", () => ({
  toggleLike: vi.fn().mockResolvedValue(undefined),
}));
it("toggles optimistically", async () => {
  render(<Like postId="1" liked={false} count={0} />);
  await userEvent.click(screen.getByRole("button"));
  expect(screen.getByRole("button")).toHaveTextContent("1");
});
```

```ts
// Route handler test (call it directly)
import { GET } from "@/app/api/v1/posts/route";
it("422 on bad query", async () => {
  const res = await GET(new NextRequest("http://x/api/v1/posts?page=-1"));
  expect(res.status).toBe(422);
});
```

```ts
// e2e/auth.spec.ts (Playwright)
import { test, expect } from "@playwright/test";
test("user can sign in and sees dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("ada@test.com");
  await page.getByLabel("Password").fill("CorrectHorse123!");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL("/dashboard");
});
test("anonymous is redirected", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/login/);
});
```

**Practices:** test behavior via roles/labels not implementation; run Playwright against `next build && next start` (production behavior, real caching); seed/reset test DB per run; test authz paths and error states; keep E2E to critical journeys; use `storageState` to reuse logged-in sessions; mock third parties (MSW/Playwright route interception).
**Exercise 23.A:** Cover a feature with unit (policy), component (form errors), integration (action + DB) and E2E (happy path + unauthorized) tests; add an axe accessibility check to the E2E.

---

# 24. Performance Optimization

**Core Web Vitals:** **LCP** (loading, ≤2.5s) · **INP** (interactivity, ≤200ms) · **CLS** (layout shift, ≤0.1). Measure **field data** (real users: Vercel Analytics, `web-vitals`, CrUX) and lab data (Lighthouse).

| Area                    | Techniques                                                                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Less JS**             | Server Components by default; small client islands; avoid heavy libs (use `@next/bundle-analyzer`); `next/dynamic` / `React.lazy` for below-the-fold/heavy widgets; `optimizePackageImports` for big icon/util libs |
| **Fast server**         | cache shared data (`"use cache"`), avoid waterfalls (`Promise.all`), stream with `Suspense`, DB indexes/pooling, co-locate compute and DB region                                                                    |
| **Images/fonts**        | `next/image` with `sizes`, `priority` for LCP image only, `next/font`                                                                                                                                               |
| **Third-party scripts** | `next/script` with `strategy="lazyOnload"/"afterInteractive"`; audit tags                                                                                                                                           |
| **Rendering**           | static shell + dynamic holes; avoid dynamic APIs high in the tree needlessly                                                                                                                                        |
| **Client perf**         | React Compiler (auto-memoization), virtualization for long lists, `useTransition`/`useDeferredValue` for responsiveness, avoid layout thrash                                                                        |
| **Network**             | prefetch (`<Link>` viewport prefetch), HTTP caching, CDN, compression, HTTP/2+                                                                                                                                      |

```ts
// bundle analyzer
// npm i -D @next/bundle-analyzer  → withBundleAnalyzer({ enabled: process.env.ANALYZE === 'true' })(config)
// ANALYZE=true npm run build
```

```tsx
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("./chart"), {
  loading: () => <Skeleton />,
  ssr: false,
}); // ssr:false only valid inside Client Components
```

```tsx
// next/script
import Script from "next/script";
<Script src="https://example.com/widget.js" strategy="lazyOnload" />;
```

```ts
// web vitals reporting
"use client";
import { useReportWebVitals } from "next/web-vitals";
export function Vitals() {
  useReportWebVitals((m) =>
    navigator.sendBeacon("/api/vitals", JSON.stringify(m)),
  );
  return null;
}
```

**Method:** baseline (Lighthouse + real-user) → find biggest bottleneck (bundle? TTFB? LCP image? long task?) → fix one thing → re-measure → record in a table.
**Exercise 24.A:** Take a deliberately slow page (huge client bundle, waterfall, unoptimized hero image, blocking 3rd-party script). Reach LCP < 2.5 s on throttled mobile; document each change's impact.

---

# 25. Accessibility

- Semantic HTML first (`<button>`, `<nav>`, `<main>`, headings in order); ARIA only when needed.
- Keyboard: everything operable via Tab/Enter/Space/Esc; visible focus; focus management on route changes and modals (use Radix/Headless primitives).
- Forms: `<label>` for every input, error messages linked via `aria-describedby`, `aria-invalid`, `role="alert"` for dynamic errors.
- Images `alt`, color contrast ≥ 4.5:1, don't rely on color alone, respect `prefers-reduced-motion`.
- Next.js ships a **route announcer** for client navigations; test with a screen reader (NVDA/VoiceOver).
- Lint: `eslint-plugin-jsx-a11y`; test: `@axe-core/playwright`; audit: Lighthouse/axe DevTools.
  **Exercise 25.A:** Make a modal dialog + form fully keyboard- and screen-reader-accessible; add axe to CI.

---

# 26. Internationalization

- **Routing strategy:** `/en/...`, `/fr/...` via a top-level `app/[locale]/` segment; **detect locale in `proxy.ts`** (Accept-Language + cookie) and redirect.
- **Libraries:** `next-intl` (popular, RSC-friendly), `react-intl`, `i18next`. Choose one that supports Server Components.
- Use `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.PluralRules`; store messages in JSON per locale; add `hreflang` alternates in metadata; RTL via `dir`.

```tsx
// app/[locale]/layout.tsx
export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}
export default async function L({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}
```

**Exercise 26.A:** Add `en`/`es` with locale detection, translated metadata, localized dates/prices, and a language switcher preserving the current path.

---

# 27. File Uploads & Storage

| Approach                                          | Use                                                                                        |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Small files via Server Function**               | `<input type="file">` in a form; mind body-size limits                                     |
| **Presigned URL direct-to-S3/R2** (**preferred**) | Large files bypass your server; validate type/size on issuing the URL; verify after upload |
| **Managed services**                              | UploadThing, Cloudinary, Vercel Blob, Supabase Storage                                     |

```ts
// actions/upload.ts — issue presigned URL
"use server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";
const s3 = new S3Client({ region: process.env.AWS_REGION });
const ALLOWED = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);
export async function getUploadUrl(contentType: string, size: number) {
  const user = await requireUser();
  if (!ALLOWED.has(contentType) || size > 5 * 1024 * 1024)
    throw new Error("INVALID_FILE");
  const key = `users/${user.id}/${randomUUID()}.${ALLOWED.get(contentType)}`;
  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: process.env.BUCKET!,
      Key: key,
      ContentType: contentType,
      ContentLength: size,
    }),
    { expiresIn: 300 },
  );
  return { url, key };
}
```

**Security:** allowlist types + verify magic bytes post-upload, size limits, random server-generated keys, don't serve user uploads from your main origin (XSS), strip EXIF, authorize downloads (signed GET URLs), malware scan if sharing files across users.
**Exercise 27.A:** Avatar upload with presigned PUT (LocalStack/MinIO locally), preview via `next/image` (configure `remotePatterns`), and a rejected disguised `.exe`.

---

# 28. Email, Background Work & Webhooks

**Serverless reality:** a request handler can't safely run long jobs; function instances may freeze after the response.

| Need                                                                | Tool                                                                                                                                    |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Do small work **after** responding (logging, analytics, cache warm) | `after()` from `next/server` (runs after response is sent; keep it short)                                                               |
| Durable async jobs, retries, schedules                              | Queue/workflow service: **BullMQ + Redis + worker process** (self-hosted), **Inngest / Trigger.dev / QStash / SQS+Lambda** (serverless) |
| Cron                                                                | Platform cron (Vercel Cron → route handler protected by secret), or queue scheduler                                                     |
| Email                                                               | Transactional provider (Resend, Postmark, SES) + **React Email** templates; SPF/DKIM/DMARC                                              |
| Webhooks in                                                         | Route Handler: verify signature on raw body → dedupe event id → enqueue → 200 fast                                                      |

```ts
import { after } from "next/server";
export async function POST(req: Request) {
  const order = await createOrder(await req.json());
  after(async () => {
    await analytics.track("order_created", { id: order.id });
  }); // doesn't delay the response
  return Response.json(order, { status: 201 });
}
```

```ts
// Cron route (protected)
export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`)
    return new Response("unauthorized", { status: 401 });
  await enqueue("daily-digest");
  return Response.json({ ok: true });
}
```

**Rules:** make jobs **idempotent** (at-least-once delivery), retry with backoff, dead-letter + alerting, never send email inline in the request path for important flows.
**Exercise 28.A:** Signup enqueues a verification email (Resend or Mailpit locally) via a queue; simulate provider failure and observe retries; add an idempotent webhook receiver.

---

# 29. Real-Time Features

| Option                                       | Fit                                                                                                                                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **SSE via Route Handler**                    | server → client streams (notifications, progress); simple                                                                                                                                       |
| **Polling / TanStack Query refetchInterval** | simplest; fine for low-frequency updates                                                                                                                                                        |
| **WebSockets**                               | Next.js route handlers don't host persistent WS servers on serverless; run a **separate WS service** (Node + Socket.IO/ws) or use a managed pub/sub (Pusher, Ably, Supabase Realtime, PartyKit) |
| **`router.refresh()` after push**            | re-fetch server components when an event arrives                                                                                                                                                |

```ts
// app/api/events/route.ts — SSE
export async function GET(req: Request) {
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const t = setInterval(
        () =>
          controller.enqueue(
            enc.encode(`data: ${JSON.stringify({ t: Date.now() })}\n\n`),
          ),
        5000,
      );
      req.signal.addEventListener("abort", () => {
        clearInterval(t);
        controller.close();
      });
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
```

Serverless platforms cap request duration—long-lived streams may need a different runtime/service.
**Exercise 29.A:** Live notification badge: SSE (or managed pub/sub) + `router.refresh()`; handle reconnect and auth.

---

# 30. Observability & Logging

- **Logs:** structured (Pino) to stdout; include request ID, user ID, tenant; redact secrets; `console` is OK in serverless platforms that collect it, but prefer JSON.
- **Errors:** Sentry (client + server + edge/node; source maps; release tracking); use `error.tsx`/`global-error.tsx` hooks and `instrumentation.ts` / `onRequestError` to capture server errors.
- **Tracing/metrics:** **OpenTelemetry** via `@vercel/otel` or `@opentelemetry/sdk-node` in `instrumentation.ts`; Next.js emits spans for rendering, fetches, route handlers.
- **Real-user monitoring:** Web Vitals (`useReportWebVitals`).
- **Health:** `/api/health/live` & `/api/health/ready` route handlers (ready checks DB/Redis; don't check deps in liveness).
- **Alerts:** 5xx rate, p95 TTFB, error budget burn, failed jobs/webhooks, DB pool saturation.

```ts
// instrumentation.ts
import { registerOTel } from "@vercel/otel";
export function register() {
  registerOTel({ serviceName: "my-next-app" });
}
export async function onRequestError(
  err: unknown,
  request: { path: string; method: string },
  context: { routerKind: string; routeType: string },
) {
  // forward to Sentry/logging with request + route context
}
```

**Exercise 30.A:** Add Sentry + OTel traces; trigger a server error and find it end-to-end (request ID → log → trace → Sentry issue).

---

# 31. Docker & Self-Hosting

`output: 'standalone'` makes `next build` emit a minimal server (`.next/standalone`) with only needed `node_modules`.

```dockerfile
# Dockerfile
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:24-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL       # public vars are baked at build time
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
COPY --from=build --chown=app:app /app/public ./public
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s CMD wget -qO- http://localhost:3000/api/health/live || exit 1
CMD ["node", "server.js"]
```

```yaml
# docker-compose.yml
services:
  web:
    build: { context: ., args: { NEXT_PUBLIC_APP_URL: http://localhost:3000 } }
    ports: ["3000:3000"]
    environment:
      {
        DATABASE_URL: postgres://app:app@db:5432/app,
        SESSION_SECRET: "${SESSION_SECRET}",
      }
    depends_on: { db: { condition: service_healthy } }
  db:
    image: postgres:16-alpine
    environment:
      { POSTGRES_USER: app, POSTGRES_PASSWORD: app, POSTGRES_DB: app }
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      { test: ["CMD-SHELL", "pg_isready -U app"], interval: 5s, retries: 10 }
volumes: { pgdata: {} }
```

**Self-hosting realities (multi-instance):**

- **Cache sharing:** default cache is per-instance on local disk/memory. For multiple instances, configure a **shared cache handler** (Redis/S3-backed `cacheHandler` / `cacheHandlers` for `"use cache"`) so invalidation (`revalidateTag/updateTag`) is consistent across instances.
- **Image optimization** uses CPU; put a CDN in front, or use an external loader; ensure `sharp` is installed.
- **Reverse proxy (nginx/Caddy/ALB):** terminate TLS, forward `Host`/`X-Forwarded-*`, **disable response buffering for streaming** (`proxy_buffering off` or `X-Accel-Buffering: no`) or Suspense streaming/SSE will appear all-at-once. Set `serverActions.allowedOrigins` if hosts differ.
- **Deployment skew:** during rolling deploys users may hold old client bundles calling new servers. Set a stable `deploymentId`/`generateBuildId` strategy per platform guidance and keep server functions backward compatible for a short window.
- **Graceful shutdown/health checks** as in any Node service.
  **Exercise 31.A:** Containerize your app; run 2 replicas behind nginx; show cache inconsistency after `revalidateTag`; fix with a shared cache handler; verify streaming works through nginx.

---

# 32. Deployment: Vercel, AWS, Adapters

| Target                                           | Notes                                                                                                                                                                                                                  |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vercel**                                       | First-party platform: zero-config, preview deployments per PR, edge network/CDN, ISR/cache support, analytics, env management. Pricing/limits scale with usage—watch function duration, bandwidth, image optimization. |
| **AWS (ECS Fargate / App Runner / EC2)**         | Run the standalone Docker image behind ALB + CloudFront; RDS/ElastiCache/S3; full control, more ops.                                                                                                                   |
| **AWS serverless (OpenNext / SST / Amplify)**    | Community/vendor adapters map Next.js features onto Lambda/CloudFront.                                                                                                                                                 |
| **Cloudflare, Netlify, Railway, Fly.io, Render** | Via Node server or platform adapters—check feature coverage (streaming, cache components, proxy).                                                                                                                      |
| **Static export** (`output: 'export'`)           | Pure static site; no server features (no Server Functions, route handlers with dynamic data, proxy, ISR).                                                                                                              |

Next.js has a **Build Adapters API** (stabilized during the 16.x line) so platforms can implement the full feature set—verify your platform supports your Next.js version **before** choosing it.

```mermaid
flowchart TB
  U[Users] --> R53[Route 53] --> CF[CloudFront CDN + WAF]
  CF -->|/_next/static, public assets| S3[(S3)]
  CF -->|dynamic| ALB[ALB]
  ALB --> ECS[ECS Fargate: Next.js standalone x N]
  ECS --> RDS[(RDS Postgres, private)]
  ECS --> RED[(ElastiCache Redis: shared cache handler, rate limits)]
  ECS --> SQS[(SQS/Queue)] --> WK[Worker]
  ECS -.-> SM[Secrets Manager] & CW[CloudWatch / OTel]
```

**Production checklist:** HTTPS/HSTS · env/secrets set per environment · DB migrations as a pipeline step · shared cache handler (if multi-instance) · health checks + rolling deploy + rollback · CDN caching headers for static assets (`/_next/static` immutable) · image optimization strategy · monitoring/alerts · preview environments with isolated DBs · `NEXT_PUBLIC_*` correct per env.
**Exercise 32.A:** Deploy to Vercel with a preview DB per PR; then deploy the same app as a Docker image to ECS (or Fly/Render); compare cold start, streaming, caching behavior, cost, and ops effort.

---

# 33. CI/CD

```yaml
# .github/workflows/ci.yml
name: CI
on: { pull_request: {}, push: { branches: [main] } }
concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }
jobs:
  verify:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: postgres, POSTGRES_DB: test }
        ports: ["5432:5432"]
        options: --health-cmd pg_isready --health-interval 5s --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:postgres@localhost:5432/test
      SESSION_SECRET: ci-secret-ci-secret-ci-secret-ci-secret
      NEXT_PUBLIC_APP_URL: http://localhost:3000
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npx prisma migrate deploy
      - run: npm test
      - run: npm audit --audit-level=high
      - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npm run test:e2e        # runs against `next start` (configure webServer in playwright.config.ts)
      - uses: actions/upload-artifact@v4
        if: failure()
        with: { name: playwright-report, path: playwright-report }
```

```ts
// playwright.config.ts (excerpt)
export default defineConfig({
  webServer: {
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
  use: { baseURL: "http://localhost:3000", trace: "on-first-retry" },
});
```

**Pipeline:** lint → typecheck → unit/integration → build → E2E → security scan → deploy preview (PR) → deploy staging → smoke tests → approval → production. Cache `.next/cache` between CI runs for faster builds. Use environments with scoped secrets and OIDC to cloud providers. Run DB migrations before/with deploy using backward-compatible (expand/contract) changes.
**Exercise 33.A:** Create the pipeline; make a PR with a type error, failing test, and an a11y violation—observe each gate failing; add Lighthouse CI with performance budgets.

---

# 34. Architecture & Project Organization

## 34.1 Layered structure for real apps

```text
src/
├── app/                      # routing + composition only (thin pages)
├── features/                 # feature modules (vertical slices)
│   ├── billing/
│   │   ├── components/       # UI (server + client)
│   │   ├── actions.ts        # 'use server' (auth + validate + call service)
│   │   ├── queries.ts        # cached reads ('use cache') via DAL
│   │   ├── service.ts        # business logic (pure, testable)
│   │   ├── repo.ts           # DB access (server-only)
│   │   ├── schemas.ts        # zod
│   │   └── policies.ts       # authorization rules
│   └── projects/ …
├── components/ui/            # design system primitives
├── lib/                      # cross-cutting: db, auth/session, env, logger, errors
└── server/                   # DAL entry points, jobs, integrations (server-only)
```

```mermaid
flowchart LR
  Page["page.tsx (Server Component)"] --> Q["queries.ts (cached reads)"] --> S["service.ts"] --> R["repo.ts"] --> DB[(DB)]
  Form["Client form"] --> A["actions.ts (auth+validate)"] --> S
  Handler["route.ts (public API/webhooks)"] --> S
```

**Principles:** pages are thin; business logic lives in framework-independent services (unit-testable without Next); `server-only` boundaries; features don't deep-import each other's internals; one DAL for authz; actions are thin controllers.

## 34.2 Monolith first, monorepo when needed

Single Next.js app until pain appears. Use **Turborepo/pnpm workspaces** when sharing UI/types/config across multiple apps (web, admin, docs, workers). Put shared packages (`ui`, `config`, `db`, `validators`) in `packages/`.

## 34.3 BFF vs full-stack

Next.js can be a **full-stack** app (own DB) or a **Backend-for-Frontend** over existing services (REST/gRPC/GraphQL). If a separate backend (e.g., Express/Nest) already exists, keep Next.js server code to aggregation, session handling, and rendering; don't duplicate business rules.

## 34.4 Patterns

Feature flags (server-evaluated) · Adapter pattern for third parties (payments/email) · Result types for expected errors · Outbox for reliable events · Strategy for pricing/tenant rules · DI via factory functions for testability.
**Exercise 34.A:** Refactor a page-heavy app into feature modules with `service/repo/actions/queries`; write unit tests for services with fake repos; add an ESLint rule (`no-restricted-imports`) forbidding client files from importing `server/`.

---

# 35. Advanced React & Next.js

## 35.1 React Compiler

Stable support in Next.js 16 (`reactCompiler: true`, needs `babel-plugin-react-compiler`): automatically memoizes components/hooks, reducing manual `useMemo/useCallback`. Requires code that follows the **Rules of React** (pure render, no mutation of props/state). Adds build time; measure. Keep `eslint-plugin-react-hooks` (compiler rules) enabled.

## 35.2 Concurrent features

```tsx
const [pending, start] = useTransition();               // mark updates non-urgent; keep UI responsive
const deferred = useDeferredValue(query);               // defer expensive re-render
<Suspense fallback={…}>…</Suspense>                      // declarative loading
```

## 35.3 Streaming & PPR internals

Static shell is prerendered; dynamic holes render at request time and stream into placeholders; Client Components hydrate **selectively** (Suspense boundaries hydrate independently, prioritizing interacted ones).

## 35.4 Parallel & intercepting routes, `template.tsx`, `default.tsx`

See §5. `default.tsx` renders for unmatched parallel slots on hard navigation.

## 35.5 Dynamic APIs and runtime choice

- **Node.js runtime** (default): full Node APIs, DB drivers, `proxy.ts`.
- **Edge runtime** (route handlers/pages can opt in with `export const runtime = 'edge'`): web-standard APIs only, low latency, limited libs, size limits; use for light logic, not DB-heavy work unless using edge-compatible drivers.

## 35.6 Draft mode, preview, CMS integration

`draftMode()` bypasses cache for editors; connect headless CMS (Sanity/Contentful/Payload) with webhooks calling `revalidateTag`.

## 35.7 Instrumentation & `after`

`instrumentation.ts` for startup/telemetry; `after()` for post-response work.

## 35.8 Turbopack & build

Default bundler in 16 (filesystem caching for dev/build improves restarts). Use `next build --webpack` only if you rely on custom webpack config not yet supported. Analyze bundles; avoid barrel-file bloat.

## 35.9 Web standards first

Route Handlers use `Request/Response`, `fetch`, `URL`, `FormData`, `ReadableStream`—code is portable across runtimes.

## 35.10 Typed routes & helpers

`typedRoutes: true` gives compile-time-checked `href`s; generated helpers like `PageProps`/`LayoutProps`/`RouteContext` types (via `next typegen`) reduce hand-written param types—check current docs.
**Exercise 35.A:** Enable React Compiler and measure render counts on a heavy list before/after; build a stale-while-revalidate dashboard with Suspense streaming and `useDeferredValue` search; add typed routes and fix all broken links.

---

# 36. Pages Router, Legacy & Migration

You will meet **Pages Router** (`pages/`, `getServerSideProps`, `getStaticProps`, `getInitialProps`, `_app.tsx`, `_document.tsx`, API routes in `pages/api`) in existing codebases. It remains supported alongside App Router.

| Pages Router                    | App Router equivalent                                         |
| ------------------------------- | ------------------------------------------------------------- |
| `getServerSideProps`            | async Server Component reading dynamic data (inside Suspense) |
| `getStaticProps` + `revalidate` | Server Component with `"use cache"` + `cacheLife`/tags        |
| `getStaticPaths`                | `generateStaticParams`                                        |
| `_app.tsx` / `_document.tsx`    | root `layout.tsx`                                             |
| `pages/api/*`                   | `app/api/**/route.ts`                                         |
| `next/router`                   | `next/navigation`                                             |
| `next/head`                     | Metadata API                                                  |
| `middleware.ts`                 | `proxy.ts`                                                    |
| `next lint`                     | ESLint CLI                                                    |

**Migration strategy:** both routers can coexist (a path can't exist in both). Migrate **route by route**, leaf pages first; move data fetching to the server; split client interactivity; update auth/session reading; migrate API routes; keep tests green; use codemods (`npx @next/codemod@latest`). **Upgrading 14→15→16:** async request APIs (`params`, `cookies()`, `headers()`), caching defaults changed (15: fetch uncached by default; 16: explicit Cache Components), `middleware`→`proxy`, Turbopack default, removed `next lint`. Read each release's upgrade guide; use `@next/codemod upgrade`.
**Exercise 36.A:** Take a small Pages Router app (blog + API route) and migrate it page-by-page to App Router with equal behavior; document each mapping decision.

---

# 37. Code Quality

```bash
npm i -D eslint eslint-config-next prettier eslint-config-prettier husky lint-staged @commitlint/{cli,config-conventional}
```

- **TypeScript strict mode**; `noUncheckedIndexedAccess`; avoid `any`; use `satisfies`; parse external data (don't cast).
- **ESLint** (flat config; `eslint-config-next` incl. `core-web-vitals`, `jsx-a11y`, React Hooks) + **Prettier**; run in pre-commit and CI.
- **Conventions:** `PascalCase` components, `camelCase` functions, kebab-case files; one component per file; named exports except Next special files.
- **Boundaries:** `server-only`/`client-only` imports; ESLint restricted-imports; no business logic in components.
- **Error handling:** typed Result/error classes for expected failures; `error.tsx` for unexpected; Sentry.
- **Conventional commits:** `feat(billing): add invoice export`, `fix(auth): …`, `perf:`, `refactor:`.
- **Code review checklist:** where does this run (server/client)? auth+authz+validation in every action? cache correctness (keys, tags, per-user data)? Suspense around dynamic data? bundle impact? a11y? tests? migrations safe?
  **Exercise 37.A:** Add strict TS, ESLint boundaries, Prettier, husky + lint-staged, commitlint; fix everything it finds.

---

# 38. Practical Projects

> Build each after its prerequisite chapters. Each needs: README, tests, and a deploy (even if only preview).

### Beginner

**P1. Personal Portfolio/Blog (static + MDX)** — _Reqs:_ home, about, projects, blog (MDX/Markdown files), tags, RSS, dark mode. _Routes:_ `/`, `/blog`, `/blog/[slug]`, `/tags/[tag]`, `/feed.xml`. _Tech:_ App Router, Tailwind, MDX, `generateStaticParams`, metadata/OG images. _Milestones:_ layout → content pipeline → SSG → SEO → a11y → Lighthouse ≥ 95 → deploy. _Stretch:_ search (client index), view counts via route handler.

**P2. Weather/Movie Explorer (API consumer)** — _Reqs:_ search, details page, favorites (cookie), loading/error states. _Tech:_ Server Components + `fetch`, `Suspense`, URL search params, caching with `"use cache"` + `cacheLife`. _Security:_ hide API key server-side. _Stretch:_ geolocation client island, offline-friendly caching.

**P3. Todo App with Server Functions** — _Reqs:_ CRUD, optimistic UI, validation, no-JS fallback. _Schema:_ `todos(id, title, done, user_id, created_at)`. _Tech:_ Postgres + Prisma/Drizzle, zod, `useActionState`, `useOptimistic`. _Testing:_ component + E2E.

### Intermediate

**P4. Auth Starter** — register/login/logout, email verification, password reset, sessions list/revoke, role-based pages. _Schema:_ `users, sessions, email_tokens`. _Security:_ argon2id, `__Host-` cookies, rate limits, DAL checks, forged-cookie test. _Stretch:_ TOTP MFA, OAuth login.

**P5. Task/Project Management App** — orgs, projects, tasks, assignees, comments, filters in URL, drag-and-drop ordering (client island), RBAC (owner/admin/member), activity log. _Schema:_ `orgs, memberships, projects, tasks, comments, activity`. _Tech:_ DAL + policies, keyset pagination, `updateTag` for read-your-writes, optimistic updates. _Testing:_ authz matrix + IDOR + Playwright flows.

**P6. E-commerce Storefront** — catalog (cached), product page (static shell + dynamic cart/price holes), cart (cookie/DB), checkout, orders, admin product CRUD, image uploads (presigned), search/filter via URL. _Tech:_ Cache Components, PPR-style Suspense, Stripe-style payments with webhooks. _Testing:_ concurrency (last item), webhook idempotency.

**P7. Content Dashboard with Charts** — analytics dashboard with streaming widgets, date range in URL, CSV export via streaming route handler, role-based visibility. _Tech:_ Suspense per widget, Recharts/visx client islands, DB aggregates.

### Advanced

**P8. Multi-Tenant SaaS** — subdomain tenancy, per-tenant branding/roles/limits, billing plans, invite flow, audit log, tenant-aware cache keys, RLS. _Tech:_ `proxy.ts` tenant resolution, DAL scoping, per-tenant rate limits, background jobs. _Testing:_ isolation test suite is mandatory.

**P9. Real-Time Collaboration App** — live comments/presence on documents. _Tech:_ Next.js + managed pub/sub or separate WS service, optimistic UI, conflict handling, `router.refresh()`. _Stretch:_ CRDT (Yjs).

**P10. CMS-Driven Marketing Site** — headless CMS, draft/preview mode, webhook → `revalidateTag`, i18n, sitemap, A/B test via proxy, perf budgets in CI.

**P11. AI Chat Application** — streaming responses (Vercel AI SDK or fetch streaming), conversation persistence, auth, rate limiting, usage quotas, prompt-injection and output-escaping awareness, abort/cancel with `AbortController`.

**P12. Full Observability & Hardening of an Existing App** — add CSP, rate limits, Sentry, OTel traces, Web Vitals, load tests, SLO dashboard, runbook.

For every project document: **requirements, routes, schema, folder structure, milestones, tests, security checklist, deployment, stretch goals.**

---

# 39. Practice Exercises

> 🟢 easy · 🟡 medium · 🔴 hard. Do them in order within each group; each needs a test or demonstrable result.

### React & TypeScript foundations (1–8)

1. 🟢 Build a controlled form with validation in plain React + TS.
2. 🟢 Write a typed `<Button>` with variants via discriminated unions.
3. 🟡 Build `useDebounce`, `useLocalStorage` (hydration-safe) hooks.
4. 🟡 Fix a component that causes an infinite effect loop.
5. 🟡 Build a generic `<DataTable<T>>` with sorting and typed columns.
6. 🟡 Reproduce a hydration mismatch (`Date.now()`) and fix it.
7. 🔴 Implement a virtualized list from scratch.
8. 🔴 Explain/measure re-renders with React DevTools Profiler; reduce them without `useMemo` by restructuring.

### Rendering & routing (9–22)

9. 🟢 Build static `/about`, dynamic `/users/[id]`.
10. 🟢 `curl` pages and compare HTML for CSR vs SSR vs static.
11. 🟢 Add `loading.tsx`, `error.tsx`, `not-found.tsx` to a segment.
12. 🟡 `generateStaticParams` for 50 posts; verify in `next build` output.
13. 🟡 Route groups with two different layouts.
14. 🟡 Optional catch-all docs routes `[[...slug]]`.
15. 🟡 Layout vs template: demonstrate state persistence vs reset.
16. 🟡 Parallel routes for a dashboard (independent loading/error).
17. 🟡 Intercepting route photo modal with shareable URL.
18. 🟡 `redirects()`, `rewrites()`, `headers()` in config.
19. 🟡 Search page driven entirely by `searchParams` (+ `Suspense`).
20. 🔴 Breadcrumbs generated from the route segments (`useSelectedLayoutSegments`).
21. 🔴 Custom 404 per route group with correct HTTP status.
22. 🔴 Build a docs site with sidebar from filesystem MDX and `generateStaticParams`.

### Server/Client components (23–30)

23. 🟢 Identify and move three `'use client'` directives down to leaves.
24. 🟢 Add `server-only` and trigger the build error deliberately.
25. 🟡 Pass Server Components as `children` into a Client modal.
26. 🟡 Build a context provider wrapper in a client file used by the layout.
27. 🟡 Show that functions/classes can't cross the boundary; pass serializable data instead.
28. 🟡 Compare bundle sizes with `@next/bundle-analyzer` before/after refactor.
29. 🔴 Use `use(promise)` in a client component with Suspense + error boundary.
30. 🔴 Build a third-party-widget wrapper that's client-only (`dynamic`, `ssr:false`) with a skeleton.

### Data fetching & caching (31–44)

31. 🟢 Fetch an external API in a Server Component with error handling.
32. 🟢 Demonstrate a waterfall, fix with `Promise.all`.
33. 🟡 Stream three widgets with separate Suspense boundaries.
34. 🟡 `React.cache` to dedupe a DB call used in layout/page/component; prove with logs.
35. 🟡 Enable `cacheComponents`; add `"use cache"` + `cacheLife('minutes')`; prove via logs when it runs.
36. 🟡 Trigger the "uncached data outside Suspense" error; fix it.
37. 🟡 Try reading `cookies()` inside `"use cache"`; observe error; refactor to pass the value as an argument.
38. 🟡 Tag cache entries; invalidate with `revalidateTag(tag,'max')` from an admin action.
39. 🟡 Use `updateTag` to achieve read-your-writes after an edit; compare to `revalidateTag`.
40. 🟡 Use `refresh()` to update a dynamic counter without touching caches.
41. 🔴 Build a product page: static shell + cached details + dynamic personalized price (cookie) streamed.
42. 🔴 Implement a stale-while-revalidate news feed with custom `cacheLife` profile.
43. 🔴 Write a test (E2E) proving a cached page doesn't leak user A's data to user B.
44. 🔴 Configure a Redis-backed shared cache handler; prove consistency across 2 instances.

### Server Functions & forms (45–56)

45. 🟢 Form → Server Function creating a record; redirect after success.
46. 🟢 Show field errors with `useActionState`.
47. 🟡 Pending UI with `useFormStatus` and `useTransition`.
48. 🟡 Disable JS and verify the form still works.
49. 🟡 Optimistic like/todo with `useOptimistic`.
50. 🟡 Zod-validated action returning typed errors.
51. 🟡 Call your action endpoint directly with `curl` as an unauthenticated user; add auth to stop it.
52. 🟡 Fix `redirect()` inside `try/catch` bug.
53. 🔴 Multi-step wizard with server-side draft persistence and per-step validation.
54. 🔴 Idempotent create action (idempotency key) preventing double-submit duplicates.
55. 🔴 Optimistic reorder (drag/drop) with rollback on failure.
56. 🔴 Bulk action with partial-success reporting.

### Route handlers & proxy (57–64)

57. 🟢 `GET/POST` JSON route handler with correct status codes.
58. 🟡 Zod-validated query params + pagination envelope.
59. 🟡 Signed webhook receiver with raw body + timing-safe compare + event dedupe.
60. 🟡 Streaming CSV export from DB cursor.
61. 🟡 SSE endpoint with abort handling.
62. 🟡 `proxy.ts` locale redirect + request-ID header.
63. 🔴 `proxy.ts` tenant resolution from subdomain with narrow matcher.
64. 🔴 Demonstrate bypass of proxy-only auth; add DAL enforcement.

### Auth & authorization (65–74)

65. 🟢 argon2 hash/verify; show salts differ.
66. 🟡 Cookie session login/logout with `jose`.
67. 🟡 DB-backed sessions with revocation.
68. 🟡 Protected page via DAL `requireUser()` (`React.cache` memoized).
69. 🟡 Open-redirect guard for `?next=`.
70. 🟡 Role guard (`admin/staff/user`) in DAL and actions.
71. 🟡 IDOR exploit + fix with scoped queries.
72. 🔴 Password reset (single-use, expiring, hashed token; revoke sessions).
73. 🔴 Rate-limited login with progressive delay (Redis).
74. 🔴 Multi-tenant authz: membership + role + tenant isolation tests.

### Security (75–82)

75. 🟢 Add security headers; verify with securityheaders.com-style checks.
76. 🟡 Leak a secret via `NEXT_PUBLIC_`; detect by grepping the build; fix.
77. 🟡 XSS via `dangerouslySetInnerHTML`; fix with sanitization.
78. 🟡 CSP in Report-Only → enforce, with nonce for inline scripts.
79. 🟡 SSRF-safe image/URL fetcher (allowlist + private IP block).
80. 🟡 Return DTOs instead of raw DB rows; verify no hash/PII leaks into the RSC payload (inspect network).
81. 🔴 Threat-model your app (STRIDE) and list top 10 risks + mitigations.
82. 🔴 Audit dependencies: triage `npm audit`, check Next/React versions against advisories, set up Renovate.

### Data & ORM (83–88)

83. 🟢 Model users/posts with Prisma or Drizzle; migrate and seed.
84. 🟡 Fix an N+1 in a feed using `include`/joins.
85. 🟡 Keyset pagination with composite index.
86. 🟡 Transaction for multi-step write; simulate failure.
87. 🔴 Serverless connection exhaustion repro + pooler fix.
88. 🔴 Postgres RLS tenant isolation + test.

### Styling, SEO, a11y, i18n (89–94)

89. 🟡 Dark mode without flash (cookie + server class).
90. 🟡 Dynamic metadata + OG image generation.
91. 🟡 Sitemap + robots + JSON-LD (escaped).
92. 🟡 Fix three a11y issues found by axe.
93. 🟡 `en/es` i18n with locale routing and localized metadata.
94. 🔴 Reach Lighthouse ≥ 95 across all categories on a content-heavy page.

### Testing (95–100)

95. 🟢 Unit-test a zod schema and a policy function.
96. 🟡 RTL test of a form's error states.
97. 🟡 Integration test of a Server Function's logic with a real test DB.
98. 🟡 Playwright: login, protected route redirect, CRUD flow.
99. 🔴 Playwright test for caching/invalidation behavior against `next start`.
100.  🔴 Contract test: validate route handler responses against OpenAPI schema.

### Performance, ops & deploy (101–112)

101. 🟡 Bundle analysis; cut client JS by 30%.
102. 🟡 Fix CLS and LCP on a deliberately bad page.
103. 🟡 Web Vitals reporting endpoint + dashboard.
104. 🟡 Dockerize with standalone output, non-root user, health check.
105. 🟡 GitHub Actions: lint/typecheck/test/build/E2E.
106. 🟡 Preview deployments per PR with isolated DB.
107. 🔴 Run 2 replicas behind nginx; fix streaming buffering and cache sharing.
108. 🔴 Add Sentry + OTel; trace a request across route → DB → job.
109. 🔴 Load test with k6; find and fix a bottleneck; report p95 before/after.
110. 🔴 Zero-downtime deploy with DB migration (expand/contract) and rollback drill.
111. 🔴 Enable React Compiler; measure and report impact; fix violations.
112. 🔴 Upgrade a Next.js 14/15 app to 16 using codemods; list every breaking change you hit.

---

# 40. Debugging Practice

## 40.1 Tools

| Tool                                 | How                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| **Browser DevTools**                 | Network (RSC payloads, `_rsc` requests), Elements (hydration), Performance, Lighthouse                                      |
| **View Source / `curl`**             | What HTML did the server actually send?                                                                                     |
| **Terminal logs**                    | Server Component/Action/route handler `console.log` appears in the **server terminal**, not the browser                     |
| **React DevTools**                   | component tree, Profiler, "highlight updates"                                                                               |
| **Next.js DevTools & error overlay** | route info, static/dynamic indicators, readable stack traces; **DevTools MCP** to let AI assistants inspect the running app |
| **Node inspector**                   | `NODE_OPTIONS='--inspect' next dev` → VS Code/Chrome attach; breakpoints in server code                                     |
| **`next build` output**              | per-route rendering mode (static/partial/dynamic), first-load JS                                                            |
| **Bundle analyzer**                  | find heavy modules                                                                                                          |
| **DB logs / `EXPLAIN`**              | slow queries, N+1                                                                                                           |
| **Playwright trace viewer**          | step-by-step E2E debugging                                                                                                  |

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next: server",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    },
    {
      "name": "Next: attach",
      "type": "node",
      "request": "attach",
      "port": 9229,
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

**Method:** reproduce in production mode (`build && start`) when caching is involved → decide _where it runs_ (server/client/build) → inspect the HTML and network → minimize → fix → add a regression test.

## 40.2 Intentionally broken code (find & fix)

```tsx
// BUG 1: Hydration error
export default function Clock() {
  return <p>{new Date().toLocaleTimeString()}</p>;
}

// BUG 2: Build/runtime error "async Client Component"
("use client");
export default async function Page() {
  const d = await fetch("/api/x").then((r) => r.json());
  return <p>{d.name}</p>;
}

// BUG 3: Sync access to params (Next 16)
export default function Page({ params }: { params: { slug: string } }) {
  return <h1>{params.slug}</h1>;
}

// BUG 4: Dynamic data outside Suspense under Cache Components
export default async function Page() {
  const c = (await cookies()).get("t");
  return <p>{c?.value}</p>;
}

// BUG 5: Caching personalized data
async function getCart() {
  "use cache";
  const uid = (await cookies()).get("uid")?.value;
  return db.cart.find(uid);
}

// BUG 6: Unprotected Server Function
("use server");
export async function deleteUser(id: string) {
  await db.user.delete({ where: { id } });
}

// BUG 7: redirect swallowed
export async function save() {
  "use server";
  try {
    await db.x.create({});
    redirect("/ok");
  } catch {
    return { error: "failed" };
  }
}

// BUG 8: Secret exposed
const key = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY;

// BUG 9: Waterfall + no streaming
const user = await getUser();
const posts = await getPosts();
const recs = await getRecs();

// BUG 10: Stale data after mutation
("use server");
export async function rename(id: string, name: string) {
  await db.p.update({ where: { id }, data: { name } }); /* nothing else */
}

// BUG 11: Leaking sensitive fields
export default async function Profile({ id }: { id: string }) {
  const u = await db.user.findUnique({ where: { id } });
  return <ClientProfile user={u} />;
}

// BUG 12: Module-level user state shared across requests
let currentUser: User | null = null;
export async function setUser(u: User) {
  currentUser = u;
}
```

**Answers (cover until you try):**

1. Render time-dependent values in a client effect or pass a stable value; use `suppressHydrationWarning` only for single text nodes.
2. Client Components can't be `async`; fetch on the server and pass props, or use `use()`/TanStack Query.
3. In 15+/16 `params` is a Promise: `const { slug } = await params`.
4. Wrap the dynamic component in `<Suspense>` (or cache with args read outside).
5. Read `cookies()` outside the cached function and pass `uid` as an argument (it becomes part of the key); or don't cache.
6. Add `requireRole('admin')`, validate `id`, and authorize ownership inside the action.
7. Call `redirect` outside `try/catch` (or rethrow Next's redirect error).
8. Never prefix secrets with `NEXT_PUBLIC_`; keep server-only; rotate the leaked key.
9. `Promise.all` for independent calls; wrap slow parts in `Suspense`.
10. Call `updateTag`/`revalidateTag`/`revalidatePath` (or `refresh()` for dynamic) after mutation.
11. Return a DTO with only safe fields; never pass raw rows to Client Components.
12. Module state is shared across all requests/users; read from cookies/DB per request instead.

**Drills:** (1) Cause and read each of the errors above; (2) find your slowest route using `next build` and DevTools; (3) trace one server error from browser `digest` → server log → Sentry; (4) diagnose "works in dev, broken in prod" for a caching bug.

---

# 41. Interview Preparation

## Beginner (30)

1. What is Next.js and what problems does it solve over plain React?
2. App Router vs Pages Router?
3. What is file-system routing? How do dynamic routes work?
4. What are layouts, templates, and `page.tsx`?
5. Server Components vs Client Components?
6. When do you need `'use client'`?
7. What is hydration?
8. SSR vs SSG vs ISR vs CSR?
9. What is `next/link` and why not `<a>`?
10. What does `next/image` do?
11. How do you fetch data in a Server Component?
12. What are `loading.tsx` and `error.tsx`?
13. What is `notFound()`?
14. How do you set page metadata/SEO?
15. What are environment variables in Next.js? What's `NEXT_PUBLIC_`?
16. What is a Route Handler?
17. What is a Server Action/Function?
18. What is middleware/proxy used for?
19. What is `generateStaticParams`?
20. How do you add CSS (modules, Tailwind)?
21. What is `next/font`?
22. What does `next build` output tell you?
23. What are route groups?
24. How do you navigate programmatically?
25. What are `params` and `searchParams`? (They're Promises in 15+/16.)
26. How do you protect a page from unauthenticated users?
27. What is `Suspense` for?
28. How do you deploy a Next.js app?
29. What's Turbopack?
30. What's the `public/` folder?

## Intermediate (40)

1. Explain the RSC payload and how a request is rendered.
2. What can/can't cross the Server→Client boundary?
3. How do you keep server-only code out of the client bundle?
4. Explain streaming and Suspense boundaries.
5. What are request waterfalls and how to avoid them?
6. Explain `React.cache` vs `"use cache"`.
7. What changed in caching from Next.js 14 → 15 → 16?
8. What are Cache Components / PPR? Static shell + dynamic holes?
9. `cacheLife` and `cacheTag`: purpose?
10. `revalidateTag` vs `updateTag` vs `refresh` vs `revalidatePath`?
11. Why can't you read `cookies()` inside `"use cache"`?
12. How do dynamic APIs affect rendering mode?
13. How do Server Functions work internally? Why are they public endpoints?
14. How do you secure Server Functions?
15. `useActionState`, `useFormStatus`, `useOptimistic`—what does each do?
16. Route Handler vs Server Function vs Server Component for data?
17. How does `redirect()` work and why not inside try/catch?
18. Parallel and intercepting routes: use cases?
19. Layout vs template differences?
20. How do you implement auth in the App Router? Where do you check authorization?
21. Why isn't proxy/middleware enough for auth?
22. What changed from `middleware.ts` to `proxy.ts`?
23. Cookies: `HttpOnly`, `Secure`, `SameSite`—why?
24. How do you validate input (zod) across boundaries?
25. XSS/CSRF/open-redirect considerations in Next.js?
26. How do you manage global/client state in App Router apps?
27. URL as state—benefits?
28. How do you handle forms with progressive enhancement?
29. How do you optimize images/fonts/scripts?
30. Core Web Vitals—how do you improve LCP/INP/CLS?
31. How do you analyze and reduce bundle size?
32. How do you test Server Components? What tools for what?
33. How do you handle environment config across environments?
34. How do you handle database connections in serverless?
35. How do you implement i18n?
36. How do you do SEO for dynamic pages (metadata, sitemap, canonical)?
37. What's `output: 'standalone'`?
38. How do you handle file uploads securely?
39. How do you implement background jobs/cron with Next.js?
40. How do you implement real-time features?

## Advanced (50)

1. Walk through what happens from request to streamed response with Cache Components.
2. How does Next.js decide static vs dynamic per component under the new model?
3. How are `"use cache"` keys computed? What about closures and arguments?
4. How do you design cache keys/tags for a multi-tenant app without leaks?
5. How would you prevent cross-user data leaks via caching?
6. Explain stale-while-revalidate semantics in `cacheLife` profiles (stale/revalidate/expire).
7. How do Client Router Cache and prefetching work? Pitfalls?
8. How does selective hydration work?
9. How do you debug hydration mismatches systematically?
10. How does the React Compiler work and what are its constraints?
11. What are the performance costs of Server Components? When are they worse?
12. How do you design a Data Access Layer and DTO strategy?
13. How do you secure RSC payloads against over-fetching/leaking?
14. What are the security implications of closures in inline Server Functions?
15. How do Server Function IDs, encryption of closed-over values, and Origin checks work (conceptually)?
16. Explain CSRF in the context of Server Functions and Route Handlers.
17. How would you implement CSP with nonces and what do you trade off?
18. How do you design rate limiting in serverless/multi-instance setups?
19. Design a multi-tenant SaaS on Next.js (tenancy model, authz, cache, data).
20. How do you structure a large Next.js codebase (features, boundaries, monorepo)?
21. When would you not use Next.js (or not use its full-stack features)?
22. Next.js as BFF over microservices: pros/cons?
23. How do you handle long-running tasks on serverless (limits, queues, workflows)?
24. Edge vs Node runtime trade-offs; why did `proxy` choose Node?
25. How do you deploy Next.js on AWS without Vercel? Where do features need adapters?
26. How do multi-instance deployments break caching and what do you do?
27. How do you handle deployment skew with Server Functions?
28. Streaming through reverse proxies/CDNs—what breaks?
29. Describe ISR vs Cache Components and a migration path.
30. How do you implement draft mode and CMS webhooks safely?
31. How do you implement optimistic updates with rollback and conflict resolution?
32. How do you do end-to-end idempotency for form submissions?
33. How do you design file upload flows (presigned, scanning, quotas)?
34. How do you design webhook ingestion reliably?
35. How do you test cache invalidation behavior?
36. How do you design E2E strategy and keep it fast and stable?
37. How would you profile a slow Next.js route (TTFB vs render vs client)?
38. How do you find and fix memory leaks in a long-running Next.js server?
39. How do you tune DB connections/pooling for serverless Next.js?
40. How do you do zero-downtime migrations with Next.js deployments?
41. How do you implement observability (logs/metrics/traces/Web Vitals) across server and client?
42. How would you build real-time collaboration with Next.js?
43. How do you handle SEO/performance for a 1M-page site (ISR/PPR, sitemaps, build times)?
44. How do you implement feature flags/experimentation without hurting caching?
45. How do you secure and monitor third-party scripts?
46. How do you migrate a large Pages Router app incrementally?
47. How do you manage upgrade risk across Next.js majors (codemods, canaries, test strategy)?
48. Explain Turbopack vs webpack trade-offs and when you'd opt out.
49. How would you design access control so it can't be bypassed by any route (page, action, handler, RSC)?
50. You inherit a slow, insecure Next.js app with no tests. Describe your 30/60/90-day plan.

## Model answers (important ones)

**Server vs Client Components:** Server Components render only on the server, can be async and access secrets/DB, and ship no component JS to the browser. Client Components (`'use client'`) are rendered for initial HTML and hydrated in the browser for state/effects/events. Default to server; push `'use client'` to small leaves.

**Why `Suspense` matters now:** Under Cache Components, anything request-time (cookies, headers, uncached fetch/DB, `searchParams`) is dynamic. Next.js prerenders a static shell and streams dynamic parts later; boundaries tell it what the shell contains and what to show while dynamic parts load. Uncached data outside a boundary is an error.

**`updateTag` vs `revalidateTag`:** `updateTag` (Server Functions only) expires the tag immediately so the same user sees their write on the next render (read-your-writes). `revalidateTag(tag,'max')` marks it stale and refreshes in the background (stale-while-revalidate), good for content where brief staleness is fine. `refresh()` only refreshes uncached/dynamic data.

**Securing Server Functions:** Treat as public POST endpoints: authenticate, authorize against the specific resource, validate with a schema, rate-limit, return DTOs, and don't trust hidden fields or client-provided IDs/prices/roles.

**Why proxy isn't enough:** It's a coarse network-layer gate (and can be misconfigured via matchers); it doesn't know resource ownership, and not every data path passes through it. Put real checks in the DAL where data is fetched/mutated, so every code path is covered.

**Why not cache `cookies()` inside `"use cache"`:** Cached output is shared across requests; request-specific data would either break caching or leak between users. Read request data outside, pass the needed value as an argument so it becomes part of the cache key (or keep that part dynamic).

**Hydration mismatch:** Server HTML differs from the first client render (time, randomness, `window`, locale/timezone differences, invalid HTML nesting, browser extensions). Fix by making the initial render deterministic and moving client-only values into effects.

**SSR vs SSG vs ISR vs PPR:** SSR renders per request; SSG at build; ISR regenerates static pages in the background after a window; PPR/Cache Components serve a static shell instantly and stream per-request holes on the same route.

**Multi-instance caching:** Default caches are per-instance; without a shared cache handler, instances can serve different data after invalidation. Use a shared (Redis/S3) cache handler and test invalidation across replicas.

**Why Route Handler vs Server Function:** Server Functions are for mutations triggered by your own UI (tight integration with forms/cache invalidation). Route Handlers expose standard HTTP endpoints for third parties, webhooks, streaming, mobile clients, and tooling.

**Waterfall:** Sequential `await`s where later requests don't depend on earlier ones. Fix with parallel `Promise.all`, preloading, or streaming independent sections via Suspense.

**Preventing data leaks to the client:** Use DTOs with only needed fields, `select` in queries, `server-only`, avoid passing raw DB rows, optionally the Taint API, and inspect the RSC payload in the Network tab.

---

# 42. Next.js Engineer Checklist

```text
── Foundation ─────────────────────────────────────
[ ] JavaScript / TypeScript fundamentals
[ ] React fundamentals (state, effects, rendering model, hooks)
[ ] Web rendering (CSR/SSR/SSG/ISR/streaming/hydration)
[ ] HTTP, cookies, headers, caching basics

── Next.js Core ───────────────────────────────────
[ ] App Router: pages, layouts, dynamic routes, groups
[ ] Server vs Client Components (boundaries, serialization, server-only)
[ ] Data fetching (parallel, streaming, Suspense, use())
[ ] Caching model (Cache Components, "use cache", tags, updateTag/revalidateTag)
[ ] Server Functions + forms (useActionState, useOptimistic, progressive enhancement)
[ ] Route Handlers (REST, webhooks, streaming)
[ ] proxy.ts (redirects, headers, coarse gating)
[ ] Metadata, SEO, images, fonts

── Build Real Apps ────────────────────────────────
[ ] Validation with zod at all boundaries
[ ] Database (Prisma/Drizzle), migrations, pooling, N+1 avoidance
[ ] Authentication (sessions/cookies, hashing, reset/verify flows)
[ ] Authorization (DAL, ownership, RBAC, tenant isolation)
[ ] Error/loading/not-found UX
[ ] State (URL, server, local, TanStack Query)
[ ] Styling system + accessibility
[ ] i18n basics

── Secure & Test ──────────────────────────────────
[ ] Security (unprotected actions, IDOR, XSS, CSRF, SSRF, headers, CSP, rate limits, secrets)
[ ] Unit + component + integration tests
[ ] Playwright E2E incl. auth and caching behavior
[ ] Dependency & framework patching process

── Ship & Operate ─────────────────────────────────
[ ] Performance (Core Web Vitals, bundle analysis, streaming)
[ ] Docker & self-hosting caveats (shared cache, streaming, proxies)
[ ] Deploy to Vercel and to a container platform
[ ] CI/CD with preview environments and E2E gates
[ ] Observability (Sentry, OTel, Web Vitals, health checks, alerts)
[ ] Background jobs, email, webhooks, uploads

── Architect ──────────────────────────────────────
[ ] Feature-module architecture with DAL/services/repos
[ ] Multi-tenant SaaS design
[ ] Migration/upgrade strategy (Pages→App, 14→15→16)
[ ] Capstone deployed, monitored, documented
```

---

# 43. 12-Week Learning Roadmap

**Pace:** 2–3 h/day, 6 days/week, day 7 review/rest. ~70% coding. Interview prep 20 min/day from Week 3.

| Wk  | Theme                                                     | Mini project                     |
| --- | --------------------------------------------------------- | -------------------------------- |
| 1   | React/TS refresh + rendering fundamentals                 | P1 skeleton (static blog)        |
| 2   | App Router: routing, layouts, special files, metadata     | P1 complete + deploy             |
| 3   | Server/Client components, data fetching, Suspense         | P2 Explorer                      |
| 4   | Caching model: Cache Components, tags, invalidation       | Cached catalog + dynamic holes   |
| 5   | Server Functions, forms, optimistic UI, validation        | P3 Todo app                      |
| 6   | Database + ORM + route handlers + proxy                   | Extend P3 to multi-user          |
| 7   | Authentication + authorization (DAL)                      | P4 Auth starter                  |
| 8   | Security hardening + testing (Vitest/RTL/Playwright)      | Harden + test P4/P5              |
| 9   | Performance, a11y, i18n, SEO                              | Lighthouse ≥ 95 on P1/P6 pages   |
| 10  | Uploads, email, jobs, webhooks, real-time                 | P6 storefront features           |
| 11  | Docker, CI/CD, deploy (Vercel + container), observability | Full pipeline + dashboards       |
| 12  | Architecture, multi-tenancy, capstone, interviews         | Capstone slice + mock interviews |

**Weekly detail**

- **W1:** React refresh (state/effects/keys), TS generics, rendering strategies. _Exercises:_ 1–8, 10. _Interview:_ beginner 1–10.
- **W2:** routing, layouts, groups, dynamic params, `generateStaticParams`, metadata/OG/sitemap, `next/image`/`font`. _Exercises:_ 9–22. _Interview:_ beginner 11–30.
- **W3:** RSC boundaries, `server-only`, fetch patterns, waterfalls, Suspense/streaming, `use()`. _Exercises:_ 23–34. _Interview:_ intermediate 1–5.
- **W4:** `cacheComponents`, `"use cache"`, `cacheLife/Tag`, `React.cache`, `updateTag/revalidateTag/refresh`, debugging cache. _Exercises:_ 35–44. _Interview:_ intermediate 6–12.
- **W5:** Server Functions, `useActionState/useFormStatus/useOptimistic`, zod, progressive enhancement. _Exercises:_ 45–56, 95. _Interview:_ intermediate 13–17, 24, 28.
- **W6:** Prisma/Drizzle, migrations, pooling, route handlers, webhooks, proxy. _Exercises:_ 57–64, 83–88. _Interview:_ intermediate 16, 22, 34.
- **W7:** sessions/cookies, argon2, reset/verify, DAL, RBAC/IDOR/tenant isolation. _Exercises:_ 65–74. _Interview:_ intermediate 20–23; advanced 12, 49.
- **W8:** security threat table, headers/CSP, rate limits, testing pyramid, Playwright. _Exercises:_ 75–82, 96–100. _Interview:_ intermediate 25, 32; advanced 13–17, 35–36.
- **W9:** Core Web Vitals, bundle analysis, a11y, i18n, SEO. _Exercises:_ 89–94, 101–103. _Interview:_ intermediate 29–31, 35–36.
- **W10:** uploads (presigned), email/queues, cron/`after()`, SSE/pub-sub. _Exercises:_ 60–61 (review), 104 (start), project P6 features. _Interview:_ intermediate 38–40; advanced 23, 33–34.
- **W11:** Docker/standalone, CI, previews, AWS/Vercel, Sentry/OTel, load testing. _Exercises:_ 104–110. _Interview:_ advanced 24–28, 37–41.
- **W12:** feature architecture, multi-tenancy, React Compiler, migration strategy, capstone slice, mock interviews. _Exercises:_ 111–112; capstone M1–M3. _Interview:_ advanced 19–22, 43–50.

> After Week 12: finish the capstone to production quality, then build P8–P12.

---

# 44. Daily Practice Template

````markdown
# Day X — YYYY-MM-DD

## Topics

-

## What I Learned

-

## Code

<!-- commit link, key snippet; note: server / client / build-time? -->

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

# 45. Notes Template

```markdown
# Concept Name

## Definition

## Why It Matters

## Where Does It Run? (server / client / build / request time)

## How It Works

## Example
```tsx
// minimal runnable example
````

## Real-World Use Case

## Common Mistakes

## Best Practices

## Security / Caching Implications

## Interview Questions

## Practice Task

````

---

# 46. Final Capstone Project

## **"LaunchPad": Multi-Tenant SaaS (Project & Billing Platform) on Next.js 16**

*Teams sign up, get a workspace (`acme.launchpad.app`), manage projects/tasks, upload files, invite members, and pay for a plan. Marketing site + app in one codebase.*

### 46.1 Scope

| Area | Requirement |
|---|---|
| Core | Next.js 16 App Router, TypeScript strict, Tailwind + accessible UI kit, Postgres + Prisma/Drizzle |
| Rendering | Marketing pages static (SSG/PPR); app pages = cached shared data + dynamic personalized holes with Suspense |
| Caching | Cache Components; tags per tenant/entity; `updateTag` for own writes; `revalidateTag` for fan-out; tenant-aware keys |
| Auth | Sessions (DB-backed) or provider; email verify; reset; lockout/rate limits; optional TOTP; OAuth |
| AuthZ | DAL + policies; roles `owner/admin/member/viewer`; tenant isolation (scoped queries + RLS) |
| Features | workspaces, invites, projects, tasks, comments, attachments, activity feed, notifications, search, CSV export |
| Billing | Provider adapter (e.g., Stripe test mode), plans/quotas, signed webhooks, idempotency, customer portal link |
| Async | Queue/workflow service: emails, webhook processing, exports, digests; `after()` for light post-response work |
| Uploads | Presigned direct-to-S3, type/size limits, post-upload verification |
| Real-time | Notification badge via SSE/managed pub/sub + `router.refresh()` |
| Quality | zod at all boundaries, error/loading/not-found UX, a11y (axe in CI), i18n (en + one more), SEO |
| Testing | Vitest (policies/services), RTL (client components), integration (DB), Playwright (critical flows + isolation + caching) |
| Ops | Docker standalone image, GitHub Actions, preview envs, deploy (Vercel *and/or* ECS), Sentry, OTel, Web Vitals, health checks, alerts, runbook |

### 46.2 Architecture

```mermaid
flowchart TB
  U[Browser] --> CDN[CDN / WAF] --> APP[Next.js app: proxy.ts → Server Components → Server Functions / Route Handlers]
  APP --> DAL[DAL + policies] --> DB[(Postgres + RLS)]
  APP --> RED[(Redis: shared cache handler, rate limits, pub/sub)]
  APP --> Q[(Queue/workflow)] --> W[Workers: email, billing events, exports]
  APP --> S3[(S3: attachments)]
  PSP[Billing provider] -- signed webhooks --> APP
  APP & W --> OBS[Sentry / OTel / Logs / Web Vitals]
````

### 46.3 Schema (core)

```sql
tenants(id, slug unique, name, plan, status, created_at)
users(id, email citext unique, password_hash, name, email_verified_at, created_at)
memberships(tenant_id, user_id, role, primary key (tenant_id, user_id))
sessions(id, user_id, tenant_id, ip, user_agent, expires_at, revoked_at)
projects(id, tenant_id, name, archived_at, created_by, created_at)
tasks(id, tenant_id, project_id, title, status, priority, assignee_id, due_at, position, created_at)
comments(id, tenant_id, task_id, author_id, body, created_at)
attachments(id, tenant_id, task_id, s3_key, content_type, size, uploaded_by, verified_at)
invites(id, tenant_id, email, role, token_hash, expires_at, accepted_at)
subscriptions(tenant_id, provider_customer_id, provider_sub_id, plan, status, current_period_end)
webhook_events(provider_event_id primary key, type, payload jsonb, received_at, processed_at)
activity(id, tenant_id, actor_id, action, entity, entity_id, meta jsonb, at)
-- every tenant table: tenant_id NOT NULL + RLS policy tenant_id = current_setting('app.tenant_id')
```

### 46.4 Route & API outline

| Area               | Routes                                                                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Marketing (static) | `/`, `/pricing`, `/blog/[slug]`, `/docs/[[...slug]]`, `sitemap.xml`, `robots.txt`                                                             |
| Auth               | `/login`, `/register`, `/verify`, `/forgot`, `/reset`, `/accept-invite/[token]`                                                               |
| App (tenant host)  | `/dashboard`, `/projects`, `/projects/[id]`, `/projects/[id]/tasks/[taskId]` (intercepted modal), `/settings/{profile,team,billing,security}` |
| Server Functions   | `createProject`, `updateTask`, `reorderTasks`, `addComment`, `inviteMember`, `changeRole`, `getUploadUrl`, `createCheckoutSession`            |
| Route Handlers     | `POST /api/webhooks/billing`, `GET /api/events` (SSE), `GET /api/export/tasks.csv`, `GET /api/health/{live,ready}`, `GET /api/cron/digest`    |

### 46.5 Folder structure

```text
launchpad/
├── src/
│   ├── app/ (marketing)/ (auth)/ (app)/ api/ …
│   ├── features/{auth,tenants,projects,tasks,billing,uploads,notifications}/ {components,actions,queries,service,repo,schemas,policies}
│   ├── components/ui/
│   ├── lib/{db,session,env,logger,errors,rate-limit,cache-handler}
│   └── server/{dal,jobs,integrations}
├── proxy.ts  instrumentation.ts  next.config.ts
├── prisma/ (or drizzle/)  tests/{unit,integration,e2e}
├── Dockerfile  docker-compose.yml  .github/workflows/ci.yml
└── docs/{architecture.md,adrs/,runbook.md,threat-model.md}
```

### 46.6 Milestones

| #   | Milestone                                                                           | Done when                               |
| --- | ----------------------------------------------------------------------------------- | --------------------------------------- |
| M1  | Skeleton: TS strict, ESLint/Prettier, env validation, Docker Compose, CI            | CI green; `docker compose up` works     |
| M2  | Marketing site (static/PPR), SEO, i18n, perf budget                                 | Lighthouse ≥ 95                         |
| M3  | Auth: register/login/verify/reset/sessions                                          | tests incl. forged cookie + reset reuse |
| M4  | Tenancy: subdomain resolution in `proxy.ts`, memberships, DAL scoping, RLS          | isolation test suite passes             |
| M5  | Projects/tasks with Cache Components: cached lists, dynamic holes, `updateTag`      | cache-leak E2E test passes              |
| M6  | Forms/optimistic UI, drag reorder, intercepted task modal                           | no-JS fallback for core forms           |
| M7  | Uploads (presigned) + attachments verification                                      | disguised-file test rejected            |
| M8  | Billing: adapter, checkout, signed idempotent webhooks, quotas                      | duplicate/out-of-order webhook tests    |
| M9  | Async: queue for emails/exports/digests; SSE notifications                          | retries/DLQ demonstrated                |
| M10 | Security hardening: headers/CSP, rate limits, audit log, threat model               | checklist 100%                          |
| M11 | Observability: Sentry, OTel, Web Vitals, alerts, runbook                            | alert drill passes                      |
| M12 | Deploy: container to ECS/Fly + Vercel preview; shared cache handler; rollback drill | zero-downtime deploy proven             |

### 46.7 Security checklist

```text
[ ] Every Server Function: authenticate + authorize (resource-level) + validate + rate-limit
[ ] DAL is the only data path for protected data; ownership/tenant scoping in every query; RLS enabled
[ ] DTOs only; no raw rows to client; no secrets in NEXT_PUBLIC_*; server-only imports enforced
[ ] Sessions: HttpOnly/Secure/SameSite, __Host- prefix, rotation, revocation, short TTL
[ ] Passwords: argon2id; generic errors; lockout/progressive delay; reset tokens hashed/single-use
[ ] Open redirect guarded; CSRF protections verified (Origin/allowedOrigins); CORS strict
[ ] CSP (nonce or hashes), security headers, HSTS, frame-ancestors
[ ] Uploads: presigned with constraints; magic-byte verification; separate domain; authorized downloads
[ ] Webhooks: raw-body HMAC, timing-safe compare, dedupe, fast 2xx, queue
[ ] SSRF-safe fetcher for any URL input; remotePatterns minimal
[ ] Cache safety: no per-user data in shared "use cache" scopes; tenant in keys/tags
[ ] Dependencies: Next/React patched promptly; audit + Renovate; lockfile; gitleaks in CI
[ ] Logging: redaction, audit trail for admin/billing actions
[ ] Infra: private DB/Redis, least-privilege IAM, secrets manager, backups tested
```

### 46.8 Testing strategy

- **Unit:** zod schemas, policies (table-driven), services with fake repos, billing state machine.
- **Component (RTL):** forms (errors/pending), optimistic components, accessibility roles.
- **Integration (real Postgres):** repos, RLS, transactions, Server Function logic, route handlers.
- **E2E (Playwright vs `next build && next start`):** signup→verify→create workspace→project→task→invite→upgrade (mock PSP); unauthorized redirects; cross-tenant access attempts (must fail); cache correctness (user A vs B); no-JS form fallback; axe checks.
- **Load/soak:** k6 on cached vs dynamic routes; watch memory, p95 TTFB, DB pool.
- **Gates:** lint, typecheck, tests, audit(high), build, E2E, Lighthouse CI budgets.

### 46.9 Deployment architecture & scaling strategy

- **Deploy:** GitHub Actions → build image → push registry → rolling deploy (ECS Fargate/Fly/Render) behind ALB/CDN; or Vercel with preview DB branches. Migrations as a controlled pre-deploy step (expand/contract).
- **Scaling path:** (1) cache shared reads with `"use cache"` + CDN for static; (2) stream dynamic holes; (3) horizontal scale web tier with a **shared cache handler** (Redis); (4) offload slow work to queues/workers; (5) DB pooling + indexes + read replicas for reporting; (6) per-tenant quotas/rate limits to contain noisy neighbors; (7) dedicated DB for enterprise tenants (hybrid tenancy); (8) extract only proven-hot capabilities into services.
- **SLO examples:** marketing LCP < 2.0 s (p75), app TTFB p95 < 400 ms, availability 99.9%, error rate < 0.5%.

### 46.10 Stretch goals

Search (Postgres FTS → OpenSearch) · outbound webhooks for tenants · audit-log export · SSO (SAML/OIDC) · real-time collaboration (Yjs) · feature flags/experiments evaluated server-side · edge-cached public status page · chaos drills (kill Redis/DB/queue and verify graceful degradation).

---

# 47. Final Notes

## How to know you're job-ready

- You can answer **"where does this run, and what gets sent to the browser?"** for any line of code.
- You can **build and ship** a secure, tested, accessible, cached, deployed Next.js app from scratch.
- You can **explain and debug** caching, hydration, waterfalls, and bundle size using real tools.
- You treat **Server Functions as public endpoints** and enforce authz at the data layer.
- You've deployed to **two kinds of platforms** and know what breaks when self-hosting.
- You have a **monitored capstone** with docs and a runbook.

## Guiding principles

1. **Server first, client where necessary.**
2. **Explicit over implicit** (caching, boundaries, validation).
3. **Authorize at the data, not at the door.**
4. **Measure before optimizing** (Core Web Vitals, bundle, TTFB).
5. **Production mode for truth** (`build && start` for caching/perf/E2E).
6. **Stay patched**: Next.js and React security updates are not optional.
7. **Read the release notes**: this framework changes quickly; verify any API here against current docs.

## References (verify versions)

- nextjs.org/docs (App Router, Caching, Authentication guide, Data Security) · Next.js blog/release notes (16.x)
- react.dev (Server Components, Actions, `use`, `useOptimistic`, React Compiler)
- web.dev (Core Web Vitals) · MDN · OWASP Cheat Sheets
- Docs for Prisma/Drizzle, Zod, TanStack Query, Playwright, Vitest, OpenTelemetry

> **Freshness note:** APIs flagged as experimental (taint, `authInterrupts`, some cache-handler/adapter options, typed-route generation details) and library choices (auth libraries, ORMs, queues) change often. Treat this guide as a roadmap and verify specifics against current documentation before adopting.

---

_Build small, ship early, measure everything._ 🚀
