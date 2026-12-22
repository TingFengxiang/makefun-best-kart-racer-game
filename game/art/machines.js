'use strict';
function racingHelmet(k){
  const color=k.paint;
  local(k.swerve*3,-108,1,k.swerve*.07);
  box(-48,-11,96,36,navy,12);
  curve(gradient(-60,30,milk,color,color,k.shade),'M-45 9 Q-51 -53 -9 -56 L9 -56 Q50 -52 45 10 Q41 34 0 33 Q-41 34 -45 9Z',navy,5);
  curve('#26103640','M-44 -8 Q-29 18 16 10 Q39 2 44 -20 L43 10 Q38 34 -3 30 Q-43 30 -44 -8Z');
  curve(milk,'M-14 -53 Q-21 -24 -18 26 L18 26 Q21 -23 14 -53Z');
  curve(k.shade,'M-6 -56 Q-11 -21 -8 24 L8 24 Q11 -21 6 -56Z');
  curve(navy,'M-46 5 Q0 16 46 5 L43 18 Q0 32 -43 18Z');
  for(const side of [-1,1]){
    local(0,0);pen.scale(side,1);
    path(milk,[22,-3,40,-16,41,-10,22,2]);
    box(39,-15,9,27,navy,4);oval(43,-4,3,4,'#8485b3');
    done();
  }
  curve('#ffffffcf','M-38 -23 Q-29 -49 -5 -49 Q-28 -41 -32 -25Z');
  oval(-28,-33,5,3,'#ffffffaa');
  oval(0,-10,17,17,navy,milk,2);
  if(k.id%3===1)path(gold,[4,-24,-11,-7,-2,-7,-5,4,11,-13,2,-13]);
  else if(k.id%3===0)star(0,-10,14,gold);
  else {line(k.paint,5,-9,-9,0,-16,9,-9);line(milk,4,-7,-2,0,-7,7,-2);}
  done();
}
function slickTire(side,k){
  local(side*90,-32,1);pen.scale(side,1);
  box(-23,-35,46,65,gradient(-35,26,'#57516c','#211d3a','#0f0d22'),11,navy,5);
  for(let i=-1;i<=1;i++){
    const x=i*12;
    line('#100c23',3,x,-31,x,23);
    line('#625873',1,x+2,-30,x+2,7);
  }
  for(let i=0;i<5;i++){
    const y=-29+i*11+wrap(k.d*8,11);
    line('#100c23',2,-18,y,-8,y+4,9,y+4,18,y);
  }
  box(16,-23,5,34,k.paint,3);
  done();
}
function drawMachine(k){
  const slide=k.drift>0?k.side:0;
  const turn=slide||k.swerve*.21;
  if(slide){
    for(const side of [-1,1]){
      local(90*side,0,1);
      pen.scale(slide,1);
      curve('#23182e88','M-14 -6 Q-53 41 -95 127 L-54 127 Q-33 54 17 -6Z');
      curve(null,'M0 -6 Q-44 52 -74 127','#655574',3);
      done();
    }
  }
  oval(0,-5,122,19,'#18142c77');oval(0,-6,99,13,'#140e30aa');
  if(k.magnet>0)magnetOrbit();
  local(0,-8,1,turn*.04);
  if(k.spin)pen.scale(Math.cos(k.spin*11),1);
  pen.transform(1,0,-turn*.22,1,0,0);
  if(k.boost>0)glow(0,-6,145,'#fc6535ae');
  box(-85,-66,170,50,navy,16);
  for(const side of [-1,1]){
    local(0,0);pen.scale(side,1);
    box(62,-86,33,40,'#282440',9,navy,4);
    path(k.paint,[30,-75,63,-76,87,-56,62,-26,27,-32],navy,4);
    path(milk,[37,-68,64,-69,78,-56,71,-54,62,-62,38,-62]);
    oval(48,-70,14,12,k.shade,navy,4);
    done();
  }
  curve(k.paint,'M-48 -36 Q-47 -96 0 -95 Q48 -96 48 -36Z',navy,5);
  box(-34,-75,68,45,navy,14);
  racingHelmet(k);
  slickTire(-1,k);slickTire(1,k);
  path(gradient(-47,1,k.paint,k.shade),[-67,-52,67,-52,72,-20,52,0,-52,0,-72,-20],navy,5);
  box(-70,-27,140,25,navy,10);
  box(-64,-11,128,7,k.shade,3);
  for(const side of [-1,1]){
    local(0,0);pen.scale(side,1);
    box(31,-45,27,14,'#fb183e',5,navy,3);
    box(35,-43,19,5,'#ffcc7b',2);
    oval(48,-16,15,14,'#797895',navy,4);
    oval(48,-16,10,10,navy,'#dbdcf3',2);
    if(k.boost>0)rocketFire(48,-16,side);
    done();
  }
  box(-26,-47,52,34,navy,6,milk,2);
  type(String(k.id===7?'08':'0'+(k.id+1)),0,-20,27,milk,'center',0,navy,1.14);
  path(k.paint,[-80,-62,-65,-70,65,-70,80,-62,74,-48,-74,-48],navy,4);
  path(k.shade,[-75,-57,75,-57,73,-50,-73,-50]);
  line('#ffffffca',3,-68,-64,68,-64);
  for(let i=-1;i<=1;i++)path(milk,[i*13-8,-53,i*13,-64,i*13+8,-64,i*13,-53]);
  if(slide)skidSparks(slide,k.drift);
  done();
  if(k.shield){
    oval(0,-79,145,125,'#28dbff30','#adffff',5);
    curve(null,'M-126 -120 Q-99 -185 -41 -189 M61 26 Q105 6 119 -23',milk,6);
    star(-106,-155,19,milk,4,.2);
  }
}
