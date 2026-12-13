class Game{
constructor(){const cv=this.cv=document.getElementById('c');this.c=cv.getContext('2d');this.S=StorageManager.load();
this.road=new Road();this.env=new Environment();this.fx=new ParticleSystem(450);this.audio=new AudioManager();this.in=new InputManager();this.hud=new HUD();this.sc=new ScoreManager(this);this.player=new Player();
this.ai=[];this.traffic=[];this.all=[this.player];this.order=null;this.state='menu';this.mode='quick';this.envI=0;this.t=0;this.dt=0;this.shake=0;this.bgx=0;this.fps=60;this.last=0;this.time=0;this.cd=0;this.goT=0;this.lap=1;this.laps=3;this.rank=1;this.lite=false;this.sens=1;
this.touch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;document.body.classList.toggle('touch',this.touch);
this.drops=Array.from({length:140},()=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*.6}));
this.lines=Array.from({length:36},()=>({a:Math.random()*6.283,p:Math.random()}));
this.names=['Rex','Nova','Vex','Kira','Bolt'];
this.in.onPause=()=>this.togglePause();this.in.onRestart=()=>this.start();this.in.onMute=()=>this.mute();
this.rs=()=>this.resize();addEventListener('resize',this.rs);addEventListener('orientationchange',this.rs);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(this.state==='race'||this.state==='countdown'))this.togglePause()});
this.ui=new UIManager(this);this.applySettings();this.demo();this.loop=this.loop.bind(this);requestAnimationFrame(this.loop)}
applySettings(){const s=this.S.settings,a=this.audio;a.v.master=s.master;a.v.music=s.music;a.v.sfx=s.sfx;a.apply();this.lite=s.quality==='low';this.sens=s.sens;this.resize()}
resize(){const d=this.lite?1:Math.min(2,devicePixelRatio||1);this.w=innerWidth;this.h=innerHeight;this.cv.width=this.w*d;this.cv.height=this.h*d;this.c.setTransform(d,0,0,d,0,0)}
mute(){this.audio.muted=!this.audio.muted;this.audio.apply();this.ui.toast(this.audio.muted?'Sound muted':'Sound on')}
carCol(i){return this.S.stats.colors[i]||CARS[i].c}
demo(){const P=this.player,u=CARS.map((c,i)=>i).filter(i=>this.S.stats.total>=CARS[i].req),i=u[Math.random()*u.length|0];
P.reset(CARS[i],this.carCol(i),0,0);P.speed=4200;this.ai=[];this.traffic=[];this.all=[P];this.state='menu';this.in.active=false;this.in.clear();this.order=null;this.time=0;this.audio.engine(0,false)}
quit(){this.demo();this.ui.go('menu')}
start(){const S=this.S.stats,P=this.player,m=this.mode,R=this.road;this.audio.init();this.sc.reset();
this.time=0;this.fin=0;this.finT=0;this.ended=false;this.shown=0;this.lap=1;this.rank=6;this.lastRank=6;this.ovT=0;this.goT=0;this.lastCd=4;this.cd=3.99;this.wasN=false;this.pos=0;
this.laps=m==='endless'?0:3;this.ai=[];this.traffic=[];P.reset(CARS[S.sel],this.carCol(S.sel),0,LANEX[2]);P.name=this.S.settings.nick;
if(m==='quick'){const cols=['#ff6d00','#8e24aa','#00bcd4','#e91e63','#9ccc65'],mx=[236,244,252,240,258],sl=[0,1,2,3,5];
for(let i=0;i<5;i++){const a=new AIOpponent(cols[i],mx[i],.35+i*.15),s=sl[i];a.name=this.names[i];a.reset(-(s>>1)*650,(s&1)?2:1);this.ai.push(a)}
P.z=-1300;P.x=LANEX[1];this.lastRank=6}
if(m==='endless'){const cols=['#ff6d00','#8e24aa','#00bcd4','#e91e63','#9ccc65','#fdd835','#607d8b'];
for(let i=0;i<14;i++){const a=new AIOpponent(cols[i%7],100,0);a.traffic=true;this.spawn(a,2500+i*900);a.on=i<6;this.traffic.push(a)}}
this.all=[P,...this.ai,...this.traffic];this.state='countdown';this.in.active=true;this.in.clear();this.ui.go(null)}
spawn(a,ahead){const sp=1800+Math.random()*1700;a.reset(this.player.z+ahead,Math.random()*4|0,sp);a.max=sp}
togglePause(){const s=this.state;if(s==='race'||s==='countdown'){this.pst=s;this.state='paused';this.in.clear();this.audio.engine(0,false);this.ui.go('pause')}else if(s==='paused'){this.state=this.pst;this.in.clear();this.ui.go(null)}}
loop(ts){requestAnimationFrame(this.loop);const dt=Math.min(.05,(ts-this.last)/1000||0);this.last=ts;this.dt=dt;if(dt>0)this.fps+=(1/dt-this.fps)*.05;this.update(dt);this.render()}
update(dt){this.t+=dt;const st=this.state,P=this.player,k=this.in.k;if(st==='paused')return;
if(st==='menu'){const wx=Math.sin(this.t*.5)*500;this.stepWorld(dt,{up:1,down:0,left:P.x>wx+60,right:P.x<wx-60,nitro:0},false)}
else if(st==='countdown'){this.cd-=dt;const n=Math.ceil(this.cd);if(n!==this.lastCd){this.lastCd=n;if(n>0)this.audio.count(0)}if(this.cd<=0){this.state='race';this.goT=1;this.audio.count(1)}this.audio.engine(0,true,false)}
else if(st==='race'){this.time+=dt;this.stepWorld(dt,k,true)}
else if(st==='finished'){this.finT+=dt;this.stepWorld(dt,{up:0,down:1,left:0,right:0,nitro:0},false);if(this.pos===1&&this.fx.a.length&&Math.random()<.6)this.fx.emit(Math.random()*this.w,-8,(Math.random()-.5)*80,80+Math.random()*120,3,3,['#00E5FF','#FF3D71','#FFC400','#00E676'][Math.random()*4|0],0,120,0);
if(this.finT>2.2&&!this.shown){this.shown=1;this.results()}}
this.fx.update(dt);this.shake=Math.max(0,this.shake-dt*2.5);if(this.goT>0)this.goT-=dt}
stepWorld(dt,inp,live){const P=this.player,R=this.road;if(this.mode==='endless'&&live)P.floor=Math.min(3800,900+this.time*30);
P.update(dt,inp,R,this.sens);const df=Number(this.S.settings.difficulty)||1;
for(const a of this.ai){const d=a.z-P.z;a.rb=d>7000?.94:d<-3500?1.07:1;a.update(dt,this.all,R,df);if(live&&!a.fin&&a.z>=this.laps*R.TL){a.fin=true;this.fin++}}
if(this.mode==='endless'&&live){const n=Math.min(14,6+Math.floor(this.time/12));this.traffic.forEach((a,i)=>{if(!a.on&&i<n){a.on=true;this.spawn(a,7000+Math.random()*2500)}if(!a.on)return;a.update(dt,this.all,R,1);if(a.z<P.z-1800||a.z>P.z+16000)this.spawn(a,8000+Math.random()*2500)})}
if(live){for(const o of this.all){if(o===P||!o.on)continue;const t=CollisionSystem.test(P,o);if(t.hit&&P.hit<=0)this.crash(o);
const ps=CollisionSystem.passed(o,t.dz,t.dx);if(ps&&P.speed>1500){if(ps<400){this.sc.near++;this.sc.add(60,'NEAR MISS')}else if(this.mode==='endless'){this.sc.over++;this.sc.add(20,'PASS')}}}
if(this.state!=='race')return;
if(this.mode==='quick'){this.order=[...this.all].sort((a,b)=>b.z-a.z);this.rank=this.order.indexOf(P)+1;this.ovT-=dt;if(this.rank<this.lastRank&&this.ovT<=0){this.sc.over++;this.sc.add(100,'OVERTAKE');this.ovT=.8}this.lastRank=this.rank}
if(this.laps){const l=Math.max(1,Math.floor(P.z/R.TL)+1);if(l>this.lap&&l<=this.laps){this.sc.laps.push(this.time-this.sc.lapStart);this.sc.lapStart=this.time;this.sc.best=Math.min(...this.sc.laps);this.lap=l;this.sc.add(500,'LAP');this.audio.lap()}
if(P.z>=this.laps*R.TL&&!this.ended)this.finish()}
this.sc.update(dt,P);if(P.nOn&&!this.wasN)this.audio.nitro();this.wasN=P.nOn}
this.bgx+=R.curveAt(P.z)*(P.speed/(P.car.max*20))*dt*350;
const on=this.state==='race'||this.state==='finished';this.audio.engine(P.speed/(P.car.max*20),on&&P.speed>100,P.nOn)}
crash(o){const P=this.player;P.hit=.8;P.speed*=.6;P.kx=(P.x<o.x?-1:1)*900;o.speed*=.9;o.x+=(o.x>=P.x?1:-1)*80;this.shake=1;this.audio.crash();this.sc.col++;this.sc.add(-150,'CRASH');
this.fx.burst(this.w/2,this.h*.8,24,'#ffd54f',300,.5,2.5,1,300);
if(this.mode==='endless'){P.hp-=34;if(P.hp<=0&&!this.ended){this.ended=true;this.pos=0;this.state='finished';this.finT=0;this.shown=0;this.in.clear()}}}
finish(){const P=this.player;this.ended=true;this.sc.laps.push(this.time-this.sc.lapStart);this.sc.best=Math.min(...this.sc.laps);
this.pos=this.mode==='quick'?this.fin+1:1;this.sc.add(this.mode==='quick'?[2000,1200,800,500,300,200][this.pos-1]:1000,'FINISH');
this.state='finished';this.finT=0;this.shown=0;this.in.clear();if(this.pos===1)this.audio.win();else this.audio.lap()}
results(){const St=this.S.stats,sc=this.sc,m=this.mode,P=this.player,nick=this.S.settings.nick,f=this.hud.fmt,km=P.z/72000,old=St.total,pts=Math.round(sc.score);
const win=m==='quick'&&this.pos===1;St.total+=pts;St.races++;if(win)St.wins++;St.hi=Math.max(St.hi,pts);
if(m!=='endless'&&(!St.bestPos||this.pos<St.bestPos)&&m==='quick')St.bestPos=this.pos;
const newLap=m==='trial'&&sc.best>0&&(!St.bestLap||sc.best<St.bestLap);if(m!=='endless'&&sc.best>0&&(!St.bestLap||sc.best<St.bestLap))St.bestLap=sc.best;
const pl=this.S.players[nick]||(this.S.players[nick]={score:0,time:0,races:0,wins:0,pos:0});pl.races++;if(win)pl.wins++;pl.score=Math.max(pl.score,pts);
if(m!=='endless'&&(!pl.time||this.time<pl.time))pl.time=this.time;if(m==='quick'&&(!pl.pos||this.pos<pl.pos))pl.pos=this.pos;
if(win)this.sc.ach('win','First Victory');if(m!=='endless'&&sc.col===0)this.sc.ach('clean','Clean Racer');if(m==='endless'&&km>=10)this.sc.ach('road','Road Warrior: 10 km');
const un=CARS.filter(c=>c.req>old&&c.req<=St.total).map(c=>c.n);if(un.length)this.ui.toast('🔓 Unlocked: '+un.join(', '));StorageManager.save();
let title,msg;if(m==='endless'){title='Crashed Out';msg=km>5?'Incredible survival run!':'The highway is unforgiving — go again.'}
else if(win){title='🏆 Victory!';msg='First place — you own the road!'}else if(m==='trial'){title='Trial Complete';msg=newLap?'New personal best lap!':'Solid laps — can you beat your best?'}
else{title='P'+this.pos+' Finish';msg=this.pos<=3?'Podium finish — great driving!':'Keep pushing — next time!'}
this.ui.showResults({title,msg,rows:[['Position',m==='quick'?this.pos+' / 6':m==='trial'?'—':'—'],['Score',pts],['Race Time',f(this.time)],['Best Lap',f(sc.best)],['Overtakes',sc.over],['Distance',km.toFixed(2)+' km'],['Collisions',sc.col],['Rewards','+'+pts+' pts']]})}
carFX(x,y,cw){const P=this.player,f=this.fx;if(this.state==='paused')return;
if(P.nOn)for(let i=0;i<3;i++)f.emit(x+(Math.random()-.5)*cw*.5,y-cw*.12,(Math.random()-.5)*60,120+Math.random()*120,.35,cw*.06+Math.random()*cw*.04,Math.random()<.5?'#ff9100':'#00e5ff',1,0,-cw*.1);
if(P.speed>1500&&(P.braking||(Math.abs(P.steer)>.85&&P.speed>3500))&&Math.random()<.7)f.emit(x+(Math.random()<.5?-1:1)*cw*.4,y,(Math.random()-.5)*40,-30,.7,cw*.06,'rgba(200,200,200,.5)',0,-20,cw*.2);
if(P.off&&P.speed>800)f.emit(x+(Math.random()-.5)*cw,y,(Math.random()-.5)*120,-60-Math.random()*60,.6,5,'#b08a5a',0,50,10)}
render(){const c=this.c,w=this.w,h=this.h,P=this.player,R=this.road,E=ENVS[this.envI],st=this.state,dt=st==='paused'?0:this.dt,sp=P.speed/(P.car.max*20);
let sx=0,sy=0;if(this.shake>0&&this.S.settings.shake){sx=(Math.random()-.5)*this.shake*22;sy=(Math.random()-.5)*this.shake*22}
c.save();c.translate(sx,sy);this.env.bg(c,w,h,E,this.bgx);
const camX=P.x+(st==='menu'?Math.sin(this.t*.4)*80:0);R.render(c,w,h,P.z,camX,E,this.lite);
const list=this.all.filter(o=>o.on&&o.z-P.z>-190&&o.z-P.z<(DRAW-2)*SL).sort((a,b)=>b.z-a.z);
for(const o of list){const q=R.at(o.z-P.z);if(!q)continue;const x=w/2+q.sc*(q.cx+o.x-camX)*w/2,cw=q.sc*240*w/2;
if(o===P){drawCar(c,x,q.y,cw,P.col,P.steer*.06,P.braking);this.carFX(x,q.y,cw)}else drawCar(c,x,q.y,cw,o.col,0,o.brake)}
if(E.night){c.globalCompositeOperation='lighter';const g=c.createRadialGradient(w/2,h*.78,10,w/2,h*.62,w*.45);g.addColorStop(0,'rgba(255,245,200,.2)');g.addColorStop(1,'rgba(255,245,200,0)');c.fillStyle=g;c.fillRect(0,R.hY,w,h);c.globalCompositeOperation='source-over'}
const fg=c.createLinearGradient(0,R.hY-2,0,R.hY+h*(E.rain?.3:.16));fg.addColorStop(0,E.fog);fg.addColorStop(1,E.fog+'00');c.fillStyle=fg;c.fillRect(0,R.hY-4,w,h*.32);
if(E.rain){c.strokeStyle='rgba(180,200,230,.45)';c.lineWidth=1;c.beginPath();const n=this.lite?60:this.drops.length;for(let i=0;i<n;i++){const d=this.drops[i];d.y+=dt*1.4*d.s;d.x-=dt*.05;if(d.y>1){d.y=0;d.x=Math.random()}if(d.x<0)d.x=1;const x=d.x*w,y=d.y*h;c.moveTo(x,y);c.lineTo(x-4,y+14*d.s)}c.stroke()}
const lf=P.nOn?1:Math.max(0,(sp-.55)/.45);
if(lf>0&&st!=='countdown'){c.strokeStyle=P.nOn?'rgba(0,229,255,.55)':'rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();const n=Math.floor(this.lines.length*lf*(this.lite?.5:1));
for(let i=0;i<n;i++){const L=this.lines[i];L.p+=dt*(1.2+sp);if(L.p>1)L.p-=1;const r0=(.25+L.p*.9)*w*.5,r1=r0+L.p*w*.25;c.moveTo(w/2+Math.cos(L.a)*r0,R.hY+Math.sin(L.a)*r0*.7);c.lineTo(w/2+Math.cos(L.a)*r1,R.hY+Math.sin(L.a)*r1*.7)}c.stroke()}
this.fx.draw(c);c.restore();
if(st!=='menu'){this.hud.draw(c,w,h,this);const u=Math.min(w,h*1.4)/700;c.textAlign='center';
if(st==='countdown'){const n=Math.ceil(this.cd),f=this.cd%1;c.globalAlpha=Math.min(1,f*2+.3);c.font=`900 ${h*.25*(1+(1-f)*.25)}px "Segoe UI",Arial`;c.fillStyle='#00E5FF';c.fillText(n>0?n:'',w/2,h*.45);c.globalAlpha=1}
else if(st==='race'&&this.goT>0){c.globalAlpha=Math.min(1,this.goT*2);c.font=`900 ${h*.25}px "Segoe UI",Arial`;c.fillStyle='#00E676';c.fillText('GO!',w/2,h*.45);c.globalAlpha=1}
else if(st==='finished'){const s=Math.floor(this.t*8);c.fillStyle='#fff';for(let i=0;i<w/30+1;i++){for(let j=0;j<2;j++)if((i+j+s)%2)c.fillRect(i*30,j*15+8,30,15)}
c.font=`900 ${h*.14}px "Segoe UI",Arial`;c.fillStyle=this.pos===1?'#FFC400':'#FF3D71';c.fillText(this.mode==='endless'?'CRASHED':'FINISH!',w/2,h*.42)}}
if(this.S.settings.fps){c.font='12px monospace';c.textAlign='left';c.fillStyle='#0f0';c.fillText(Math.round(this.fps)+' FPS',8,h-8)}}}
