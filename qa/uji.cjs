const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.TEST_URL || "http://127.0.0.1:48979";
const checks = [], errors = [];
async function run() {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    for (const width of [1200,390,320,820,1440,1024,768]) {
      const p = await browser.newPage({viewport:{width,height:width>900?930:800},hasTouch:width<500,
        reducedMotion:width===320?'reduce':'no-preference'});
      p.setDefaultTimeout(4800);
      p.on('pageerror', e=>errors.push(e.message));
      p.on('console',e=>{if(e.type()==='error') errors.push(e.text().slice(0,150))});
      p.on('response', r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
      const check = {width};
      const l = sel=>p.locator(sel);
      const click = async sel=>l(sel).click();
      const photo = async label=>{
        await p.evaluate(async()=>{ await document.fonts.ready; await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()})) });
        await waitMotion();
        await p.mouse.move(4,54);
        await p.screenshot({path:__dirname+'/'+label+'-'+width+'.png',fullPage:true});
      };
      const overflow = async label=>{
        const bad = await p.evaluate(()=>[...document.querySelectorAll('main, .header-inner, main button, .project, .actions, main a, .contact, .footer-inner, .catalog-toolbar, .catalog-explorer, .portal-door, .bio-card, .about-photo-card')].filter(e=>e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left< -1).map(e=>e.className));
        assert.deepEqual(bad,[],label+width+' '+bad.join(','));
      };
      const tapCheck = async label=>{
        const small = await p.evaluate(()=>[...document.querySelectorAll('button:not([disabled]), .btn, .nav-catalog-quick, .cat-btn, .filter-chip, .view-btn, .detail, .pagination button:not([disabled]), .footer-nav a, .angle-preset, .study-toggle, #angle')].filter(el=>{
          const r=el.getBoundingClientRect();
          if(r.width===0&&r.height===0) return false;
          return r.height<43.5;
        }).map(el=>`${el.tagName}.${String(el.className||'').trim().split(/\s+/)[0]||el.id}:${Math.round(el.getBoundingClientRect().height)}`));
        assert.deepEqual(small,[],label+width+' small targets: '+small.join(', '));
      };
      const go = path=>p.goto(base+path,{waitUntil:'networkidle'});
      const ids=()=>l('[data-project]').evaluateAll(items=>items.map(i=>i.dataset.project));
      const waitMotion=()=>p.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.timeline===document.timeline).map(a=>a.finished.catch(()=>{}))));
      await go('/');
      await overflow('home');
      await tapCheck('home');
      assert(await l('main a[href="/katalog/"]').count()>=2);
      assert.equal(await l('#katalog-portal .portal-door').count(),2);
      assert.equal(await l('[data-project], .catalog-cards, dialog, #catalog-search').count(),0);
      assert.equal(await l('main .art-desk image').evaluate(e=>e.href.baseVal.includes('studio-')&&e.href.baseVal.endsWith('.webp')),true);
      assert.equal(await l('.portal-art').evaluate(img=>img.complete&&img.naturalWidth>=900),true);
      await l('.profile-photo').scrollIntoViewIfNeeded();
      await l('.flmpi-photo').scrollIntoViewIfNeeded();
      await p.evaluate(async()=>{ await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()})) });
      assert.equal(await l('.profile-photo').evaluate(img=>img.complete&&img.naturalWidth>=600&&Math.abs((img.getBoundingClientRect().width/img.getBoundingClientRect().height)-(img.naturalWidth/img.naturalHeight))<0.04),true);
      assert.equal(await l('.flmpi-photo').evaluate(img=>img.complete&&img.naturalWidth>=600&&Math.abs((img.getBoundingClientRect().width/img.getBoundingClientRect().height)-(img.naturalWidth/img.naturalHeight))<0.04),true);
      const homeText = await l('main').innerText();
      for (const kw of ['Bima Chakti Adi Surya','Pijar Sukma','FLMPI','bimachaktiadi.s@gmail.com']) {
        assert(homeText.includes(kw),'missing bio keyword: '+kw);
      }
      check.homeProjects=0;
      check.homeBio=true;
      async function pet() {
        const target = l('.pet-cat');
        if (width === 1200) {
          await p.mouse.move(10,180);
          const left = await l('.cat-gaze').getAttribute('transform');
          await p.mouse.move(width-1,100);
          assert.notEqual(left,await l('.cat-gaze').getAttribute('transform'));
        }
        if(width<500) await target.tap(); else await target.click();
        const names = await l('.studio-cat').evaluate(e=>e.getAnimations({subtree:true}).map(a=>a.effect.target.getAttribute('class')));
        assert(names.includes('cat-heart'));
        if(width===320) assert.deepEqual(names,['cat-heart']);
        else {
          assert(names.includes('cat-eye') && names.includes('cat-ear'));
          if(await l('.cat-tail').count())assert(names.includes('cat-tail'));
        }
      }
      await pet();
      check.homeCat=true;
      if([1440,1200,390,320,820].includes(width)) await photo('home');
      if(width===320) assert.equal(await p.evaluate(()=>document.getAnimations().filter(a=>a.effect.target.getAttribute('class')!=='cat-heart').length),0);
      if(width<821) {
        await click('.nav-toggle'); assert(await l('.site-nav').isVisible());
        await p.keyboard.press('Escape');assert(!await l('.site-nav').isVisible());
      }
      if(width===390) await l('.switch').tap(); else await click('.switch');
      assert.equal(await l('.switch').getAttribute('aria-pressed'),'true');
      if(width===1200){
        const before = await l('.beam path').getAttribute('d');
        await p.mouse.move(741,430,{steps:10});
        assert.notEqual(await l('.beam path').getAttribute('d'),before);
        await p.waitForFunction(()=>getComputedStyle(document.querySelector('.beam')).opacity==='1');
      }
      await l('.angle-preset').last().click();
      assert.equal(await l('output').innerText(),'118°');
      await l('#angle').press('End');
      assert.equal(await l('output').innerText(),'120°');
      assert.equal(await l('.study-sketch g[transform]').getAttribute('transform'),'rotate(30 202 140)');
      if(width===1200) {await waitMotion();await photo('interaksi')}
      await l('#angle').press('Home');
      assert.equal(await l('.study-sketch g[transform]').getAttribute('transform'),'rotate(0 202 140)');
      await click('.study-toggle');assert.equal(await l('.study-sketch').count(),0);
      check.lampAndAngle=true;
      await l('main a.btn-primary[href="/katalog/"]').first().click();
      await p.waitForURL('**/katalog/');
      await l('.project').first().waitFor(); await p.waitForLoadState('networkidle');
      await overflow('catalog');
      await tapCheck('catalog');
      await pet();check.catalogCat=true;
      if([1200,390,320,820].includes(width)) {await waitMotion(); await photo('catalog')}
      if([1200,390,320].includes(width)) {
        const all = await ids();
        await click('.featured .btn');
        assert.equal(await l('dialog h2').innerText(),'SketchUp MCP');
        await p.keyboard.press('Escape');
        await click('.pagination button:last-child');
        await p.waitForFunction(()=>document.querySelector('.pagination [aria-current]').textContent==='2');
        all.push(...await ids());
        assert.equal(all.length,11);assert.equal(new Set(all).size,11);check.ids=all;
        await click('.pagination button:first-child');
        await l('#catalog-search').fill('joinery studio');
        assert.deepEqual(await ids(),['joinery-studio']);
        await click('.detail');assert(await l('dialog').isVisible());await click('.btn-icon-close');
        await l('#catalog-search').fill('tidak-ada-9999');
        assert(await l('.catalog-empty').isVisible());await click('.catalog-empty button');
        if(width<900) await click('.mobile-filter-bar');
        await l('.filter-chip').last().click();assert.deepEqual(await ids(),['sket-cnc']);
        assert.equal(await l('.project a').count(),0);
        await click('.reset');
        await l('#filter-type').selectOption('Skill AI');assert.deepEqual(await ids(),['logic-auditor-v2','ta-modular']);
        await click('.reset');
        await l('#filter-tech').selectOption('DXF');assert.deepEqual(await ids(),['ecodraft','joinery-studio','sket-cnc']);
        await click('.reset');await l('#filter-tag').selectOption('hub');assert.deepEqual(await ids(),['sketchup-mcp']);
        await click('.reset');await l('.cat-btn.is-soon').first().click();
        assert((await l('.catalog-empty h2').innerText()).includes('belum memiliki proyek'));
        await click('.catalog-empty button');
        await l('.cat-btn').nth(2).click();assert.equal((await ids()).length,6);
        if(width<900) await click('.mobile-filter-bar');
        await click('.reset');await l('#catalog-sort').selectOption('alpha-asc');
        assert.equal((await ids())[0],'bom-workshop');
        await l('.view-btn').last().click();assert(await l('.is-list').isVisible()); await overflow('list');
        await l('.view-btn').first().click();assert(await l('.is-grid').isVisible());
        await go('/katalog/?kategori=Plugins#karya-ecodraft');
        assert.equal(await l('dialog h2').innerText(),'EcoDraft');
        await p.keyboard.press('Escape');assert(!p.url().includes('#karya'));
        assert(p.url().includes('kategori=Plugins'));
        check.searchFiltersSortListModalDeepLink=true;
      }
      check.layout=true; checks.push(check);console.log('verified',width);await p.close();
    }
    assert.deepEqual(errors,[]);
  } finally {
    fs.writeFileSync(__dirname+'/bukti-uji.json',JSON.stringify({browser:browser.version(),checks,errors},null,2));
    await browser.close();
  }
}
run().catch(e=>{console.error(e);process.exitCode=1})
