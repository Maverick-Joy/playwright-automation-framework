import { Page } from "@playwright/test";

export class TopMenuComponents {
  constructor(private readonly page: Page) {}

  private readonly link_top_menu_item_name = (menuName: string) =>
    this.page.getByRole("link", { name: menuName });

  async goToTopMenuItem(menuName: string) {
    await this.link_top_menu_item_name(menuName).click();
  }
}
