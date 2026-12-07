import test from "node:test";
import assert from "node:assert/strict";
import { booking } from "../lib/booking/request";
const draft = {
  packageId: "pokhara-deluxe",
  date: "2099-01-01",
  confirmed: true,
  name: "Demo Guest",
  email: "guest@example.invalid",
  key: crypto.randomUUID(),
};
test("valid explicit request passes", () =>
  assert.ok(booking.safeParse(draft).success));
for (const change of [
  { confirmed: false },
  { confirmed: undefined },
  { date: "2020-01-01" },
  { date: "2099-02-30" },
  { packageId: "invented" },
  { price: 1 },
  { email: "invalid" },
  { name: "  " },
  { key: "retry" },
]) {
  test("reject " + JSON.stringify(change), () =>
    assert.equal(booking.safeParse({ ...draft, ...change }).success, false),
  );
}
