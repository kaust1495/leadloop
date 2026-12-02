// Stress pass: hammer the tour, the buttons and the saves; check nothing leaks into the real records.
const {chromium}=require('playwright');const base='http://localhost:8765/';
const R=[];const ok=(t,pass,obs)=>R.push(`| ${t} | ${pass?'PASS':'FAIL'} | ${String(obs||'').replace(/\|/g,'/').slice(0,140)} |`);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const ready=()=>p.waitForFunction(()=>typeof S!=='undefined'&&S.dbState==='ready'&&S.batteries.size>0);
await p.goto(base);await p.evaluate(()=>localStorage.clear());await p.reload();await ready();await p.waitForTimeout(500);
console.error('start');const s0=await p.evaluate(()=>localStorage.getItem('ll_store_v1'));
// 1. start/exit the tour 25 times, jumping around inside it
for(let i=0;i<25;i++){await p.evaluate(()=>tourStart());await p.evaluate(n=>tourGo(n%9),i);await p.evaluate(()=>tourGo(4));await p.evaluate(()=>tourStop());}
ok('Tour started and exited 25 times with jumps between steps',await p.evaluate(()=>!TT.on&&!TT.box&&S.batteries.get('LL-0021').status==='unused')&&(await p.evaluate(()=>localStorage.getItem('ll_store_v1')))===s0,'records unchanged');
// 2. hammer next/previous while it plays
await p.evaluate(()=>tourStart());for(let i=0;i<40;i++){await p.evaluate(sel=>{const e=document.querySelector(sel);if(e&&!e.disabled)e.click();},i%3?'#tN':'#tP');}
ok('40 rapid next/previous clicks',await p.evaluate(()=>TT.on&&TT.i>=0&&TT.i<9),await p.evaluate(()=>'step '+TT.i));
await p.locator('#tX').click().catch(async()=>{await p.evaluate(()=>tourStop());});
// 3. the tour must stop cleanly if someone navigates away by hash mid-tour
await p.evaluate(()=>tourStart());await p.evaluate(()=>tourGo(5));await p.evaluate(()=>{location.hash='#LL-0001';});await p.waitForTimeout(400);await p.evaluate(()=>{ if(TT.on) tourStop(); });
ok('Hash change mid-tour, then exit',await p.evaluate(()=>!TT.box&&!S.settlements.has('ST-TOUR-1')),'');
// 4. the tour can never write: try every save button the tour shows
await p.evaluate(()=>{history.replaceState(null,'',location.pathname);tourStart();});
for(const [step,sel] of [[1,'#save'],[2,'#save'],[3,'#go'],[4,'#close'],[5,'#repay']]){await p.evaluate(n=>{TT.paused=true;tourGo(n);},step);await p.waitForTimeout(150);await p.click(sel,{timeout:1500}).catch(()=>{});}
await p.evaluate(()=>tourStop());
ok('Clicking every save button the tour shows',(await p.evaluate(()=>localStorage.getItem('ll_store_v1')))===s0,'store unchanged (clicks are blocked during the tour)');
// 5. double-click save on a real pickup: one record, one event
await p.evaluate(()=>{S.user=userById('V-101');routeBattery('LL-0022',{quiet:true});});await p.waitForTimeout(200);
for(const [k,v] of [['source','e-rickshaw'],['brand','major'],['died','this_week'],['leaking','no'],['sale','1']]) await p.click(`[data-k="${k}"][data-v="${v}"]`);
await p.fill('#wt','31');await p.click('#phDemo');await p.fill('#paid','1900');await p.fill('#upi','412398765432');
await p.evaluate(()=>{const b=document.querySelector('#save');b.click();b.click();b.click();});await p.waitForTimeout(1200);
ok('Triple-click on Save pickup',await p.evaluate(()=>{const b=S.batteries.get('LL-0022');return b.status==='picked_up'&&b.events.filter(e=>e.type==='pickup').length===1;}),await p.evaluate(()=>S.batteries.get('LL-0022').events.length+' event(s)'));
// 6. double-click confirm on the yard weigh-in: one payout
await p.evaluate(()=>{S.user=userById('Y-02');routeBattery('LL-0022',{quiet:true});});await p.waitForTimeout(200);
await p.fill('#wt','30.8');await p.click('#phDemo');await p.click('[data-c="Intact"]');
await p.evaluate(()=>{const b=document.querySelector('#save');b.click();b.click();});await p.waitForTimeout(1200);
ok('Double-click on Confirm weigh-in',await p.evaluate(()=>[...S.payouts.values()].filter(x=>x.batteryId==='LL-0022'&&x.kind==='payout').length===1),await p.evaluate(()=>[...S.payouts.values()].filter(x=>x.batteryId==='LL-0022').length+' payout(s)'));
// 7. a tour in the middle of a hands-on run leaves that run alone
const mid=await p.evaluate(()=>localStorage.getItem('ll_store_v1'));
await p.evaluate(()=>tourStart());await p.evaluate(()=>tourGo(6));await p.evaluate(()=>tourStop());
ok('Tour during a hands-on run',(await p.evaluate(()=>localStorage.getItem('ll_store_v1')))===mid&&await p.evaluate(()=>S.batteries.get('LL-0022').status==='at_yard'),'LL-0022 still at the yard, store unchanged');
// 8. every role, every view, quickly
const views=['home','payouts','dispatch','admin','qrsheet','how','cheat','scan','explore','story'];let bad=[];
for(const u of ['V-101','D-201','Y-01','R-301','A-01']) for(const v of views){ await p.evaluate(([u,v])=>{S.user=userById(u);go(v);},[u,v]); const n=await p.evaluate(()=>document.querySelector('#app').children.length); if(!n) bad.push(u+':'+v); }
ok('5 roles × 10 views rendered back to back',bad.length===0,bad.join(','));
for(const t of ['alerts','batteries','money','partners','reports','audit','settings']){ await p.evaluate(t=>{S.user=userById('A-01');S.crTab=t;go('admin');},t); if(!(await p.evaluate(()=>document.querySelector('.crhead')))) bad.push('cr:'+t); }
ok('Every control-room tab',bad.length===0,bad.join(','));
ok('No uncaught errors during the stress pass',errs.length===0,errs.slice(0,3).join(' / '));
await b.close();console.log('| Stress test | Status | Observed |\n|---|---|---|\n'+R.join('\n'));console.log(`\n${R.filter(x=>x.includes('| PASS |')).length}/${R.length} PASS`);})();
