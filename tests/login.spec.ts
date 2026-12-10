import { test, expect } from '../support/fixtures';

test.beforeAll(async () => {
  // register account
})

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
})

test('login success', async ({ loginPage, homePage }) => {
  await loginPage.expectLoaded();

  await loginPage.login('tom@test.test', 'tom@test.test');

  await homePage.expectLoggedIn('tom@test.test');
});

