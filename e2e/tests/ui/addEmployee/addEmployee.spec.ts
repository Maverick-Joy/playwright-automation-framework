import { expect, test } from "@playwright/test";
import { LoginPage } from "@pages/loginPage";
import { AddEmployeePage } from "@pages/addEmployeePage";

test("add new employee test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByRole("heading")).toContainText("Dashboard");
  const addEmployee = new AddEmployeePage(page);
  await addEmployee.addNewEmployee();
  await loginPage.logout();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  await expect(page.getByRole("heading")).toContainText("Login");
});
