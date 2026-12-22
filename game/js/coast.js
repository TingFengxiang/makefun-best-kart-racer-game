function balloon(x,y,s,c){
  at(x,y,s);stroke(navy,2,-14,30,-6,49,6,49,14,30);
  rect(-8,46,16,12,"#86323e",3,navy,2);
  path("M-10 38 C-62 -6 -31 -39 0 -39 C31 -39 62 -6 10 38Z",c,navy,2);
  path("M-6 38 Q-39 -24 0 -39 Q39 -24 6 38Z",cream);
  path("M-3 38 Q-13 -24 0 -39 Q13 -24 3 38Z",c);
  path("M-32 -10 Q-11 13 34 -5 Q30 18 10 38 H-10 Q-30 19 -32 -10","#74125840");
  oval(-17,-22,6,4,"#ffffffa3");end();
}
function sunset(h){
  const heading=pointAt(player.d).heading;
  const rng=randomStream(191),t=visualTime;
  const sx=gridView?991:852+165*sin(heading-.34),sy=h-(gridView?37:62);
  rect(0,0,1280,h+1,grad(0,h,"#9d55d7","#ff5682","#ff9656","#ffde69"));
  glow(sx,sy,234,"#fff95de0");oval(sx,sy,77,77,"#fffbc6");
  for(let i=0;i<30;i++){
    const x=mod(rng()*1580-170*heading+t*2,1580)-150,y=rng()*h*.86,w=rng()*185+40;
    poly(i%2?"#ffdf9d77":"#ffc3b053",x-w,y,x,y-rng()*13,x+w*.4,y-4,x+w,y);
  }
  for(let i=0;i<4;i++)rect(sx-85,sy+21+12*i,170,2+i,"#ffb159");
  for(let layer=0;layer<3;layer++){
    const color=["#fb7971","#bf5484","#633878"][layer];
    const a=[-10,h];
    for(let x=-10;x<1330;x+=22){
      const u=x+heading*(47+layer*29);
      const y=h-7-max(0,(.55+.4*cos(u/79+layer*2)+.13*sin(u/37)+rng()*.13)*(85-layer*20))*(.2+.8*min(1,abs(x-sx)/190));
      a.push(x,y);
    }
    poly(color,...a,1330,h);
  }
  rect(0,h,1280,800-h,grad(h,215,"#0085ba","#18e4ec","#0377ba"));
  for(let i=0;i<140;i++){
    const y=rng()**2*170,x=rng()*1280;
    rect(x,h+y,6+rng()*61,.5+y/55,"#b1fffba1");
    if(i<55)rect(sx-40+rng()*76,h+y,8+rng()*36,2,"#fff3a0");
  }
  for(let i=0;i<3;i++){
    const x=mod([344,1090,748][i]-heading*100+38,1440)-55;
    balloon(x,[139,128,67][i]+sin(t+i)*4,[.79,1,.41][i],[red,"#6a35d4","#ff7920"][i]);
  }
  for(let i=0;i<6;i++){
    at(375+i*44-40*heading,162+sin(i*12+t*.2)*26,.65+.18*cos(i));
    path("M-13 -4 Q-5 -5 0 2 Q5 -6 13 -5",null,navy,3);end();
  }
}
function palm(){
  path("M-12 0 Q12 -130 -23 -234 L-9 -234 Q30 -123 15 0Z","#963d39",navy,4);
  for(let i=0;i<10;i++){
    const y=-i*21,x=3+sin(i*.4)*6-i*i*.17;
    poly("#ff9a49",x-10,y-17,x+6,y-16,x-9,y-8);
  }
  for(let i=0;i<8;i++){
    const side=i%2?1:-1;at(-16,-222,side*(1.1-i*.033),side*(.9-.29*i),1);
    path("M0 0 Q63 -104 133 -14 L104 -26 L110 -15 L84 -29 L87 -18 L63 -28 L58 -20 Q31 -21 0 0",i<4?"#007462":"#12ac63",navy,3);
    path("M0 0 Q53 -88 127 -19 Q68 -58 0 0",i<4?"#24dd72":"#a1ef39");end();
  }
  for(let i=0;i<3;i++)oval(-27+i*12,-218+(i%2)*9,10,11,"#a2402e",navy,2);
}
function lighthouse(){
  poly("#694065",-92,0,-56,-34,48,-38,84,0);
  path("M-51 -22 L-30 -214 H30 L51 -22Z",cream,navy,5);
  for(let i=0;i<3;i++){
    const y=-29-64*i,w=49-i*7;
    poly(red,-w,y,-w+4,y-34,w-4,y-34,w,y);
    rect(-6,y-24,12,18,navy,5);
  }
  poly("#57296544",17,-214,31,-214,51,-22,22,-22);
  rect(-44,-224,88,17,navy,5);
  rect(-27,-266,54,42,gold,2,navy,7);
  rect(-4,-267,8,46,navy);
  poly(red,-43,-267,0,-302,43,-267);
  stroke(navy,5,-43,-267,0,-302,43,-267,-43,-267);
  stroke(navy,4,0,-301,0,-334);poly(red,0,-333,43,-324,0,-312);
  glow(0,-243,70,"#fff65a");oval(0,-242,13,13,"white");
}
function grandstand(){
  rect(-134,-129,268,129,navy);
  for(let i=-2;i<=2;i++)rect(i*61-4,-180,8,70,navy);
  poly("#ff3859",-148,-159,-123,-193,123,-193,148,-159);
  for(let x=-120;x<=100;x+=43)poly(cream,x,-159,x+6,-193,x+26,-193,x+23,-159);
  rect(-146,-161,292,10,navy);
  const rng=randomStream(29);
  for(let i=0;i<5;i++)for(let j=0;j<19;j++){
    const x=j*14-126,y=-123+19*i+rng()*6;
    oval(x,y-7,5,6,i%2?"#ffb76b":cream);
    oval(x,y+3,7,8,roster[Math.floor(rng()*8)][1]);
  }
  rect(-135,-41,270,41,red);checker(-133,-37,268,33,16,2);
}
function roadside({type,d,x},X,Y,s){
  at(X,Y,s);oval(0,0,64,9,"#36144f55");
  switch(type){
    case "tower":lighthouse();break;
    case "stand":grandstand();break;
    case "palm":palm();break;
    case "hut":{
      rect(-50,-90,100,90,cream,3,navy,4);
      for(let i=-48;i<40;i+=24)rect(i,-89,12,88,roster[d%7][1]);
      rect(-19,-57,38,57,navy);
      poly("#ff4736",-69,-85,0,-146,69,-85);stroke(navy,5,-70,-85,0,-146,70,-85,-70,-85);break;
    }
    case "turn":
      rect(-5,-65,10,65,navy);rect(-56,-110,112,72,gold,6,navy,6);
      at(0,-74,-Math.sign(x),0,1);
      for(let i of [-43,0])poly(navy,i,-27,i+22,-27,i+44,0,i+22,27,i,27,i+22,0);
      end();break;
    case "flag":
      rect(-5,-181,10,181,navy);checker(0,-181,85,51,5,3);break;
    case "cone":
      poly("#ff5015",-21,0,0,-58,21,0);rect(-12,-26,24,9,cream);rect(-24,-7,48,7,navy);
  }end();
}
