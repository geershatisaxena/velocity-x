const SL=200,RW=900,CAMZ=400,DRAW=110,D=.32,CH=1000;
const ENVS=[
{n:'City Night',night:1,sky:['#05051a','#3a0f5a'],grass:['#0b0f1c','#0e1424'],road:['#1b1f2b','#212636'],rumb:['#ff3d71','#00e5ff'],lane:'#cfd8ff',fog:'#2a1050',deco:'city',sun:'#ff3d71',hill:'#0a0a20',hh:.3},
{n:'Desert Highway',sky:['#ff8a3d','#ffe0a8'],grass:['#d9a758','#cf9d4e'],road:['#4a4a52','#53535b'],rumb:['#f5f7fa','#c0392b'],lane:'#ffffff',fog:'#f6cf94',deco:'cactus',sun:'#fff2b0',hill:'#a8623a',hh:.4},
{n:'Forest Road',sky:['#3d96d6','#d4efff'],grass:['#2e7d32','#2a7030'],road:['#454545','#4d4d4d'],rumb:['#ffffff','#2e7d32'],lane:'#f5f5f5',fog:'#d4efff',deco:'tree',sun:'#fffbd0',hill:'#1d5c2c',hh:.3},
{n:'Rainy Highway',night:1,rain:1,wet:1,sky:['#141c26','#3b4a5a'],grass:['#1f3a2a','#1b3325'],road:['#2a2f38','#30363f'],rumb:['#aaaaaa','#555555'],lane:'#9fb4c8',fog:'#34424f',deco:'tree',sun:'#6b7d8f',hill:'#25323a',hh:.3}];
function quad(c,x1,y1,x2,y2,x3,y3,x4,y4,col){c.fillStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.lineTo(x4,y4);c.fill()}
function shade(hex,a){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a*(a<0?v:255-v))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function drawCar(c,x,y,w,col,rot,brake){const h=w*.5;c.save();c.translate(x,y);if(rot)c.rotate(rot);
c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,0,w*.58,h*.1,0,0,6.283);c.fill();
c.fillStyle='#0c0c10';c.fillRect(-w*.52,-h*.45,w*.17,h*.45);c.fillRect(w*.35,-h*.45,w*.17,h*.45);
c.fillStyle=col;c.beginPath();c.roundRect(-w*.5,-h*.85,w,h*.6,w*.07);c.fill();
c.fillStyle=shade(col,-.35);c.fillRect(-w*.5,-h*.38,w,h*.1);
c.fillStyle=shade(col,-.2);c.beginPath();c.roundRect(-w*.36,-h*1.25,w*.72,h*.5,w*.09);c.fill();
c.fillStyle='#0a1622';c.beginPath();c.roundRect(-w*.3,-h*1.2,w*.6,h*.36,w*.06);c.fill();
c.fillStyle=brake?'#ff1744':'#b3002b';c.fillRect(-w*.46,-h*.74,w*.22,h*.12);c.fillRect(w*.24,-h*.74,w*.22,h*.12);
if(brake){c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,40,60,.35)';c.fillRect(-w*.5,-h*.8,w*.3,h*.25);c.fillRect(w*.2,-h*.8,w*.3,h*.25)}
c.restore()}
class Road{
constructor(){this.seg=[];this.p=[];for(let i=0;i<=DRAW;i++)this.p.push({});
const S=[[60,0],[80,1.1],[60,0],[90,-1.2],[50,0],[70,.8],[70,-.8],[60,0],[100,1.3],[60,0],[110,-1],[80,.6],[60,0],[80,0],[70,.9],[60,-.9],[90,0],[80,1],[90,-1.1],[100,0],[40,0]];
for(const[l,cv]of S)for(let i=0;i<l;i++){const t=i/l;this.seg.push({curve:cv*Math.min(1,t*4,(1-t)*4)})}
this.N=this.seg.length;this.TL=this.N*SL}
curveAt(z){const N=this.N;return this.seg[(((Math.floor(z/SL))%N)+N)%N].curve}
render(c,w,h,pos,camX,E,lite){const hY=this.hY=h*.42,N=this.N,base=Math.floor(pos/SL),off=this.off=pos-base*SL;this.w=w;this.h=h;this.camX=camX;
let x=0,dx=-this.seg[((base%N)+N)%N].curve*off/SL;
for(let n=0;n<=DRAW;n++){const z=n*SL-off+CAMZ,sc=D/z,o=this.p[n];o.cx=x;o.sc=sc;o.x=w/2+sc*(x-camX)*w/2;o.y=hY+sc*CH*h/2;o.w=sc*RW*w/2;x+=dx;dx+=this.seg[(((base+n)%N)+N)%N].curve}
c.fillStyle=E.grass[0];c.fillRect(0,hY,w,h-hY);
for(let n=DRAW-1;n>=0;n--){const a=this.p[n],b=this.p[n+1],i=base+n,alt=(i>>2)&1;
c.fillStyle=E.grass[alt];c.fillRect(0,b.y,w,a.y-b.y+1);
quad(c,a.x-a.w*1.12,a.y,a.x+a.w*1.12,a.y,b.x+b.w*1.12,b.y,b.x-b.w*1.12,b.y,E.rumb[alt]);
quad(c,a.x-a.w,a.y,a.x+a.w,a.y,b.x+b.w,b.y,b.x-b.w,b.y,E.road[alt]);
if(E.wet)quad(c,a.x-a.w,a.y,a.x+a.w,a.y,b.x+b.w,b.y,b.x-b.w,b.y,'rgba(130,170,230,.1)');
if(!alt)for(let k=-1;k<=1;k++){const f=.012;quad(c,a.x+a.w*(k*.5-f),a.y,a.x+a.w*(k*.5+f),a.y,b.x+b.w*(k*.5+f),b.y,b.x+b.w*(k*.5-f),b.y,E.lane)}
if(n>2&&i%(lite?10:5)===0)for(const sd of[-1,1])Environment.deco(c,E,a.x+sd*a.w*(1.5+H(i+sd*7)*1.6),a.y,a.sc*w/2,i+sd)}}
at(r){const n=Math.floor((r+this.off)/SL);if(n<0||n>=DRAW)return null;const t=((r+this.off)%SL)/SL,a=this.p[n],b=this.p[n+1],sc=D/(r+CAMZ);return{cx:a.cx+(b.cx-a.cx)*t,sc,y:this.hY+sc*CH*this.h/2}}}
