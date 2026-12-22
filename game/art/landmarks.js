'use strict';
function palm(){
  path('#ad533e',[-14,0,0,-62,3,-113,-10,-171,1,-173,19,-118,21,-64,12,0],navy,3);
  for(let i=0;i<9;i++){
    const y=-11-17*i,x=11*Math.sin(-y/51);
    path('#67304a',[x-10,y-6,x+10,y-2,x+9,y+4]);
    line('#ff9860',3,x-8,y-8,x-6,y-14);
  }
  local(-4,-161);
  for(let i=0;i<9;i++){
    const sign=i%2?1:-1;
    local(0,0,1);
    pen.scale(sign,1);pen.rotate(-1.19+Math.floor(i/2)*.51);
    pen.scale(.77+noise(i)*.46,1);
    curve(i%3===0?'#006056':'#00886c','M0 0 Q56 -61 123 18 L92 3 L95 12 L68 1 L72 10 L50 2 L52 9Z','#14243b',2.7);
    curve(i%3===0?'#54c947':'#9ce637','M0 0 Q49 -56 117 13 Q47 -25 0 1Z');
    done();
  }
  oval(-6,4,10,9,'#763249',navy,2);oval(8,7,8,8,'#f18a36',navy,2);
  done();
}
function lightTower(){
  path(milk,[-42,0,-22,-168,22,-168,42,0],navy,4);
  path('#ec3845',[-36,-40,-32,-78,32,-78,36,-40]);
  path('#ec3845',[-28,-115,-24,-145,24,-145,28,-115]);
  path('#57276155',[6,-169,22,-169,41,0,12,0]);
  box(-38,-172,76,13,navy,3);
  box(-23,-208,46,38,'#ffea49',3,navy,6);
  line(navy,4,0,-214,0,-244);
  path('#ff455d',[-33,-208,0,-235,33,-208],navy,4);
  for(const y of [-136,-100,-63,-24])box(-6,y,12,18,navy,5);
  glow(0,-191,55,'#fff989');
  star(0,-191,26,milk,4,.25);
  for(let j=-3;j<=3;j++)line(navy,2,j*12,-170,j*12,-184);
  line(navy,3,-36,-184,36,-184);
}
function cabana(seed){
  const trim=['#ff5164','#00ded3','#ffa72c'][seed%3];
  box(-60,-70,120,70,trim,1,navy,4);
  for(let j=-5;j<=5;j++)box(j*10,-62,3,61,'#ffffff33');
  box(-32,-53,33,53,navy,2,milk,4);box(12,-48,29,22,navy,1,milk,4);
  path(milk,[-77,-60,-53,-98,53,-98,77,-60],navy,4);
  for(let i=-3;i<=3;i+=2)path(trim,[i*20-11,-62,i*14-7,-96,i*14+7,-96,i*20+11,-62]);
}
function bleachers(seed){
  box(-120,-116,240,116,'#392451',2,navy,4);
  for(let r=0;r<5;r++){
    const y=-102+r*19;
    box(-119,y+4,238,6,'#784576');
    for(let c=0;c<18;c++){
      const j=r*18+c+seed;
      const x=-111+c*13+noise(j)*5;
      box(x,y,10,9,[gold,mint,'#ff4369','#a883ff',milk][j%5],3);
      oval(x+5,y-2-noise(j)*5,4.2,5,j%3?'#ffc187':'#b05b43');
    }
  }
  box(-125,-25,250,25,'#dc2451',0,navy,3);
  checks(-124,-23,6,2,10);checks(64,-23,6,2,10);
  type('KART CUP',0,-6,17,milk);
  path('#ff3d50',[-135,-115,-118,-142,116,-142,135,-115],navy,4);
  box(-135,-120,270,6,milk);
  for(let i=-2;i<=2;i++){
    line(navy,3,i*50,-141,i*50,-182);
    path(i%2?gold:mint,[i*50,-182,i*50+34,-174,i*50,-164],navy,2);
  }
}
function turnBoard(side){
  box(-7,-60,14,60,navy);
  box(-61,-93,122,60,gold,5,navy,5);
  for(let i=-1;i<2;i++){
    const x=i*34;
    path(navy,[x-side*17,-86,x,-86,x+side*18,-63,x,-40,x-side*17,-40,x,-63]);
  }
}
function raceCone(){
  path('#ff5926',[-12,0,-3,-34,3,-34,12,0],navy,2);
  path(milk,[-8,-10,-6,-17,6,-17,8,-10]);box(-15,-4,30,5,navy,2);
}
function pennant(tint){
  line(navy,4,0,0,0,-140);
  path(tint,[0,-140,38,-131,38,-31,0,-45],navy,3);
  checks(1,-134,4,3,9);
  local(12,-95,1,Math.PI/2);type('CUP',22,0,20,milk,'center',3);done();
}
function startBridge(distance){
  const ready=mode==='lights'||mode==='title'||(mode==='pause'&&beforePause==='lights');
  const start=hero.d<100&&hero.laps===0;
  for(const dir of [-1,1]){
    local(0,0);pen.scale(dir,1);
    box(235,-189,27,190,'#3d2c56',4,navy,5);
    box(236,-162,8,156,'#a1769e');
    box(227,-38,43,39,'#e92e4e',4,navy,4);
    checks(233,-150,3,10,10);
    line(navy,4,247,-191,247,-256);
    path('#ff3a4d',[248,-254,300,-242,248,-226],navy,3);
    done();
  }
  box(-282,-230,564,78,navy,10,milk,4);
  box(-278,-226,556,70,'#ed3151',7);
  for(const side of [-1,1])checks(side*208-64,-223,8,4,16);
  type(start?'START':'FINISH',0,-170,57,milk,'center',7,navy,mode==='results'?.99:1.18);
  if(ready){
    box(-100,-157,200,65,navy,24,milk,3);
    for(let i=0;i<3;i++){
      const lit=i<=3-Math.ceil(countIn),x=(i-1)*60;
      oval(x,-125,24,24,lit?'#ff2c33':'#632039','#352241',4);
      if(lit){glow(x,-125,41,'#ff1934cc');oval(x,-125,17,17,'#ff4442','#ff915c',2);}
      oval(x-5,-132,8,4,lit?'#fff6d3':'#9c4653');
    }
  }
}
