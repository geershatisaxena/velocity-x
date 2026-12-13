class HUD{
constructor(){this.k=0}
txt(c,s,x,y,sz,col,al){c.font=`700 ${sz}px "Segoe UI",Arial,sans-serif`;c.textAlign=al||'left';c.fillStyle=col||'#F5F7FA';c.fillText(s,x,y)}
bar(c,x,y,w,h,f,col){c.fillStyle='rgba(8,11,18,.65)';c.fillRect(x,y,w,h);c.fillStyle=col;c.fillRect(x,y,w*Math.max(0,Math.min(1,f)),h);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.strokeRect(x,y,w,h)}
fmt(t){if(!isFinite(t)||t<=0)return'--:--.--';const m=t/60|0,s=t%60;return(m<10?'0':'')+m+':'+(s<10?'0':'')+s.toFixed(2)}
draw(c,w,h,G){const P=G.player,S=G.sc,T=G.touch,u=Math.max(.55,Math.min(w/820,h/560,1.3)),kmh=P.speed/20,m=16*u,end=G.mode==='endless',q=G.mode==='quick';
this.k+=(kmh-this.k)*.15;c.save();c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=4*u;
if(end){this.txt(c,'HEALTH',m,m+12*u,13*u,'#94A3B8');this.bar(c,m,m+18*u,150*u,12*u,P.hp/100,P.hp>40?'#00E676':'#FF3D71')}
else{this.txt(c,q?'POSITION':'MODE',m,m+12*u,13*u,'#94A3B8');this.txt(c,q?G.rank+'/'+(G.ai.length+1):'TRIAL',m,m+46*u,38*u,'#00E5FF');this.txt(c,'LAP '+Math.min(G.lap,G.laps)+'/'+G.laps,m,m+72*u,18*u)}
this.txt(c,this.fmt(G.time),w/2,m+28*u,28*u,'#fff','center');
if(!end)this.txt(c,'BEST '+this.fmt(S.best||StorageManager.d.stats.bestLap),w/2,m+50*u,14*u,'#FFC400','center');
this.txt(c,'SCORE '+Math.floor(S.score),w-m,m+24*u,22*u,'#fff','right');this.txt(c,'DIST '+(P.z/72000).toFixed(2)+' km',w-m,m+46*u,15*u,'#94A3B8','right');
if(S.mt>0){c.globalAlpha=Math.min(1,S.mt);this.txt(c,S.msg,w/2,m+100*u,24*u,S.msg[0]==='-'?'#FF3D71':'#00E676','center');c.globalAlpha=1}
if(q&&!T&&G.order){G.order.forEach((o,i)=>{this.txt(c,(i+1)+'. '+(o.name||'YOU'),m,m+100*u+i*17*u,13*u,o===P?'#00E5FF':'#cbd5e1')})}
const R=80*u,gx=w-R-m-8,gy=T?R+m+70*u:h-R-m-8,f=Math.min(1,this.k/380),PI=Math.PI;
c.lineWidth=10*u;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(gx,gy,R,.75*PI,2.25*PI);c.stroke();
c.strokeStyle=P.nOn?'#00E5FF':(f>.7?'#FF3D71':'#00E676');c.beginPath();c.arc(gx,gy,R,.75*PI,(.75+1.5*f)*PI+.001);c.stroke();
const a=(.75+1.5*f)*PI;c.strokeStyle='#fff';c.lineWidth=3*u;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+Math.cos(a)*R*.8,gy+Math.sin(a)*R*.8);c.stroke();
this.txt(c,Math.round(this.k),gx,gy+40*u,38*u,'#fff','center');this.txt(c,'KM/H',gx,gy+58*u,12*u,'#94A3B8','center');
const span=P.car.max/5,rp=Math.min(1,(this.k%span)/span);for(let i=0;i<10;i++){c.fillStyle=i<rp*10?(i>7?'#FF3D71':'#00E5FF'):'rgba(255,255,255,.15)';c.fillRect(gx-R*.7+i*R*.14,gy-R*.2,R*.1,8*u)}
const nx=m,ny=T?m+84*u:h-m-26*u;this.txt(c,'NITRO',nx,ny-4*u,13*u,'#94A3B8');this.bar(c,nx,ny,200*u,14*u,P.nitro/100,P.nOn?'#00E5FF':'#0097b2');
if(G.mode==='endless')this.txt(c,'SURVIVED '+this.fmt(G.time),w/2,m+50*u,14*u,'#FFC400','center');
c.restore()}}
