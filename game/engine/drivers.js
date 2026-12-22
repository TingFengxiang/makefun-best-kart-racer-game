'use strict';
const competitors=[
  ['BLAZE','#ff3449','#991139'],['ZIGGY','#ffcf12','#e16b0b'],
  ['LUNA','#a870ff','#5527b5'],['REEF','#339dff','#243dc9'],
  ['POPPY','#ff53af','#c91074'],['JET','#97ef26','#3d9619'],
  ['MANGO','#ff8127','#c22e18'],['YOU','#00e5cf','#00798c']
];
function lineUp([name,paint,shade],id){
  return {id,name,paint,shade,d:[-11.2,-20,-25.7,-30][id>>1]-.04*(id%2),
    x:id%2?.413:-.413,v:0,swerve:0,kick:0,boost:0,drift:0,side:0,
    spin:0,pad:0,immunity:0,magnet:0,item:-1,flash:0,shield:false,
    finished:0,nextGate:0,laps:0,split:0,best:Infinity,nextBurst:6+id*2.1};
}
function drivePlayer(dt){
  const k=hero, turn=bend(k.d), steer=readSteering();
  const speed=clamp(k.v/48,0,1);
  const sliding=driftHeld()&&Math.abs(steer)>.12&&k.v>17&&Math.abs(k.x)<1.06;
  if(sliding){
    k.side=Math.sign(steer);k.drift=Math.min(2,k.drift+dt);
  }else if(k.drift>0){
    if(k.drift>.43)turbo(k,.38+k.drift*.61);
    k.drift=0;
  }
  const dirt=Math.abs(k.x)>1;
  const limit=dirt?21:k.boost>0?67:k.magnet>0?57:48;
  if(braking()) k.v=Math.max(-13,k.v-(k.v>0?43:13)*dt);
  else if(accelerating()||k.boost>0||k.magnet>0){
    if(k.v<limit)k.v=Math.min(limit,k.v+dt*(k.boost>0?46:19-speed*7));
  }else k.v=Math.sign(k.v)*Math.max(0,Math.abs(k.v)-dt*9);
  if(k.v>limit) k.v=Math.max(limit,k.v-(dirt?39:19)*dt);
  const grip=(2.66-.86*speed)*(sliding?1.18:1)*clamp(k.v/11,-1,1);
  k.swerve=mix(k.swerve,steer*grip,dt*(sliding?5:9));
  let motion=k.swerve-turn*speed*speed*(sliding?.85:1.34);
  if(k.magnet>0)motion=motion*.23+(racingLine(k.d)-k.x)*5;
  k.x+=motion*dt;
  if(dirt&&k.v>15)shake=Math.max(shake,.18);
}
function driveOpponent(k,dt){
  const turn=bend(k.d);
  const catchup=clamp((hero.d-k.d)*.011,-1.8,2);
  const pace=44.9-k.id*.92+catchup-4.8*Math.abs(turn)+Math.sin(k.id*5+raceTime*.7)*1.35;
  if(raceTime>=k.nextBurst){
    turbo(k,.85);k.nextBurst+=10+noise(k.id+raceTime)*10;
  }
  const goal=k.spin>0?8:Math.abs(k.x)>1?24:k.boost>0?58:pace;
  k.v+=clamp(goal-k.v,-28*dt,dt*(k.boost>0?36:13.4-k.id*.33));
  const offset=.31*Math.sin(k.id*2.4+k.d*.017)+.18*Math.cos(raceTime*.8+k.id);
  let lane=racingLine(k.d)+offset;
  for(const other of racers){
    const gap=relativeDistance(other.d,k.d);
    if(gap>0&&gap<10&&Math.abs(other.x-lane)<.38){
      const sign=other.x>.41?-1:other.x<-.41?1:k.x>=other.x?1:-1;
      lane=other.x+sign*.47;
    }
  }
  k.swerve=clamp((clamp(lane,-.81,.81)-k.x)*2.3,-1.26,1.26);
  if(k.spin<=0)k.x+=k.swerve*dt*clamp(k.v/20,0,1);
}
function bumpKarts(a,b){
  if(a.finished||b.finished||a.immunity>0||b.immunity>0)return;
  const dz=relativeDistance(a.d,b.d);
  if(Math.abs(dz)>2.85||Math.abs(a.x-b.x)>.327)return;
  const push=a.x>b.x?1:-1;
  for(const k of [a,b]){
    k.immunity=.38;
    if(k.shield){k.shield=false;burst(k.d,k.x);continue;}
    k.kick=push*(k===a?1:-1)*2.45;
    k.v*=((k===a?dz:-dz)<0?.76:.94);
  }
  if(a===hero||b===hero){
    shake=.36;note(155,29,.18,0,'triangle');
  }
}
