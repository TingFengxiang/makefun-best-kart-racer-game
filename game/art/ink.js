'use strict';
const surface = document.querySelector('canvas');
const pen = surface.getContext('2d', {alpha:false});
const navy = '#12102c', milk = '#fff9e7', gold = '#ffdc29', mint = '#22ffdf';
const tau = 2*Math.PI;
const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
const wrap = (x,m) => (x%m+m)%m;
const mix = (a,b,t) => a+(b-a)*t;
function noise(seed) {
  const n = Math.sin(seed*57.238+12.7)*43878.389;
  return n-Math.floor(n);
}
function local(x,y,s=1,rotation=0) {
  pen.save();
  pen.translate(x,y);
  pen.scale(s,s);
  pen.rotate(rotation);
}
function done() { pen.restore(); }
function fillEdge(fill,edge,width) {
  if(fill){pen.fillStyle=fill; pen.fill();}
  if(edge){pen.strokeStyle=edge; pen.lineWidth=width; pen.stroke();}
}
function box(x,y,w,h,color,r=0,edge=null,lw=2) {
  if(!r && !edge){pen.fillStyle=color; pen.fillRect(x,y,w,h);return;}
  pen.beginPath();
  pen.roundRect(x,y,w,h,r);
  fillEdge(color,edge,lw);
}
function oval(x,y,w,h,color,edge,lw=2) {
  pen.beginPath();
  pen.ellipse(x,y,w,h,0,0,tau);
  fillEdge(color,edge,lw);
}
function path(color,coords,edge,lw=2,close=true) {
  pen.beginPath();
  pen.moveTo(coords[0],coords[1]);
  for(let i=2;i<coords.length;i+=2) pen.lineTo(coords[i],coords[i+1]);
  if(close) pen.closePath();
  fillEdge(color,edge,lw);
}
function line(color,lw,...xy) {path(null,xy,color,lw,false);}
function curve(color,d,edge,width=2) {
  const outline = new Path2D(d);
  if(color) {pen.fillStyle=color; pen.fill(outline);}
  if(edge){pen.strokeStyle=edge; pen.lineWidth=width;pen.stroke(outline);}
}
function gradient(y1,y2,...stops){
  const g=pen.createLinearGradient(0,y1,0,y2);
  stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));
  return g;
}
function glow(x,y,r,color) {
  const g=pen.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  box(x-r,y-r,2*r,2*r,g);
}
function type(word,x,y,size,color=milk,align='center',stroke=0,outline=navy,stretch=1,lean=.16) {
  local(x,y);
  pen.transform(stretch,0,-lean,1,0,0);
  pen.font='900 '+size+'px Arial, sans-serif';
  pen.textAlign=align;
  pen.textBaseline='alphabetic';
  if(stroke){
    pen.strokeStyle=outline;pen.lineWidth=stroke;pen.strokeText(word,0,0);
  }
  pen.fillStyle=color;pen.strokeStyle=color;pen.lineWidth=size*.035;
  pen.strokeText(word,0,0);pen.fillText(word,0,0);
  done();
}
function star(x,y,r,color,points=5,ratio=.5,edge=null,w=2){
  const p=[];
  for(let i=0;i<points*2;i++){
    const a=Math.PI*i/points, d=r*(i%2?ratio:1);
    p.push(x+Math.sin(a)*d,y-Math.cos(a)*d);
  }
  path(color,p,edge,w);
}
function checks(x,y,n,m,size,a=milk,b=navy){
  box(x,y,n*size,m*size,b);
  for(let j=0;j<m;j++)for(let i=j%2;i<n;i+=2)box(x+i*size,y+j*size,size+.2,size+.2,a);
}
