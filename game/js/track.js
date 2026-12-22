// Sample a closed coastal loop at equal distances for physics, map and projection.
const lengthOfLap=2000, laps=3, finish=lengthOfLap*laps;
function buildCoastalCircuit(){
  const points=[],route=[];
  let length=0;
  for(let i=0;i<=2400;i++){
    const a=TAU*i/2400;
    const x=1.24*sin(a)+.23*sin(3*a)-.07*sin(5*a);
    const y=-.88*cos(a)+.17*cos(3*a)+.16*sin(2*a)+.07*sin(a*4);
    if(i)length+=hypot(x-points[i-1].x,y-points[i-1].y);
    points.push({x,y,length});
  }
  let j=1;
  for(let i=0;i<lengthOfLap;i++){
    const d=length*i/lengthOfLap;
    while(points[j].length<d) j++;
    const a=points[j-1],b=points[j],f=(d-a.length)/(b.length-a.length);
    route.push({x:(a.x+(b.x-a.x)*f)*lengthOfLap/length,y:(a.y+(b.y-a.y)*f)*lengthOfLap/length});
  }
  for(let i=0;i<lengthOfLap;i++){
    const a=route[mod(i-13,lengthOfLap)],b=route[(i+13)%lengthOfLap];
    route[i].heading=Math.atan2(b.y-a.y,b.x-a.x);
  }
  for(let i=0;i<lengthOfLap;i++){
    const diff=route[(i+26)%lengthOfLap].heading-route[mod(i-26,lengthOfLap)].heading;
    route[i].bend=clamp((mod(diff+PI,TAU)-PI)*2.1,-1,1);
  }
  return route;
}
const circuit=buildCoastalCircuit();
function pointAt(d){return circuit[mod(Math.floor(d),lengthOfLap)]}
function bend(d){return pointAt(d).bend}
function racingLine(d){return .47*bend(d+9)-.24*bend(d+88)}
function gap(a,b){return mod(a-b+lengthOfLap/2,lengthOfLap)-lengthOfLap/2}
const crates=[],pads=[],scenery=[];
for(const d of [67,310,523,796,1010,1250,1475,1770]){
  for(const x of [-.76,-.255,.255,.76])crates.push({d,x,cool:0});
}
for(const [d,x] of [[195,.38],[428,-.56],[664,.4],[907,-.32],[1140,.6],[1360,-.43],[1630,.3],[1890,-.5]])pads.push({d,x});
function plantShoreline(){
  const rng=randomStream(217);
  for(let d=95;d<1940;d+=16){
    for(const side of [-1,1]){
      let type=rng()<.52?"palm":rng()<.55?"hut":"flag";
      if(abs(bend(d))>.53&&bend(d)*side<0)type="turn";
      if(side<0&&type==="hut")type="cone";
      scenery.push({d,x:side*(type==="turn"?1.18:1.26+rng()*.48),type});
    }
  }
  for(const d of [390,935,1310,1600])scenery.push({d,x:-1.6,type:"tower"});
  for(const d of [-20,-7,6,19])scenery.push({d,x:1.34,type:"stand"});
  for(const [d,x,type] of [[9,-2.42,"tower"],[-21,-1.32,"palm"],[22,-1.44,"palm"],[-30,1.39,"palm"],[3,1.6,"flag"],[88,1.5,"hut"]])
    scenery.push({d,x,type});
}
plantShoreline();
