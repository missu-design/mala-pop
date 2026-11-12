'use strict';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const foundation=['shrimp','noodles','wide','beefnoodle','ear','bok'];
const initial=[...STARTER_IDS];
function safeRecord(value){const n=Number(value);return Number.isFinite(n)&&n>=0?n:0;}
let saved={high:0,combo:0,bank:0,unlocked:[...initial],shelf:[...initial],visited:false,runs:0,helpSeen:false};
try{
 const old=JSON.parse(localStorage.getItem('mala-pop-records'))||{},v=JSON.parse(localStorage.getItem('mala-pop-v2'))||{};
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
if(migratedSave){try{localStorage.setItem('mala-pop-v2',JSON.stringify(saved));}catch{}}
saved.cityTotals={tokyo:0,osaka:0,fukuoka:0,...(saved.cityTotals&&typeof saved.cityTotals==='object'?saved.cityTotals:{})};for(const key of ['tokyo','osaka','fukuoka'])saved.cityTotals[key]=Math.floor(safeRecord(saved.cityTotals[key]));
saved.totalServed=Math.max(Math.floor(safeRecord(saved.totalServed)),saved.cityTotals.tokyo+saved.cityTotals.osaka+saved.cityTotals.fukuoka);saved.osakaUnlocked=Boolean(saved.osakaUnlocked)||saved.cityTotals.tokyo>=TOKYO_CLEAR_TARGET;saved.fukuokaUnlocked=Boolean(saved.fukuokaUnlocked)||saved.cityTotals.osaka>=30;saved.japanCleared=Boolean(saved.japanCleared)||saved.cityTotals.fukuoka>=30;saved.city=saved.city==='fukuoka'&&saved.fukuokaUnlocked?'fukuoka':saved.city==='osaka'&&saved.osakaUnlocked?'osaka':'tokyo';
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
 paintNews();$('#news-dialog').showModal();$('#news-next').focus();
}
function paintNews(){const n=newsQueue[0],lines={word:['📣 MALA NEWS！','人気急上昇！'],popular:['💰 売上アップ！','お店が大繁盛！'],queue:['🔥 東京で話題の','麻辣湯店に！'],'osaka-offer':[n.text,'東京店クリア！'],'fukuoka-offer':[n.text,'大阪店クリア！']};$('#news-title').replaceChildren(...(lines[n.id]||[n.text]).map(text=>{const line=document.createElement('span');line.textContent=text;line.style.display='block';return line;}));$('#news-step').textContent=`${saved.newsConfirmed.length+1} / ${saved.newsConfirmed.length+newsQueue.length}`;$('#news-body').textContent=n.body||'あなたのお店の成長を振り返ろう。';$('#news-dialog').classList.toggle('important-news',['osaka-offer','fukuoka-offer','japan-clear'].includes(n.id));$('#news-save-message').textContent='';}
function confirmNews(){
 if(!$('#news-dialog').open||!newsQueue.length)return;
 const n=newsQueue.shift();if(!saved.newsConfirmed.includes(n.id))saved.newsConfirmed.push(n.id);
 const ok=persist();if(!ok)newsSaveFailed=true;
 if(newsQueue.length){paintNews();if(!ok)$('#news-save-message').textContent='確認の保存ができませんでした。';return;}
 $('#news-dialog').close();const after=newsAfter;newsAfter=null;if(after)after();if(newsSaveFailed){const notice=$('#results').open?$('#record'):$('#feedback');notice.textContent+='（NEWSの確認を保存できませんでした）';}
}
const COMMON_UNLOCK_ORDER=['jade','rice','panda','bunmoja','shrimpball','shumai','wide','crab','yuba','bao','beefnoodle','cake','futama','wonton','flat','beefball','fried','tteok','lamb','tofu','pork','cilantro','sausage','egg'];
function rewardIngredient(){const regional={tokyo:['udon','soboro'],osaka:['akashiyaki','octopus'],fukuoka:['motsu','nira','mochi_mentai_pouch']};const existing=saved.city==='osaka'?['octopus','pigbao']:saved.city==='fukuoka'?['motsu','hakata']:[];const order=[...(saved.japanCleared?regional[saved.city]:[]),...existing,...COMMON_UNLOCK_ORDER,'squid','uni_ball'];return [...new Set(order)].map(id=>items.find(x=>x.id===id)).find(x=>ingredientObtainable(x)&&!saved.unlocked.includes(x.id)&&(!x.city||x.city===saved.city));}
let state={phase:'outside',score:0,coins:0,combo:0},tick,audio,sound=true,drag=null,pausedAt=null,shelfDraft=[...saved.shelf];
let autoCookTask,autoServeTask,cookTask,entranceTask,canSkipEntrance=false,timerSerial=0;
const recentGuests=[];
const BUSINESS_SECONDS=90;
const MY_MALA_LIMIT=10,FEVER_TRIGGER=4,FEVER_CUSTOMERS=2;
function feverActive(){return state.feverRemaining>0&&['select','cooking','ready','serving','eating','feedback'].includes(state.phase);}
function guestSequence(count,history=recentGuests){
 const sequence=[],recent=[...history];
 for(let i=0;i<count;i++){
  const residents=customers.map((c,index)=>({c,index})).filter(x=>x.c.city===saved.city||x.c.city==='both');
  const avoid=Math.min(3,residents.length-1),available=residents.filter(x=>!recent.slice(-avoid).includes(x.index));
  const young=available.filter(x=>x.c.age>=10&&x.c.age<30),adults=available.filter(x=>x.c.age>=30);
  const preferred=Math.random()<.75?young:adults,group=preferred.length?preferred:available;
  const index=group[Math.floor(Math.random()*group.length)].index;sequence.push(index);recent.push(index);
 }
 return sequence;
}
// The shift clock never interrupts the current guest or MY MALA.
function updateBusiness(){
 if(!state.businessDeadline||['outside','my','my-finale','finished'].includes(state.phase))return Boolean(state.closing);
 const remaining=Math.max(0,(state.businessDeadline-performance.now())/1000);
 if(remaining===0&&!state.closing){state.closing=true;$('#queue').innerHTML='';}
 const seconds=Math.ceil(remaining);$('#business-time').textContent=seconds+'s';$('#business-gauge').style.width=seconds/BUSINESS_SECONDS*100+'%';$('.stats').dataset.urgency=seconds<=10?'critical':seconds<=30?'warning':'normal';
 return state.closing;
}
// Logical handles stay stable when all animation/game timers pause and resume.
const timers=new Map();
function arm(task){task.due=performance.now()+task.remaining;task.native=setTimeout(()=>{if(pausedAt!==null)return;timers.delete(task.id);task.fn();},task.remaining);}
function later(fn,ms){const task={id:++timerSerial,fn,remaining:ms,due:performance.now()+ms,native:null};timers.set(task.id,task);if(pausedAt===null)arm(task);return task.id;}
function cancel(id){const task=timers.get(id);if(task){clearTimeout(task.native);timers.delete(id);}}
function clearTasks(){for(const task of timers.values())clearTimeout(task.native);timers.clear();}
function persist(){try{localStorage.setItem('mala-pop-v2',JSON.stringify(saved));localStorage.setItem('mala-pop-records',JSON.stringify({high:saved.high,combo:saved.combo}));return true;}catch{return false;}}
function tone(kind){if(!sound)return;try{
 audio||=new(window.AudioContext||window.webkitAudioContext)();audio.resume();
 const notes={pop:[510,780],splash:[180,260],cook:[100,145,112],perfect:[523,659,784,1047],fever:[523,659,784,1047,1319],coin:[1200,1600],miss:[330,294]}[kind]||[440];
 notes.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.06;o.type=kind==='cook'||kind==='splash'?'triangle':'sine';o.frequency.setValueAtTime(f,t);if(kind==='pop')o.frequency.exponentialRampToValueAtTime(f*.65,t+.12);o.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.start(t);o.stop(t+.15);});
 }catch{}
}
function stats(){
 $('#score').textContent=state.score.toLocaleString();$('#coins').textContent=state.coins;$('#best').textContent=saved.high.toLocaleString();$('#combo').textContent=state.combo>1?`${state.combo} COMBO`:'—';
 document.body.classList.toggle('fever',feverActive());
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
 });
 for(const [key,e]of existing)if(!keep.has(key))e.remove();
 all('.ingredient').forEach(b=>{const count=state.selected.filter(id=>id===b.dataset.id).length,yes=count>0;b.classList.toggle('chosen',yes);b.setAttribute('aria-pressed',String(yes));b.dataset.count=yes?'×'+count:'';b.disabled=!['select','my'].includes(state.phase)||(state.phase==='my'&&state.selected.length>=MY_MALA_LIMIT);});
 all('.order-chip[data-order]').forEach(e=>{const count=foodCounts(state.selected)[e.dataset.order]||0,n=Number(e.dataset.quantity||1);e.classList.toggle('matched',count>=n);const label=e.querySelector('.quantity-progress');if(label)label.textContent=`${count}/${n}個`;});
 const serviceChip=$('[data-order-service]');if(serviceChip)serviceChip.classList.toggle('matched',state.serviceAdded);
 if(state.phase==='select')updateService();
 flavor();
}
function effect(cls,content,x,y,duration=650){const e=document.createElement('div');e.className=cls;e.innerHTML=content;e.style.left=x+'px';e.style.top=y+'px';$('#effects').append(e);later(()=>e.remove(),duration);return e;}
function ripple(){const e=document.createElement('i');e.className='soup-ripple';$('#ripples').append(e);later(()=>e.remove(),400);$('#bowl').classList.remove('landing');void $('#bowl').offsetWidth;$('#bowl').classList.add('landing');later(()=>$('#bowl').classList.remove('landing'),280);tone('splash');}
function fly(id,el){
 if(!el)return;const from=el.getBoundingClientRect(),to=$('.soup-surface').getBoundingClientRect();
 const f=effect('flying',art(id,'tray'),from.left+from.width/2-40,from.top-5,380);
 f.style.setProperty('--dx',`${to.left+to.width/2-from.left-from.width/2}px`);f.style.setProperty('--dy',`${to.top+to.height/2-from.top-40}px`);
 el.classList.remove('tap-pop');void el.offsetWidth;el.classList.add('tap-pop');later(()=>el.classList.remove('tap-pop'),270);
 effect('pop-label',state.tapCombo>1?`POP! ×${state.tapCombo}`:'POP!',from.left+4,from.top,550);later(ripple,300);
}
function select(id,el){
 if(!['select','my'].includes(state.phase)||!(state.phase==='my'?saved.unlocked:cityPool(saved.shelf)).includes(id))return;
 if(state.phase==='my'&&state.selected.length>=MY_MALA_LIMIT)return;actionResumed();
 if(state.phase==='select'&&(foodCounts(state.selected)[id]||0)>=Math.max(1,foodCounts(state.order)[id]||0)){state.selected.splice(state.selected.lastIndexOf(id),1);renderBowl();scheduleAutoCook();return;}
 const now=performance.now();state.tapCombo=now-state.lastTap<700?state.tapCombo+1:1;state.lastTap=now;state.selected.push(id);if(state.selected.length>36)state.selected.shift();
 if(state.phase==='my'){state.variety.add(id);state.coins++;stats();const message=`あと${MY_MALA_LIMIT-state.selected.length}個！ 同じ具材もOK`;$('#feedback').textContent=message;$('#order-spice').textContent=message;$('#time').textContent=`${state.selected.length} / ${MY_MALA_LIMIT}`;$('#timer').style.width=state.selected.length/MY_MALA_LIMIT*100+'%';}
 tone('pop');renderBowl();fly(id,el);if(state.phase==='select')scheduleAutoCook();
 else if(state.phase==='my'&&state.selected.length===MY_MALA_LIMIT)myFinish();
}
function updateService(){
 const grams=ingredientWeight(state.selected),eligible=grams>=100;
 if(!eligible){state.serviceAdded=false;state.serviceUsed=false;}
 $('#service').hidden=!state.serviceWanted&&!eligible;
 $('#service').disabled=!eligible||state.serviceAdded;
 $('#service').classList.toggle('selected',state.serviceAdded);
 $('#service').innerHTML=art('beefnoodle','tray')+'<span>'+(state.serviceAdded?'サービス麺、入りました！':eligible?'＋サービス麺':'＋サービス麺 · 100g')+'</span>';
}
function scheduleAutoCook(){
 cancel(autoCookTask);if(state.phase!=='select')return;
 const ready=Object.entries(foodCounts(state.order)).every(([id,n])=>(foodCounts(state.selected)[id]||0)>=n)&&(!state.serviceWanted||state.serviceAdded);
 if(ready){$('#feedback').textContent='そろった！ そのままグツグツ…';autoCookTask=later(()=>{if(state.phase==='select')cook();},520);}
 else $('#feedback').textContent=state.round===1&&!saved.helpSeen?'注文の具材をタップ → 自動で調理':'注文の具材を、ポン！';
}
function orderView(){
 const groups=foodCounts(state.order),typeCount=Object.keys(groups).length;const size=typeCount+(state.serviceWanted?1:0);document.body.classList.toggle('huge-order',typeCount>8);document.body.classList.toggle('many-order',size>4);document.body.classList.toggle('many-service-order',size>4&&state.serviceWanted);document.body.classList.toggle('big-order',state.order.length>=7);
 $('#request').textContent=state.order.length>=7?'BIG ORDER!':`${typeCount}品、お願いします！`;
 $('#order-items').innerHTML=Object.keys(groups).map(id=>`<span class="order-chip" data-order="${id}" data-quantity="${groups[id]}" title="${items.find(x=>x.id===id).name}">${art(id,'tray')}<b>${items.find(x=>x.id===id).name}${groups[id]>1?' ×'+groups[id]:''}</b>${groups[id]>1?`<small class="quantity-progress">${foodCounts(state.selected)[id]||0}/${groups[id]}個</small>`:''}</span>`).join('')+(state.serviceWanted?`<span class="order-chip service-order" data-order-service title="サービス麺">${art('beefnoodle','tray')}<b>＋サービス麺</b></span>`:'');
 $('#order-spice').textContent='辛さ '+['','1 普通','2 中辛','3 激辛'][state.wantedSpice];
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
  if(saved.shelf.length>=18){const index=saved.shelf.findIndex(id=>!foundation.includes(id)&&!unlocked.some(x=>x.id===id));if(index<0)continue;saved.shelf.splice(index,1);}
  saved.shelf.push(x.id);
 }
}
function customer(){
 clearGuestBubble();
 if(updateBusiness()){myTime();return;}
 while(state.guests.length<state.round+4)state.guests.push(...guestSequence(4,state.guests.slice(-3)));
 cancel(autoCookTask);cancel(autoServeTask);drag=null;
 state.phase='select';state.selected=[];state.serviceAdded=false;state.serviceWanted=false;state.serviceUsed=false;state.deadline=null;state.tapCombo=0;state.lastTap=-1000;
 state.customerIndex=state.guests[state.round-1];
 const pool=[...saved.shelf];
 state.order=mealOrder(customers[state.customerIndex],state.round,pool);state.serviceWanted=ingredientWeight(state.order)>=100&&Math.random()<.35;state.orderSeconds=45+Math.max(0,state.order.length-4)*2;state.deadline=performance.now()+state.orderSeconds*1000;
 const guest=customers[state.customerIndex];state.usualOrder=Boolean(guest.signature&&guest.signature.every(id=>state.order.includes(id)));state.wantedSpice=guestSpice(guest);state.spice=state.wantedSpice;
 recentGuests.push(state.customerIndex);if(recentGuests.length>3)recentGuests.shift();
 $('#customer').textContent=`${state.round}人目`;$('#request').textContent='この具材、お願いします！';$('#order-caption').textContent='この具材、お願いします！';paintCustomer(state.customerIndex,'normal','customer-arrives');
 $('#queue').innerHTML=state.guests.slice(state.round,state.round+4).map((index,i)=>`<div class="waiting" style="--delay:${i*.32}s">${character(index,'normal')}</div>`).join('');
 orderView();$('#service').hidden=!state.serviceWanted;$('#service').disabled=false;$('#service').classList.remove('selected');$('#service').innerHTML=art('beefnoodle','tray')+'<span>＋サービス麺</span>';
 $('#hint').textContent='そろったら自動調理。器の具材で取り消し。';
 all('[data-spice]').forEach(b=>{const yes=Number(b.dataset.spice)===state.spice;b.disabled=false;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));});
 document.body.classList.remove('cooking','ready','my-time','my-finale','serving','eating');$('#bowl').style.transform='';$('#celebration').innerHTML='';$('#bowl-items').innerHTML='';$('#ripples').innerHTML='';
 renderBowl();scheduleAutoCook();stats();updateTime();guestArrival();
}
function chooseSpice(n){
 if(state.phase!=='select')return;actionResumed();state.spice=n;
 all('[data-spice]').forEach(b=>{const yes=Number(b.dataset.spice)===n;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));});
 if(!state.selected.length){$('#feedback').textContent='辛さOK！ 食材をポン！';return;}cook();
}
// Visual-only stages share the existing pausable cook duration.
function dishReveal(){
 const bowl=$('#bowl');bowl.classList.remove('dish-reveal');void bowl.offsetWidth;bowl.classList.add('dish-reveal');
 later(()=>bowl.classList.remove('dish-reveal'),420);
}
function kitchenSequence(duration){
 const phase=state.phase;state.kitchenStage='transfer';$('#bowl').dataset.cookStage='transfer';
 const stage=(name,text)=>{if(state.phase!==phase||!(state.phase==='cooking'||state.myCooking))return;state.kitchenStage=name;$('#bowl').dataset.cookStage=name;renderBowl();$('#feedback').textContent=text;if(name==='dip')tone('splash');};
 $('#feedback').textContent='ザッ！ 金網へ';
 later(()=>stage('dip','チャポン！'),duration*.18);
 later(()=>stage('boil','ボコボコ… 熱々！'),duration*.36);
 later(()=>stage('drain','ザッ！ 茹で上がった！'),duration*.8);
}
function cook(){
 if(state.phase!=='select')return;cancel(autoCookTask);state.phase='cooking';document.body.classList.add('cooking');all('[data-spice]').forEach(b=>b.disabled=true);$('#service').disabled=true;
 $('#feedback').textContent='ザッ！ 金網へ';$('#hint').textContent='できたら、熱々のままお客さんへ。';tone('cook');renderBowl();kitchenSequence(feverActive()?650:950);
 cookTask=later(()=>{
  if(state.phase!=='cooking')return;state.phase='ready';renderBowl();document.body.classList.remove('cooking');document.body.classList.add('ready');dishReveal();$('#feedback').textContent='🌶️ 熱々の麻辣湯、完成！';$('#hint').textContent='このまま自動でお届け。スワイプでもOK。';$('#time').textContent='できた！';$('#timer').style.width='100%';
  autoServeTask=later(serve,850);
 },feverActive()?650:950);
}
function serve(){
 if(state.phase!=='ready')return;cancel(autoServeTask);drag=null;state.phase='serving';document.body.classList.remove('ready');document.body.classList.add('serving');$('#bowl').style.transform='translateY(-75px) scale(.68)';$('#feedback').textContent='熱々、どうぞ！';
 later(()=>{if(state.phase!=='serving')return;state.phase='eating';document.body.classList.add('eating');paintCustomer(state.customerIndex,'eating');$('#feedback').textContent='ひとくち…';later(()=>{if(state.phase!=='eating')return;const correct=state.spice===state.wantedSpice&&sameIngredients(state.selected,state.order)&&state.serviceWanted===state.serviceAdded;settle(correct);},380);},240);
}
function celebrate(service){
 $('#celebration').innerHTML=`<div class="perfect-title">${service?'SERVICE<br>PERFECT!':'PERFECT!'}<small>${state.combo>1?state.combo+' COMBO!':'おいしい！'} · +${state.lastCoins} COINS</small></div>`;
 for(let i=0;i<26;i++){const isCoin=i%4===0,e=effect(isCoin?'coin-particle':'confetti',isCoin?'●':i%3===0?'✦':'',window.innerWidth/2,window.innerHeight*.36,1000);e.style.setProperty('--dx',(Math.random()-.5)*window.innerWidth*.8+'px');e.style.setProperty('--dy',(Math.random()-.5)*window.innerHeight*.55+'px');e.style.setProperty('--spin',Math.random()*720+'deg');e.style.backgroundColor=['#ff8a67','#ffe694','#ffd5de','#9ada9e'][i%4];}
 paintCustomer(state.customerIndex,'perfect','happy');tone(state.feverJustStarted?'fever':'perfect');later(()=>tone('coin'),200);
 if(state.feverJustStarted){const title=$('.perfect-title');title.innerHTML=`<span class="fever-arrival">MALA FEVER!</span><small>次の2人、SCORE & COINS ×2!</small>`;document.body.classList.add('fever-burst');later(()=>document.body.classList.remove('fever-burst'),950);}
}
function settle(correct){
 if(state.phase!=='eating')return;state.phase='feedback';state.servedCount++;saved.helpSeen=true;saved.totalServed++;saved.cityTotals[saved.city]++;updateCityProgress();persist();applyCity();updateBusiness();
 const boosted=feverActive();state.feverJustStarted=false;
 if(correct){state.perfect++;state.combo++;state.maxCombo=Math.max(state.maxCombo,state.combo);const service=state.serviceWanted&&state.serviceAdded,multiplier=boosted?2:1;state.lastCoins=(10+state.combo*2+(service?15:0))*multiplier;state.coins+=state.lastCoins;state.score+=(100+25*(state.combo-1)+(service?100:0))*multiplier;
  if(boosted)state.feverRemaining--;
  if(!state.feverUsed&&state.combo>=FEVER_TRIGGER&&!state.closing){state.feverUsed=true;state.feverRemaining=FEVER_CUSTOMERS;state.feverJustStarted=true;}
  $('#feedback').textContent=state.feverJustStarted?'MALA FEVER! 次の2人は ×2！':boosted&&state.feverRemaining===0?'FEVER終了！ おいしい夜は続く。':'おいしい！';celebrate(service);}
 else{state.combo=0;state.feverRemaining=0;state.coins+=3;paintCustomer(state.customerIndex,'confused','confused');$('#feedback').textContent='ん？ ちょっと違う…！ でもありがとう。';$('#order-caption').textContent='次はこの味でお願いね！';tone('miss');}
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
 document.body.classList.remove('ready','serving','eating','many-order','big-order','many-service-order','huge-order');document.body.classList.add('my-time');$('#bowl').style.transform='';$('#celebration').innerHTML='';$('#customer').textContent='MY MALA';$('#order-caption').textContent='好きな具材を合計10個！';$('#request').textContent='MY MALA TIME';$('#order-items').innerHTML='<span class="my-title">MY MALA<br><em>TIME!</em></span>';$('#order-spice').textContent='好きな具材を合計10個！';$('#avatar').innerHTML='';$('#queue').innerHTML='';$('#service').hidden=true;all('[data-spice]').forEach(b=>b.disabled=true);$('#feedback').textContent='好きな具材を合計10個！';$('#hint').textContent='解放した珍しい具材もどうぞ。1つ +1 COIN';$('#pantry-title').textContent='好きな具材を、合計10個！';$('#time').textContent='0 / 10';$('#timer').style.width='0%';pantry(saved.unlocked,true);$('#bowl-items').innerHTML='';renderBowl();stats();
}
function myFinish(){
 if(state.phase!=='my'||state.selected.length!==MY_MALA_LIMIT)return;state.phase='my-finale';state.myCooking=true;later(()=>{if(state.phase!=='my-finale')return;state.myCooking=false;renderBowl();document.body.classList.remove('cooking');dishReveal();$('#feedback').textContent=`あなたの一杯、できあがり！ +${state.varietyBonus} COINS`;},950);document.body.classList.add('cooking');state.varietyBonus=6;state.coins+=state.varietyBonus;$('#time').textContent='10 / 10';$('#timer').style.width='100%';$('#order-spice').textContent='MY MALA TIME終了';$('#feedback').textContent=`あなたの一杯、できあがり！ +${state.varietyBonus} COINS`;document.body.classList.add('my-finale');renderBowl();kitchenSequence(950);$('#flavor').textContent='10個の具材で、あなただけの一杯';stats();tone('perfect');later(finish,2400);
}
function finish(){
 if(state.phase==='finished')return;state.phase='finished';clearInterval(tick);const record=state.score>saved.high;saved.high=Math.max(saved.high,state.score);saved.combo=Math.max(saved.combo,state.maxCombo);saved.bank+=state.coins;
 saved.runs++;state.shiftSuccess=Boolean(state.closing)&&state.perfect>=1;if(state.shiftSuccess)saved.successfulRuns++;const reward=state.shiftSuccess?rewardIngredient():null;const locked=reward?[reward]:[];locked.forEach(x=>{x.unlocked=true;saved.unlocked.push(x.id);});stockNewIngredients(locked);const firstClear=saved.osakaUnlocked&&!saved.tokyoClearCelebrated;if(firstClear)saved.tokyoClearCelebrated=true;saved.shelves[saved.city]=[...saved.shelf];const news=collectNews();const persisted=persist();stats();applyCity();
 $('#shift-status').textContent=state.shiftSuccess?(locked.length?'🌟 営業成功！':rewardIngredient()?'🌟 営業成功！':'🌟 営業成功！ この街の食材コンプリート！'):'次はPERFECTを1人以上！';$('#result-progress').textContent=cityProgressText();$('#mala-news').hidden=true;$('#news-lines').innerHTML='';
 $('#result-stats').innerHTML=[['提供人数',state.servedCount],['スコア',state.score],['PERFECT',state.perfect+' / '+state.servedCount],['最大コンボ',state.maxCombo],['獲得コイン',state.coins]].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('');
 $('#record').textContent=`${record?'NEW HIGH SCORE! · ':''}累計 ${saved.bank} COINS${persisted?'':'（このブラウザでは保存できません）'}`;
 $('#new-ingredient').innerHTML=locked.length?`<strong>🎉 NEW INGREDIENT!</strong><p>営業クリア報酬！</p><div>${locked.map(x=>`<span>${art(x.id,'tray',true)}<b>${x.id==='octopus'?'🐙 ':x.id==='pigbao'?'🐷 ':x.id==='panda'?'🐼 ':''}${x.name} GET！</b><small>${x.texture}</small></span>`).join('')}</div><p>次の営業から使えるよ！</p>`:'';$('#city-clear').hidden=!firstClear||saved.city!=='tokyo';$('#new-ingredient').hidden=!locked.length;$('#score-note').textContent=state.score===0&&state.coins>0?'スコアはPERFECTで加点。コインは接客とMY MALAでも獲得。':'';showPendingNews(()=>{updateJapanResult();$('#results').showModal();$('#results').classList.remove('result-pop');void $('#results').offsetWidth;$('#results').classList.add('result-pop');});
}
function start(){
 actionResumed();applyCity();clearGuestBubble();
 clearInterval(tick);clearTasks();pausedAt=null;drag=null;$('#effects').innerHTML='';for(const s of ['#results','#shelf-dialog','#catalog'])if($(s).open)$(s).close();
 state={businessDeadline:performance.now()+BUSINESS_SECONDS*1000,closing:false,servedCount:0,round:1,score:0,coins:0,perfect:0,combo:0,maxCombo:0,feverRemaining:0,feverUsed:false,feverJustStarted:false,serviceUsed:false,myVisits:0,guests:guestSequence(10)};$('#game').hidden=false;$('#opening').hidden=true;document.body.classList.remove('outside','fever-burst','paused');$('#pantry-title').textContent='好きな具材を、ポン！';pantry();customer();tick=setInterval(updateTime,100);
}
function finishEntrance(){cancel(entranceTask);document.body.classList.remove('entering');$('#opening').hidden=true;$('#skip-entrance').hidden=true;$('#entrance-steam').classList.remove('sweep');}
function enterShop(){
 if(state.phase!=='outside')return;const revisit=saved.visited;canSkipEntrance=revisit;saved.visited=true;persist();start();
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishEntrance();return;}
 document.body.classList.add('entering');$('#opening').hidden=false;$('#skip-entrance').hidden=!revisit;$('#entrance-steam').classList.add('sweep');entranceTask=later(finishEntrance,1250);
}
function shelf(){if($('#results').open)$('#results').close();shelfDraft=[...saved.shelf];$('#shelf-grid').innerHTML=items.filter(x=>x.unlocked&&(!x.city||x.city===saved.city)).map(x=>`<button data-shelf="${x.id}" class="catalog-item">${art(x.id,'tray',true)}<b>${x.name}</b><small>${x.texture}</small></button>`).join('');shelfStatus();$('#shelf-dialog').showModal();}
function shelfStatus(){all('[data-shelf]').forEach(b=>{const yes=shelfDraft.includes(b.dataset.shelf);b.classList.toggle('chosen',yes);b.setAttribute('aria-pressed',String(yes));});$('#shelf-status').textContent=`${shelfDraft.length} / 18 種類 · ${shelfDraft.length<shelfMinimum()?'あと'+(shelfMinimum()-shelfDraft.length)+'種類':'準備OK！'}`;$('#open-shop').disabled=shelfDraft.length<shelfMinimum()||shelfDraft.length>18;}
function pause(){if(pausedAt!==null||['outside','finished'].includes(state.phase))return;pausedAt=performance.now();for(const task of timers.values()){clearTimeout(task.native);task.remaining=Math.max(0,task.due-pausedAt);}document.body.classList.add('paused');}
function resume(){if(pausedAt===null)return;const duration=performance.now()-pausedAt;lastActionAt=Math.min(performance.now(),lastActionAt+duration);if(state.deadline)state.deadline+=duration;if(state.businessDeadline&&!state.closing)state.businessDeadline+=duration;pausedAt=null;for(const task of timers.values())arm(task);document.body.classList.remove('paused');}
document.addEventListener('pointerdown',actionResumed,{capture:true});document.addEventListener('keydown',actionResumed,{capture:true});
$('#enter-shop').addEventListener('click',()=>{if(state.phase==='outside')showPendingNews(enterShop);});$('#skip-entrance').addEventListener('click',finishEntrance);
$('#game').addEventListener('pointerdown',()=>{if(canSkipEntrance&&document.body.classList.contains('entering'))finishEntrance();},{capture:true});
document.addEventListener('keydown',e=>{if(document.body.classList.contains('entering')&&['Escape','Enter'].includes(e.key))finishEntrance();});
$('#ingredients').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)select(b.dataset.id,b);});
$('#bowl-items').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b&&state.phase==='select'){state.selected.splice(Number(b.dataset.remove),1);renderBowl();scheduleAutoCook();}});
all('[data-spice]').forEach(b=>b.addEventListener('click',()=>chooseSpice(Number(b.dataset.spice))));
$('#service').addEventListener('click',()=>{if(state.phase!=='select'||ingredientWeight(state.selected)<100||state.serviceAdded)return;state.serviceAdded=true;state.serviceUsed=true;$('#service').disabled=true;$('#service').classList.add('selected');$('#service').innerHTML=art('beefnoodle','tray')+'<span>サービス麺、入りました！</span>';tone('pop');renderBowl();fly('beefnoodle',$('#service'));scheduleAutoCook();});
$('#bowl').addEventListener('pointerdown',e=>{if(state.phase!=='ready')return;cancel(autoServeTask);drag={x:e.clientX,y:e.clientY};$('#bowl').setPointerCapture(e.pointerId);});
$('#bowl').addEventListener('pointermove',e=>{if(drag)$('#bowl').style.transform=`translate(${(e.clientX-drag.x)*.4}px,${Math.min(30,e.clientY-drag.y)}px) rotate(${(e.clientX-drag.x)*.025}deg)`;});
function releaseDrag(e){if(!drag)return;const delta=e.type==='pointercancel'?0:drag.y-e.clientY;drag=null;if(delta>35)serve();else{$('#bowl').style.transform='';autoServeTask=later(serve,600);}}
$('#bowl').addEventListener('pointerup',releaseDrag);$('#bowl').addEventListener('pointercancel',releaseDrag);
$('#bowl').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();serve();}});
$('#restart').addEventListener('click',start);$('#edit-shelf').addEventListener('click',shelf);$('#cancel-shelf').addEventListener('click',start);
$('#shelf-grid').addEventListener('click',e=>{const b=e.target.closest('[data-shelf]');if(!b)return;const id=b.dataset.shelf;if(shelfDraft.includes(id))shelfDraft=shelfDraft.filter(x=>x!==id);else if(shelfDraft.length<18)shelfDraft.push(id);else{$('#shelf-status').textContent='ひとつ外して入れ替えよう！';return;}shelfStatus();});
$('#open-shop').addEventListener('click',()=>{if(shelfDraft.length<shelfMinimum()||shelfDraft.length>18)return;saved.shelf=[...shelfDraft];persist();start();});
$('#sound').addEventListener('click',()=>{sound=!sound;$('#sound').textContent=sound?'♪ ON':'♪ OFF';$('#sound').setAttribute('aria-pressed',String(sound));if(sound)tone('pop');});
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
 const keys=['mala-pop-v2','mala-pop-records'],before=[];
 try{for(const key of keys)before.push([key,localStorage.getItem(key)]);for(const key of keys)localStorage.removeItem(key);}
 catch{for(const [key,value]of before){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch{}}$('#reset-error').textContent='リセットできませんでした。ブラウザの保存設定を確認してください。';return;}
 clearInterval(tick);clearTasks();location.reload();
});
$('#news-next').addEventListener('click',confirmNews);
$('#news-dialog').addEventListener('cancel',e=>e.preventDefault());
