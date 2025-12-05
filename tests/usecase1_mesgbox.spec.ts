import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { AutomationPage } from "../pages/automation.page";
import { EditorPage } from "../pages/editor.page";

test("Use Case 1 - Create Message Box Task", async ({ page }) => {
  test.setTimeout(120000);

  const loginPage = new LoginPage(page);
  const automationPage = new AutomationPage(page);
  const editorPage = new EditorPage(page);

  // 1. Login
  await loginPage.login("tanvigupta848@gmail.com", "Tanvi@123");

  // 2. Navigate
  await automationPage.navigateToAutomation();

  // 3. Create Task Bot
  const botName = `MsgBox_${Date.now()}`;
  await automationPage.createTaskBot(botName);

  await page.waitForSelector("text=Actions", { timeout: 60000 });

  await editorPage.searchAndAddAction("Message Box");
  await editorPage.saveBot();

  console.log(" SUCCESS: Use Case 1 Complete!");
});
