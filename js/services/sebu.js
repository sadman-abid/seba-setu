/* Local, deterministic care navigation; not clinical diagnosis. */
(function(global){
  const greeting = 'Hello! I’m Sebu. Tell me your symptoms, preferred location and consultation budget in taka.';
  const areas = {Dhanmondi:[23.746,90.374],Gulshan:[23.792,90.416],Panthapath:[23.751,90.386],Bashundhara:[23.815,90.429]};
  const areaAliases = {Dhanmondi:/dhanmondi|kalabagan|ধানমন্ডি|ধানমণ্ডি|কলাবাগান/i,Gulshan:/gulshan|গুলশান/i,Panthapath:/panthapath|green road|পান্থপথ|গ্রিন রোড/i,Bashundhara:/bashundhara|বসুন্ধরা/i,Dhaka:/dhaka|ঢাকা/i};
  const categories = [
    ['Cardiologist','Cardiology',/heart|cardio|blood pressure|hypertension|হৃদ|হার্ট|রক্তচাপ/i],
    ['Dermatologist','Dermatology',/skin|rash|itch|acne|eczema|ত্বক|চুলকানি|ব্রণ|চর্ম/i],
    ['Neurologist','Neurology',/migraine|headache|neuro|numbness|মাথাব্যথা|মাইগ্রেন|স্নায়ু/i],
    ['Gynaecologist','Gynaecology',/pregnan|gyn|period|menstrual|pcos|গর্ভ|মাসিক|স্ত্রীরোগ/i],
    ['Paediatrician','Paediatrics',/child|baby|infant|p(ae|e)diatric|শিশু|বাচ্চা/i],
    ['Medicine Specialist','Medicine',/fever|cough|cold|diabet|stomach|fatigue|thyroid|pain|medicine|জ্বর|কাশি|সর্দি|ডায়াবেটিস|ডায়াবেটিস|পেট|ব্যথা|দুর্বলতা/i]
  ];
  const emergency = /chest pain|severe.*breath|can.?t breathe|stroke|unconscious|heavy bleeding|heart attack|seizure|বুকে ব্যথা|শ্বাসকষ্ট|স্ট্রোক|অজ্ঞান|রক্তক্ষরণ|খিঁচুনি/i;
  function distance(loc,area){const p=areas[area]; if(!p)return Infinity; const r=Math.PI/180, dLat=(p[0]-loc.lat)*r,dLon=(p[1]-loc.lon)*r; const a=Math.sin(dLat/2)**2+Math.cos(loc.lat*r)*Math.cos(p[0]*r)*Math.sin(dLon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,a)));}
  function reply(raw,state,topics){
    const bn=state.language==='bn'; const t=(en,bd)=>bn?bd:en;
    const text=raw.trim();
    if(emergency.test(text))return t('These symptoms could be urgent. Seek immediate medical care; call 999 in Bangladesh if this is an emergency. Do not wait for a budget-based match.','এই উপসর্গ জরুরি হতে পারে। অবিলম্বে চিকিৎসা নিন; বাংলাদেশে জরুরি অবস্থায় ৯৯৯ নম্বরে কল করুন। বাজেটের ভিত্তিতে পরামর্শের জন্য অপেক্ষা করবেন না।');
    if(/^(reset|start over|নতুন করে|আবার শুরু)$/i.test(text)){state.sebuContext={};return t(greeting,'আমি সেবু। আপনার সমস্যা, পছন্দের এলাকা ও পরামর্শ ফি-এর বাজেট জানান।');}
    const faq=topics.find(f=>f.q.toLowerCase()===text.toLowerCase()); if(faq)return faq.a;
    const c=state.sebuContext||(state.sebuContext={});
    const cat=categories.find(x=>x[2].test(text)); if(cat){c.spec=cat[0];c.hspec=cat[1];c.problem=text;}
    const loc=Object.entries(areaAliases).find(([,re])=>re.test(text)); if(loc)c.area=loc[0];
    if(/anywhere|any location|no preference|যেকোনো এলাকা/i.test(text))c.area='Dhaka';
    const latin=text.replace(/[০-৯]/g,x=>'০১২৩৪৫৬৭৮৯'.indexOf(x)).replace(/,/g,'');
    const amount=latin.match(/(?:৳|budget\s*[:=]?\s*|under\s+|within\s+|বাজেট\s*[:=]?\s*)\s*(\d+(?:\.\d+)?)/i)||latin.match(/(\d+(?:\.\d+)?)\s*(?:taka|bdt|tk\b|টাকা)/i)||latin.match(/^(\d+(?:\.\d+)?)$/)||latin.match(/(?:,|\s)(\d+(?:\.\d+)?)$/);
    if(amount)c.budget=Number(amount[1]); else if(/no budget|any budget|unlimited|বাজেট সীমা নেই/i.test(text))c.budget=Number.MAX_SAFE_INTEGER;
    if(!cat&&!loc&&!amount&&!c.problem){const topic=topics.find(f=>f.tag.toLowerCase()===text.toLowerCase());if(topic)return topic.a; if(text.length>3&&!/^(hi|hello|hey|হ্যালো)$/i.test(text)){c.problem=text;c.spec='Medicine Specialist';c.hspec='Medicine';}}
    if(!c.problem)return t('What health problem or symptoms are you experiencing?','আপনার কী স্বাস্থ্য সমস্যা বা উপসর্গ হচ্ছে?');
    if(!c.area)return t('Which location do you prefer? The sample directory covers Dhaka: Dhanmondi, Panthapath, Gulshan and Bashundhara. You can also say “anywhere”.','আপনি কোন এলাকায় চিকিৎসা নিতে চান? নমুনা তালিকায় ঢাকা: ধানমন্ডি, পান্থপথ, গুলশান ও বসুন্ধরা রয়েছে। চাইলে “যেকোনো এলাকা” বলুন।');
    if(c.budget==null)return t('What is your maximum consultation fee in taka (e.g. 1000)?','পরামর্শ ফি-এর সর্বোচ্চ বাজেট কত টাকা (যেমন ১০০০)?');
    const areaOk=x=>c.area==='Dhaka'||x.area.toLowerCase().includes(c.area.toLowerCase());
    const specDocs=state.doctors.filter(d=>d.spec===c.spec&&d.acceptingBookings!==false);
    const docs=specDocs.filter(d=>areaOk(d)&&d.fee<=c.budget).sort((a,b)=>a.fee-b.fee);
    const hs=state.hospitals.filter(h=>areaOk(h)&&h.specialisations.includes(c.hspec));
    const lines=[t('Sebu’s directory matches (sample data, not a diagnosis):','সেবুর নমুনা তালিকা (রোগ নির্ণয় নয়):')];
    if(docs.length)lines.push(...docs.slice(0,3).map(d=>`${d.name} · ${d.spec} · ${d.hospital} · ${d.area} · ৳${d.fee}`));
    else lines.push(t('No doctor meets all three criteria. Try a wider area or a different fee limit.','তিনটি শর্তই পূরণ করে এমন চিকিৎসক নেই। এলাকা বা বাজেটের সীমা পরিবর্তন করুন।'));
    if(hs.length)lines.push(t('Hospitals with matching services:','প্রাসঙ্গিক সেবাসম্পন্ন হাসপাতাল:'),...hs.slice(0,3).map(h=>`${h.name} · ${h.area}`));
    else lines.push(t('No matching hospital in the selected area.','নির্বাচিত এলাকায় উপযুক্ত হাসপাতাল পাওয়া যায়নি।'));
    lines.push(t('Budget applies to consultation fees only; hospital charges and availability must be confirmed. Open Find doctors or Hospitals to explore. Type “reset” for a new search.','বাজেট শুধু পরামর্শ ফি-এর জন্য; হাসপাতালের খরচ ও চিকিৎসকের সময় নিশ্চিত করুন। বিস্তারিত দেখতে চিকিৎসক বা হাসপাতাল পাতা খুলুন। নতুন অনুসন্ধানের জন্য “reset” লিখুন।'));
    return lines.join('\n');
  }
  global.SebaCare={greeting,reply,distance};
})(window);
