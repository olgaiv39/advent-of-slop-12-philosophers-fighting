const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require('playwright');

const site = process.env.PLAY_URL || 'http://127.0.0.1:4173/advent-of-slop-12-philosophers-fighting/';
const cases = ['free-will', 'faith', 'liberation', 'survival', 'charisma'];
const labels = {
  en: ['DUNE', 'Dune in 90 Seconds', 'Your Political Philosophy', 'English', 'Share'],
  pl: ['DIUNA', 'Diuna w 90 sekund', 'Twoja filozofia polityczna', 'Polski', 'Udostępnij'],
  ru: ['ДЮНА', '«Дюна» за 90 секунд', 'Ваша политическая философия', 'Русский', 'Поделиться'],
};

async function main() {
  const sources = ['world', 'debates', 'ui'];
  const catalogs = await Promise.all(sources.map(async name => {
    const file = await fs.readFile(`src/i18n/${name}.ts`, 'utf8');
    const rows = [...file.matchAll(/^  (\[.*\]),$/gm)].map(([, row]) => JSON.parse(row));
    assert(rows.length > 100, name);
    for (const [source, pl, ru] of rows) {
      assert(source && pl && ru, source);
      for (const value of [pl, ru]) {
        assert.deepEqual(value.match(/\{\w+\}/g)?.sort(), source.match(/\{\w+\}/g)?.sort(), source);
      }
    }
    return rows;
  }));
  for (const [index, name] of sources.slice(0, 2).entries()) {
    const source = await fs.readFile(`src/${name}.ts`, 'utf8');
    const keys = new Set(catalogs[index].map(row => row[0]));
    for (const [, value] of source.matchAll(/'([^'\n]*)'/g)) {
      if (!/^(?:https?:|\.\/|[a-z][a-z-]*$|[0-9]+$)/.test(value)) assert(keys.has(value), `Missing ${name} copy: ${value}`);
    }
  }

  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
  const errors = [];
  if (process.env.CAPTURE === '1') await fs.mkdir('qa-output', { recursive: true });
  const capture = async (page, name, fullPage = false) => {
    if (process.env.CAPTURE === '1') await page.screenshot({path: `qa-output/${name}.jpg`, quality: 87, fullPage});
  };
  const labelsFor = {
    pl: {atlas:'Imperium', genealogy:'Plan, który się nie powiódł', baron:'Baron Harkonnen', father:'Biologiczny ojciec Jessiki.', plan:'Planowana córka Atrydów', round:'Rekonstrukcje argumentów'},
    ru: {atlas:'Империя', genealogy:'План, который сорвался', baron:'Барон Харконнен', father:'Биологический отец Джессики.', plan:'Предполагавшаяся дочь Атрейдесов', round:'Реконструкция аргументов'},
  };
  try {
    for (const lang of ['en', 'pl', 'ru']) {
      const languageLabels = labelsFor[lang];
      const [cover, primer, report, nativeName, share] = labels[lang];
      const context = await browser.newContext({locale: `${lang}-${lang === 'en' ? 'US' : lang.toUpperCase()}`, viewport:{width:1440,height:900}, reducedMotion:'reduce'});
      const page = await context.newPage();
      page.setDefaultTimeout(7500);
      page.on('pageerror', err => errors.push(err.message));
      page.on('console', msg => {if (msg.type() === 'error') errors.push(msg.text());});
      const go = path => page.goto(site + '?lang=' + lang + '#/' + path);
      const heading = (name, level=1) => page.getByRole('heading', {name, level, exact:true}).waitFor();
      const bounds = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${lang} overflow at ${page.url()}`);
      await page.goto(site);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.locator('#chapter-title').getByText(cover,{exact:true}).waitFor();
      await capture(page,`${lang}-desktop`);
      await bounds();
      await page.getByRole('button',{name:share,exact:true}).click();
      const intent = new URL(await page.getByRole('link',{name:'X',exact:true}).getAttribute('href'));
      assert.equal(new URL(intent.searchParams.get('url')).searchParams.get('lang'), lang);
      assert.equal(intent.searchParams.get('text'), await page.title());
      await page.keyboard.press('Escape');
      await go('primer');
      await heading(primer);
      if (lang === 'en') {
        await page.setViewportSize({width:390,height:844});
        await go('');
        await capture(page,'en-mobile');
        await bounds();
        await context.close();
        continue;
      }

      await go('imperium');
      await heading(languageLabels.atlas);
      await page.locator('#relation-kind').selectOption('Economic dependency');
      assert.equal(await page.locator('.relation-list button').count(),2);
      await page.locator('#relation-kind').selectOption('All relationships');
      await page.locator('.follow').click();
      assert(await page.locator('line.hidden').count() > 0);
      await go('sisterhood');
      await heading(languageLabels.genealogy, 2);
      for (const level of ['0','1','2','3']) {
        await page.locator('#spoiler-level').selectOption(String(Math.min(Number(level),2)));
        await page.locator('#literature-spoilers').setChecked(level === '3');
        const relation = page.locator('.lineage-edge').filter({hasText:languageLabels.baron});
        assert.equal(await relation.count(), Number(level) >= 2 ? 1 : 0);
        if (Number(level) >= 2) {
          await relation.click();
          assert.equal(await page.locator('.lineage-note').innerText(),languageLabels.father);
        }
        assert.equal(await page.locator('.lineage-tabs [data-value=planned]').count(),level === '3' ? 1 : 0);
      }
      await page.locator('.lineage-tabs [data-value=planned]').click();
      await page.locator('.lineage-chart').getByText(languageLabels.plan,{exact:true}).waitFor();
      await capture(page,`${lang}-genealogy`,true);

      for (const id of cases) {
        await go(`debate/${id}`);
        await page.locator('[data-action=initial][data-value=a]').click();
        for (const choice of ['a','b','both']) {
          const content = await page.locator('.round-content .overline').innerText();
          assert(content.toLowerCase().includes(languageLabels.round.toLowerCase()), content);
          await page.locator(`[data-action=round-choice][data-value=${choice}]`).click();
          await page.locator('[data-action=next]').click();
        }
        await page.locator('[data-action=final][data-value=b]').click();
      }
      await go('report');
      await heading(report);
      assert.equal(await page.locator('.report-list .round-history li').count(),15);
      await page.evaluate(() => {
        window.reportCopy = [];
        const draw = CanvasRenderingContext2D.prototype.fillText;
        CanvasRenderingContext2D.prototype.fillText = function(text, ...rest) {
          window.reportCopy.push(text);
          return draw.call(this, text, ...rest);
        };
      });
      const downloading = page.waitForEvent('download');
      await page.locator('[data-action=download]').click();
      const download = await downloading;
      const bytes = await fs.readFile(await download.path());
      assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
      assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)],[1200,1380]);
      const copy = await page.evaluate(() => window.reportCopy);
      assert(copy.includes(report));
      assert(!copy.includes('Tensions across your choices'));
      await page.locator('[data-action=language][data-value=en]').click();
      assert.equal(new URL(page.url()).hash,'#/report');
      await heading(labels.en[2]);
      assert.equal(await page.locator('.report-list .round-history li').count(),15);
      assert.equal(await page.locator('#spoiler-level').inputValue(),'2');
      assert(await page.locator('#literature-spoilers').isChecked());
      await page.goto(site + '#/report');
      await heading(labels.en[2]);
      await page.locator('[data-action=language][data-value=' + lang + ']').click();
      await heading(report);
      assert.equal(await page.locator('[data-action=language][aria-pressed=true]').getAttribute('aria-label'),nativeName);

      await page.setViewportSize({width:390,height:844});
      await go('');
      await capture(page,`${lang}-mobile`);
      await bounds();
      await go('imperium');
      await heading(languageLabels.atlas);
      await bounds();
      const mapBounds = await page.locator('.map-node').evaluateAll(nodes => nodes.map(node => {
        const {left,right,top,bottom} = node.getBoundingClientRect();
        return {left,right,top,bottom,overflow: node.scrollWidth > node.clientWidth + 1};
      }));
      for (const [index,node] of mapBounds.entries()) {
        assert(!node.overflow, `${lang} map label ${index}`);
        assert(!mapBounds.slice(index+1).some(other => node.left < other.right && other.left < node.right && node.top < other.bottom && other.top < node.bottom), `${lang} overlapping map node ${index}`);
      }
      await go('debate/free-will');
      await bounds();
      await capture(page,`${lang}-mobile-debate`,true);
      await context.close();
    }
    assert.deepEqual(errors,[]);
    console.log('Catalog coverage, browser preference, sharing, spoilers, atlas, five debates, saved progress, layout and localized PNG exports passed.');
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
