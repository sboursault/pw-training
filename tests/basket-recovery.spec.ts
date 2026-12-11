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
  loginPage,
  homePage,
  productPage,
}) => {
  await loginPage.login(email, password);
  await homePage.expectLoggedIn(email);
  await productPage.clearBasket();
  await productPage.goto(productSlug);
  await productPage.addToBasket();

  await homePage.logout(email);
  await productPage.expectEmtpyBasket();

  await loginPage.goto();
  await loginPage.login(email, password);
  await homePage.expectLoggedIn(email);
  await productPage.expectBasketCount(1);
});

test('merges the guest basket with the account basket after logging in', async ({
  loginPage,
  homePage,
  productPage,
}) => {
  await loginPage.login(email, password);
  await homePage.expectLoggedIn(email);
  await productPage.clearBasket();
  await productPage.goto(productSlug);
  await productPage.addToBasket();

  await homePage.logout(email);
  await productPage.expectEmtpyBasket();

  await productPage.goto(secondProductSlug);
  await productPage.addToBasket();

  await loginPage.goto();
  await loginPage.login(email, password);
  await homePage.expectLoggedIn(email);
  await productPage.expectBasketCount(2);
});
