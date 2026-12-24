const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require('playwright');

const site = process.env.PLAY_URL || 'http://127.0.0.1:4173/advent-of-slop-12-philosophers-fighting/';
const out = process.env.CAPTURE_DIR;
const key = 'architecture-of-power-v1';
const original = ['free-will','faith','liberation','survival','charisma'];
const extra = ['burden-of-foresight','breaking-monopoly','designing-humanity','liberation-becomes-empire'];
const old = {
  level:3,
  follow:true,
  answers:Object.fromEntries(original.map((id,i)=>[id,{initial:'a',round:3,final:i%2?'b':'both',roundChoices:{0:'a',1:'b',2:'both'}}])),
};
const names = {
  en:{chapter:'The Cost of Prescience', debate:'The Burden of Foresight', spice:'The Spice Monopoly', report:'Your Political Philosophy', plan:'The Plan That Failed', author:'Author’s note · project creator'},
  pl:{chapter:'Cena presciencji', debate:'Ciężar przewidywania', spice:'Monopol na przyprawę', report:'Twoja filozofia polityczna', plan:'Plan, który się nie powiódł', author:'Nota autorska · twórczyni projektu'},
  ru:{chapter:'Цена предвидения', debate:'Бремя предвидения', spice:'Монополия на спайс', report:'Ваша политическая философия', plan:'План, который сорвался', author:'Авторская заметка · создательница проекта'},
};
const sizes=[[1440,900],[1280,800],[1024,768],[768,1024],[390,844],[375,667]];
const go = (page,lang,route) => page.goto(`${site}?lang=${lang}#/${route}`);
const name = (page,text,level=1) => page.getByRole('heading',{name:text,level,exact:true}).waitFor();
async function save(page,file,fullPage=false) {
  if (!out) return;
  await page.screenshot({path:`${out}/${file}.jpg`,quality:78,fullPage,animations:'disabled'});
}
async function overflow(page) {
  assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),`horizontal overflow at ${page.url()}`);
}
async function reading(page,film,literature) {
  await page.locator('#spoiler-level').selectOption(String(film));
  await page.locator('#literature-spoilers').setChecked(literature);
}
async function exportPNG(page,mode,lang='en') {
  const wait = page.waitForEvent('download');
  await page.locator('[data-action=download]').click();
  const file=await wait;
  const bytes=await fs.readFile(await file.path());
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16),1200);
  assert(bytes.readUInt32BE(20)>=1380);
  if(mode==='original') assert.equal(file.suggestedFilename(),'dune-political-philosophy.png');
  else assert.equal(file.suggestedFilename(),`dune-cost-of-prescience-${mode}.png`);
  if(out)await fs.writeFile(`${out}/report-${mode}${lang==='en'?'':'-'+lang}.png`,bytes);
  if(out && mode==='all'){
    const preview=await page.context().browser().newPage({viewport:{width:920,height:900}});
    await preview.setContent('<title>Report export</title><style>body{margin:0;background:#191613}img{display:block;width:min(760px,100%);margin:auto}</style>');
    await preview.evaluate(data=>{
      const img=new Image();
      img.src='data:image/png;base64,'+data;
      document.body.append(img);
      return img.decode();
    },bytes.toString('base64'));
    await save(preview,'extended-report-png',true);
    await preview.close();
  }
}
async function conclude(page,id,lang) {
  await go(page,lang,'debate/'+id);
  await page.locator('[data-action=initial][data-value=a]').focus();
  await page.keyboard.press('Enter');
  for(const [index,side] of ['a','b','both'].entries()){
    assert.equal(await page.locator('.arguments section').count(),2);
    await page.locator(`[data-action=round-choice][data-value=${side}]`).click();
    assert.equal(await page.locator('.round-history li').count(),index+2);
    await page.locator('[data-action=next]').click();
  }
  await page.locator('[data-action=final][data-value=b]').click();
  await page.locator('[data-action=reconsider]').click();
  await page.locator('[data-action=final][data-value=both]').click();
}
async function migration(browser,errors) {
  const page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(({key,old})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(old));},{key,old});
  await go(page,'en','prescience/monopoly');
  await name(page,'Part Three spoilers ahead',2);
  assert.equal(await page.locator('#spoiler-level').inputValue(),'2');
  assert(await page.locator('#literature-spoilers').isChecked());
  assert.equal(await page.locator('.dossier-section').count(),0);
  await go(page,'en','report');
  assert.equal(await page.locator('.report-list strong').count(),5);
  assert.equal(await page.locator('.report-list .round-history li').count(),15);
  await exportPNG(page,'original');
  const previous=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).answers,key);
  assert.deepEqual(previous,old.answers);
  await page.locator('#literature-spoilers').uncheck();
  await go(page,'en','debate/burden-of-foresight');
  await name(page,'Part Three spoilers ahead',2);
  assert.equal(await page.locator('.dilemma').count(),0);
  await page.locator('[data-action=allow-three]').focus();
  await page.keyboard.press('Enter');
  await name(page,names.en.debate);
  assert.equal(await page.locator('#spoiler-level').inputValue(),'3');
  assert(!(await page.locator('#literature-spoilers').isChecked()));
  const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  assert.equal(saved.version,2);
  assert.deepEqual(saved.answers,old.answers);
  assert.deepEqual(saved.access,{film:3,literature:false});

  for(const film of [0,1,2,3])for(const books of [false,true]){
    await reading(page,film,books);
    await go(page,'en','prescience');
    assert.equal(await page.locator('.dossier-section').count(),film===3?6:0);
    assert.equal(await page.getByText('Herbert already gives the conspirators',{exact:false}).count(),film===3&&books?1:0);
    assert.equal(await page.locator('a[data-cite="three-time"]').count()>0,film===3&&books);
    await go(page,'en','lineage');
    assert.equal(await page.locator('.lineage-tabs [data-value=planned]').count(),Number(books));
    assert.equal(await page.locator('[data-action=lineage][data-value=contingency]').count(),Number(film>=2));
    await go(page,'en','debates');
    assert.equal(await page.locator('.debate-entry').count(),film===3?9:5);
    await overflow(page);
  }
  await reading(page,0,false);
  await page.goto(site+'?lang=en&spoilers=3&novels=1#/prescience/monopoly');
  await name(page,'Part Three spoilers ahead',2);
  await page.getByRole('button',{name:'Share',exact:true}).click();
  const url = new URL(await page.getByRole('link',{name:'X',exact:true}).getAttribute('href'));
  const shared=new URL(url.searchParams.get('url'));
  assert.equal(shared.hash,'#/prescience/monopoly');
  assert.equal(shared.search,'?lang=en');
  const recipient=await browser.newPage();
  await recipient.goto(shared.href);
  await name(recipient,'Part Three spoilers ahead',2);
  await recipient.close();
  await page.close();
}
async function languageSuite(browser,lang,errors) {
  const page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true,reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await go(page,lang,'prescience/monopoly');
  await page.locator('[data-action=allow-three]').click();
  await name(page,names[lang].chapter);
  assert.equal(await page.locator('html').getAttribute('lang'),lang);
  assert.equal(await page.locator('.dossier-section').count(),6);
  await page.getByText(names[lang].author,{exact:true}).waitFor();
  await name(page,names[lang].spice,3);
  assert.equal(await page.locator('.supply-path li').count(),7);
  for(const i of [1,2,3,4]){
    await page.locator(`[data-action=spice][data-value="${i}"]`).click();
    assert.equal(await page.locator('.alternative-route li').count(),i);
    assert.equal(await page.locator('.alternative-route.productive').count(),Number(i>=3));
  }
  await page.locator('[data-action=spice-node][data-value=guild]').click();
  assert.equal(await page.locator('.node-reading li').count(),3);
  if(lang==='en'){
    await page.locator('.spice-diagram').evaluate(node=>node.scrollIntoView({block:'start'}));
    await save(page,'spice-1440');
  }
  await page.locator('[data-action=spice-reset]').click();
  assert.equal(await page.locator('.alternative-route li').count(),0);
  await go(page,lang,'lineage');
  await name(page,names[lang].plan);
  await page.locator('[data-action=lineage][data-value=contingency]').click();
  assert.equal(await page.locator('.lineage-edge.alternative').count(),2);
  if(lang==='en')await save(page,'genealogy-contingency',true);
  await page.locator('#literature-spoilers').check();
  await page.locator('.lineage-tabs [data-value=planned]').click();
  assert.equal(await page.locator('.lineage-edge.intended').count(),5);
  if(lang!=='ru')await save(page,`genealogy-plan-${lang}`,true);
  await page.locator('[data-action=lineage][data-value=actual]').last().click();
  assert.equal(await page.locator('.lineage-edge.interrupted').count(),1);
  await page.locator('#literature-spoilers').uncheck();
  assert.equal(await page.locator('.lineage-edge.interrupted').count(),0);
  for(const id of extra)await conclude(page,id,lang);
  await go(page,lang,'report');
  await name(page,names[lang].report);
  await page.locator('[data-action=report-scope][data-value=new]').click();
  assert.equal(await page.locator('.report-list strong').count(),4);
  assert.equal(await page.locator('.report-list .round-history li').count(),12);
  await overflow(page);
  await exportPNG(page,'new',lang);
  if(lang==='en'){
    for(const id of original)await conclude(page,id,lang);
    await go(page,lang,'report');
    await page.locator('[data-action=report-scope][data-value=all]').click();
    assert.equal(await page.locator('.report-list strong').count(),9);
    assert.equal(await page.locator('.report-list .round-history li').count(),27);
    await exportPNG(page,'all');
    await save(page,'extended-report',true);
  }else{
    if(lang==='pl')await save(page,'report-polish',true);
    await page.setViewportSize({width:390,height:844});
    await go(page,lang,'prescience/monopoly');
    await page.locator('[data-action=spice][data-value="4"]').click();
    await overflow(page);
    await go(page,lang,'lineage');
    await overflow(page);
  }
  await page.close();
}
async function responsive(browser,errors) {
  for(const [width,height] of sizes){
    const touch=width<800;
    const context=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
    await context.addInitScript(key=>localStorage.setItem(key,JSON.stringify({version:2,access:{film:3,literature:false},answers:{}})),key);
    const page=await context.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    await go(page,'en','prescience');
    await name(page,names.en.chapter);
    await overflow(page);
    await save(page,`after-${width}`);
    const hit=page.locator('[data-action=spice][data-value="3"]');
    if(touch)await hit.tap();else await hit.click();
    assert.equal(await hit.getAttribute('aria-pressed'),'true');
    await overflow(page);
    if(width===390) {
      await page.locator('.spice-diagram').evaluate(node=>node.scrollIntoView({block:'start'}));
      await save(page,'mobile-spice');
    }
    await go(page,'en','lineage');
    await overflow(page);
    if(width===375)await save(page,'mobile-genealogy',true);
    await context.close();
  }
}
async function main(){
  if(out) await fs.mkdir(out,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN || undefined,args:['--no-sandbox']});
  const errors=[];
  try {
    if(out){
      const cover=await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'});
      await go(cover,'en','');
      await name(cover,/The Architecture of Power/);
      assert.equal(await cover.locator('.dossier-section').count(),0);
      await cover.screenshot({path:`${out}/social-preview.png`,animations:'disabled'});
      await cover.close();
      for (const [width,height] of [[1440,900],[390,844]]) {
        const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
        await go(page,'en','');
        await overflow(page);
        await save(page,`after-cover-${width}`);
        await page.close();
      }
    }
    await migration(browser,errors);
    for(const lang of ['en','pl','ru']) await languageSuite(browser,lang,errors);
    await responsive(browser,errors);
    assert.deepEqual(errors,[]);
    console.log('Phase 2 Chromium passed migration, all spoiler combinations, sharing gates, three languages, nine debates, both diagrams, reports, keyboard, touch and six viewport sizes.');
  }finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
