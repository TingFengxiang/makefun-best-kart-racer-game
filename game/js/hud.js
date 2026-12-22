function panel(x,y,w,h,border=cream,fill="#151333ed"){
  rect(x+1,y+6,w,h,"#110a2c77",17);
  rect(x,y,w,h,fill,17,border,3);
}
function cupLogo(y,s=1){
  at(640,y,s,-.035);
  for(let side of [-1,1]){
    at(0,0,side,0,1);
    for(let j=0;j<3;j++)poly(j===1?red:gold,300,-31+26*j,440-j*17,-31+26*j,302,-8+26*j);
    at(194,78,1,-.055);
    rect(-68,-30,136,60,navy,3);
    checker(-61,-23,120,46,8,3);end();
    end();
  }
  const name="EMBER COAST";
  label(name,0,10,110,navy,21,753,.21);
  label(name,0,6,110,"#ff5017",12,753,.21,"#ff5017");
  label(name,0,-2,110,grad(-43,84,"#ffffff","#fff6ba","#ffcb19","#ff880e"),9,753,.21);
  poly(navy,-150,46,172,46,150,115,-172,115);
  poly(red,-146,50,165,50,146,109,-165,109);
  label("KART CUP",0,77,58,cream,4,270,.21,"#9d163b");end();
}
function countLights(){
  at(640,226);
  panel(-127,-35,254,72,gold,navy);
  for(let i=-1;i<=1;i++){
    const lit=i<=2-Math.ceil(countdown);
    oval(i*64,0,27,27,lit?"#ff2037":"#532447",lit?"#ff8a64":"#937286",4);
    if(lit){glow(i*64,0,48,"#ff1429");oval(i*64-7,-9,11,6,"#ffafa2")}
  }
  label(Math.ceil(countdown),0,-1,60,cream,6);
  end();
}
function lapAndPosition(){
  for(const right of [false,true]){
    const x=right?1049:19,c=right?mint:gold;
    panel(x,17,212,104,c);
    label(right?"POS":"LAP",x+49,66,36,c,0,67);
    label(right?order.indexOf(player)+1:player.lap,x+120,65,94,cream,0,67);
    label(right?"/8":"/3",x+178,79,43,c,0,57);
    rect(x+6,118,199,40,navy,11);
    label(right?"BEST":"TIME",x+40,137,18,c);
    label(right?isFinite(player.best)?clock(player.best):"--:--.---":clock(timer),x+132,136,23,cream,0,118,.06);
  }
}
function positionTower(){
  const x=19,y=288;
  panel(x,y,158,268,cream);
  order.forEach((k,i)=>{
    const t=y+i*32+22,me=k===player;
    if(me)rect(x-3,t-16,173,33,mint,7,navy,2);
    label(i+1,x+21,t,23,me?navy:i===0?gold:cream);
    oval(x+49,t,10,10,k.color,me?navy:cream,2);
    label(k.name,x+105,t,23,me?navy:cream,0,77);
  });
}
function circuitMap(){
  panel(19,578,224,201,mint);
  at(131,678);
  const pos=d=>{const p=pointAt(d);return [p.x*.305,p.y*.305]};
  const pts=[];
  for(let d=0;d<=lengthOfLap;d+=6)pts.push(...pos(d));
  stroke("#020320",20,...pts);stroke(cream,15,...pts);stroke("#797caa",8,...pts);
  const [x,y]=pos(0);checker(x-9,y-22,18,16,3,3);
  // Keep the player's marker fixed and spread close rivals along the route.
  const marks=[player.d];
  const byDistance=racers.slice(0,7).sort((a,b)=>abs(gap(a.d,player.d))-abs(gap(b.d,player.d)));
  for(const k of [...byDistance,player]){
    let d=k.d;
    if(!gridView&&k!==player){
      const direction=gap(d,player.d)>=0?1:-1;
      while(marks.some((p,i)=>abs(gap(p,d))<(i===0?70:52)))d+=direction*4;
      marks.push(d);
    }
    let [u,v]=pos(d);
    if(gridView){u=-10-(k.id>>1)*20;v=pos(0)[1]+(k.id%2?10:-10)}
    if(k===player)oval(u,v,13,13,cream,navy,2);
    oval(u,v,k===player?9:7,k===player?9:7,k.color,navy,2);
  }
  end();
}
function speedometer(){
  at(1151,673);oval(0,0,110,110,navy,cream,4);
  const speed=round(abs(player.v)*3.6);
  for(let i=0;i<36;i++){
    const a=(i/35*1.48-.74)*PI;
    at(0,0,1,a);
    rect(-4,-101,8,i%5===0?23:15,i<=speed/245*35?i>29?red:i>20?gold:mint:"#514e77",2);end();
  }
  label(speed,0,-4,80,cream,0,158);
  label("KM/H",0,49,25,gold);
  for(let i=0;i<5;i++)rect(-43+i*18,72,14,8,player.boost?red:player.charge*4>i?gold:"#504f7c",2);
  end();
}
function itemSlot(){
  const id=player.item,ready=id>=0;
  panel(1061,344,198,169,ready?gold:cream);
  glow(1160,413,78,ready?"#965aff":"#4a5bc9");
  drawItemIcon(id,1160,409,1.23);
  label(ready?itemNames[id]:"ITEM",1160,472,28,ready?gold:cream,0,177);
  label("E  /  CLICK",1160,498,15,mint);
}
function raceButtons(){
  for(let i=0;i<3;i++){
    at(574+66*i,gridView?751:39);
    oval(0,0,24,24,navy,cream,2);
    if(i===0){
      if(paused)poly(cream,-7,-12,13,0,-7,12);
      else for(const x of [-10,3])rect(x,-11,7,22,cream,1);
    }else if(i===1){
      poly(cream,-15,-5,-8,-5,0,-12,0,12,-8,5,-15,5);
      if(muted){stroke(red,3,4,-6,14,6);stroke(red,3,14,-6,4,6)}
      else path("M5 -6 Q11 0 5 6 M10 -10 Q21 0 10 10",null,mint,3);
    }else{
      path("M-11 -2 A11 11 0 1 1 -7 9",null,cream,4);poly(cream,-17,-7,-5,-7,-11,4);
    }end();
  }
}
function actionButton(text,x,y,w){
  rect(x-w/2,y-30,w,73,navy,18);rect(x-w/2,y-35,w,69,gold,18,navy,5);
  label(text,x,y-3,39,navy,0,w-36);
}
function titleScreen(){
  rect(0,0,1280,800,"#18073138");
  cupLogo(101,1.43);
  panel(427,288,426,60,mint);label("3 LAPS - 8 RACERS",640,317,36,cream);
  actionButton("START  •  ENTER",640,529,408);
  panel(75,609,1130,168,cream);
  label("ARROWS / WASD   DRIVE     •     SHIFT / SPACE   DRIFT     •     E / CTRL / CLICK   ITEM",640,644,26,gold,0,1080);
  label("CLICK START FOR AUTO-GAS    •    MOVE TO STEER    •    HOLD TO DRIFT",640,694,25,cream,0,1080);
  label("P / ESC   PAUSE       M   MUTE       R   RESTART",640,742,25,mint);
}
function results(){
  const rng=randomStream(526);
  for(let i=0;i<216;i++){
    const x=rng()*1280,y=mod(rng()*840+visualTime*(42+rng()*81),840)-20;
    at(x,y,1,visualTime*3+i);rect(-4,-9,9,17,roster[i%8][1]);end();
  }
  const n=order.indexOf(player)+1;
  panel(711,45,519,707,gold,"#161337f7");
  checker(738,69,464,36,26,2);
  label(n+(" ST ND RD".split(" ")[n]||"TH")+" PLACE",970,163,82,gold,0,449);
  label("TOTAL  "+clock(timer),970,232,33,cream);
  label("BEST LAP  "+clock(player.best),970,275,28,mint);
  order.forEach((k,i)=>{
    const y=330+41*i,color=k===player?navy:cream;
    if(k===player)rect(735,y-18,468,38,mint,9);
    label(i+1,770,y,27,color);oval(811,y,12,12,k.color,color,2);
    label(k.name,883,y,26,color,0,100);
    label(k.done?clock(k.done):"+"+Math.ceil(finish-k.d)+" M",1082,y,25,color);
  });
  actionButton("RACE AGAIN",970,687,365);
}
function drawHUD(){
  if(phase==="title"){titleScreen();return}
  if(phase==="results"){results();return}
  lapAndPosition();positionTower();circuitMap();speedometer();itemSlot();
  if(gridView){
    cupLogo(70,.953);countLights();
    at(994,606);rect(-43,-22,86,44,mint,8,navy,4);label("YOU",0,0,27,navy);end();
  }else{
    if(player.lap===3)label("FINAL LAP!",640,121,69,gold,12);
    let text=player.v<0?"WRONG WAY":abs(player.x)>1?"OFF TRACK":player.magnet?"MAGNET STAR!":player.boost?"BOOST!":messageTime>0&&message!=="FINAL LAP!"?message:"";
    if(text)label(text,640,player.lap===3?199:132,69,cream,13,700,.2,player.boost?"#e22d17":navy);
  }
  raceButtons();
  if(paused){
    rect(0,80,1280,720,"#15133394");label("PAUSED",640,324,119,gold,16);
    actionButton("RESUME",640,470,325);
  }
}
