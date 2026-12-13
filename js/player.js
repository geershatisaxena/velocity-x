const CARS=[
{n:'Red Sports Car',c:'#e53935',max:240,acc:.85,hnd:.9,brk:.85,nit:.9,req:0},
{n:'Blue Supercar',c:'#1e88e5',max:265,acc:.95,hnd:1,brk:.95,nit:1,req:0},
{n:'Yellow Racing Car',c:'#fdd835',max:250,acc:1.05,hnd:1.1,brk:.9,nit:.85,req:0},
{n:'Black Muscle Car',c:'#2b2b33',max:275,acc:1.1,hnd:.75,brk:.8,nit:1.1,req:4000},
{n:'Green Street Racer',c:'#43a047',max:260,acc:1,hnd:1.2,brk:1.1,nit:.95,req:9000},
{n:'White Hypercar',c:'#f5f7fa',max:300,acc:1.2,hnd:1.1,brk:1.2,nit:1.2,req:20000}];
const COLORS=['#e53935','#1e88e5','#fdd835','#43a047','#f5f7fa','#8e24aa','#ff6d00','#2b2b33'];
class Player{
constructor(){this.reset(CARS[0],CARS[0].c)}
reset(car,col,z=0,x=225){Object.assign(this,{car,col,z,x,speed:0,steer:0,kx:0,nitro:100,nOn:false,braking:false,off:false,hit:0,hp:100,on:true,floor:0,name:'YOU',pdz:undefined})}
update(dt,k,road,sens){const c=this.car,mx=c.max*20,sp=Math.min(1.3,this.speed/mx);
this.hit-=dt;this.off=Math.abs(this.x)>RW;let cap=this.off?mx*.4:mx;
this.nOn=!!k.nitro&&this.nitro>1&&this.speed>600;
if(this.nOn){cap*=1.28;this.nitro=Math.max(0,this.nitro-26/c.nit*dt)}else if(!k.nitro)this.nitro=Math.min(100,this.nitro+6*c.nit*dt);
this.braking=!!k.down&&this.speed>300;
if(k.up&&!k.down)this.speed+=mx*.5*c.acc*(this.nOn?2.4:1)*Math.max(0,1-this.speed/cap)*dt;else this.speed-=mx*(k.down?.95*c.brk:.1)*dt;
if(this.speed>cap)this.speed-=mx*.45*dt;
this.speed=Math.max(this.floor,this.speed);
const st=(k.right?1:0)-(k.left?1:0);this.steer+=(st-this.steer)*Math.min(1,dt*9);
const lat=this.steer*1700*sens*c.hnd*Math.min(1,this.speed/1200)*(1-.3*sp);
this.kx*=Math.max(0,1-dt*4);
this.x+=(lat+this.kx-road.curveAt(this.z)*sp*sp*720)*dt;
this.x=Math.max(-RW-900,Math.min(RW+900,this.x));this.z+=this.speed*dt}}
