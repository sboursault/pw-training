import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
  // register account
})

test.beforeEach(async ({ page }) => {
  await page.goto('/accounts/login/');
})

test('login success', async ({ page }) => {

  // -> Je ne suis pas connecté - la page de login est affichée
  await expect(page.getByRole('heading', { name: 'Connexion' })).toBeVisible();

  // Saisir login et mot de passe
  await page.getByRole('textbox', { name: 'Adresse électronique *' }).fill('tom@test.test');
  await page.getByRole('textbox', { name: 'Mot de passe *' }).fill('tom@test.test');
  await page.getByRole('button', { name: 'Connexion' }).click();

  // -> Je suis redirigé vers la page d'accueil
  await expect(page.getByRole('heading', { name: 'Tous les produits' })).toBeVisible();
  await expect(page.getByText('Bienvenue')).toBeVisible();

  // -> L'adresse email doit apparaître en haut de la page
  await expect(page.getByRole('button', { name: ' tom@test.test' })).toBeVisible();
});



test('login fail', async ({ page }) => 

  // ...
});