import { expect, test, type Page } from "@playwright/test";
import { chapters, profile, vibrantScenes } from "../data/story";

/** Collect console errors and uncaught exceptions for the whole test. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  return errors;
}

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("loads with the right title, content and no errors", async ({ page }) => {
  const errors = watchErrors(page);
  await page.reload({ waitUntil: "networkidle" });
  await expect(page).toHaveTitle(`${profile.name} · ${profile.role}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
  await expect(page.locator("body")).toContainText("Senior Associate Data Analyst");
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
