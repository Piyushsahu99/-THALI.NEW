const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:4173');
 await page.screenshot({path:'/tmp/thali-desktop.png',fullPage:true});
 assert.equal(await page.locator('#demo-notice').isVisible(),true);
 assert.equal(await page.locator('.hero-photo img').evaluate(x=>x.complete&&x.naturalWidth>0),true);
 await page.getByRole('button',{name:'Request a food pickup'}).click();
 for(const [k,v] of Object.entries({name:'Test User',phone:'9999999999',city:'Kanpur',organisation:'Test kitchen',foodDescription:'Dal and rice',estimatedMeals:'20',address:'TEST ADDRESS'}))await page.locator('#field-'+k).fill(v);
 for(const [k,v] of Object.entries({source:'Restaurant',foodType:'Vegetarian',storage:'Hot holding'}))await page.locator('#field-'+k).selectOption(v);
 const ist=new Date(Date.now()+19800000);
 const local=(delta)=>new Date(ist.getTime()+delta).toISOString().slice(0,16);
 await page.locator('#field-preparedAt').fill(local(-600000));await page.locator('#field-pickupBy').fill(local(3600000));
 for(const k of ['untouched','safe','consent'])await page.locator('[name="'+k+'"]').check();
 await page.getByRole('button',{name:'Submit preview request'}).click();
 await page.getByRole('heading',{name:'Preview request created'}).waitFor();
 const ref=await page.locator('.ref-code').innerText();assert.match(ref,/^[0-9a-f-]{36}$/);
 await page.getByRole('button',{name:'Track request',exact:true}).last().click();
 await page.getByText('Submitted',{exact:true}).first().waitFor();
 assert.equal(await page.getByText('TEST ADDRESS',{exact:true}).count(),0);
 await page.locator('#dialog-close').click();
 await page.getByRole('link',{name:'Team workspace'}).click();
 await page.getByRole('heading',{name:'Request queue'}).waitFor();
 async function transition(status,extra={}){
   await page.getByRole('button',{name:'Review'}).click();
   await page.locator('#next-status').selectOption(status);
   await page.locator('#coordinator-note').fill('Fictional verification note');
   for(const [k,v] of Object.entries(extra)){
      const field=page.locator('[name="'+k+'"]');if(v===true)await field.check();else await field.fill(String(v));
   }
   await page.getByRole('button',{name:'Save update'}).click();
   await page.locator('#detail').waitFor({state:'hidden'});
   await page.getByRole('button',{name:'Review'}).waitFor();
 }
 await transition('reviewing');await transition('accepted',{collector:'Test coordinator',safetyReviewed:true});await transition('collected');await transition('completed',{actualMeals:17,distributionRef:'TEST-DRIVE-1',distributionSite:'Test community',verified:true});
 await page.screenshot({path:'/tmp/thali-team.png',fullPage:true});
 await page.getByRole('link',{name:'Back to website'}).click();
 await page.waitForFunction(()=>document.querySelector('#served').textContent==='17');
 assert.equal(await page.locator('#rescued').innerText(),'1');
 await page.getByRole('button',{name:'Track request',exact:true}).first().click();
 await page.locator('#track-ref').fill(ref);await page.getByRole('button',{name:'Find request'}).click();
 await page.getByText('Completed',{exact:true}).waitFor();
 await page.locator('#dialog-close').click();
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:'/tmp/thali-mobile.png',fullPage:true});
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);assert.equal(overflow,false);
 await page.locator('#menu-toggle').click();await page.getByRole('navigation').getByRole('button',{name:'Donate food'}).click();assert.equal(await page.locator('dialog').isVisible(),true);
 assert.deepEqual(errors,[]);
 console.log('PASS: desktop/mobile layout, food intake, private tracker, review, accepted, collected, completed, verified impact, mobile navigation; no browser errors.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)})
