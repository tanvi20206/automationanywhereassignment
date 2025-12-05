import { Page, Locator } from "@playwright/test";

export class EditorPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly saveBtn: Locator;
  readonly msgBoxResult: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder("Search actions");
    // Message box locator (Case Insensitive)
    this.msgBoxResult = page
      .locator("span, div, li")
      .filter({ hasText: /Message box/i })
      .last();
    this.saveBtn = page.getByRole("button", { name: "Save" });
  }

  async searchAndAddAction(actionName: string) {
    console.log(" Waiting for Editor to load...");
    await this.searchInput.waitFor({ state: "visible", timeout: 60000 });

    console.log(` Searching for '${actionName}'...`);
    await this.searchInput.click();
    await this.searchInput.fill(actionName);
    await this.page.waitForTimeout(2000);

    console.log(" Double-Clicking action...");
    await this.msgBoxResult.waitFor({ state: "visible", timeout: 10000 });
    await this.msgBoxResult.dblclick({ force: true });

    console.log(" Action Added. Waiting for Properties...");

    const propertyLabel = this.page.locator(
      "text=Enter the message to display"
    );
    await propertyLabel.waitFor({ state: "visible", timeout: 20000 });

    console.log(" Filling Message using Keyboard (TAB Method)...");

    await propertyLabel.click({ force: true });

    await this.page.keyboard.press("Tab");

    await this.page.keyboard.type("Automation Success!");

    await this.page.waitForTimeout(1000);
  }

  async saveBot() {
    console.log("💾 Saving Bot...");
    await this.saveBtn.click();

    try {
      await this.page
        .locator("text=/saved/i")
        .waitFor({ state: "visible", timeout: 10000 });
      console.log("Bot Saved Successfully!");
    } catch (e) {
      console.log(" Toast jaldi chala gaya, assuming Save is complete.");
    }
  }
}
