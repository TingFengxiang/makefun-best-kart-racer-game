function drawItemIcon(id,x,y,s){
  at(x,y,s,-.09);
  if(id===0){
    at(0,0,1,.69);
    poly(red,-12,5,-25,14,-26,31,0,19,26,31,25,14,12,5);
    path("M0 -40 Q24 -21 12 18 H-12 Q-24 -21 0 -40",cream,navy,4);
    poly(red,-13,-20,0,-38,13,-20);oval(0,-6,9,9,"#00dbff",navy,4);
    poly(gold,-9,20,0,41,9,20);end();
  }else if(id===1){
    oval(0,0,37,37,"#2189ff",mint,4);
    path("M0 -28 L23 -19 Q25 12 0 29 Q-25 12 -23 -19Z",mint,cream,4);
    path("M0 -20 L16 -14 Q18 6 0 20Z","#1c57dc");
  }else if(id===2){
    stroke(gold,5,0,-13,9,-35,21,-30);star(24,-29,14,red);
    oval(0,6,30,30,navy,cream,4);star(0,5,20,"#ff3ca7");oval(-14,-9,6,4,cream);
  }else if(id===3){
    star(0,0,43,gold);star(0,0,25,cream);
    path("M-13 -6 V5 Q0 23 13 5 V-6",null,red,9);
  }else label("?",0,0,74,cream,7);
  end();
}
function drawCrate(x,y,s,lane){
  const a=visualTime*3+lane*6;
  oval(x,y,68*s,13*s,"#22144177");
  s*=gridView?1.46:1.22;at(x,y-s*(79+sin(a)*10),s*(1.04+.07*sin(a)),sin(a)*.09,s);
  glow(0,0,149,"#33fffe");rect(-61,-63,122,126,grad(-64,125,"#2ffafa","#1b66ff","#bc26ff"),17,cream,8);
  rect(-53,-54,106,106,null,14,mint,5);
  poly("#ffffff63",-52,-53,53,-53,-53,14);
  label("?",0,0,113,gold,12);star(54,-56,30,cream,4,.24);end();
}
function exhaustFlame(x,y,n){
  at(x,y,.95,0,.87+.25*sin(visualTime*43+n));
  glow(0,27,63,"#ff6225");
  poly(red,-14,-7,-28,61,-12,54,-4,111,11,62,24,81,14,-7);
  poly("#ffaf12",-14,-5,-17,46,-7,39,-1,94,14,33,11,-5);
  poly(cream,-10,-6,0,53,10,-6);end();
}
function driftSparks(k){
  const rng=randomStream(43),c=k.charge>.85?gold:mint;
  for(let side of [-1,1]){
    for(let i=0;i<28;i++){
      const a=rng()*1.47-.84,t=mod(visualTime*2+rng(),1),x=side*96,y=-10;
      const dx=side*cos(a)*t*150,dy=sin(a)*t*148;
      stroke(i%4?c:cream,2+rng()*4,x+dx*.64,y+dy*.64,x+dx,y+dy);
      if(i%7===0)star(x+dx,y+dy,15,c,4,.27);
    }
  }
}
function helmet(k){
  const {color:c,dark:d}=k;
  oval(0,-111,53,48,navy,navy,6);
  oval(0,-122,52,45,grad(-166,85,c,c,d),navy,5);
  path("M-13 -164 Q-24 -119 -12 -86 L12 -86 Q24 -119 13 -164Z",cream);
  path("M-3 -166 Q-9 -132 -4 -86 H4 Q9 -132 3 -166Z",d);
  path("M-43 -130 Q-36 -157 -10 -159 Q-26 -151 -32 -131Z","#ffffffb3");
  path("M-51 -117 Q0 -98 51 -117 L46 -97 Q0 -78 -46 -97Z",navy);
  for(let s of [-1,1]){
    oval(s*48,-113,10,15,d,navy,3);
    oval(s*48,-114,6,8,c);
    stroke(cream,3,s*44,-104,s*24,-100);
  }
  oval(0,-117,18,18,d,navy,3);
  if(k.id===7)poly(gold,3,-132,-10,-114,-1,-114,-3,-102,12,-121,3,-121);
  else star(0,-117,14,cream,4+k.id%3);
}
function drawKart(k,x,y,s){
  const {color:c,dark:d}=k;
  const spin=k.spin*TAU*1.75,yaw=k.drift*.26+k.steer*.066;
  at(x,y,s,0,s*(gridView ? .755:1));
  oval(0,-2,135,23,"#16103065");oval(0,-5,113,17,"#0c0927b0");
  if(k.drift)driftSparks(k);
  if(k.magnet)for(let i=0;i<7;i++){
    let a=visualTime*6+i*TAU/7;star(151*cos(a),-80+sin(a)*91,17,gold);
  }
  at(0,k.v>8?sin(visualTime*34)*1.3:0,k.spin ? .35+.65*abs(cos(spin)):1,sin(spin)*.24-yaw*.2,1);
  g.transform(1,0,-yaw,1,0,0);
  for(let side of [-1,1]){
    rect(side*79-20,-88,40,49,navy,11);
    rect(side*79-14,-84,28,34,"#444460",8);
  }
  path("M-96 -33 L-73 -78 Q0 -105 73 -78 L96 -33Z",c,navy,6);
  helmet(k);
  rect(-94,-48,188,41,navy,14);
  for(let side of [-1,1]){
    at(side*96,-33,side,0,1);
    rect(-28,-34,55,69,grad(-30,64,"#525777","#24233f","#0c0c25"),12,"#110d25",5);
    rect(5,-32,5,59,"#100e26",2);rect(-16,-32,4,60,"#101027",2);
    for(let j=0;j<5;j++)stroke("#726b8d85",3,11,j*11-26,22,j*11-21);
    rect(22,-21,9,45,d,4,navy,3);rect(25,-13,4,26,c,3);
    end();
  }
  path("M-78 -47 Q-70 -64 -48 -61 H48 Q70 -64 78 -47 L65 -12 Q0 -3 -65 -12Z",grad(-60,54,c,c,d),navy,5);
  rect(-55,-72,110,24,navy,8);
  path("M-92 -80 Q0 -72 92 -80 L87 -60 Q0 -49 -87 -60Z",grad(-77,18,c,d),navy,5);
  stroke("#ffffffbd",3,-84,-76,0,-72,84,-76);
  for(let i of [-1,1]){
    rect(i*88-6,-84,12,29,c,4,navy,4);
    rect(i*48-18,-49,36,15,red,6,navy,4);
    rect(i*48-13,-46,26,5,"#fff2c2",3);
  }
  rect(-79,-23,158,18,"#5a6280",7,navy,5);
  rect(-74,-20,148,5,"#c1cdea",2);
  rect(-28,-55,56,40,navy,9,cream,3);
  label(String(k.id+1).padStart(2,"0"),0,-36,35,cream,0,44);
  for(let side of [-1,1]){
    oval(side*52,-12,17,15,"#cbd4ee",navy,4);
    oval(side*52,-11,11,10,k.boost?gold:"#171630",navy,2);
    if(k.boost)exhaustFlame(side*52,-10,k.id+side);
  }
  end();
  if(k.shield){
    oval(0,-84,153,139,"#00eaff2b",mint,6);
    path("M-134 -110 Q-120 -172 -55 -193 M96 10 Q131 -18 137 -54",null,"#eaffff",9);
  }
  end();
}
