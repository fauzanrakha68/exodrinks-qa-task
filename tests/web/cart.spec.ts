import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Keranjang', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('menambahkan satu produk menambah jumlah pada ikon keranjang', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const product = 'sauce-labs-backpack';

    // Kondisi awal: keranjang kosong, badge belum muncul
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addToCart(product);

    // Hasil utama: badge muncul dan bernilai 1
    await expect(inventoryPage.cartBadge).toHaveText('1');
    // Tombol berubah menjadi Remove
    await expect(inventoryPage.removeButton(product)).toBeVisible();

    // Bukti tambahan: produknya benar-benar ada di halaman keranjang
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('inventory-item')).toHaveCount(1);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  });
});