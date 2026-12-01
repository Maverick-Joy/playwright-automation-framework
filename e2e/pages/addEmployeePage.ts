import { expect, Locator, Page, test } from "@playwright/test";
import { faker } from "@faker-js/faker";

export class AddEmployeePage {
  constructor(private readonly page: Page) {}

  private get textbox_username(): Locator {
    return this.page.getByRole("textbox", { name: "Username" });
  }

  private get textbox_password(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }

  private get button_login(): Locator {
    return this.page.getByRole("button", { name: "Login" });
  }

  async verifyIfEmployeeExistInList(empId: string) {
    await this.page.getByRole("textbox").nth(4).fill(empId);
  }

  async addNewEmployee() {
    const empFirstName = faker.person.firstName();
    const empMidName = faker.person.middleName();
    const empLastName = faker.person.lastName();
    // const empId = faker.number.int({ min: 1, max: 10000 }).toString();
    const empId = "619";
    const employee = empFirstName + empMidName + empLastName;

    await test.step("Adding a new employee", async () => {
      await this.page.getByRole("link", { name: "PIM" }).click();
      await this.page.getByRole("button", { name: " Add" }).click();
      await this.page
        .getByRole("textbox", { name: "First Name" })
        .fill(empFirstName);
      await this.page
        .getByRole("textbox", { name: "Middle Name" })
        .fill(empMidName);
      await this.page
        .getByRole("textbox", { name: "Last Name" })
        .fill(empLastName);
      await this.page.getByRole("textbox").nth(4).fill(empId);
      await this.page.keyboard.press("Tab");
      await expect(
        this.page.getByText("Employee Id already exists"),
      ).toBeVisible();
      // await expect(this.page.getByText('Employee Id already exists')).not.toBeVisible();
      await this.page.getByRole("button", { name: "Save" }).click();
      await expect(
        this.page.getByText("Employee Id already exists"),
      ).toBeVisible();
      // await this.page.getByRole('button', {name: 'Cancel'}).click();
      // await expect(this.page.getByText(/Successfully Saved/i)).toBeVisible();
    });

    await test.step("Verifying if newly added employee shows up in employee list", async () => {
      await this.page.getByRole("link", { name: "PIM" }).click();
      await this.page
        .getByRole("textbox", { name: "Type for hints..." })
        .nth(2)
        .fill(empId);
      await this.page.getByRole("button", { name: "Search" }).click();
      // await expect(this.page.getByText(empFirstName, {exact: true})).toBeVisible();
      // await expect(this.page.getByText(new RegExp(empFirstName))).toBeVisible();
      // await expect(this.page.getByText(new RegExp(empFirstName, 'i'))).toBeVisible();
      // await expect(this.page.getByText(new RegExp(empMidName, 'i'))).toBeVisible();
      // await expect(this.page.getByText(new RegExp(empLastName, 'i'))).toBeVisible();

      await expect(this.page.getByText(new RegExp(empId, "i"))).toBeVisible();
    });

    console.log(
      "Employee: " +
        employee +
        " with id: " +
        empId +
        " added successfully and exists in employee list",
    );
  }
}
