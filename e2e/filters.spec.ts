import { test, expect } from '@playwright/test';

test.describe('Infrastructure Control Center - Filter Pipeline', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
  });

  test('should update URL parameters and filter table entries when region changes', async ({ page }) => {
    const regionSelect = page.locator('select').first();
    await expect(regionSelect).toBeVisible();
    
    // 1. Altera a região para Porto
    await regionSelect.selectOption('Porto');

    // 2. Confirma a URL
    await expect(page).toHaveURL(/.*region=Porto/, { timeout: 5000 });

    // 3. Em vez de procurar o erro, valida que o dispositivo do Porto está visível
    const deviceRow = page.getByText('MAN Fleet Tracker PT-04');
    await expect(deviceRow).toBeVisible({ timeout: 5000 });
  });
});