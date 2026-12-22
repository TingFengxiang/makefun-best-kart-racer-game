const roster=[
  ["SOL","#ff324a","#9b103a"],["PIP","#ffcd14","#db5910"],
  ["ZIA","#a36aff","#5322ab"],["KIP","#92f728","#298523"],
  ["RIO","#2885ff","#1933bb"],["LULU","#ff4cbd","#a90c62"],
  ["ASH","#ff7718","#c33516"],["YOU","#00f2da","#007d91"]
];
function startingGrid(){
  return roster.map(([name,color,dark],id)=>({
    id,name,color,dark,d:[-24,-39,-48.5,-55][id>>1]-(id%2)*.6,
    x:(id%2?1:-1)*(.43-(id>>1)*.033),v:0,lateral:0,steer:0,spin:0,bump:0,
    pad:0,boost:0,shield:false,magnet:0,item:-1,drift:0,charge:0,
    pace:48.9-id*1.15,change:1+rand()*3,lane:0,aiBoost:6+rand()*15,
    checkpoint:1,lap:1,last:0,best:Infinity,done:0
  }));
}
function drive(dt){
  const k=player,a=controls(),speed=abs(k.v),turn=bend(k.d);
  const off=abs(k.x)>1,drifting=a.drift&&abs(a.steer)>.18&&k.v>20&&!off;
  if(drifting){
    k.drift=Math.sign(a.steer);k.charge=min(1.8,k.charge+dt);
  }else if(k.drift){
    if(k.charge>.48&&!off&&k.v>18){
      boost(k,.36+.6*k.charge);flash("MINI TURBO!",.72);
    }
    k.drift=k.charge=0;
  }
  const limit=off?22:k.boost>0?66:49-(drifting?2:0);
  const target=a.brake?(k.v>0?0:-13):a.gas?limit:0;
  const power=a.brake?38:k.v>limit?off?45:22:!a.gas?9:k.boost>0?46:17;
  k.v+=clamp(target-k.v,-power*dt,power*dt);
  const grip=clamp(speed/12,0,1)*(2.16-speed*.012);
  const push=turn*(k.v/49)**2*(drifting ? .55:.94);
  let goal=a.steer*grip*(drifting?1.14:1)*Math.sign(k.v)-push;
  if(k.magnet>0)goal=(racingLine(k.d)-k.x)*4+a.steer*.56;
  k.steer+=(a.steer-k.steer)*min(1,dt*10);
  k.lateral+=(goal-k.lateral)*min(1,dt*(drifting?5:10));
  if(off&&speed>6)shake=max(shake,3);
}
function followRacingLine(k,dt){
  const road=bend(k.d+20);
  if((k.change-=dt)<0){k.change=1.5+rand()*2.9;k.lane=rand()*.94-.47}
  let aim=racingLine(k.d)+k.lane;
  for(const other of racers){
    const delta=gap(other.d,k.d);
    if(other!==k&&delta>0&&delta<13&&abs(k.x-other.x)<.36){
      aim=other.x+(k.x>other.x ? .44:-.44);
      if(abs(aim)>.93)aim=other.x-Math.sign(aim)*.46;
    }
  }
  if((k.aiBoost-=dt)<0){boost(k,1.08);k.aiBoost=12+rand()*13}
  k.steer=clamp((aim-k.x)*2+road*.5,-1,1);
  k.lateral+=(clamp((clamp(aim,-.86,.86)-k.x)*2,-1,1)-k.lateral)*dt*5;
  const catchUp=clamp((player.d-k.d)/135,-1.6,1.6);
  const target=k.spin?6:k.pace+catchUp-abs(road)*4+(k.boost>0?14:0);
  k.v+=clamp(target-k.v,-19*dt,dt*(k.boost>0?29:12));
}
function resolveKartBumps(){
  for(let i=0;i<8;i++)for(let j=0;j<i;j++){
    const a=racers[i],b=racers[j];
    if(a.done||b.done||a.bump||b.bump||abs(gap(a.d,b.d))>2.9||abs(a.x-b.x)>.285)continue;
    const sign=a.x>b.x?1:-1;
    for(const k of [a,b]){
      k.bump=.43;
      if(k.shield){k.shield=false;burst(k.x,k.d,mint);continue}
      k.lateral=(k===a?sign:-sign)*2.5;
      k.v*=k.boost ? .92:.78;
    }
    if(a===player){shake=7;sound("bump")}
  }
}
