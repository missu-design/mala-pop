
'use strict';
let settingsOrigin='title',marketOrigin='title',buyId=null;
function openSettings(origin){if(!['outside','finished'].includes(state.phase))return;settingsOrigin=origin;if($('#results').open)$('#results').close();$('#settings-dialog').showModal();}
function restoreOrigin(origin){if(origin==='result'&&state.phase==='finished'&&!$('#results').open)$('#results').showModal();}
function closeSettings(){$('#settings-dialog').close();restoreOrigin(settingsOrigin);}
function beginReset(){if(!['outside','finished'].includes(state.phase))return;$('#settings-dialog').close();$('#reset-error').textContent='';$('#reset-dialog').showModal();$('#cancel-reset').focus();}
function cancelReset(){$('#reset-dialog').close();restoreOrigin(settingsOrigin);}
function priceFor(x){return x.city?180:150;}
function marketAllowed(x){return ingredientObtainable(x)&&(!x.city||saved.reachedCities.includes(x.city));}
function openMarket(origin){if(!['outside','finished'].includes(state.phase)||$('#news-dialog').open)return;marketOrigin=origin;if($('#results').open)$('#results').close();renderMarket();$('#market-dialog').showModal();}
function renderMarket(){
 $('#market-bank').textContent=`💰 ${saved.bank} COINS`;
 $('#market-grid').innerHTML=items.map(x=>{
  const owned=saved.unlocked.includes(x.id);
  if(!owned&&!marketAllowed(x))return `<button class="catalog-item locked" type="button" disabled aria-label="まだ購入できない食材">${art(x.id,'tray',true)}<b>???</b><small>未解放</small></button>`;
  return `<button class="catalog-item" data-buy="${x.id}" ${owned?'disabled':''}>${art(x.id,'tray',true)}<b>${x.name}</b><small>${owned?'GET済み':`${priceFor(x)} COINS`}</small></button>`;
 }).join('');
}
function requestBuy(id){const x=items.find(x=>x.id===id);if(!x||!marketAllowed(x)||saved.unlocked.includes(id))return;buyId=id;$('#buy-preview').innerHTML=art(id,'tray')+`<b>${x.name}</b>`;$('#buy-price').textContent=`${priceFor(x)} COINS · 残高 ${saved.bank}`;$('#buy-confirm').disabled=saved.bank<priceFor(x);if(saved.bank<priceFor(x))$('#buy-price').textContent+=' · コインが足りません';$('#buy-dialog').showModal();}
function confirmBuy(){
 if(!buyId||!$('#buy-dialog').open)return;const id=buyId,x=items.find(x=>x.id===id);buyId=null;
 if(!['outside','finished'].includes(state.phase)||!x||!marketAllowed(x)){return;}
 let current;try{current=JSON.parse(localStorage.getItem(previewProgressKey))||saved;}catch{current=saved;}
 const owned=[...new Set([...saved.unlocked,...migrateFoodIds(current.unlocked)])];
 if(owned.includes(id)){$('#buy-dialog').close();saved={...saved,unlocked:owned,bank:safeRecord(current.bank)};items.forEach(item=>item.unlocked=owned.includes(item.id));renderMarket();return;}
 const bank=safeRecord(current.bank);if(bank<priceFor(x)){$('#market-status').textContent='コインが足りません';$('#buy-dialog').close();return;}
 const draft={...saved,unlocked:[...owned,id],bank:bank-priceFor(x)};
 try{localStorage.setItem(previewProgressKey,JSON.stringify(draft));}catch{$('#market-status').textContent='保存できないため購入を中止しました。';$('#buy-dialog').close();return;}
 saved={...saved,...draft};items.forEach(item=>item.unlocked=saved.unlocked.includes(item.id));stockNewIngredients([x]);saved.shelves[saved.city]=[...saved.shelf];persist();$('#buy-dialog').close();$('#market-status').textContent=`${x.name} GET！`;tone('coin');renderMarket();
}
const nextCityButtons=['osaka','fukuoka'].map(city=>{
 const button=$('#visit-'+city),home=document.createComment('result city button');
 button.before(home);
 return {city,button,home};
});
function highlightNextCity(){
 const next={tokyo:'osaka',osaka:'fukuoka'}[saved.city];
 for(const {city,button,home} of nextCityButtons){
  const highlight=city===next&&!button.hidden&&!saved.reachedCities.includes(city);
  button.classList.toggle('next-stage-button',highlight);
  if(highlight){
   button.textContent=`次の舞台へ　${citySettings[city].name}を開店！ →`;
   $('#restart').before(button);
  }else{
   if(city==='fukuoka')button.textContent='福岡店へ行く！';
   home.after(button);
  }
 }
}
function updateJapanResult(){updateCityProgress();$('#visit-fukuoka').hidden=!saved.fukuokaUnlocked||saved.city==='fukuoka';$('#visit-osaka').hidden=!saved.osakaUnlocked||saved.city==='osaka';$('#visit-osaka').textContent=saved.city==='fukuoka'?'大阪店へ戻る':'🐙 大阪店へ行く！';$('#visit-tokyo').hidden=saved.city==='tokyo';if(finalTrial)highlightNextCity();if(saved.japanCleared&&!saved.worldPreviewSeen){later(()=>{const clear=$('#world-preview');if($('#results').open&&!clear.open&&!saved.worldPreviewSeen){clear.showModal();if(finalTrial)tone('fever');showJapanClearFestival();}},0);}}
function showJapanClearFestival(){
 if(!previewPolish||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=$('#world-preview .result-sprinkles');
 layer.replaceChildren();
 const count=finalTrial?100:72;
 for(let i=0;i<count;i++){
  const piece=document.createElement('i');
  piece.style.setProperty('--party-x',`${(i*37)%100}%`);
  piece.style.setProperty('--party-drift',`${(i%9-4)*22}px`);
  piece.style.setProperty('--party-spin',`${(i%7+2)*95}deg`);
  piece.style.setProperty('--party-delay',`${(i%18)*(finalTrial?.08:.10)}s`);
  piece.style.setProperty('--party-duration',`${1.8+(i%6)*.18}s`);
  if(i%5===0)piece.className='festival-star';
  layer.append(piece);
 }
}
$('#title-market').addEventListener('click',()=>openMarket('title'));$('#result-market').addEventListener('click',()=>openMarket('result'));$('#result-settings').addEventListener('click',()=>openSettings('result'));
$('#market-grid').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(b&&!b.disabled)requestBuy(b.dataset.buy)});
$('#buy-confirm').addEventListener('click',confirmBuy);$('#buy-cancel').addEventListener('click',()=>{$('#buy-dialog').close();buyId=null});$('#market-close').addEventListener('click',()=>{$('#market-dialog').close();restoreOrigin(marketOrigin)});
// Keep the legacy acknowledgement key so previously acknowledged saves stay acknowledged.
function closeJapanClear(){if(!$('#world-preview').open)return;saved.worldPreviewSeen=true;const stored=persist();$('#world-preview').close();if(!stored)$('#record').textContent+='（クリア演出の確認を保存できませんでした）';}
$('#visit-fukuoka').addEventListener('click',()=>visitCity('fukuoka'));$('#world-close').addEventListener('click',closeJapanClear);
$('#world-preview').addEventListener('cancel',e=>{e.preventDefault();closeJapanClear();});
$('#settings-dialog').addEventListener('cancel',e=>{e.preventDefault();closeSettings()});$('#reset-dialog').addEventListener('cancel',e=>{e.preventDefault();cancelReset()});$('#market-dialog').addEventListener('cancel',e=>{e.preventDefault();$('#market-dialog').close();restoreOrigin(marketOrigin)});

