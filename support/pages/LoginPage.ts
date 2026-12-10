import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  // state (properties)

  readonly page: Page;

  // constructor

  constructor(page: Page) {
    this.page = page;
  }

  // behaviors (methods)

  async goto() {
    await this.page.goto("/accounts/login/");
  }

  async expectLoaded() {
    await expect(
      this.page.getByRole("heading", { name: "Connexion" }),
    ).toBeVisible();
  }

  async login(email:string, password:string) {
    await this.page.getByRole('textbox', { name: 'Adresse électronique *' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Mot de passe *' }).fill(password);
    await this.page.getByRole('button', { name: 'Connexion' }).click();
  }
}
