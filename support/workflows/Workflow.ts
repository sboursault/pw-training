import { Page } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";

export class Workflow {
  constructor(
    readonly loginPage: LoginPage,
    readonly homePage: HomePage,
    readonly page: Page,
  ) {}

  async login(email: string, password: string) {
    
    await this.page.request.post("/api/login/", {
      data: {
        username: email,
        password,
      },
      failOnStatusCode: true,
    });

    // await this.loginPage.goto();
    // await this.loginPage.login(email, password);
 
  }
}
