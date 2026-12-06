import { test, expect } from '@playwright/test';
import { typeuiTerminal } from '../../packages/blocks/src/typeui-terminal/catalog.mjs';

const preview = async (page, slug) => {
  await page.goto('/typeui-terminal/' + slug + '/');
  return page.locator('[data-typeui-preview]');
};

test('the code-ready terminal catalog has all references, screenshots and copy controls', async ({page, request}) => {
  const response = await request.get('/ui-catalog.json');
  expect(response.ok()).toBeTruthy();
  const { directories } = await response.json();
  const directory = directories.find(({id}) => id === 'typeui-terminal');
  expect(directory).toMatchObject({count:101,copyCount:101,screenshotCount:101});
  expect(directory.sections.map(({label})=>label)).toEqual(['Application','Data Display','Feedback','Input','Layout','Navigation']);
  await page.goto('/catalog/typeui-terminal/');
  await expect(page.getByRole('link', {name:'Public reference',exact:true})).toHaveCount(101);
  await expect(page.locator('[data-catalog-code]')).toHaveCount(101);
  await page.getByText('Copy code for Weather Dashboard',{exact:true}).click();
  await expect(page.locator('#code-weather-dashboard')).toContainText('src/components/tui/typeui/weather-dashboard.astro');
  await expect(page.locator('#code-weather-dashboard')).toContainText('src/components/tui/line-chart.astro');
  await expect(page.locator('#code-weather-dashboard img')).toHaveJSProperty('complete',true);
});

test('new native recipes render at a narrow width without horizontal document overflow or page errors', async ({page}) => {
  test.setTimeout(60000);
  await page.setViewportSize({width:360,height:720});
  const errors = [];
  page.on('pageerror',e => errors.push(e.message));
  for (const item of typeuiTerminal.filter(({recipe})=>recipe)) {
    const panel = await preview(page,item.slug);
    await expect(panel, item.slug).toBeVisible();
    expect(await panel.innerText(), item.slug).not.toBe('');
    expect(await page.evaluate(() => document.documentElement.scrollWidth),item.slug).toBeLessThanOrEqual(360);
  }
  expect(errors).toEqual([]);
});

test('settings, file picker and permission review use local draft state', async ({page}) => {
  const settings = await preview(page,'settings-form');
  await settings.getByLabel('Workspace name').fill('Field desk');
  await settings.getByRole('button',{name:'Save settings'}).click();
  await expect(settings.getByRole('status')).toContainText('Field desk');
  const picker = await preview(page,'file-picker');
  await picker.getByRole('searchbox').fill('catalog');
  await expect(picker.getByRole('radio')).toHaveCount(1);
  await picker.getByRole('radio').check();
  await picker.getByRole('button',{name:'Select file'}).click();
  await expect(picker.getByRole('status')).toContainText('docs/catalog.md');
  const permissions = await preview(page,'permission-selector');
  await permissions.getByLabel('Review changes').check();
  await permissions.getByRole('button',{name:'Review permissions'}).click();
  const dialog = permissions.getByRole('dialog');
  await expect(dialog.getByRole('button',{name:'Cancel'})).toBeFocused();
  await dialog.getByRole('button',{name:'Apply',exact:true}).click();
  await expect(permissions.getByRole('status')).toContainText('Review changes');
});

test('the hex viewer, reports and charts expose precise values', async ({page}) => {
  const hex = await preview(page,'hex-viewer');
  await hex.getByRole('searchbox').fill('51');
  await expect(hex.getByRole('status')).toContainText('1 row');
  await hex.getByRole('searchbox').fill('no-such-text');
  await expect(hex.getByRole('status')).toContainText('0 rows');
  const bars = await preview(page,'grouped-horizontal-bar-chart');
  await bars.getByRole('button',{name:'Review, Previous release: 21 runs'}).click();
  await expect(bars.getByRole('status')).toHaveText('Review / Previous release: 21 runs');
  const weather = await preview(page,'weather-dashboard');
  await weather.getByRole('combobox').selectOption({label:'Tue'});
  await expect(weather.getByText('Showers')).toBeVisible();
  await expect(weather.getByText('Overcast')).toBeHidden();
  const traffic = await preview(page,'traffic-dashboard');
  await traffic.getByRole('combobox').selectOption({label:'30 days'});
  await expect(traffic.getByText('32,218')).toBeVisible();
  await expect(traffic.getByText('8,624')).toBeHidden();
});

test('dialog cancel restores focus and staged sequences can stop and finish', async ({page}) => {
  const confirm = await preview(page,'confirm-dialog');
  const opener = confirm.getByRole('button',{ name:'Discard draft' });
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = confirm.getByRole('dialog');
  await expect(dialog.getByRole('button',{name:'Cancel'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(confirm.getByRole('status')).toContainText('Cancelled');
  const seq = await preview(page,'task-runner');
  await seq.getByRole('button',{name:'Run tasks'}).click();
  await seq.getByRole('button',{name:'Cancel'}).click();
  await expect(seq.getByRole('status')).toHaveText('Queue stopped.');
  await seq.getByRole('button',{name:'Run tasks'}).click();
  await expect(seq.getByRole('status')).toHaveText('All sample tasks completed.');
  const progress = await preview(page,'segmented-progress');
  await progress.getByRole('slider').focus();
  await page.keyboard.press('End');
  await expect(progress.getByRole('progressbar')).toHaveAttribute('aria-valuenow','12');
});

test('application controls mutate only their local fixtures', async ({page}) => {
  const git = await preview(page,'git-status');
  await git.getByRole('button',{name:'Stage src/theme.css',exact:true}).click();
  await expect(git.getByRole('status')).toHaveText('2 staged');
  const sql = await preview(page,'sql-client');
  await sql.getByLabel('SQL query').fill("SELECT * FROM services WHERE status = 'healthy' LIMIT 2;");
  await sql.getByRole('button',{name:'Run query'}).click();
  await expect(sql.getByRole('status')).toContainText('2 rows');
  await sql.getByLabel('SQL query').fill('DROP TABLE services;');
  await sql.getByRole('button',{name:'Run query'}).click();
  await expect(sql.getByRole('status')).toContainText('Unsupported sample query');
  const rebase = await preview(page,'interactive-rebase');
  await rebase.getByRole('button',{name:'Move 7b21ce4 up'}).click();
  await rebase.getByRole('button',{name:'Preview todo'}).click();
  await expect(rebase.getByRole('status')).toHaveText(/^pick 7b21ce4\s+pick 4e9a012/);
  const monitor = await preview(page,'process-monitor');
  await monitor.getByRole('button',{name:'Stop sample edge-router'}).click();
  await monitor.getByRole('dialog').getByRole('button',{name:'Stop sample',exact:true}).click();
  await expect(monitor.getByRole('status')).toHaveText('3 running');
});

test('checking release gates and replaying sessions are reversible local workflows', async ({page}) => {
  const release = await preview(page,'release-flow');
  for (const stage of ['Build','Review','Promote']) {
    const group = release.getByRole('group',{name:stage+' checks'});
    for (const checkbox of await group.getByRole('checkbox').all()) await checkbox.check();
    await release.getByRole('button',{name:'Complete stage'}).click();
  }
  await expect(release.getByRole('status')).toHaveText('Dry-run release completed. Nothing deployed.');
  await release.getByRole('button',{name:'Back'}).click();
  await expect(release.getByRole('group',{name:'Promote checks'})).toBeVisible();
  const session = await preview(page,'event-session');
  await session.getByRole('combobox').selectOption({label:'Failures'});
  await expect(session.getByText('catalog:started',{exact:false})).toBeHidden();
  await session.getByRole('button',{name:'Replay events'}).click();
  await expect(session.getByRole('status')).toHaveText('Replay complete · 1 entries.');
  const onboard = await preview(page,'conversational-onboarding');
  for (const answer of ['Terminal Lab','Console','Builds']) {
    await onboard.getByLabel('Your reply').fill(answer);
    await onboard.getByRole('button',{name:'Send reply'}).click();
  }
  await expect(onboard.getByRole('status')).toHaveText('Sample setup complete. No workspace created.');
  await onboard.getByRole('button',{name:'Start over'}).click();
  await expect(onboard.getByLabel('Your reply')).toBeEnabled();
});

test('workspace search, step navigation, and local inspectors retain native controls', async ({page}) => {
  const workspaces = await preview(page,'workspace-switcher');
  await workspaces.getByRole('searchbox').fill('editor');
  await expect(workspaces.getByRole('button')).toHaveCount(1);
  await workspaces.getByRole('button',{name:'Release Desk Editor'}).click();
  await expect(workspaces.getByRole('status')).toHaveText('Active · Release Desk');
  const stepper = await preview(page,'stepper');
  await stepper.getByRole('button',{name:'Next'}).click();
  await expect(stepper.locator('[aria-current="step"]')).toHaveText('2 / Permissions');
  const diff = await preview(page,'diff-viewer');
  await diff.getByRole('combobox').selectOption({label:'Side by side'});
  await expect(diff.getByText('Before',{exact:true})).toBeVisible();
  await expect(diff.getByText('Unified patch',{exact:true})).toBeHidden();
  const api = await preview(page,'api-inspector');
  await api.getByRole('combobox').selectOption({label:'GET /api/missing'});
  await api.getByRole('button',{name:'Inspect response'}).click();
  await expect(api.getByRole('status')).toHaveText('404 Not Found · 9 ms');
});
