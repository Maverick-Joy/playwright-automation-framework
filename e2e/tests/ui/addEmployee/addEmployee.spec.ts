import { expect, test } from "@e2e/fixtures/customFixtures";
import { getEmployeeDetails } from "@e2e/testdata/random";

test("add new employee test", async ({
  loginPage,
  homePage,
  addEmployeePage,
}) => {
  await loginPage.visit();
  await loginPage.login();
  await homePage.getLeftMenuComponent().goToLeftMenuItem("PIM");
  await homePage.getTopMenuComponent().goToTopMenuItem("Add Employee");
  await addEmployeePage.addNewEmployee(getEmployeeDetails());
  await expect(addEmployeePage.successMessage).toBeVisible();
  await loginPage.logout();
});
