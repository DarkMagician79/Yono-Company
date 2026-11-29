const { chromium } = require('@playwright/test');
(async()=>{const b=await chromium.launch();const slug=process.argv[2];
for (const w of [360,390,768,1440]) for (const [n,u] of [['home','/'],['dir','/yono-games/'],['profile',slug]]) {
 const p=await b.newPage({viewport:{width:w,height:900}});await p.goto('http://127.0.0.1:4322'+u);
 await p.screenshot({path:`reports/ui-audit/${n}-${w}.png`,fullPage:w<1000&&n!=='home'?false:false});
 if(n==='dir'&&w===360){const h=await p.evaluate(()=>[document.querySelector('.filters')?.offsetHeight, document.querySelector('.app-card')?.offsetHeight, document.documentElement.scrollHeight, document.querySelectorAll('.app-card').length]);console.log('dir360',h);}
 await p.close();}
await b.close();})();
