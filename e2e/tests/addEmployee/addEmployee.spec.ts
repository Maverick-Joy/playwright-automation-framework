import { test } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { AddEmployeePage } from "../../pages/AddEmployeePage";

test("add new employee test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();
  const addEmployee = new AddEmployeePage(page);
  await addEmployee.addNewEmployee();
  await loginPage.logout();
});
