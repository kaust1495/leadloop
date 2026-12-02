// Times the #tour with a stand-in speech engine (headless Chromium has no voices).
// "speaks" = engine talks at ~14 chars/s × rate; "blocked" = engine never starts, as a browser does before the first tap.
const {chromium}=require('playwright');
const fake=mode=>`(()=>{const log=[];window.__say=log;let q=[],cur=null,t=null;const blocked=${mode==='blocked'};
 const run=()=>{if(blocked||cur||!q.length)return;cur=q.shift();const u=cur;const ms=u.text.length/(14*u.rate)*1000;u.__s=performance.now();
  setTimeout(()=>u.onstart&&u.onstart(),5);t=setTimeout(()=>{log.push({text:u.text,ms:Math.round(ms),cut:false});cur=null;u.onend&&u.onend();run();},ms);};
 const voices=[{name:'Google English India Natural',lang:'en-IN',localService:false},{name:'Microsoft Swara Online (Natural) - Hindi',lang:'hi-IN',localService:false}];
 Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>voices,speak:u=>{q.push(u);run();},cancel:()=>{if(cur){log.push({text:cur.text,cut:true,after:Math.round(performance.now()-cur.__s)});clearTimeout(t);cur=null;}q=[];},onvoiceschanged:null},configurable:true});
 window.SpeechSynthesisUtterance=function(x){this.text=x;this.rate=1;this.pitch=1;this.lang='';};})();`;
(async()=>{const b=await chromium.launch();
for(const mode of ['speaks','blocked']){
 const p=await b.newPage({viewport:{width:1920,height:1080}});await p.addInitScript(fake(mode));
 await p.goto('http://localhost:8765/#tour');await p.reload();
 await p.waitForFunction(()=>typeof TT!=='undefined'&&TT.on,null,{timeout:10000});const t0=Date.now();
 await p.waitForFunction(()=>TT.i===TOUR.length-1,null,{timeout:120000});const dur=(Date.now()-t0)/1000;
 const log=await p.evaluate(()=>window.__say);const cut=log.filter(x=>x.cut&&x.after>200);
 const blk=await p.evaluate(()=>[TT.vBlocked, (document.querySelector('#tVoice')||{}).textContent]);
 console.log(`\n[${mode}] start → end card: ${dur.toFixed(1)} s · sentences spoken ${log.filter(x=>!x.cut).length} · cut mid-sentence ${cut.length} · voice button: "${blk[1]}"`);
 log.filter(x=>!x.cut).forEach(x=>console.log(`   ${String(x.ms).padStart(5)} ms  ${x.text}`));
 console.log('   bare "scan" spoken: '+log.some(x=>/\bscan\b/i.test(x.text)));
 await p.close();}
await b.close();})();
