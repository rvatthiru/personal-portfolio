import { expect, test, type Page } from "@playwright/test";
import { chapters, profile, vibrantScenes } from "../data/story";

/** Collect console errors and uncaught exceptions for the whole test. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    // The portrait is a private Drive file by design; a blocked load is handled by the initials fallback.
    if (m.location().url.includes("googleusercontent") || m.text().includes("googleusercontent")) return;
    errors.push(`console: ${m.text()}`);
  });
  return errors;
}

const PHOTO = "**/lh3.googleusercontent.com/**";
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64"
);
// What a visitor without access gets from a private Drive file: a 200 HTML page.
const privatePhoto = (page: Page) =>
  page.route(PHOTO, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<html>Sign in</html>" }));

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

test.beforeEach(async ({ page }) => {
  await privatePhoto(page);
  await page.goto("/");
});

test("loads with the right title, content and no errors", async ({ page }) => {
  const errors = watchErrors(page);
  await page.reload({ waitUntil: "networkidle" });
  await expect(page).toHaveTitle(`${profile.name} · ${profile.role}`);
  await expect(page.locator("#top")).toContainText(profile.role);
  await expect(page.locator("#top")).toContainText(`${profile.company} · ${profile.location}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
  await expect(page.locator("body")).toContainText("Strategy & Operations Analyst");
  await expect(page.locator("body")).not.toContainText("Senior Associate");
  await expect(page.locator("body")).not.toContainText("Senior Analyst");
  await expect(page.locator("body")).not.toContainText("Sales Strategy & Operations");
  for (const c of chapters) await expect(page.locator(`#${c.id}`)).toBeAttached();
  expect(errors).toEqual([]);
});

test("no horizontal overflow, including every Vibrant scene", async ({ page }) => {
  const overflow = () =>
    page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(await overflow()).toBeLessThanOrEqual(0);
  for (const s of vibrantScenes) {
    await page.locator(`#vtab-${s.id}`).click();
    expect(await overflow(), `scene ${s.id}`).toBeLessThanOrEqual(0);
  }
});

test("desktop nav links scroll to their section and mark it current", async ({ page }) => {
  test.skip(isMobile(page), "links are in the menu on small screens");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const c of chapters) {
    const link = nav.getByRole("link", { name: c.label, exact: true });
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#${c.id}$`));
    await expect
      .poll(() => page.locator(`#${c.id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), {
        message: `section ${c.id} near the top`,
      })
      .toBeLessThan(200);
    await expect(link).toHaveAttribute("aria-current", "true");
  }
});

test("skip link appears on focus and jumps to Vibrant America", async ({ page }) => {
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to Vibrant America" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#vibrant$/);
});

test("mobile menu opens, closes with Escape, and links close it", async ({ page }) => {
  test.skip(!isMobile(page), "menu button only shows on small screens");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();

  // The button toggles closed too.
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(menu).toBeHidden();

  for (const c of chapters) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await menu.getByRole("link", { name: c.label, exact: true }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#${c.id}$`));
    await expect
      .poll(() => page.locator(`#${c.id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)))
      .toBeLessThan(200);
  }
});

test("every Vibrant tab shows its scene and visual on click", async ({ page }) => {
  const panel = page.getByRole("tabpanel");
  for (const s of vibrantScenes) {
    const tab = page.locator(`#vtab-${s.id}`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { selected: true })).toHaveCount(1);
    await expect(panel).toHaveAttribute("aria-labelledby", `vtab-${s.id}`);
    await expect(panel.getByRole("heading", { level: 4 })).toHaveText(s.title);
    await expect(panel).toContainText(s.metric.value);
    await expect(panel).toContainText(s.metric.flag);
    await expect(panel.locator("figure figcaption")).toBeVisible();
    if (s.caveat) await expect(panel).toContainText(s.caveat);
  }
});

test("Vibrant tabs work from the keyboard", async ({ page }) => {
  const n = vibrantScenes.length;
  const first = page.locator(`#vtab-${vibrantScenes[0].id}`);
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(`#vtab-${vibrantScenes[1].id}`)).toBeFocused();
  await expect(page.locator(`#vtab-${vibrantScenes[1].id}`)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.locator(`#vtab-${vibrantScenes[n - 1].id}`)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight"); // wraps to the first
  await expect(first).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowLeft"); // wraps to the last
  await expect(page.locator(`#vtab-${vibrantScenes[n - 1].id}`)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(first).toBeFocused();
  // Only the selected tab is in the tab order.
  await expect(page.locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
});

test("hero buttons and contact links point to the right places", async ({ page }) => {
  const hero = page.locator("#top");
  await hero.getByRole("link", { name: /See Vibrant America work/ }).click();
  await expect(page).toHaveURL(/#vibrant$/);

  const resumes = page.locator(`a[href="${profile.resume}"]`);
  expect(await resumes.count()).toBeGreaterThanOrEqual(3); // nav, hero, contact
  for (const a of await resumes.all()) {
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", /noopener/);
  }
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: /Email/ })).toHaveAttribute("href", `mailto:${profile.email}`);
  const li = contact.getByRole("link", { name: /LinkedIn/ });
  await expect(li).toHaveAttribute("href", profile.linkedin);
  await expect(li).toHaveAttribute("target", "_blank");

  await contact.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#top$/);
});

test("contact form validates, sends and reports failures (EmailJS mocked)", async ({ page }) => {
  const calls: string[] = [];
  let fail = false;
  await page.route("**/api.emailjs.com/**", (route) => {
    calls.push(route.request().postData() ?? "");
    return fail
      ? route.fulfill({ status: 400, body: "The service ID is invalid" })
      : route.fulfill({ status: 200, body: "OK" });
  });

  const form = page.locator("#contact form");
  const status = page.locator("#form-status");
  const send = form.getByRole("button", { name: "Send message" });

  await send.click();
  await expect(status.locator("[data-status=invalid]")).toBeVisible();

  await form.getByLabel("Name").fill("Hiring Manager");
  await form.getByLabel("Email").fill("not-an-email");
  await form.getByLabel("Message").fill("Hello");
  await send.click();
  await expect(status.locator("[data-status=invalid]")).toBeVisible();
  expect(calls).toHaveLength(0);

  await form.getByLabel("Email").fill("hm@example.com");
  await form.getByLabel(/Subject/).fill("Data analyst role");
  await send.click();
  await expect(status.locator("[data-status=success]")).toBeVisible();
  expect(calls).toHaveLength(1);
  expect(calls[0]).toContain("hm@example.com");
  expect(calls[0]).toContain("Data analyst role");
  await expect(form.getByLabel("Name")).toHaveValue("");

  fail = true;
  await form.getByLabel("Name").fill("Hiring Manager");
  await form.getByLabel("Email").fill("hm@example.com");
  await form.getByLabel("Message").fill("Second try");
  await send.click();
  await expect(status.locator("[data-status=error]")).toBeVisible();
  await expect(status.getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
  // A failed send keeps what was typed.
  await expect(form.getByLabel("Message")).toHaveValue("Second try");
});

test("renders fully with reduced motion", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = watchErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.locator(`#vtab-${vibrantScenes[2].id}`).click();
  await expect(page.getByRole("tabpanel").getByRole("heading", { level: 4 })).toHaveText(vibrantScenes[2].title);
  expect(errors).toEqual([]);
  await ctx.close();
});

test("all images load and all in-page anchors resolve", async ({ page }) => {
  await page.waitForLoadState("networkidle");
  const broken = await page.evaluate(() =>
    Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)
  );
  expect(broken).toEqual([]);
  const missing = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      .map((a) => a.getAttribute("href")!.slice(1))
      .filter((id) => id && !document.getElementById(id))
  );
  expect(missing).toEqual([]);
});

test("portrait shows when the photo loads and falls back to initials when it does not", async ({ page }) => {
  // Blocked (the default stub): no image element is left behind, initials stay.
  await expect(page.getByTestId("avatar").locator("img")).toHaveCount(0);
  await expect(page.getByTestId("avatar")).toContainText(profile.initials);

  // Allowed: the image is kept.
  await page.unroute(PHOTO);
  await page.route(PHOTO, (r) => r.fulfill({ status: 200, contentType: "image/png", body: PNG }));
  await page.reload();
  const img = page.getByTestId("avatar").locator("img");
  await expect(img).toHaveCount(1);
  await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
});

test("hero numbers count up to their final values", async ({ page }) => {
  const sheet = page.getByTestId("hero-stats");
  await sheet.scrollIntoViewIfNeeded();
  const nums = sheet.locator("dt span[aria-hidden]");
  await expect(nums).toHaveText(["$108M", "~$75M", "4.4×", "25+"]);
});

test("scroll progress line grows as you scroll", async ({ page }) => {
  const bar = page.getByTestId("scroll-progress");
  const scale = () => bar.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
  const top = await scale();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(scale).toBeGreaterThan(top + 0.8);
});

test("previous, next and the guided tour drive the scene explorer", async ({ page }) => {
  const count = page.getByTestId("scene-count");
  const n = vibrantScenes.length;
  await expect(count).toHaveText(`1 of ${n}`);
  await page.getByRole("button", { name: "Next scene" }).click();
  await expect(count).toHaveText(`2 of ${n}`);
  await expect(page.locator(`#vtab-${vibrantScenes[1].id}`)).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Previous scene" }).click();
  await page.getByRole("button", { name: "Previous scene" }).click(); // wraps to the last
  await expect(count).toHaveText(`${n} of ${n}`);

  // The tour starts only when asked, advances by itself, and stops on any manual choice.
  await page.locator(`#vtab-${vibrantScenes[0].id}`).click();
  const play = page.getByRole("button", { name: "Play tour" });
  await play.click();
  await expect(page.getByRole("button", { name: "Pause tour" })).toHaveAttribute("aria-pressed", "true");
  await expect(count).toHaveText(`2 of ${n}`, { timeout: 9000 });
  await page.getByRole("button", { name: "Pause tour" }).click();
  await expect(page.getByRole("button", { name: "Play tour" })).toHaveAttribute("aria-pressed", "false");
  await page.waitForTimeout(6500);
  await expect(count).toHaveText(`2 of ${n}`); // paused: it stayed put
});

test("charts respond to clicks: stack steps, metrics, quarters, before/after", async ({ page }) => {
  const panel = page.getByRole("tabpanel");

  await page.locator("#vtab-foundation").click();
  const detail = page.getByTestId("stack-detail");
  await panel.getByRole("button", { name: /Airbyte/ }).click();
  await expect(detail).toContainText("Pulls each source system");
  await panel.getByRole("button", { name: /^3\s*dbt/ }).click();
  await expect(detail).toContainText("tested models");

  await page.locator("#vtab-attribution").click();
  await panel.getByRole("button", { name: /CPA/ }).click();
  await expect(page.getByTestId("metric-formula")).toContainText("new accounts it brought in");
  await expect(panel.getByRole("button", { name: /CPA/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("metric-formula")).toContainText("CPA = Spend on the channel");

  await page.locator("#vtab-diagnosis").click();
  const quarter = panel.getByRole("radiogroup", { name: "Quarter shown" });
  const bars = (q: string) => panel.locator("figure").getByText(q, { exact: true });
  await expect(bars("Q1")).toHaveCount(4); // 3 bars + the toggle
  await expect(bars("Q2")).toHaveCount(4);
  await quarter.getByRole("radio", { name: "Q2" }).click();
  await expect(quarter.getByRole("radio", { name: "Q2" })).toHaveAttribute("aria-checked", "true");
  await expect(panel.getByText("+12.4%", { exact: true }).last()).toBeVisible();
  await expect(panel.getByText("+22.0%", { exact: true })).toHaveCount(0);
  await quarter.getByRole("radio", { name: "Compare" }).click();
  await expect(panel.getByText("+22.0%", { exact: true })).toHaveCount(1);

  await page.locator("#vtab-alerts").click();
  const win = panel.getByRole("radiogroup", { name: "Window shown" });
  await win.getByRole("radio", { name: "After" }).click();
  await expect(panel.getByText("221h")).toHaveCount(0);
  await expect(panel.getByText("177h")).toHaveCount(1);
  await win.getByRole("radio", { name: "Before" }).click();
  await expect(panel.getByText("221h")).toHaveCount(1);
  await expect(panel.getByText("177h")).toHaveCount(0);
});

test("evidence flags explain themselves on hover and focus", async ({ page }) => {
  const flag = page.locator("#top [tabindex='0']").filter({ hasText: "Tracked" });
  await flag.scrollIntoViewIfNeeded();
  await flag.hover();
  await expect(page.locator("#top").getByRole("tooltip").filter({ hasText: "not incremental" })).toBeVisible();
  await page.mouse.move(0, 0);
  await flag.focus();
  await expect(page.locator("#top").getByRole("tooltip").filter({ hasText: "not incremental" })).toBeVisible();
});

test("project filter shows only the chosen evidence flag", async ({ page }) => {
  const filters = page.getByRole("group", { name: "Filter projects by evidence flag" });
  const cards = page.getByTestId("project-list").locator("> li");
  await expect(cards).toHaveCount(4);
  await filters.getByRole("button", { name: /^Scenario/ }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Premium cross-sell sizing");
  await filters.getByRole("button", { name: /^Measured/ }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Lab tour event ROI");
  await filters.getByRole("button", { name: "All" }).click();
  await expect(cards).toHaveCount(4);
  await expect(filters.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
});

test("selecting a skill shows where it was used and links into the explorer", async ({ page }) => {
  const usage = page.getByTestId("skill-usage");
  await expect(usage).toHaveCount(0);

  await page.locator("#skills").getByRole("button", { name: "dbt", exact: true }).click();
  await expect(usage).toContainText("Where I used dbt");
  await expect(usage).toContainText("Data foundation");
  await page.locator("#skills").getByRole("button", { name: "dbt", exact: true }).click(); // toggles off
  await expect(usage).toHaveCount(0);

  await page.locator("#skills").getByRole("button", { name: "Forecasting", exact: true }).click();
  await expect(usage).toContainText("UST");

  await page.locator("#skills").getByRole("button", { name: "Zendesk API", exact: true }).click();
  await usage.getByRole("link", { name: /Lab alerts/ }).click();
  await expect(page).toHaveURL(/#vibrant$/);
  await expect(page.locator("#vtab-alerts")).toHaveAttribute("aria-selected", "true");

  await page.locator("#skills").getByRole("button", { name: "Cursor", exact: true }).click();
  await expect(usage).toContainText("Not tied to one project");
});

test("the timeline rail is present and every role renders its bullets", async ({ page }) => {
  await expect(page.getByTestId("timeline-fill")).toBeAttached();
  const rows = page.locator("#experience ol > li");
  await expect(rows).toHaveCount(5);
  for (const row of await rows.all()) expect(await row.locator("ul li").count()).toBeGreaterThanOrEqual(2);
  await expect(page.locator("#vibrant article ul > li")).toHaveCount(6);
});

test("the portrait is large, not a thumbnail", async ({ page }) => {
  const box = await page.getByTestId("avatar").boundingBox();
  const vw = page.viewportSize()!.width;
  expect(box!.width).toBeGreaterThanOrEqual(Math.min(300, vw - 48)); // at least ~300px wide, or the screen
  expect(box!.height / box!.width).toBeCloseTo(1.25, 1); // 4:5 portrait
});

test("the nav stays on one line at every width", async ({ page }) => {
  const h = await page.locator("nav[aria-label=Primary]").evaluate((el) => Math.round(el.getBoundingClientRect().height));
  expect(h).toBeLessThanOrEqual(64);
  const wrapped = await page
    .locator("nav[aria-label=Primary] a")
    .evaluateAll((as) => as.filter((a) => a.getBoundingClientRect().height > 40).map((a) => a.textContent));
  expect(wrapped).toEqual([]);
});
