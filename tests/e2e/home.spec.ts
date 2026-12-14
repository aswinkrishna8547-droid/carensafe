import { test, expect } from "@playwright/test";

test.describe("home page", () => {
  test("renders the CareNSafe storefront", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /Designed for Comfort/ })
    ).toBeVisible();
  });

  test("shows a successful MongoDB connection status", async ({ page }) => {
    await page.goto("/");

    // The status badge text is produced by db/connection-status.ts after a
    // successful `ping`. A reachable MongoDB instance is required for this to pass.
    await expect(
      page.getByText("Database connected", { exact: true })
    ).toBeVisible();
  });

  test("keeps the storefront limited to browsing and the cart", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("button", { name: "Your account" })).toHaveCount(0);
    await page.getByRole("button", { name: /Shopping bag/ }).click();
    await expect(page.getByRole("dialog", { name: "Your bag" })).toBeVisible();
    await expect(page.getByText(/Google|UPI|checkout/i)).toHaveCount(0);
    await expect(page.getByRole("button", { name: /checkout|place order/i })).toHaveCount(0);
    expect((await page.request.get("/api/auth/session")).status()).toBe(404);
    expect((await page.request.get("/api/orders")).status()).toBe(404);
  });
});
