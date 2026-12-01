import { Page } from "@playwright/test";
import { LeftMenuComponents } from "@pages/components/leftMenuComponents";
import { TopMenuComponents } from "@pages/components/topMenuComponents";

export class HomePage {
  // home page consists of left menu and top menu items

  private readonly leftMenuComponent: LeftMenuComponents;
  private readonly topMenuComponent: TopMenuComponents;

  constructor(private readonly page: Page) {
    this.leftMenuComponent = new LeftMenuComponents(page);
    this.topMenuComponent = new TopMenuComponents(page);
  }

  getLeftMenuComponent() {
    return this.leftMenuComponent;
  }

  getTopMenuComponent() {
    return this.topMenuComponent;
  }
}
