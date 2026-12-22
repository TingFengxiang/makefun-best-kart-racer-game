'use strict';
// Sample the closed spline at equal distances so dots and bend forces agree.
const lapLength=1500, gridDepth=30, finishDistance=lapLength*3;
const coastPoints=[
  [44,117],[13,100],[10,65],[34,50],[64,45],[87,13],
  [122,10],[145,33],[183,27],[211,44],[210,79],
  [177,103],[151,82],[113,89],[92,115]
];
function surveyCoast(){
  const count=coastPoints.length, survey=[];
  let length=0, last;
  for(let i=0;i<=count*100;i++){
    const k=Math.floor(i/100), t=(i%100)/100;
    const [x,y]=[0,1].map(axis=>{
      const [a,b,c,d]=[-1,0,1,2].map(j=>coastPoints[wrap(k+j,count)][axis]);
      return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-3*c+d-a)));
    });
    if(last)length+=Math.hypot(last.x-x,last.y-y);
    last={x,y,length};
    survey.push(last);
  }
  let j=1;
  return Array.from({length:lapLength},(_,i)=>{
    const d=i*length/lapLength;
    while(survey[j].length<d)j++;
    const p=survey[j-1],q=survey[j],f=(d-p.length)/(q.length-p.length);
    return {x:mix(p.x,q.x,f),y:mix(p.y,q.y,f),angle:Math.atan2(q.y-p.y,q.x-p.x)};
  });
}
const coastline=surveyCoast();
const waypoint = d=>coastline[wrap(Math.floor(d),lapLength)];
function bend(d){
  const delta=waypoint(d+24).angle-waypoint(d-24).angle;
  const straight=clamp((Math.abs(wrap(d+750,1500)-750)-36)/40,0,1);
  return clamp(Math.atan2(Math.sin(delta),Math.cos(delta))*1.32,-1,1)*straight;
}
function racingLine(d){
  return clamp(.62*bend(d+7)-.32*bend(d+82),-.64,.64);
}
const boxesAt=[-6,171,361,545,728,954,1155,1348];
const launchStrips=[[88,.28],[277,-.52],[488,.46],[643,-.2],[850,.6],[1080,.1],[1280,-.48],[1420,.28]];
function relativeDistance(d,origin){
  return wrap(d-origin+lapLength/2,lapLength)-lapLength/2;
}
