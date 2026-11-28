export class Sound{
 constructor(){this.ctx=null;this.master=.35;this.timer=0;this.enabled=false}
 start(){if(!this.ctx){this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.enabled=true;this.ambient()}this.ctx.resume?.()}
 tone(freq=120,duration=.2,type='sine',gain=.04){if(!this.ctx)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(gain*this.master,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,this.ctx.currentTime+duration);o.connect(g).connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration)}
 ambient(){if(!this.ctx)return;const n=this.ctx.createBufferSource(),buf=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.08;n.buffer=buf;n.loop=true;const f=this.ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=180;const g=this.ctx.createGain();g.gain.value=.16*this.master;n.connect(f).connect(g).connect(this.ctx.destination);n.start()}
 setVolume(v){this.master=v}
}
