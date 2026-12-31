(function(){
  'use strict';
  const T=window.Thali, dialog=document.getElementById('dialog'), content=document.getElementById('dialog-content'), title=document.getElementById('dialog-title'), kicker=document.getElementById('dialog-kicker');
  const configs={
    food:{title:'Request a food pickup',intro:'Tell us about safe, untouched surplus food. Submission is a request, not a guaranteed pickup.',fields:[
      ['source','Food source','select',['Restaurant','Hostel or college mess','Caterer or event kitchen','Community kitchen','Other']],
      ['organisation','Organisation / kitchen name','text'],['foodType','Food type','select',['Vegetarian','Non-vegetarian','Mixed / packed','Sealed packaged food']],['foodDescription','Food description','textarea'],
      ['estimatedMeals','Estimated meal portions','number'],['preparedAt','Prepared / packed at','datetime-local'],['pickupBy','Available for pickup until','datetime-local'],['storage','Current storage condition','select',['Hot holding','Refrigerated / cold holding','Room temperature','Sealed shelf-stable packaged food','Unsure']],
      ['allergens','Known allergens / ingredients (if any)','text',null,false],['address','Pickup address and landmark','textarea']
    ]},
    sponsor:{title:'Sponsor a meal drive',intro:'Pledge support for a separately planned drive. No payment is taken here; the foundation will confirm the cost, location and payment process.',fields:[['drive','Preferred distribution area','select',['Hospital surroundings','Railway station surroundings','Community area','Where needed most']],['amount','Pledge amount (₹)','number'],['estimatedMeals','Target meal portions (optional)','number',null,false],['notes','Preferred date / occasion or instructions','textarea',null,false]]},
    student:{title:'Student support',intro:'Request help or offer educational essentials. Do not share identity documents, medical records or bank information here.',fields:[['supportRole','I want to','select',['Request support','Offer support']],['supportType','Support area','select',['Meals or food assistance','Educational essentials','Mentoring / opportunities','Other']],['organisation','College / institution (optional)','text',null,false],['notes','Briefly describe the support','textarea']]},
    volunteer:{title:'Become a volunteer',intro:'Join our community team and help coordinate food rescue or student support.',fields:[['area','Area / city','text'],['availability','Availability','select',['Weekdays','Weekends','Flexible']],['notes','How would you like to help?','textarea']]},
    partner:{title:'Partner with Thali',intro:'Restaurants, colleges, NGOs and companies can collaborate on ongoing community support.',fields:[['organisation','Organisation name','text'],['partnerType','Organisation type','select',['Restaurant / mess','College / student organisation','NGO / community group','Company / CSR','Other']],['notes','Proposed collaboration','textarea']]},
    contact:{title:'Contact the foundation',intro:'Send a general enquiry. Do not include sensitive documents or urgent requests.',fields:[['notes','How can we help?','textarea']]}
  };
  const common=[['name','Your name','text'],['phone','Contact number','tel'],['city','City','text']];
  let activeTrigger;
  const E=T.element;
  function setDialog(t,k='STEP2GETHER SOCIAL FOUNDATION'){title.textContent=t;kicker.textContent=k;content.replaceChildren()}
  function addField(grid,field){
    const [name,label,type,choices,required=true]=field;
    const wrap=E('div',undefined,'field'+(type==='textarea'?' full':''));
    const lab=E('label',label+(required?' *':''));lab.htmlFor='field-'+name;
    let input;
    if(type==='select'){input=E('select');const blank=E('option','Choose an option');blank.value='';input.append(blank);for(const choice of choices){let option=E('option',choice);option.value=choice;input.append(option)}}
    else if(type==='textarea'){input=E('textarea');input.maxLength=700}
    else {input=E('input');input.type=type;if(type==='number'){input.min=1;input.max=name==='amount'?1000000:100000;input.step=1}else if(type==='tel'){input.pattern='[+0-9 ()-]{8,20}';input.autocomplete='tel';input.maxLength=20}else if(type==='text'){input.maxLength=160}}
    input.name=name;input.id=lab.htmlFor;input.required=required;
    if(name==='name')input.autocomplete='name';if(name==='city')input.autocomplete='address-level2';
    if(type==='datetime-local'){const note=E('small','Use India Standard Time (IST).','form-note');wrap.append(lab,input,note)}else wrap.append(lab,input);grid.append(wrap);
  }
  function checkbox(parent,name,label,req=true){
    const l=E('label',undefined,'checkline'),input=E('input');input.type='checkbox';input.name=name;input.required=req;l.append(input,E('span',label));parent.append(l);
  }
  function openForm(type){
    const cfg=configs[type];setDialog(cfg.title);content.append(E('p',cfg.intro,'form-intro'));
    if(T.demo)content.append(E('p','Preview: use fictional contact details only. Nothing is sent to Step2gether.','team-warning'));
    const form=E('form'),grid=E('div',undefined,'form-grid');
    for(const f of [...common,...cfg.fields])addField(grid,f);
    if(type==='food'){
      const fs=E('fieldset'),leg=E('legend','Food safety declaration');fs.append(leg);
      checkbox(fs,'untouched','The food is untouched surplus, not from returned plates.');
      checkbox(fs,'safe','To the best of my knowledge it is not spoiled or contaminated, and I have described the storage conditions accurately.');
      grid.append(fs);
    }
    checkbox(grid,'consent','I agree that Step2gether may use my contact and request details to coordinate this enquiry.');
    const actions=E('div',undefined,'form-actions'),submit=E('button',T.demo?'Submit preview request':'Submit request','btn primary');submit.type='submit';actions.append(submit);
    const error=E('p','','error');error.setAttribute('role','alert');
    form.append(grid,actions,error,E('p','Your contact and pickup details are not displayed on the public tracker. Required fields are marked *.','form-note'));
    if(type==='sponsor'){
      const target=grid.querySelector('[name="estimatedMeals"]');
      const n=E('p','Target meal portions are a planning estimate, not a receipt or confirmed meal count.','form-note');target.parentElement.append(n);
      const calculator=E('div',undefined,'field full');calculator.classList.add('result-card');
      const calcTitle=E('strong','Optional meal estimator');const calcLabel=E('label','Your assumed cost per meal (₹; not an official foundation rate)');calcLabel.htmlFor='assumed-cost';
      const cost=E('input');cost.type='number';cost.id=calcLabel.htmlFor;cost.min=1;cost.max=100000;cost.step=1;cost.placeholder='Enter an assumption';
      const estimate=E('p','Enter a pledge and assumed meal cost.','form-note');estimate.setAttribute('aria-live','polite');
      const apply=E('button','Use estimated portions','btn outline small');apply.type='button';apply.disabled=true;
      const amount=grid.querySelector('[name="amount"]');
      const calculate=()=>{const a=Number(amount.value),c=Number(cost.value);const count=Number.isInteger(a)&&Number.isInteger(c)&&a>0&&a<=1000000&&c>0&&c<=100000?Math.floor(a/c):0;estimate.textContent=count>0?'Estimated portions: '+T.nice(count)+' (planning only)':'Enter a valid pledge and assumed meal cost.';apply.disabled=count<1||count>100000;return count;};
      cost.addEventListener('input',calculate);amount.addEventListener('input',calculate);apply.onclick=()=>{if(!apply.disabled)target.value=String(calculate());};calculator.append(calcTitle,calcLabel,cost,estimate,apply);grid.append(calculator);
    }
    form.addEventListener('submit',async e=>{
      e.preventDefault();error.textContent='';const data=Object.fromEntries(new FormData(form));data.type=type;
      ['estimatedMeals','amount'].forEach(k=>{if(data[k])data[k]=Number(data[k]);else delete data[k]});
      ['preparedAt','pickupBy'].forEach(k=>{if(data[k])data[k]=new Date(data[k]+':00+05:30').toISOString()});
      for(const k of ['untouched','safe','consent'])if(k in data)data[k]=true;
      if(type==='food'&&(Date.parse(data.pickupBy)<=Date.now()||Date.parse(data.preparedAt)>Date.now()||Date.parse(data.pickupBy)<=Date.parse(data.preparedAt))){error.textContent='Check the preparation time and future pickup deadline.';return;}
      submit.disabled=true;submit.textContent='Submitting…';
      try{const result=await T.api('/requests',{method:'POST',body:data});showReceipt(result)}catch(err){error.textContent=err.message;submit.disabled=false;submit.textContent=T.demo?'Submit preview request':'Submit request'}
    });
    content.append(form);
  }
  function showReceipt(record){
    setDialog(T.demo?'Preview request created':'Request received');
    const card=E('div',undefined,'result-card');card.append(E('h3',T.demo?'Saved in this tab only':'Thank you for reaching out.'),
      E('p',T.demo?'Open Team workspace to test the review workflow.':'The foundation will review the request and contact you when possible. Do not treat submission as confirmation.'));
    card.append(E('p','Save your private tracking reference:'),E('code',record.id,'ref-code'));
    const copy=E('button','Copy reference','btn outline small');copy.onclick=()=>T.copy(record.id);const track=E('button','Track request','btn primary small');track.onclick=()=>openTrack(record.id);const row=E('div',undefined,'button-row');row.append(copy,track);card.append(row);content.append(card);
    if(T.demo){const a=E('a','Open preview team workspace ↗','link-button');a.href='team.html';a.style.marginTop='15px';content.append(a)}
  }
  function openTrack(id=''){
    setDialog('Track your request');content.append(E('p','Enter the private reference provided when you submitted a request.','form-intro'));
    const form=E('form'),field=E('div',undefined,'field'),lab=E('label','Tracking reference');lab.htmlFor='track-ref';const input=E('input');input.id=lab.htmlFor;input.value=id;input.required=true;input.maxLength=36;input.placeholder='Paste your reference';field.append(lab,input);
    const submit=E('button','Find request','btn primary');submit.type='submit';const actions=E('div',undefined,'form-actions');actions.append(submit);
    const error=E('p','','error');error.setAttribute('role','alert');const results=E('div');results.setAttribute('aria-live','polite');form.append(field,actions,error);content.append(form,results);
    form.onsubmit=async e=>{e.preventDefault();error.textContent='';results.replaceChildren();submit.disabled=true;try{
      const r=await T.api('/track/'+encodeURIComponent(input.value.trim()));const card=E('div',undefined,'result-card');card.style.marginTop='14px';card.append(E('span',T.labels[r.status]||r.status,'status-badge'),E('h3',T.kinds[r.type]||r.type));
      const details=E('div',undefined,'track-details');for(const [key,val] of [['Submitted',T.date(r.createdAt)],['Updated',T.date(r.updatedAt)],['Planned portions',r.estimatedMeals||'Not specified'],['Verified meals served',r.status==='completed'?T.nice(r.actualMeals):'Not yet recorded']]){const d=E('div');d.append(E('small',key),E('strong',val));details.append(d)}card.append(details);results.append(card);
    }catch(err){error.textContent=err.message}finally{submit.disabled=false}};
    if(id)form.requestSubmit();
  }
  function privacy(){setDialog('Privacy & food safety');const b=E('div',undefined,'privacy-copy');
    for(const [h,p] of [['What we collect','Name, phone, city and details needed to coordinate your enquiry; never upload identity documents, bank details or health records here.'],['How we use it','Authorised foundation coordinators review and contact you. Your public impact and tracking pages do not expose your personal details. Keep the tracking reference private.'],['Food acceptance','Pickup is conditional on freshness, safe handling, volunteer availability and a suitable destination. The foundation team may decline a request.'],['Your choices','You may contact the team about correcting or deleting information. Preview data exists only in this browser tab; no actual payments are taken.']]){b.append(E('h3',h),E('p',p))}content.append(b)}
  function open(type,trigger){activeTrigger=trigger;if(type==='track')openTrack();else if(type==='privacy')privacy();else if(configs[type])openForm(type);else return;if(!dialog.open)dialog.showModal();}
  document.addEventListener('click',e=>{const button=e.target.closest('[data-open]');if(button){open(button.dataset.open,button);document.getElementById('navigation').classList.remove('open');document.getElementById('menu-toggle').setAttribute('aria-expanded','false')}});
  document.getElementById('dialog-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>activeTrigger?.focus());
  document.getElementById('menu-toggle').onclick=e=>{const nav=document.getElementById('navigation');const open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))};
  document.getElementById('navigation').addEventListener('click',e=>{if(e.target.closest('a')){document.getElementById('navigation').classList.remove('open');document.getElementById('menu-toggle').setAttribute('aria-expanded','false')}});
  async function refreshImpact(){if(T.demo){document.getElementById('demo-notice').hidden=false;document.getElementById('impact-info').textContent='Preview data only. No verified real-world totals are available.'}try{const v=await T.api('/impact');for(const [id,key] of [['served','meals'],['rescued','rescues'],['drives','drives'],['students','students']])document.getElementById(id).textContent=T.nice(v[key])}catch{document.getElementById('impact-info').textContent='Impact totals are currently unavailable.'}}
  refreshImpact();
  window.addEventListener('pageshow',refreshImpact);
})();
