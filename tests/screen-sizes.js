const {chromium}=require('playwright');const out=process.argv[2];
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[360,800],[375,812],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1440,900],[1920,1080]]){
 const p=await b.newPage({viewport:{width:w,height:h}});const e=[];p.on('pageerror',x=>e.push(x.message));
 await p.goto('http://localhost:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(900);
 const home=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.body.scrollHeight,Math.round(document.querySelector('#startTour').getBoundingClientRect().bottom)]);
 await p.evaluate(()=>go('explore'));await p.waitForTimeout(500);const ex=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('#app *')].filter(el=>{const r=el.getBoundingClientRect();return r.right>innerWidth+1&&r.width>0&&getComputedStyle(el).position!=='fixed'}).length]);
 await p.evaluate(()=>{go('login');tourStart();});await p.waitForTimeout(400);await p.click('#tPause');await p.evaluate(()=>tourGo(4));await p.waitForTimeout(500);
 const tb=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,Math.round(document.querySelector('.tourbar').getBoundingClientRect().height),[...document.querySelectorAll('.tourbar button')].filter(x=>x.offsetParent).map(x=>Math.round(x.getBoundingClientRect().height)).filter(v=>v<36).length]);
 if(w===1920) await p.screenshot({path:out+'/vp1920_tour.png'});
 if(w===1920){await p.evaluate(()=>{tourStop();});await p.waitForTimeout(400);await p.screenshot({path:out+'/vp1920_home.png'});}
 console.log(`${w}x${h}: home overflow ${home[0]} · height ${home[1]} · main button bottom ${home[2]}${home[2]<=h?' (visible)':' (below fold)'} | explore overflow ${ex[0]}, elements past edge ${ex[1]} | tour bar overflow ${tb[0]}, height ${tb[1]}px | errors ${e.length}`);await p.close();}
await b.close();})();
