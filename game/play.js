'use strict';
function sizeCanvas(){
  const density=Math.min(2,devicePixelRatio||1);
  surface.width=Math.round(innerWidth*density);
  surface.height=Math.round(innerHeight*density);
  paintFrame();
}
function paintFrame(){
  pen.setTransform(surface.width/1280,0,0,surface.height/800,0,0);
  pen.lineJoin='round';pen.lineCap='round';
  buttons.length=0;
  local(shake*9*Math.sin(clock*110),shake*9*Math.cos(clock*99));
  aimChaseCamera();
  paintSky();
  paintCoastRoad();
  stageTrackside();
  speedStreaks();
  done();
  if(mode==='title')openingScreen();
  else if(mode==='results')podiumBoard();
  else{
    raceDisplay();
    if(mode==='pause'){buttons.length=0;pauseMenu();}
  }
}
let frameStart=performance.now();
function animate(now){
  let elapsed=clamp((now-frameStart)/1000,0,.1);
  frameStart=now;
  while(elapsed>0){
    const dt=Math.min(1/100,elapsed);
    stepCup(dt);elapsed-=dt;
  }
  enginePitch(hero.v,mode==='race');
  paintFrame();
  requestAnimationFrame(animate);
}
newCup(true);
if(frozen)photoGrid();
sizeCanvas();
window.addEventListener('resize',sizeCanvas);
if(!frozen)requestAnimationFrame(animate);
