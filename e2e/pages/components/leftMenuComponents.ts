import { Page } from "@playwright/test";

export class LeftMenuComponents {
  constructor(private readonly page: Page) {}

  private readonly link_left_menu_item_name = (menuName: string) =>
    this.page.getByRole("link", { name: menuName });

  async goToLeftMenuItem(menuName: string) {
    await this.link_left_menu_item_name(menuName).click();
  }
}
