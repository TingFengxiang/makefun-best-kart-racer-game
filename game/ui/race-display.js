'use strict';
const buttons=[];
function hitArea(action,x,y,w,h){buttons.push({action,x,y,w,h});}
function stamp(seconds){
  if(!Number.isFinite(seconds))return '--:--.---';
  const digits=(v,n=2)=>String(Math.floor(v)).padStart(n,'0');
  return digits(seconds/60)+':'+digits(seconds%60)+'.'+digits(seconds*1000%1000,3);
}
function plate(x,y,w,h,fill=navy,edge=milk,lw=3,cut=14){
  path(fill,[x+cut,y,x+w,y,x+w-cut,y+h,x,y+h],edge,lw);
}
function placeAndLap(){
  local(19,19);
  plate(0,6,270,101,'#10133166',null);
  plate(0,0,270,101,navy,milk,3,18);
  plate(4,4,132,93,gold,null,0,16);
  type('POS',73,28,20,navy);
  type(order.indexOf(hero)+1,57,85,65,navy);
  type('/8',98,82,29,navy);
  type('LAP',201,28,20,gold);
  type(Math.min(3,hero.laps+1),182,85,65,milk);
  type('/3',224,82,29,milk);
  done();
}
function timeBoard(){
  plate(997,20,266,94,'#15132eef',milk,3,16);
  type('TIME',1028,57,20,gold,'left');
  type(stamp(raceTime),1238,58,30,milk,'right');
  line('#53506f',2,1025,68,1237,68);
  type('BEST',1023,96,18,mint,'left');
  type(stamp(hero.best),1232,97,25,milk,'right');
}
function helmetDot(k,x,y,s=1){
  local(x,y,s);
  curve(k.paint,'M-11 4 Q-12 -10 0 -10 Q12 -10 12 8 L-7 8Z',navy,2);
  path(navy,[-1,-3,11,-3,11,3,1,3]);
  line(milk,2,-7,-3,-3,-6);
  done();
}
function standingsTower(){
  local(17,150);
  for(const [i,k] of order.entries()){
    const y=i*40, active=k===hero, ink=active?navy:milk;
    plate(0,y,active?178:155,37,active?mint:'#15132ee6',active?milk:null,2,7);
    type(i+1,22,y+27,22,active?navy:gold);
    helmetDot(k,52,y+19);
    type(k.name,73,y+26,19,ink,'left');
    if(active)path(navy,[143,y+9,158,y+18,143,y+27]);
  }
  done();
}
function circuitMap(){
  local(22,635,.91);
  box(-6,-7,242,166,'#14122dde',26,'#fff9e794',2);
  const route=[];
  for(let d=0;d<lapLength;d+=6){
    const p=waypoint(d);
    route.push(p.x+5,p.y+10);
  }
  path(null,route,navy,21);
  path(null,route,milk,13);
  path(null,route,'#846c96',6);
  checks(36,118,4,3,6);
  const markers=[];
  for(const k of racers){
    const p=waypoint(k.d);
    const pile=Math.abs(relativeDistance(k.d,hero.d))<25&&cameraBlend<.3;
    let x=p.x+5+(pile?(k.id>>1)*11:0),y=p.y+10+(pile?k.id%2?9:-10:0);
    if(!pile){
      const radius=k===hero?17:14;
      for(let j=0;j<30&&markers.some(m=>Math.hypot(m.x-x,m.y-y)<radius);j++){
        const r=14+Math.floor(j/8)*10;
        x=clamp(p.x+5+r*Math.cos(j*2.4),8,221);
        y=clamp(p.y+10+r*Math.sin(j*2.4),7,145);
      }
    }
    markers.push({x,y});
    oval(x,y,k===hero?10:7,k===hero?10:7,k.paint,navy,3);
    if(k===hero){oval(x,y,11,11,null,milk,3);oval(x,y,4,4,navy);}
  }
  done();
}
function speedDial(){
  const speed=Math.round(Math.abs(hero.v)*3.6);
  local(1157,684);
  oval(0,0,98,98,'#13112ded',milk,3);
  for(let i=0;i<36;i++){
    const angle=-Math.PI*.82+i*.147;
    local(0,0,1,angle);
    const active=i*7<=speed;
    box(-4,-90,8,i%5===0?19:12,active?i<24?mint:i<30?gold:'#ff395c':'#554867',2);
    done();
  }
  type(speed,-3,15,64,hero.boost>0?gold:milk,'center',0,navy,.96);
  type('KM/H',0,44,21,mint);
  const charge=clamp(hero.drift/.85,0,1);
  plate(-66,56,132,12,'#514067',navy,2,5);
  if(charge>.03)plate(-66,56,132*charge,12,hero.drift>.43?gold:mint,null,0,5);
  done();
}
function drawInventory(){
  const k=hero,kind=k.item>=0?k.item:k.flash>0?k.lastUsed:k.shield?1:k.magnet>0?3:-1;
  const color=gearColors[kind]||milk;
  local(1178,218);
  box(-59,-76,118,111,navy,21,milk,3);
  box(-52,-69,104,97,gradient(-69,32,'#312347','#523367'),17,color,3);
  if(kind<0)type('?',0,5,75,'#b899db');
  else{
    glow(0,-21,53,color+'aa');
    gearIcon(kind,0,-21,1.22);
  }
  plate(-105,23,185,36,kind<0?navy:color,milk,2,8);
  type(kind<0?'ITEM  [E]':gear[kind],-13,49,20,kind<0?milk:navy,'center',0,navy,.96);
  hitArea('item',1070,139,192,144);
  done();
}
function actionControls(){
  for(const [i,action] of ['restart','mute','pause'].entries()){
    const x=1108+58*i;
    local(x,326);
    box(-24,-23,48,46,'#14122def',11,milk,2);
    if(i===0){
      curve(null,'M-10 -6 A12 12 0 1 1 -10 7',milk,4);
      path(milk,[-15,-13,-15,0,-2,-3]);
    }else if(i===1){
      path(milk,[-15,-5,-9,-5,0,-13,0,13,-9,5,-15,5]);
      if(muted){line('#ff4966',4,6,-6,15,6);line('#ff4966',4,15,-6,6,6);}
      else curve(null,'M5 -6 Q12 0 5 6 M10 -10 Q21 0 10 10',milk,3);
    }else{
      if(mode==='pause')path(mint,[-7,-12,12,0,-7,12]);
      else for(const n of [-1,1])box(n*7-4,-11,8,22,milk,1);
    }
    hitArea(action,x-26,301,52,51);done();
  }
}
function racingNotices(){
  if(raceTime<.82){
    type('GO!',640,213,117,mint,'center',15);return;
  }
  if(lapToast>0){
    plate(475,26,330,58,gold,navy,5);
    type(hero.laps===2?'FINAL LAP!':'LAP TWO!',640,68,38,navy);
  }
  let text='',tone=gold;
  if(hero.v< -1)text='WRONG WAY!';
  else if(Math.abs(hero.x)>1)text='OFF ROAD!';
  else if(hero.boost>0)text='BOOST!';
  else if(hero.magnet>0)text='MAGNET STAR';
  else if(hero.flash&&hero.lastUsed===2)text='BOMB DROPPED';
  else if(hero.drift>.43){text='TURBO READY';tone=mint;}
  if(text){
    local(640,lapToast>0?150:83,1,-.045);
    type(text,0,4,54,'#e43544','center',13);
    type(text,0,0,54,tone,'center',4);
    done();
  }
}
function raceDisplay(){
  placeAndLap();timeBoard();standingsTower();circuitMap();speedDial();
  drawInventory();actionControls();
  if(mode==='lights'||mode==='pause'&&beforePause==='lights'){
    cupLogo(640,96,.95);
    const beat=Math.ceil(countIn);
    type(beat,640,537,106,gold,'center',14);
    const p=project(0,hero.x);
    local(p.x,p.y,p.w/696);
    path(mint,[16,-183,0,-170,40,-183],navy,3);
    plate(-6,-215,84,34,mint,navy,4,8);
    type('YOU',36,-190,22,navy);
    done();
  }else racingNotices();
}
