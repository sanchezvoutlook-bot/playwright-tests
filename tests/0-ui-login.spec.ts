import { test, expect, Page } from '@playwright/test';

test('login to Hyperskill with invalid and valid passwords', async ({ page }: { page: Page }) => {
  await page.goto('https://hyperskill.org/');
  const loginLink = page.locator(
    "//a[@href='https://hyperskill.org/login?next=/study-plan&utm_source=homepage']",
  );
  await expect(loginLink).toBeVisible();
  await loginLink.click();

  await page.locator("//input[@type='email']").fill('starcenkob799@gmail.com');
  await page.locator("//input[@type='password']").fill('Sanchez1337228148');
  await page.locator('//button[@data-testid]').click();
  await expect(page.locator("//div[@class='alert alert-danger']")).toHaveText(
    'Invalid email or/and password.',
  );

  await page.locator("//input[@type='email']").fill('starcenkob799@gmail.com');
  await page.locator("//input[@type='password']").fill('Sanchez13372281488');
  await page.locator('//button[@data-testid]').click();
  await expect(page.locator("//h5[contains(text(), 'Python Developer')]")).toHaveText(
    'Python Developer',
  );
});
