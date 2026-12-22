"use strict";
const canvas=document.querySelector("canvas"), g=canvas.getContext("2d",{alpha:false});
const PI=Math.PI, TAU=PI*2, {sin,cos,abs,min,max,round,hypot}=Math;
const navy="#161339", gold="#ffdf29", mint="#22ffe2", cream="#fff9df", red="#ff3349";
const clamp=(v,a,b)=>max(a,min(v,b)), mod=(v,n)=>(v%n+n)%n;
function randomStream(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function paint(fill,line,w=1){
  if(fill){g.fillStyle=fill;g.fill()}
  if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke()}
}
function rect(x,y,w,h,c,r=0,line,lw){
  if(!r&&!line){g.fillStyle=c;g.fillRect(x,y,w,h);return}
  g.beginPath();g.roundRect(x,y,w,h,r);paint(c,line,lw);
}
function oval(x,y,w,h,c,line,lw){
  g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);paint(c,line,lw);
}
function poly(c,...p){
  g.beginPath();g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  g.closePath();paint(c);
}
function path(d,c,line,w){
  const p=new Path2D(d);
  if(c){g.fillStyle=c;g.fill(p)}
  if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(p)}
}
function stroke(c,w,...p){
  g.beginPath();g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  paint(null,c,w);
}
function grad(y,h,...colors){
  const f=g.createLinearGradient(0,y,0,y+h);
  colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f;
}
function glow(x,y,r,c){
  const f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+"00");rect(x-r,y-r,r*2,r*2,f);
}
function at(x,y,s=1,r=0,sy=s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,sy)}
function end(){g.restore()}
function label(str,x,y,size,c=cream,border=0,width=1500,skew=.16,outline=navy){
  at(x,y);g.transform(1,0,-skew,1,0,0);
  g.font='1000 '+size+'px "Noto Sans Display","Arial Black",sans-serif';
  g.textAlign="center";g.textBaseline="alphabetic";
  const v=size*.36;
  if(border){g.lineWidth=border;g.strokeStyle=outline;g.strokeText(str,0,v,width)}
  g.fillStyle=c;g.fillText(str,0,v,width);end();
}
function star(x,y,r,c,n=5,ratio=.5){
  const p=[];for(let i=0;i<n*2;i++){
    const a=i*PI/n,t=r*(i%2?ratio:1);p.push(x+sin(a)*t,y-cos(a)*t)
  }poly(c,...p);
}
function checker(x,y,w,h,n,m,dark=navy){
  rect(x,y,w,h,"white");
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
    if((i+j)%2===0)rect(x+i*w/n,y+j*h/m,w/n+.3,h/m+.3,dark);
}
function clock(t){
  const v=Math.floor(t*1000),digits=(n,k=2)=>String(n).padStart(k,"0");
  return digits(Math.floor(v/60000))+":"+digits(Math.floor(v/1000)%60)+"."+digits(v%1000,3);
}
