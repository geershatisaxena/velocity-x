const H=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
class Environment{
static deco(c,E,x,y,u,k){const r=H(k);
if(E.deco==='city'){const w=(250+r*200)*u,hh=(1200+r*2600)*u;c.fillStyle='#0c0c24';c.fillRect(x-w/2,y-hh,w,hh);c.fillStyle=r>.5?'#ff3d71':'#00e5ff';c.fillRect(x-w/2,y-hh,w,Math.max(2,40*u));
c.fillStyle='rgba(255,225,140,.65)';for(let j=0;j<5;j++)c.fillRect(x-w/2+(j%2?.2:.62)*w,y-hh*(.2+.15*j),w*.16,hh*.05);
if(r<.3){c.fillStyle='#555';c.fillRect(x-15*u,y-1300*u,30*u,1300*u);c.fillStyle='#fff6c0';c.beginPath();c.arc(x,y-1330*u,Math.max(2,70*u),0,6.283);c.fill()}}
else if(E.deco==='cactus'){c.fillStyle='#2f7d3a';c.fillRect(x-40*u,y-700*u,80*u,700*u);c.fillRect(x-170*u,y-480*u,130*u,60*u);c.fillRect(x-170*u,y-480*u,60*u,200*u);c.fillRect(x+40*u,y-380*u,120*u,60*u);c.fillRect(x+110*u,y-380*u,50*u,170*u)}
else{c.fillStyle='#5b3a1e';c.fillRect(x-35*u,y-500*u,70*u,500*u);c.fillStyle=E.rain?'#173d22':(r>.5?'#1f6b2a':'#2a8a35');c.beginPath();c.moveTo(x-300*u,y-400*u);c.lineTo(x+300*u,y-400*u);c.lineTo(x,y-1500*u);c.fill()}}
bg(c,w,h,E,sh){const hY=h*.42,g=c.createLinearGradient(0,0,0,hY);g.addColorStop(0,E.sky[0]);g.addColorStop(1,E.sky[1]);c.fillStyle=g;c.fillRect(0,0,w,hY+2);
if(E.night){c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<40;i++)c.fillRect(H(i)*w,H(i+99)*hY*.8,1.5,1.5)}
c.fillStyle=E.sun;c.globalAlpha=.9;c.beginPath();c.arc(w*.72,hY*.5,h*.07,0,6.283);c.fill();c.globalAlpha=1;
if(E.deco==='city'){c.fillStyle=E.hill;for(let i=-1;i<w/50+2;i++){const k=i+Math.floor(sh/50),x=i*50-(((sh%50)+50)%50),ht=hY*(.12+.5*H(k));c.fillRect(x,hY-ht,48,ht+1)}}
else{c.fillStyle=E.hill;c.beginPath();c.moveTo(0,hY+1);for(let x=0;x<=w+20;x+=20){const s=x+sh*.5;c.lineTo(x,hY-hY*E.hh*(.5+.3*Math.sin(s*.006)+.2*Math.sin(s*.017+1)))}c.lineTo(w,hY+1);c.fill()}}}
