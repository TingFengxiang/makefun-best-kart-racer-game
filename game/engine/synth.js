'use strict';
let audio,output,motor,volume,muted=false,hiss;
function startAudio(){
  if(!window.AudioContext)return;
  if(audio){audio.resume();return;}
  audio=new AudioContext();
  output=audio.createGain();output.connect(audio.destination);
  output.gain.value=muted?0:.48;
  motor=audio.createOscillator();motor.type='triangle';
  volume=audio.createGain();volume.gain.value=0;
  motor.connect(volume).connect(output);motor.start();
  hiss=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
  const samples=hiss.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
}
function enginePitch(speed,active){
  if(!audio)return;
  const rpm=Math.abs(speed);
  motor.frequency.setTargetAtTime(43+rpm*1.9+rpm%15*2,audio.currentTime,.06);
  volume.gain.setTargetAtTime(active?.07+rpm*.002:0,audio.currentTime,.05);
  output.gain.setTargetAtTime(muted?0:.48,audio.currentTime,.02);
}
function note(hz,end,duration,delay=0,wave='sine'){
  if(!audio||muted)return;
  const t=audio.currentTime+delay,env=audio.createGain();
  const src=audio.createOscillator();src.type=wave;
  src.frequency.setValueAtTime(hz,t);src.frequency.exponentialRampToValueAtTime(end,t+duration);
  env.gain.setValueAtTime(.001,t);env.gain.linearRampToValueAtTime(.32,t+.012);
  env.gain.exponentialRampToValueAtTime(.001,t+duration);
  src.connect(env).connect(output);src.start(t);src.stop(t+duration);
}
function fanfare(notes,interval=.105){
  notes.forEach((f,i)=>note(f,f,.36,i*interval,'triangle'));
}
function rush(){
  if(!audio||muted)return;
  const n=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain(),now=audio.currentTime;
  n.buffer=hiss;filter.frequency.setValueAtTime(3800,now);
  filter.frequency.exponentialRampToValueAtTime(100,now+.68);
  g.gain.value=.23;g.gain.exponentialRampToValueAtTime(.001,now+.7);
  n.connect(filter).connect(g).connect(output);n.start();
  note(145,600,.42,0,'triangle');
}
