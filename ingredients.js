'use strict';
// id, name, category, texture, visual family, flavor tags, legacy art tier (STARTER_IDS controls initial availability).
const ingredientRows = [
 ['noodles','春雨','麺','つるつる・ぷるぷる','silky',['スープしみしみ'],0],
 ['wide','太もち春雨','麺','もちもち','wide',['スープしみしみ'],0],
 ['beefnoodle','牛すじ麺','麺','もちもち・つるつる','elastic',['コク'],0],
 ['shrimp','海老','海鮮','ぷりぷり','shrimp',['海鮮旨み'],0],
 ['lamb','ラム肉','肉','やわらか・ジューシー','lamb',['コク'],0],
 ['beef','牛肉','肉','とろっ・ジューシー','beef',['コク','旨み'],0],
 ['pork','豚肉','肉','やわらか','pork',['コク'],0],
 ['sausage','ソーセージ','肉','ぱりっ','sausage',['コク'],1],
 ['egg','ゆで卵','卵','ほくほく','egg',['まろやか'],1],
 ['quail','うずら卵','卵','ぷるん','quail',['まろやか'],0],
 ['ear','きくらげ','野菜','コリコリ','ear',['食感'],0],
 ['bok','青梗菜','野菜','シャキッ','bok',['甘み'],0],
 ['cilantro','パクチー','野菜','さわやか','herb',['香り'],1],
 ['corn','ヤングコーン','野菜','ぽりぽり','corn',['甘み'],0],
 ['yuba','湯葉（腐竹）','豆腐','じゅわっ','yuba',['スープしみしみ'],0],
 ['jade','翡翠餃子','点心','ぷるっ・もちっ','jade',['旨み'],1],
 ['crab','蟹団子','練り物','ふわっ・ぷりっ','crab',['海鮮旨み'],0],
 ['cake','虹巻き','練り物','ぷりぷり','cake',['海鮮旨み'],0],
 ['shiitake','しいたけ','きのこ','じゅわっ','shiitake',['旨み'],1],
 ['enoki','えのき','きのこ','しゃきしゃき','enoki',['旨み'],1],
 ['cabbage','白菜','野菜','とろっ・甘い','cabbage',['甘み'],1],
 ['tofu','魚豆腐','豆腐','ふわふわ','tofu',['海鮮旨み'],1],
 ['flat','板春雨','麺','つるん','flat',['スープしみしみ'],1],
 ['bunmoja','ブンモジャ','麺','むっちり','bunmoja',['食感'],1],
 ['rice','刀削麺','麺','もちっ・厚切り','rice',['スープしみしみ'],1],
 ['bamboo','姫筍','野菜','しゃくしゃく','bamboo',['甘み'],1],
 ['greens','空芯菜','野菜','シャキッ','greens',['香り'],1],
 ['futama','ふーたま','麩','じゅわっ','futama',['スープしみしみ'],1],
 ['wonton','ワンタン','点心','つるん','wonton',['旨み'],1],
 ['shumai','焼売','点心','ふわっ','shumai',['コク'],1],
 ['shrimpball','海老団子','練り物','ぷりぷり','shrimpball',['海鮮旨み'],1],
 ['beefball','牛肉団子','練り物','むちっ','beefball',['コク'],1],
 ['panda','パンダかまぼこ','練り物','ぷりっ','panda',['食感'],1],
 ['tteok','トッポギ','麺','もちもち','tteok',['食感'],1],
 ['fried','油揚げ','豆腐','しみしみ','fried',['スープしみしみ'],1],
 ['pigbao','豚さんまん','点心','ふかっ・もちっ','pigbao',['コク'],2],
 ['octopus','タコ','海鮮','ぷりっ・コリッ','octopus',['海鮮旨み'],2],
 ['motsu','牛もつ','肉','ぷりぷり・つやつや','motsu',['コク'],2],
 ['udon','うどん','麺','もちもち・つるつる','udon',['スープしみしみ'],2],
 ['soboro','肉そぼろ','肉','ほろほろ・ジューシー','soboro',['コク','旨み'],2],
 ['akashiyaki','明石焼き','点心','ふわふわ・とろっ','akashiyaki',['海鮮旨み'],2],
 ['nira','ニラ','野菜','シャキッ・香り豊か','nira',['香り'],2],
 ['mochi_mentai_pouch','もち明太巾着','豆腐','もちもち・じゅわっ','mochi_mentai_pouch',['海鮮旨み','スープしみしみ'],2],
 ['squid','イカ','海鮮','ぷりっ・やわらか','squid',['海鮮旨み'],1],
 ['uni_ball','うに団子','練り物','ぷりっ・まろやか','uni_ball',['海鮮旨み'],1],
 ['hakata','博多細麺','麺','極細・つるつる','hakata',['スープしみしみ'],2],
 ['bao','豚まん','点心','ふかふか','bao',['コク'],1]
];
// Game-balance portion weights, not measurements from a real restaurant.
// One selected unit contributes this many grams; service noodles are excluded.
const portionGrams={noodles:35,wide:40,beefnoodle:40,shrimp:30,lamb:50,beef:50,pork:45,sausage:30,egg:50,quail:20,ear:12,bok:25,cilantro:5,corn:20,yuba:20,jade:30,crab:30,cake:25,shiitake:20,enoki:20,cabbage:30,tofu:25,flat:35,bunmoja:40,rice:45,bamboo:20,greens:25,futama:10,wonton:25,shumai:30,shrimpball:25,beefball:30,panda:20,tteok:35,fried:15,pigbao:45,octopus:30,bao:50,motsu:40,hakata:40,udon:45,soboro:30,akashiyaki:30,nira:15,mochi_mentai_pouch:35,squid:30,uni_ball:30};
function ingredientWeight(ids){return ids.reduce((grams,id)=>grams+(portionGrams[id]||0),0);}
function foodCounts(ids){return ids.reduce((counts,id)=>{counts[id]=(counts[id]||0)+1;return counts;},{});}
function sameIngredients(a,b){const counts=foodCounts(a),other=foodCounts(b);return a.length===b.length&&Object.keys(counts).every(id=>counts[id]===other[id]);}
const STARTER_IDS=['noodles','shrimp','beef','bok','shiitake','enoki','cabbage','ear','quail','greens','bamboo','corn'];
const items=ingredientRows.map(([id,name,category,texture,family,flavorTags,rarity])=>({id,name,category,texture,rarity,flavorTags,unlocked:STARTER_IDS.includes(id),visual:{family}}));
const POST_JAPAN_IDS=['udon','soboro','akashiyaki','nira','mochi_mentai_pouch'];
items.forEach(x=>{if(['udon','soboro'].includes(x.id))x.city='tokyo';if(['pigbao','octopus','akashiyaki'].includes(x.id))x.city='osaka';if(['motsu','hakata','nira','mochi_mentai_pouch'].includes(x.id))x.city='fukuoka';x.requiresJapanClear=POST_JAPAN_IDS.includes(x.id);});
function ingredientObtainable(x){return Boolean(x)&&(!x.requiresJapanClear||Boolean(saved.japanCleared));}
// Separate files contain separately painted tray/cooked states, not scaled copies.
function art(id,state='tray',lazy=false){
 const x=items.find(x=>x.id===id);if(!x)return '';
 const entry=ingredientAssets[id];
 if(!entry)return '';
 const frame=state==='cooked'?entry.cooked:entry.tray;
 return `<span class="food-art food-sprite" data-status="production-candidate" data-state="${state}" style="--frame:${frame.frame};--frames:${entry.frames}"><img src="${frame.src}" alt="" draggable="false" decoding="async" loading="${lazy?'lazy':'eager'}"></span>`;
}
const bowlProfiles={
 udon:{kind:'noodle',width:61,height:65,depth:30,turn:8},
 soboro:{kind:'meat',width:35,height:45,depth:20,turn:16},
 akashiyaki:{kind:'ball',width:34,height:49,depth:18,turn:20},
 nira:{kind:'leaf',width:39,height:48,depth:26,turn:17},
 mochi_mentai_pouch:{kind:'solid',width:34,height:53,depth:20,turn:18},
 squid:{kind:'solid',width:36,height:51,depth:20,turn:20},
 uni_ball:{kind:'ball',width:30,height:43,depth:19,turn:24},
 noodles:{kind:'noodle',width:63,height:72,depth:36,turn:8},
 wide:{kind:'noodle',width:57,height:70,depth:27,turn:10},
 beefnoodle:{kind:'noodle',width:61,height:72,depth:32,turn:9},
 bok:{kind:'leaf',width:36,height:54,depth:29,turn:17},
 cilantro:{kind:'leaf',width:30,height:44,depth:16,turn:20},
 cabbage:{kind:'leaf',width:40,height:59,depth:25,turn:16},
 crab:{kind:'ball',width:30,height:43,depth:19,turn:24},
 cake:{kind:'roll',width:35,height:46,depth:17,turn:24},
 flat:{kind:'noodle',width:55,height:65,depth:29,turn:10},
 bunmoja:{kind:'noodle',width:43,height:55,depth:23,turn:14},
 rice:{kind:'noodle',width:56,height:64,depth:30,turn:10},
 enoki:{kind:'solid',width:39,height:56,depth:24,turn:17},
 greens:{kind:'leaf',width:36,height:53,depth:26,turn:19},
 shiitake:{kind:'solid',width:29,height:61,depth:19,turn:20},
 tofu:{kind:'solid',width:28,height:55,depth:18,turn:22},
 jade:{kind:'solid',width:33,height:60,depth:21,turn:19},
 wonton:{kind:'solid',width:33,height:57,depth:25,turn:18},
 futama:{kind:'solid',width:28,height:56,depth:25,turn:19}
};
items.forEach(x=>{const a=ingredientAssets[x.id];x.visual={...x.visual,status:a?'production-candidate':'placeholder',tray:a?.tray||null,selected:a?.tray||null,cooked:a?.cooked||null,bowl:bowlProfiles[x.id]||{kind:x.category==='肉'?'meat':'solid',width:34,height:66,depth:x.category==='肉'?24:14,turn:22}};});
