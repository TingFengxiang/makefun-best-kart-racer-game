let racers,player,order,rand,itemRoll,phase,paused,timer,visualTime,countdown,shake,message,messageTime;
function resetRace(mode="grid"){
  rand=randomStream(512);itemRoll=randomStream(472);racers=startingGrid();player=racers[7];order=racers.slice();
  phase=mode;paused=false;timer=visualTime=messageTime=shake=0;countdown=3;
  bombs=[];bursts=[];crates.forEach(c=>c.cool=0);
  if(mode==="grid")sound("count");
}
function flash(str,seconds){message=str;messageTime=seconds}
function rankRacers(){
  order=racers.slice().sort((a,b)=>a.done&&b.done?a.done-b.done:a.done?-1:b.done?1:b.d-a.d);
}
function crossCheckpoints(k){
  if(k.d<k.checkpoint*lengthOfLap/4)return;
  if(k.checkpoint++%4!==0)return;
  k.best=min(k.best,timer-k.last);k.last=timer;
  if(k.lap===laps){
    k.done=timer;k.d=finish;
    if(k===player){phase="results";sound("finish")}
  }else{
    k.lap++;
    if(k===player){flash(k.lap===3?"FINAL LAP!":"LAP 2",2);sound("lap")}
  }
}
function stepRace(dt){
  if(paused)return;
  visualTime+=dt;
  if(phase==="grid"){
    const old=Math.ceil(countdown);
    countdown-=dt;
    if(countdown<=0){phase="racing";sound("go");flash("GO!",.88)}
    else if(Math.ceil(countdown)!==old)sound("count");
    return;
  }
  if(phase!=="racing")return;
  timer+=dt;messageTime-=dt;shake=max(0,shake-dt*26);
  tickItems(dt);
  for(const k of racers){
    if(k.done)continue;
    for(const key of ["boost","spin","bump","magnet","pad"])k[key]=max(0,k[key]-dt);
    if(k===player)drive(dt);else followRacingLine(k,dt);
    k.x=clamp(k.x+k.lateral*dt,-1.38,1.38);
    k.d+=k.v*dt;
    checkCratesAndPads(k);crossCheckpoints(k);
  }
  resolveKartBumps();rankRacers();
}
// Frozen examples use the same camera, scenery, HUD and sprites as play.
function composeShot(name){
  resetRace();countdown=1.69;visualTime=5.27;
  if(name==="grid")return;
  const won=name==="finish",hot=name==="item";
  phase=won?"results":"racing";
  timer=won?122.423:hot?109.684:66.526;
  const d=won?finish:hot?5424:3182;
  const dz=won?[-10,-19,-32,-68,-98,-125,-185]:[29,15,6,-23,-52,-96,-159];
  const xs=hot?[.23,.58,-.52]:[-.31,.44,-.42];
  racers.forEach((k,i)=>{
    k.d=d+(dz[i]||0);k.x=xs[i]??k.x;k.lap=hot||won?3:2;k.v=45;
    k.best=39.126;k.last=k.lap===3?83.297:42.218;
  });
  Object.assign(player,{x:hot ? .06:.12,v:hot?65:48,item:hot?0:1,done:won?timer:0});
  if(hot)Object.assign(player,{boost:1.4,drift:-1,charge:1.33,steer:-.92});
  rankRacers();
}
