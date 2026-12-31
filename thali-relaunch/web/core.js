/* Shared request API, preview storage and safe DOM helpers. No live payment processing. */
(function () {
  'use strict';
  const config = window.THALI_CONFIG || {};
  const base = String(config.apiBase || '').replace(/\/$/, '');
  const demo = !base;
  const kinds = {food:'Food rescue',sponsor:'Meal sponsorship',student:'Student support',volunteer:'Volunteer',partner:'Partnership',contact:'Contact'};
  const labels = {requested:'Submitted',reviewing:'Under review',accepted:'Accepted',collected:'Collected',funded:'Funding confirmed',completed:'Completed',rejected:'Declined',cancelled:'Cancelled'};
  function nextStates(record) {
    const common = {requested:['reviewing','rejected','cancelled'],reviewing:['accepted','rejected','cancelled']};
    return common[record.status] || (
      record.type === 'food' ? ({accepted:['collected','cancelled'],collected:['completed','cancelled']}[record.status] || []) :
      record.type === 'sponsor' ? ({accepted:['funded','cancelled'],funded:['completed','cancelled']}[record.status] || []) :
      ({accepted:['completed','cancelled']}[record.status] || [])
    );
  }
  const storageKey='thali-preview-v1';
  function readDemo(){try{return JSON.parse(sessionStorage.getItem(storageKey)||'[]')}catch{return []}}
  function saveDemo(items){sessionStorage.setItem(storageKey,JSON.stringify(items))}
  function publicRecord(r){return {id:r.id,type:r.type,status:r.status,createdAt:r.createdAt,updatedAt:r.updatedAt,actualMeals:r.actualMeals||0,estimatedMeals:r.estimatedMeals||0}}
  function impact(items) {
    const done=items.filter(r=>r.status==='completed');
    return {meals:done.reduce((n,r)=>n+Number(r.actualMeals||0),0),rescues:done.filter(r=>r.type==='food').length,drives:done.filter(r=>r.type==='sponsor').length,students:done.filter(r=>r.type==='student'&&r.supportRole==='Request support').length};
  }
  async function api(path, options={}) {
    if(!demo) {
      const headers={Accept:'application/json'};
      if(options.body)headers['Content-Type']='application/json';
      if(options.token)headers.Authorization='Bearer '+options.token;
      const res=await fetch(base+path,{method:options.method||'GET',headers,body:options.body?JSON.stringify(options.body):undefined,cache:'no-store',credentials:'omit'});
      const data=await res.json().catch(()=>({}));
      if(!res.ok)throw new Error(data.error || (res.status===401?'Session expired. Sign in again.':'Request failed. Please try again.'));
      return data;
    }
    const items=readDemo();
    if(path==='/impact') return impact(items);
    if(path==='/requests'&&options.method==='POST'){
      const now=new Date().toISOString(), id=crypto.randomUUID();
      const record={...options.body,id,status:'requested',createdAt:now,updatedAt:now,version:1,actualMeals:0};
      items.push(record);saveDemo(items);return publicRecord(record);
    }
    if(path.startsWith('/track/')){
      const r=items.find(x=>x.id===path.slice(7));if(!r)throw new Error('Reference not found in this session.');return publicRecord(r);
    }
    if(path.split('?')[0]==='/admin/requests') return {items:[...items].reverse(),nextCursor:null};
    if(path.startsWith('/admin/requests/')&&options.method==='PATCH'){
      const r=items.find(x=>x.id===path.split('/').at(-1));
      if(!r||!nextStates(r).includes(options.body.status)||r.version!==options.body.version)throw new Error('This update is no longer valid. Refresh the queue.');
      const update={...options.body};
      if(!update.coordinatorNote?.trim())throw new Error('Enter a coordinator note.');
      if(r.type==='food'&&update.status==='accepted'&&(!update.safetyReviewed||!update.collector?.trim()))throw new Error('Review food safety and assign a collector.');
      if(r.type==='food'&&['accepted','collected'].includes(update.status)&&Date.parse(r.pickupBy)<=Date.now())throw new Error('Pickup deadline has passed.');
      if(r.type==='sponsor'&&update.status==='funded'&&(!Number.isInteger(update.verifiedAmount)||update.verifiedAmount<1||!update.fundingRef?.trim()))throw new Error('Confirm funding and its verification reference.');
      if(['food','sponsor'].includes(r.type)&&update.status==='completed'){
        update.distributionRef=String(update.distributionRef||'').trim().toUpperCase();
        if(!update.verified||!Number.isInteger(update.actualMeals)||update.actualMeals<1||!update.distributionSite?.trim()||!/^[A-Z0-9][A-Z0-9._-]{2,79}$/.test(update.distributionRef))throw new Error('Provide a verified count, location and unique reference (3–80 letters, numbers, dots, hyphens, underscores).');
        if(items.some(x=>x.distributionRef===update.distributionRef))throw new Error('Distribution reference already recorded.');
      }
      Object.assign(r,update,{version:r.version+1,updatedAt:new Date().toISOString()});saveDemo(items);return r;
    }
    throw new Error('Unknown preview action.');
  }
  function element(tag, text, cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=String(text);if(cls)el.className=cls;return el}
  function toast(msg){const el=document.getElementById('toast');if(!el)return;el.textContent=msg;el.hidden=false;setTimeout(()=>{el.hidden=true},4000)}
  async function copy(text){try{await navigator.clipboard.writeText(text);toast('Reference copied.')}catch{toast('Select and copy the reference manually.')}}
  const nice=n=>new Intl.NumberFormat('en-IN').format(Number(n)||0);
  function date(value){if(!value)return '—';const d=new Date(value);return isNaN(d)?'—':d.toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'})}
  window.Thali={config,base,demo,kinds,labels,nextStates,api,element,toast,copy,nice,date};
})();
