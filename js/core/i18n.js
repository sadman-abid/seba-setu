/* Seba Setu — Local Bengali display engine
   The dictionary lives in js/data/translations-bn.js.
   Exact phrases take priority, then known dynamic labels are localized.
   Route IDs, HTML input values and saved records stay unchanged. */
(function(global){
const dict = new Map();
for (const line of global.SebaBanglaStrings.join('\n').trim().split('\n')) {
  const split = line.indexOf('|');
  if (split > 0) dict.set(line.slice(0, split).trim().toLowerCase(), line.slice(split + 1));
}
let language = 'en';
// Match whole words, not substrings (e.g. "conditions" must not alter a name).
// Longest phrases win. Only display strings are changed; inputs remain untouched.
const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const phrases = [...dict.keys()].filter(k => (k.length > 2 || ['am','pm','bp'].includes(k)) && k !== 'and').sort((a,b) => b.length-a.length);
const phrasePattern = new RegExp('(?<![A-Za-z0-9_])(?:' + phrases.map(escapeRegex).join('|') + ')(?![A-Za-z0-9_])', 'gi');
const dynamic = [
  [/^(\d+) doctors$/i, '$1 জন চিকিৎসক'], [/^(\d+) shown$/i, '$1টি দেখানো হয়েছে'],
  [/^(\d+) scheduled$/i, '$1টি নির্ধারিত'], [/^(\d+)\/(\d+) done$/i, '$1/$2 সম্পন্ন'],
  [/Daily reminders: (\d+) of (\d+) doses completed today/i, 'দৈনিক রিমাইন্ডার: আজ $2টির মধ্যে $1টি ডোজ সম্পন্ন'],
  [/(\d+) active consultation\(s\)\./i, '$1টি সক্রিয় পরামর্শ।'],
  [/(\d+) document\(s\) ready to share\./i, '$1টি নথি শেয়ারের জন্য প্রস্তুত।'],
  [/(\d+) medicines with run-out projections\./i, '$1টি ওষুধের সম্ভাব্য শেষ হওয়ার তারিখ।'],
  [/(\d+) yrs\b/gi, '$1 বছর'], [/(\d+) min\b/gi, '$1 মিনিট'], [/(\d+) hrs\b/gi, '$1 ঘণ্টা'],
  [/\((\d+)d\)/g, '($1 দিন)'], [/\bRef\b/gi, 'রেফারেন্স'],
  [/\bat(?= \d{1,2}:\d{2})/gi, 'সময়']
];
// Preserve file names, email addresses, medical registration IDs, and personal names.
// Prescription values and free-form user input are not modified in storage.
function tr(s) {
  if (language !== 'bn' || !s || !/[A-Za-z]/.test(s)) return s;
  const trimmed = s.trim();
  const exact = dict.get(trimmed.toLowerCase());
  if (exact) return s.replace(trimmed, exact);
  const protectedText = [];
  const protect = match => `\uE000${protectedText.push(match)-1}\uE001`;
  let result = s.replace(/[^\s·()]+\.(?:pdf|png|jpe?g|docx?)(?!\w)|[\w.+-]+@[\w.-]+\.[a-z]{2,}|BM&DC [A-Z]-\d+|SS-\d+-\d+|--[a-z-]+/gi, protect);
  // Known names come from the sample directory; user-authored text has its own opt-out.
  const names = [...(global.SebaData?.DOCTORS || []), ...(global.SebaData?.PATIENT_PROFILES || []), ...(global.SebaData?.BLOOD_DONORS || [])].map(p=>p.name?.replace(/ \(Demo\)$/i, "")).filter(Boolean).sort((a,b)=>b.length-a.length);
  for (const name of names) result = result.replace(new RegExp(escapeRegex(name), 'g'), protect);
  // Multi-word exceptions are translated before unit formatting.
  result = result.replace(/30 min before breakfast/gi, dict.get('30 min before breakfast'));
  for (const [pattern, replacement] of dynamic) result = result.replace(pattern, replacement);
  result = result.replace(phrasePattern, match => dict.get(match.toLowerCase()) || match);
  result = result.replace(/\bSerial\b/gi, 'সিরিয়াল');
  return result.replace(/\uE000(\d+)\uE001/g, (_, i) => protectedText[Number(i)]);
}
// Translate visible DOM text and accessibility labels. Do not translate form values,
// uploaded document contents, names marked by templates, or typed chat messages.
function translate(root) {
  if (language !== 'bn' || !root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while (node = walker.nextNode()) {
    const el = node.parentElement;
    if (!el || el.closest('script,style,textarea,[data-no-translate],.chat-bubble--user:not([data-translate-suggestion])')) continue;
    const value = tr(node.nodeValue);
    if (value !== node.nodeValue) node.nodeValue = value;
  }
  const elements = root.querySelectorAll ? [...root.querySelectorAll('[placeholder],[aria-label],[title],[alt]')] : [];
  if (root.nodeType === 1) elements.push(root);
  for (const el of elements) {
    if (el.closest('[data-no-translate]')) continue;
    for (const attr of ['placeholder','aria-label','title','alt']) if (el.hasAttribute(attr)) {
      const old = el.getAttribute(attr), value = tr(old);
      if (old !== value) el.setAttribute(attr, value);
    }
  }
}
function setLanguage(v){language=v==='bn'?'bn':'en';document.documentElement.lang=language;document.title=language==='bn'?'সেবা সেতু — স্বাস্থ্যসেবা':'Seba Setu — Healthcare services';}
function switcher(v){const bn=v==='bn';return `<div class="language-pill" role="group" aria-label="Language" data-language="${bn?'bn':'en'}" data-no-translate><span class="language-pill__thumb" aria-hidden="true"></span><button type="button" class="language-pill__btn" lang="en" data-language-choice="en" aria-pressed="${!bn}" aria-label="English">EN</button><button type="button" class="language-pill__btn" lang="bn" data-language-choice="bn" aria-pressed="${bn}" aria-label="বাংলা">বাংলা</button></div>`;}
let pending=false;new MutationObserver(()=>{if(language!=='bn'||pending)return;pending=true;queueMicrotask(()=>{pending=false;translate(document.body);});}).observe(document.body,{subtree:true,childList:true});
global.SebaI18n={setLanguage,switcher,translate,tr};
})(window);
