import {test,expect} from '@playwright/test';

test('open OrangeHRM', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await expect(page.getByRole('button',{name : 'Login'})).toBeVisible();
});

test('login to OrangeHRM', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', {name : 'Login'}).click();

    //await expect(page.locator('.oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module')).toHaveText('Dashboard');
    await expect(page.getByRole('heading', {name : 'Dashboard'})).toBeVisible();
});
