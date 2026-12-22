const itemNames=["ROCKET BOOST","BUBBLE SHIELD","CONFETTI BOMB","MAGNET STAR"];
let bombs=[],bursts=[];
function burst(x,d,color){
  bursts.push({x,d,color,t:0});
}
function boost(k,seconds){
  k.boost=max(k.boost,seconds);
  if(k===player)sound("boost");
}
function useItem(){
  const k=player;
  if(phase!=="racing"||paused||k.item<0)return;
  switch(k.item){
    case 0: boost(k,2.15);break;
    case 1: k.shield=true;sound("item");break;
    case 2: bombs.push({x:k.x,d:k.d-3,life:17});sound("bump");break;
    case 3: k.magnet=3.6;boost(k,3.6);break;
  }
  flash(itemNames[k.item]+"!",1);
  k.item=-1;
}
function checkCratesAndPads(k){
  if(k===player&&k.item===-1){
    for(const crate of crates)if(!crate.cool&&abs(gap(k.d,crate.d))<1.45&&abs(k.x-crate.x)<.19){
      crate.cool=3;k.item=Math.floor(itemRoll()*4);sound("item");
      burst(crate.x,crate.d,gold);break;
    }
  }
  for(const pad of pads)if(abs(gap(k.d,pad.d))<2.8&&abs(k.x-pad.x)<.28&&k.pad<=0){
    boost(k,.88);k.pad=1;
  }
  if(k!==player)for(const b of bombs)if(b.life>0&&abs(gap(k.d,b.d))<2&&abs(k.x-b.x)<.26){
    b.life=0;k.spin=1.16;k.v*=.22;burst(k.x,k.d,"confetti");sound("bump");
  }
}
function tickItems(dt){
  for(const c of crates)c.cool=max(0,c.cool-dt);
  bombs=bombs.filter(b=>(b.life-=dt)>0);
  bursts=bursts.filter(b=>(b.t+=dt)<.8);
}
