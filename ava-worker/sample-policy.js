// Shared chat-only policy, embedded in the Worker and widget by build_worker.py.
const AVA_SAMPLE_REFERRAL = 'Kindly contact my boss, Rome, and he can share the relevant project samples with you.';
function avaSampleText(value){
  let text=String(value||'').normalize('NFKC');
  for(let i=0;i<3;i++){try{text=decodeURIComponent(text);}catch(e){break;}}
  return text.replace(/&#(?:x([0-9a-f]+)|(\d+));?/gi,(_,hex,num)=>String.fromCodePoint(Math.min(parseInt(hex||num,hex?16:10),0x10ffff))).replace(/[\u200b-\u200f\ufeff]/g,'').toLowerCase();
}
function avaSampleTopic(value){
  const text=avaSampleText(value);
  return /\bsamples?\b|\b(?:work|project|portfolio)\s+(?:examples?|showcases?)\b|\b(?:see|view|show|explore|share)\b.{0,40}\b(?:his|rome.?s|your) work\b/.test(text)||text.replace(/[^a-z]/g,'').includes('projectsamples');
}
function avaSampleRequest(value,history=[]){
  if(avaSampleTopic(value))return true;
  if(/\b(?:contact|email|book|booking|appointment|social|linkedin|facebook)\b/i.test(value))return false;
  return /\b(?:link|url|address|where|see|view|send|share)\b/i.test(value)&&history.slice(-4).some(m=>avaSampleTopic(m.content));
}
function guardAvaReply(value){
  const text=avaSampleText(value).replace(avaSampleText(AVA_SAMPLE_REFERRAL),'');
  // Includes encoded paths, raw URLs, Markdown/HTML links and legacy demo destinations.
  if(avaSampleTopic(text)||/https?:\S*(?:threadlab\.|apparel\.|\/crm(?:\/|\b)|\/airbnb(?:\/|\b)|\/lemonjuice(?:\/|\b)|\/solar(?:\/|\b)|\/villatala(?:\/|\b))/.test(text))return AVA_SAMPLE_REFERRAL;
  return String(value||'');
}
