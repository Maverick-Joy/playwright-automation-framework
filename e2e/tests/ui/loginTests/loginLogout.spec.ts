import { expect, test } from "@playwright/test";
import { LoginPage } from "@pages/loginPage";

test("login and logout test", async ({ page }) => {
  const loginPage = new LoginPage(page);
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
