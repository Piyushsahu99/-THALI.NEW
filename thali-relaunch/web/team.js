(function(){
 'use strict';
 const T=window.Thali,E=T.element,$=id=>document.getElementById(id),detail=$('detail'),dc=$('detail-content');
 let token='',records=[],cursor=null,loading=false;
 const tokenKey='thali-admin-token',oauthKey='thali-oauth-pkce';
 const callback=location.origin+location.pathname;
 const domain=String(T.config.cognitoDomain||'').replace(/\/$/,'');
 function bytes(count){const b=new Uint8Array(count);crypto.getRandomValues(b);return b}
 function b64url(b){return btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
 function configured(){return !!(domain.startsWith('https://')&&T.config.clientId)}
 async function signIn(){
   if(!configured())throw new Error('Team sign-in is not configured. Contact the administrator.');
   const verifier=b64url(bytes(48)),state=b64url(bytes(24));const challenge=b64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));
   sessionStorage.setItem(oauthKey,JSON.stringify({verifier,state}));
   const q=new URLSearchParams({client_id:T.config.clientId,response_type:'code',redirect_uri:callback,scope:'openid',state,code_challenge:challenge,code_challenge_method:'S256'});
   location.assign(domain+'/oauth2/authorize?'+q);
 }
 async function handleAuth(){
   const params=new URLSearchParams(location.search);
   if(!params.has('code')&&!params.has('error'))return;
   const saved=JSON.parse(sessionStorage.getItem(oauthKey)||'null');sessionStorage.removeItem(oauthKey);
   history.replaceState({},'',location.pathname);
   if(!configured()||!saved||params.get('state')!==saved.state||params.has('error'))throw new Error('Sign-in could not be completed. Try again.');
   const res=await fetch(domain+'/oauth2/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'authorization_code',client_id:T.config.clientId,redirect_uri:callback,code:params.get('code'),code_verifier:saved.verifier})});
   const json=await res.json();if(!res.ok||!json.access_token)throw new Error('Could not exchange sign-in code.');
   sessionStorage.setItem(tokenKey,json.access_token);
 }
 function signOut(){sessionStorage.removeItem(tokenKey);token='';if(configured())location.assign(domain+'/logout?'+new URLSearchParams({client_id:T.config.clientId,logout_uri:callback}));else location.reload()}
 $('signin').onclick=()=>signIn().catch(e=>$('auth-error').textContent=e.message);$('signout').onclick=signOut;
 function render(){
   const selected=records.filter(r=>(!$('kind-filter').value||r.type===$('kind-filter').value)&&(!$('status-filter').value||r.status===$('status-filter').value));
   $('queue').replaceChildren();for(const r of selected){const row=E('tr'),name=E('td');name.append(E('strong',r.organisation||r.name||'Request'),E('div',r.id.slice(0,8),'form-note'));const status=E('td');status.append(E('span',T.labels[r.status]||r.status,'status-badge'));const action=E('td');const b=E('button','Review','btn outline small');b.onclick=()=>showDetail(r);action.append(b);row.append(name,E('td',T.kinds[r.type]),E('td',r.city),status,E('td',T.date(r.createdAt)),action);$('queue').append(row)}
   $('queue-empty').hidden=!!selected.length;$('load-more').hidden=!cursor;
 }
 async function loadMore(reset=false){
   if(loading)return;loading=true;$('queue-error').textContent='';$('refresh').disabled=true;$('load-more').disabled=true;
   try{if(reset){cursor=null;records=[]}const q=cursor?'?cursor='+encodeURIComponent(cursor):'';const data=await T.api('/admin/requests'+q,{token});records.push(...data.items);cursor=data.nextCursor||null;render()}
   catch(err){$('queue-error').textContent=err.message}
   finally{loading=false;$('refresh').disabled=false;$('load-more').disabled=false}
 }
 const detailNames={id:'Tracking reference',type:'Program',status:'Status',name:'Name',phone:'Phone',city:'City',organisation:'Organisation',source:'Source',foodType:'Food type',foodDescription:'Food details',estimatedMeals:'Estimated portions',preparedAt:'Prepared / packed',pickupBy:'Pickup deadline',storage:'Storage',allergens:'Allergens',address:'Pickup address',drive:'Preferred drive',amount:'Pledged amount (₹)',verifiedAmount:'Confirmed amount (₹)',notes:'Request notes',supportRole:'Student support role',supportType:'Support area',area:'Area',availability:'Availability',partnerType:'Partner type',createdAt:'Submitted',updatedAt:'Last update',actualMeals:'Actual meals served',distributionRef:'Distribution reference',distributionSite:'Distribution location',coordinatorNote:'Latest coordinator note',fundingRef:'Funding verification reference',collector:'Assigned collector / coordinator',untouched:'Untouched surplus',safe:'Safety declaration'};
 function showDetail(r){
   $('detail-title').textContent=T.kinds[r.type]||'Request';dc.replaceChildren();
   const grid=E('div',undefined,'detail-grid');for(const [k,label] of Object.entries(detailNames)){if(r[k]===undefined||r[k]==='')continue;const x=E('div');let val=r[k];if(k==='type')val=T.kinds[val];if(k==='status')val=T.labels[val];if(k.endsWith('At')||k==='pickupBy')val=T.date(val);if(typeof val==='boolean')val=val?'Yes':'No';x.append(E('small',label),E('strong',String(val)));grid.append(x)}dc.append(grid);
   const next=T.nextStates(r);if(!next.length){dc.append(E('p','This request is closed. Contact the administrator for any correction.','form-note'));detail.showModal();return}
   const form=E('form'),fields=E('div',undefined,'form-grid');function field(name,label,type,max=160){
     const wrapper=E('div',undefined,'field'),l=E('label',label+' *');l.htmlFor='update-'+name;const i=E('input');i.name=name;i.id=l.htmlFor;i.type=type;i.required=true;if(type==='number'){i.min=1;i.max=max;i.step=1}else{i.maxLength=max}wrapper.append(l,i);fields.append(wrapper);return i
   }
   const label=E('label','Next status *'),select=E('select'),wrap=E('div',undefined,'field');select.id='next-status';label.htmlFor=select.id;select.name='status';for(const n of next){const o=E('option',T.labels[n]);o.value=n;select.append(o)}wrap.append(label,select);
   const note=E('div',undefined,'field full'),nl=E('label','Coordinator note *');nl.htmlFor='coordinator-note';const nt=E('textarea');nt.id=nl.htmlFor;nt.name='coordinatorNote';nt.required=true;nt.maxLength=500;note.append(nl,nt);
   const updateFields=()=>{fields.replaceChildren(wrap,note);
     if(select.value==='accepted'&&r.type==='food'){field('collector','Assigned collector / coordinator','text');const l=E('label',undefined,'checkline'),i=E('input');i.type='checkbox';i.name='safetyReviewed';i.required=true;l.append(i,E('span','I have reviewed the food suitability, timing and storage details; pickup and destination arrangements can be confirmed.'));fields.append(l)}
     if(select.value==='funded'){field('verifiedAmount','Verified amount received (₹)','number',1000000);field('fundingRef','Internal funding verification reference','text')}
     if(select.value==='completed'&&['food','sponsor'].includes(r.type)){field('actualMeals','Actual verified meals distributed','number',100000);field('distributionRef','Unique distribution reference','text',80);field('distributionSite','Distribution location (no recipient PII)','text');const l=E('label',undefined,'checkline'),i=E('input');i.type='checkbox';i.name='verified';i.required=true;l.append(i,E('span','I verified the count and confirm it has not been counted under any other request.'));fields.append(l)}
   };select.onchange=updateFields;updateFields();
   const action=E('div',undefined,'form-actions'),submit=E('button','Save update','btn primary');submit.type='submit';action.append(submit);const error=E('p','','error');error.setAttribute('role','alert');form.append(fields,action,error);dc.append(form);
   form.onsubmit=async e=>{e.preventDefault();error.textContent='';const body=Object.fromEntries(new FormData(form));body.version=r.version;for(const k of ['verifiedAmount','actualMeals'])if(k in body)body[k]=Number(body[k]);for(const k of ['verified','safetyReviewed'])if(k in body)body[k]=true;submit.disabled=true;try{await T.api('/admin/requests/'+r.id,{method:'PATCH',token,body});detail.close();T.toast('Request updated.');await loadMore(true)}catch(err){error.textContent=err.message;submit.disabled=false}};
   detail.showModal();
 }
 $('detail-close').onclick=()=>detail.close();$('kind-filter').onchange=render;$('status-filter').onchange=render;$('refresh').onclick=()=>loadMore(true);$('load-more').onclick=()=>loadMore();
 async function start(){
   if(T.demo){$('notice').hidden=false;$('notice').textContent='Preview workspace — use fictional information only. Changes are session-only and never affect real foundation data.';$('workspace').hidden=false;await loadMore(true);return}
   try{await handleAuth()}catch(e){$('auth-error').textContent=e.message}
   token=sessionStorage.getItem(tokenKey)||'';
   if(!token){$('auth').hidden=false;return}
   $('signout').hidden=false;$('workspace').hidden=false;await loadMore(true)
 }
 start();
})();
