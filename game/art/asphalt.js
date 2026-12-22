'use strict';
let road, camera;
const horizon=267;
function aimChaseCamera(){
  const a=cameraBlend;
  camera={depth:mix(9.4,10.6,a),height:mix(485,442,a),
    width:mix(696,648,a)-(hero.boost>0?37:0),
    lateral:hero.x*a,center:mode==='results'?343:640};
  road=[];
  let shift=0,slope=0;
  for(let z=-5;z<=240;z++){
    if(z>0){
      slope+=bend(hero.d+z)*.004;
      shift+=slope;
    }
    const f=camera.depth/(camera.depth+z), w=camera.width*f;
    road.push({y:horizon+camera.height*f,w,f,
      x:camera.center-camera.lateral*w+clamp(shift*w,-850,850)});
  }
}
function project(z,lane=0){
  const p=clamp(z+5,0,244.99), j=Math.floor(p), a=road[j], b=road[j+1];
  const w=mix(a.w,b.w,p-j);
  return {x:mix(a.x,b.x,p-j)+lane*w,y:mix(a.y,b.y,p-j),w,f:mix(a.f,b.f,p-j)};
}
function stripe(a,b,l,r,color){
  const bottom=Math.ceil(a.y),topEdge=Math.floor(b.y);
  path(color,[a.x+a.w*l,bottom,a.x+a.w*r,bottom,b.x+b.w*r,topEdge,b.x+b.w*l,topEdge]);
}
function paintCoastRoad(){
  for(let z=239;z>=-4;z--){
    const near=road[z+5],far=road[z+6], dist=hero.d+z;
    if(far.y>803)continue;
    const odd=wrap(Math.floor(dist/3),2);
    stripe(near,far,-1.86,2.4,odd?'#ffe08d':'#ffda79');
    stripe(near,far,-1.42,1.65,odd?'#7fcb39':'#8ed732');
    stripe(near,far,-1.18,1.18,odd?'#b9ec47':'#afe143');
    stripe(near,far,-1.086,1.086,odd?'#ff3544':'#fffce4');
    stripe(near,far,-1.005,1.005,odd?'#45405e':'#484261');
    stripe(near,far,-.81,.81,odd?'#514b6b':'#534d6e');
    stripe(near,far,-.99,-.973,milk);stripe(near,far,.973,.99,milk);
    if(wrap(Math.floor(dist),8)<4){
      for(const l of [-.322,.322])stripe(near,far,l-.008,l+.008,'#fffadaad');
    }
    for(const side of [-1,1]){
      const l=1.13*side;
      const x1=near.x+near.w*l,x2=far.x+far.w*l;
      const h1=near.w*.093,h2=far.w*.093;
      const red=wrap(Math.floor(dist/4),2);
      path(red?'#ed284a':milk,[x1,near.y+1,x2,far.y-1,x2,far.y-h2,x1,near.y-h1]);
      line(red?'#ff9a67':'#fff5c4',Math.max(1,h1*.16),x1,near.y-h1,x2,far.y-h2);
      line('#3a224c',Math.max(1,h1*.18),x1,near.y,x2,far.y);
    }
  }
  for(let i=0;i<175;i++){
    const z=wrap(noise(i+900)*64-hero.d,64)-1;
    const p=project(z,noise(i+180)*1.89-.94);
    box(p.x,p.y,3*p.f,p.f*2,'#a8a0ba55');
  }
  const lineZ=relativeDistance(0,hero.d);
  if(lineZ>-5&&lineZ<214){
    for(let j=0;j<4;j++){
      const a=project(lineZ-1.6+.8*j), b=project(lineZ-.8+.8*j);
      for(let i=-12;i<12;i++)stripe(a,b,i/12,(i+1)/12,(i+j)%2?milk:navy);
    }
    for(const k of competitors.map(lineUp)){
      const z=lineZ+k.d;
      if(z<-3)continue;
      const a=project(z-.42), b=project(z+1.8);
      stripe(a,b,k.x-.21,k.x-.202,'#fff6e5b0');
      stripe(a,b,k.x+.202,k.x+.21,'#fff6e5b0');
      stripe(project(z-.58),a,k.x-.21,k.x+.21,'#fff6e5b0');
    }
  }
  for(const [d,x] of launchStrips){
    const z=relativeDistance(d,hero.d);
    if(z<-3||z>175)continue;
    stripe(project(z-3),project(z+3),x-.235,x+.235,'#ff5428');
    for(let j=-2;j<=2;j+=2){
      const coords=[];
      for(const [dx,dz] of [[-.205,0],[0,1.3],[.205,0],[.205,.75],[0,2.05],[-.205,.75]]){
        const p=project(z+j+dz-.9,x+dx);coords.push(p.x,p.y);
      }
      path('#fff878',coords);
    }
  }
}
function stageTrackside(){
  const queue=[];
  function place(d,lane,scale,draw,limit=155){
    const z=relativeDistance(d,hero.d);
    if(z< -4||z>limit)return;
    const p=project(z,lane);
    if(p.x< -470||p.x>1750)return;
    queue.push({z,paint(){
      local(p.x,p.y,p.w/225*scale);
      draw(d);done();
    }});
  }
  for(let marker=0;marker<lapLength;marker+=12){
    const idx=marker/12;
    if(marker>63&&marker<lapLength-42){
      if(idx%4===0)place(marker,-1.59,1,palm);
      if(idx%5===2)place(marker,1.66,1.2,palm);
      if(idx%3===1)place(marker,1.71,.97,()=>cabana(idx));
      if(idx%27===10)place(marker,-2,1.5,lightTower);
      if(idx%15===5)place(marker,1.84,1.15,()=>bleachers(idx));
      if(Math.abs(bend(marker))>.5)place(marker,-Math.sign(bend(marker))*1.17,.53,()=>turnBoard(Math.sign(bend(marker))));
      if(idx%6===4)place(marker,-1.32,.8,()=>pennant(mint));
    }
    if(idx%2===0)place(marker+3,1.04,.69,raceCone);
  }
  for(const d of [-8,11,34])place(d,1.96,1.18,()=>bleachers(d+8));
  for(const d of [-12,5,25,40])place(d,-1.32,.86,()=>pennant(gold));
  place(7,-2.06,1.44,lightTower);
  place(-17,-1.52,.85,palm);place(-15,1.48,.88,palm);
  place(35,-1.64,1.38,palm);
  place(0,mode==='results'?hero.x:0,1,startBridge,230);
  for(const d of boxesAt){
    const z=relativeDistance(d,hero.d);
    if(collected.has(Math.round((hero.d-d)/lapLength)*lapLength+d))continue;
    for(const [i,lane] of crateLanes.entries())place(d,lane,.93,()=>mysteryCrate(i));
  }
  for(const bomb of traps)place(bomb.d,bomb.x,.85,()=>gearIcon(2,0,-22,1));
  for(const k of racers){
    if(k!==hero&&k.finished)continue;
    const z=relativeDistance(k.d,hero.d);
    if(z< -1.2||z>160)continue;
    const p=project(z,k.x);
    queue.push({z:k===hero?-1.3:z,paint(){
      local(p.x,p.y,p.w/696*(1+cameraBlend*.18));
      drawMachine(k);
      done();
    }});
  }
  queue.sort((a,b)=>b.z-a.z).forEach(obj=>obj.paint());
  for(const shower of showers)pickupStars(shower);
}
