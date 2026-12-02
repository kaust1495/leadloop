const fs=require('fs');const {chromium}=require('playwright');const R=[];const ok=(t,pass,obs)=>R.push(`| ${t} | ${pass?'PASS':'FAIL'} | ${String(obs||'').slice(0,140)} |`);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('http://localhost:8765/');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('ll_user','A-01');});await p.reload();await p.waitForFunction(()=>typeof S!=='undefined'&&S.dbState==='ready');
await p.evaluate(()=>{S.user=userById('A-01');go('qrsheet');});await p.waitForTimeout(500);
ok('Page shows the 16-sticker jury set first',await p.evaluate(()=>document.querySelectorAll('.jury-grid .qrc').length===16),await p.evaluate(()=>document.querySelectorAll('.jury-grid .qrc').length+' cards'));
ok('All 32 are still available, folded away',await p.evaluate(()=>{const d=document.querySelector('details.qr-more');return !!d&&!d.open&&d.querySelectorAll('.qrc').length===32;}),'');
const roles=await p.evaluate(()=>[...document.querySelectorAll('.jury-grid .jrole')].map(x=>x.textContent));ok('Each sticker says which role to choose',roles.length===16&&roles.every(r=>/^Choose: /.test(r)),[...new Set(roles)].join(' / '));
await p.screenshot({path:'out/after3/qrpage.png',fullPage:false});
// codes on the page decode to the right links (page is served from localhost, so the printed address is blank-> uses page address)
await p.fill('#qrBase','https://robinhood-leadloop.vercel.app/');await p.dispatchEvent('#qrBase','change');await p.waitForTimeout(400);
const links=await p.evaluate(async()=>{const out=[];for(const c of document.querySelectorAll('.jury-grid .qrc')){const svg=c.querySelector('svg');const xml=new XMLSerializer().serializeToString(svg);const img=new Image();img.src='data:image/svg+xml;base64,'+btoa(xml);await img.decode().catch(()=>{});const cv=document.createElement('canvas');cv.width=cv.height=400;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,400,400);x.drawImage(img,0,0,400,400);const d=x.getImageData(0,0,400,400);const q=jsQR(d.data,400,400);out.push(q?q.data:null);}return out;});
const want=[21,22,23,24,25,26,15,16,17,18,10,12,1,3,7,8].map(n=>'https://robinhood-leadloop.vercel.app/#LL-'+String(n).padStart(4,'0'));
ok('Codes on the page decode to the intended links, in order',JSON.stringify(links)===JSON.stringify(want),links.filter(x=>!x).length+' unreadable');
// print → PDF: one page
await p.emulateMedia({media:'print'});await p.pdf({path:'out/sheet/page_print.pdf',format:'A4',printBackground:true});
const pages=require('child_process').execSync('pdfinfo out/sheet/page_print.pdf | grep Pages').toString().trim();
ok('Printing the page gives one A4 sheet',/Pages:\s+1$/.test(pages),pages);
ok('No page errors',e.length===0,e.join(' / '));
await b.close();console.log('| QR stickers page | Status | Observed |\n|---|---|---|\n'+R.join('\n'));console.log(`\n${R.filter(x=>x.includes('| PASS |')).length}/${R.length} PASS`);})();
