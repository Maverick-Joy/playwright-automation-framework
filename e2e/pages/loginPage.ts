import { expect, Locator, Page, test } from "@playwright/test";
import { EnvConfigs } from "@e2e/frameworkConfig/env";

export class LoginPage {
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

  // async login(username: string, password: string) {
  async login() {
    const url = EnvConfigs.BASE_URL;
    const username = EnvConfigs.USERNAME;
    const password = EnvConfigs.PASSWORD;
    if (!url) throw new Error("APP_URL is not set");
    if (!username) throw new Error("APP_USERNAME is not set");
    if (!password) throw new Error("APP_PASSWORD is not set");

    await test.step("Login started", async () => {
      await this.page.goto(url);
      await expect(this.page).toHaveTitle(/OrangeHRM/i);
      await this.textbox_username.fill(username);
      await this.textbox_password.fill(password);
      await this.button_login.click();
    });

    console.log("Application Logged in successfully!!!");
  }

  async logout() {
    await test.step("Logging out from the application", async () => {
      await this.page
        .getByRole("banner")
        .getByRole("img", { name: "profile picture" })
        .click();
      await this.page.getByRole("menuitem", { name: "Logout" }).click();
    });

    console.log("Successfully logged out from application!!!");
  }
}
