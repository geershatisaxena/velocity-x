class UIManager{
constructor(g){this.g=g;this.cur='menu';this.prev='menu';this.gi=g.S.stats.sel;this.sort='score';const $=this.$=s=>document.querySelector(s);
document.addEventListener('click',e=>{if(e.target.closest('button')){g.audio.init();g.audio.click()}});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>this.go(b.dataset.go)));
document.querySelectorAll('[data-sort]').forEach(b=>b.addEventListener('click',()=>{this.sort=b.dataset.sort;this.board()}));
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{g.mode=b.dataset.mode;g.start()}));
document.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{g.quit();if(b.dataset.act==='garage')this.go('garage')}));
$('#envs').innerHTML=ENVS.map((e,i)=>`<button data-env="${i}">${e.n}</button>`).join('');
document.querySelectorAll('[data-env]').forEach(b=>b.addEventListener('click',()=>{g.envI=+b.dataset.env;this.syncEnv()}));
$('#pResume').onclick=()=>g.togglePause();$('#pRestart').onclick=()=>g.start();$('#pMenu').onclick=()=>g.quit();$('#rAgain').onclick=()=>g.start();
$('#gPrev').onclick=()=>{this.gi=(this.gi+CARS.length-1)%CARS.length;this.garage()};$('#gNext').onclick=()=>{this.gi=(this.gi+1)%CARS.length;this.garage()};
$('#gSel').onclick=()=>{g.S.stats.sel=this.gi;StorageManager.save();this.garage();this.toast('Vehicle selected')};
$('#fs').onclick=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen();else if(d.documentElement.requestFullscreen)d.documentElement.requestFullscreen()};
$('#mute').onclick=()=>g.mute();
document.querySelectorAll('[data-s]').forEach(i=>{const k=i.dataset.s,s=g.S.settings,ev=()=>{s[k]=i.type==='checkbox'?i.checked:i.type==='range'?parseFloat(i.value):(k==='nick'?(i.value.trim().slice(0,12)||'Player'):i.value);StorageManager.save();g.applySettings()};i.addEventListener('input',ev);i.addEventListener('change',ev)})}
go(id){if(id==='back')id=this.prev||'menu';if(this.cur&&id!==this.cur)this.prev=this.cur;
document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('hide',s.id!==id));this.cur=id;document.body.classList.toggle('playing',!id);
if(id==='garage')this.garage();if(id==='board')this.board();if(id==='settings')this.syncSettings();if(id==='modes')this.syncEnv()}
syncEnv(){document.querySelectorAll('[data-env]').forEach(b=>b.classList.toggle('sel',+b.dataset.env===this.g.envI))}
syncSettings(){document.querySelectorAll('[data-s]').forEach(i=>{const v=this.g.S.settings[i.dataset.s];if(i.type==='checkbox')i.checked=!!v;else i.value=v})}
toast(m){const t=this.$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(this.tt);this.tt=setTimeout(()=>t.classList.remove('show'),2800)}
esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
garage(){const S=this.g.S.stats,i=this.gi,car=CARS[i],lock=S.total<car.req,col=S.colors[i]||car.c,$=this.$;
$('#gName').textContent=car.n;const cv=$('#prev'),c=cv.getContext('2d'),gr=c.createLinearGradient(0,0,0,cv.height);gr.addColorStop(0,'#0b1220');gr.addColorStop(1,'#1f2a44');c.fillStyle=gr;c.fillRect(0,0,cv.width,cv.height);
c.fillStyle='#10151f';c.fillRect(0,cv.height*.78,cv.width,cv.height);drawCar(c,cv.width/2,cv.height*.88,cv.width*.5,lock?'#3a4150':col,0,0);
$('#gStats').innerHTML=[['Max Speed',car.max/320],['Acceleration',car.acc/1.3],['Handling',car.hnd/1.3],['Braking',car.brk/1.3],['Nitro',car.nit/1.3]].map(([n,v])=>`<div class="st"><span>${n}</span><i><b style="width:${Math.min(100,v*100)}%"></b></i></div>`).join('');
$('#gCols').innerHTML=COLORS.map(k=>`<button class="sw ${k===col?'sel':''}" data-c="${k}" style="background:${k}" ${lock?'disabled':''}></button>`).join('');
$('#gCols').querySelectorAll('button').forEach(b=>b.onclick=()=>{S.colors[i]=b.dataset.c;StorageManager.save();this.garage()});
$('#gLock').textContent=lock?`🔒 Locked — earn ${car.req} career points (you have ${Math.floor(S.total)})`:'Unlocked · choose a colour';
$('#gSel').disabled=lock||S.sel===i;$('#gSel').textContent=S.sel===i?'Selected':'Select Vehicle'}
board(){const P=Object.entries(this.g.S.players).map(([n,v])=>({n,...v}));P.sort(this.sort==='time'?(a,b)=>(a.time||1e9)-(b.time||1e9):(a,b)=>b.score-a.score);
const f=t=>t?this.g.hud.fmt(t):'--';this.$('#bTab').innerHTML='<tr><th>#</th><th>Player</th><th>Best Score</th><th>Best Time</th><th>Races</th><th>Wins</th><th>Best Pos</th></tr>'+(P.length?P.map((p,i)=>`<tr><td>${i+1}</td><td>${this.esc(p.n)}</td><td>${p.score|0}</td><td>${f(p.time)}</td><td>${p.races}</td><td>${p.wins}</td><td>${p.pos||'--'}</td></tr>`).join(''):'<tr><td colspan="7">No races yet — go set a record!</td></tr>')}
showResults(r){this.$('#resTitle').textContent=r.title;this.$('#resMsg').textContent=r.msg;this.$('#resBody').innerHTML=r.rows.map(([k,v])=>`<div><small>${k}</small><b>${this.esc(v)}</b></div>`).join('');this.go('results')}}
