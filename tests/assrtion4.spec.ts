import test, { expect } from "@playwright/test";

test('assertion', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Assert heading is visible
  await expect(page.getByRole('heading', { name: 'Test Login' })).toBeVisible();

  // Enter username
  await page.getByRole('textbox', { name: 'Username' }).fill('student');

  await expect.soft(page.getByRole('textbox', { name: 'Username' }))
    .toHaveValue('student');

  const name = await page.getByRole('textbox', { name: 'Username' }).inputValue();
  console.log(name);

  // Enter password
  await page.getByLabel('Password').fill('Password123');

  await expect.soft(page.getByLabel('Password'))
    .toHaveValue('Password123');

  const password = await page.getByLabel('Password').inputValue();
  console.log(password);

  // Click login button
  await page.getByRole('button', { name: 'Submit' }).click();

  // Verify logged-in page
  await expect(page.getByRole('heading', { name: 'Logged In Successfully' }))
    .toBeVisible();

  await expect(page.getByText('Congratulations student. You successfully logged in!'))
    .toBeVisible();

  // Logout
  await page.getByRole('link', { name: 'Log out' }).click();

  // Verify back to login page
  await expect(page.getByRole('heading', { name: 'Test Login' }))
    .toBeVisible();

});