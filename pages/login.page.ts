import { Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly username = 'input[name="username"]';
  readonly password = 'input[name="password"]';
  readonly loginBtn = 'button[type="submit"]';

  constructor(page: Page) {
    this.page = page;
  }

  async login(user: string, pass: string) {
    // Anti-bot bypass
    await this.page.addInitScript(() => {
      Object.defineProperty(navigator, "webdriver", { get: () => false });
    });

    console.log("Opening login page...");

    await this.page.goto(
      "https://community.cloud.automationanywhere.digital/",
      {
        waitUntil: "domcontentloaded",
        timeout: 600000,
      }
    );

    await this.page.waitForSelector(this.username, { timeout: 25000 });

    console.log("Filling login fields...");
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);

    console.log("Clicking login button...");
    await this.page.click(this.loginBtn);

    await this.page.waitForSelector("text=Automation", { timeout: 60000 });

    console.log("Login successful.");
  }

  async clickCreateBot() {
    console.log("Waiting Create button...");

    await this.page.waitForSelector('button[aria-label="Create"]', {
      state: "visible",
      timeout: 30000,
    });

    const createBtn = this.page.locator('button[aria-label="Create"]');

    console.log("Clicking Create now...");
    await createBtn.click({ force: true });

    console.log("Create clicked successfully!");
  }
}
