const keys=new Set();
let pointerDrive=false,mouseTurn=0,pressed=false;
function controls(){
  const key=(...codes)=>codes.some(c=>keys.has(c));
  return {gas:pointerDrive||pressed||key("ArrowUp","KeyW"),brake:key("ArrowDown","KeyS"),
    steer:pointerDrive||pressed?mouseTurn:Number(key("ArrowRight","KeyD"))-Number(key("ArrowLeft","KeyA")),
    drift:key("ShiftLeft","ShiftRight","Space")||pressed&&abs(mouseTurn)>.45};
}
function togglePause(){
  if(phase==="grid"||phase==="racing")paused=!paused;
  pressed=false;
}
function startRace(mouse){
  pointerDrive=mouse;pressed=false;mouseTurn=0;keys.clear();resetRace();
}
window.addEventListener("keydown",e=>{
  if(shot)return;
  startAudio();const code=e.code;
  if(code.startsWith("Arrow")||code==="Space")e.preventDefault();
  if(e.repeat)return;
  keys.add(code);
  if(/^(Arrow|Key[WASD])/.test(code))pointerDrive=false;
  if(code==="KeyR")startRace(false);
  if(code==="Enter"){
    if(paused)togglePause();
    else if(phase==="title"||phase==="results")startRace(false);
  }
  if(code==="KeyP"||code==="Escape")togglePause();
  if(code==="KeyM")muted=!muted;
  if(code==="KeyE"||code.startsWith("Control"))useItem();
});
window.addEventListener("keyup",e=>keys.delete(e.code));
window.addEventListener("blur",()=>{
  keys.clear();if(!paused&&!shot)togglePause();
});
function aimPointer(e){
  const x=e.clientX*1280/innerWidth-640;
  mouseTurn=Math.sign(x)*clamp((abs(x)-49)/385,0,1);
}
canvas.addEventListener("pointermove",e=>{
  if(!shot&&!paused&&(pointerDrive||pressed))aimPointer(e);
});
canvas.addEventListener("pointerdown",e=>{
  if(shot)return;startAudio();
  const x=e.clientX*1280/innerWidth,y=e.clientY*800/innerHeight;
  if(phase==="title"||phase==="results"){startRace(true);return}
  if((gridView?y>720:y<70)&&x>540&&x<740){
    if(x<607)togglePause();else if(x<675)muted=!muted;else startRace(true);
    return;
  }
  if(paused){togglePause();return}
  if(x>1060&&y>320&&y<550){useItem();return}
  if(player.item>=0)useItem();
  pressed=true;aimPointer(e);
  if(e.pointerType==="touch")pointerDrive=true;
});
window.addEventListener("pointerup",()=>pressed=false);
window.addEventListener("pointercancel",()=>pressed=false);
