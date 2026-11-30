import { expect, Page, test } from "@playwright/test";
import { EnvConfigs } from "../frameworkConfig/env";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login() {
    await test.step("Login started", async () => {
      const url = EnvConfigs.BASE_URL;
      const username = EnvConfigs.USERNAME;
      const password = EnvConfigs.PASSWORD;
      if (!url) throw new Error("APP_URL is not set");
      if (!username) throw new Error("APP_USERNAME is not set");
      if (!password) throw new Error("APP_PASSWORD is not set");
      await this.page.goto(url);
      await this.page.getByRole("textbox", { name: "Username" }).fill(username);
      await this.page.getByRole("textbox", { name: "Password" }).fill(password);
      await this.page.getByRole("button", { name: "Login" }).click();
      await expect(
        this.page.getByRole("heading", { name: "Dashboard" }),
      ).toBeVisible();
      await expect(this.page.getByRole("heading")).toContainText("Dashboard");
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
    await expect(
      this.page.getByRole("button", { name: "Login" }),
    ).toBeVisible();
    await expect(this.page.getByRole("heading")).toContainText("Login");
    console.log("Logged out from application successfully!!!");
  }
}
