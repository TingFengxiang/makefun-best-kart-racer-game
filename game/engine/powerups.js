'use strict';
const gear=['ROCKET BOOST','BUBBLE SHIELD','CONFETTI BOMB','MAGNET STAR'];
const gearColors=['#ff622a','#00dcff','#ff4aaf',gold];
const crateLanes=[-.73,-.245,.245,.73];
function turbo(kart,seconds){
  kart.boost=Math.max(kart.boost,seconds);
  if(kart===hero)rush();
}
function usePickup(){
  if(mode!=='race'||hero.item<0)return;
  const kind=hero.item;
  hero.item=-1;
  hero.lastUsed=kind;
  hero.flash=1.5;
  if(kind===0)turbo(hero,2.35);
  if(kind===1){hero.shield=true;fanfare([600,900,1200]);}
  if(kind===2){
    traps.push({d:hero.d-2,x:hero.x,life:14});
    burst(hero.d-2,hero.x);
    note(540,90,.3);
  }
  if(kind===3){hero.magnet=4;fanfare([440,660,880,1320]);}
}
function checkPickups(k){
  if(k.v<=0)return;
  for(const [d,x] of launchStrips){
    const offset=relativeDistance(d,k.d);
    if(offset>=-3&&offset<3&&Math.abs(x-k.x)<.31&&k.pad<=0){
      k.pad=.5;turbo(k,1.05);
    }
  }
  if(k===hero){
    if(hero.item!==-1)return;
    for(const d of boxesAt){
      if(Math.abs(relativeDistance(d,k.d))<1.6&&crateLanes.some(x=>Math.abs(k.x-x)<.255)){
        const index=Math.round((k.d-d)/lapLength)*lapLength+d;
        if(collected.has(index))continue;
        collected.add(index);
        k.item=Math.floor(Math.random()*4);
        k.flash=0;
        fanfare([880,1175,1568],.065);
        burst(k.d+2,k.x);
        break;
      }
    }
  }else{
    for(const bomb of traps){
      if(bomb.life>0&&Math.abs(relativeDistance(bomb.d,k.d))<1.8&&Math.abs(bomb.x-k.x)<.34){
        bomb.life=0;k.spin=1.35;k.v*=.32;
        burst(k.d,k.x);note(220,32,.37,0,'square');
      }
    }
  }
}
function burst(d,x){
  showers.push({d,x,life:.8});
}
