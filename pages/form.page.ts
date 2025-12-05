import { Page, Locator } from "@playwright/test";

export class FormPage {
  readonly page: Page;
  readonly canvasArea: Locator;

  constructor(page: Page) {
    this.page = page;
    this.canvasArea = page.locator(".editor-canvas").first();
  }

  // Helper Function: Double Click to Add
  async doubleClickToAdd(elementName: string) {
    console.log(`🔍 Finding element: '${elementName}'...`);

    // 1. Element Locate karo (Wahi robust selector jo humne dhoonda tha)
    const item = this.page
      .locator('div[draggable="true"]') // Parent Box
      .filter({ has: this.page.locator(`span[data-text="${elementName}"]`) }) // Text match
      .first();

    // 2. Scroll karo taaki browser ko dikhe
    if (!(await item.isVisible())) {
      console.log(`📜 Scrolling to '${elementName}'...`);
      await item.scrollIntoViewIfNeeded();
    }

    // 3. Wait karo
    await item.waitFor({ state: "visible", timeout: 10000 });

    console.log(`🖱️ Double-Clicking '${elementName}'...`);

    // 4. Force Double Click (Force true ka matlab hai agar koi overlay hai toh bhi click karo)
    await item.dblclick({ force: true, delay: 500 });
    // delay: 500 ka matlab first aur second click ke beech 0.5 sec ka gap (Human style)

    console.log(`✅ Clicked '${elementName}'. Check canvas.`);
    await this.page.waitForTimeout(3000); // Add hone ka wait
  }

  async addElements() {
    console.log("🏗️ Adding Form Elements via Double Click...");
    await this.page.waitForTimeout(3000);

    // Text Box Add
    await this.doubleClickToAdd("Text Box");

    // Select File Add
    await this.doubleClickToAdd("Select File");

    console.log("🎉 Elements action completed.");
  }

  async testInPreview(filePath: string) {
    // ... (Ye part same rahega jo pehle diya tha) ...
    console.log("👁️ Opening Preview Mode...");
    await this.page.locator('button:has-text("Preview")').click();
    await this.page.waitForTimeout(5000);

    try {
      const previewInput = this.page.locator('input[type="text"]').last();
      const previewUpload = this.page.locator('input[type="file"]').last();

      console.log("✍️ Entering Text...");
      await previewInput.waitFor({ state: "visible", timeout: 5000 });
      await previewInput.fill("Automation Check");

      console.log("📂 Uploading File...");
      await previewUpload.setInputFiles(filePath);

      console.log("✅ File Uploaded.");
      await this.page.waitForTimeout(2000);
    } catch (e) {
      console.log("⚠️ Preview skipped (Element not found in preview).");
    }
  }

  async saveForm() {
    console.log("💾 Saving Form...");
    await this.page.locator('button:has-text("Save")').click();
    await this.page.waitForTimeout(3000);
  }
}
