'use strict';
let mode='title', beforePause, racers, hero, raceTime, clock=0, countIn, order,
    traps,showers,collected,shake,lapToast,cameraBlend,finishClock;
function newCup(title=false){
  racers=competitors.map(lineUp);
  hero=racers[7]; order=racers.slice();
  traps=[];showers=[];collected=new Set();
  raceTime=shake=lapToast=cameraBlend=finishClock=0;
  countIn=3;
  mode=title?'title':'lights';
  clearPointers();
  if(!title)note(440,440,.19);
}
function togglePause(){
  if(mode==='pause')mode=beforePause;
  else if(mode==='race'||mode==='lights'){
    beforePause=mode;mode='pause';clearPointers();
  }
}
function updateOrder(){
  order=racers.slice().sort((a,b)=>a.finished&&b.finished?a.finished-b.finished:b.d-a.d);
}
function crossTimingGate(k){
  if(k.d<k.nextGate)return;
  const gate=k.nextGate;
  k.nextGate+=lapLength/4;
  if(!gate||gate%lapLength!==0)return;
  k.best=Math.min(k.best,raceTime-k.split);
  k.split=raceTime;
  k.laps++;
  if(k.laps===3){
    k.finished=raceTime;
    if(k===hero){
      mode='results';finishClock=0;
      fanfare([523,659,784,1047,784,1047,1319,1568],.126);
    }
  }else if(k===hero){
    lapToast=2.2;fanfare([587,740,880,1175]);
  }
}
function stepCup(dt){
  if(mode==='pause')return;
  clock+=dt;
  if(mode==='title')return;
  if(mode==='results'){finishClock+=dt;return;}
  if(mode==='lights'){
    const previous=Math.ceil(countIn);
    countIn-=dt;
    if(countIn<=0){mode='race';note(940,940,.48);}
    else if(previous!==Math.ceil(countIn))note(440,440,.19);
    return;
  }
  raceTime+=dt;
  cameraBlend=clamp((raceTime-.2)*.78,0,1);
  lapToast=Math.max(0,lapToast-dt);
  shake=Math.max(0,shake-dt);
  for(const k of racers){
    if(k.finished)continue;
    for(const key of ['boost','immunity','magnet','pad','spin','flash'])k[key]=Math.max(0,k[key]-dt);
    if(k===hero)drivePlayer(dt);else driveOpponent(k,dt);
    k.x=clamp(k.x+k.kick*dt,-1.44,1.44);
    k.kick*=1-5*dt;
    k.d+=k.v*dt;
    checkPickups(k);crossTimingGate(k);
  }
  for(let i=1;i<8;i++)for(let j=0;j<i;j++)bumpKarts(racers[i],racers[j]);
  showers=showers.filter(p=>(p.life-=dt)>0);
  traps=traps.filter(t=>(t.life-=dt)>0);
  updateOrder();
}
