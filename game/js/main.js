const shot=new URLSearchParams(location.search).get("shot");
g.lineJoin=g.lineCap="round";
function renderFrame(){
  at(shake*sin(timer*92),shake*cos(timer*115));
  drawWorld();end();drawHUD();
}
let previous=0,accumulator=0;
function animate(ms){
  accumulator+=min(.1,(ms-previous)/1000);
  previous=ms;
  while(accumulator>=1/120){stepRace(1/120);accumulator-=1/120}
  engineHum();renderFrame();requestAnimationFrame(animate);
}
if(shot){
  composeShot(shot);renderFrame();
}else{
  resetRace("title");renderFrame();requestAnimationFrame(animate);
}
