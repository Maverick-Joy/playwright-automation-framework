import {expect, test} from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test("login and logout test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();
  await expect(page.getByRole("heading", { name: "Dashboard" }),).toBeVisible();
  await expect(page.getByRole("heading")).toContainText("Dashboard");
  await loginPage.logout();
  await expect(page.getByRole("button", { name: "Login" }),).toBeVisible();
  await expect(page.getByRole("heading")).toContainText("Login");
});
