
'use strict';
const TOKYO_CLEAR_TARGET=30,OSAKA_CLEAR_TARGET=30,FUKUOKA_CLEAR_TARGET=30;
const citySettings={tokyo:{name:'東京1号店',background:'assets/shop/night-market.webp'},osaka:{name:'大阪店',background:'assets/shop/osaka-night-market.webp'},fukuoka:{name:'福岡店',background:'assets/shop/fuku-bg.webp'}};
function cityAvailable(id){return id==='tokyo'||id==='osaka'&&saved.osakaUnlocked||id==='fukuoka'&&saved.fukuokaUnlocked;}
function updateCityProgress(){if(saved.cityTotals.tokyo>=30)saved.osakaUnlocked=true;if(saved.cityTotals.osaka>=30)saved.fukuokaUnlocked=true;if(saved.cityTotals.fukuoka>=30)saved.japanCleared=true;}
function cityPool(ids){return ids.filter(id=>{const x=items.find(x=>x.id===id);return x&&(!x.city||x.city===saved.city)});}
function cityProgressText(){const done=saved.city==='tokyo'?saved.osakaUnlocked:saved.city==='osaka'?saved.fukuokaUnlocked:saved.japanCleared;return `${citySettings[saved.city].name}：${done?'クリア済み':`クリアまであと${Math.max(0,30-(saved.cityTotals[saved.city]||0))}人！`}`;}
function shelfMinimum(){return Math.min(12,cityPool(saved.unlocked).length);}
function applyCity(){document.body.dataset.city=saved.city;document.querySelector('#city-name').textContent=citySettings[saved.city].name;document.querySelector('#city-progress').textContent=cityProgressText();}
function visitCity(id){if(!citySettings[id]||!cityAvailable(id)||state.phase!=='finished')return;saved.shelves[saved.city]=[...saved.shelf];saved.city=id;if(!saved.reachedCities.includes(id))saved.reachedCities.push(id);saved.shelf=cityPool(saved.shelves[id]||saved.shelf).filter(id=>saved.unlocked.includes(id));if(saved.shelf.length<shelfMinimum())saved.shelf=cityPool(saved.unlocked).slice(0,18);saved.shelves[id]=[...saved.shelf];persist();applyCity();start();}
