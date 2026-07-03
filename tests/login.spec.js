import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/login'

const LoginData = [
    {
        username: 'tomsmith',
        password: 'SuperSecretPassword!',
        expected: 'You logged into a secure area!'
    },
    {
        username: 'test123',
        password: 'SuperSecretPassword!',
        expected: 'Your username is invalid!'
    },
    {
        username: 'tomsmith',
        password: 'test123!',
        expected: 'Your password is invalid!'
    }
];

LoginData.forEach((data, index) => {
    test(`Login test #${index + 1} for ${data.username}`, async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.gotoLoginPage();
        await loginPage.login(data.username, data.password);

        const message = await loginPage.getFlashMessage();
        expect(message).toContain(data.expected);

        // await page.goto('https://the-internet.herokuapp.com/login');
        // await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
        // await page.getByRole('textbox', { name: 'Username' }).click();
        // await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
        // await page.getByRole('textbox', { name: 'Password' }).click();
        // await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
        // await page.getByRole('button', { name: ' Login' }).click();
    });
});