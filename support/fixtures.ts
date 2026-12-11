
import { test as base } from "@playwright/test";
import { ProductPage } from "./pages/ProductPage";
import { LoginPage } from "./pages/LoginPage";
import { HomePage } from "./pages/HomePage";
import { Workflow } from "./workflows/Workflow";
import { BasketApi } from "./api/BasketApi";

interface CustomFixtures {

  productPage: ProductPage;
  loginPage: LoginPage;
  homePage: HomePage;
  workflow: Workflow;
  basketApi: BasketApi;

  // list other custom fixtures here
}

const test = base.extend<CustomFixtures>({
  
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  workflow: async ({ loginPage, homePage, page }, use) => {
    await use(new Workflow(loginPage, homePage, page));
  },
  basketApi: async ({ request }, use) => {
    await use(new BasketApi(request));
  },

  // define other custom fixtures here
});

export { test };
export { expect } from "@playwright/test";