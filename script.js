'use strict';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const previewParams = new URLSearchParams('tempo=quick&polish=on&review=all');
const previewShelf = previewParams.get('shelf') === 'current' ? 'current' : 'fixed';
const previewSpeed = previewParams.get('speed') === 'off' ? 'off' : 'on';
const previewTempo = previewParams.get('tempo');
const tempoSuffix = ['standard','quick'].includes(previewTempo) ? '-' + previewTempo : '';
const autoServeDelay = previewTempo === 'quick' ? 650 : 850;
const previewPolish = previewParams.get('polish') === 'on';
const finalTrial=previewPolish&&previewParams.get('review')==='all';
const compareTokyo40 = previewPolish && (finalTrial||previewParams.get('tokyo') === '40');
const countTokyoPerfect = compareTokyo40 && (finalTrial||previewParams.get('count') === 'perfect');
const trialTokyoTarget = compareTokyo40 ? 40 : TOKYO_CLEAR_TARGET;
const trialClearTargets={tokyo:trialTokyoTarget,osaka:finalTrial?40:OSAKA_CLEAR_TARGET,fukuoka:finalTrial?40:FUKUOKA_CLEAR_TARGET};
const trialClearFlags={tokyo:'osakaUnlocked',osaka:'fukuokaUnlocked',fukuoka:'japanCleared'};
const trialStoreNames={tokyo:'東京店',osaka:'大阪店',fukuoka:'福岡店'};
const myShowcaseDuration = previewPolish ? 2000 : 1450;
const previewStorage = 'mala-pop';
const previewProgressKey = previewStorage + '-v2';
const previewRecordKey = previewStorage + '-records';
document.body.dataset.shelfLayout = previewShelf;
if(previewPolish)document.body.classList.add('preview-polish');
const feverPreview=previewPolish?(previewParams.get('fever')??(finalTrial?'sustain':null)):null;
const showyFever=['showy','glow','sustain'].includes(feverPreview);
if(showyFever)document.body.classList.add('showy-fever');
if(feverPreview==='glow')document.body.classList.add('glow-fever');
if(feverPreview==='sustain')document.body.classList.add('sustain-fever');
if(finalTrial){
 customerCostumeAssets['fresh-woman'][1][0]='art/customers/fresh-woman-order.webp';
 document.body.classList.add('service-only');
 $('#customer-target').after($('#counter-fever'));
 $('.finishing-area').setAttribute('aria-label','注文の辛さとサービス麺');
 const spiceReadout=document.createElement('span');
 spiceReadout.className='spice-readout';
 spiceReadout.innerHTML='<small>ご注文の辛さ</small><span>1 普通</span><span>2 中辛</span><span>3 激辛</span>';
 $('#service').before(spiceReadout);
 $('#results').classList.add('final-trial-results');
 $('#results .result-scroll').before($('#results .result-heading'));
 const clear=$('#world-preview');
 const content=document.createElement('div');
 content.className='japan-clear-content';
 const confetti=clear.querySelector('.result-sprinkles');
 content.append(...[...clear.children].filter(child=>child!==confetti));
 clear.append(content);
 clear.classList.add('japan-clear-fullscreen');
}
function trialProgressCount(city){
 if(finalTrial)return saved.cityPerfectTotals[city];
 return city==='tokyo'&&countTokyoPerfect?saved.tokyoPerfectServed:saved.cityTotals[city];
}
if(compareTokyo40){
 const regularProgressText=cityProgressText;
 updateCityProgress=()=>{
  for(const city of Object.keys(trialClearTargets)){
   if(trialProgressCount(city)>=trialClearTargets[city])saved[trialClearFlags[city]]=true;
  }
 };
 cityProgressText=()=>{
  const city=saved.city;
  if((!finalTrial&&city!=='tokyo')||saved[trialClearFlags[city]])return regularProgressText();
  const target=trialClearTargets[city],served=trialProgressCount(city);
  const remaining=target-served;
  return served<target/2?'':countTokyoPerfect?`${trialStoreNames[city]}クリアまで あと${remaining} PERFECT！`:`東京1号店：クリアまであと${remaining}人！`;
 };
}
// Distinct regional customers for the trial. Each has the same three expressions as the base roster.
if(previewPolish){
 const regionalGuests=[
  ['tokyo-highschool','ハナ','tokyo',17,'少食','mild','lively'],
  ['tokyo-university-man','ソラ','tokyo',21,'腹ペコ','balanced','lively'],
  ['tokyo-university-woman','リナ','tokyo',20,'普通','hot','calm'],
  ['tokyo-adult-woman','カオリ','tokyo',34,'しっかり','balanced','calm'],
  ['osaka-worker','ソウタ','osaka',27,'普通','balanced','calm'],
  ['osaka-grandmother','キヨコ','osaka',64,'少食','mild','lively'],
  ['osaka-cook','マキ','osaka',22,'しっかり','hot','lively'],
  ['osaka-fashion','ミオ','osaka',21,'普通','balanced','lively'],
  ['osaka-sport','リク','osaka',20,'腹ペコ','hot','lively'],
  ['osaka-artist','ユウナ','osaka',22,'普通','mild','calm'],
  ['osaka-highschool','ナナ','osaka',17,'少食','mild','lively'],
  ['osaka-university','レン','osaka',21,'しっかり','balanced','lively'],
  ['fuku-student','ハルト','fukuoka',20,'腹ペコ','balanced','lively'],
  ['fuku-mother','ナオ','fukuoka',22,'しっかり','mild','calm'],
  ['fuku-grandfather','カズオ','fukuoka',66,'少食','mild','calm'],
  ['fuku-friends','ユイカ','fukuoka',22,'普通','hot','lively'],
  ['fuku-barista','ケイ','fukuoka',22,'しっかり','balanced','calm'],
  ['fuku-fashion','コハル','fukuoka',20,'少食','hot','lively'],
  ['fuku-highschool','ユウト','fukuoka',18,'腹ペコ','balanced','calm'],
  ['fuku-university','カリン','fukuoka',20,'普通','hot','lively']
 ];
 for(const [id,name,city,age,appetite,spicePreference,temperament] of regionalGuests){
  const portions=appetite==='少食'?[2,4]:appetite==='腹ペコ'?[8,12]:[5,7];
  customers.push({id,name,city,age,ageGroup:age<30?'10〜20代':'30代以上',appetite,portionMin:portions[0],portionMax:portions[1],experience:'occasional',enthusiasm:'fan',spicePreference,temperament});
  customerExpressionAssets[id]=[0,1,2].map(frame=>`art/customers/${id}-${frame}.webp`);
 }
 for(const id of ['osaka-young','fuku-adult']){
  customerExpressionAssets[id]=[0,1,2].map(frame=>`art/customers/${id}-${frame}.webp`);
 }
}
const bowlHome = $('#bowl').parentElement;
function showMyShowcase(show){
 if(!previewPolish)return;
 const showcase=$('#my-showcase'),bowl=$('#bowl');
 if(show){showcase.append(bowl);showcase.hidden=false;}
 else if(!showcase.hidden){bowlHome.insertBefore(bowl,$('#feedback'));showcase.hidden=true;}
}
const sampleArt = {quail: 'art/quail', shiitake: 'shiitake'};
for (const [ingredient, path] of Object.entries(sampleArt)) {
 for (const appearance of ['tray','cooked']) {
  ingredientAssets[ingredient][appearance].src = `${path}-${appearance}.webp`;
 }
}

// Keep gameplay draws independent from cosmetic randomness across comparison modes.
function shiftRandom(city, runs) {
 let seed = 0xABC123 + 131 * runs + 719 * Object.keys(citySettings).indexOf(city);
 return () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 0x100000000;
 };
}
let orderRandom = Math.random;
const foundation=['shrimp','noodles','wide','beefnoodle','ear','bok'];
const initial=[...STARTER_IDS];
function safeRecord(value){const n=Number(value);return Number.isFinite(n)&&n>=0?n:0;}
let saved={high:0,combo:0,bank:0,unlocked:[...initial],shelf:[...initial],visited:false,runs:0,helpSeen:false};
try{
 const old=JSON.parse(localStorage.getItem(previewRecordKey))||{},v=JSON.parse(localStorage.getItem(previewProgressKey))||{};
 saved={...saved,...v,high:Math.max(safeRecord(old.high),safeRecord(v.high)),combo:Math.max(safeRecord(old.combo),safeRecord(v.combo))};
}catch{}
const needsStarterMigration=Array.isArray(saved.unlocked)&&STARTER_IDS.some(id=>!saved.unlocked.includes(id));
// Retired duplicate IDs resolve only at the storage boundary, never in display data.
const migrateFoodIds=ids=>[...new Set((Array.isArray(ids)?ids:[]).map(id=>id==='rainbow'?'cake':id))].filter(id=>items.some(x=>x.id===id));
const migratedSave=(Array.isArray(saved.unlocked)&&saved.unlocked.includes('rainbow'))||(Array.isArray(saved.shelf)&&saved.shelf.includes('rainbow'));
saved.unlocked=migrateFoodIds(saved.unlocked);saved.shelf=migrateFoodIds(saved.shelf);
saved.unlocked=[...new Set([...initial,...(Array.isArray(saved.unlocked)?saved.unlocked:[])])].filter(id=>items.some(x=>x.id===id));
items.forEach(x=>x.unlocked=saved.unlocked.includes(x.id));
saved.shelf=[...new Set(Array.isArray(saved.shelf)?saved.shelf:[])].filter(id=>saved.unlocked.includes(id)).slice(0,18);
if(saved.shelf.length<Math.min(12,saved.unlocked.length))saved.shelf=saved.unlocked.slice(0,18);
saved.runs=Math.floor(safeRecord(saved.runs));
saved.bank=safeRecord(saved.bank);
if(migratedSave){try{localStorage.setItem(previewProgressKey,JSON.stringify(saved));}catch{}}
saved.cityTotals={tokyo:0,osaka:0,fukuoka:0,...(saved.cityTotals&&typeof saved.cityTotals==='object'?saved.cityTotals:{})};for(const key of ['tokyo','osaka','fukuoka'])saved.cityTotals[key]=Math.floor(safeRecord(saved.cityTotals[key]));
if(finalTrial)saved.cityPerfectTotals=Object.fromEntries(Object.keys(trialClearTargets).map(city=>[city,Math.min(saved.cityTotals[city],Math.floor(safeRecord(saved.cityPerfectTotals?.[city])))]));
else if(countTokyoPerfect)saved.tokyoPerfectServed=Math.min(saved.cityTotals.tokyo,Math.floor(safeRecord(saved.tokyoPerfectServed)));
saved.totalServed=Math.max(Math.floor(safeRecord(saved.totalServed)),saved.cityTotals.tokyo+saved.cityTotals.osaka+saved.cityTotals.fukuoka);saved.osakaUnlocked=Boolean(saved.osakaUnlocked)||trialProgressCount('tokyo')>=trialTokyoTarget;saved.fukuokaUnlocked=Boolean(saved.fukuokaUnlocked)||trialProgressCount('osaka')>=trialClearTargets.osaka;saved.japanCleared=Boolean(saved.japanCleared)||trialProgressCount('fukuoka')>=trialClearTargets.fukuoka;saved.city=saved.city==='fukuoka'&&saved.fukuokaUnlocked?'fukuoka':saved.city==='osaka'&&saved.osakaUnlocked?'osaka':'tokyo';
saved.reachedCities=[...new Set(['tokyo',...(Array.isArray(saved.reachedCities)?saved.reachedCities:[]),saved.city,...['osaka','fukuoka'].filter(id=>saved.cityTotals[id]>0)])].filter(id=>citySettings[id]);
saved.shelves=saved.shelves&&typeof saved.shelves==='object'&&!Array.isArray(saved.shelves)?saved.shelves:{};for(const city of ['tokyo','osaka','fukuoka'])if(Array.isArray(saved.shelves[city]))saved.shelves[city]=migrateFoodIds(saved.shelves[city]).filter(id=>saved.unlocked.includes(id));saved.shelf=cityPool(saved.shelf);
const newsMilestones=[{id:'intro',runs:1,text:'口コミで人気が広がってきた！',body:'初めての営業、おつかれさま。街に新しいお店を覚えてもらえたよ。'},{id:'tokyo-grow',city:'tokyo',at:15,text:'東京で話題のお店に！',body:'お気に入りの一杯を求めて、常連さんも増えてきた。'},{id:'osaka-offer',flag:'osakaUnlocked',text:'STAGE 1 CLEAR!',body:'次の舞台は…大阪！ 大阪店解放！'},{id:'osaka-open',city:'osaka',at:1,text:'大阪店OPEN！',body:'にぎやかな大阪で新しい営業が始まった。'},{id:'fukuoka-offer',flag:'fukuokaUnlocked',text:'STAGE 2 CLEAR!',body:'次の舞台は…福岡！ 福岡店解放！'},{id:'fukuoka-open',city:'fukuoka',at:1,text:'福岡店OPEN！',body:'川沿いの夜市に、麻辣の香りが広がる。'},{id:'japan-clear',flag:'japanCleared',text:'大繁盛！',body:'MALA POP!が人気店になった！'},{id:'word',legacy:true,city:'tokyo',at:5,text:'人気急上昇！'},{id:'popular',legacy:true,city:'tokyo',at:10,text:'お店が大繁盛！'},{id:'queue',legacy:true,city:'tokyo',at:15,text:'東京で話題のお店に！'}];
// The old newsSeen meant "rendered", not "confirmed". Keep it as legacy data.
saved.newsSeen=Array.isArray(saved.newsSeen)?saved.newsSeen.filter(id=>typeof id==='string'):[];
saved.newsConfirmed=Array.isArray(saved.newsConfirmed)?[...new Set(saved.newsConfirmed.filter(id=>newsMilestones.some(n=>n.id===id)))]:[];
saved.newsAckVersion=1;
if(saved.newsScheduleVersion!==2){saved.legacyNewsIds=newsMilestones.filter(n=>n.legacy&&(saved.cityTotals[n.city]||0)>=n.at&&!saved.newsConfirmed.includes(n.id)).map(n=>n.id);saved.newsScheduleVersion=2;}
saved.legacyNewsIds=Array.isArray(saved.legacyNewsIds)?saved.legacyNewsIds:[];
saved.successfulRuns=Math.floor(safeRecord(saved.successfulRuns));
function collectNews(){return newsMilestones.filter(n=>!saved.newsConfirmed.includes(n.id)&&(n.legacy?saved.legacyNewsIds.includes(n.id):n.flag?saved[n.flag]:n.runs?saved.runs>=n.runs:(saved.cityTotals[n.city]||0)>=n.at));}
let newsQueue=[],newsAfter=null,newsSaveFailed=false;
function showPendingNews(after){
 newsQueue=collectNews();newsAfter=after;newsSaveFailed=false;
 if(!newsQueue.length){newsAfter=null;after();return;}
 if($('#results').open)$('#results').close();
 paintNews();$('#news-dialog').showModal();playNewsPresentation();$('#news-next').focus();
}
function paintNews(){const n=newsQueue[0];document.querySelector('#news-dialog').classList.toggle('tokyo-clear-news',previewPolish&&(n.id==='osaka-offer'||finalTrial&&['fukuoka-offer','japan-clear'].includes(n.id)));const lines={word:['📣 MALA NEWS！','人気急上昇！'],popular:['💰 売上アップ！','お店が大繁盛！'],queue:['🔥 東京で話題の','麻辣湯店に！'],'osaka-offer':[n.text,'東京店クリア！'],'fukuoka-offer':[n.text,'大阪店クリア！']};$('#news-title').replaceChildren(...((finalTrial&&n.id==='japan-clear'?['STAGE 3 CLEAR!','福岡店クリア！']:lines[n.id])||[n.text]).map(text=>{const line=document.createElement('span');line.textContent=text;line.style.display='block';return line;}));$('#news-step').textContent=`${saved.newsConfirmed.length+1} / ${saved.newsConfirmed.length+newsQueue.length}`;$('#news-body').textContent=n.body||'あなたのお店の成長を振り返ろう。';$('#news-dialog').classList.toggle('important-news',['osaka-offer','fukuoka-offer','japan-clear'].includes(n.id));$('#news-save-message').textContent='';$('#news-city').textContent=citySettings[saved.city].name;$('#news-tag').textContent=['osaka-offer','fukuoka-offer','japan-clear'].includes(n.id)?'街の進行ニュース':'お店のニュース';if($('#news-dialog').open)playNewsPresentation();}
function confirmNews(){
 if(!$('#news-dialog').open||!newsQueue.length)return;
 const n=newsQueue.shift();if(!saved.newsConfirmed.includes(n.id))saved.newsConfirmed.push(n.id);
 const ok=persist();if(!ok)newsSaveFailed=true;
 if(newsQueue.length){paintNews();if(!ok)$('#news-save-message').textContent='確認の保存ができませんでした。';return;}
 $('#news-dialog').close();const after=newsAfter;newsAfter=null;if(after)after();if(newsSaveFailed){const notice=$('#results').open?$('#record'):$('#feedback');notice.textContent+='（NEWSの確認を保存できませんでした）';}
}
const COMMON_UNLOCK_ORDER=['jade','rice','panda','bunmoja','shrimpball','shumai','wide','crab','yuba','bao','beefnoodle','cake','futama','wonton','flat','beefball','fried','tteok','lamb','tofu','pork','cilantro','sausage','egg'];
function rewardIngredient(afterJapanClear=saved.japanCleared){const regional={tokyo:['udon','soboro'],osaka:['akashiyaki','octopus'],fukuoka:['motsu','nira','mochi_mentai_pouch']};const existing=saved.city==='osaka'?['octopus','pigbao']:saved.city==='fukuoka'?['motsu','hakata']:[];const order=[...(afterJapanClear?regional[saved.city]:[]),...existing,...COMMON_UNLOCK_ORDER,'squid','uni_ball'];return [...new Set(order)].map(id=>items.find(x=>x.id===id)).find(x=>ingredientObtainable(x)&&(!x.requiresJapanClear||afterJapanClear)&&!saved.unlocked.includes(x.id)&&(!x.city||x.city===saved.city));}
let state={phase:'outside',score:0,coins:0,combo:0},tick,audio,sound=true,drag=null,pausedAt=null,shelfDraft=[...saved.shelf];
let autoCookTask,autoServeTask,cookTask,entranceTask,canSkipEntrance=false,timerSerial=0;
const guestIds=new Map(customers.map((guest,index)=>[guest.id,index]));
const recentGuests=[];
const cityVisits={};
const wardrobes=new Map();
if(finalTrial){
 // Keep one complete local round and the tail of the preceding one across shifts.
 const previous=saved.guestRotation;
 saved.guestRotation={cities:{},next:{}};
 for(const city of Object.keys(trialClearTargets)){
  const ids=previous?.cities?.[city];
  const valid=Array.isArray(ids)?ids.filter(id=>{
   const guest=customers[guestIds.get(id)];
   return guest&&(guest.city===city||guest.city==='both');
  }):[];
  cityVisits[city]=valid.map(id=>guestIds.get(id));
  saved.guestRotation.cities[city]=valid;
 }
 for(const {id} of customers){
  const looks=[customerExpressionAssets[id]];
  for(const visit of [2,3])looks.push([0,1,2].map(frame=>
   `art/customers/${id}-visit${visit}-${frame}.webp`));
  if(customerCostumeAssets[id]?.[1])looks.push(customerCostumeAssets[id][1]);
  wardrobes.set(id,looks);
  saved.guestRotation.next[id]=Math.floor(safeRecord(previous?.next?.[id]))%looks.length;
 }
}
function prepareLooks(index,arrived){
 const {id}=customers[index],looks=wardrobes.get(id);
 const rotation=saved.guestRotation,choice=rotation.next[id];
 // The original renderer selects a slot by shift parity. Keep the same look through all poses.
 customerCostumeAssets[id]=[looks[choice],looks[choice]];
 if(!arrived)return;
 rotation.next[id]=(choice+1)%looks.length;
 const city=saved.city,history=cityVisits[city],ids=rotation.cities[city];
 history.push(index);ids.push(id);
 const size=customers.filter(c=>c.city===city||c.city==='both').length;
 if(history.length>=2*size){history.splice(0,size);ids.splice(0,size);}
}
const guestRepeatWindow=previewPolish?8:3;
const youngWomenIds=new Set([
 'cap-woman','fresh-woman','natural-woman','student-woman','china-young',
 'osaka-young','osaka-fashion','osaka-artist','osaka-highschool',
 'fuku-young','fuku-mother','fuku-friends','fuku-fashion','fuku-university',
 'tokyo-highschool','tokyo-university-woman'
]);
const BUSINESS_SECONDS=90;
const MY_MALA_LIMIT=15,FEVER_TRIGGER=4,FEVER_CUSTOMERS=2;
const PREVIEW_SHELF_LIMIT=12;
function feverActive(){return state.feverRemaining>0&&['select','cooking','ready','serving','eating','feedback'].includes(state.phase);}
function guestSequence(count,history=recentGuests,openingShift=false){
 const rotation=finalTrial;
 const sequence=[],recent=[...(rotation&&openingShift?cityVisits[saved.city]:history)];
 for(let i=0;i<count;i++){
  const residents=customers.map((c,index)=>({c,index})).filter(x=>x.c.city===saved.city||x.c.city==='both');
  const avoid=Math.min(rotation?12:guestRepeatWindow,residents.length-1);
  const used=rotation?recent.length%residents.length:0;
  let available=residents.filter(x=>!recent.slice(-Math.max(avoid,used)).includes(x.index));
  if(rotation&&openingShift&&i<guestRepeatWindow){
   const notRecent=available.filter(x=>!recentGuests.slice(i-guestRepeatWindow).includes(x.index));
   if(notRecent.length)available=notRecent;
  }
  const young=available.filter(x=>x.c.age>=10&&x.c.age<30),adults=available.filter(x=>x.c.age>=30);
  const ageRoll=orderRandom();
  const preferYoung=(previewPolish&&openingShift&&i<2)||ageRoll<(previewPolish ? .85 : .75);
  const preferred=preferYoung?young:adults;
  let group=preferred.length?preferred:available;
  const firstGuest=previewPolish&&openingShift&&i===0;
  if(previewPolish&&preferYoung){
   const eligibleWoman=x=>youngWomenIds.has(x.c.id)&&(!firstGuest||x.c.age>=20);
   const women=young.filter(eligibleWoman);
   const otherYoung=young.filter(x=>!youngWomenIds.has(x.c.id));
   const preferredYoung=(firstGuest||orderRandom()<.75)?women:otherYoung;
   if(preferredYoung.length)group=preferredYoung;
   else if(firstGuest&&!rotation){
    // If every matching guest is in the recent window, use the least recently seen one.
    const oldest=recent.find(index=>residents.some(x=>x.index===index&&eligibleWoman(x)));
    if(oldest!==undefined)group=residents.filter(x=>x.index===oldest);
   }
  }else if(previewPolish&&!preferYoung){
   const middle=adults.filter(x=>x.c.age<50);
   if(middle.length&&orderRandom()<.75)group=middle;
  }
  const local=previewPolish&&saved.city!=='tokyo'?group.filter(x=>x.c.city===saved.city):[];
  const candidates=local.length&&orderRandom()<.55?local:group;
  const index=candidates[Math.floor(orderRandom()*candidates.length)].index;sequence.push(index);recent.push(index);
 }
 return sequence;
}
// The shift clock never interrupts the current guest or MY MALA.
function updateBusiness(){
 if(!state.businessDeadline||['outside','my','my-finale','finished'].includes(state.phase))return Boolean(state.closing);
 const remaining=Math.max(0,(state.businessDeadline-performance.now())/1000);
 if(remaining===0&&!state.closing){state.closing=true;$('#queue').innerHTML='';$('.fever-next')?.remove();document.body.classList.remove('fever-near','fever-progress');}
 const seconds=Math.ceil(remaining);$('#business-time').textContent=seconds+'s';$('#business-gauge').style.width=seconds/BUSINESS_SECONDS*100+'%';$('.stats').dataset.urgency=seconds<=10?'critical':seconds<=30?'warning':'normal';
 return state.closing;
}
// Logical handles stay stable when all animation/game timers pause and resume.
const timers=new Map();
function arm(task){task.due=performance.now()+task.remaining;task.native=setTimeout(()=>{if(pausedAt!==null)return;timers.delete(task.id);task.fn();},task.remaining);}
function later(fn,ms){const task={id:++timerSerial,fn,remaining:ms,due:performance.now()+ms,native:null};timers.set(task.id,task);if(pausedAt===null)arm(task);return task.id;}
function cancel(id){const task=timers.get(id);if(task){clearTimeout(task.native);timers.delete(id);}}
function clearTasks(){for(const task of timers.values())clearTimeout(task.native);timers.clear();}
function persist(){try{localStorage.setItem(previewProgressKey,JSON.stringify(saved));localStorage.setItem(previewRecordKey,JSON.stringify({high:saved.high,combo:saved.combo}));return true;}catch{return false;}}
// Each preview cue follows a visual event.
const audioSources = new Set();
let kitchenNoise, stewBuffer, stewDecoding;
function prepareAudio(){
 if(!sound)return;
 try{
  audio||=new(window.AudioContext||window.webkitAudioContext)();
  if(previewPolish&&!stewDecoding&&window.malaPopLocalStewWav){
   const localStew=window.malaPopLocalStewWav;
   const bytes=Uint8Array.from(atob(localStew),char=>char.charCodeAt(0));
   stewDecoding=audio.decodeAudioData(bytes.buffer).then(buffer=>{stewBuffer=buffer;}).catch(()=>{});
  }
  if(audio.state!=='running')audio.resume().catch(()=>{});
 }catch{}
}
function stopPreviewSounds(){
 for(const source of audioSources){try{source.stop();}catch{}}
 audioSources.clear();
}
function playVoice(source, filter, start, duration, level, attack = .006, sustain = 0){
 const envelope=audio.createGain();
 // The pot clip already includes its fades.
 if(attack===0) envelope.gain.setValueAtTime(level,start);
 else {
 envelope.gain.setValueAtTime(.0001,start);
 envelope.gain.linearRampToValueAtTime(level,start+Math.min(attack,duration*.35));
 if(sustain)envelope.gain.linearRampToValueAtTime(level*.65,start+duration*sustain);
 envelope.gain.exponentialRampToValueAtTime(.0001,start+duration);
 }
 if(filter){source.connect(filter);filter.connect(envelope);}
 else source.connect(envelope);
 envelope.connect(audio.destination);
 source.onended=()=>{
  audioSources.delete(source);source.disconnect();filter?.disconnect();envelope.disconnect();
 };
 audioSources.add(source);
 source.start(start);
 source.stop(start+duration+.005);
}
function tone(kind, stageSeconds){
 if(!sound||pausedAt!==null||document.hidden)return;
 prepareAudio();
 if(!audio||audio.state!=='running')return;
 const now=audio.currentTime;
 function note(frequency, endFrequency, offset, duration, level){
  if(audioSources.size>=24)return;
  const source=audio.createOscillator();
  source.frequency.setValueAtTime(frequency,now+offset);
  source.frequency.exponentialRampToValueAtTime(endFrequency,now+offset+duration);
  playVoice(source,null,now+offset,duration,level);
 }
 function water(frequency, offset, duration, level){
  if(audioSources.size>=24)return;
  if(!kitchenNoise){
   kitchenNoise=audio.createBuffer(1,Math.ceil(audio.sampleRate*.5),audio.sampleRate);
   const samples=kitchenNoise.getChannelData(0);
   let noiseSeed=0x65D18423;
   for(let i=0;i<samples.length;i++){
    noiseSeed=(Math.imul(noiseSeed,1664525)+1013904223)>>>0;
    samples[i]=noiseSeed/0x80000000-1;
   }
  }
  const source=audio.createBufferSource();
  source.buffer=kitchenNoise;
  const filter=audio.createBiquadFilter();
  filter.type='bandpass';filter.frequency.value=frequency;filter.Q.value=.7;
  playVoice(source,filter,now+offset,duration,level,.014);
 }
 try{
  if(kind==='pop'){note(465,295,0,.075,.07);return;}
  if(kind==='perfectTap'){
   note(660,575,0,.105,.052);
   note(990,910,.022,.09,.021);
   return;
  }
  if(kind==='feverStart'){
   note(480,555,0,.13,.044);
   note(630,740,.09,.13,.043);
   note(840,1020,.18,.18,.048);
   note(1260,1390,.195,.14,.019);
   return;
  }
  if(previewPolish){
   if(kind==='dip'){
    if(stewBuffer&&audioSources.size<24){
     const source=audio.createBufferSource();
     source.buffer=stewBuffer;
     playVoice(source,null,now,stewBuffer.duration,1,0);
    }
    return;
   }
   if(['transfer','boil','drain','pour'].includes(kind))return;
  }
  if(kind==='transfer'){water(1180,0,stageSeconds,.045);return;}
  if(kind==='pour'){
   water(1180,0,.17,.105);note(212,159,.025,.12,.022);
   return;
  }
  if(kind==='dip'){water(760,0,.08,.075);note(211,128,0,.085,.03);return;}
  if(kind==='boil'){
   water(520,0,stageSeconds,.04);
   [151,189,166,207].forEach((frequency,i)=>note(frequency,frequency*.72,i*stageSeconds*.21,stageSeconds*.28,.036));
   return;
  }
  if(kind==='drain'){
   water(1900,0,stageSeconds*.38,.10);
   water(1450,stageSeconds*.5,stageSeconds*.40,.075);
   return;
  }
  const successNotes={
   perfect:[523,659,784,1047],
   combo:[587,740,880,1175],
   comboHigh:[659,784,988,1175,1319],
   bigPerfect:[523,659,784,1047,1175],
   feverPayoff:[659,784,988,1047,1319],
   fever:[523,659,784,1047,1319],
   coin:[988,1319],
   miss:[330,294]
  }[kind];
  successNotes?.forEach((frequency,i)=>note(frequency,frequency,i*.047,.125,[.042,.040,.038,.034,.030][i]));
 }catch{}
}
function stats(){
 $('#score').textContent=state.score.toLocaleString();$('#coins').textContent=state.coins;$('#best').textContent=saved.high.toLocaleString();$('#combo').textContent=state.combo>1?`${state.combo} COMBO`:'—';
 const activeFever=feverActive();
 document.body.classList.toggle('fever',activeFever);
 if(previewPolish){
  const progress=!state.closing&&!state.feverUsed&&state.combo>0&&state.combo<FEVER_TRIGGER;
  const near=progress&&state.combo===FEVER_TRIGGER-1;
  document.body.classList.toggle('fever-progress',progress);
  document.body.classList.toggle('fever-near',near);
  const badge=$('#fever');
  const message=feverActive()
    ? feverPreview==='sustain'?`✦ FEVER ×2　あと${state.feverRemaining}杯 ✦`:`FEVER　あと${state.feverRemaining}杯 · スコアとコイン2倍`
    : near?'あと1杯でFEVER！':progress?`FEVERまであと${FEVER_TRIGGER-state.combo}杯`:'';
  if(badge.textContent!==message)badge.textContent=message;
  if(feverPreview==='sustain'){
   $('#counter-fever').hidden=!activeFever;
   $('#counter-fever-remaining').textContent=activeFever?`×2　あと${state.feverRemaining}杯`:'';
  }
 }
}
function regionalShelfIngredients(pool) {
 if(!saved.japanCleared||!isRegionalSpecialty(saved.city,pool))return [];
 // Remove unrelated ingredients without duplicating the regional dish rules.
 // Osaka's octopus is the preferred variant when both acceptable ingredients are available.
 const removalOrder=saved.city==='osaka'&&pool.includes('octopus')?[...pool.filter(id=>id!=='octopus'),'octopus']:pool;
 let required=[...pool];
 for(const id of removalOrder){
  const remaining=required.filter(item=>item!==id);
  if(isRegionalSpecialty(saved.city,remaining))required=remaining;
 }
 return required;
}
function shiftShelf() {
 const pool = cityPool(saved.shelf);
 if(pool.length<=PREVIEW_SHELF_LIMIT)return pool;
 // Keep the stocked reward and any complete regional dish already chosen in this city.
 const included=new Set([...regionalShelfIngredients(pool),pool.at(-1)]);
 for(const id of pool){
  if(included.size>=PREVIEW_SHELF_LIMIT)break;
  included.add(id);
 }
 return pool.filter(id=>included.has(id));
}
function pantry(pool=saved.shelf,allCities=false){
 if(!allCities)pool=cityPool(pool);
 const ordered=[...foundation.filter(id=>pool.includes(id)),...pool.filter(id=>!foundation.includes(id))];
 $('#ingredients').innerHTML=ordered.map((id,i)=>{const x=items.find(x=>x.id===id);return `<button class="ingredient" data-id="${id}" data-quality="${x.visual.status}" style="--tray-index:${i}" aria-label="${x.name}" aria-pressed="false"><span class="tray-food">${art(id,'tray',i>=18)}</span><span class="name-tag">${x.name}</span></button>`;}).join('');
 $('#shelf-count').textContent=`${pool.length}品`;
}
function flavor(){
 const tags=new Set(state.selected.flatMap(id=>items.find(x=>x.id===id).flavorTags));
 $('#flavor').textContent=tags.has('コク')&&tags.has('旨み')?'コク旨！':tags.has('海鮮旨み')&&tags.has('旨み')?'旨みたっぷり！':tags.has('スープしみしみ')&&state.selected.length>=3?'スープしみしみ！':tags.has('香り')&&state.selected.length>=2?'ふわっと、いい香り！':'';
}
// Curve only the served leaf. Keep the tray and the cooking stages unchanged.
function drapeBok(food){
 const img=food.querySelector('.food-sprite img');
 if(!img||img.dataset.draped)return;
 img.dataset.draped='1';
 function draw(){
  if(!img.parentNode||!img.naturalWidth)return;
  const canvas=document.createElement('canvas'),w=384,h=256;
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  for(let x=0;x<w;x++){
   const t=x/w;
   const bend=.19*Math.sin(Math.PI*t)-.12*Math.sin(2*Math.PI*t);
   ctx.drawImage(img,t*img.naturalWidth,0,img.naturalWidth/w,img.naturalHeight,x,Math.round(h*(bend-.09)),1,h);
  }
  canvas.style.cssText='display:block;width:100%;height:100%';
  img.replaceWith(canvas);
 }
 if(img.complete)draw();else img.addEventListener('load',draw,{once:true});
}
function renderBowl(){
 const fresh=['select','my','cooking'].includes(state.phase)||(state.phase==='my-finale'&&state.myCooking);const artState=(state.phase==='cooking'||state.myCooking)&&['boil','drain'].includes(state.kitchenStage)?'cooked':fresh?'tray':'cooked';
 const cooking=state.phase==='cooking'||(state.phase==='my-finale'&&state.myCooking);
 $('#bowl').dataset.vessel=cooking?'cooking':fresh?'selection':'served';document.body.classList.toggle('selecting-food',fresh&&!cooking);document.body.classList.toggle('kitchen-cooking',cooking);
 if(!cooking){delete $('#bowl').dataset.cookStage;state.kitchenStage=null;}if(fresh&&!cooking)$('#bowl').classList.remove('dish-reveal');
 const counts={},portions=[];
 state.selected.forEach((id,index)=>{const occurrence=counts[id]||0;counts[id]=occurrence+1;const amount=state.selected.length<=8&&['shrimp','ear'].includes(id)?2:1;for(let part=0;part<amount;part++)portions.push({id,index,key:`${id}-${occurrence}-${part}`});});
 if(state.serviceAdded)portions.push({id:'beefnoodle',index:-1,key:'service'});
 const root=$('#bowl-items'),existing=new Map([...root.children].map(e=>[e.dataset.key,e])),keep=new Set();
 portions.forEach(({id,index,key},i)=>{
  keep.add(key);let e=existing.get(key);
  if(!e){e=document.createElement('button');e.className='bowl-food arriving';e.dataset.key=key;e.innerHTML=art(id,artState);e.dataset.artState=artState;e.setAttribute('aria-label',`${items.find(x=>x.id===id).name}を取り消す`);root.append(e);later(()=>e.classList.remove('arriving'),560);}
  if(cooking)e.classList.remove('arriving');
  if(e.dataset.artState!==artState){e.innerHTML=art(id,artState);e.dataset.artState=artState;}
  const profile=items.find(x=>x.id===id).visual.bowl,seed=[...key].reduce((n,c)=>n+c.charCodeAt(0),0);
  const angle=i*2.399,r=i===0?0:Math.min(26,12+Math.sqrt(i)*5),spread=profile.kind==='noodle'?.48:1,left=50+Math.cos(angle)*r*spread,top=(fresh?54:48)+Math.sin(angle)*r*(fresh?.4:.63)*spread;
  const scale=.93+(seed%7)*.018,depth=profile.depth+(seed%3-1)*4;
  e.dataset.remove=index;e.dataset.kind=profile.kind;e.style.left=left+'%';e.style.top=top+'%';
  e.style.width=profile.width*scale*(fresh&&profile.kind==='noodle'?.75:1)+'%';e.style.height=profile.height*scale*(fresh?.78:1)+'%';
  e.style.setProperty('--turn',((seed%9-4)/4)*profile.turn+'deg');e.style.setProperty('--depth',depth+'%');
  e.style.zIndex=Math.round((profile.kind==='noodle'?5:40)+top*.3);e.disabled=state.phase!=='select'||index<0;e.classList.toggle('submerged',depth>=24);
  if(finalTrial&&!fresh&&id==='bok'){
   const egg=portions.findIndex(p=>p.id==='egg');
   if(egg>=0){
    const radius=egg===0?0:Math.min(26,12+Math.sqrt(egg)*5);
    const x=50+Math.cos(egg*2.399)*radius;
    e.style.left=(x+(x>50?-11:11))+'%';
    e.style.top=(56+Math.sin(egg*2.399)*radius*.63)+'%';
   }
   drapeBok(e);
   e.style.width='25%';e.style.height='29%';e.style.setProperty('--turn','1deg');e.style.setProperty('--depth','57%');
   e.style.maskImage='linear-gradient(175deg,black 32%,#000b 51%,transparent 73%)';
   e.style.zIndex=70;
  }
 });
 for(const [key,e]of existing)if(!keep.has(key))e.remove();
 all('.ingredient').forEach(b=>{const count=state.selected.filter(id=>id===b.dataset.id).length,yes=count>0;b.classList.toggle('chosen',yes);b.setAttribute('aria-pressed',String(yes));b.dataset.count=yes?'×'+count:'';b.disabled=!['select','my'].includes(state.phase)||(state.phase==='my'&&state.selected.length>=MY_MALA_LIMIT);});
 all('.order-chip[data-order]').forEach(e=>{const count=foodCounts(state.selected)[e.dataset.order]||0,n=Number(e.dataset.quantity||1);e.classList.toggle('matched',count>=n);const label=e.querySelector('.quantity-progress');if(label)label.textContent=`${count}/${n}個`;});
 const serviceChip=$('[data-order-service]');if(serviceChip)serviceChip.classList.toggle('matched',state.serviceAdded);
 if(state.phase==='select')updateService();
 flavor();
}
function effect(cls,content,x,y,duration=650){const e=document.createElement('div');e.className=cls;e.innerHTML=content;e.style.left=x+'px';e.style.top=y+'px';$('#effects').append(e);later(()=>e.remove(),duration);return e;}
function ripple(){const e=document.createElement('i');e.className='soup-ripple';$('#ripples').append(e);later(()=>e.remove(),400);$('#bowl').classList.remove('landing');void $('#bowl').offsetWidth;$('#bowl').classList.add('landing');later(()=>$('#bowl').classList.remove('landing'),280);}
const tileMotion = new WeakMap();
const tileLabels = new WeakMap();
function registerTap(){
 const now=performance.now();
 state.tapCombo=now-state.lastTap<700?state.tapCombo+1:1;
 state.lastTap=now;
}
function fly(id,el){
 if(!el)return;
 const from=el.getBoundingClientRect(),to=$('.soup-surface').getBoundingClientRect();
 tileLabels.get(el)?.remove();
 tileLabels.set(el,effect('pop-label',state.tapCombo>1?`POP! ×${state.tapCombo}`:'POP!',from.left+4,from.top,360));
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const f=effect('flying',art(id,'tray'),from.left+from.width/2-40,from.top+from.height/2-40,300);
 f.style.setProperty('--dx',`${to.left+to.width/2-from.left-from.width/2}px`);
 f.style.setProperty('--dy',`${to.top+to.height/2-from.top-from.height/2}px`);
 const food=el.querySelector('.tray-food');
 if(food?.animate){
  tileMotion.get(food)?.cancel();
  tileMotion.set(food, food.animate([
   {transform:'translateY(-4px) scale(1.10)'},
   {transform:'translateY(0) scale(.98)', offset:.7},
   {transform:'none'}
  ], {duration:170,easing:'ease-out'}));
 }
 const round=state.round,shift=state;
 later(()=>{if(state===shift&&state.round===round&&['select','my','cooking','my-finale'].includes(state.phase))ripple();},220);
}
function select(id,el){
 if(!['select','my'].includes(state.phase)||!(state.phase==='my'?saved.unlocked:state.shiftShelf).includes(id))return;
 if(state.phase==='my'&&state.selected.length>=MY_MALA_LIMIT)return;actionResumed();
 if(state.phase==='select'&&(foodCounts(state.selected)[id]||0)>=Math.max(1,foodCounts(state.order)[id]||0)){state.selected.splice(state.selected.lastIndexOf(id),1);renderBowl();scheduleAutoCook();return;}
 registerTap();state.selected.push(id);if(state.selected.length>36)state.selected.shift();
 if(state.phase==='my'){state.variety.add(id);state.coins++;stats();const message=`あと${MY_MALA_LIMIT-state.selected.length}個！ 同じ具材もOK`;$('#feedback').textContent=message;$('#order-spice').textContent=message;$('#time').textContent=`${state.selected.length} / ${MY_MALA_LIMIT}`;$('#timer').style.width=state.selected.length/MY_MALA_LIMIT*100+'%';}
 tone('pop');fly(id,el);renderBowl();if(state.phase==='select')scheduleAutoCook();
 else if(state.phase==='my'&&state.selected.length===MY_MALA_LIMIT)myFinish();
}
function updateService(){
 const grams=ingredientWeight(state.selected),unneeded=finalTrial&&!state.serviceWanted;
 const eligible=!unneeded&&grams>=100;
 if(!eligible){state.serviceAdded=false;state.serviceUsed=false;}
 const button=$('#service');
 const label=state.serviceAdded?'サービス麺 <small>追加済み</small>':eligible?'サービス麺':`サービス麺 <small>あと${100-grams}g</small>`;
 const description=state.serviceAdded?'サービス麺を追加済み':eligible?'サービス麺を追加':`サービス麺まであと${100-grams}グラム`;
 button.hidden=!finalTrial&&!state.serviceWanted&&!eligible;
 button.disabled=!eligible||state.serviceAdded;
 button.classList.toggle('selected',state.serviceAdded);
 button.setAttribute('aria-label',unneeded?'サービス麺なしの注文':description);
 button.innerHTML=art('beefnoodle','tray')+`<span>${unneeded?'サービス麺 <small>注文なし</small>':label}</span>`;
}
function addServiceNoodles(button){
 if(state.phase!=='select'||(finalTrial&&!state.serviceWanted)||ingredientWeight(state.selected)<100||state.serviceAdded)return;
 state.serviceAdded=true;state.serviceUsed=true;registerTap();
 tone('pop');fly('beefnoodle',button);renderBowl();scheduleAutoCook();
}
function scheduleAutoCook(){
 cancel(autoCookTask);if(state.phase!=='select')return;
 const selected=foodCounts(state.selected);
 const ingredientsReady=Object.entries(foodCounts(state.order)).every(([id,n])=>(selected[id]||0)>=n);
 const needsService=state.serviceWanted&&!state.serviceAdded;
 const ready=ingredientsReady&&!needsService;
 const exact=state.spice===state.wantedSpice&&state.serviceWanted===state.serviceAdded&&sameIngredients(state.selected,state.order);
 // Snapshot the valid input before the auto-cook delay. A later correction replaces it.
 state.readyElapsed=exact?(state.readyElapsed??performance.now()-state.orderReadyAt):null;
 if(ready){$('#feedback').textContent='そろった！ そのままグツグツ…';autoCookTask=later(()=>{if(state.phase==='select')cook();},520);}
 else if(ingredientsReady&&needsService&&previewPolish){
  $('#feedback').textContent=matchMedia('(max-width:760px)').matches?'金色のボタンでサービス麺を入れてね！':'右上の金色のボタンでサービス麺を入れてね！';
 }
 else $('#feedback').textContent=state.round===1&&!saved.helpSeen?'注文の具材をタップ → 自動で調理':'注文の具材を、ポン！';
}
function orderView(){
 const groups=foodCounts(state.order),typeCount=Object.keys(groups).length;const size=typeCount+(state.serviceWanted?1:0);document.body.classList.toggle('huge-order',typeCount>8);document.body.classList.toggle('many-order',size>4);document.body.classList.toggle('many-service-order',size>4&&state.serviceWanted);document.body.classList.toggle('big-order',state.order.length>=7);
 $('#request').textContent=state.order.length>=7?'BIG ORDER!':`${typeCount}品、お願いします！`;
 $('#order-items').innerHTML=Object.keys(groups).map(id=>`<span class="order-chip" data-order="${id}" data-quantity="${groups[id]}" title="${items.find(x=>x.id===id).name}">${art(id,'tray')}<b>${items.find(x=>x.id===id).name}${groups[id]>1?' ×'+groups[id]:''}</b>${groups[id]>1?`<small class="quantity-progress">${foodCounts(state.selected)[id]||0}/${groups[id]}個</small>`:''}</span>`).join('')+(state.serviceWanted?`<span class="order-chip service-order" data-order-service>${art('beefnoodle','tray')}<b>サービス麺つき</b></span>`:'');
 $('#order-spice').textContent='辛さ '+['','1 普通','2 中辛','3 激辛'][state.wantedSpice];
 if(finalTrial){
  $('.spice-readout').setAttribute('aria-label','ご注文の'+$('#order-spice').textContent);
  all('.spice-readout span').forEach((el,i)=>el.classList.toggle('current',i+1===state.wantedSpice));
 }
}
// Customer appetite varies each visit; the first two orders ease players in.
function orderAmount(guest,round,random=Math.random){
 const min=round<=2?2:guest.portionMin,max=round<=2?4:guest.portionMax;
 return min+Math.floor(random()*(max-min+1));
}
function mealOrder(guest,round,pool,random=Math.random){
 // Assemble a meal, preserving both noodle and filling noodle-free choices.
 const food=id=>items.find(x=>x.id===id),noodles=pool.filter(id=>food(id).category==='麺');
 const withNoodles=noodles.length>0&&(round<=2||random()<.72);
 const eligible=withNoodles?[...pool]:pool.filter(id=>food(id).category!=='麺');
 const target=Math.min(eligible.length,withNoodles?orderAmount(guest,round,random):Math.max(5,orderAmount(guest,round,random)));
 const chosen=[],pick=group=>{const available=group.filter(id=>eligible.includes(id)&&!chosen.includes(id));if(available.length&&chosen.length<target)chosen.push(available[Math.floor(random()*available.length)]);};
 const vegetables=eligible.filter(id=>['野菜','きのこ'].includes(food(id).category)&&id!=='cilantro');
 const substantial=eligible.filter(id=>['肉','海鮮','卵'].includes(food(id).category)||['yuba','fried'].includes(id));
 if(guest.signature&&random()<.7){for(const id of guest.signature){if(eligible.includes(id)&&chosen.length<target&&!chosen.includes(id))chosen.push(id);}}
 if(withNoodles){pick(noodles);pick(substantial);pick(vegetables);}
 else{pick(vegetables);pick(eligible.filter(id=>food(id).category==='きのこ'));pick(eligible.filter(id=>['yuba','fried'].includes(id)));if(random()<.65)pick(substantial);}
 if(guest.favorites){pick(guest.favorites);pick(guest.favorites);}
 while(chosen.length<target){
  const wholesome=eligible.filter(id=>!chosen.includes(id)&&(['野菜','きのこ','肉','海鮮','卵'].includes(food(id).category)||['yuba','fried'].includes(id)));
  pick(wholesome.length?wholesome:eligible);
 }
 // A repeated portion is still a separate tap, never a new ingredient type.
 if(round>2&&chosen.length&&random()<.28){const id=chosen[Math.floor(random()*chosen.length)];chosen.push(id);if(random()<.15)chosen.push(id);}
 return chosen;
}
function stockNewIngredients(unlocked){
  for(const x of unlocked){
   if(x.city&&x.city!==saved.city)continue;
  if(saved.shelf.includes(x.id))continue;
  if(saved.shelf.length>=18){
   const regional=regionalShelfIngredients(cityPool(saved.shelf));
   const index=saved.shelf.findIndex(id=>!foundation.includes(id)&&!regional.includes(id)&&!unlocked.some(x=>x.id===id));
   if(index<0)continue;
   saved.shelf.splice(index,1);
  }
  saved.shelf.push(x.id);
 }
}
function addMidshiftBigOrder(){
 if(!previewPolish||state.midshiftBigOrder||state.round<4||state.round>8||
    state.businessDeadline-performance.now()<24000||state.feverRemaining>0||
    (!state.feverUsed&&state.combo===FEVER_TRIGGER-1))return;
 if(state.order.length<7){
  const isNoodle=id=>items.find(item=>item.id===id).category==='麺';
  const hasNoodles=state.order.some(isNoodle);
  const extras=state.shiftShelf.filter(id=>!state.order.includes(id)&&(hasNoodles||!isNoodle(id)));
  const needed=7-state.order.length;
  if(extras.length<needed)return;
  state.order.push(...extras.slice(0,needed));
 }
 state.midshiftBigOrder=true;
}
function customer(){
 clearGuestBubble();
 if(updateBusiness()){myTime();return;}
 while(state.guests.length<state.round+4){
  const history=finalTrial?cityVisits[saved.city].concat(state.guests.slice(state.round-1)):state.guests.slice(-guestRepeatWindow);
  state.guests.push(...guestSequence(4,history));
 }
 cancel(autoCookTask);cancel(autoServeTask);drag=null;
 state.phase='select';state.selected=[];state.serviceAdded=false;state.serviceWanted=false;state.serviceUsed=false;state.deadline=null;state.tapCombo=0;state.lastTap=-1000;
 state.customerIndex=state.guests[state.round-1];
 state.order=mealOrder(customers[state.customerIndex],state.round,state.shiftShelf,orderRandom);addMidshiftBigOrder();state.serviceWanted=ingredientWeight(state.order)>=100&&orderRandom()<.35;state.orderSeconds=45+Math.max(0,state.order.length-4)*2;state.deadline=performance.now()+state.orderSeconds*1000;
 const guest=customers[state.customerIndex];state.usualOrder=Boolean(guest.signature&&guest.signature.every(id=>state.order.includes(id)));state.wantedSpice=guestSpice(guest,orderRandom);state.spice=state.wantedSpice;
 recentGuests.push(state.customerIndex);if(recentGuests.length>guestRepeatWindow)recentGuests.shift();
 if(finalTrial){
  prepareLooks(state.customerIndex,true);
  for(const index of state.guests.slice(state.round,state.round+4))prepareLooks(index,false);
 }
 $('#customer').textContent=`${state.round}人目`;$('#request').textContent='この具材、お願いします！';$('#order-caption').textContent='この具材、お願いします！';paintCustomer(state.customerIndex,'normal','customer-arrives');
 $('#queue').innerHTML=state.guests.slice(state.round,state.round+4).map((index,i)=>`<div class="waiting" style="--delay:${i*.32}s">${character(index,'normal')}</div>`).join('');
 orderView();$('#service').hidden=!state.serviceWanted;$('#service').disabled=false;$('#service').classList.remove('selected');$('#service').innerHTML=art('beefnoodle','tray')+'<span>＋サービス麺</span>';
 $('#hint').textContent='そろったら自動調理。器の具材で取り消し。';
 all('[data-spice]').forEach(b=>{const yes=Number(b.dataset.spice)===state.spice;b.disabled=false;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));});
 document.body.classList.remove('cooking','ready','my-time','my-finale','serving','eating');$('#bowl').style.transform='';$('#celebration').innerHTML='';$('#bowl-items').innerHTML='';$('#ripples').innerHTML='';
 renderBowl();state.orderReadyAt=performance.now();state.readyElapsed=null;scheduleAutoCook();stats();updateTime();guestArrival();
}
function chooseSpice(n){
 if(finalTrial||state.phase!=='select')return;actionResumed();state.spice=n;
 all('[data-spice]').forEach(b=>{const yes=Number(b.dataset.spice)===n;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));});
 if(!state.selected.length){$('#feedback').textContent='辛さOK！ 食材をポン！';return;}
 if(state.serviceWanted&&!state.serviceAdded){scheduleAutoCook();return;}
 cook();
}
// Animation and sound share the existing pausable cook duration.
function dishReveal(){
 const bowl=$('#bowl');bowl.classList.remove('dish-reveal');void bowl.offsetWidth;bowl.classList.add('dish-reveal');
 tone('pour');
 later(()=>bowl.classList.remove('dish-reveal'),420);
}
function kitchenSequence(duration){
 const phase=state.phase;state.kitchenStage='transfer';$('#bowl').dataset.cookStage='transfer';
 const stage=(name,text,span)=>{
  if(state.phase!==phase||!(state.phase==='cooking'||state.myCooking))return;
  state.kitchenStage=name;$('#bowl').dataset.cookStage=name;renderBowl();
  $('#feedback').textContent=text;
  tone(name,duration*span/1000);
 };
 $('#feedback').textContent='ザッ！ 金網へ';
 tone('transfer',duration*.18/1000);
 later(()=>stage('dip','チャポン！',.18),duration*.18);
 later(()=>stage('boil','グツグツ… 熱々！',.44),duration*.36);
 later(()=>stage('drain','チャッチャッ！ 茹で上がった！',.2),duration*.8);
}
function cook(){
 if(state.phase!=='select')return;cancel(autoCookTask);state.phase='cooking';document.body.classList.add('cooking');all('[data-spice]').forEach(b=>b.disabled=true);$('#service').disabled=true;
 $('#hint').textContent='できたら、熱々のままお客さんへ。';renderBowl();kitchenSequence(feverActive()?650:950);
 cookTask=later(()=>{
  if(state.phase!=='cooking')return;state.phase='ready';renderBowl();document.body.classList.remove('cooking');document.body.classList.add('ready');dishReveal();$('#feedback').textContent='🌶️ 熱々の麻辣湯、完成！';$('#hint').textContent='このまま自動でお届け。スワイプでもOK。';$('#time').textContent='できた！';$('#timer').style.width='100%';
  autoServeTask=later(serve,autoServeDelay);
 },feverActive()?650:950);
}
function serve(){
 if(state.phase!=='ready')return;cancel(autoServeTask);drag=null;state.phase='serving';document.body.classList.remove('ready');document.body.classList.add('serving');$('#bowl').style.transform='translateY(-75px) scale(.68)';$('#feedback').textContent='熱々、どうぞ！';
 later(()=>{if(state.phase!=='serving')return;state.phase='eating';document.body.classList.add('eating');paintCustomer(state.customerIndex,'eating');$('#feedback').textContent='ひとくち…';later(()=>{if(state.phase!=='eating')return;const correct=state.spice===state.wantedSpice&&sameIngredients(state.selected,state.order)&&state.serviceWanted===state.serviceAdded;settle(correct);},380);},240);
}
function celebrate(service, boosted, scoreGain){
 $('#celebration').innerHTML=`<div class="perfect-title">${service?'SERVICE<br>PERFECT!':'PERFECT!'}<small>${state.combo>1?state.combo+' COMBO!':'おいしい！'} · +${state.lastCoins} COINS</small></div>`;
 const bigSuccess=previewPolish&&state.order.length>=7;
 const title=$('.perfect-title');
 const comboTier=state.combo>=7?3:state.combo>=4?2:state.combo>=2?1:0;
 const festival=previewPolish&&(bigSuccess||boosted||state.feverJustStarted);
 const colors=festival?['#ffb94c','#fff3ac','#ffe477','#fff6d3']:['#ff8a67','#ffe694','#ffd5de','#9ada9e'];
 const count=previewPolish?(state.feverJustStarted?48:Math.min(46,18+comboTier*6+(festival?16:0))):26;
 if(!previewPolish||!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<count;i++){const isCoin=i%4===0,e=effect(isCoin?'coin-particle':'confetti',isCoin?'●':i%3===0?'✦':'',window.innerWidth/2,window.innerHeight*.36,1000);e.style.setProperty('--dx',(Math.random()-.5)*window.innerWidth*.8+'px');e.style.setProperty('--dy',(Math.random()-.5)*window.innerHeight*.55+'px');e.style.setProperty('--spin',Math.random()*720+'deg');e.style.backgroundColor=colors[i%4];}
 }
 paintCustomer(state.customerIndex,'perfect','happy');
 if(previewPolish){
  const tag=[bigSuccess?'大盛り成功！':'',service?'SERVICE':''].filter(Boolean).join('　');
  const combo=state.combo>1?`${state.combo} COMBO!`:'おいしい！';
  const heading=state.feverJustStarted?'<span class="fever-arrival">MALA FEVER!</span>':'PERFECT!';
  const reward=state.feverJustStarted?'次の2杯 スコア＆コイン×2':`${boosted?'×2　':''}+${scoreGain}点 · +${state.lastCoins} COINS`;
  title.classList.add(`combo-tier-${comboTier}`);
  title.classList.toggle('big-order-success',bigSuccess);
  title.classList.toggle('fever-payoff-title',boosted||state.feverJustStarted);
  title.innerHTML=`${tag?`<span class="${bigSuccess?'big-order-success-label':'service-success-label'}">${tag}</span>`:''}${heading}<span class="combo-celebration-count">${combo}</span><small class="fever-payoff">${reward}</small>`;
  const cue=state.feverJustStarted?'feverStart':boosted?'feverPayoff':bigSuccess?'bigPerfect':comboTier>=2?'comboHigh':comboTier===1?'combo':'perfectTap';
  tone(cue);
 }else{
  tone(state.feverJustStarted?'fever':'perfect');
  if(state.feverJustStarted)title.innerHTML='<span class="fever-arrival">MALA FEVER!</span><small>次の2人、SCORE & COINS ×2!</small>';
 }
 if(state.feverJustStarted){document.body.classList.add('fever-burst');later(()=>document.body.classList.remove('fever-burst'),950);}
 if(showyFever&&state.feverJustStarted&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<36;i++){
   const angle=i*2.39996;
   const distance=.78+(i%6)*.064;
   const spark=effect('fever-star',i%3?'✦':'✧',innerWidth/2,innerHeight*.48,950);
   spark.style.setProperty('--dx',Math.cos(angle)*innerWidth*.46*distance+'px');
   spark.style.setProperty('--dy',Math.sin(angle)*innerHeight*.43*distance+'px');
   spark.style.setProperty('--size',12+i%5*5+'px');
  }
 }
 if(!previewPolish&&state.combo===FEVER_TRIGGER-1&&!state.feverUsed&&!state.closing)
  title.insertAdjacentHTML('beforeend','<small class="fever-next">あと1杯でFEVER！</small>');
 const speedLimit=2000+1000*(state.order.length+Number(state.serviceWanted));
 if(previewSpeed==='on'&&state.readyElapsed!==null&&state.readyElapsed<=speedLimit)
  title.insertAdjacentHTML('beforeend','<small class="speed-success">⚡ スピード成功！</small>');
}
function incorrectOrderFeedback(){
 const wanted=foodCounts(state.order),selected=foodCounts(state.selected);
 const missing=state.order.find(id=>(selected[id]||0)<wanted[id]);
 const extra=state.selected.find(id=>(wanted[id]||0)<selected[id]);
 const name=id=>items.find(item=>item.id===id)?.name||'具材';
 if(missing)return `次は${name(missing)}をもう少し！`;
 if(extra)return `${name(extra)}が多かったよ！`;
 if(state.serviceWanted!==state.serviceAdded)return state.serviceWanted?'サービス麺も入れてね！':'サービス麺なしの注文だよ！';
 if(state.spice!==state.wantedSpice)return '辛さが違ったみたい！';
 return 'ちょっと違う…！ でもありがとう。';
}
function settle(correct){
 if(state.phase!=='eating')return;state.phase='feedback';state.servedCount++;saved.helpSeen=true;saved.totalServed++;saved.cityTotals[saved.city]++;
 if(correct&&finalTrial)saved.cityPerfectTotals[saved.city]++;
 else if(countTokyoPerfect&&saved.city==='tokyo'&&correct)saved.tokyoPerfectServed++;
 const clearedBeforeServe=Boolean(saved.japanCleared);
 updateCityProgress();persist();applyCity();updateBusiness();
 if(!clearedBeforeServe&&saved.japanCleared)reportPlay('japan_clear');
 const boosted=feverActive();state.feverJustStarted=false;
 if(correct){state.perfect++;state.combo++;state.maxCombo=Math.max(state.maxCombo,state.combo);const service=state.serviceWanted&&state.serviceAdded,multiplier=boosted?2:1;state.lastCoins=(10+state.combo*2+(service?15:0))*multiplier;state.coins+=state.lastCoins;const scoreGain=(100+25*(state.combo-1)+(service?100:0))*multiplier;state.score+=scoreGain;
  if(boosted)state.feverRemaining--;
  if(!state.feverUsed&&state.combo>=FEVER_TRIGGER&&!state.closing){state.feverUsed=true;state.feverRemaining=FEVER_CUSTOMERS;state.feverJustStarted=true;}
  $('#feedback').textContent=state.feverJustStarted?'MALA FEVER! 次の2人は ×2！':boosted&&state.feverRemaining===0?'FEVER終了！ おいしい夜は続く。':'おいしい！';celebrate(service,boosted,scoreGain);}
 else{state.combo=0;state.feverRemaining=0;state.coins+=3;paintCustomer(state.customerIndex,'confused','confused');$('#feedback').textContent=previewPolish?incorrectOrderFeedback():'ん？ ちょっと違う…！ でもありがとう。';$('#order-caption').textContent='次はこの味でお願いね！';tone('miss');}
 guestReaction(correct);stats();later(()=>{if(updateBusiness())myTime();else{state.round++;customer();}},correct?1000:850);
}
let lastActionAt=performance.now();
function clearIdleHint(){all('.idle-hint').forEach(e=>e.classList.remove('idle-hint'));document.body.classList.remove('last-ten-alert');$('#last-ten-warning').hidden=true;}
function actionResumed(){lastActionAt=performance.now();clearIdleHint();}
function updateIdleHint(){
 clearIdleHint();if(pausedAt!==null||!['select','ready'].includes(state.phase)||!state.businessDeadline||Math.ceil((state.businessDeadline-performance.now())/1000)>10||performance.now()-lastActionAt<3000)return;
 let target=null;
 if(state.phase==='ready')target=$('#bowl');
 else{const chosen=foodCounts(state.selected),requested=foodCounts(state.order),missing=Object.keys(requested).find(id=>(chosen[id]||0)<requested[id]);
 if(missing)target=$(`[data-id="${missing}"]`);
 else if(state.serviceWanted&&!state.serviceAdded&&ingredientWeight(state.selected)>=100)target=$('#service');
 else if(state.spice!==state.wantedSpice)target=$(`[data-spice="${state.wantedSpice}"]`);
 else{$('#feedback').textContent='そろった！ 自動で調理';target=$('#feedback');}
 }
 if(target&&!target.disabled&&!target.hidden){target.classList.add('idle-hint');document.body.classList.add('last-ten-alert');$('#last-ten-warning').hidden=false;}
}
function updateTime(){
 if(pausedAt!==null)return;
 updateBusiness();updateIdleHint();
 if(state.phase==='my')return;
 if(state.phase!=='select')return;const left=Math.max(0,(state.deadline-performance.now())/1000);$('#time').textContent=`${Math.ceil(left)}s`;$('#timer').style.width=left/(state.orderSeconds||45)*100+'%';if(left===0)cook();
}
function myTime(){
 if(state.myVisits>=1||['my','my-finale','finished'].includes(state.phase))return;
 clearGuestBubble();state.myVisits++;cancel(autoCookTask);cancel(autoServeTask);state.phase='my';state.feverRemaining=0;state.selected=[];state.serviceAdded=false;state.variety=new Set();state.tapCombo=0;state.lastTap=-1000;state.deadline=null;$('#business-time').textContent='0s';$('#business-gauge').style.width='0%';
 document.body.classList.remove('ready','serving','eating','many-order','big-order','many-service-order','huge-order');document.body.classList.add('my-time');$('#bowl').style.transform='';$('#celebration').innerHTML='';$('#customer').textContent='MY MALA';$('#order-caption').textContent=`好きな具材を合計${MY_MALA_LIMIT}個！`;$('#request').textContent='MY MALA TIME';$('#order-items').innerHTML='<span class="my-title">MY MALA<br><em>TIME!</em></span>';$('#order-spice').textContent=`好きな具材を合計${MY_MALA_LIMIT}個！`;$('#avatar').innerHTML='';$('#queue').innerHTML='';$('#service').hidden=true;all('[data-spice]').forEach(b=>b.disabled=true);$('#feedback').textContent=`好きな具材を合計${MY_MALA_LIMIT}個！`;$('#hint').textContent='解放した珍しい具材もどうぞ。1つ +1 COIN';$('#pantry-title').textContent=`好きな具材を、合計${MY_MALA_LIMIT}個！`;$('#time').textContent=`0 / ${MY_MALA_LIMIT}`;$('#timer').style.width='0%';pantry(saved.unlocked,true);$('#bowl-items').innerHTML='';renderBowl();stats();
}
function myFinish(){
 if(state.phase!=='my'||state.selected.length!==MY_MALA_LIMIT)return;state.phase='my-finale';state.myCooking=true;later(()=>{if(state.phase!=='my-finale')return;state.myCooking=false;renderBowl();document.body.classList.remove('cooking');showMyShowcase(true);dishReveal();$('#feedback').textContent=`あなたの一杯、できあがり！ +${state.varietyBonus} COINS`;later(finish,myShowcaseDuration);},950);document.body.classList.add('cooking');state.varietyBonus=6;state.coins+=state.varietyBonus;$('#time').textContent=`${MY_MALA_LIMIT} / ${MY_MALA_LIMIT}`;$('#timer').style.width='100%';$('#order-spice').textContent='MY MALA TIME終了';$('#feedback').textContent=`あなたの一杯、できあがり！ +${state.varietyBonus} COINS`;document.body.classList.add('my-finale');renderBowl();kitchenSequence(950);$('#flavor').textContent=`${MY_MALA_LIMIT}個の具材で、あなただけの一杯`;stats();
}
function renderResultReward(reward){
 const card=$('#new-ingredient');
 card.hidden=!reward;
 card.replaceChildren();
 if(!reward)return;
 card.innerHTML=`<div class="food-halo" aria-hidden="true"></div><strong>✦ 新食材GET！ ✦</strong><div class="reward-content"><span>${art(reward.id,'tray')}<b class="food-name">${reward.name} GET！</b><small class="texture">${reward.texture}</small></span></div><p class="result-collection">食材コレクション <b>${items.filter(x=>saved.unlocked.includes(x.id)).length} / ${items.length}</b></p>`;
 const image=card.querySelector('img');
 if(!image)return;
 const alternatives=[`assets/ingredients/tray/${reward.id}.webp`,`assets/ingredients/cooked/${reward.id}.webp`]
  .filter(src=>src!==image.getAttribute('src'));
 image.addEventListener('error',()=>{
  const alternative=alternatives.shift();
  if(alternative){image.src=alternative;return;}
  const message=document.createElement('span');
  message.className='reward-image-fallback';
  message.textContent='食材画像を表示できません';
  image.replaceWith(message);
 });
}
function renderResultProgress(){
 const card=$('#tokyo-result-progress');
 const city=saved.city,target=trialClearTargets[city],served=trialProgressCount(city);
 const cleared=saved[trialClearFlags[city]];
 const next={tokyo:'osaka',osaka:'fukuoka'}[city];
 const showClear=finalTrial&&cleared&&(next?!saved.reachedCities.includes(next):!state.japanClearedAtStart);
 const show=showClear||((finalTrial||(compareTokyo40&&city==='tokyo'&&served>=target/2))&&!cleared);
 card.hidden=!show;
 card.classList.toggle('store-clear-result',showClear);
 $('#result-progress').textContent=show?'':cityProgressText();
 if(!show)return;
 card.querySelector('span').textContent=showClear?`PERFECT ${target}杯達成`:`${trialStoreNames[city]}クリアまで`;
 card.querySelector('strong').textContent=showClear?`${trialStoreNames[city]}クリア！`:countTokyoPerfect
  ?`あと${target-served} PERFECT！`
  :`あと${target-served}人！`;
 const progress=card.querySelector('progress');
 progress.hidden=showClear;
 progress.setAttribute('aria-label',`${trialStoreNames[city]}のクリア進捗`);
 progress.max=target;
 progress.value=served;
}
function finish(){
 showMyShowcase(false);
 if(state.phase==='finished')return;state.phase='finished';clearInterval(tick);const record=state.score>saved.high;saved.high=Math.max(saved.high,state.score);saved.combo=Math.max(saved.combo,state.maxCombo);saved.bank+=state.coins;
 saved.runs++;state.shiftSuccess=Boolean(state.closing)&&state.perfect>=1;if(state.shiftSuccess)saved.successfulRuns++;const reward=state.shiftSuccess?rewardIngredient(finalTrial?state.japanClearedAtStart:saved.japanCleared):null;const locked=reward?[reward]:[];locked.forEach(x=>{x.unlocked=true;saved.unlocked.push(x.id);});stockNewIngredients(locked);const firstClear=saved.osakaUnlocked&&!saved.tokyoClearCelebrated;if(firstClear)saved.tokyoClearCelebrated=true;saved.shelves[saved.city]=[...saved.shelf];const news=collectNews();const persisted=persist();stats();applyCity();
 $('#shift-status').textContent=state.shiftSuccess?(locked.length||rewardIngredient()?'':'この街の食材コンプリート！'):'次はPERFECTを1人以上！';renderResultProgress();$('#mala-news').hidden=true;$('#news-lines').innerHTML='';
 $('#result-city').textContent=citySettings[saved.city].name;
 const scoreText=state.score.toLocaleString();$('#results').classList.toggle('without-get',!locked.length);$('#results').classList.toggle('without-record',!record);
 $('#result-stats').innerHTML=`<div class="result-score"><small>スコア</small><b style="--score-size:${Math.min(94,Math.floor(470/scoreText.length))}px" aria-label="${scoreText}点">${[...scoreText].map(d=>'<span aria-hidden="true">'+d+'</span>').join('')}</b><span class="result-record" ${record?'':'hidden'}>NEW RECORD!</span></div><div class="result-perfect"><small>PERFECT</small><b>${state.perfect}<em> / ${state.servedCount}人</em></b></div><div class="result-coins"><small>獲得コイン</small><b>＋${state.coins.toLocaleString()}</b></div><div class="result-details"><span>提供 ${state.servedCount}人</span><span>最大 <b>${state.maxCombo} COMBO</b></span></div>`;

 $('#record').textContent=`累計 ${saved.bank.toLocaleString()} COINS${persisted?'':'（このブラウザでは保存できません）'}`;
 renderResultReward(reward);
 $('#city-clear').hidden=finalTrial||!firstClear||saved.city!=='tokyo';$('#score-note').textContent=state.score===0&&state.coins>0?'スコアはPERFECTで加点。コインは接客とMY MALAでも獲得。':'';showPendingNews(()=>{updateJapanResult();$('#results').showModal();$('.result-scroll').scrollTop=0;playResultPresentation();});
}
function start(){
 showMyShowcase(false);
 actionResumed();applyCity();clearGuestBubble();stopPreviewSounds();
 clearInterval(tick);clearTasks();pausedAt=null;drag=null;$('#effects').innerHTML='';for(const s of ['#results','#shelf-dialog','#catalog'])if($(s).open)$(s).close();
 orderRandom=shiftRandom(saved.city,saved.runs);
 reportPlay('game_start');
 if(saved.city==='osaka'||saved.city==='fukuoka')reportPlay('play_'+saved.city);
 state={businessDeadline:performance.now()+BUSINESS_SECONDS*1000,japanClearedAtStart:saved.japanCleared,closing:false,servedCount:0,round:1,score:0,coins:0,perfect:0,combo:0,maxCombo:0,feverRemaining:0,feverUsed:false,feverJustStarted:false,serviceUsed:false,myVisits:0,shiftShelf:shiftShelf(),guests:guestSequence(10,recentGuests,true)};$('#game').hidden=false;$('#opening').hidden=true;document.body.classList.remove('outside','fever-burst','paused');$('#pantry-title').textContent=finalTrial?'注文と同じ具材を、ポン！':'好きな具材を、ポン！';pantry(state.shiftShelf);customer();tick=setInterval(updateTime,100);
}
function finishEntrance(){cancel(entranceTask);document.body.classList.remove('entering');$('#opening').hidden=true;$('#skip-entrance').hidden=true;$('#entrance-steam').classList.remove('sweep');}
function enterShop(){
 if(state.phase!=='outside')return;const revisit=saved.visited;canSkipEntrance=revisit;saved.visited=true;persist();start();
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishEntrance();return;}
 document.body.classList.add('entering');$('#opening').hidden=false;$('#skip-entrance').hidden=!revisit;$('#entrance-steam').classList.add('sweep');entranceTask=later(finishEntrance,1250);
}
function shelf(){
 if($('#results').open)$('#results').close();
 shelfDraft=shiftShelf();
 const available=items.filter(x=>x.unlocked&&(!x.city||x.city===saved.city));
 $('#shelf-grid').innerHTML=available.map(x=>`<button data-shelf="${x.id}" class="catalog-item">${art(x.id,'tray',true)}<b>${x.name}</b><small>${x.texture}</small></button>`).join('');
 const ingredients=regionalShelfIngredients(available.map(x=>x.id));
 const regionalHint=$('#shelf-regional-hint');
 regionalHint.hidden=!ingredients.length;
 regionalHint.textContent=ingredients.length?'ご当地名物は、たとえば '+ingredients.map(id=>items.find(item=>item.id===id).name).join('・')+' が棚にあると、通常の注文に出ることがあります。':'';
 shelfStatus();$('#shelf-dialog').showModal();
}
function shelfStatus(){
 all('[data-shelf]').forEach(b=>{const yes=shelfDraft.includes(b.dataset.shelf);b.classList.toggle('chosen',yes);b.setAttribute('aria-pressed',String(yes));});
 const missing=shelfMinimum()-shelfDraft.length;
 const ready=regionalShelfIngredients(shelfDraft).length?' · 名物の食材がそろいました':'';
 $('#shelf-status').textContent=`${shelfDraft.length} / ${PREVIEW_SHELF_LIMIT} 種類 · ${missing>0?'あと'+missing+'種類':'準備OK！'}${ready}`;
 $('#open-shop').disabled=missing>0;
}
function pause(){stopPreviewSounds();if(pausedAt!==null||['outside','finished'].includes(state.phase))return;pausedAt=performance.now();for(const task of timers.values()){clearTimeout(task.native);task.remaining=Math.max(0,task.due-pausedAt);}document.body.classList.add('paused');}
function resume(){if(pausedAt===null)return;const duration=performance.now()-pausedAt;lastActionAt=Math.min(performance.now(),lastActionAt+duration);if(state.deadline)state.deadline+=duration;if(state.businessDeadline&&!state.closing)state.businessDeadline+=duration;if(state.phase==='select')state.orderReadyAt+=duration;pausedAt=null;for(const task of timers.values())arm(task);document.body.classList.remove('paused');}
document.addEventListener('pointerdown',actionResumed,{capture:true});document.addEventListener('keydown',actionResumed,{capture:true});
$('#enter-shop').addEventListener('click',()=>{if(state.phase==='outside'){prepareAudio();showPendingNews(enterShop);}});$('#skip-entrance').addEventListener('click',finishEntrance);
$('#game').addEventListener('pointerdown',()=>{if(canSkipEntrance&&document.body.classList.contains('entering'))finishEntrance();},{capture:true});
document.addEventListener('keydown',e=>{if(document.body.classList.contains('entering')&&['Escape','Enter'].includes(e.key))finishEntrance();});
$('#ingredients').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)select(b.dataset.id,b);});
$('#bowl-items').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b&&state.phase==='select'){state.selected.splice(Number(b.dataset.remove),1);renderBowl();scheduleAutoCook();}});
all('[data-spice]').forEach(b=>b.addEventListener('click',()=>chooseSpice(Number(b.dataset.spice))));
$('#service').addEventListener('click',e=>addServiceNoodles(e.currentTarget));
$('#bowl').addEventListener('pointerdown',e=>{if(state.phase!=='ready')return;cancel(autoServeTask);drag={x:e.clientX,y:e.clientY};$('#bowl').setPointerCapture(e.pointerId);});
$('#bowl').addEventListener('pointermove',e=>{if(drag)$('#bowl').style.transform=`translate(${(e.clientX-drag.x)*.4}px,${Math.min(30,e.clientY-drag.y)}px) rotate(${(e.clientX-drag.x)*.025}deg)`;});
function releaseDrag(e){if(!drag)return;const delta=e.type==='pointercancel'?0:drag.y-e.clientY;drag=null;if(delta>35)serve();else{$('#bowl').style.transform='';autoServeTask=later(serve,600);}}
$('#bowl').addEventListener('pointerup',releaseDrag);$('#bowl').addEventListener('pointercancel',releaseDrag);
$('#bowl').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();serve();}});
$('#restart').addEventListener('click',start);$('#edit-shelf').addEventListener('click',shelf);$('#cancel-shelf').addEventListener('click',start);
$('#shelf-grid').addEventListener('click',e=>{const b=e.target.closest('[data-shelf]');if(!b)return;const id=b.dataset.shelf;if(shelfDraft.includes(id))shelfDraft=shelfDraft.filter(x=>x!==id);else if(shelfDraft.length<PREVIEW_SHELF_LIMIT)shelfDraft.push(id);else{$('#shelf-status').textContent='ひとつ外して入れ替えよう！';return;}shelfStatus();});
$('#open-shop').addEventListener('click',()=>{if(shelfDraft.length<shelfMinimum()||shelfDraft.length>PREVIEW_SHELF_LIMIT)return;saved.shelf=[...shelfDraft];persist();start();});
$('#sound').addEventListener('click',()=>{sound=!sound;$('#sound').textContent=sound?'♪ ON':'♪ OFF';$('#sound').setAttribute('aria-pressed',String(sound));if(sound)tone('pop');else stopPreviewSounds();});
let catalogIndex=null,catalogScroll=0;
function renderCatalog(){
 const region=$('#catalog-region').value,category=$('#catalog-category').value,status=$('#catalog-status').value;
 const rows=items.map((x,index)=>({x,index,owned:saved.unlocked.includes(x.id)})).filter(({x,owned})=>(!region||(region==='common'?!x.city:x.city===region))&&(!category||x.category===category)&&(!status||(status==='owned'?owned:!owned)));
 $('#catalog-count').textContent=`${items.filter(x=>saved.unlocked.includes(x.id)).length} / ${items.length}`;
 $('#catalog-grid').innerHTML=rows.map(({x,index,owned})=>`<button type="button" class="catalog-item ${owned?'':'locked'}" data-catalog-index="${index}" aria-label="${owned?x.name+'の詳細':'未解放の食材の詳細'}">${art(x.id,'tray',true)}<b>${owned?x.name:'???'}</b>${owned?`<small>${x.texture}</small><small>${priceFor(x)} COINS</small>`:'<small>未解放</small>'}</button>`).join('');
 $('#catalog-matches').textContent=`${rows.length}種類を表示`;$('#catalog-empty').hidden=rows.length!==0;
}
function showCatalogDetail(index){
 const x=items[index];if(!x)return;catalogIndex=index;catalogScroll=$('#catalog').scrollTop;
 const owned=saved.unlocked.includes(x.id);
 $('#catalog-detail-content').innerHTML=owned?`<h3 id="catalog-detail-title">${x.name}</h3><div class="catalog-detail-art"><figure>${art(x.id,'tray',true)}<figcaption>棚の食材</figcaption></figure><figure>${art(x.id,'cooked',true)}<figcaption>調理後</figcaption></figure></div><dl><dt>食感</dt><dd>${x.texture}</dd><dt>コイン価格</dt><dd>${priceFor(x)} COINS</dd><dt>地域</dt><dd>${x.city?citySettings[x.city].name.replace(/1号店$|店$/,''):'全国共通'}</dd><dt>分類</dt><dd>${x.category}</dd></dl>`:`<h3 id="catalog-detail-title">???</h3><div class="catalog-secret locked">${art(x.id,'tray',true)}</div><p>まだ秘密の食材です。解放すると詳しく見られます。</p>`;
 $('#catalog-list').hidden=true;$('#catalog-detail').hidden=false;$('#catalog-back').focus();$('#catalog').scrollTop=0;
}
function backToCatalog(){
 $('#catalog-detail').hidden=true;$('#catalog-detail-content').replaceChildren();$('#catalog-list').hidden=false;
 const card=$(`[data-catalog-index="${catalogIndex}"]`);if(card)card.focus({preventScroll:true});$('#catalog').scrollTop=catalogScroll;
}
$('#collection').addEventListener('click',()=>{pause();catalogIndex=null;$('#catalog-detail').hidden=true;$('#catalog-detail-content').replaceChildren();$('#catalog-list').hidden=false;$('#catalog-category').replaceChildren(new Option('すべて',''),...[...new Set(items.map(x=>x.category))].map(c=>new Option(c,c)));for(const id of ['region','category','status'])$('#catalog-'+id).value='';renderCatalog();$('#catalog').showModal();$('#catalog').scrollTop=0;});
for(const id of ['region','category','status'])$('#catalog-'+id).addEventListener('change',renderCatalog);
$('#catalog-grid').addEventListener('click',e=>{const card=e.target.closest('[data-catalog-index]');if(card)showCatalogDetail(Number(card.dataset.catalogIndex));});
$('#catalog-back').addEventListener('click',backToCatalog);
$('#close-catalog').addEventListener('click',()=>$('#catalog').close());$('#catalog').addEventListener('close',()=>{$('#catalog-detail-content').replaceChildren();resume();});
for(const s of ['#results','#shelf-dialog'])$(s).addEventListener('cancel',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(!$('#catalog').open)resume();});
// Only the neon entrance appears at launch. Shelf editing is optional after trading.
$('#visit-osaka').addEventListener('click',()=>visitCity('osaka'));$('#visit-tokyo').addEventListener('click',()=>visitCity('tokyo'));applyCity();if(needsStarterMigration)persist();$('#enter-shop').focus();

// Reset is only available from the title and requires a separate explicit confirmation.
$('#open-settings').addEventListener('click',()=>openSettings('title'));
$('#close-settings').addEventListener('click',()=>closeSettings());
$('#request-reset').addEventListener('click',()=>beginReset());
$('#cancel-reset').addEventListener('click',()=>cancelReset());
$('#confirm-reset').addEventListener('click',()=>{
 if(!['outside','finished'].includes(state.phase)||!$('#reset-dialog').open)return;
 const keys=[previewProgressKey,previewRecordKey],before=[];
 try{for(const key of keys)before.push([key,localStorage.getItem(key)]);for(const key of keys)localStorage.removeItem(key);}
 catch{for(const [key,value]of before){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch{}}$('#reset-error').textContent='リセットできませんでした。ブラウザの保存設定を確認してください。';return;}
 clearInterval(tick);clearTasks();location.reload();
});
$('#news-next').addEventListener('click',confirmNews);
$('#news-dialog').addEventListener('cancel',e=>e.preventDefault());

// Display-only motion. These functions never calculate rewards or persist saves.
const resultPresentation={news:[],result:[],revision:0};
function clearPresentation(kind){for(const a of resultPresentation[kind])a.cancel();resultPresentation[kind]=[];}
function presentationAnimation(kind,selector,frames,delay,duration){
 const dialog=kind==='news'?$('#news-dialog'):$('#results');
 for(const el of dialog.querySelectorAll(selector)){if(el.hidden||el.closest('[hidden]'))continue;const a=el.animate(frames,{delay,duration,fill:'both',easing:'linear'});a.finished.catch(()=>{});resultPresentation[kind].push(a);}
}
function playNewsPresentation(){
 clearPresentation('news');const dialog=$('#news-dialog');dialog.querySelectorAll('.result-celebration').forEach(el=>el.remove());
 if(!dialog.open||matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return;
 if(dialog.classList.contains('tokyo-clear-news')){
  presentationAnimation('news','#news-title',[{transform:'scale(.8)',opacity:.35},{transform:'scale(1.06)',opacity:1,offset:.65},{transform:'none',opacity:1}],0,380);
  celebrateResultAt($('#news-title'),36,100,true,'news');
  return;
 }
 presentationAnimation('news','.news-mast',[{opacity:0,transform:'translateX(-65px) translateY(20px) rotate(-11deg)'},{opacity:1,transform:'translateX(5px) translateY(-4px) rotate(-4deg)',offset:.68},{opacity:1,transform:'rotate(-5deg)'}],0,520);
 presentationAnimation('news','.news-paper',[{opacity:0,transform:'translateY(35px) rotate(3deg)'},{opacity:1,transform:'translateY(-3px) rotate(.7deg)',offset:.7},{opacity:1,transform:'rotate(1.4deg)'}],100,430);
 presentationAnimation('news','#news-title,#news-body,.paper-head',[{opacity:0},{opacity:1}],300,210);
 presentationAnimation('news','#news-next',[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],400,180);
}
function skipResultPresentation(reveal=true){
 clearTimeout(resultPresentation.rewardTimer);resultPresentation.revision++;clearPresentation('result');$('#results').querySelectorAll('.result-celebration').forEach(el=>el.remove());$('#results').dataset.motion='idle';$('#result-motion').textContent='演出をもう一度';$('#result-motion').setAttribute('aria-label','結果演出をもう一度見る');if(reveal)revealResultReward();
}
function celebrateResultAt(target,count,delay,confetti=false,kind='result'){
 if(target.hidden)return;
 const layer=document.createElement('div');
 layer.className='result-celebration';
 layer.setAttribute('aria-hidden','true');
 target.append(layer);
 const colors=['#ffe596','#fff8db','#ff9d78','#ffcc52','#ff89a3'];
 for(let i=0;i<count;i++){
  const particle=document.createElement('i');
  const angle=i/count*Math.PI*2;
  const distance=confetti?110+(i%4)*28:60+(i%3)*24;
  particle.className=confetti?'result-confetti':'result-sparkle';
  particle.style.color=colors[i%colors.length];
  layer.append(particle);
  const animation=particle.animate([
   {opacity:0,transform:'translate(-50%,-50%) scale(.25)'},
   {opacity:1,transform:`translate(calc(-50% + ${Math.cos(angle)*distance*.6}px),calc(-50% + ${Math.sin(angle)*distance*.6}px)) scale(1)`,offset:.25},
   {opacity:0,transform:`translate(calc(-50% + ${Math.cos(angle)*distance}px),calc(-50% + ${Math.sin(angle)*distance+(confetti?70:0)}px)) rotate(${confetti?180+i*29:45}deg) scale(.45)`}
  ],{delay:delay+(i%4)*32,duration:confetti?1050:700,fill:'both',easing:'ease-out'});
  animation.finished.catch(()=>{});
  resultPresentation[kind].push(animation);
 }
}
function playResultPresentation(){
 skipResultPresentation(false);if(!$('#results').open)return;$('.result-secondary').style.removeProperty('padding-bottom');$('.result-scroll').scrollTop=0;const token=resultPresentation.revision;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate){revealResultReward();return;}
 const rewardLead=finalTrial?-850:0;
 resultPresentation.rewardTimer=setTimeout(()=>{if(token===resultPresentation.revision)revealResultReward();},950-rewardLead);
 $('#results').dataset.motion='playing';$('#result-motion').textContent='演出をスキップ';$('#result-motion').setAttribute('aria-label','結果演出をスキップ');
 const animate=(s,f,d,t)=>presentationAnimation('result',s,f,d,t);
 if(previewPolish){
  celebrateResultAt($('#results-title'),24,0,true);
  celebrateResultAt($('.result-record'),12,650);
  celebrateResultAt($('#new-ingredient'),14,1080-rewardLead);
 }
 if(finalTrial)animate('.store-clear-result',[{transform:'scale(.94)',opacity:.5},{transform:'scale(1.03)',opacity:1,offset:.65},{transform:'none',opacity:1}],140,330);
 animate('#results-title',[{opacity:0,transform:'translateY(8px) rotate(-7deg)'},{opacity:1,transform:'rotate(-4deg)'}],0,240);
 $('#results').querySelectorAll('.result-score>b>span').forEach((e,i)=>animate('.result-score>b>span:nth-child('+(i+1)+')',[{opacity:0,transform:'translateY(29px) scale(.7)'},{opacity:1,transform:'translateY(-5px) scale(1.08)',offset:.65},{opacity:1,transform:'none'}],180+i*65,340));
 animate('.result-record',[{opacity:0,transform:'rotate(-9deg) translateY(8px)'},{opacity:1,transform:'rotate(-4deg) translateY(-3px)',offset:.65},{opacity:1,transform:'rotate(-5deg)'}],650,270);
 animate('.result-perfect,.result-coins',[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],470,230);
 animate('.result-details,.result-summary',[{opacity:0},{opacity:1}],700,180);
 animate('#new-ingredient',finalTrial?[{opacity:0,transform:'translateY(8px) scale(.94)'},{opacity:1,transform:'none'}]:[{transform:'translateY(8px) scaleY(.96)'},{transform:'none'}],1040-rewardLead,240);
 animate('#new-ingredient .food-art',previewPolish?[{opacity:0,transform:'translateY(18px) scale(.35) rotate(-8deg)'},{opacity:1,transform:'translateY(-12px) scale(1.19) rotate(3deg)',offset:.48},{opacity:1,transform:'translateY(2px) scale(.94) rotate(-1deg)',offset:.76},{opacity:1,transform:'none'}]:[{transform:'translateY(15px) scale(.76) rotate(-7deg)'},{transform:'translateY(-12px) scale(1.30) rotate(3deg)',offset:.47},{transform:'translateY(2px) scale(.96) rotate(-1deg)',offset:.78},{transform:'none'}],1140-rewardLead,520);
 animate('#new-ingredient .food-halo',[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.16)',offset:.5},{opacity:.2,transform:'scale(1.4)'}],1120-rewardLead,570);
 animate('#new-ingredient>strong',[{transform:'translateY(4px)'},{transform:'none'}],1190-rewardLead,160);
 animate('#new-ingredient .food-name',[{transform:'translateY(5px) scale(.97)'},{transform:'translateY(-2px) scale(1.02)',offset:.65},{transform:'none'}],1430-rewardLead,220);
 animate('#new-ingredient .texture,#new-ingredient .result-collection',[{transform:'translateY(3px)'},{transform:'none'}],1520-rewardLead,190);
 Promise.all(resultPresentation.result.map(a=>a.finished)).then(()=>{if(token!==resultPresentation.revision)return;$('#results').dataset.motion='idle';$('#result-motion').textContent='演出をもう一度';$('#result-motion').setAttribute('aria-label','結果演出をもう一度見る');}).catch(()=>{});
}
$('#result-motion').addEventListener('click',()=>$('#results').dataset.motion==='playing'?skipResultPresentation():playResultPresentation());
$('#results').addEventListener('close',skipResultPresentation);
$('#news-dialog').addEventListener('close',()=>clearPresentation('news'));
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{clearPresentation('news');skipResultPresentation();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearPresentation('news');skipResultPresentation();}});

// Layout-only viewport adapter. No game state, rewards or storage are changed.
function revealResultReward(){
 const dialog=$('#results'),card=$('#new-ingredient'),pane=$('.result-scroll');
 if(!dialog.open||(!finalTrial&&card.hidden))return;
 if(finalTrial){
  if(pane.scrollTop>2)return;
  const top=(card.hidden?$('.result-summary'):card).getBoundingClientRect().top-pane.getBoundingClientRect().top;
  const toolsBottom=$('.result-tools').getBoundingClientRect().bottom-pane.getBoundingClientRect().top;
  if(toolsBottom+8<=pane.clientHeight)return;
  const progress=$('#tokyo-result-progress');
  const start=progress.hidden?top:progress.getBoundingClientRect().top-pane.getBoundingClientRect().top;
  const statsTop=$('.result-perfect').getBoundingClientRect().top-pane.getBoundingClientRect().top;
  const target=toolsBottom-statsTop+20<=pane.clientHeight?statsTop-8:
   Math.max(start-8,Math.min(top-14,toolsBottom+8-pane.clientHeight));
  const extra=Math.ceil(target+pane.clientHeight-pane.scrollHeight);
  if(extra>0)$('.result-secondary').style.paddingBottom=(extra+8)+'px';
  pane.scrollTo({top:target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  return;
 }
 const bottom=card.offsetTop+card.offsetHeight;const wanted=Math.max(0,bottom-pane.clientHeight+12);if(wanted>pane.scrollTop+2)pane.scrollTo({top:wanted,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
const finishingHome=document.createComment('desktop finishing position');$('.finishing-area').before(finishingHome);let mobileLayoutFrame=0;
function fitMobileWorkspace(){
 mobileLayoutFrame=0;const game=$('#game'),mobile=matchMedia('(max-width:760px)').matches,finishing=$('.finishing-area');
 if(!mobile){
  // Re-inserting the controls between pointerdown and pointerup cancels the click.
  if(finishingHome.nextSibling!==finishing)finishingHome.after(finishing);
  game.classList.remove('workspace-scroll');document.documentElement.style.removeProperty('--app-height');return;
 }
 const fixedShift=previewShelf==='fixed'&&!document.body.classList.contains('my-time');
 const finishingParent=fixedShift?$('.bowl-area'):game;
 if(finishing.parentElement!==finishingParent)finishingParent.append(finishing);
 const viewport=window.visualViewport;if(!viewport||viewport.scale===1)document.documentElement.style.setProperty('--app-height',Math.round(viewport?.height||innerHeight)+'px');
 game.classList.remove('workspace-scroll');if(game.hidden)return;const grid=$('.game-grid');if(grid.scrollHeight>grid.clientHeight+2)game.classList.add('workspace-scroll');
}
function scheduleMobileLayout(){if(!mobileLayoutFrame)mobileLayoutFrame=requestAnimationFrame(fitMobileWorkspace);}
window.addEventListener('resize',scheduleMobileLayout);window.visualViewport?.addEventListener('resize',scheduleMobileLayout);new MutationObserver(scheduleMobileLayout).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(scheduleMobileLayout).observe($('#guest-bubble'),{attributes:true,childList:true,subtree:true});new MutationObserver(scheduleMobileLayout).observe($('#order-items'),{childList:true,subtree:true});new MutationObserver(scheduleMobileLayout).observe($('#game'),{attributes:true,attributeFilter:['hidden']});if(window.ResizeObserver){const layoutObserver=new ResizeObserver(scheduleMobileLayout);layoutObserver.observe($('.customer-scene'));layoutObserver.observe($('.bowl-area'));}document.fonts.ready.then(scheduleMobileLayout);fitMobileWorkspace();

function reportPlay(eventName){
 try{ window.malaReport?.(eventName); }catch{}
}
