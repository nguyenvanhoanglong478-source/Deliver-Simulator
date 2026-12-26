const BUILD='__BUILD__';   // content hash filled in by build.py
// ===== UNIFIED GAME CLOCK =====
// Drives shift timers, scheduled tasks, and pause state cleanly.
const GT={t:0,last:0,paused:false,tasks:[],id:null};
function gnow(){return GT.t}
function loopTick(){
  const n=Date.now(),dt=Math.min(100,n-GT.last);GT.last=n;
  if(GT.paused)return;
  GT.t+=dt;
  for(const k of GT.tasks.slice()){
    if(k.dead||GT.t<k.at)continue;
    if(k.every){k.at+=k.every;if(k.at<GT.t)k.at=GT.t}else k.dead=true;
    try{k.fn()}catch(e){console.error(e)}
  }
  if(GT.tasks.some(k=>k.dead))GT.tasks=GT.tasks.filter(k=>!k.dead);
}
function loopStart(){if(!GT.id){GT.last=Date.now();GT.id=setInterval(loopTick,25)}}
function every(ms,fn){const k={at:GT.t+ms,every:ms,fn,dead:false};GT.tasks.push(k);loopStart();return k}
function after(ms,fn){const k={at:GT.t+ms,fn,dead:false};GT.tasks.push(k);loopStart();return k}
function stopT(k){if(k)k.dead=true}
function stopAllT(){GT.tasks.forEach(k=>k.dead=true);GT.tasks=[]}
function setPaused(p){
  GT.paused=!!p;GT.last=Date.now();
  document.body.classList.toggle('paused',!!p);
}
