class AudioManager{
constructor(){this.ctx=null;this.v={master:.8,music:.35,sfx:.8};this.muted=false}
init(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const x=this.ctx=new C();
this.mg=x.createGain();this.mu=x.createGain();this.sf=x.createGain();this.mu.connect(this.mg);this.sf.connect(this.mg);this.mg.connect(x.destination);
this.eng=x.createOscillator();this.eng.type='sawtooth';this.ef=x.createBiquadFilter();this.ef.type='lowpass';this.eg=x.createGain();this.eg.gain.value=0;this.eng.connect(this.ef);this.ef.connect(this.eg);this.eg.connect(this.sf);this.eng.start();
const b=x.createBuffer(1,x.sampleRate,x.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b;this.apply();this.music(true)}
apply(){if(!this.ctx)return;this.mg.gain.value=this.muted?0:this.v.master;this.mu.gain.value=this.v.music*.6;this.sf.gain.value=this.v.sfx}
tone(f,d=.15,type='square',vol=.25,slide=0,dest){if(!this.ctx)return;const x=this.ctx,t=x.currentTime,o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f+slide),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(dest||this.sf);o.start(t);o.stop(t+d)}
noise(d=.3,f=1000,v=.4,dest){if(!this.ctx)return;const x=this.ctx,s=x.createBufferSource(),fl=x.createBiquadFilter(),g=x.createGain(),t=x.currentTime;s.buffer=this.nb;fl.type='lowpass';fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl);fl.connect(g);g.connect(dest||this.sf);s.start(t);s.stop(t+d)}
engine(sp,on,n){if(!this.ctx)return;const t=this.ctx.currentTime,s=Math.min(sp,1.3);this.eng.frequency.setTargetAtTime(50+s*170+(n?30:0),t,.05);this.ef.frequency.setTargetAtTime(300+s*900,t,.05);this.eg.gain.setTargetAtTime(on?.05+.07*s:0,t,.08)}
click(){this.tone(660,.06,'square',.12)}
count(go){this.tone(go?880:440,go?.5:.15,'square',.25)}
lap(){this.tone(660,.1);setTimeout(()=>this.tone(880,.2),110)}
win(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>this.tone(f,.25,'triangle',.3),i*140))}
crash(){this.noise(.35,900,.6);this.tone(90,.3,'sawtooth',.4,-50)}
nitro(){this.noise(.8,3000,.35);this.tone(200,.6,'sawtooth',.15,600)}
music(on){clearInterval(this.mi);if(on&&this.ctx){this.st=0;this.mi=setInterval(()=>this.step(),150)}}
step(){const s=this.st++%32,b=[55,55,82.4,55,65.4,65.4,98,73.4][s>>2];
if(s%4===0){this.tone(b,.28,'sawtooth',.18,0,this.mu);this.noise(.1,200,.25,this.mu)}
if(s%2===1)this.noise(.04,7000,.08,this.mu);if(s%8===6)this.tone(b*4,.2,'square',.07,0,this.mu)}}
