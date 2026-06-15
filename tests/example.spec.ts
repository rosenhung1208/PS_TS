import { test, expect } from '@playwright/test';

test('has title', async ({ page, context }) => {

  // Tab 1: trang playwright
  const playwrightPage = page;
await page.goto('https://playwright.dev/');
await page.getByRole('button', { name: 'Search (Control+k)' }).click();
await page.getByRole('searchbox', { name: 'Search' }).fill('locators');
  // Expect a title "to contain" a substring.
 console.log('Tab 1 da go locators vào ô tìm kiếm');
  await expect(page).toHaveTitle(/Playwright/);

  //Tab 2 : trang anh tester hrm

console.log('Tab 2 da vào trang anh tester hrm');
const hrmPage = await context.newPage();
await hrmPage.goto('https://hrm.anhtester.com/');
await hrmPage.getByRole('textbox', { name: 'Your Username' }).click();
await hrmPage.getByRole('textbox', { name: 'Your Username' }).fill('admin_example');
await hrmPage.getByRole('textbox', { name: 'Enter Password' }).click();
await hrmPage.getByRole('textbox', { name: 'Enter Password' }).fill('passwrd_example');
console.log('Tab 2 da điền username và password');
console.log('back ve tab 1');
await playwrightPage.getByRole('searchbox', { name: 'Search' }).press('Enter');
console.log('Tab 1 dang cho ket qua xuat hien');

});


// echo "# PW_TS" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/meomew-auto/PW_TS.git
// git push -u origin main
