let audio,master,motor,volume,noise,muted=false;
function startAudio(){
  if(audio){if(audio.state==="suspended")audio.resume();return}
  if(!window.AudioContext)return;
  audio=new AudioContext();
  master=audio.createGain();master.connect(audio.destination);master.gain.value=muted?0:.33;
  motor=audio.createOscillator();motor.type="triangle";
  volume=audio.createGain();volume.gain.value=0;
  motor.connect(volume).connect(master);motor.start();
  noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
  const samples=noise.getChannelData(0),rand=randomStream(65);
  for(let i=0;i<samples.length;i++)samples[i]=rand()*2-1;
}
function engineHum(){
  if(!audio)return;
  const now=audio.currentTime;
  motor.frequency.setTargetAtTime(50+abs(player.v)*2.5+sin(now*23)*3,now,.04);
  volume.gain.setTargetAtTime(!paused&&phase==="racing" ? .1+abs(player.v)*.002:0,now,.06);
  master.gain.setTargetAtTime(muted?0:.33,now,.025);
}
function tone(hz,duration,delay=0,type="sine",to=hz){
  if(!audio||muted)return;
  const now=audio.currentTime+delay, envelope=audio.createGain();
  let source;
  if(type==="noise"){
    source=audio.createBufferSource();source.buffer=noise;
    const filter=audio.createBiquadFilter();filter.frequency.setValueAtTime(hz,now);
    filter.frequency.exponentialRampToValueAtTime(to,now+duration);
    source.connect(filter).connect(envelope);
  }else{
    source=audio.createOscillator();source.type=type;
    source.frequency.setValueAtTime(hz,now);source.frequency.exponentialRampToValueAtTime(to,now+duration);
    source.connect(envelope);
  }
  envelope.gain.setValueAtTime(.001,now);envelope.gain.linearRampToValueAtTime(.55,now+.01);
  envelope.gain.exponentialRampToValueAtTime(.001,now+duration);
  envelope.connect(master);source.start(now);source.stop(now+duration);
}
function sound(event){
  if(event==="boost"){tone(4700,.97,0,"noise",230);tone(126,.5,0,"triangle",880)}
  if(event==="bump"){tone(121,.24,0,"triangle",29);tone(800,.23,0,"noise",55)}
  const notes={count:[394],go:[988,1318],item:[698,988,1397],lap:[523,659,784,1046],finish:[523,659,784,1046,784,880,988,1046,1568]}[event];
  if(notes)notes.forEach((n,i)=>tone(n,event==="count" ? .24:.46,i*(event==="item" ? .065:.13),"triangle"));
}
