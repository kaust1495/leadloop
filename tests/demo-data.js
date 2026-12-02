const {chromium}=require('playwright');const R=[];const ok=(t,pass,obs)=>R.push(`| ${t} | ${pass?'PASS':'FAIL'} | ${String(obs||'').replace(/\|/g,'/').slice(0,140)} |`);
(async()=>{const b=await chromium.launch();const p=await b.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
const ready=()=>p.waitForFunction(()=>typeof S!=='undefined'&&S.dbState==='ready'&&S.batteries.size>0);
await p.goto('http://localhost:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await ready();
const newest=await p.evaluate(()=>{const st=JSON.parse(localStorage.getItem('ll_store_v1'));return st['meta/seed'];});
ok('Fresh copy is moved to today',Date.now()-newest.anchor<4*3600e3,'anchor '+new Date(newest.anchor).toISOString());
const vals=await p.evaluate(()=>{const r={};for(const u of ['Y-01','Y-02','R-301','R-302','A-01','V-101']){S.user=userById(u);S.crTab='alerts';go(homeOf());r[u]=[...document.querySelectorAll('.tilem .v')].map(v=>v.textContent.trim());r[u+'_slip']=(document.querySelector('.slip .amt')||{}).textContent;}return r;});
ok('Yard, recycler and control-room tiles show figures',['Y-01','Y-02','R-301','R-302','A-01'].every(u=>vals[u].some(v=>/[1-9]/.test(v))),JSON.stringify(vals).slice(0,140));
ok('Scrap vendor "paid, last 30 days" is not zero',/[1-9]/.test(vals['V-101_slip']||''),vals['V-101_slip']);
// an untouched copy from an old visit is replaced
await p.evaluate(()=>{const st=JSON.parse(localStorage.getItem('ll_store_v1'));st['meta/seed'].anchor-=20*86400e3;st['batteries/LL-0001'].closedAt='2020-01-01T00:00:00.000Z';localStorage.setItem('ll_store_v1',JSON.stringify(st));});
await p.reload();await ready();
ok('An old untouched copy refreshes itself',await p.evaluate(()=>S.batteries.get('LL-0001').closedAt>'2026'),await p.evaluate(()=>S.batteries.get('LL-0001').closedAt));
// a copy with someone's work is kept
await p.evaluate(()=>{const st=JSON.parse(localStorage.getItem('ll_store_v1'));st['meta/seed'].anchor-=20*86400e3;st['audit/AU-MINE']={id:'AU-MINE',at:new Date().toISOString(),by:'V-101',action:'Pickup logged',target:'LL-0021'};st['batteries/LL-0021'].status='picked_up';localStorage.setItem('ll_store_v1',JSON.stringify(st));});
await p.reload();await ready();
ok('A copy with records someone made is kept',await p.evaluate(()=>S.batteries.get('LL-0021').status==='picked_up'&&S.audit.has('AU-MINE')),'');
await p.evaluate(()=>{S.user=userById('A-01');S.crTab='settings';go('admin');});await p.click('#rst');await p.click('#rsGo');await ready();await p.waitForTimeout(500);
ok('Reset demo data gives a fresh, dated-today copy',await p.evaluate(()=>{const st=JSON.parse(localStorage.getItem('ll_store_v1'));return Date.now()-st['meta/seed'].anchor<4*3600e3&&S.batteries.get('LL-0021').status==='unused';}),'');
ok('No page errors',e.length===0,e.join(' / '));
await b.close();console.log('| Demo data check | Status | Observed |\n|---|---|---|\n'+R.join('\n'));console.log(`\n${R.filter(x=>x.includes('| PASS |')).length}/${R.length} PASS`);})();
