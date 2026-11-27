import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { validUser, invalidPasswordUser } from '../../data/users';

test.describe('Login', () => {
  test('login berhasil dengan akun valid', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('login gagal dengan password salah menampilkan pesan error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(invalidPasswordUser.username, invalidPasswordUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});