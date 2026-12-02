import { expect, test } from "@e2e/fixtures/customFixtures";

test("login and logout test", async ({ page, loginPage }) => {
  await loginPage.visit();
  await expect(page).toHaveTitle("OrangeHRM");
  await loginPage.login();
  await expect(loginPage.verifyLoginHeadingDashboard).toBeVisible();
  await expect(loginPage.verifyLoginHeadingDashboard).toContainText(
    "Dashboard",
  );
  await loginPage.logout();
  await expect(page).toHaveTitle("OrangeHRM");
  await expect(loginPage.button_login).toBeVisible();
  await expect(loginPage.heading_login).toContainText("Login");
});
