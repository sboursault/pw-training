import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";

export class Workflow {
  constructor(
    readonly loginPage: LoginPage,
    readonly homePage: HomePage,
  ) {}

  async login(email: string, password: string) {
    await this.loginPage.goto();
    await this.loginPage.login(email, password);
    await this.homePage.expectLoggedIn(email);
  }
}
