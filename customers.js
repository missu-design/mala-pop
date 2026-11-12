'use strict';
const customers=[
 {id:'lin',appetite:'普通',portionMin:5,portionMax:7,name:'リン',src:customerAssets[0]},
 {id:'chen',appetite:'しっかり',portionMin:5,portionMax:7,name:'チェン',src:customerAssets[1]},
 {id:'mei',appetite:'少食',portionMin:2,portionMax:4,name:'メイ',src:customerAssets[2]},
 {id:'hao',appetite:'腹ペコ',portionMin:8,portionMax:12,name:'ハオ',ageGroup:'10〜20代',src:customerAssets[3]},
 {id:'rui',appetite:'しっかり',portionMin:5,portionMax:7,name:'ルイ',ageGroup:'30〜40代',src:customerAssets[4]},
 {id:'an',appetite:'普通',portionMin:5,portionMax:7,name:'アン',ageGroup:'50代',src:customerAssets[5]},
 {id:'bo',appetite:'少食',portionMin:2,portionMax:4,name:'ボー',ageGroup:'60代',src:customerAssets[6]}
];
customers.forEach(c=>c.city='tokyo');
customers.push({id:'osaka-aunt',name:'ミチコ',city:'osaka',appetite:'しっかり',portionMin:5,portionMax:7},{id:'osaka-young',name:'ユイ',city:'osaka',appetite:'普通',portionMin:5,portionMax:7},{id:'osaka-fan',name:'ケンタ',city:'osaka',appetite:'腹ペコ',portionMin:8,portionMax:12});
const ages={lin:22,chen:24,mei:38,hao:19,rui:38,an:50,bo:60,'osaka-young':23,'osaka-aunt':48,'osaka-fan':45};
customers.forEach(c=>{c.age=ages[c.id];c.ageGroup=c.age<30?'10〜20代':'30代以上';});
customers.push(
 {id:'cap-woman',name:'ナツキ',city:'both',age:24,appetite:'普通',portionMin:5,portionMax:7},
 {id:'fresh-woman',name:'ヒナ',city:'both',age:19,appetite:'少食',portionMin:2,portionMax:4},
 {id:'natural-woman',name:'サキ',city:'both',age:22,appetite:'普通',portionMin:5,portionMax:7},
 {id:'student-woman',name:'アオイ',city:'both',age:20,appetite:'しっかり',portionMin:5,portionMax:7},
 {id:'office-woman',name:'マユ',city:'tokyo',age:49,appetite:'たっぷり',portionMin:8,portionMax:12,favorites:['greens','shrimp','shiitake','enoki','ear','bok']}
);
customers.forEach(c=>{c.ageGroup=c.age<30?'10〜20代':'30代以上';});
customers.push({id:'business-man',name:'タクミ',city:'both',age:38,ageGroup:'30代以上',appetite:'普通',portionMin:5,portionMax:7});
// Experience, enthusiasm, portion size and spice preference are independent.
const guestTraits={
 lin:['first','curious','mild','lively'],chen:['occasional','casual','balanced','calm'],mei:['regular','fan','mild','calm'],hao:['first','fan','hot','lively'],rui:['regular','fan','hot','calm'],an:['occasional','casual','mild','calm'],bo:['regular','casual','balanced','calm'],
 'osaka-aunt':['regular','fan','balanced','lively'],'osaka-young':['occasional','casual','hot','lively'],'osaka-fan':['regular','fan','mild','calm'],
 'cap-woman':['occasional','casual','mild','calm'],'fresh-woman':['first','curious','balanced','lively'],'natural-woman':['frequent','devoted','hot','lively'],'student-woman':['regular','fan','balanced','calm'],'office-woman':['frequent','devoted','balanced','calm'],'business-man':['occasional','fan','mild','calm']
};
customers.forEach(c=>{const [experience,enthusiasm,spicePreference,temperament]=guestTraits[c.id];Object.assign(c,{experience,enthusiasm,spicePreference,temperament});});
const usualMeals={mei:['noodles','shrimp','bok'],bo:['noodles','ear','quail'],rui:['wide','beef','bok','yuba','shiitake'],'student-woman':['noodles','shrimp','bok','ear','yuba'],'osaka-aunt':['wide','beef','bok','yuba','crab'],'osaka-fan':['beefnoodle','beef','quail','ear','crab']};
customers.forEach(c=>{if(usualMeals[c.id])c.signature=usualMeals[c.id];});
function guestSpice(guest,random=Math.random){
 const weights=guest.spicePreference==='mild'?[.8,.17,.03]:guest.spicePreference==='hot'?[.05,.2,.75]:[.25,.5,.25],r=random();return r<weights[0]?1:r<weights[0]+weights[1]?2:3;
}
const seenGuests=new Set();
const personalityText={ja:{first:'初めてだから楽しみ！',simple:'今日は少なめで！',plentyOrder:'今日は具だくさん！',usual:'今日もいつもの！',mild:'辛さ控えめで！',hot:'今日は激辛で！',frequent:'昨日も来たのに、また来ちゃった！',fan:'この一杯が楽しみ！',business:'仕事終わりの麻辣湯、最高！',quiet:'ほっとする味。',enthusiastic:'これこれ、最高！'},osaka:{first:'初めてやから楽しみ！',simple:'今日は少なめで！',plentyOrder:'今日は具だくさんや！',usual:'今日もいつもので！',mild:'辛さ控えめで頼むわ！',hot:'今日は激辛で！',frequent:'昨日も来たのに、また来たわ！',fan:'この一杯が楽しみや！',business:'仕事終わりの麻辣湯、最高や！',quiet:'ほっとする味やな。',enthusiastic:'これこれ、最高や！'}};
function personalityKeys(guest,arrival=false){
 const keys=[];if(arrival){
  if(guest.experience==='first'&&!seenGuests.has(guest.id))return ['first'];
  if(guest.experience==='frequent')keys.push('frequent');
  if(state.usualOrder)keys.push('usual');
  if(guest.portionMax<=4)keys.push('simple');if(new Set(state.order).size>=8)keys.push('plentyOrder');
  if(guest.spicePreference==='mild')keys.push('mild');if(guest.spicePreference==='hot')keys.push('hot');
 }else{if(guest.id==='business-man')keys.push('business');if(guest.experience==='frequent')keys.push('frequent');if(guest.enthusiasm==='fan')keys.push('fan');keys.push(guest.temperament==='calm'?'quiet':'enthusiastic');}
 return keys;
}
function showGuestLine(id){
 const bubble=document.querySelector('#guest-bubble');bubble.textContent=regionalLine(id);bubble.dataset.reaction=id;bubble.hidden=false;previousReaction=id;cancel(bubbleTask);bubbleTask=later(()=>bubble.hidden=true,1200);
}
function guestArrival(){const guest=customers[state.customerIndex],keys=personalityKeys(guest,true).filter(id=>id!==previousReaction);if(keys.length)showGuestLine(keys[Math.floor(Math.random()*keys.length)]);seenGuests.add(guest.id);}
// New frames can replace aliases without changing the game loop.
const customerFrames={normal:0,excited:0,eating:1,delicious:2,perfect:2,confused:0};
function character(index,expression='normal'){
 const c=customers[index%customers.length],frame=customerFrames[expression]??0;
 return `<span class="character-art ${expression}" data-character="${c.id}" data-expression="${expression}" ><img src="${(customerCostumeAssets[c.id]?.[saved.runs%2]||customerExpressionAssets[c.id])[frame]}" alt="${c.name}" draggable="false" decoding="async"></span>`;
}

// Discard the previous DOM/compositing layer; only the current expression survives.
function paintCustomer(index,expression,animation=''){
 const old=document.querySelector('#avatar'),next=old.cloneNode(false);
 old.getAnimations().forEach(a=>a.cancel());
 next.className=animation;next.removeAttribute('style');next.innerHTML=character(index,expression);
 old.replaceWith(next);
}

// Text IDs are separate from visuals so future locales can reuse the same logic.
const reactionText={ja:{delicious:'おいしい！',great:'最高！',wow:'やばっ！',amazing:'美味しすぎる！',plenty:'たっくさん！',again:'また来るね！',confused:'あれ、ちょっと違う？',next:'次はこの味で！'}};
const reactionPools={perfect:['delicious','great','wow','amazing','again'],big:['plenty','great','amazing','delicious'],miss:['confused','next']};
const osakaReaction={delicious:'めっちゃうまいやん！',great:'ええ感じやな！',wow:'うまっ！最高やん！',amazing:'ほんま美味しいわ！',plenty:'たっくさんやな！',again:'また来るで〜！',confused:'あれ、ちょい違うな？',next:'次はこの味で頼むで！'};
let previousReaction=null,bubbleTask;
function clearGuestBubble(){cancel(bubbleTask);const bubble=document.querySelector('#guest-bubble');bubble.hidden=true;bubble.classList.remove('specialty-reaction');}
function isRegionalSpecialty(city,ids){
 const has=id=>ids.includes(id);
 return city==='tokyo'?['udon','soboro','bok'].every(has):city==='osaka'?has('akashiyaki')&&(has('octopus')||has('squid')):city==='fukuoka'?has('motsu')&&has('nira'):false;
}
function guestReaction(correct){
 const bubble=document.querySelector('#guest-bubble'),specialty=correct&&isRegionalSpecialty(saved.city,state.selected);
 bubble.classList.toggle('specialty-reaction',specialty);
 if(correct&&(specialty||saved.city==='fukuoka')){
  const lines=[];if(specialty)lines.push('おっ！😳✨');if(saved.city==='fukuoka')lines.push('ばりうまか〜！！');
  bubble.textContent=lines.join('\n');bubble.dataset.reaction=specialty?'specialty':'fukuoka-perfect';bubble.hidden=false;previousReaction=bubble.dataset.reaction;
  if(specialty)document.querySelector('#avatar').classList.add('specialty-surprise');
  cancel(bubbleTask);bubbleTask=later(()=>bubble.hidden=true,1200);return;
 }
 const guest=customers[state.customerIndex];const extra=correct?personalityKeys(guest):[];const base=correct&&guest.temperament==='calm'?['delicious','again']:reactionPools[correct?(state.order.length>=7?'big':'perfect'):'miss'];const pool=[...base,...extra,...extra].filter(id=>id!==previousReaction);
 const id=pool[Math.floor(Math.random()*pool.length)];previousReaction=id;
 bubble.textContent=regionalLine(id);bubble.dataset.reaction=id;bubble.hidden=false;
 cancel(bubbleTask);bubbleTask=later(()=>bubble.hidden=true,1200);
}

customers.push({id:'fuku-young',name:'アカリ',city:'fukuoka',age:23,appetite:'普通',portionMin:5,portionMax:7,experience:'occasional',enthusiasm:'fan',spicePreference:'balanced',temperament:'lively'},{id:'fuku-adult',name:'タカシ',city:'fukuoka',age:42,appetite:'しっかり',portionMin:5,portionMax:7,experience:'regular',enthusiasm:'fan',spicePreference:'mild',temperament:'calm'},{id:'china-young',name:'リリ',city:'both',age:22,nationality:'cn',appetite:'普通',portionMin:5,portionMax:7,experience:'occasional',enthusiasm:'fan',spicePreference:'hot',temperament:'lively'});
function regionalLine(id){const guest=customers[state.customerIndex];if(guest.nationality==='cn'&&['delicious','great','wow','amazing','quiet','enthusiastic','fan'].includes(id))return id==='great'?'真好吃！':'好吃！（ハオチー！）';if(saved.city==='fukuoka'){const local={delicious:'おいしい！',great:'最高！',again:'また来るね！',quiet:'ほっとする味やね。',enthusiastic:'これ、おいしい！',fan:'この一杯が楽しみ！'};return local[id]||personalityText.ja[id]||reactionText.ja[id];}if(saved.city==='osaka'&&guest.age<30&&guest.city==='both')return personalityText.ja[id]||reactionText.ja[id];return (saved.city==='osaka'?osakaReaction:reactionText.ja)[id]||(saved.city==='osaka'?personalityText.osaka:personalityText.ja)[id];}
