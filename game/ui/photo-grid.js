'use strict';
const photo=new URLSearchParams(location.search).get('shot');
const frozen=['grid','race','item','finish'].includes(photo);
function photoGrid(){
  newCup();
  countIn=.72;clock=3.7;
  if(photo==='grid')return;
  mode='race';cameraBlend=1;
  const sprint=photo==='item',final=photo==='finish';
  const at=final?finishDistance+.22:sprint?3000+345:1500+159;
  const offsets=final?[-8,-26,-31,-62,-75,-92,-125]:
    sprint?[3,8,11,-14,-33,-57,-61]:[4.5,9,16,-9,-37,-59,-90];
  const lanes=sprint?[-.48,.63,.08,-.7,.8,0,.4]:[-.53,.53,-.12,-.2,.5,.2,-.8];
  hero.d=at;hero.x=final?0:sprint?-.13:.06;
  for(const k of racers){
    if(k!==hero){
      k.d=at+offsets[k.id];k.x=lanes[k.id];
      k.v=42;k.swerve=Math.sin(k.id+1)*.57;
    }
    k.laps=Math.floor(k.d/lapLength);
    k.nextGate=(Math.floor(k.d/375)+1)*375;
  }
  hero.v=47.68;hero.best=34.216;raceTime=38.654;hero.item=1;
  if(sprint){
    raceTime=76.822;hero.v=64.2;hero.boost=1.87;hero.drift=1.32;
    hero.side=-1;hero.swerve=-1;hero.x=.11;hero.item=-1;hero.lastUsed=0;hero.flash=1;
    lapToast=1;
  }
  if(final){
    mode='results';raceTime=103.764;hero.finished=raceTime;
    hero.best=33.712;finishClock=1.7;
  }
  updateOrder();
}
