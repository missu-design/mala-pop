'use strict';
const ingredientFiles=['shrimp','noodles','wide','beefnoodle','ear','bok','bamboo','yuba','corn','cake','crab','lamb','beef','pork','sausage','egg','quail','cabbage','cilantro','jade','shiitake','enoki','tofu','flat','bunmoja','rice','greens','wonton','shumai','shrimpball','beefball','panda','tteok','fried','bao','futama','pigbao','octopus','motsu','udon','soboro','akashiyaki','nira','mochi_mentai_pouch','squid','uni_ball','hakata'];
// One delivery file contains one state only; neighboring sprite cells cannot leak.
const ingredientAssets=Object.fromEntries(ingredientFiles.map(id=>[id,{status:'production-candidate',frames:1,tray:{src:`assets/ingredients/tray/${id}.webp`,frame:0},cooked:{src:`assets/ingredients/cooked/${id}.webp`,frame:0}}]));
const customerIds=['lin','chen','mei','hao','rui','an','bo','osaka-aunt','osaka-young','osaka-fan','cap-woman','fresh-woman','natural-woman','student-woman','office-woman','business-man','fuku-young','fuku-adult','china-young'];
const customerExpressionAssets=Object.fromEntries(customerIds.map(id=>[id,[0,1,2].map(frame=>`assets/customers/${id}-${frame}.webp`)]));
const customerAssets=customerIds.map(id=>customerExpressionAssets[id][0]);

const customerCostumeAssets=Object.fromEntries(["cap-woman","fresh-woman","natural-woman","student-woman","hao","chen"].map(id=>[id,[customerExpressionAssets[id],[0,1,2].map(frame=>`assets/customers/${id}-alt-${frame}.webp`)]]));
