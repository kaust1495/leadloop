const {chromium}=require('playwright');const R=[];const ok=(t,pass,obs)=>R.push(`| ${t} | ${pass?'PASS':'FAIL'} | ${String(obs||'').replace(/\|/g,'/').slice(0,150)} |`);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
const ready=()=>p.waitForFunction(()=>typeof S!=='undefined'&&S.dbState==='ready'&&S.batteries.size>0);
await p.goto('http://localhost:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await ready();await p.waitForTimeout(500);
await p.click('#startTry');await p.waitForTimeout(400);
ok('Home link opens the Try it yourself screen',await p.evaluate(()=>S.view==='try'&&!document.querySelector('.demobar')),'no guide bar');
await p.screenshot({path:'out/after3/try_desk.png',fullPage:true});
const keys=await p.evaluate(()=>[...document.querySelectorAll('[data-try]')].map(b=>b.dataset.try+(b.disabled?'(off)':'')));
ok('Every role has its actions, none disabled on a fresh copy',keys.length===18&&!keys.some(k=>k.includes('(off)')),keys.join(' '));
const expect={pickup:['pickup','V-101'],payouts:['payouts','V-101'],vhome:['home','V-101'],takeback:['pickup','D-201'],dhome:['home','D-201'],weigh:['yard','Y-02'],dispatch:['dispatch','Y-02'],yhome:['home','Y-02'],gate:['timeline','R-301'],settle:['settlement',null],rhome:['home','R-301'],
 'c-alerts':['admin','A-01'],'c-batteries':['admin','A-01'],'c-money':['admin','A-01'],'c-partners':['admin','A-01'],'c-reports':['admin','A-01'],'c-audit':['admin','A-01'],'c-qr':['qrsheet','A-01']};
for(const k of Object.keys(expect)){
 await p.evaluate(()=>go('try'));await p.waitForTimeout(150);await p.click(`[data-try="${k}"]`);await p.waitForTimeout(350);
 const r=await p.evaluate(()=>({v:S.view,u:S.user&&S.user.id,tab:S.crTab,rows:document.querySelectorAll('#app .lrow, #app tbody tr, #app .alert, #app .tilem, #app .qrc, #app .tl .ev, #app .stn, #app form, #app input, #app .slip').length,empty:/No records match|Nothing logged|No hand-offs/.test(document.querySelector('#app').innerText),bar:!!document.querySelector('.demobar'),h:(document.querySelector('#app h1')||{}).textContent}));
 ok(`Try → ${k}`,r.v===expect[k][0]&&(expect[k][1]==null||r.u===expect[k][1])&&r.rows>0&&!r.empty&&!r.bar,`${r.v} as ${r.u} · ${r.rows} items · "${(r.h||'').slice(0,30)}"`);}
await p.evaluate(()=>go('try'));const ids=await p.evaluate(()=>[...document.querySelectorAll('[data-open]')].map(x=>x.dataset.open));ok('Four example batteries offered (fresh, in progress, flagged, closed)',ids.length===4,ids.join(' '));
for(const id of ids){await p.evaluate(()=>go('try'));await p.waitForTimeout(150);
 const has=await p.locator(`[data-open="${id}"]`).count();if(!has){ok(`Open trail ${id}`,false,'chip missing');continue;}
 await p.click(`[data-open="${id}"]`);await p.waitForTimeout(300);const r=await p.evaluate(()=>({v:S.view,n:document.querySelectorAll('.tl .ev').length,fresh:!!document.querySelector('.fresh-st')}));
 ok(`Open trail ${id}`,r.v==='timeline'&&(r.n>0||r.fresh),`${r.n} hand-offs, fresh card ${r.fresh}`);}
// acting for real in the sandbox
await p.evaluate(()=>go('try'));await p.click('[data-try="weigh"]');await p.waitForTimeout(300);
await p.fill('#wt','20');await p.dispatchEvent('#wt','input');ok('Yard weigh-in from Try: a 20 kg weight is flagged',await p.evaluate(()=>!!document.querySelector('#diff .banner.err')),'');
await p.evaluate(()=>go('try'));await p.click('[data-try="gate"]');await p.waitForTimeout(300);ok('Recycler gate from Try shows the gate-check form',await p.evaluate(()=>!!document.querySelector('#rwt')),'');
ok('No guided-steps link on the screen',!(await p.locator('#tryGuided').count()),'');
await p.evaluate(()=>go('try'));await p.click('#tryReset');await p.waitForTimeout(200);ok('Reset asks first',/Reset sample data\?/.test(await p.textContent('#modalRoot')),'');await p.click('#rsNo');
await p.goto('http://localhost:8765/#try');await p.reload();await ready();await p.waitForTimeout(500);ok('/#try deep link',await p.evaluate(()=>S.view==='try'),'');
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(300);await p.screenshot({path:'out/after3/try_phone.png'});
ok('Phone width: no sideways scroll',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'');
ok('No page errors',e.length===0,e.join(' / '));
await b.close();console.log('| Try-it-yourself check | Status | Observed |\n|---|---|---|\n'+R.join('\n'));console.log(`\n${R.filter(x=>x.includes('| PASS |')).length}/${R.length} PASS`);})();
