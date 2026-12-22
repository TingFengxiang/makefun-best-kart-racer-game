'use strict';
function hotAirBalloon(x,y,s,tint,shadow){
  local(x,y,s);
  line(navy,2,-11,23,-6,42,6,42,11,23);
  box(-7,39,14,10,'#8d4038',2,navy,2);
  curve(tint,'M-10 30 C-66 -19 -14 -55 15 -35 Q55 -15 10 30Z',navy,2);
  curve('#fff1bf','M-6 30 C-35 -9 -15 -42 3 -38 Q-17 -31 -1 30Z');
  curve(shadow,'M5 30 Q24 -11 8 -37 Q43 -17 9 30Z');
  oval(-16,-23,5,3,'#ffffff99');
  box(-10,26,20,6,navy,2);
  done();
}
function paintSky(){
  const yaw=waypoint(hero.d).angle;
  const pan=Math.sin(yaw+2.82);
  box(0,0,1280,294,gradient(0,267,'#7042af','#e25292','#ff8655','#ffce59','#ffeba0'));
  const sx=323-90*pan;
  glow(sx,194,256,'#ffed68ef');
  oval(sx,198,79,79,gradient(117,249,'#ffffe0','#fff797','#ffdd52'));
  for(let i=0;i<4;i++)box(sx-83,191+15*i,166,2+i,'#ffab4d');
  for(let i=0;i<17;i++){
    const x=wrap(noise(i)*1500+pan*80+clock*(2+i%3),1550)-150;
    local(x,21+noise(i+321)*184,.45+noise(i+43));
    const c=i%3?'#ffc47d91':'#ff89a4aa';
    curve(c,'M-99 0 L-42 -5 Q-23 -20 -9 -14 Q9 -39 44 -13 L112 -4 L62 0Z');
    path('#ffe098aa',[-86,6,52,2,81,5]);
    done();
  }
  for(let i=0;i<5;i++){
    const x=sx-88+i*32;
    local(x,143+Math.sin(i*1.6)*26,.55+noise(i)*.62);
    curve(null,'M-10 -3 Q-4 -4 0 1 Q3 -5 10 -6','#61264e',2.6);
    done();
  }
  for(let level=0;level<3;level++){
    const points=[-50,260];
    for(let i=-4;i<=43;i++){
      const x=36*i+pan*(30+level*20);
      const height=(35+noise(i+level*88)*87)*(1-.78*Math.exp(-(((x-sx)/175)**2)));
      points.push(x,254-height*(1-level*.26));
    }
    points.push(1480,260);
    path(['#ec7060','#ac4772','#50336c'][level],points);
  }
  box(0,250,1280,550,gradient(250,438,'#3452a1','#009cc5','#31e9d1','#b5ffdd'));
  for(let i=0;i<150;i++){
    const x=noise(i*15)*1280,y=252+noise(i*34)*149;
    box(x,y,5+noise(i+10)*52,1+(y-250)*.019,'#b5fffc99');
  }
  for(let j=0;j<28;j++){
    const w=noise(j*24)*104+12;
    box(sx-w/2+Math.sin(j*9+clock)*23,252+j*4,w,3,'#fff394');
  }
  hotAirBalloon(946-pan*110-27*(1-cameraBlend),96+63*(1-cameraBlend)+6*Math.sin(clock),1.03,'#ff385c','#a42964');
  hotAirBalloon(823-pan*95-11*(1-cameraBlend),167+4*Math.cos(clock),.62,'#26ebd9','#0969ac');
  hotAirBalloon(196-pan*65,92+6*Math.cos(clock),.65,gold,'#ff5b28');
}
