import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  callbackRequest,
  formatDialPhone,
} from "../lib/validation/callback";
import { rateLimit, resetRateLimit } from "../lib/rate-limit";

const valid = {
  country: "IN",
  dial: "+91",
  phone: "98765 43210",
  interest: "Not sure yet",
  question: "Is there a weight limit?",
  consent: true as const,
};

test("a complete callback request passes", () => {
  assert.ok(callbackRequest.safeParse(valid).success);
});

test("optional interest and question keep their defaults", () => {
  const parsed = callbackRequest.parse({
    country: "TH",
    dial: "+66",
    phone: "0812345678",
    consent: true,
  });
  assert.equal(parsed.interest, "Not sure yet");
  assert.equal(parsed.question, "");
});

for (const change of [
  { phone: "abc" },
  { phone: "12" },
  { phone: "1".repeat(25) },
  { country: "Thailand" },
  { dial: "66" },
  { question: "x".repeat(1001) },
  { consent: false },
  { extra: "not allowed" },
]) {
  test("reject " + JSON.stringify(Object.keys(change)), () => {
    assert.equal(
      callbackRequest.safeParse({ ...valid, ...change }).success,
      false,
    );
  });
}

test("phone is stored with its dialling code and no spaces", () => {
  assert.equal(
    formatDialPhone({ dial: "+91", phone: "98765 43210" }),
    "+91 9876543210",
  );
});

test("the in-process limiter blocks after its window limit", () => {
  resetRateLimit();
  assert.equal(rateLimit("test-key", 2, 60_000).allowed, true);
  assert.equal(rateLimit("test-key", 2, 60_000).allowed, true);
  const blocked = rateLimit("test-key", 2, 60_000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfter >= 1);
});

test("account and callback migrations keep ownership and demo delivery explicit", () => {
  const sql = readFileSync(
    "supabase/migrations/002_accounts_callbacks.sql",
    "utf8",
  );
  assert.match(sql, /auth\.uid\(\) = user_id/);
  assert.match(sql, /enable row level security/);
  assert.match(sql, /delivery_status text not null default 'demo_only'/);
  assert.match(sql, /grant insert, select on public\.callback_requests to service_role/);
});
