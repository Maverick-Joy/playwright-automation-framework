import { test } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test("login and logout test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();
  await loginPage.logout();
});
