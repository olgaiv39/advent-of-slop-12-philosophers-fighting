const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require('playwright');

const site = process.env.PLAY_URL || 'http://127.0.0.1:4173/advent-of-slop-12-philosophers-fighting/';
const capture = process.env.CAPTURE === '1';
const options = { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' };
const cases = ['free-will', 'faith', 'liberation', 'survival', 'charisma'];

function pngSize(bytes) {
  assert.equal(bytes.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
  const errors = [];
  if (capture) await fs.mkdir('qa-output', { recursive: true });
  function watch(page) {
    page.setDefaultTimeout(7500);
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('response', r => { if (r.url().startsWith(site) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  }
  async function chapter(page, path, title) {
    await page.goto(site + '#/' + path);
    await page.getByRole('heading', { level: 1, name: title }).waitFor();
  }
  async function screenshot(page, name, fullPage = false) {
    if (capture) await page.screenshot({ path: `qa-output/${name}.jpg`, quality: 84, fullPage });
  }
  async function noOverflow(page) {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  async function selectLevel(page, value) {
    await page.locator('#spoiler-level').selectOption(String(Math.min(value,2)));
    await page.locator('#literature-spoilers').setChecked(value === 3);
  }

  try {
    const page = await browser.newPage(options);
    watch(page);
    await chapter(page, '', /The Architecture of Power/i);
    assert.equal(await page.locator('advent-badge').getAttribute('day'),'12');
    assert.equal(await page.locator('advent-badge').getAttribute('name'),'Philosophers fighting');
    await page.getByRole('button',{name:'Share',exact:true}).click();
    await page.getByRole('link',{name:/LinkedIn/}).waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.wordmark').click();
    await page.reload();
    await noOverflow(page);
    await screenshot(page,'desktop');

    await page.getByRole('link',{name:/Enter the Imperium/}).click();
    await page.getByRole('heading',{name:'The Imperium',exact:true}).waitFor();
    await page.getByRole('link',{name:/Read Dune in 90 Seconds/}).click();
    await page.getByRole('heading',{name:'Dune in 90 Seconds',exact:true}).waitFor();
    await page.getByText(/chart safe routes between stars/).waitFor();
    await noOverflow(page);
    await page.locator('.chapter-end').getByRole('link',{name:/The Imperium/}).click();
    await page.getByRole('heading',{level:1,name:'The Imperium',exact:true}).waitFor();
    assert.equal(await page.locator('.map-node').count(),14);
    await page.locator('[data-action=node][data-value=guild]').click();
    await page.getByRole('button',{name:/The route runs through spice/}).click();
    await page.getByText('Melange gives Guild Navigators', { exact:false }).waitFor();
    await page.locator('[data-action=node][data-value=corrino]').click();
    assert.equal(await page.getByRole('button',{name:/alliance that cannot/}).count(),0);
    await selectLevel(page,1);
    await page.getByRole('button',{name:/alliance that cannot/}).waitFor();
    assert.equal(await page.locator('line.hidden').count(),0);
    await page.getByRole('button',{name:/Follow the Bene Gesserit/}).first().click();
    assert(await page.locator('line.hidden').count() > 0);
    await page.locator('#relation-kind').selectOption('Economic dependency');
    await page.locator('[data-action=node][data-value=arrakis]').click();
    assert.equal(await page.locator('.relation-list button').count(),2);
    await page.locator('#relation-kind').selectOption('All relationships');
    await screenshot(page,'imperium',true);

    await page.getByRole('link',{name:'The Invisible Empire',exact:true}).click();
    await page.getByRole('heading',{name:'The Plan That Failed'}).waitFor();
    assert.equal(await page.getByText('Jessica’s biological father').count(),0);
    await selectLevel(page,2);
    await page.getByRole('button',{name:/Baron Harkonnen.*Jessica/}).click();
    await page.locator('.lineage-note').getByText('Jessica’s biological father').waitFor();
    assert.equal(await page.getByRole('button',{name:'Intended programme'}).count(),0);
    await selectLevel(page,3);
    await page.getByRole('button',{name:'Intended programme'}).click();
    await page.locator('.lineage-chart').getByText('Intended Atreides daughter',{exact:true}).waitFor();
    await screenshot(page,'genealogy',true);
    await page.reload();
    assert.equal(await page.locator('#spoiler-level').inputValue(),'2');
    assert(await page.locator('#literature-spoilers').isChecked());
    assert.equal(await page.locator('.follow').getAttribute('aria-pressed'),'true');
    await selectLevel(page,0);
    assert.equal(await page.getByText('Jessica’s biological father').count(),0);
    assert.equal(await page.getByText('Intended Atreides daughter',{exact:true}).count(),0);

    await chapter(page,'victory','The Cost of Victory');
    await page.getByRole('heading',{name:'Part Two spoilers'}).waitFor();
    assert.equal(await page.getByText(/Paul claims the same imperial office/).count(),0);
    await selectLevel(page,2);
    await page.getByText(/Paul claims the same imperial office/).waitFor();
    await page.getByRole('button',{name:'Control of spice'}).click();
    await page.getByText(/threat to spice/).waitFor();
    assert.equal(await page.getByText(/helps explain its participation in the conspiracy/).count(),0);
    await selectLevel(page,3);
    await page.getByText(/helps explain its participation in the conspiracy/).waitFor();
    await chapter(page,'people','People & Motives');
    assert.equal(await page.locator('.profile-tabs button').count(),10);
    await page.getByRole('button',{name:'Chani',exact:true}).click();
    await page.getByText(/novel keeps Chani beside Paul/).waitFor();
    await page.getByText(/Irulan secretly gives Chani contraceptives/).waitFor();
    await selectLevel(page,2);
    assert.equal(await page.getByText(/novel keeps Chani beside Paul/).count(),0);
    assert.equal(await page.getByText(/Irulan secretly gives Chani contraceptives/).count(),0);
    await page.getByText(/refuses to bow and walks out/).waitFor();
    await selectLevel(page,0);
    assert.equal(await page.getByText(/refuses to bow and walks out/).count(),0);
    await page.getByText(/Chani’s practical judgment/).waitFor();

    await page.getByRole('link',{name:'Philosophers Fighting',exact:true}).click();
    await page.locator('.debate-entry').first().click();
    await page.goBack();
    await page.getByRole('heading',{name:'Philosophers Fighting',exact:true}).waitFor();
    await page.goForward();
    await page.getByRole('heading',{name:'Where do you stand?'}).waitFor();
    for (const [index,id] of cases.entries()) {
      await page.goto(site + '#/debate/' + id);
      await page.locator('[data-action=initial][data-value=a]').focus();
      await page.keyboard.press('Enter');
      for (let round=1; round<=3; round++) {
        await page.locator('.round-content').getByText(`Round ${round} · Reconstructed arguments`).waitFor();
        assert.equal(await page.locator('.arguments section').count(),2);
        const vote = page.locator(`[data-action=round-choice][data-value=${['a','b','both'][round-1]}]`);
        await vote.click();
        assert.equal(await vote.getAttribute('aria-pressed'),'true');
        assert.equal(await page.locator('.round-history li').count(),round+1);
        if (index === 0 && round === 2 && capture) {
          await page.evaluate(() => window.scrollTo(0,0));
          await screenshot(page,'debate',true);
        }
        if (index === 1 && round === 2) {
          await page.reload();
          await page.locator('.round-content').getByText('Round 2 · Reconstructed arguments').waitFor();
          assert.equal(await vote.getAttribute('aria-pressed'),'true');
          await page.getByRole('button',{name:'Round 1',exact:true}).click();
          assert.equal(await page.locator('[data-action=round-choice][data-value=a]').getAttribute('aria-pressed'),'true');
          await page.getByRole('button',{name:'Round 2',exact:true}).click();
        }
        await page.locator('[data-action=next]').click();
      }
      await page.getByRole('heading',{name:'Where do you stand now?'}).waitFor();
      await page.locator(`[data-action=final][data-value=${index % 2 ? 'b' : 'a'}]`).click();
      await page.getByText('Judgment recorded').waitFor();
    }
    await chapter(page,'report','Your Political Philosophy');
    await page.getByRole('heading',{name:'Tensions across your choices'}).waitFor();
    assert.equal(await page.locator('.report-list .round-history li').count(),15);
    assert.equal(await page.locator('.report-closing').innerText(),'You were looking for a hero.\nWho taught you to look for one?');
    await screenshot(page,'report',true);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button',{name:'Download report as PNG'}).click(),
    ]);
    const report = await fs.readFile(await download.path());
    assert.deepEqual(pngSize(report),[1200,1380]);
    if (capture) await fs.writeFile('qa-output/sample-report.png',report);
    await page.reload();
    await page.getByRole('heading',{name:'Tensions across your choices'}).waitFor();
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button',{name:'Reset saved progress'}).click();
    assert.equal(await page.getByText('Awaiting judgment').count(),5);
    assert.equal(await page.locator('.report-closing').count(),0);
    assert.equal(await page.locator('.follow').getAttribute('aria-pressed'),'false');
    await page.evaluate(ids => {
      const answers = Object.fromEntries(ids.map(id => [id, { initial:'a', round:3, final:'b' }]));
      localStorage.setItem('architecture-of-power-v1', JSON.stringify({level:0,follow:false,answers}));
    }, cases);
    await page.reload();
    await page.locator('.report-closing').waitFor();
    assert.equal(await page.locator('.report-list strong').count(),5);
    assert.equal(await page.locator('.report-list .round-history li').count(),0);
    await page.getByRole('button',{name:'Download report as PNG'}).waitFor();
    await chapter(page,'sources','Sources & Method');
    assert(await page.locator('.source-grid li').count() >= 14);
    assert.equal(await page.locator('#source-three-wbur, #source-three-time, #source-messiah-primary').count(),0);

    const mobile = await browser.newPage({ ...options, viewport: {width:390,height:844}, isMobile:true, hasTouch:true });
    watch(mobile);
    await chapter(mobile,'',/The Architecture of Power/i);
    await noOverflow(mobile);
    await screenshot(mobile,'mobile');
    await mobile.getByRole('link',{name:/Enter the Imperium/}).tap();
    await mobile.locator('[data-action=node][data-value=fremen]').tap();
    await mobile.getByRole('heading',{name:'Fremen',exact:true}).waitFor();
    await noOverflow(mobile);
    await screenshot(mobile,'mobile-map');
    await chapter(mobile,'debate/charisma','Charismatic leadership vs human autonomy');
    await mobile.locator('[data-action=initial][data-value=b]').tap();
    await mobile.getByText('Round 1 · Reconstructed arguments').waitFor();
    const mobileVote = mobile.locator('[data-action=round-choice][data-value=both]');
    await mobileVote.tap();
    assert.equal(await mobileVote.getAttribute('aria-pressed'),'true');
    await noOverflow(mobile);
    await screenshot(mobile,'mobile-debate');

    const preview = await browser.newPage({ ...options, viewport: {width:1200,height:630} });
    watch(preview);
    await chapter(preview, '', /The Architecture of Power/i);
    const og = await preview.locator('meta[property="og:image"]').getAttribute('content');
    assert.match(og,/github\.io\/advent-of-slop-12-philosophers-fighting\/preview\.png$/);
    if (capture) {
      const png = await preview.screenshot({ path:'public/preview.png' });
      assert.deepEqual(pngSize(png),[1200,630]);
    } else {
      const result = await preview.request.get(new URL('preview.png',site).href);
      assert(result.ok());
      assert.deepEqual(pngSize(await result.body()),[1200,630]);
    }
    assert.deepEqual(errors,[]);
    console.log('Passed Chromium checks for the primer, Chani spoiler gates, all five debates and round choices, legacy saves, report closing and PNG, map, genealogy, history, reset, badge sharing and mobile touch.');
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
