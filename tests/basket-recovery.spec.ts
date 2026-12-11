import { test } from '../support/fixtures';

test.describe.configure({ mode: 'serial' });

const email = 'tom@test.test';
const password = 'tom@test.test';
const productSlug = 'the-hitchhikers-guide-to-the-galaxy_4';
const secondProductSlug = 'snow-crash_1';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('recovers the account basket after logging in again', async ({
  workflow,
  homePage,
  productPage,
}) => {
  await workflow.login(email, password);
  await productPage.clearBasket();
  await productPage.goto(productSlug);
  await productPage.addToBasket();

  await homePage.logout(email);
  await productPage.expectEmtpyBasket();

  await workflow.login(email, password);
  await productPage.expectBasketCount(1);
});

test('merges the guest basket with the account basket after logging in', async ({
  workflow,
  homePage,
  productPage,
}) => {
  await workflow.login(email, password);
  await productPage.clearBasket();
  await productPage.goto(productSlug);
  await productPage.addToBasket();

  await homePage.logout(email);
  await productPage.expectEmtpyBasket();

  await productPage.goto(secondProductSlug);
  await productPage.addToBasket();

  await workflow.login(email, password);
  await productPage.expectBasketCount(2);
});
