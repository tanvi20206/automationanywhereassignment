import { Page, Locator } from "@playwright/test";

export class AutomationPage {
  readonly page: Page;
  readonly automationSidebarLink: Locator;
  readonly filesAndFoldersHeader: Locator;
  readonly createBtn: Locator;
  readonly nameInput: Locator;
  readonly createAndEditBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.automationSidebarLink = page
      .locator(".pathfinder-items__item-label")
      .filter({ hasText: /^Automation$/ });
    this.filesAndFoldersHeader = page.locator("text=Files and folders");
    this.createBtn = page
      .locator("button")
      .filter({ hasText: /Create/ })
      .first();
    this.nameInput = page
      .locator('div[role="dialog"] input[type="text"]:visible')
      .first();
    this.createAndEditBtn = page.getByRole("button", { name: "Create & edit" });
  }

  async navigateToAutomation() {
    console.log(" Navigating to Automation Page...");
    if (!(await this.filesAndFoldersHeader.isVisible())) {
      await this.automationSidebarLink.click();
    }
    await this.filesAndFoldersHeader.waitFor({
      state: "visible",
      timeout: 30000,
    });
    console.log("Automation Page Confirmed.");
  }

  // --- USE CASE 1: TASK BOT ---
  async createTaskBot(botName: string) {
    console.log(" Clicking '+ Create' button...");
    const taskBotOption = this.page.locator("text=Task Bot").first();
    await this._openMenuAndSelect(taskBotOption);
    await this._fillPopupAndCreate(botName);
    console.log(" Waiting for Task Bot Editor...");
    await this.page.waitForSelector("text=Actions", { timeout: 60000 });
  }

  // --- USE CASE 2: FORM (FINAL FIX) ---
  async createForm(formName: string) {
    console.log("🖱️ Clicking '+ Create' button for Form...");
    const formOption = this.page.locator("text=Form").last();

    await this._openMenuAndSelect(formOption);
    await this._fillPopupAndCreate(formName);

    console.log("⏳ Waiting for Form Editor...");

    // ✔ FINAL FIX: "Button" ka wait karenge. Ye list mein sabse upar hota hai.
    // "Text Box" ka wait nahi karenge kyunki wo neeche chupa hota hai.
    await this.page.waitForSelector("text=Button", { timeout: 60000 });

    console.log("✅ Form Editor Loaded!");
  }
  // --- HELPER FUNCTIONS ---
  private async _openMenuAndSelect(optionLocator: Locator) {
    let menuOpen = false;
    for (let i = 0; i < 3; i++) {
      if (await optionLocator.isVisible()) {
        menuOpen = true;
        break;
      }
      console.log(` Menu retry attempt ${i + 1}...`);
      await this.createBtn.click({ force: true });
      try {
        await optionLocator.waitFor({ state: "visible", timeout: 2000 });
        menuOpen = true;
        break;
      } catch (e) {}
    }
    if (!menuOpen) throw new Error(" Create Menu nahi khula!");
    console.log(" Menu Item Clicked...");
    await optionLocator.click({ force: true });
  }

  private async _fillPopupAndCreate(name: string) {
    console.log(` Waiting for Popup Name field...`);
    await this.nameInput.waitFor({ state: "visible", timeout: 20000 });
    console.log(` Clearing & Filling Name: ${name}...`);
    await this.nameInput.click();
    await this.nameInput.fill("");
    await this.nameInput.fill(name);
    console.log(" Clicking 'Create & edit'...");
    await this.page.waitForTimeout(1000);
    await this.createAndEditBtn.click();
  }
}
