class InputManager{
constructor(){this.k={up:0,down:0,left:0,right:0,nitro:0};this.active=false;
const m={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'nitro'};
this.kd=e=>{const a=m[e.code];if(a&&this.active){this.k[a]=1;e.preventDefault()}
if(e.repeat)return;
if(e.code==='KeyP'||e.code==='Escape')this.onPause&&this.onPause();
else if(e.code==='KeyR'&&this.active)this.onRestart&&this.onRestart();
else if(e.code==='KeyM')this.onMute&&this.onMute()};
this.ku=e=>{const a=m[e.code];if(a){this.k[a]=0;if(this.active)e.preventDefault()}};
this.bl=()=>this.clear();
addEventListener('keydown',this.kd);addEventListener('keyup',this.ku);addEventListener('blur',this.bl);
document.querySelectorAll('[data-k]').forEach(b=>{const a=b.dataset.k,s=e=>{e.preventDefault();this.k[a]=1;b.classList.add('on')},u=e=>{e.preventDefault();this.k[a]=0;b.classList.remove('on')};
b.addEventListener('pointerdown',s);['pointerup','pointerleave','pointercancel'].forEach(t=>b.addEventListener(t,u));
b.addEventListener('touchstart',s,{passive:false});b.addEventListener('touchend',u,{passive:false});b.addEventListener('contextmenu',e=>e.preventDefault())})}
clear(){for(const a in this.k)this.k[a]=0;document.querySelectorAll('[data-k]').forEach(b=>b.classList.remove('on'))}
destroy(){removeEventListener('keydown',this.kd);removeEventListener('keyup',this.ku);removeEventListener('blur',this.bl)}}
