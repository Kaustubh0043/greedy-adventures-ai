import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { readFileSync } from "node:fs";
import { save } from "../lib/db/save";
test("Supabase adapter retries and conflicts against an isolated REST fixture", async () => {
  const migration = readFileSync(
    "supabase/migrations/001_requests.sql",
    "utf8",
  );
  assert.match(migration, /idempotency_key uuid not null unique/);
  const rows = new Map<string, Record<string, unknown>>();
  const server = createServer(async (req, res) => {
    const url = new URL(req.url!, "http://localhost");
    if (req.method === "POST") {
      assert.equal(url.searchParams.get("on_conflict"), "idempotency_key");
      assert.match(
        req.headers.prefer as string,
        /resolution=ignore-duplicates/,
      );
      let body = "";
      for await (const part of req) body += part;
      const row = JSON.parse(body);
      if (!rows.has(row.idempotency_key))
        rows.set(row.idempotency_key, { ...row, id: crypto.randomUUID() });
      res.writeHead(201).end();
      return;
    }
    const key = url.searchParams.get("idempotency_key")!.slice(3);
    res.end(JSON.stringify([rows.get(key)]));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const oldUrl = process.env.SUPABASE_URL,
    oldKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.SUPABASE_URL =
    "http://127.0.0.1:" + (server.address() as AddressInfo).port;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "fixture";
  try {
    const input = {
      key: crypto.randomUUID(),
      date: "2099-01-01",
      email: "guest@example.invalid",
      name: "Demo Guest",
      confirmed: true as const,
      packageId: "pokhara-deluxe",
    };
    const [a, b] = await Promise.all([save(input), save(input)]);
    assert.ok(a);
    assert.equal(a, b);
    assert.equal(rows.size, 1);
    assert.equal(rows.get(input.key)?.price, 750);
    assert.equal(await save({ ...input, name: "Changed" }), null);
  } finally {
    if (oldUrl === undefined) delete process.env.SUPABASE_URL;
    else process.env.SUPABASE_URL = oldUrl;
    if (oldKey === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = oldKey;
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test("new-format secret keys never travel as a Bearer token", async () => {
  let stored: Record<string, unknown> | undefined;
  let seenApikey: string | undefined;
  let seenAuthorization: string | undefined;
  const server = createServer(async (req, res) => {
    if (req.method === "POST") {
      seenApikey = req.headers.apikey as string | undefined;
      seenAuthorization = req.headers.authorization;
      let body = "";
      for await (const part of req) body += part;
      stored = { ...JSON.parse(body), id: crypto.randomUUID() };
      res.writeHead(201).end();
      return;
    }
    res.end(JSON.stringify([stored]));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const oldUrl = process.env.SUPABASE_URL,
    oldKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.SUPABASE_URL =
    "http://127.0.0.1:" + (server.address() as AddressInfo).port;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "sb_secret_fixture";
  try {
    const reference = await save({
      key: crypto.randomUUID(),
      date: "2099-01-01",
      email: "guest@example.invalid",
      name: "Demo Guest",
      confirmed: true as const,
      packageId: "pokhara-deluxe",
    });
    assert.ok(reference);
    assert.equal(seenApikey, "sb_secret_fixture");
    assert.equal(seenAuthorization, undefined);
  } finally {
    if (oldUrl === undefined) delete process.env.SUPABASE_URL;
    else process.env.SUPABASE_URL = oldUrl;
    if (oldKey === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = oldKey;
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
