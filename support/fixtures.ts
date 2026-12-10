
import { test as base } from "@playwright/test";
import { ProductPage } from "./pages/ProductPage";

interface CustomFixtures {

  productPage: ProductPage;

  // list other custom fixtures here
}

const test = base.extend<CustomFixtures>({
  
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  // define other custom fixtures here
});

export { test };
export { expect } from "@playwright/test";