const {chromium}=require('playwright');const R=[];const ok=(t,pass,obs)=>R.push(`| ${t} | ${pass?'PASS':'FAIL'} | ${String(obs||'').slice(0,130)} |`);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const e=[];p.on('pageerror',x=>e.push(x.message));
const ready=()=>p.waitForFunction(()=>typeof S!=='undefined'&&S.dbState==='ready'&&S.batteries.size>0);
const st=()=>p.evaluate(()=>({tour:TT.on,demo:S.demo.on,view:S.view,bar:!!document.querySelector('#tourRoot .demobar, #demoRoot .demobar'),modal:!!document.querySelector('#modalRoot .modal'),pad:document.body.classList.contains('tour-on')||document.body.classList.contains('demo-on')}));
const startTour=async(h)=>{await p.goto('http://localhost:8765/'+(h||''));await p.evaluate(()=>localStorage.clear());await p.goto('http://localhost:8765/'+(h||''));await p.reload();await ready();await p.waitForTimeout(500);};
// --- tour ---
for(const [name,sel,view] of [['How it works','#hHow','how'],['Logo','#logoBtn','login'],['Demo menu','#hDemo',null]]){
 await startTour();await p.evaluate(()=>tourStart());await p.waitForTimeout(300);await p.evaluate(()=>tourGo(4));await p.waitForTimeout(300);
 const before=await st();await p.click(sel);await p.waitForTimeout(400);const a=await st();
 ok(`Tour → ${name}`,before.tour&&!a.tour&&!a.bar&&!a.pad&&(view?a.view===view:a.modal),JSON.stringify(a));}
await startTour();await p.evaluate(()=>{tourStart();tourGo(5);});await p.waitForTimeout(300);await p.click('#hWho').catch(()=>{});await p.waitForTimeout(300);let a=await st();
ok('Tour → role button ends the tour and opens the switcher',!a.tour&&!a.bar&&a.modal,JSON.stringify(a));
await startTour('#tour');await p.waitForTimeout(500);await p.click('#logoBtn');await p.waitForTimeout(300);a=await st();
ok('QR-opened tour → logo ends it, home shown, hash cleared',!a.tour&&!a.bar&&a.view==='login'&&await p.evaluate(()=>location.hash===''),JSON.stringify(a));
// pressing inside the tour's screen keeps the tour and saves nothing
await startTour();const s0=await p.evaluate(()=>localStorage.getItem('ll_store_v1'));await p.evaluate(()=>{tourStart();TT.paused=true;tourGo(1);});await p.waitForTimeout(300);await p.click('#save').catch(()=>{});await p.waitForTimeout(300);a=await st();
ok('Pressing inside the tour screen keeps the tour, saves nothing',a.tour&&(await p.evaluate(()=>localStorage.getItem('ll_store_v1')))===s0,JSON.stringify(a));await p.click('#tX');
// --- Try it yourself / How it works buttons never show a bar ---
await startTour();await p.evaluate(()=>go('try'));await p.waitForTimeout(200);
for(const k of ['pickup','weigh','dispatch','gate','settle','c-alerts']){await p.evaluate(()=>go('try'));await p.click(`[data-try="${k}"]`);await p.waitForTimeout(250);const a3=await st();ok(`Try it yourself → ${k}: no bottom bar`,!a3.bar&&!a3.pad&&!a3.tour&&!a3.demo,JSON.stringify(a3));}
await p.evaluate(()=>go('how'));await p.waitForTimeout(250);const hb=await p.locator('[data-demo]').count();let nb=0;
for(let i=0;i<hb;i++){await p.evaluate(()=>go('how'));await p.waitForTimeout(150);await p.locator('[data-demo]').nth(i).click();await p.waitForTimeout(250);const a4=await st();if(a4.bar||a4.pad)nb++;}
ok(`How it works → ${hb} "Try it" buttons open real screens with no bar`,hb>0&&nb===0,'buttons '+hb+', with a bar '+nb);
// an old saved "demo on" from a past visit is cleared
await p.evaluate(()=>{localStorage.setItem('ll_demo',JSON.stringify({on:true,step:3,id:'LL-0021'}));});await p.reload();await ready();await p.waitForTimeout(400);a=await st();ok('Old saved guided state is cleared on load',!a.bar&&!a.demo&&!a.pad,JSON.stringify(a));
// the hub itself never shows a bar
await startTour();await p.evaluate(()=>go('try'));await p.waitForTimeout(200);await p.click('[data-try="c-alerts"]');await p.waitForTimeout(300);a=await st();ok('Try it yourself → a control-room screen: no bar',!a.bar&&!a.tour&&!a.demo&&a.view==='admin',JSON.stringify(a));
ok('No page errors',e.length===0,e.join(' / '));
await b.close();console.log('| Close-on-click check | Status | Observed |\n|---|---|---|\n'+R.join('\n'));console.log(`\n${R.filter(x=>x.includes('| PASS |')).length}/${R.length} PASS`);})();
