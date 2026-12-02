// Stress test of the narrated story with a stand-in speech engine (headless Chromium has no voices).
// The fake engine speaks at a realistic pace (~13 chars/s at rate), fires onstart/onend, and records
// every utterance and whether one was cut off by cancel() mid-sentence.
const {chromium}=require('playwright');
const fake=`(()=>{const log=[];window.__say=log;let q=[],cur=null,t=null;
 const run=()=>{if(cur||!q.length)return;cur=q.shift();const u=cur;const ms=u.text.length/(14*u.rate)*1000;u.__start=performance.now();
  setTimeout(()=>u.onstart&&u.onstart(),5);t=setTimeout(()=>{log.push({text:u.text,lang:u.lang,rate:u.rate,voice:u.voice&&u.voice.name,ms:Math.round(ms),cut:false});cur=null;u.onend&&u.onend();run();},ms);};
 const voices=[{name:'Basic English',lang:'en-US',localService:true},{name:'Google English India Natural',lang:'en-IN',localService:false},{name:'Hindi Basic',lang:'hi-IN',localService:true},{name:'Microsoft Swara Online (Natural) - Hindi',lang:'hi-IN',localService:false}];
 const ss={getVoices:()=>voices,speak:u=>{q.push(u);run();},cancel:()=>{if(cur){log.push({text:cur.text,cut:true,after:Math.round(performance.now()-cur.__start)});clearTimeout(t);cur=null;}q=[];},onvoiceschanged:null,speaking:false,pending:false};
 Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});
 window.SpeechSynthesisUtterance=function(text){this.text=text;this.rate=1;this.pitch=1;this.lang='';};})();`;
(async()=>{const b=await chromium.launch();
for(const lang of ['en','hi']){
 const p=await b.newPage();await p.addInitScript(fake);await p.addInitScript(l=>{try{localStorage.setItem('ll_story_lang',l);localStorage.setItem('ll_story_sound','1');}catch(e){}},lang);
 await p.goto('http://localhost:8765/#story');await p.reload();await p.waitForSelector('#stPlay');await p.click('#stPlay');
 const t0=Date.now();await p.waitForFunction(()=>typeof ST!=="undefined"&&ST.ended,null,{timeout:90000});const dur=(Date.now()-t0)/1000;
 const log=await p.evaluate(()=>window.__say);
 const cut=log.filter(x=>x.cut&&x.after>200);
 console.log(`\n[${lang}] story ran ${dur.toFixed(1)} s (hard stop 70 s), ${log.filter(x=>!x.cut).length} sentences spoken, ${cut.length} cut off mid-sentence, voice: ${log[0]&&log[0].voice}, rate ${log[0]&&log[0].rate}`);
 log.filter(x=>!x.cut).forEach(x=>console.log(`  ${String(x.ms).padStart(5)} ms  ${x.text}`));
 if(cut.length) console.log('  CUT:',JSON.stringify(cut));
 const scamRisk=log.some(x=>/\bscan\b/i.test(x.text||''));console.log('  bare "scan" spoken anywhere: '+scamRisk);
 await p.close();}
await b.close();})();
