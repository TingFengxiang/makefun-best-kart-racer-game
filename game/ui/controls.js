'use strict';
const down=new Set();
let pointer=null;
function clearPointers(){pointer=null;}
const held=(...codes)=>codes.some(c=>down.has(c));
const braking=()=>held('ArrowDown','KeyS')||(pointer&&pointer.y>pointer.start+70);
const accelerating=()=>held('ArrowUp','KeyW')||!!pointer;
const driftHeld=()=>held('ShiftLeft','ShiftRight','Space')||(pointer&&pointer.y<pointer.start-65);
function readSteering(){
  const value=Number(held('ArrowRight','KeyD'))-Number(held('ArrowLeft','KeyA'));
  if(value||!pointer)return value;
  const dx=pointer.x-640;
  return clamp(Math.sign(dx)*Math.max(0,Math.abs(dx)-50)/350,-1,1);
}
function command(action){
  startAudio();
  if(action==='mute')muted=!muted;
  if(action==='pause')togglePause();
  if(action==='restart'||action==='start')newCup();
  if(action==='item')usePickup();
}
window.addEventListener('keydown',event=>{
  if(event.metaKey||event.altKey)return;
  const code=event.code;
  if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space','Enter','ControlLeft','ControlRight'].includes(code))event.preventDefault();
  if(event.repeat)return;
  startAudio();
  down.add(code);
  if(code==='Enter'){
    if(mode==='title'||mode==='results')newCup();
    else if(mode==='pause')togglePause();
  }
  if(code==='KeyP'||code==='Escape')togglePause();
  if(code==='KeyM')command('mute');
  if(code==='KeyR')newCup();
  if(['KeyE','ControlLeft','ControlRight'].includes(code))usePickup();
});
window.addEventListener('keyup',event=>down.delete(event.code));
function canvasPoint(e){
  return {x:e.clientX*1280/innerWidth,y:e.clientY*800/innerHeight};
}
surface.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  startAudio();
  const {x,y}=canvasPoint(e);
  const target=buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
  if(target){command(target.action);return;}
  if(mode==='race'||mode==='lights'){
    surface.setPointerCapture(e.pointerId);
    pointer={x,y,start:y,id:e.pointerId,time:performance.now()};
  }
});
surface.addEventListener('pointermove',e=>{
  if(pointer&&pointer.id===e.pointerId)Object.assign(pointer,canvasPoint(e));
});
surface.addEventListener('pointerup',e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  if(performance.now()-pointer.time<230)usePickup();
  clearPointers();
});
surface.addEventListener('pointercancel',clearPointers);
window.addEventListener('blur',()=>{
  down.clear();clearPointers();
  if(mode==='race'||mode==='lights')togglePause();
});
