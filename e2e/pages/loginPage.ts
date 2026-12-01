import { Locator, Page, test } from "@playwright/test";
import { EnvConfigs } from "@e2e/frameworkConfig/env";
import { HomePage } from "@pages/homePage";

export class LoginPage {
  constructor(private readonly page: Page) {}

  private get textbox_username(): Locator {
    return this.page.getByRole("textbox", { name: "Username" });
  }

  private get textbox_password(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }

  public get button_login(): Locator {
    return this.page.getByRole("button", { name: "Login" });
  }

  public get heading_login(): Locator {
    return this.page.getByRole("heading");
  }

  public get verifyLoginHeadingDashboard(): Locator {
    return this.page.getByRole("heading", { name: "Dashboard" });
  }

  async visit() {
    const url = EnvConfigs.BASE_URL;
    if (!url) throw new Error("APP_URL is not set");
    await this.page.goto(url);
  }

  // async login(username: string, password: string) {
  async login() {
    const username = EnvConfigs.USERNAME;
    const password = EnvConfigs.PASSWORD;
    if (!username) throw new Error("APP_USERNAME is not set");
    if (!password) throw new Error("APP_PASSWORD is not set");

    await test.step("Logging in to application...", async () => {
      await this.textbox_username.fill(username);
      await this.textbox_password.fill(password);
      await this.button_login.click();
    });

    await test.step("Application Logged in successfully...!!!", async () => {});

    return new HomePage(this.page);
  }

  async logout() {
    await test.step("Logging out from the application...", async () => {
      await this.page
        .getByRole("banner")
        .getByRole("img", { name: "profile picture" })
        .click();
      await this.page.getByRole("menuitem", { name: "Logout" }).click();
    });

    await test.step("Successfully logged out from application...!!!", async () => {});
  }
}
