import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.TEST_URL || "http://127.0.0.1:3031";
const signInHtml = await fetch(`${base}/sign-in`).then((r) => r.text());
const configured = !signInHtml.includes("Authentication is not configured");
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 860 },
      reducedMotion: "reduce",
    });
    await page.goto(base, { waitUntil: "domcontentloaded" });
    assert.match(await page.locator("h1").innerText(), /adventure/i);
    await page.locator(".hero img").evaluate((img) => img.decode());
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.equal(await page.locator(".place").count(), 6);
    assert.equal(await page.locator(".course").count(), 6);
    assert.ok((await page.locator(".reel-card").count()) >= 8);

    // Concierge: comparison, booking review gate, storage failure, chat
    // fallback, video, minimize, retry and Escape.
    await page.locator(".launcher").click();
    const panel = page.getByRole("dialog", { name: /jump concierge/i });
    await panel.getByRole("button", { name: "Compare packages" }).click();
    assert.equal(await panel.locator("tr").count(), 4);
    let writes = 0;
    page.on("request", (r) => {
      if (r.url().endsWith("/api/booking")) writes++;
    });
    await panel.getByRole("button", { name: "Plan this jump" }).first().focus();
    await page.keyboard.press("Enter");
    await panel.getByLabel("Preferred date").fill("2099-06-01");
    await panel.getByLabel("Name", { exact: true }).fill("Demo Guest");
    await panel.getByLabel("Email").fill("guest@example.invalid");
    await panel.getByRole("button", { name: "Review request" }).click();
    assert.equal(writes, 0);
    await page.route("**/api/booking", (route) =>
      route.fulfill({
        status: 503,
        json: { error: "Test storage unavailable" },
      }),
    );
    await panel
      .getByRole("button", { name: "Confirm booking request" })
      .click();
    await panel.getByRole("alert").waitFor();
    await page.unroute("**/api/chat");
    const reply = { view: "unknown", ids: [], intro: ["help"], text: "" };
    await page.route("**/api/chat", (route) =>
      route.fulfill({
        contentType: "text/event-stream",
        body:
          [
            { type: "start" },
            {
              type: "tool-input-available",
              toolCallId: "fixture",
              toolName: "guide",
              input: reply,
            },
            {
              type: "tool-output-available",
              toolCallId: "fixture",
              output: reply,
            },
            { type: "finish" },
          ]
            .map((chunk) => "data: " + JSON.stringify(chunk) + "\n\n")
            .join("") + "data: [DONE]\n\n",
      }),
    );
    await panel.getByLabel("Your question").fill("Can I jump on the moon?");
    await panel.getByLabel("Send question").click();
    await panel.getByText(/I don’t have a verified answer/).waitFor();
    await panel
      .getByRole("button", { name: /Ask a person to call you back/ })
      .waitFor();
    assert.equal(writes, 1);
    await panel.getByTitle("New conversation").click();
    await panel.getByRole("button", { name: "Watch the experience" }).click();
    assert.match(await panel.locator("video").getAttribute("src"), /\.mp4$/);
    await panel.locator("video").evaluate(async (video) => {
      video.muted = true;
      await video.play();
    });
    await page.waitForFunction(
      () => document.querySelector("dialog video")?.currentTime > 0,
    );
    await panel.locator("video").evaluate((video) => video.pause());
    await panel.getByTitle("Minimize").click();
    await page.locator(".launcher").click();
    assert.equal(await panel.locator("video").count(), 1);
    await page.route("**/api/chat", (route) =>
      route.fulfill({ status: 503, body: "offline" }),
    );
    await panel.getByLabel("Your question").fill("What happens if it rains?");
    await panel.getByLabel("Send question").click();
    await panel.getByRole("button", { name: "Retry response" }).waitFor();
    await panel.getByRole("button", { name: "Retry response" }).click();
    await panel.getByRole("alert").waitFor();
    await page.keyboard.press("Escape");
    assert.equal(await panel.count(), 0);

    // Callback modal: focus, demo disclosure, validation, failure, Escape.
    await page.locator(".fab").click();
    const contact = page.getByRole("dialog", {
      name: "Request a call back",
    });
    await contact.waitFor();
    await page.waitForFunction(
      () => document.activeElement?.getAttribute("name") === "phone",
    );
    assert.match(
      await contact.locator(".cd-demo").innerText(),
      /not sent to Greedy Adventures/i,
    );
    assert.ok(
      (await contact.getByLabel("Country calling code").locator("option").count()) >
        5,
    );
    await contact.getByRole("button", { name: "Request a call back" }).click();
    await contact
      .getByRole("alert")
      .getByText("Enter a phone number we can call.")
      .waitFor();
    await contact.getByLabel("Phone number").fill("12");
    await contact.getByRole("button", { name: "Request a call back" }).click();
    await contact
      .getByRole("alert")
      .getByText("Enter a phone number we can call.")
      .waitFor();
    await page.route("**/api/callback", (route) =>
      route.fulfill({
        status: 503,
        json: { error: "Demo storage is not configured." },
      }),
    );
    await contact.getByLabel("Phone number").fill("9876543210");
    await contact.getByRole("button", { name: "Request a call back" }).click();
    await contact
      .getByRole("alert")
      .getByText("Demo storage is not configured.")
      .waitFor();
    await page.keyboard.press("Escape");
    await contact.waitFor({ state: "hidden" });

    if (width === 390) {
      await page.locator(".nav-menu-btn").click();
      const mobileMenu = page.locator("#mobile-menu");
      assert.equal(await mobileMenu.isVisible(), true);
      assert.equal(
        await mobileMenu.getByRole("link", { name: "Destinations" }).isVisible(),
        true,
      );
      await page.locator(".nav-menu-btn").click();
      assert.equal(await mobileMenu.isVisible(), false);
    }

    console.log(
      width +
        "px: homepage, overflow, sections, concierge comparison/booking gate/storage failure/chat fallback/video/minimize/retry/Escape, callback focus/disclosure/validation/failure/Escape passed.",
    );
    await page.close();
  }

  // Storage: unconfigured must answer truthfully; configured must reject
  // invalid input before writing a row.
  const page = await browser.newPage();
  if (!configured) {
    const response = await page.request.post(`${base}/api/callback`, {
      data: {
        country: "IN",
        dial: "+91",
        phone: "00000",
        interest: "Not sure yet",
        question: "",
        consent: true,
      },
    });
    assert.equal(response.status(), 503);
    const body = await response.json();
    assert.match(body.error, /demo|database|configured/i);
    console.log("Unconfigured callback API returned 503:", body.error);
  } else {
    const response = await page.request.post(`${base}/api/callback`, {
      data: { country: "IN", phone: "1" },
    });
    assert.equal(response.status(), 400);
    console.log("Configured callback API rejected invalid input with 400.");
  }
  await page.close();

  // Public pages: legal copy, auth landing states, account/bookings states.
  const page2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const pages = [
    ["/privacy", /privacy/i],
    ["/terms", /terms/i],
    ["/cancellations", /cancellation/i],
    ["/sign-in", /sign in/i],
    ["/sign-up", /create account/i],
    ["/forgot-password", /forgot password/i],
    ["/reset-password", /new password/i],
  ];
  for (const [path, expected] of pages) {
    const response = await page2.goto(base + path, {
      waitUntil: "domcontentloaded",
    });
    assert.equal(response?.status(), 200, `${path} status`);
    assert.match(await page2.locator("h1").innerText(), expected, path);
  }

  if (!configured) {
    for (const [path, expected] of [
      ["/account", /account unavailable/i],
      ["/bookings", /bookings unavailable/i],
    ]) {
      const response = await page2.goto(base + path, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response?.status(), 200, `${path} status`);
      assert.match(await page2.locator("h1").innerText(), expected, path);
    }
    await page2.goto(base + "/sign-in", { waitUntil: "domcontentloaded" });
    assert.match(
      await page2.locator(".auth-note").innerText(),
      /Authentication is not configured in this build/i,
    );
    assert.equal(
      await page2.getByRole("button", { name: "Sign in" }).isDisabled(),
      true,
    );
    console.log("Public pages and unconfigured auth states passed.");
  } else {
    for (const path of ["/account", "/bookings"]) {
      await page2.goto(base + path, { waitUntil: "domcontentloaded" });
      assert.match(page2.url(), /\/sign-in/, `${path} redirects to sign-in`);
    }
    await page2.goto(base + "/sign-in", { waitUntil: "domcontentloaded" });
    assert.equal(await page2.locator(".auth-note").count(), 0);
    assert.equal(
      await page2.getByRole("button", { name: "Sign in" }).isDisabled(),
      false,
    );
    const google = page2.getByRole("button", { name: "Continue with Google" });
    if (await google.count()) assert.equal(await google.isVisible(), true);
    console.log("Public pages and configured auth states passed.");
  }
  await page2.goto(base + "/sign-in?notice=link-expired", {
    waitUntil: "domcontentloaded",
  });
  assert.match(
    await page2.locator(".form-notice").innerText(),
    /expired or was already used/i,
  );

  // Supabase redirects OAuth failures back with an `error` code; those must be
  // explained rather than dropped as a bare sign-in page.
  await page2.goto(base + "/auth/callback?error=access_denied", {
    waitUntil: "domcontentloaded",
  });
  if (configured) {
    assert.match(page2.url(), /notice=oauth-failed/);
    assert.match(
      await page2.locator(".form-notice").innerText(),
      /did not finish/i,
    );
  } else {
    assert.match(page2.url(), /notice=authentication-unavailable/);
  }

  await page2.goto(base + "/auth/callback", { waitUntil: "domcontentloaded" });
  assert.match(page2.url(), /\/sign-in/);
  await page2.close();
} finally {
  await browser.close();
}
