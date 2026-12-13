class ScoreManager{
constructor(g){this.g=g;this.reset()}
reset(){Object.assign(this,{score:0,over:0,near:0,col:0,top:0,nitroT:0,off:0,msg:'',mt:0,laps:[],lapStart:0,best:0})}
add(n,m){this.score=Math.max(0,this.score+n);if(m){this.msg=(n>0?'+':'')+n+' '+m;this.mt=1.6}}
update(dt,P){const k=P.speed/20;this.top=Math.max(this.top,k);this.score+=P.speed*dt*.002+(k>200?dt*8:0);
if(P.off){this.score=Math.max(0,this.score-dt*25);this.off+=dt}
if(P.nOn){this.nitroT+=dt;this.score+=dt*6}
if(this.mt>0)this.mt-=dt;
if(this.top>=300)this.ach('speed','Speed Demon: 300 km/h');if(this.nitroT>=10)this.ach('nitro','Nitro Addict: 10s of boost')}
ach(id,name){const a=StorageManager.d.stats.ach;if(a[id])return;a[id]=1;StorageManager.save();this.g.ui.toast('🏆 '+name)}}
