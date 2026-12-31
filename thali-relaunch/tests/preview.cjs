const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const mem=new Map();
const ctx={window:{THALI_CONFIG:{}},sessionStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)},crypto:require('node:crypto').webcrypto,Intl,Date,JSON,Number,Error};
vm.createContext(ctx);vm.runInContext(readFileSync('web/core.js','utf8'),ctx);
const T=ctx.window.Thali;const call=(p,m,b)=>T.api(p,{method:m,body:b});
(async()=>{
  assert.equal(T.demo,true);
  const data={type:'food',name:'Fictional',phone:'9999999999',city:'Test',address:'Private address',estimatedMeals:25,pickupBy:new Date(Date.now()+3600000).toISOString()};
  const r=await call('/requests','POST',data);assert.equal(r.status,'requested');assert(!('phone' in r));
  assert.equal((await T.api('/impact')).meals,0);
  const track=await T.api('/track/'+r.id);assert(!('address' in track));
  async function change(id,version,status,fields={}){return call('/admin/requests/'+id,'PATCH',{version,status,coordinatorNote:'Fictional note',...fields})}
  await assert.rejects(()=>change(r.id,1,'completed'));
  await change(r.id,1,'reviewing');
  await assert.rejects(()=>change(r.id,2,'accepted'));
  await change(r.id,2,'accepted',{collector:'Test',safetyReviewed:true});
  await change(r.id,3,'collected');
  assert.equal((await T.api('/impact')).meals,0);
  await change(r.id,4,'completed',{actualMeals:17,distributionRef:'SAMPLE-1',distributionSite:'Test',verified:true});
  assert.equal((await T.api('/impact')).meals,17);
  assert.equal((await T.api('/impact')).rescues,1);
  assert.equal((await T.api('/track/'+r.id)).actualMeals,17);
  await assert.rejects(()=>change(r.id,5,'completed'));
  const r2=await call('/requests','POST',data);
  await change(r2.id,1,'reviewing');await change(r2.id,2,'accepted',{collector:'Test',safetyReviewed:true});await change(r2.id,3,'collected');
  await assert.rejects(()=>change(r2.id,4,'completed',{actualMeals:10,distributionRef:'sample-1',distributionSite:'Test',verified:true}));
  assert.equal((await T.api('/impact')).meals,17);
  const s=await call('/requests','POST',{type:'sponsor',amount:500,estimatedMeals:10});
  await change(s.id,1,'reviewing');await change(s.id,2,'accepted');await change(s.id,3,'funded',{verifiedAmount:500,fundingRef:'FAKE-1'});
  assert.equal((await T.api('/impact')).meals,17);
  await change(s.id,4,'completed',{actualMeals:10,distributionRef:'SAMPLE-2',distributionSite:'Test',verified:true});
  assert.equal((await T.api('/impact')).meals,27);assert.equal((await T.api('/impact')).drives,1);
  console.log('PASS: preview intake, redaction, lifecycle, duplicate protection, funded pledge exclusion and verified impact.');
})().catch(e=>{console.error(e);process.exitCode=1})
