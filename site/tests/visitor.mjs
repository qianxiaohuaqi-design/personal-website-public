// Run from site. Set PLAYWRIGHT_CORE_PATH to an installed playwright-core package.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { createServer, preview } from 'vite';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const evidence = process.env.VISITOR_EVIDENCE;
if (evidence) mkdirSync(evidence, { recursive: true });
const capture = (page, name) => evidence && page.screenshot({ path: `${evidence}/${name}.png` });
const standalone = (name) => '/lab-apps/' + name + '-prototype/index.html';

async function mindclip(p, width) {
  await p.goto(standalone('watchtower-mcp'));
  await checkWidth(p, width, 'MindClip');
  const backup = await p.locator('#backupBtn').boundingBox();
  assert(backup.x + backup.width <= width);
  await p.locator(width < 860 ? '.compactModelLink' : '.navItem[data-view-target="model-config"]').click();
  const open = () => p.locator('#addModelConfigBtn').click();
  const field = (name) => p.locator('[name="' + name + '"]');
  const form = p.locator('#modelConfigForm');
  const row = form.locator('input[data-field="modelName"]').first();
  const card = (name) => p.locator('.modelConfigCard').filter({ hasText: name });
  const save = () => form.locator('[type="submit"]').click();
  const test = async () => {
    await p.locator('#testModelConfigBtn').click();
    await p.locator('#modelConfigTestStatus:is(.error,.ok)').waitFor();
  };
  const status = p.locator('#modelConfigTestStatus');
  const requests = [];
  p.on('request', (r) => {
    if (['xhr', 'fetch'].includes(r.resourceType())) requests.push(r.method());
  });
  await open();
  await field('configName').fill('访客试用');
  await field('configBaseUrl').fill('https://example.invalid/v1');
  await row.fill('unknown-visitor-model');
  await test();
  assert.match(await status.innerText(), /仅支持示例|不在示例/);
  await save();
  await p.locator('#modelConfigStatus').filter({ hasText: /示例/ }).waitFor();
  assert.match(await p.locator('#modelConfigStatus').innerText(), /示例/);
  assert.equal(await field('configApiKeyEnv').isEditable(), false);
  await field('configBaseUrl').clear();
  await test();
  assert.match(await status.innerText(), /不在示例/);
  await row.clear();
  await p.locator('#fetchModelListBtn').click();
  await p
    .locator('#modelConfigStatus')
    .filter({ hasText: /已载入示例/ })
    .waitFor();
  assert.equal(await row.inputValue(), 'deepseek-chat');
  await test();
  assert.match(await status.innerText(), /模拟通过/);
  await status.scrollIntoViewIfNeeded();
  assert(
    await p.locator('#modelConfigModal .modalPanel').evaluate((el) => el.scrollWidth <= el.clientWidth + 1)
  );
  await capture(p, 'MindClip-示例-' + width);
  await save();
  await card('访客试用').waitFor();
  await card('访客试用').getByText('编辑').click();
  await field('configName').fill('访客改名');
  await save();
  await card('访客改名').waitFor();
  assert.equal(await card('访客试用').count(), 0);
  p.on('dialog', (d) => d.accept());
  await card('访客改名').getByText('删除').click();
  await card('访客改名').waitFor({ state: 'detached' });
  assert.equal(requests.length, 0);
  await open();
  await field('configName').fill('仅这次可见');
  await p.locator('#fetchModelListBtn').click();
  await save();
  await card('仅这次可见').waitFor();
  await p.reload();
  await p.locator(width < 860 ? '.compactModelLink' : '.navItem[data-view-target="model-config"]').click();
  await card('DeepSeek-V3').waitFor();
  assert.equal(await card('仅这次可见').count(), 0);
}

async function checkWidth(p, width, name) {
  await p.evaluate(() => document.fonts.ready);
  await capture(p, name + '-' + width);
  const dims = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert.equal(dims[0], dims[1], name + ' 页面宽度 ' + dims.join('/'));
}
async function voice(p, width) {
  await p.goto(standalone('ai-voice-assistant'));
  await checkWidth(p, width, '语汐');
  const mute = await p.locator('#muteBtn').boundingBox();
  assert(mute.x + mute.width <= width);
  const open = async () => {
    if (width < 769 && !(await p.locator('#sidebar').evaluate((el) => el.getBoundingClientRect().x >= 0)))
      await p.getByLabel('打开侧栏').click();
    await p.locator('#accountTrigger').click();
    await p.getByText('系统设置', { exact: true }).first().click();
    await p.locator('#setModel').waitFor();
  };
  await open();
  await checkWidth(p, width, '语汐设置');
  assert.equal(await p.locator('#setApiKey').isEditable(), false);
  assert.equal(await p.locator('#setBaseUrl').isEditable(), false);
  const other = await p.locator('#setModel option:not(:checked)').first().getAttribute('value');
  await p.locator('#setModel').selectOption(other);
  await p.getByText('保存设置（演示）').click();
  await p.locator('#overlay').waitFor({ state: 'hidden' });
  await open();
  assert.equal(await p.locator('#setModel').inputValue(), other);
  await p.reload();
  await open();
  assert.notEqual(await p.locator('#setModel').inputValue(), other);
}

async function search(p, width) {
  await p.goto('/works');
  await p.getByText('LOADING EXPERIENCE', { exact: true }).waitFor({ state: 'hidden' });
  const dialog = p.getByRole('dialog');
  const open = async () => {
    await p.keyboard.press('/');
    await dialog.locator('input').waitFor();
  };
  const lookup = async (term, expected, select = true) => {
    if (!(await dialog.isVisible())) await open();
    await dialog.locator('input').fill(term);
    const top = dialog.locator('li').first();
    await top.waitFor({ timeout: 2000 });
    assert((await top.innerText()).includes(expected), term + ' first result: ' + (await top.innerText()));
    if (select) {
      await dialog.locator('input').press('Enter');
      await dialog.waitFor({ state: 'hidden' });
    }
  };
  for (const [q, title] of [
    ['G01', '小陶屋'],
    ['g02', '你画我猜'],
    ['G03', '拾花'],
    ['G04', '潮汐试验场'],
    ['拾花', 'G03'],
    ['你画我猜', 'G02'],
    ['cv', '简历']
  ])
    await lookup(q, title, false);
  await lookup('R05', 'R05');
  const expanded = (id) => p.locator('#' + id + ' button[aria-expanded="true"]').waitFor({ timeout: 2200 });
  await expanded('R05');
  await lookup('R02', 'R02');
  await expanded('R02');
  await p.reload();
  await expanded('R02');
  await capture(p, '论文定位-' + width);
  await lookup('悉尼蓝花楹街角', '悉尼蓝花楹街角');
  const gallery = p.locator('#threejs-collection');
  const room = (title) => gallery.locator('h3').filter({ hasText: title }).waitFor({ timeout: 2500 });
  await room('悉尼蓝花楹街角');
  await lookup('蓝花楹车站', '蓝花楹车站');
  await room('蓝花楹车站');
  await p.reload();
  await room('蓝花楹车站');
  await p.waitForTimeout(1200);
  assert(Math.abs((await gallery.boundingBox()).y) < 200);
  await capture(p, '展室定位-' + width);
  await lookup('CV', '简历');
  await p.waitForURL('**/about');
  await p.locator('footer a[href^="/about"]').click();
  await p.waitForTimeout(1100);
  const github = await p.locator('a').filter({ hasText: 'GitHub 主页' }).first().boundingBox();
  assert(github.y >= 0 && github.y < 844);
}
async function course(p) {
  await p.goto('/lab-apps/shujian-courseware/3d-pyramid/index.html');
  const next = p.locator('#next-btn');
  for (let i = 0; i < 3; i++) await next.click();
  assert.match(await next.innerText(), /重看|再看|第一步/);
  await next.click();
  assert.match(await p.locator('#step-indicator').innerText(), /1.*4/);
}

async function keyboard(p) {
  await p.goto('/research');
  await p.getByText('LOADING EXPERIENCE', { exact: true }).waitFor({ state: 'hidden' });
  const dialog = p.getByRole('dialog');
  await p.keyboard.press('/');
  await dialog.locator('input').fill('R04');
  await dialog.locator('input').press('Enter');
  await p.locator('#R04 button[aria-expanded="true"]').waitFor();
  await p.waitForTimeout(1550);
  const y = (await p.locator('#R04').boundingBox()).y;
  assert(y >= 68 && y < 300, 'paper heading position ' + y);
  await p.keyboard.press('/');
  const term = dialog.locator('input');
  await term.fill('C04');
  await term.press('Tab');
  await p.keyboard.press('Enter');
  await dialog.waitFor({ state: 'hidden' });
  assert.equal(new URL(p.url()).hash, '#R04');
  await p.keyboard.press('/');
  await term.fill('C04');
  await term.press('Tab');
  await p.keyboard.press('Tab');
  await p.keyboard.press('Tab');
  await p.keyboard.press('Enter');
  await p.waitForURL('**/lab?room=songyin-villa#threejs-collection');
}

async function slider(p, width) {
  await p.goto('/lab-apps/shujian-courseware/2d-cycloid/index.html');
  const control = p.locator('#t-slider');
  await control.scrollIntoViewIfNeeded();
  const initial = await p.locator('#param-val').innerText();
  await control.press('ArrowRight');
  assert.notEqual(await p.locator('#param-val').innerText(), initial);
  const box = await control.boundingBox();
  const draw = await p.locator('#geometry-canvas').boundingBox();
  assert(draw.y > box.y && draw.y - box.y < 260, 'gap: ' + (draw.y - box.y));
  await control.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().y + scrollY - 60));
  await p.waitForTimeout(400);
  const board = await p.locator('#geometry-canvas').boundingBox();
  assert(board.y + board.height < 844);
  await checkWidth(p, width, '摆线控件');
}

async function games(p) {
  const hub = process.env.VISITOR_HUB;
  if (!hub || new URL(hub).hostname !== '127.0.0.1')
    throw Error('Set VISITOR_HUB to a local copy of the public hub');
  await p.route('https://play.reina.wiki/**', (route) => {
    const url = new URL(route.request().url());
    return route.fulfill({
      status: 302,
      headers: { location: new URL(url.pathname + url.search, hub).href }
    });
  });
  for (const [id, game] of Object.entries({ G01: 'ceramics', G02: 'draw', G03: 'hana', G04: 'tidal' })) {
    await p.goto('/works');
    await p.getByText('LOADING EXPERIENCE', { exact: true }).waitFor({ state: 'hidden' });
    await p.keyboard.press('/');
    const input = p.getByRole('dialog').locator('input');
    await input.fill(id);
    await input.press('Enter');
    await p.waitForURL(hub + '/?game=' + game);
    await p.locator('#cartCards .is-loaded[data-game="' + game + '"]').waitFor({ state: 'attached' });
    await p.waitForTimeout(1200);
    assert.equal(await p.locator('#cartCards .is-loaded').getAttribute('data-game'), game);
    await capture(p, '游戏入口-' + id);
  }
}
async function works(p, width) {
  await p.goto('/');
  await p.getByText('LOADING EXPERIENCE', { exact: true }).waitFor({ state: 'hidden' });
  if (width < 640) await p.locator('header button[aria-label]').last().click();
  await p.locator('header a[href="/works"]:visible').first().click();
  await p.waitForURL('**/works');
  const details = p.getByText('了解详情', { exact: true });
  await details.nth(7).waitFor();
  assert.equal(await details.count(), 8);
  assert.equal(await p.getByText('免登录试玩 3D 课件', { exact: true }).count(), 1);
  const notes = ['学生可自行注册', '方案', 'Windows', '私有部署', '班级码', '微信', '密钥', '密钥'];
  for (let i = 0; i < 8; i++) {
    const link = details.nth(i).locator('..');
    const path = await link.getAttribute('href');
    await link.click();
    await p.waitForURL('**' + path);
    await p.locator('h1').waitFor();
    const body = await p.locator('body').innerText();
    assert(body.includes(notes[i]), path + ': ' + notes[i]);
    assert(!/真实短片待录制|一次性恢复码找回|公网在线体验|3 秒即可/.test(body), path);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
    if (path.endsWith('shujian-qisi')) {
      await capture(p, '数见入口-' + width);
      const popup = p.waitForEvent('popup');
      await p.getByText('免登录试玩 3D 课件', { exact: true }).click();
      const demo = await popup;
      await demo.locator('#next-btn').waitFor();
      await demo.close();
      assert.equal(
        await p.locator('a[href="https://shujian.reina.wiki/register"]').first().innerText(),
        '注册 / 登录'
      );
    }
    if (path.endsWith('digital-circuit-lab'))
      assert.equal(
        await p.locator('a[href="https://circuit.reina.wiki/"]').first().innerText(),
        '学生注册 / 登录'
      );
    if (path.endsWith('capswriter-offline')) {
      const release = p.getByText('前往 v2.6.2 发布页', { exact: true });
      assert(await release.isVisible());
      assert.equal(
        await release.locator('xpath=ancestor-or-self::a[1]').getAttribute('href'),
        'https://github.com/qianxiaohuaqi-design/CapsWriter-Offline/releases/tag/v2.6.2'
      );
      const popup = p.waitForEvent('popup');
      await p.locator('a[href*="/lab-apps/capswriter/index.html"]').first().click();
      const guide = await popup;
      const faq = guide.locator('details').filter({ hasText: 'v2.6.1 已保存 API 配置' });
      await faq.locator('summary').click();
      assert(await faq.locator('p').first().isVisible());
      assert.equal(
        (await guide.locator('#installer-sha').innerText()).trim(),
        'SHA-256: 9d0c9f862c8d6a6a2c1a0ce098e850cb2411fcf06be3a0a11f740a7c81f7276d'
      );
      assert.match(await faq.locator('p').first().innerText(), /升级到 v2\.6\.2/);
      const installer = guide.locator('a[href$="-Windows-x64-Setup.exe"]').first();
      assert.equal(
        await installer.getAttribute('href'),
        'https://github.com/qianxiaohuaqi-design/CapsWriter-Offline/releases/download/v2.6.2/CapsWriter-Offline-2.6.2-Windows-x64-Setup.exe'
      );
      await guide.close();
    }
    if (/watchtower-mcp|ai-voice-assistant/.test(path)) {
      const popup = p.waitForEvent('popup');
      await p.locator('a[href*="-prototype/index.html"]').first().click();
      const demo = await popup;
      await demo
        .locator(path.endsWith('watchtower-mcp') ? '#addModelConfigBtn' : '#accountTrigger')
        .waitFor({ state: 'attached' });
      await demo.close();
    }
    console.log('  detail', path);
    await p.goBack();
    await p.waitForURL('**/works');
    await details.nth(7).waitFor();
  }
}
const cases = [
  [keyboard, 1040],
  [works, 1280],
  [works, 390],
  [search, 1280],
  [search, 390],
  [course, 1280],
  [slider, 390],
  [mindclip, 1280],
  [mindclip, 390],
  [mindclip, 320],
  [voice, 390],
  [voice, 320],
  [voice, 1280]
];
if (process.env.VISITOR_HUB) cases.push([games, 1280]);
const filters = process.argv.slice(2).filter((x) => !x.startsWith('--'));
if (filters.some((name) => !cases.some(([test]) => test.name === name))) {
  throw new Error('Unknown test or missing VISITOR_HUB for the optional games test');
}

const opts = { host: '127.0.0.1', port: 0, open: false };
const server = process.argv.includes('--dev')
  ? await createServer({ server: { ...opts, hmr: false }, logLevel: 'error' }).then((s) => s.listen())
  : await preview({ preview: opts, logLevel: 'error' });
const baseURL = 'http://127.0.0.1:' + server.httpServer.address().port;
let browser;
try {
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome', headless: true });
  for (const [test, width] of cases) {
    if (filters.length && !filters.includes(test.name)) continue;
    const mobile = width < 640;
    const ctx = await browser.newContext({
      baseURL,
      locale: 'zh-CN',
      isMobile: mobile,
      hasTouch: mobile,
      viewport: { width, height: mobile ? 844 : width === 1040 ? 690 : 930 },
      reducedMotion: width === 1040 ? 'no-preference' : 'reduce'
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(9000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push([r.status(), new URL(r.url()).pathname]);
    });
    try {
      await test(page, width);
      assert.deepEqual(errors, []);
      console.log('PASS', test.name, width);
    } catch (e) {
      process.exitCode = 1;
      console.error(
        'FAIL',
        test.name,
        width,
        e.message.slice(0, 490),
        e.stack?.split('\n').filter((l) => l.includes('visitor.mjs'))[0],
        errors.slice(0, 3)
      );
    } finally {
      await ctx.close();
    }
  }
} finally {
  await browser?.close();
  await server.close();
}
