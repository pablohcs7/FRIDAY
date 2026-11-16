import { test, expect } from '@playwright/test';

test('W-01: styled HTML is usable before JavaScript', async ({ request, browser }) => {
  const response = await request.get('/');
  const html = await response.text();
  expect(response.status()).toBe(200);
  expect(html).toContain('Inventário da oficina');
  expect(html).toContain('Nenhum item por aqui');
  expect(html).toContain('data-styled');
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Inventário da oficina' })).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(242, 243, 237)');
  await expect(page.getByTestId('inventory-shell')).toHaveCSS('max-width', '1120px');
  await context.close();
});

test('W-02/W-07: hydration, route navigation and current desktop render', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Novo item', exact: true })).toHaveCSS('background-color', 'rgb(39, 90, 83)');
  await page.screenshot({ path: testInfo.outputPath('desktop-empty.png'), fullPage: true });
  await page.getByRole('link', { name: 'Guia da fixture' }).click();
  await expect(page.getByRole('heading', { name: 'Guia da fixture' })).toBeVisible();
  await page.getByRole('link', { name: 'Voltar ao inventário' }).click();
  await expect(page.getByRole('heading', { name: 'Inventário da oficina' })).toBeVisible();
  await page.getByRole('button', { name: 'Novo item', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(errors).toEqual([]);
});

test('W-03/W-05: themed portal, focus trap, blur errors and defaults/reset', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Novo item', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Fechar formulário' })).toBeVisible();
  await expect(page.getByTestId('inventory-shell').getByRole('dialog')).toHaveCount(0);
  await expect(dialog).toHaveCSS('border-top-color', 'rgb(220, 227, 217)');
  const name = page.getByLabel('Nome do item', { exact: false });
  await name.fill('a');
  await name.press('Tab');
  await expect(page.getByText('Informe pelo menos 2 caracteres.')).toBeVisible();
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(name).toBeFocused();
  await name.press('Shift+Tab');
  expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  await page.getByLabel('Quantidade', { exact: false }).fill('9');
  await page.getByLabel('Disponibilidade').selectOption('maintenance');
  await page.getByRole('button', { name: 'Limpar campos' }).click();
  await expect(name).toHaveValue('');
  await expect(page.getByLabel('Quantidade', { exact: false })).toHaveValue('');
  await expect(page.getByLabel('Disponibilidade')).toHaveValue('available');
  await expect(page.getByText('Informe pelo menos 2 caracteres.')).not.toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('W-04/W-05: form payload converts blank to null and renders explicit status', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo item', exact: true }).click();
  await page.getByLabel('Nome do item', { exact: false }).fill('  Serra  ');
  await page.getByLabel('Disponibilidade').selectOption('maintenance');
  const sent = page.waitForRequest((request) => request.url().endsWith('/api/items') && request.method() === 'POST');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  expect((await sent).postDataJSON()).toEqual({ name: 'Serra', quantity: null, status: 'maintenance' });
  await expect(page.getByRole('status')).toHaveText('Item adicionado nesta sessão.');
  const row = page.getByRole('row').filter({ hasText: 'Serra' });
  await expect(row).toContainText('Não informada');
  await expect(row).toContainText('Em manutenção');
  await page.screenshot({ path: testInfo.outputPath('desktop-success.png'), fullPage: true });
});

test('W-04: numeric control rejects negative/fractional, then accepts zero', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo item', exact: true }).click();
  await page.getByLabel('Nome do item', { exact: false }).fill('Lima');
  const quantity = page.getByLabel('Quantidade', { exact: false });
  await quantity.fill('-1');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(page.getByText('A quantidade não pode ser negativa.')).toBeVisible();
  await quantity.fill('1.5');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(page.getByText('Use uma quantidade inteira.')).toBeVisible();
  await quantity.fill('0');
  await page.getByLabel('Disponibilidade').selectOption('maintenance');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: 'Lima' });
  await expect(row.getByRole('cell', { name: '0', exact: true })).toBeVisible();
  await expect(row).toContainText('Em manutenção');
});

test('W-06: pending submit prevents duplicates and modal dismissal', async ({ page }) => {
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route('**/api/items', async (route) => { await gate; await route.continue(); });
  await page.goto('/');
  await page.getByRole('button', { name: 'Novo item', exact: true }).click();
  await page.getByLabel('Nome do item', { exact: false }).fill('Furadeira');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Adicionar item', exact: true })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Cancelar' })).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeVisible();
  release();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('row').filter({ hasText: 'Furadeira' })).toHaveCount(1);
});

test('W-06/W-07: mobile network failure retains values, retry uses real endpoint', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/api/items', (route) => route.abort('failed'));
  await page.goto('/');
  await page.screenshot({ path: testInfo.outputPath('mobile-empty.png'), fullPage: true });
  await page.getByRole('button', { name: 'Novo item', exact: true }).click();
  await page.getByLabel('Nome do item', { exact: false }).fill('Chave de boca');
  await page.getByLabel('Quantidade', { exact: false }).fill('2');
  await page.getByLabel('Disponibilidade').selectOption('maintenance');
  await page.screenshot({ path: testInfo.outputPath('mobile-modal.png'), fullPage: true });
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Seus dados foram mantidos');
  await expect(page.getByLabel('Nome do item', { exact: false })).toHaveValue('Chave de boca');
  await expect(page.getByLabel('Quantidade', { exact: false })).toHaveValue('2');
  await expect(page.getByLabel('Disponibilidade')).toHaveValue('maintenance');
  await page.screenshot({ path: testInfo.outputPath('mobile-error.png'), fullPage: true });
  await page.unroute('**/api/items');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(page.getByRole('row').filter({ hasText: 'Chave de boca' })).toContainText('Em manutenção');
  const scroll = page.getByRole('region', { name: 'Tabela rolável dos itens' });
  await scroll.focus();
  await scroll.press('ArrowRight');
  await expect.poll(() => scroll.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await scroll.hover();
  await page.mouse.wheel(600, 0);
  await expect(page.getByRole('row').filter({ hasText: 'Chave de boca' }).getByText('Em manutenção')).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: testInfo.outputPath('mobile-success-scrolled.png'), fullPage: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
