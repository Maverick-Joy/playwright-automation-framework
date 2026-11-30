import { test, expect } from "@playwright/test";

test("getByRole() - name - locator test", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("getByRole() - textbox - locator test", async ({ page }) => {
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

test("getByRole() - placeholder - locator test", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByPlaceholder("Username").click();
  await page.getByPlaceholder(/username/i).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  // await page.getByRole('button', {name: /login/i}).press('Enter');
  // await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  // await page.getByText('Time at Work').click();
  // await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
  // await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  await expect(page.locator("form")).toContainText("Forgot your password?");
});

test("page.locators test", async ({ page }) => {
  await page.goto("https://www.amazon.in/");
  await page.getByRole("button", { name: "Open All Categories Menu" }).click();
  await page.getByRole("button", { name: "Echo & Alexa" }).click();
  await page.locator('xpath=//a[@class="hmenu-item" and normalize-space()="Alexa App"]').click();
  await expect(page.getByRole('heading', { name: 'Alexa App Settings' })).toBeVisible();
  // await expect(page.getByRole('article')).toContainText('Alexa App Settings');
  // await expect(page.locator('#a-page')).toContainText('Digital Services and Device Support › Alexa Settings ›');
});

test("page.on - api requests/response during any action test", async ({
  page,
}) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: /login/i }).press("Enter");
  page.on("request", (request) => console.log(request.url(), request.method()));
  page.on("response", (response) => console.log(response.status()));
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
