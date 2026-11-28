import { chromium } from 'playwright';
import { cases, runCase } from './run-case.mjs';

const browser = await chromium.launch();
try {
  const runs = [];
  for (const name of ['sort', 'filter']) {
    for (const mode of ['broken', 'fixed']) {
      runs.push({ name, mode, states: await runCase(browser, mode, cases[name]) });
    }
  }
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ synthetic: true, runs }, null, 2));
  } else {
    console.log('Synthetic document selection in Chromium');
    for (const run of runs) {
      console.log(run.name + ' / ' + run.mode);
      for (const state of run.states) {
        const checked = state.visible.filter(row => row.checked).map(row => row.id);
        console.log('  ' + state.value + ' | ' + state.summary
          + ' | checked=' + checked.join(',') + ' | targets=' + state.targets.join(','));
      }
    }
  }
} finally {
  await browser.close();
}
