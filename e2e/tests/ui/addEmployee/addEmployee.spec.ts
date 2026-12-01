import { expect, test } from "@playwright/test";
import { LoginPage } from "@pages/loginPage";
import { AddEmployeePage } from "@pages/addEmployeePage";
import { getEmployeeDetails } from "@e2e/testdata/random";

test("add new employee test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = await loginPage.login();
  await homePage.getLeftMenuComponent().goToLeftMenuItem("PIM");
  await homePage.getTopMenuComponent().goToTopMenuItem("Add Employee");
  const addEmployee = new AddEmployeePage(page);
  await addEmployee.addNewEmployee(getEmployeeDetails());
  await expect(addEmployee.successMessage).toBeVisible();
  await loginPage.logout();
});
