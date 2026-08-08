import { test, expect } from "@playwright/test";

test.describe("municipality selection flow", () => {
  test("selecting a municipality from the top page navigates to its detail page", async ({
    page,
  }) => {
    await page.goto("/");
    await page.selectOption(".muni-select", "fujisawa-shi");
    await expect(page).toHaveURL(/\/fujisawa-shi$/);
    await expect(page.locator(".city-name")).toHaveText("藤沢市");
  });

  test("confirmed municipality page shows evacuation type, freshness badge, and checklist", async ({
    page,
  }) => {
    await page.goto("/fujisawa-shi");
    await expect(page.locator(".status-line")).toContainText("同室可（屋内）");
    await expect(page.locator(".status-line")).toContainText("確認済み");
    await expect(page.locator(".checklist-item")).toHaveCount(3);
  });

  test("needs_research municipality page shows the research notice instead of confirmed data", async ({
    page,
  }) => {
    await page.goto("/matsuda-machi");
    await expect(page.locator(".status-line")).toContainText("要調査");
    await expect(page.locator(".research-block")).toContainText("情報未確認");
    await expect(page.locator(".checklist-item")).toHaveCount(2);
    await expect(page.locator(".info-table")).toHaveCount(0);
  });

  test("separate_space municipality page shows the correct evacuation type label", async ({
    page,
  }) => {
    await page.goto("/kamakura-shi");
    await expect(page.locator(".status-line")).toContainText("同施設内別室");
  });

  test("car_only municipality page shows the correct evacuation type label", async ({ page }) => {
    await page.goto("/yokosuka-shi");
    await expect(page.locator(".status-line")).toContainText("自家用車避難のみ");
  });

  test("detail page header has a link back to the municipality selector", async ({ page }) => {
    await page.goto("/fujisawa-shi");
    await page.click("text=別の地域を見る");
    await expect(page).toHaveURL("/");
  });

  test("nonexistent municipality URL shows the custom 404 page", async ({ page }) => {
    const response = await page.goto("/not-a-real-city");
    expect(response?.status()).toBe(404);
    await expect(page.locator(".not-found")).toContainText("ページが見つかりません");
  });
});

test.describe("share and print", () => {
  test("share button copies the page URL to the clipboard when Web Share API is unavailable", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/fujisawa-shi");
    await page.evaluate(() => {
      // Force the clipboard fallback path in this test environment.
      Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    });
    await page.click('button:has-text("共有する")');
    await expect(page.locator('button:has-text("コピーしました")')).toBeVisible();
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toContain("/fujisawa-shi");
  });

  test("print button triggers window.print()", async ({ page }) => {
    await page.goto("/fujisawa-shi");
    let printCalled = false;
    await page.exposeFunction("__onPrint", () => {
      printCalled = true;
    });
    await page.evaluate(() => {
      window.print = () => (window as unknown as { __onPrint: () => void }).__onPrint();
    });
    await page.click('button:has-text("印刷する")');
    expect(printCalled).toBe(true);
  });
});
