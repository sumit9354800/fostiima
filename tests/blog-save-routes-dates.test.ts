// Blog save routes and the publication-date policy, tested through the real
// route handlers (POST /api/admin/blog, PATCH /api/admin/blog/[id]).
// Run: npm test (needs --experimental-test-module-mocks, set in package.json).
//
// Isolated: Better Auth and next/headers are module mocks, and Prisma is an
// in-memory stand-in (src/lib/prisma.ts uses globalThis.prisma outside
// production). The stand-in sets updatedAt on every write, as Prisma's
// @updatedAt does. No database, session store or network is touched.

import { before, beforeEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";

delete process.env.DATABASE_URL;

mock.module(pathToFileURL(path.resolve("src/lib/auth.ts")).href, {
  namedExports: {
    auth: { api: { getSession: async () => ({ user: { role: "admin", banned: false } }) } },
  },
});
mock.module("next/headers", {
  namedExports: { headers: async () => new Headers() },
});

type Row = {
  id: string;
  slug: string;
  status: "draft" | "published";
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  [key: string]: unknown;
};

const rows = new Map<string, Row>();
let nextId = 1;
let clock = new Date("2026-11-01T04:30:00.000Z");

const tick = (minutes = 10) => {
  clock = new Date(clock.getTime() + minutes * 60_000);
  mock.timers.setTime(clock.getTime());
  return clock;
};

const pick = (row: Row) => ({ ...row });

const prismaStub = {
  blogPost: {
    async findUnique({ where }: { where: { id?: string; slug?: string } }) {
      const row = where.id ? rows.get(where.id) : [...rows.values()].find((r) => r.slug === where.slug);
      return row ? pick(row) : null;
    },
    async findFirst({ where }: { where: { slug: string; NOT?: { id: string } } }) {
      const row = [...rows.values()].find((r) => r.slug === where.slug && r.id !== where.NOT?.id);
      return row ? pick(row) : null;
    },
    async create({ data }: { data: Record<string, unknown> }) {
      const now = new Date();
      const row = { ...data, id: `post-${nextId++}`, createdAt: now, updatedAt: now, blocks: [], blogKeywords: [] } as unknown as Row;
      rows.set(row.id, row);
      return pick(row);
    },
    async update({ where, data }: { where: { id: string }; data: Record<string, unknown> }) {
      const row = rows.get(where.id);
      if (!row) throw new Error("not found");
      // Prisma's @updatedAt: set on every successful update.
      const next = { ...row, ...data, updatedAt: new Date() } as Row;
      rows.set(row.id, next);
      return pick(next);
    },
  },
  blogBlock: { async deleteMany() { return { count: 0 }; } },
  blogKeyword: { async deleteMany() { return { count: 0 }; } },
  async $transaction<T>(fn: (tx: unknown) => Promise<T>) {
    return fn(prismaStub);
  },
};

(globalThis as unknown as { prisma: unknown }).prisma = prismaStub;

type PostHandler = (request: Request) => Promise<Response>;
type PatchHandler = (request: Request, context: { params: Promise<{ id: string }> }) => Promise<Response>;
let POST: PostHandler;
let PATCH: PatchHandler;

before(async () => {
  mock.timers.enable({ apis: ["Date"], now: clock.getTime() });
  ({ POST } = (await import("../src/app/api/admin/blog/route")) as unknown as { POST: PostHandler });
  ({ PATCH } = (await import("../src/app/api/admin/blog/[id]/route")) as unknown as { PATCH: PatchHandler });
});

beforeEach(() => {
  rows.clear();
  nextId = 1;
});

const body = (status: "draft" | "published", extra: Record<string, unknown> = {}) => ({
  title: "Test post",
  slug: "test-post",
  excerpt: "Excerpt",
  category: "MBA",
  coverImage: "",
  status,
  blocks: [{ type: "paragraph", content: "Body" }],
  keywords: [],
  ...extra,
});

const json = (method: string, payload: unknown) =>
  new Request("http://localhost/api/admin/blog", {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

async function create(status: "draft" | "published", extra?: Record<string, unknown>) {
  const response = await POST(json("POST", body(status, extra)));
  assert.equal(response.status, 201);
  return ((await response.json()) as { blog: Row }).blog.id;
}

async function save(id: string, status: "draft" | "published", extra?: Record<string, unknown>) {
  const response = await PATCH(json("PATCH", body(status, extra)), { params: Promise.resolve({ id }) });
  assert.equal(response.status, 200);
  return rows.get(id)!;
}

describe("save routes: publication date (real handlers, in-memory database)", () => {
  test("a new draft has no publication date", async () => {
    tick();
    const id = await create("draft");

    assert.equal(rows.get(id)!.publishedAt, null);
  });

  test("saving a never-published draft again does not set a date", async () => {
    tick();
    const id = await create("draft");
    tick();
    const row = await save(id, "draft");

    assert.equal(row.publishedAt, null);
  });

  test("first publication (new post) sets publishedAt to the publish time", async () => {
    const at = tick();
    const id = await create("published");

    assert.equal(rows.get(id)!.publishedAt?.toISOString(), at.toISOString());
  });

  test("first publication of an existing draft sets publishedAt", async () => {
    tick();
    const id = await create("draft");
    const at = tick();
    const row = await save(id, "published");

    assert.equal(row.publishedAt?.toISOString(), at.toISOString());
  });

  test("editing a published post keeps publishedAt and moves updatedAt", async () => {
    const first = tick();
    const id = await create("published");
    const edit = tick(60 * 24);
    const row = await save(id, "published");

    assert.equal(row.publishedAt?.toISOString(), first.toISOString());
    assert.equal(row.updatedAt.toISOString(), edit.toISOString());
  });

  test("Published -> Draft keeps publishedAt", async () => {
    const first = tick();
    const id = await create("published");
    tick();
    const row = await save(id, "draft");

    assert.equal(row.status, "draft");
    assert.equal(row.publishedAt?.toISOString(), first.toISOString());
  });

  test("republishing keeps the original publishedAt", async () => {
    const first = tick();
    const id = await create("published");
    tick();
    await save(id, "draft");
    const republish = tick();
    const row = await save(id, "published");

    assert.equal(row.publishedAt?.toISOString(), first.toISOString());
    assert.equal(row.updatedAt.toISOString(), republish.toISOString());
  });

  test("a client-sent publishedAt is ignored by create and update", async () => {
    const at = tick();
    const id = await create("published", { publishedAt: "2020-01-01T00:00:00.000Z" });

    assert.equal(rows.get(id)!.publishedAt?.toISOString(), at.toISOString());

    tick();
    const row = await save(id, "published", { publishedAt: "2020-01-01T00:00:00.000Z" });

    assert.equal(row.publishedAt?.toISOString(), at.toISOString());
  });
});

// Every sequence of up to 6 saves (each Draft or Published) after creating the
// post either way: publishedAt is empty until the first publish, then fixed at
// that moment for ever; updatedAt is always the last save.
describe("save routes: every Draft/Published save sequence (up to 6 saves)", () => {
  test("publishedAt is set once, at the first publish, and never changes", async () => {
    let sequences = 0;

    for (let length = 0; length <= 6; length++) {
      for (let mask = 0; mask < 2 ** (length + 1); mask++) {
        rows.clear();
        const statuses = Array.from({ length: length + 1 }, (_, i) => ((mask >> i) & 1 ? "published" : "draft") as "draft" | "published");
        let firstPublish: Date | null = null;
        let lastSave: Date;

        lastSave = tick();
        if (statuses[0] === "published") firstPublish = lastSave;
        const id = await create(statuses[0]);

        for (const status of statuses.slice(1)) {
          lastSave = tick();
          if (status === "published" && !firstPublish) firstPublish = lastSave;
          await save(id, status);
        }

        const row = rows.get(id)!;
        const label = statuses.join(" -> ");

        assert.equal(row.publishedAt?.toISOString() ?? null, firstPublish?.toISOString() ?? null, label);
        assert.equal(row.updatedAt.toISOString(), lastSave.toISOString(), label);
        assert.equal(row.status, statuses.at(-1), label);
        sequences += 1;
      }
    }

    assert.equal(sequences, 254);
  });
});
