import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { cases, runCase } from '../demo/run-case.mjs';

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });
const checked = row => row.visible.filter(record => record.checked).map(record => record.id);

test('a sort keeps the original ID even when the old position is occupied', async () => {
  const broken = await runCase(browser, 'broken', cases.sort);
  const fixed = await runCase(browser, 'fixed', cases.sort);
  assert.deepEqual(broken[1].targets, ['doc-205']);
  assert.equal(broken[1].summary, fixed[1].summary);
  assert.deepEqual(fixed[1].targets, ['doc-101']);
  assert.deepEqual(checked(fixed[1]), ['doc-101']);
});

test('selecting on two pages keeps both IDs and only checks the visible selection', async () => {
  const result = await runCase(browser, 'fixed', cases.pagination);
  assert.equal(result[1].page, 'Page 2');
  assert.deepEqual(checked(result[1]), []);
  assert.deepEqual(result[1].targets, ['doc-101']);
  assert.equal(result[1].summary, '1 selected, 1 hidden');
  assert.deepEqual(checked(result[2]), ['doc-710']);
  assert.deepEqual(checked(result[3]), ['doc-101']);
  assert.deepEqual(result[3].targets, ['doc-101', 'doc-710']);
  assert.equal(result[3].summary, '2 selected, 1 hidden');
});

test('filtering does not give the duplicate label the hidden record selection', async () => {
  const broken = await runCase(browser, 'broken', cases.filter);
  const fixed = await runCase(browser, 'fixed', cases.filter);
  assert.deepEqual(broken[1].targets, ['doc-502']);
  assert.deepEqual(checked(fixed[1]), []);
  assert.equal(fixed[1].summary, '1 selected, 1 hidden');
  assert.deepEqual(fixed[1].targets, ['doc-101']);
  assert.deepEqual(checked(fixed[2]), ['doc-101']);
});

test('empty views preserve targets until selection is explicitly cleared', async () => {
  const result = await runCase(browser, 'fixed', cases.empty);
  assert.deepEqual(result[1].visible, []);
  assert.deepEqual(result[1].targets, ['doc-101']);
  assert.equal(result[1].summary, '1 selected, 1 hidden');
  assert.deepEqual(result[2].targets, []);
  assert.deepEqual(checked(result[3]), []);
  assert.equal(result[3].summary, '0 selected, 0 hidden');
});
