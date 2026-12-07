import assert from "node:assert/strict";
import { chromium } from "playwright-core";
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
    await page.goto(process.env.TEST_URL || "http://127.0.0.1:3031", {
      waitUntil: "domcontentloaded",
    });
    assert.match(await page.locator("h1").innerText(), /adventure/i);
    await page.locator(".hero img").evaluate((img) => img.decode());
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page
      .getByRole("button", { name: "Contact us ↗", exact: true })
      .click();
    const panel = page.getByRole("dialog");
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
    await panel.getByRole("link", { name: /Request a callback/ }).waitFor();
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
    console.log(
      width +
        "px: homepage, overflow, contact, comparison, keyboard selection, review gate, storage failure, video element, minimize, chat retry, Escape passed.",
    );
    await page.close();
  }
} finally {
  await browser.close();
}
