import { tablePage } from './table-page.mjs';

export async function runCase(browser, mode, steps) {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  try {
    await page.setContent(tablePage(mode));
    const result = [];
    for (const [action, value] of steps) {
      if (action === 'check') await page.getByRole('checkbox', { name: 'Select ' + value, exact: true }).check();
      if (action === 'button') await page.getByRole('button', { name: value, exact: true }).click();
      if (action === 'filter') await page.getByRole('combobox', { name: 'Region' }).selectOption(value);
      const visible = await page.locator('tbody tr').evaluateAll(rows => rows.map(row => ({
        id: row.dataset.recordId, checked: row.querySelector('input').checked,
      })));
      result.push({
        action, value, visible,
        page: await page.locator('#page').textContent(),
        summary: await page.getByRole('status').textContent(),
        targets: await page.getByRole('list', { name: 'Bulk action preview' }).getByRole('listitem').allTextContents(),
      });
    }
    return result;
  } finally {
    await page.close();
  }
}

export const cases = {
  sort: [['check', 'doc-101'], ['button', 'Sort by title']],
  pagination: [['check', 'doc-101'], ['button', 'Next page'], ['check', 'doc-710'], ['button', 'Previous page']],
  filter: [['check', 'doc-101'], ['filter', 'west'], ['filter', 'all']],
  empty: [['check', 'doc-101'], ['filter', 'empty'], ['button', 'Clear selection'], ['filter', 'all']],
};
