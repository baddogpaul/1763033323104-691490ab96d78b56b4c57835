/**
 * Automated Accessibility Tests using Axe-Core
 * 
 * Tests all default pages, blocks, and navigation for WCAG AA compliance
 */

import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const TENANT_URL = process.env.TEST_TENANT_URL || "http://localhost:3000/demo-school";

test.describe("Accessibility Tests - Default Pages", () => {
  test("Home page has no accessibility violations", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("About page has no accessibility violations", async ({ page }) => {
    await page.goto(`${TENANT_URL}/about`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("Contact page has no accessibility violations", async ({ page }) => {
    await page.goto(`${TENANT_URL}/contact`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("News page has no accessibility violations", async ({ page }) => {
    await page.goto(`${TENANT_URL}/news`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("Events page has no accessibility violations", async ({ page }) => {
    await page.goto(`${TENANT_URL}/events`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("Staff page has no accessibility violations", async ({ page }) => {
    await page.goto(`${TENANT_URL}/staff`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

test.describe("Accessibility Tests - Navigation", () => {
  test("Header navigation is accessible", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("header")
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("Footer navigation is accessible", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("footer")
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("Mobile navigation is accessible", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${TENANT_URL}/index`);
    await page.click('[aria-label="Open menu"]');
    const accessibilityScanResults = await new AxeBuilder({ page })
      .include('[role="dialog"]')
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

test.describe("Accessibility Tests - Contrast", () => {
  test("All text meets contrast requirements", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2aa"])
      .disableRules(["color-contrast-enhanced"])
      .analyze();

    const contrastViolations = accessibilityScanResults.violations.filter(
      (v) => v.id === "color-contrast"
    );

    expect(contrastViolations).toEqual([]);
  });
});

test.describe("Accessibility Tests - Headings", () => {
  test("Heading hierarchy is valid", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const headingViolations = accessibilityScanResults.violations.filter(
      (v) => v.id === "heading-order"
    );

    expect(headingViolations).toEqual([]);
  });

  test("Page has exactly one H1", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const h1Count = await page.locator("h1").count();
    expect(h1Count).toBe(1);
  });
});

test.describe("Accessibility Tests - Images", () => {
  test("All images have alt text", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const imageViolations = accessibilityScanResults.violations.filter(
      (v) => v.id === "image-alt"
    );

    expect(imageViolations).toEqual([]);
  });
});

test.describe("Accessibility Tests - Forms", () => {
  test("Contact form is fully accessible", async ({ page }) => {
    await page.goto(`${TENANT_URL}/contact`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .include("form")
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("All form inputs have labels", async ({ page }) => {
    await page.goto(`${TENANT_URL}/contact`);
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const labelViolations = accessibilityScanResults.violations.filter(
      (v) => v.id === "label"
    );

    expect(labelViolations).toEqual([]);
  });
});

test.describe("Accessibility Tests - Keyboard Navigation", () => {
  test("All interactive elements are keyboard accessible", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    const links = await page.locator("a[href]").all();
    for (const link of links) {
      await link.focus();
      const isFocused = await link.evaluate((el) => el === document.activeElement);
      expect(isFocused).toBe(true);
    }

    const buttons = await page.locator("button").all();
    for (const button of buttons) {
      await button.focus();
      const isFocused = await button.evaluate((el) => el === document.activeElement);
      expect(isFocused).toBe(true);
    }
  });

  test("Tab order is logical", async ({ page }) => {
    await page.goto(`${TENANT_URL}/index`);
    await page.keyboard.press("Tab");
    const firstFocus = await page.evaluate(() => document.activeElement?.tagName);
    expect(firstFocus).toBe("A");
  });
});
