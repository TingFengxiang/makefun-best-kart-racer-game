let h,depth,foot,roadWidth,camera,curve,gridView;
function setCamera(){
  gridView=phase==="grid"||phase==="title";
  const blend=gridView?0:min(1,timer*.52);
  depth=18+blend*(player.boost?0:3);
  h=234+blend*24;foot=732-blend*42;roadWidth=740-blend*65;
  camera=blend*player.x+(phase==="results" ? .38:0);
  curve=0;
  for(let i=0;i<60;i+=10)curve+=bend(player.d+i)*blend/6;
}
function project(z,x=0){
  const s=depth/(depth+z);
  return {x:640+s*((x-camera)*roadWidth+curve*min(z,210)**2*.195),y:h+(foot-h)*s,s};
}
function paintRoad(){
  const edge=(p,t)=>p.x+p.s*t*roadWidth;
  const top=player.d+272;
  let a=project(274);
  for(let d=Math.ceil(top);d>player.d-9;d--){
    const b=project(d-player.d);
    const strip=(l,r,c)=>poly(c,edge(a,l),Math.floor(a.y),edge(a,r),Math.floor(a.y),edge(b,r),Math.ceil(b.y),edge(b,l),Math.ceil(b.y));
    const light=mod(d,12)<6;
    strip(-1.91,18,light?"#ffc46b":"#ffdd80");
    strip(-1.93,-1.86,cream);
    strip(-1.24,18,light?"#59c841":"#85dc37");
    strip(-1.46,-1.24,light?"#98ef42":"#c0f050");
    strip(-1.11,1.11,mod(d,6)<3?"#ff2944":"#fff9e8");
    strip(-1,1,light?"#636088":"#59587c");
    for(const side of [-1,1]){
      strip(.966*side,side,cream);strip(.91*side,.966*side,"#383957");
      if(mod(d,8)<4)strip(.58*side,.594*side,"#f5efdaec");
      if(mod(d,9)<5)strip(side*.37,side*.4,"#23244130");
    }
    if(mod(d,8)<4)strip(-.013,.013,"#fff5e1");
    if(mod(d+2,lengthOfLap)<4){
      for(let i=0;i<16;i++)strip(i/8-1,(i+1)/8-1,(i+d)%2?cream:navy);
    }
    a=b;
  }
  for(const pad of pads){
    const z=gap(pad.d,player.d);if(z< -5||z>160)continue;
    const p=project(z,pad.x);at(p.x,p.y,p.s);
    rect(-142,-56,284,112,"#ff4422",6,cream,5);
    for(let i of [-26,10,45])poly(gold,-131,i,-131,i-18,0,i-39,131,i-18,131,i,0,i-21);
    end();
  }
  if(gridView)for(const k of racers){
    let p=project(k.d-player.d,k.x);at(p.x,p.y,p.s);
    stroke(cream,6,-153,-15,-159,15,159,15,153,-15);end();
  }
}
function finishGantry(p){
  const span=roadWidth*p.s+34,base=p.y,top=base-span*.82;
  if(span>1450)return;
  at(p.x,top,span/260);
  for(let side of [-1,1]){
    at(260*side,0,1);
    rect(-18,0,36,214,navy,4);
    rect(-12,0,24,212,"#fa304b");
    for(let j=0;j<5;j++)poly(gold,-12,j*36+15,12,j*36+4,12,j*36+20,-12,j*36+31);
    rect(-27,175,54,39,navy,4);checker(-23,181,46,29,4,3);end();
  }
  rect(-286,-13,572,65,navy,8);checker(-279,-6,558,50,34,3);
  if(!gridView){rect(-114,-16,228,68,red,8,navy,6);label("FINISH",0,16,57,cream,5)}
  end();
}
function drawWorld(){
  setCamera();sunset(h);paintRoad();
  const list=[];
  function enqueue(obj,type){
    const z=gap(obj.d,player.d);
    if(z< -5||z>220)return;
    const p=project(z,obj.x);
    if(abs(p.x-640)<640+(obj.type==="turn"?12:350)*p.s||type==="gate")list.push({obj,type,z,p});
  }
  for(const o of scenery)enqueue(o,"prop");
  for(const o of crates)if(!o.cool)enqueue(o,"crate");
  for(const b of bombs)enqueue(b,"bomb");
  enqueue({d:0,x:0},"gate");
  for(const k of racers)if(k!==player&&!k.done)enqueue(k,"kart");
  list.sort((a,b)=>b.z-a.z);
  for(const {obj,type,p} of list){
    const {x,y,s}=p;
    if(type==="prop")roadside(obj,x,y,s*(obj.type==="tower"?2.65:obj.type==="stand"?1.55:1.52));
    if(type==="gate")finishGantry(p);
    if(type==="crate")drawCrate(x,y,s,obj.x);
    if(type==="bomb")drawItemIcon(2,x,y-s*28,s*.8);
    if(type==="kart")drawKart(obj,x,y,s*(gridView?1.03+.19*(1-s):1.06));
  }
  for(const b of bursts){
    const p=project(max(-5,gap(b.d,player.d)),b.x);
    for(let i=0;i<25;i++)star(p.x+cos(i*4)*b.t*230,p.y-60-b.t*(280+i*4)+sin(i)*b.t*120,10*(1-b.t),b.color==="confetti"?roster[i%8][1]:b.color,4);
  }
  if(player.boost)boostStreaks();
  const p=project(0,player.x);
  drawKart(player,p.x,p.y,gridView?1.05:1.19);
}
function boostStreaks(){
  const rng=randomStream(73);
  for(let i=0;i<60;i++){
    const x=(rng()-.5)*1630,y=rng()*940-300,f=.6+mod(visualTime*2+rng(),.7);
    if(hypot(x,y)<510)continue;
    stroke(i%3?"#fffec4a0":"#26fff595",2+rng()*6,640+x*f,h+y*f,640+x*(f+.19),h+y*(f+.19));
  }
}
