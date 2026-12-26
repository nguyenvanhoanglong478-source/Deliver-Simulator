// ===== AUDIO: background music playlist + Web Audio SFX =====
const START_SRC="__MUSIC__";
const TRACKS=[
  {n:'Waiting Time',src:"__T1__"},
  {n:'8-Bit Retro',src:"__T2__"},
  {n:'Game 8-Bit On',src:"__T3__"},
  {n:'I Love My 8-Bit Game Console',src:"__T4__"},
];
const AUD={on:true,vol:.45,track:0,el:null,key:null,fade:null,sfx:true,sfxVol:.55};
try{
  const a=JSON.parse(localStorage.getItem('btd_audio')||'null');
  if(a){
    AUD.on=a.on!==false;
    AUD.vol=Math.min(1,Math.max(0,Number.isFinite(a.vol)?a.vol:.45));
    AUD.track=Number.isInteger(a.track)&&a.track>=0&&a.track<TRACKS.length?a.track:0;
    AUD.sfx=a.sfx!==false;
    AUD.sfxVol=Math.min(1,Math.max(0,Number.isFinite(a.sfxVol)?a.sfxVol:.55));
  }
}catch(e){}
function audSave(){try{localStorage.setItem('btd_audio',JSON.stringify({on:AUD.on,vol:AUD.vol,track:AUD.track,sfx:AUD.sfx,sfxVol:AUD.sfxVol}))}catch(e){}}
function musicTarget(){
  if(!AUD.on||document.visibilityState==='hidden')return null;
  const sc=typeof APP!=='undefined'?APP.screen:'start';
  if(sc==='start')return{key:'start',src:START_SRC,loop:true};
  return{key:'t'+AUD.track,src:TRACKS[AUD.track].src,loop:false};
}
function fadeOut(){
  const a=AUD.el;if(!a||AUD.fade)return;
  AUD.fade=setInterval(()=>{
    a.volume=Math.max(0,a.volume-.1);
    if(a.volume<=.01){clearInterval(AUD.fade);AUD.fade=null;a.pause();AUD.el=null;AUD.key=null;musicSync()}
  },50);
}
function musicSync(){
  const t=musicTarget();
  if(AUD.fade){if(t&&t.key===AUD.key){clearInterval(AUD.fade);AUD.fade=null;AUD.el.volume=AUD.vol}else return}
  if(!t){if(AUD.el&&!AUD.el.paused){if(document.visibilityState==='hidden')AUD.el.pause();else fadeOut()}return}
  if(AUD.el&&AUD.key!==t.key){if(!AUD.el.paused){fadeOut();return}AUD.el=null;AUD.key=null}
  if(!AUD.el){const a=new Audio(t.src);a.loop=t.loop;a.preload='auto';a.onended=musicEnded;AUD.el=a;AUD.key=t.key}
  AUD.el.volume=AUD.vol;
  if(AUD.el.paused){const p=AUD.el.play();if(p&&p.catch)p.catch(()=>{})}
}
function musicEnded(){if(AUD.key&&AUD.key[0]==='t')skipTrack(1)}
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{if(musicTarget()&&(!AUD.el||AUD.el.paused))musicSync()},{passive:true}));
document.addEventListener('visibilitychange',musicSync);

// Synthesized SFX
let _ac=null;
const SFX={
  pickup:[[587,.06,'triangle'],[880,.12,'triangle',.06]],
  deliver:[[784,.07,'square'],[988,.08,'square',.07],[1319,.18,'square',.14]],
  combo:[[880,.06,'square'],[1175,.07,'square',.06],[1568,.16,'square',.13],[1760,.2,'triangle',.2]],
  boost:[[220,.08,'sawtooth'],[380,.12,'triangle',.05],[560,.1,'triangle',.12]],
  fuel:[[360,.05,'sine'],[480,.07,'sine',.05]],
  tea:[[660,.07,'sine'],[990,.12,'sine',.06]],
  fine:[[620,.11,'sawtooth'],[440,.14,'sawtooth',.11],[620,.14,'sawtooth',.24]],
  rain:[[320,.08,'sine'],[260,.12,'sine',.07]],
  buy:[[523,.07,'square'],[659,.07,'square',.07],[784,.14,'square',.14]],
  win:[[523,.09,'square'],[659,.09,'square',.09],[784,.1,'square',.18],[1047,.26,'square',.28]],
  bad:[[196,.13,'sawtooth'],[147,.2,'sawtooth',.11]],
  tick:[[680,.02,'triangle']],
};
function sfx(n){
  if(!AUD.sfx||AUD.sfxVol<=0||!SFX[n])return;
  try{
    _ac=_ac||new (window.AudioContext||window.webkitAudioContext)();
    if(_ac.state==='suspended')_ac.resume();
    const t0=_ac.currentTime,base=n==='tick'?.045:.14;
    SFX[n].forEach(([f,d,w,at=0])=>{
      const o=_ac.createOscillator(),v=_ac.createGain();
      o.type=w;o.frequency.value=f;
      v.gain.setValueAtTime(base*AUD.sfxVol,t0+at);
      v.gain.exponentialRampToValueAtTime(.0001,t0+at+d);
      o.connect(v);v.connect(_ac.destination);o.start(t0+at);o.stop(t0+at+d+.02);
    });
  }catch(e){}
}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.disabled)sfx('tick')},{passive:true});
function setSfxVolume(v){AUD.sfxVol=Math.min(1,Math.max(0,(parseInt(v)||0)/100));audSave();const l=document.getElementById('sfx-lbl');if(l)l.textContent=Math.round(AUD.sfxVol*100)+'%'}
function sfxPreview(){sfx('deliver')}
function toggleSfx(){AUD.sfx=!AUD.sfx;audSave();if(AUD.sfx)sfx('deliver');renderUI()}
function openSettings(){
  if(APP.modal&&APP.modal.type!=='pause')return;
  const fromPause=APP.modal&&APP.modal.type==='pause';
  if(!fromPause&&APP.screen==='play'&&!GT.paused)setPaused(true);
  APP.modal={type:'settings',from:fromPause?'pause':(APP.screen==='play'?'play':null)};
  renderUI();
}
function closeSettings(){
  if(!APP.modal||APP.modal.type!=='settings')return;
  const from=APP.modal.from;
  if(from==='pause'){APP.modal={type:'pause'};renderUI();return}
  APP.modal=null;
  if(from==='play')setPaused(false);
  renderUI();
}
function toggleMusic(){AUD.on=!AUD.on;audSave();musicSync();renderUI()}
function skipTrack(d){
  AUD.track=(AUD.track+d+TRACKS.length)%TRACKS.length;audSave();
  if(AUD.el&&AUD.key&&AUD.key[0]==='t'){clearInterval(AUD.fade);AUD.fade=null;AUD.el.onended=null;AUD.el.pause();AUD.el=null;AUD.key=null}
  musicSync();
  if(APP.modal&&APP.modal.type==='settings')renderUI();
}
function setVolume(v){
  AUD.vol=Math.min(1,Math.max(0,(parseInt(v)||0)/100));audSave();
  if(AUD.el&&!AUD.fade)AUD.el.volume=AUD.vol;
  const l=document.getElementById('vol-lbl');if(l)l.textContent=Math.round(AUD.vol*100)+'%';
}
function sndBtnSync(){
  const b=document.getElementById('snd-btn');if(!b)return;
  b.hidden=false;
  b.innerHTML=ic((AUD.on&&AUD.vol>0)||(AUD.sfx&&AUD.sfxVol>0)?'sound':'mute',22);
  b.setAttribute('aria-label',T('Cài đặt âm thanh','Sound settings'));
  if(typeof pauseBtnSync==='function')pauseBtnSync();
}
