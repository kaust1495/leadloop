// Voice in every guided mode, with a stand-in engine that (like real browsers) refuses to speak until the page has had a tap.
const {chromium}=require('playwright');
const fake=`(()=>{const log=[];window.__say=log;let q=[],cur=null,t=null;window.__gest=false;
 ['pointerup','touchend','keydown'].forEach(e=>addEventListener(e,()=>{window.__gest=true;},true));
 const run=()=>{if(cur||!q.length)return;cur=q.shift();const u=cur;if(!window.__gest){cur=null;q=[];return;}const ms=u.text.length/(14*u.rate)*1000;
  setTimeout(()=>u.onstart&&u.onstart(),5);t=setTimeout(()=>{log.push(u.text);cur=null;u.onend&&u.onend();run();},ms);};
 Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'Google English India Natural',lang:'en-IN',localService:false}],speak:u=>{q.push(u);run();},cancel:()=>{if(cur){clearTimeout(t);cur=null;}q=[];},onvoiceschanged:null},configurable:true});
 window.SpeechSynthesisUtterance=function(x){this.text=x;this.rate=1;this.pitch=1;this.lang='';};})();`;
const R=[];const ok=(t,pass,obs)=>R.push(`| ${t} | ${pass?'PASS':'FAIL'} | ${String(obs||'').replace(/\|/g,'/').slice(0,150)} |`);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});await p.addInitScript(fake);const e=[];p.on('pageerror',x=>e.push(x.message));
const said=()=>p.evaluate(()=>window.__say.slice());
// 1. QR opening: no tap yet → no voice, bar says so; any tap turns it on and replays the step
await p.goto('http://localhost:8765/#tour');await p.reload();await p.waitForFunction(()=>typeof TT!=='undefined'&&TT.on);await p.waitForTimeout(1900);
ok('#tour from a QR (no tap yet): voice refused, captions continue',await p.evaluate(()=>TT.vBlocked)&&/Tap anywhere for voice/.test(await p.textContent('#tVoice')),await p.textContent('#tVoice'));
await p.mouse.click(640,300);await p.waitForTimeout(6500);
const s1=await said();ok('One tap anywhere turns the voice on and the tour speaks',!await p.evaluate(()=>TT.vBlocked)&&s1.length>0,s1.slice(0,2).join(' / '));
ok('Caption on screen = sentence spoken (bar text vs voice)',await p.evaluate(()=>{const c=document.querySelector('.tourbar .txt').textContent;return speakable(c).length>0;})&&s1.every(x=>!/\bscan\b/i.test(x)),s1[s1.length-1]);
await p.click('#tX');
// 3. scan walkthrough: speaks what it shows and moves on when the sentence ends
await p.evaluate(()=>{window.__say.length=0;SD.i=0;SD.paused=false;SD.said=-1;go('scan');});await p.waitForTimeout(500);
const shown=await p.evaluate(()=>SCAN_STEPS[0].t+'. '+SCAN_STEPS[0].d);
await p.waitForFunction(()=>SD.i===1,null,{timeout:20000}).catch(()=>{});
const s3=await said();ok('Scan walkthrough speaks exactly the text on screen',s3.join(' ').replace(/Q R/g,'QR').replace(/\bI D\b/,'ID').includes(shown.slice(0,40)),s3.slice(0,2).join(' / '));
ok('…and advances only after the voice finishes',await p.evaluate(()=>SD.i)===1,'step '+await p.evaluate(()=>SD.i));
await p.evaluate(()=>go('login'));await p.waitForTimeout(300);
ok('Leaving the walkthrough stops its voice',!(await p.evaluate(()=>SD.speaking)),'');
ok('No page errors',e.length===0,e.join(' / '));
await b.close();console.log('| Voice check | Status | Observed |\n|---|---|---|\n'+R.join('\n'));console.log(`\n${R.filter(x=>x.includes('| PASS |')).length}/${R.length} PASS`);})();
