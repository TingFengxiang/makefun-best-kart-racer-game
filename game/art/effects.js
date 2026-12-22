'use strict';
function rocketFire(x,y,side){
  local(x,y,1,side*.09);
  const l=74+22*Math.sin(clock*44+side)+15*noise(Math.floor(clock*30));
  glow(0,22,54,'#ff7a17e0');
  for(const [color,w,scale] of [['#ff4025',21,1.21],['#ffae11',16,.98],['#fff870',12,.76],[milk,8,.48]]){
    const h=l*scale;
    path(color,[0,-8,w,h*.16,w*.58,h*.45,w*.9,h*.37,w*.29,h*.83,0,h,-w*.6,h*.52,-w*.28,h*.59,-w,h*.2]);
  }
  done();
}
function skidSparks(sign,charge){
  for(const side of [-1,1]){
    const x=side*99;
    glow(x,0,54,'#ffab17c2');
    for(let i=0;i<22;i++){
      const f=wrap(clock*3+noise(i*22),1), a=noise(i*11)*2.9-1.3;
      const dx=(Math.cos(a)*side-.41*sign)*(34+noise(i)*120);
      const dy=Math.sin(a)*69;
      line(i%3?charge>.43?'#ffdc29':'#51e7ff':milk,4*(1-f)+1,x+dx*f,dy*f,x+dx*f*.72,dy*f*.72);
    }
    star(x,0,24, milk,6,.24);
  }
}
function magnetOrbit(){
  oval(0,-10,137,26,'#ffb22d44',gold,4);
  for(let i=0;i<6;i++){
    const a=clock*4+i*tau/6;
    star(Math.cos(a)*137,-61+Math.sin(a)*52,15,gold,5,.55,milk);
  }
}
function gearIcon(kind,x,y,s){
  local(x,y,s);
  if(kind===0){
    pen.rotate(.64);
    path(gold,[-8,12,0,39,9,12],'#ff5d13',4);
    path('#ff314e',[-9,0,-20,15,-20,23,0,16,20,23,19,13,9,0],navy,3);
    curve(milk,'M-9 17 Q-18 -11 0 -32 Q18 -11 9 17Z',navy,3);
    path('#ff3342',[-8,-19,0,-31,8,-19]);
    oval(0,-5,6,6,mint,navy,3);
  }else if(kind===1){
    curve('#22eaff','M-24 -19 L0 -27 L24 -19 Q24 19 0 28 Q-24 18 -24 -19',milk,4);
    path('#0876db',[0,-20,18,-14,14,7,0,21]);
    star(-10,-9,12,milk,4,.25);
  }else if(kind===2){
    line(gold,5,3,-13,11,-27,20,-25);
    oval(0,5,22,22,'#f23696',navy,4);
    star(0,5,13,milk);star(20,-25,12,gold,6,.35);
  }else star(0,0,29,gold,5,.54,milk,4);
  done();
}
function mysteryCrate(i){
  oval(0,0,31,7,'#14143977');
  local(0,-43+Math.sin(clock*4+i)*5,1,.09*Math.sin(clock*3+i));
  const phase=Math.sin(clock*3+i);
  glow(0,0,73,'#fff56bab');
  pen.scale(.92+phase*.08,1);
  box(-31,-31,62,62,gradient(-31,31,'#fff590','#ffc116','#fb5b09'),10,navy,5);
  box(-26,-26,52,52,null,7,milk,3);
  type('?',-1,19,51,milk,'center',7,'#b74a10',1.14,.08);
  star(-25,-28,14,milk,4,.22);
  star(29,20,10,milk,4,.24);
  done();
}
function pickupStars(shower){
  const age=.8-shower.life,p=project(Math.max(-1,shower.d-hero.d),shower.x);
  for(let i=0;i<18;i++){
    const a=tau*i/18,r=age*300*(.6+noise(i));
    star(p.x+Math.cos(a)*r,p.y-67+Math.sin(a)*r,18*shower.life,i%2?milk:gold,4,.3);
  }
}
function confettiRain(){
  const t=finishClock;
  for(let i=0;i<230;i++){
    local(noise(i*7)*1280+Math.sin(i+t*2)*28,wrap(noise(i*12)*850+t*147,850)-25,1,t*3+i);
    box(-5,-9,10,18,[gold,'#ff3684',mint,'#ae80ff',milk,'#ff7326'][i%6],2);
    done();
  }
}
function speedStreaks(){
  if(mode!=='race'||hero.v<40)return;
  const boost=hero.boost>0;
  const amount=boost?54:20;
  for(let i=0;i<amount;i++){
    const t=wrap(noise(i*9+51)+clock*(boost?2.4:1.4),1);
    const dx=(i%2?1:-1)*(432+noise(i*37)*220);
    const dy=42+noise(i*23)*515;
    const from=.56+.44*t, to=from+(boost?.34:.16)*t;
    const x=640+from*dx, y=horizon+dy*from;
    const thickness=(boost?5:2.7)*t;
    const color=boost?(i%4?'#fff8dbb0':'#ffcf26c0'):'#fff6cb62';
    path(color,[x,y,640+dx*to,horizon+dy*to-thickness,640+dx*to,horizon+dy*to+thickness]);
  }
}
