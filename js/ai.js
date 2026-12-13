const LANEX=[-675,-225,225,675];
class AIOpponent{
constructor(col,max,aggr){this.col=col;this.max=max*20;this.aggr=aggr;this.name='';this.reset(0,1)}
reset(z,lane,speed=0){this.z=z;this.lane=lane;this.x=LANEX[lane];this.speed=speed;this.lc=1+Math.random()*2;this.fin=false;this.rb=1;this.ph=Math.random()*6;this.on=true;this.brake=false;this.pdz=undefined}
free(l,cars){for(const o of cars){if(o===this||!o.on)continue;const dz=o.z-this.z;if(dz>-500&&dz<1000&&Math.abs(o.x-LANEX[l])<330)return false}return true}
update(dt,cars,road,diff){this.lc-=dt;this.ph+=dt;let blk=null,bd=1e9;
for(const o of cars){if(o===this||!o.on)continue;const d=o.z-this.z;if(d>0&&d<1200&&Math.abs(o.x-this.x)<300&&d<bd){bd=d;blk=o}}
let t=this.max*(this.traffic?1:diff*this.rb)*(1-.1*Math.abs(road.curveAt(this.z)));
if(blk){if(!this.traffic&&this.lc<=0){const op=[this.lane-1,this.lane+1].filter(l=>l>=0&&l<4&&this.free(l,cars));if(op.length){this.lane=op[Math.random()*op.length|0];this.lc=1.5+Math.random()*(2-this.aggr)*2}}
if(bd<(this.traffic?700:550))t=Math.min(t,blk.speed*.97)}
else if(!this.traffic&&this.lc<=0&&Math.random()<dt*.15*this.aggr){const l=Math.max(0,Math.min(3,this.lane+(Math.random()<.5?-1:1)));if(l!==this.lane&&this.free(l,cars)){this.lane=l;this.lc=3}}
const a=(t>this.speed?.5:.9)*this.max;this.speed+=Math.max(-a*dt,Math.min(a*dt,t-this.speed));this.brake=t<this.speed-150;
const tx=LANEX[this.lane]+(this.traffic?0:Math.sin(this.ph*1.3)*50*this.aggr);this.x+=(tx-this.x)*Math.min(1,dt*3);this.z+=this.speed*dt}}
