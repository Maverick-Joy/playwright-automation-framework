import { Locator, Page, test } from "@playwright/test";
import { EmployeeDetails } from "@e2e/testdata/appIntefaces";

export class AddEmployeePage {
  constructor(private readonly page: Page) {}

  private get textbox_empFirstName(): Locator {
    return this.page.getByRole("textbox", { name: "First Name" });
  }

  private get textbox_empMiddleName(): Locator {
    return this.page.getByRole("textbox", { name: "Middle Name" });
  }

  private get textbox_empLastName(): Locator {
    return this.page.getByRole("textbox", { name: "Last Name" });
  }

  private readonly textbox_empLastName1 = () =>
    this.page.getByRole("textbox", { name: "Last Name" });

  private get empId(): Locator {
    return this.page.getByRole("textbox").nth(4);
    // return this.page.locator("form").getByRole("textbox").nth(4);
  }

  /**
   *   Both approaches work, but getters are cleaner and easier to type as locators.
   *   Consider using getters for stable element locations and methods only for operations
   *   Then call it without () (line number - 46
   */
  private readonly empId1 = () => this.page.getByRole("textbox").nth(4);

  private get button_save() {
    return this.page.getByRole("button", { name: "Save" });
  }

  public get successMessage() {
    return this.page.getByText(/Successfully Saved/i);
  }

  async addNewEmployee(employeeDetails: EmployeeDetails) {
    await test.step("Adding a new employee", async () => {
      await this.textbox_empFirstName.fill(employeeDetails.firstName);
      await this.textbox_empMiddleName.fill(employeeDetails.middleName);
      await this.textbox_empLastName1().fill(employeeDetails.lastName);
      await this.empId.fill(employeeDetails.empId);
      await this.button_save.click();
    });
  }
}
