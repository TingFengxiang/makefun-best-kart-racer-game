'use strict';
function cupLogo(x,y,s){
  local(x,y,s,-.038);
  for(const side of [-1,1]){
    local(0,0);pen.scale(side,1);
    path(navy,[65,-12,335,-12,278,48,99,70],navy,8);
    path('#ff354b',[80,12,309,12,248,53,108,73],navy,5);
    local(135,22);
    pen.transform(1,-.11,-.48,1,0,0);
    checks(0,0,9,3,13);
    done();
    path(gold,[238,62,284,48,262,63,177,74]);
    star(321,-39,17,gold,4,.24,navy,4);
    done();
  }
  const top=gradient(-68,4,'#ffffff','#fff8d7','#ffdb52','#ff9121');
  type('EMBER COAST',0,12,81,'#e83442','center',21,navy,1.02,.23);
  type('EMBER COAST',0,5,81,top,'center',13,navy,1.02,.23);
  plate(-157,22,314,56,navy,navy,6);
  type('KART CUP',-2,67,49,mint,'center',2,navy,1.13,.2);
  star(-162,48,13,gold,5,.52,navy,3);
  star(161,43,13,gold,5,.52,navy,3);
  star(-232,-50,12,milk,4,.25);
  done();
}
function playButton(x,y,label,action){
  plate(x-184,y-33,368,80,navy,navy,5,21);
  plate(x-184,y-40,368,77,gold,milk,4,21);
  type(label,x-14,y+11,37,navy);
  path(navy,[x+117,y-15,x+137,y,x+117,y+15]);
  hitArea(action,x-185,y-42,370,86);
}
function openingScreen(){
  box(0,0,1280,800,gradient(0,800,'#25103422','#25103400','#15102e9c'));
  cupLogo(640,132,1.52);
  plate(444,272,392,55,navy,milk,3);
  type('3 LAPS  -  8 RACERS',640,310,30,milk);
  playButton(640,474,'START RACE','start');
  type('OR PRESS ENTER',640,560,23,milk,'center',6);
  box(69,613,1142,151,'#13112df5',22,milk,3);
  type('WASD / ARROWS   DRIVE   •   SHIFT / SPACE   DRIFT   •   E / CTRL / CLICK   ITEM',640,659,24,gold);
  type('Hold either side to drive   •   Drag up to drift or down to brake   •   Tap the item slot to use',640,701,21,milk);
  type('P / ESC   PAUSE          M   SOUND          R   RESTART',640,740,22,mint);
}
function pauseMenu(){
  box(0,0,1280,800,'#120e2e9e');
  box(349,213,582,370,navy,27,milk,4);
  type('PAUSED',640,321,77,milk);
  type('P / ESC   RESUME       R   RESTART',640,377,24,mint);
  playButton(640,479,'RESUME','pause');
}
function podiumBoard(){
  confettiRain();
  local(694,25);
  box(0,0,557,749,'#110e2bf5',27,milk,4);
  checks(26,22,6,3,14);
  checks(447,22,6,3,14);
  type('CUP RESULTS',278,57,35,milk);
  const pos=order.indexOf(hero)+1;
  type(pos+(['ST','ND','RD'][pos-1]||'TH')+' PLACE',279,154,76,gold,'center',2,navy,1.03);
  type('TOTAL TIME',145,200,20,mint);type('BEST LAP',411,200,20,mint);
  type(stamp(raceTime),145,237,33,milk);
  type(stamp(hero.best),411,237,33,milk);
  for(const [i,k] of order.entries()){
    const y=257+i*46,ink=k===hero?navy:milk;
    plate(32,y,493,41,k===hero?mint:i%2?'#372956':'#292044',null,0,9);
    type(i+1,66,y+30,27,k===hero?navy:gold);
    helmetDot(k,112,y+21,1.35);
    type(k.name,150,y+30,25,ink,'left');
    const time=k.finished?stamp(k.finished):'+'+Math.ceil(finishDistance-k.d)+' m';
    type(time,491,y+30,24,ink,'right');
  }
  done();
  playButton(974,710,'RACE AGAIN','restart');
}
