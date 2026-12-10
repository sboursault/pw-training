import { test, expect } from '@playwright/test';

test('add a product to the cart', async ({ page }) => {
  await page.goto('/catalogue/the-hitchhikers-guide-to-the-galaxy_4/');
  
  // verifier panier vide 
  await page.getByRole('button', { name: ' Panier' }).click();
  await expect(page.getByText('Votre panier est vide')).toBeVisible();

  // ajout au panier
  await page.getByRole('button', { name: 'Ajouter au panier' }).click();

  // verifier panier mis à jour
  const banner = page.getByRole('banner');
  const cartButton = banner.getByRole('button', { name: 'Panier' });
  await expect(cartButton).toContainText('(1)');
});