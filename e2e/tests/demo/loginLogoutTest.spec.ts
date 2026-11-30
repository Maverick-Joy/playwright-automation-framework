import { expect, test } from "@playwright/test";

test("login and logout test", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: /login/i }).press("Enter");
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await page.getByText("Time at Work").click();
  await page
    .getByRole("banner")
    .getByRole("img", { name: "profile picture" })
    .click();
  await page.getByRole("menuitem", { name: "Logout" }).click();
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  await expect(page.locator("form")).toContainText("Forgot your password?");
});

test("amazon test", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  await page.getByRole("button", { name: "Open All Categories Menu" }).click();
  await page.getByRole("button", { name: "Echo & Alexa" }).click();
  // await page.getByRole('link', { name: 'Alexa App' }).click();
  await page
    .locator('xpath=//a[@class="hmenu-item" and normalize-space()="Alexa App"]')
    .click();
  await expect(
    page.getByRole("heading", { name: "Alexa App Settings" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toContainText("Alexa App Settings");
});
