export const CROPS = {
 carrot:{name:'Carrot',cost:3,days:3,water:1,value:9,color:'#e9a055'},
 tomato:{name:'Tomato',cost:5,days:4,water:2,value:16,color:'#d96b52'},
 pumpkin:{name:'Pumpkin',cost:9,days:6,water:2,value:32,color:'#dda346'},
 sunflower:{name:'Sunflower',cost:6,days:5,water:1,value:21,color:'#e6c257'}
};
export const WEATHER=['Sunny','Cloudy','Rain','Sunny','Cloudy','Sunny','Rain'];
export function newSeason(){return {day:1,coins:36,value:0,tool:'plant',seed:'carrot',weather:'Cloudy',seeds:{carrot:5,tomato:4,pumpkin:3,sunflower:3},totals:{carrot:0,tomato:0,pumpkin:0,sunflower:0},plots:Array.from({length:16},(_,i)=>({crop:null,age:0,moisture:2,ripeDays:0,problem:null,locked:i>=12})),wide:false,fertilizer:false,expanded:false,finished:false,random:8431,combo:0,bestCombo:0};}
function random(s){s.random=(s.random*1664525+1013904223)>>>0;return s.random/4294967296;}
export function status(p){if(!p.crop)return 'empty';return p.age>=CROPS[p.crop].days?(p.ripeDays>=2?'wilted':'ripe'):'growing';}
export function useTool(s,index){
 const p=s.plots[index]; if(s.finished)return 'The season is complete.';if(p.locked)return 'Buy extra beds at the potting bench to unlock this row.';
 if(s.tool==='water') {const x=index%4,y=Math.floor(index/4);s.plots.forEach((q,i)=>{if(!q.locked&&(!s.wide?i===index:Math.abs(i%4-x)<=1&&Math.abs(Math.floor(i/4)-y)<=1))q.moisture=4;});return s.wide?'A refreshing shower for the neighboring beds.':'Watered! Moisture carries into tomorrow.';}
 if(s.tool==='clear'){if(p.problem){p.problem=null;return 'All clear. Your plant can grow again.';}if(status(p)==='wilted'){Object.assign(p,{crop:null,age:0,ripeDays:0});return 'Old crop composted. A fresh start.';}return 'This bed is tidy already.';}
 if(s.tool==='plant'){if(p.crop)return 'There is already a crop here. Try water, harvest or clear.';if(!s.seeds[s.seed])return 'No seeds left. Buy a packet at the potting bench.';s.seeds[s.seed]--;Object.assign(p,{crop:s.seed,age:0,ripeDays:0,problem:null});return `${CROPS[s.seed].name} planted. Keep the soil damp and watch it grow!`;}
 if(!p.crop)return 'An empty bed is a possibility. Plant something!';const st=status(p);if(st==='growing')return 'Not ready yet. Look for the golden frame before harvesting.';
 const c=CROPS[p.crop],fresh=st==='ripe',market=marketCrop(s.day)===p.crop;let earned=Math.round(c.value*(fresh?1.5:.5)*(market?1.25:1));s.coins+=earned;s.value+=earned;s.totals[p.crop]++;s.combo=fresh?s.combo+1:0;s.bestCombo=Math.max(s.combo,s.bestCombo);const name=c.name;Object.assign(p,{crop:null,age:0,ripeDays:0,problem:null});return `${fresh?'Golden harvest!':'Late harvest.'} ${name} +${earned} coins${market?' · market bonus!':''}`;
}
export function marketCrop(day){return Object.keys(CROPS)[Math.floor((day-1)/7)%4];}
export function endDay(s){if(s.finished)return;if(s.day===30){s.finished=true;return 'The season has ended.';}let grew=0;
 for(const p of s.plots){if(p.locked)continue;if(s.weather==='Rain')p.moisture=4;if(p.crop){const c=CROPS[p.crop];if(p.age>=c.days)p.ripeDays++;else if(!p.problem&&p.moisture>=c.water){p.age+=1+(s.weather==='Sunny'?.35:0)+(s.fertilizer?.35:0);grew++;}if(!p.problem&&random(s)<.075)p.problem=random(s)<.5?'weed':'pest';}p.moisture=Math.max(0,p.moisture-(s.weather==='Sunny'?2:1));}
 s.day++;s.weather=WEATHER[(s.day-1)%WEATHER.length];if(s.weather==='Rain')for(const p of s.plots)if(!p.locked)p.moisture=4;
 return `${s.weather==='Rain'?'Rain filled every bed. ':''}${grew} crops grew overnight. A new day in your patch.`;
}
export function buy(s,item){if(s.finished)return 'The shop is closed for winter.';if(CROPS[item]){const c=CROPS[item];if(s.coins<c.cost*3)return 'Not enough coins for that packet yet.';s.coins-=c.cost*3;s.seeds[item]+=3;s.seed=item;s.tool='plant';return `Three ${c.name.toLowerCase()} seeds tucked into your pocket.`;}
 const prices={wide:35,fertilizer:45,expanded:55};if(s[item])return 'Already in your shed.';if(s.coins<prices[item])return 'Keep harvesting to afford this upgrade.';s.coins-=prices[item];s[item]=true;if(item==='expanded')s.plots.forEach(p=>p.locked=false);return 'Upgrade ready. Your little garden is going places!';}
