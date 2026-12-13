class ParticleSystem{
constructor(n){this.a=[];for(let i=0;i<n;i++)this.a.push({l:0,m:1,x:0,y:0,vx:0,vy:0,s:2,c:'#fff',g:0,add:0,gr:0});this.i=0}
emit(x,y,vx,vy,l,s,c,add,g,gr){const p=this.a[this.i];this.i=(this.i+1)%this.a.length;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.l=p.m=l;p.s=s;p.c=c;p.add=add||0;p.g=g||0;p.gr=gr||0}
burst(x,y,n,c,sp,l,s,add,g){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sp*(.3+Math.random());this.emit(x,y,Math.cos(a)*v,Math.sin(a)*v,l*(.5+Math.random()*.5),s,c,add,g,0)}}
update(dt){for(const p of this.a){if(p.l<=0)continue;p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.s+=p.gr*dt}}
draw(c){for(const p of this.a){if(p.l<=0)continue;const m=p.add?'lighter':'source-over';if(m!==c.globalCompositeOperation)c.globalCompositeOperation=m;c.globalAlpha=Math.max(0,p.l/p.m);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,Math.max(.5,p.s),0,6.283);c.fill()}c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
