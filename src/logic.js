// ===== CONFIG =====
const C={
  startCash:3e6,winTarget:1e8,maxMonths:24,daysPerMonth:30,
  dayDuration:300,// 5 min
  fuelCost:220e3,fuelTime:10,sleepRate:5,// stamina/sec
  payScale:.55,comboChance:.18,comboPay:1.75,comboTime:1.6,comboCost:1.5,
  dailyInterest:0.0006,
  monthly:[
    {n:T('Thuê phòng trọ','Room rent'),c:25e5},{n:T('Điện nước','Utilities'),c:4e5},{n:T('Ăn uống','Food'),c:15e5},
    {n:T('Điện thoại','Phone'),c:2e5},{n:T('Bảo hiểm xe','Bike insurance'),c:3e5},{n:T('Trả góp xe','Bike installment'),c:16e5},
  ],
  jobs:{
    food:{id:'food',icon:'bowl',name:T('ĐỒ ĂN','FOOD'),earn:'16k-33k',sta:15,fuel:5,min:3e4,max:6e4},
    goods:{id:'goods',icon:'box',name:T('HÀNG HÓA','GOODS'),earn:'33k-72k',sta:20,fuel:9,min:6e4,max:13e4},
  },
};
const BILLS=C.monthly.reduce((s,b)=>s+b.c,0);
const SWEET_LO=55,SWEET_HI=72;

// ===== UPGRADES =====
const UPGS=[
  {id:'gps',   name:T('GPS thông minh','Smart GPS'),    icon:'gps',   cost:12e5,desc:T('-50% kẹt xe & hủy đơn. Phí 150K/tháng','-50% traffic jams & cancelled orders. Fee 150K/month'),cat:T('Phụ tùng','Parts'),fee:15e4},
  {id:'insure',name:T('Bảo hiểm mở rộng','Extended insurance'),  icon:'bank',  cost:2e6, desc:T('-60% chi phí tai nạn. Phí 300K/tháng','-60% accident costs. Fee 300K/month'),cat:T('Phụ tùng','Parts'),fee:3e5},
  {id:'heat',  name:T('Túi giữ nhiệt','Insulated bag'),     icon:'bowl',  cost:8e5, desc:T('Đồ ăn +25%, hàng hóa -10% (chọn 1 trong 2 túi)','Food +25%, goods -10% (pick 1 of 2 bags)'),cat:T('Túi giao hàng','Delivery bags'),grp:'bag'},
  {id:'crate', name:T('Thùng hàng lớn','Large cargo box'),    icon:'box',   cost:12e5,desc:T('Hàng hóa +20%, đồ ăn -10% (chọn 1 trong 2 túi)','Goods +20%, food -10% (pick 1 of 2 bags)'),cat:T('Túi giao hàng','Delivery bags'),grp:'bag'},
  {id:'eco',   name:T('Động cơ tiết kiệm','Eco engine'), icon:'fuel',  cost:2e6, desc:T('Xăng -45%, giảm nửa hao mòn xe, giao chậm hơn 10% (chọn 1 trong 2 động cơ)','Fuel -45%, half bike wear, 10% slower (pick 1 of 2 engines)'),cat:T('Động cơ','Engine'),grp:'eng'},
  {id:'turbo', name:T('Động cơ mạnh','Power engine'),      icon:'speed', cost:5e6, desc:T('Thể lực -20%, giao nhanh hơn 25%, xăng +35% (chọn 1 trong 2 động cơ)','Stamina -20%, 25% faster, fuel +35% (pick 1 of 2 engines)'),cat:T('Động cơ','Engine'),grp:'eng'},
  {id:'tire2', name:T('Lốp chống thủng','Puncture-proof tires'),   icon:'gear',  cost:3e6, desc:T('Tai nạn làm mất ít độ bền hơn 40%','Accidents cost 40% less durability'),cat:T('Mở khóa 25TR','Unlock 25M'),req:25e6},
  {id:'prio',  name:T('Ứng dụng ưu tiên','Priority app'),  icon:'star',  cost:6e6, desc:T('Thấy 4 đơn mỗi lượt, nhiều đơn gấp hơn','See 4 orders per round, more rush orders'),cat:T('Mở khóa 50TR','Unlock 50M'),req:5e7},
  {id:'vip',   name:T('Thẻ đối tác vàng','Gold partner card'),  icon:'trophy',cost:1e7, desc:T('+15% thu nhập mọi đơn','+15% earnings on every order'),cat:T('Mở khóa 75TR','Unlock 75M'),req:75e6},
  {id:'fix_s', name:T('Sửa chữa nhẹ','Minor repair'),      icon:'wrench',cost:5e5, desc:T('+30% độ bền xe','+30% bike durability'),cat:T('Sửa xe','Bike repair'),rep:true},
  {id:'fix_f', name:T('Đại tu toàn diện','Full overhaul'),  icon:'gear',  cost:2e6, desc:T('Phục hồi độ bền xe 100%','Restore bike durability to 100%'),cat:T('Sửa xe','Bike repair'),rep:true},
];
const MS=[{at:25e6,reward:1e6},{at:5e7,reward:2e6},{at:75e6,reward:3e6}];   // savings milestones
const DIST=[{n:T('GẦN','NEAR'),earn:.65,sta:.75,fuel:.6,t:6},{n:T('VỪA','MID'),earn:1,sta:1,fuel:1,t:10},{n:T('XA','FAR'),earn:1.4,sta:1.35,fuel:1.6,t:15}];   // t = base delivery seconds
const DRIVE=[{n:T('CHẬM','SLOW'),risk:.4,fuel:.85,t:1.3},{n:T('THƯỜNG','NORMAL'),risk:1,fuel:1,t:1},{n:T('NHANH','FAST'),risk:1.8,fuel:1.2,t:.75}];   // t = time multiplier

// ===== EVENTS =====
const EVTS=[
  {id:'tip',ic:'coin',t:'good',p:.07,ti:T('TIP THÊM!','EXTRA TIP!'),fn:(e)=>{const r=rnd(4e4,2e5);return{cash:r,msg:T(`Khách vui tính, tip ${fm(r)}`,`Friendly customer, tipped ${fm(r)}`)}}},
  {id:'vip',ic:'star',t:'good',p:.04,ti:T('ĐƠN VIP!','VIP ORDER!'),fn:(e)=>{return{cash:e,msg:T(`VIP! Thù lao x2, thêm ${fm(e)}`,`VIP! Double pay, +${fm(e)}`)}}},
  {id:'bon',ic:'trophy',t:'good',p:.02,ti:T('HỆ THỐNG THƯỞNG!','SYSTEM BONUS!'),fn:(e)=>{const r=rnd(3e5,1e6);return{cash:r,msg:T(`Hệ thống thưởng tài xế: +${fm(r)}`,`The system rewards the driver: +${fm(r)}`)}}},
  {id:'brk',ic:'wrench',t:'bad',p:.03,ti:T('XE HỎNG!','BIKE BROKE!'),fn:(e)=>{const r=rnd(25e4,85e4);return{cash:-r,hp:-20,msg:T(`Sửa xe khẩn: -${fm(r)}`,`Emergency repair: -${fm(r)}`)}}},
  {id:'fin',ic:'warn',t:'bad',p:.03,ti:T('BỊ PHẠT!','FINED!'),fn:(e)=>{const r=rnd(12e4,36e4);return{cash:-r,msg:T(`CSGT phạt: -${fm(r)}`,`Traffic police fine: -${fm(r)}`)}}},
  {id:'crs',ic:'warn',t:'bad',p:.02,ti:T('VA CHẠM!','CRASH!'),fn:(e)=>{const r=rnd(18e4,54e4);return{cash:-r,hp:-15,msg:T(`Bồi thường: -${fm(r)}`,`Compensation: -${fm(r)}`)}}},
  {id:'cnl',ic:'skull',t:'neu',p:.04,ti:T('KHÁCH HỦY!','CUSTOMER CANCELLED!'),fn:(e)=>{return{cash:0,sta:-10,skip:true,msg:T(`Khách hủy sau khi đến!`,`Customer cancelled after you arrived!`)}}},
  {id:'jam',ic:'warn',t:'neu',p:.05,ti:T('KẸT XE!','TRAFFIC JAM!'),fn:(e)=>{return{cash:0,sta:-15,msg:T(`Kẹt xe kinh hoàng!`,`Terrible traffic jam!`)}}},
  {id:'rain',ic:'cloud',t:'bad',p:.01,ti:T('MƯA TO!','HEAVY RAIN!'),fn:(e)=>{return{cash:0,rain:true,msg:T(`Thu nhập giảm 40% hôm nay`,`Earnings down 40% today`)}}},
];

// ===== STATE =====
let g={};let modal=null;
let dlvTmr,animTmr,dayTmr;

function init(){
  g={
    cash:C.startCash,savings:0,month:1,day:1,
    stamina:100,fuel:100,vehicleHp:100,
    stars:5.0,streak:0,
    dayTimeLeft:C.dayDuration,
    dailyEarned:0,dailySpent:0,dOrders:0,dBest:0,dMishap:0,prevNet:0,
    earned:0,delivered:0,totalDelivered:0,
    upgrades:{},log:[],
    phase:'start',activeAnim:null,
    rainToday:false,
    profile:defProfile(),reviews:[],starHist:[],
    drive:1,offers:[],ms:[],fin:{earn:0,fuel:0,repair:0,accident:0,bills:0,upg:0,life:0,otherIn:0},
  };
  Object.assign(g,lifeDefaults());
  g.offers=genOffers();
  modal=null;
  clearTmrs();
}

// ===== HELPERS =====
function fm(n){
  if(!n&&n!==0)return'—';
  const a=Math.abs(Math.round(n));
  const s=n<0?'-':'';
  if(a>=1e6)return s+(a/1e6%1?((a/1e6).toFixed(1)):(a/1e6))+T('TR','M');
  if(a>=1e3)return s+Math.round(a/1e3)+'K';
  return s+a.toLocaleString(NUM_LOCALE);
}
function ff(n){return(n<0?'-':'')+Math.abs(Math.round(n)).toLocaleString(NUM_LOCALE)+T(' đ',' VND')}
function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function addLog(m,t='info'){g.log.unshift({m,t});if(g.log.length>20)g.log.pop()}
function up(id){return !!(g.upgrades&&g.upgrades[id])}
function streakBonusPct(s){return s>=8?15:s>=5?10:s>=3?5:0}
function canBuyAnyUpg(){
  if(g.vehicleHp<40)return true;
  return UPGS.some(u=>!u.rep&&!g.upgrades[u.id]&&(!u.req||g.ms.includes(u.req))&&g.cash>=u.cost);
}
// GPS halves jams and cancellations; rush hour doubles jams; a worn bike breaks down more; riding fast raises accident/fine odds.
function evtChance(e){
  let p=e.p;
  if((e.id==='jam'||e.id==='cnl')&&up('gps'))p*=.5;
  if(e.id==='jam'&&isPeak())p*=2;
  if(e.id==='brk')p*=1+(100-g.vehicleHp)/50;
  if(e.id==='brk'||e.id==='crs'||e.id==='fin')p*=DRIVE[g.drive].risk;
  return p;
}
function rollEvt(){let r=Math.random(),c=0;for(const e of EVTS){c+=evtChance(e);if(r<c)return e;}return null}
// a failed delivery (no pay) cannot earn a customer tip, VIP bonus or reward: only bad events can still happen
function rollEvtFor(earn){const e=rollEvt();return(e&&earn<=0&&e.t==='good')?null:e}
function clearTmrs(){stopAllT();_dlvRafId&&cancelAnimationFrame(_dlvRafId);_dlvRafId=0}

// ===== SAVE / LOAD (localStorage key btd_v2, same shape as older saves) =====
let _saveWarned=false;
function canPersist(){
  if(!g||!g.phase)return false;
  if(['start','win','lose','anim-refuel'].includes(g.phase))return false;
  if(modal&&(modal.type==='dayEnd'||modal.type==='monthEnd'))return false;
  return true;
}
function save(){
  if(!canPersist())return;
  const fixed=repairState(g);if(fixed.length)console.warn('[btd] repaired state fields:',fixed.join(', '));
  try{localStorage.setItem('btd_v2',JSON.stringify(g));}
  catch(e){if(!_saveWarned){_saveWarned=true;toast(T('KHÔNG LƯU ĐƯỢC TIẾN TRÌNH TRÊN TRÌNH DUYỆT NÀY','CAN\'T SAVE PROGRESS IN THIS BROWSER'),'warn');}}
}
function load(){try{const s=localStorage.getItem('btd_v2');return s?JSON.parse(s):null;}catch(e){return null}}
function saneSave(s){
  return !!s&&typeof s==='object'&&['cash','savings','month','day','stamina','fuel','vehicleHp'].every(k=>Number.isFinite(s[k]));
}
function hasSave(){const s=load();return saneSave(s)&&!['start','win','lose'].includes(s.phase)}
function restore(s){
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,Number.isFinite(v)?v:lo));
  g=s;normalizeState();
  g.upgrades=g.upgrades&&typeof g.upgrades==='object'?g.upgrades:{};
  g.log=Array.isArray(g.log)?g.log:[];
  g.stamina=clamp(g.stamina,0,100);g.fuel=clamp(g.fuel,0,fuelMax());g.vehicleHp=clamp(g.vehicleHp,0,100);
  g.month=clamp(g.month,1,C.maxMonths);g.day=clamp(g.day,1,C.daysPerMonth);
  g.dayTimeLeft=clamp(g.dayTimeLeft,1,C.dayDuration);
  g.cash=Math.round(g.cash);g.savings=Math.max(0,Math.round(g.savings));
  ['dailyEarned','dailySpent','dOrders','dBest','dMishap','prevNet','earned','delivered','totalDelivered','streak'].forEach(k=>{g[k]=Number.isFinite(g[k])?Math.max(k==='prevNet'?-1e13:0,Math.round(g[k])):0});
  g.rainToday=!!g.rainToday;
  const od=g.upgrades,nu={};
  Object.keys(od).forEach(k=>{const u=UPGS.find(x=>x.id===k);if(u&&!u.rep&&od[k])nu[k]=true});
  if(od.engine)nu.turbo=true;if(od.heatbag)nu.heat=true;
  if(od.tires)g.cash+=15e5;if(od.tank)g.cash+=2e6;
  g.upgrades=nu;
  g.drive=[0,1,2].includes(g.drive)?g.drive:1;
  if(!Array.isArray(g.ms))g.ms=MS.filter(m=>g.savings>=m.at).map(m=>m.at);
  lifeFix(g);
  g.fin=Object.assign({earn:0,fuel:0,repair:0,accident:0,bills:0,upg:0,life:0,otherIn:0},g.fin&&typeof g.fin==='object'?g.fin:{});
  if(!Array.isArray(g.offers)||!g.offers.length||!g.offers.every(o=>o&&C.jobs[o.type]&&DIST[o.dist]&&Number.isFinite(o.base)))g.offers=genOffers();
  clearTmrs();modal=null;DLV=null;g.activeAnim=null;g.phase='game';
}
function earnMult(){return g.vehicleHp>=70?1:g.vehicleHp>=50?.85:g.vehicleHp>=30?.7:.55}

// ===== ORDERS =====
function hourOf(){return 6+16*(1-g.dayTimeLeft/C.dayDuration)}
function isPeak(){const h=hourOf();return(h>=11&&h<13)||(h>=17&&h<19)}
function dayPart(){const h=hourOf();return h<8?'dawn':h<17?'day':h<19.5?'dusk':'night'}
function sunPos(){const p=Math.min(1,Math.max(0,(hourOf()-6)/16)),y=58-Math.sin(p*Math.PI)*42;return`left:${(6+p*80).toFixed(1)}%;top:${y.toFixed(0)}px`}
function sceneSync(){
  const sc=document.getElementById('hscene');if(!sc)return;
  sc.dataset.t=dayPart();sc.dataset.spd=String(g.drive);
  sc.classList.toggle('go',!!DLV);
  sc.classList.toggle('rainy',!!g.rainToday);
  sc.classList.toggle('worn',g.vehicleHp<30);
  const s=sc.querySelector('.sun');if(s)s.style.cssText=sunPos();
}
function fmH(){const h=hourOf(),H=Math.floor(h),M=Math.floor((h-H)*6)*10;return(H<10?'0':'')+H+':'+(M<10?'0':'')+M}
function genOffer(peak){
  const type=Math.random()<.5?'food':'goods',job=C.jobs[type];
  const r=Math.random(),dist=r<.35?0:r<.75?1:2,combo=Math.random()<C.comboChance;
  const rush=Math.random()<(peak?.35:.2)+(up('prio')?.1:0);
  const base=rnd(job.min,job.max)*DIST[dist].earn*(rush?1.7:1)*(peak?1.25:1)*(combo?C.comboPay:1)*C.payScale;
  return{type,dist,rush,combo,peak:!!peak,base:Math.round(base/1000)*1000};
}
function genOffers(){const n=up('prio')?4:3,p=isPeak(),r=[];for(let i=0;i<n;i++)r.push(genOffer(p));return r}
function offerCost(o){
  const job=C.jobs[o.type],d=DIST[o.dist];
  const cb=o.combo?C.comboCost:1,sta=job.sta*d.sta*cb*(up('turbo')?.8:1);
  const fuel=job.fuel*d.fuel*cb*DRIVE[g.drive].fuel*(up('eco')?.55:up('turbo')?1.35:1);
  return{sta:Math.max(4,Math.round(sta)),fuel:Math.max(1,Math.round(fuel))};
}
function offerTime(o){return Math.max(3,Math.round(DIST[o.dist].t*DRIVE[g.drive].t*(o.rush?.8:1)*(o.combo?C.comboTime:1)*(up('eco')?1.1:up('turbo')?.75:1)))}
function offerPay(o){
  let e=o.base;
  if(g.rainToday)e*=.6;
  if(up('heat'))e*=o.type==='food'?1.25:.9;
  if(up('crate'))e*=o.type==='goods'?1.2:.9;
  if(up('vip'))e*=1.15;
  return Math.floor(e*earnMult());
}
function canDoOffer(o){const c=offerCost(o);return !isSick()&&g.stamina>=c.sta&&g.fuel>=c.fuel&&g.vehicleHp>0}
function offerWhy(o){
  const c=offerCost(o);
  if(isSick())return T(`đang ốm, còn nghỉ ${g.sickDays} ngày`,`sick, ${g.sickDays} days of rest left`);
  if(g.vehicleHp<=0)return T('xe hỏng, cần sửa ở mục Nâng cấp','bike broken, repair it in Upgrades');
  const lack=[];
  if(g.fuel<c.fuel)lack.push(T(`xăng (cần ${c.fuel}%, còn ${g.fuel}%)`,`fuel (need ${c.fuel}%, have ${g.fuel}%)`));
  if(g.stamina<c.sta)lack.push(T(`thể lực (cần ${c.sta}, còn ${g.stamina})`,`stamina (need ${c.sta}, have ${g.stamina})`));
  return lack.length?T('thiếu '+lack.join(' và '),'lacking '+lack.join(' and ')):'';
}
function refreshOffers(){
  if(modal||g.activeAnim||g.phase!=='game')return;
  if(g.dayTimeLeft<=10){toast(T('KHÔNG ĐỦ THỜI GIAN ĐỂ ĐỔI ĐƠN','NOT ENOUGH TIME TO REFRESH ORDERS'),'warn');return}
  g.dayTimeLeft-=8;g.offers=genOffers();save();render();
}
function setDrive(i){
  if(modal||g.activeAnim||g.phase!=='game'||![0,1,2].includes(i))return;
  g.drive=i;save();render();
}
function persistNow(patch){try{localStorage.setItem('btd_v2',JSON.stringify(Object.assign({},g,{phase:'game',activeAnim:null},patch||{})))}catch(e){}}
function fuelMax(){return 100}

// ===== DAY TIMER =====
function startDayTimer(){
  stopT(dayTmr);
  dayTmr=every(1000,()=>{if(!modal)dayStep()});
}
function dayStep(){
  const busy=!!DLV||g.phase==='anim-refuel';
  if(g.dayTimeLeft>0)g.dayTimeLeft--;
  const el=document.getElementById('day-tmr');
  if(el)el.textContent=fmT(g.dayTimeLeft);
  const ck=document.getElementById('clk');
  if(ck){const pk=isPeak();ck.textContent=fmH();ck.classList.toggle('peak',pk)}
  if(g.dayTimeLeft%5===0)sceneSync();
  if(g.dayTimeLeft>0&&g.dayTimeLeft%10===0)save();
  if(g.dayTimeLeft<=0&&!busy){stopT(dayTmr);triggerDayEnd();return false}
  return true;
}
function fmT(s){const m=Math.floor(s/60);const sc=s%60;return`${m}:${sc<10?'0':''}${sc}`}

const HOLD_MS=1500;
// ===== ACTIONS =====
function startGame(fresh){
  if(!fresh){const s=load();if(saneSave(s)&&!['start','win','lose'].includes(s.phase)){restore(s);lifeResume();startDayTimer();render();toast(T('GAME CŨ ĐÃ TẢI!','SAVED GAME LOADED!'));return;}}
  if(fresh){const old=load(),keep=(old&&old.profile)||g.profile;init();g.profile=Object.assign(defProfile(),keep);}
  g.phase='game';addLog(T('Bắt đầu hành trình!','Journey begins!'),'info');
  startDayTimer();save();render();
}

function doDelivery(i){
  if(modal||g.activeAnim||g.phase!=='game')return;
  const o=g.offers[i];if(!o)return;
  const c=offerCost(o);
  if(!canDoOffer(o)){toast(g.vehicleHp<=0?T('XE HỎNG QUÁ NẶNG!','BIKE TOO DAMAGED!'):g.fuel<c.fuel?T('HẾT XĂNG!','OUT OF FUEL!'):T('HẾT THỂ LỰC!','OUT OF STAMINA!'),'bad');return;}
  g.stamina=Math.max(0,g.stamina-c.sta);
  g.fuel=Math.max(0,g.fuel-c.fuel);
  const earn=offerPay(o);
  g.offers[i]=genOffer(isPeak());
  persistNow();
  floatText(`-${c.sta} ${T('TL','STA')} · -${c.fuel}%`,'or');
  startDelivery(i,o,earn);
}

function rfUnit(){return Math.round(C.fuelCost/fuelMax())}
function doRefuel(){
  if(modal||g.activeAnim||g.phase!=='game')return;
  if(g.fuel>=fuelMax()-2){toast(T('BÌNH ĐÃ GẦN ĐẦY!','TANK IS ALMOST FULL!'));return;}
  const maxAdd=Math.min(fuelMax()-g.fuel,Math.floor(Math.max(0,g.cash)/rfUnit()));
  modal={type:'refuel',target:g.fuel+Math.max(0,maxAdd)};
  render();
}
function rfPreset(mode){
  if(!modal||modal.type!=='refuel')return;
  const maxAdd=Math.min(fuelMax()-g.fuel,Math.floor(Math.max(0,g.cash)/rfUnit()));
  const add=mode==='full'?maxAdd:Math.min(maxAdd,mode);
  const val=g.fuel+Math.max(0,add);
  const sl=document.getElementById('rf-slider');if(sl)sl.value=val;
  rfSlide(val);
}
function rfInfo(){
  const t=modal.target,fill=Math.max(0,t-g.fuel);
  const cost=fill*rfUnit();
  return{t,fill,cost,ok:g.cash>=cost};
}
function rfSlide(v){
  if(!modal||modal.type!=='refuel')return;
  modal.target=parseInt(v)||g.fuel;
  const i=rfInfo(),$=id=>document.getElementById(id);
  if($('rf-fill'))$('rf-fill').style.width=(i.t/fuelMax()*100)+'%';
  if($('rf-lbl'))$('rf-lbl').textContent=i.t+'/'+fuelMax()+'%';
  if($('rf-add'))$('rf-add').textContent=i.fill+'%';
  if($('rf-cost'))$('rf-cost').textContent=ff(i.cost);
  if($('rf-warn'))$('rf-warn').hidden=i.ok||i.fill===0;
  if($('rf-go'))$('rf-go').disabled=!i.ok||i.fill===0;
}
function rfConfirm(){
  if(!modal||modal.type!=='refuel')return;
  const i=rfInfo();
  if(i.fill<=0)return;
  if(!i.ok){toast(T('KHÔNG ĐỦ TIỀN!','NOT ENOUGH MONEY!'),'bad');return;}
  const startFuel=g.fuel,val=i.t,fillable=i.fill,cost=i.cost;
  modal=null;
  g.cash-=cost;g.dailySpent+=cost;g.fin.fuel+=cost;
  persistNow({fuel:val});
  g.activeAnim={type:'refuel',timeLeft:3,total:3,targetFuel:val,startFuel,costPaid:cost};
  g.phase='anim-refuel';
  render();
  refuelVisual(startFuel,val,3000);
  animTmr=every(1000,()=>{
    g.activeAnim.timeLeft--;
    const tEl=document.getElementById('fuel-txt');
    if(tEl)tEl.textContent=g.activeAnim.timeLeft>0?g.activeAnim.timeLeft+T('s còn lại','s left'):T('Hoàn tất!','Done!');
    if(g.activeAnim.timeLeft<=0){
      stopT(animTmr);
      g.fuel=val;
      const f=document.getElementById('fuel-fill'),p=document.getElementById('fuel-pct');
      if(f)f.style.width=val+'%';if(p)p.textContent=val+'%';
      addLog(T('Đổ xăng +','Refuel +')+fillable+'%: -'+ff(cost),'cost');
      after(HOLD_MS,()=>{if(g.phase!=='anim-refuel')return;g.activeAnim=null;g.phase='game';save();render();});
    }
  });
}

function refuelVisual(a,b,ms){
  const t0=gnow();
  (function step(){
    if(g.phase!=='anim-refuel')return;
    const k=Math.min(1,Math.max(0,(gnow()-t0)/ms)),v=a+(b-a)*k;
    const el=document.getElementById('fuel-pct'),f=document.getElementById('fuel-fill');
    if(el)el.textContent=Math.round(v)+'%';
    if(f)f.style.width=v+'%';
    if(k<1)requestAnimationFrame(step);
  })();
}

function doSleep(){
  if(modal||g.activeAnim||g.phase!=='game')return;
  if(g.stamina>=100){toast(T('THỂ LỰC ĐÃ ĐẦY!','STAMINA IS FULL!'));return;}
  g.activeAnim={type:'sleep'};g.phase='anim-sleep';render();
  animTmr=every(1000,()=>{
    g.stamina=Math.min(100,g.stamina+C.sleepRate);
    const bar=document.getElementById('sleep-bar');
    const txt=document.getElementById('sleep-txt');
    if(bar)bar.style.width=g.stamina+'%';
    if(txt)txt.textContent=g.stamina+'/100';
    if(g.stamina>=100){
      stopT(animTmr);
      addLog(T('Nghỉ ngơi đủ giấc (','Fully rested (')+g.stamina+'/100)','info');
      const sb=document.querySelector('.anim .btn');if(sb)sb.disabled=true;
      after(HOLD_MS,()=>{if(g.phase!=='anim-sleep')return;g.activeAnim=null;g.phase='game';save();render();});
    }
  });
}
function stopSleep(){
  stopT(animTmr);
  addLog(T('Dừng nghỉ — thể lực: ','Stopped resting — stamina: ')+g.stamina+'/100','info');
  g.activeAnim=null;g.phase='game';
  save();render();
}
function askEndDay(){
  if(modal||g.activeAnim||g.phase!=='game')return;
  modal={type:'confirmEnd'};render();
}
function startClick(fresh){
  startGame(fresh);
  let seen=false;try{seen=!!localStorage.getItem('btd_tut')}catch(e){}
  if(!seen){if(g.phase==='game'&&!modal){modal={type:'tut',i:0};render()}}
}
function tutDone(){try{localStorage.setItem('btd_tut','1')}catch(e){}modal=null;render()}
function doEndDay(){
  if(modal||g.activeAnim||g.phase!=='game')return;
  stopT(dayTmr);
  triggerDayEnd();
}
function doSickRest(){
  if(!isSick()||modal||g.activeAnim||g.phase!=='game')return;
  stopT(dayTmr);
  addLog(T('Ở nhà nghỉ dưỡng bệnh','Rested at home while sick'),'info');
  triggerDayEnd();
}

function advanceDay(){
  if(g.day<C.daysPerMonth)g.day++;
  g.dayTimeLeft=C.dayDuration;g.offers=genOffers();
  lifeNewDay();lifeRoll();
  startDayTimer();render();
}

function doSave(a){
  if(g.phase!=='game'&&g.phase!=='anim-sleep')return;
  let amt=a==='all'?Math.max(0,g.cash-5e5):a;
  if(amt<=0||amt>g.cash){toast(T('KHÔNG ĐỦ TIỀN!','NOT ENOUGH MONEY!'),'bad');return;}
  g.cash-=amt;g.savings+=amt;
  addLog(T('Gửi tiết kiệm: +','Deposited to savings: +')+ff(amt),'save');
  floatText(`+${fm(amt)} ${T('TIẾT KIỆM','SAVED')}`,'gold');
  if(netWin()){finish(true);return;}
  const ms=checkMilestones();if(ms.length)modal={type:'milestone',list:ms};
  save();render();
}

function checkMilestones(){
  const hit=[];
  MS.forEach(m=>{if(g.savings>=m.at&&!g.ms.includes(m.at)){g.ms.push(m.at);g.cash+=m.reward;g.fin.otherIn=(g.fin.otherIn||0)+m.reward;addLog(T('Mốc '+fm(m.at)+': thưởng '+ff(m.reward),'Milestone '+fm(m.at)+': reward '+ff(m.reward)),'earn');hit.push(m)}});
  return hit;
}

function doWd(a){
  if(g.phase!=='game')return;
  let amt=a==='all'?g.savings:a;
  if(amt<=0||amt>g.savings){toast(T('KHÔNG ĐỦ SỐ DƯ!','INSUFFICIENT BALANCE!'),'bad');return;}
  g.savings-=amt;g.cash+=amt;
  addLog(T('Rút tiết kiệm: ','Withdrew from savings: ')+ff(amt),'info');
  floatText(`+${fm(amt)}`,'cy');
  save();render();
}

function goUpgrade(){if(g.phase==='game'){g.phase='upgrade';render();}}
function goGame(){if(g.phase==='upgrade'||g.phase==='profile'){g.phase='game';render();}}

function buyUpgrade(id){
  const u=UPGS.find(x=>x.id===id);
  if(!u)return;
  if(u.req&&!g.ms.includes(u.req)){toast(T('CHƯA MỞ KHÓA — CẦN '+fm(u.req)+' TIẾT KIỆM','LOCKED — NEED '+fm(u.req)+' SAVINGS'),'warn');return;}
  if(g.upgrades[u.id]&&!u.rep){toast(T('BẠN ĐÃ CÓ NÂNG CẤP NÀY','YOU ALREADY OWN THIS UPGRADE'),'warn');return;}
  if(u.rep&&g.vehicleHp>=100){toast(T('XE CÒN NGUYÊN VẸN, KHÔNG CẦN SỬA','BIKE IS INTACT, NO REPAIR NEEDED'),'warn');return;}
  if(g.cash<u.cost){toast(T('KHÔNG ĐỦ TIỀN!','NOT ENOUGH MONEY!'),'bad');return;}
  sfx('buy');g.cash-=u.cost;g.dailySpent+=u.cost;
  if(u.rep)g.fin.repair+=u.cost;else g.fin.upg+=u.cost;
  if(id==='fix_s'){g.vehicleHp=Math.min(100,g.vehicleHp+30);}
  else if(id==='fix_f'){g.vehicleHp=100;}
  else{
    const other=u.grp&&UPGS.find(x=>x.grp===u.grp&&x.id!==u.id&&g.upgrades[x.id]);
    if(other){delete g.upgrades[other.id];addLog(T(`Thay ${other.name} bằng ${u.name}`,`Replaced ${other.name} with ${u.name}`),'info');}
    g.upgrades[u.id]=true;
  }
  addLog(T(`Mua ${u.name}: -${ff(u.cost)}`,`Bought ${u.name}: -${ff(u.cost)}`),'cost');
  save();render();
  burst(16,FX_COIN,{y:innerHeight*.25});
  const bc=document.querySelector('.bike-card');if(bc){bc.classList.add('flash');setTimeout(()=>bc.classList.remove('flash'),420)}
  toast(T('ĐÃ MUA!','PURCHASED!'));
}

// ===== DELIVERY (60 FPS smooth progress bar inside the order card + sweet-spot weave) =====
let DLV=null,RVNEW=null,_dlvRafId=0,_dlvLastSec=-1;
function dlvLeft(){return DLV?Math.max(0,DLV.dur-(gnow()-DLV.start)/1000):0}
function startDelivery(i,o,earn){
  DLV={i,o,earn,start:gnow(),dur:offerTime(o),ups:Object.assign({},g.upgrades),boosted:false,sweetHit:false};
  g.activeAnim={type:'deliver'};
  _dlvLastSec=-1;
  render();
  dlvTmr=every(100,dlvTick);
  dlvRafStart();
}
function dlvPaint(){
  if(!DLV)return;
  const left=dlvLeft(),p=Math.min(100,(1-left/DLV.dur)*100);
  const b=document.getElementById('dl-bar'),t=document.getElementById('dl-t'),bk=document.getElementById('dl-bike'),bs=document.getElementById('dl-boost');
  if(b)b.style.width=p.toFixed(2)+'%';
  if(bk)bk.style.left=p.toFixed(2)+'%';
  const sec=Math.ceil(left);
  if(t&&sec!==_dlvLastSec){_dlvLastSec=sec;t.textContent=sec+'s'}
  if(bs){
    const sw=!DLV.boosted&&p>=SWEET_LO&&p<=SWEET_HI;
    bs.disabled=DLV.boosted||p<15||p>85||(!sw&&g.stamina<2);
    bs.classList.toggle('in-sweet',sw);
    if(!DLV.boosted){
      const lbl=sw?T('LÁCH CHUẨN!','PERFECT!'):T('LÁCH -1.5s','WEAVE -1.5s');
      if(bs.textContent!==lbl)bs.textContent=lbl;
    }
  }
}
function dlvRafStart(){
  if(_dlvRafId)cancelAnimationFrame(_dlvRafId);
  (function step(){
    if(!DLV||g.phase!=='game'){_dlvRafId=0;return}
    if(!GT.paused)dlvPaint();
    _dlvRafId=requestAnimationFrame(step);
  })();
}
function dlvTick(){
  if(!DLV)return;
  dlvPaint();
  if(dlvLeft()<=0){if(modal)return;stopT(dlvTmr);if(_dlvRafId){cancelAnimationFrame(_dlvRafId);_dlvRafId=0}completeDelivery()}
}
function dlvBoost(){
  if(!DLV||DLV.boosted||modal||g.phase!=='game')return;
  const p=(1-dlvLeft()/DLV.dur)*100;
  if(p<15||p>85)return;
  const sw=p>=SWEET_LO&&p<=SWEET_HI;
  if(!sw&&g.stamina<2)return;
  if(sw){
    const tip=Math.round(DLV.earn*.1);
    DLV.dur=Math.max(2,DLV.dur-2.5);
    DLV.earn+=tip;
    DLV.sweetHit=true;
    sfx('win');burst(16,FX_COIN);
    floatText(T(`LÁCH CHUẨN! -2.5s +${fm(tip)}`,`PERFECT! -2.5s +${fm(tip)}`),'gold');
    const er=document.getElementById('dl-earn');if(er)er.innerHTML=money(DLV.earn);
  }else{
    g.stamina=Math.max(0,g.stamina-2);
    DLV.dur=Math.max(2,DLV.dur-1.5);
    sfx('coin');burst(8,FX_COIN);
    floatText(T('-1.5s · -2 TL','-1.5s · -2 STA'),'cy');
  }
  DLV.boosted=true;
  boostScene(sw?750:500);
  const b=document.getElementById('dl-boost');
  if(b){b.disabled=true;b.classList.remove('in-sweet');b.textContent=sw?T('CHUẨN!','PERFECT!'):T('ĐÃ LÁCH!','BOOSTED!')}
  const sb=document.getElementById('sta-bar'),sv=document.getElementById('sta-val');
  if(sb){sb.style.width=g.stamina+'%';sb.className=meterColor(g.stamina,25,50)}
  if(sv)sv.textContent=g.stamina;
  persistNow();
  dlvTick();
}
function completeDelivery(){
  const{o,earn}=DLV,job=C.jobs[o.type];
  const nowUps=g.upgrades;g.upgrades=DLV.ups;
  const evt=rollEvtFor(earn),res=evt?evt.fn(earn):null;
  if(res&&res.hp&&up('tire2'))res.hp=Math.round(res.hp*.6);
  const paidBase=res&&res.skip?0:earn;
  const badOrSkip=!!(res&&res.skip)||(!!evt&&evt.t==='bad');
  let streakBonus=0;
  if(badOrSkip){g.streak=0}
  else if(paidBase>0){
    g.streak=(g.streak||0)+1;
    const pct=streakBonusPct(g.streak);
    if(pct>0)streakBonus=Math.round(paidBase*pct/100);
  }
  const paid=paidBase+streakBonus;
  const ok=(g.vehicleHp<30||(evt&&evt.t==='bad'))?1:2;
  RVNEW=(res&&res.skip)?null:addReview(ok,job);
  if(paid>0){
    g.dOrders++;g.dBest=Math.max(g.dBest,paid);g.cash+=paid;g.earned+=paid;g.dailyEarned+=paid;g.fin.earn+=paid;
    burst(streakBonus?34:26,FX_COIN);sfx('coin');
    floatText(`+${fm(paid)}${streakBonus?` (x${g.streak} +${streakBonusPct(g.streak)}%)`:''}`,streakBonus?'gold':'gr');
  }
  if(!(res&&res.skip)){
    g.delivered++;g.totalDelivered++;
    const heavy=o.dist===2||o.combo||(up('turbo')&&o.dist===1);
    if(heavy&&(!up('eco')||g.totalDelivered%2===0))g.vehicleHp=Math.max(0,g.vehicleHp-1);
    if(g.rainToday)lifeGain('health',-1);
  }
  if(evt){
    if(res.hp){
      if(res.cash)res.cash=Math.round(res.cash*(g.upgrades.insure?.4:1));
      g.vehicleHp=Math.max(0,g.vehicleHp+res.hp);
    }
    if(res.rain)g.rainToday=true;
    if(res.sta)g.stamina=Math.max(0,g.stamina+res.sta);
    if(res.cash){g.cash+=res.cash;if(res.cash>0){g.dailyEarned+=res.cash;g.fin.earn+=res.cash}else{g.dailySpent+=Math.abs(res.cash);g.fin.accident+=Math.abs(res.cash)}}
    addLog(`${evt.ti}: ${res.msg}`,evt.t==='good'?'earn':evt.t==='bad'?'cost':'info');
    if(evt.t==='bad'){sfx('bad');g.dMishap++;floatText(res.cash<0?`-${fm(Math.abs(res.cash))}`:T('SỰ CỐ!','MISHAP!'),'red')}
    modal={type:'event',evt,res};
  }
  addLog(`${job.name}${o.combo?T(' ghép',' combo'):''}: ${paid>0?'+'+ff(paid)+(streakBonus?` (streak x${g.streak})`:''):T('không có thu nhập','no income')}`,paid>0?'earn':'cost');
  g.upgrades=nowUps;
  DLV=null;g.activeAnim=null;
  save();
  if(g.vehicleHp<=0)toast(T('XE HỎNG NẶNG! CẦN SỬA NGAY!','BIKE BADLY DAMAGED! REPAIR NOW!'),'bad');
  render();
  if(evt&&evt.t==='bad')shakeScene();
  if(RVNEW){const r=RVNEW;after(3000,()=>{if(RVNEW===r){RVNEW=null;const e=document.getElementById('rv-last');if(e)e.classList.remove('rv-new')}})}
}

// ===== DAY END =====
function finish(win){
  clearTmrs();modal=null;g.activeAnim=null;DLV=null;
  g.phase=win?'win':'lose';
  try{localStorage.removeItem('btd_v2');}catch(e){}
  render();
  if(win){burst(90,FX_WIN,{v:420});after(500,()=>burst(70,FX_WIN,{x:innerWidth*.25,y:innerHeight*.45}));after(900,()=>burst(70,FX_WIN,{x:innerWidth*.75,y:innerHeight*.45}))}
}

function triggerDayEnd(){
  if(g.phase==='anim-sleep'){stopT(animTmr);g.activeAnim=null;g.phase='game';addLog(T('Hết ngày khi đang nghỉ ngơi','The day ended while you were resting'),'info');}
  const interest=Math.floor(g.savings*C.dailyInterest);
  g.savings+=interest;g.fin.otherIn=(g.fin.otherIn||0)+interest;
  if(netWin()){finish(true);return;}
  const ms=checkMilestones();sfx('day');
  modal={type:'dayEnd',earned:g.dailyEarned,spent:g.dailySpent,interest,day:g.day,ms,n:g.dOrders,best:g.dBest,mishap:g.dMishap,prev:g.day>1?g.prevNet:null,stars:g.stars,hp:g.vehicleHp};
  render();
}

function confirmDayEnd(){
  g.prevNet=g.dailyEarned-g.dailySpent;g.dOrders=0;g.dBest=0;g.dMishap=0;g.dailyEarned=0;g.dailySpent=0;g.streak=0;g.wasRain=g.rainToday;g.rainToday=false;modal=null;
  if(g.day>=C.daysPerMonth){triggerMonthEnd();return;}
  advanceDay();save();
}

function monthBonus(del){
  let b=del>=480?35e5:del>=360?2e6:del>=240?1e6:0;
  if(del>=120)b+=g.stars>=4.5?1e6:g.stars>=4?5e5:0;
  return b;
}
function billsTotal(){return BILLS+UPGS.reduce((n,u)=>n+(u.fee&&g.upgrades[u.id]?u.fee:0),0)}
function triggerMonthEnd(){
  stopT(dayTmr);
  const bonus=monthBonus(g.delivered);
  modal={type:'monthEnd',month:g.month,earned:g.earned,bonus,del:g.delivered,stars:g.stars,bills:billsTotal()};
  render();
}

function confirmMonthEnd(){
  if(!modal||modal.type!=='monthEnd')return;
  const {bonus}=modal;
  const bills=billsTotal();
  g.cash+=bonus;g.cash-=bills;g.fin.bills+=bills;
  familyMonthEnd();debtMonthEnd();
  if(bonus>0){g.fin.otherIn=(g.fin.otherIn||0)+bonus;addLog(T('Thưởng hệ thống: +','System bonus: +')+ff(bonus),'earn')}
  addLog(T('Chi phí tháng ','Month ')+g.month+T(': -',' expenses: -')+ff(bills),'cost');
  if(g.cash<0&&g.savings>0){
    const t=Math.min(g.savings,-g.cash);g.savings-=t;g.cash+=t;
    addLog(T('Rút tiết kiệm '+ff(t)+' để trả chi phí tháng','Withdrew '+ff(t)+' from savings to pay monthly expenses'),'info');
  }
  if(g.cash<-2e6||g.endWhy==='debt'){finish(false);return;}
  g.month++;g.day=1;g.earned=0;g.delivered=0;g.streak=0;
  g.dailyEarned=0;g.dailySpent=0;g.dOrders=0;g.dBest=0;g.dMishap=0;g.prevNet=0;g.dayTimeLeft=C.dayDuration;
  modal=null;
  if(g.month>C.maxMonths){const c=Math.min(g.debt,Math.max(0,g.cash));if(c>0){g.cash-=c;deductDebt(c)}const t=Math.min(g.debt,g.savings);if(t>0){g.savings-=t;deductDebt(t)}finish(netWin());return;}
  lifeNewDay();lifeRoll();
  save();startDayTimer();render();
}

function resetGame(){const p=g.profile;try{localStorage.removeItem('btd_v2');}catch(e){}init();if(p)g.profile=p;g.phase='start';render();}

// ===== TOAST & FLOATING DELTAS & SCENE FX =====
let _tTmr,_boostTmr,_shakeTmr;
function toast(msg,t=''){
  const el=document.getElementById('toast');if(!el)return;
  el.textContent=msg;el.className=(t?t+' ':'')+' show';if(t==='bad'||t==='warn')sfx('bad');
  clearTimeout(_tTmr);_tTmr=setTimeout(()=>el.classList.remove('show'),2500);
}
function floatText(txt,cls){
  let wrap=document.getElementById('fx-float');
  if(!wrap){wrap=document.createElement('div');wrap.id='fx-float';document.body.appendChild(wrap)}
  const d=document.createElement('div');
  d.className='flt '+(cls||'gr');
  d.textContent=txt;
  wrap.appendChild(d);
  setTimeout(()=>d.remove(),950);
}
function boostScene(ms){
  const sc=document.getElementById('hscene');if(!sc)return;
  sc.classList.add('boosting');
  clearTimeout(_boostTmr);
  _boostTmr=setTimeout(()=>{const s=document.getElementById('hscene');if(s)s.classList.remove('boosting')},ms||600);
}
function shakeScene(){
  const sc=document.getElementById('hscene');if(!sc)return;
  sc.classList.remove('shake-hit');void sc.offsetWidth;sc.classList.add('shake-hit');
  clearTimeout(_shakeTmr);
  _shakeTmr=setTimeout(()=>{const s=document.getElementById('hscene');if(s)s.classList.remove('shake-hit')},320);
}
let _numRafId=0,_lastModal=null;
function animateModalNums(){
  if(_numRafId){cancelAnimationFrame(_numRafId);_numRafId=0}
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const els=document.querySelectorAll('.num-anim[data-val]');
  if(!els.length)return;
  const t0=performance.now(),dur=320;
  (function step(now){
    const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);
    els.forEach(el=>{
      const v=parseFloat(el.dataset.val)||0,pre=el.dataset.pre||'';
      el.textContent=pre+ff(Math.round(v*e));
    });
    if(k<1)_numRafId=requestAnimationFrame(step);else _numRafId=0;
  })(t0);
}

// ===== RENDER (anti-flicker: preserves running #hscene DOM node & skips repeat modal bounce) =====
function render(){
  const root=document.getElementById('root');if(!root)return;
  const prevScene=(g.phase==='game')?document.getElementById('hscene'):null;
  const mType=modal?modal.type:null;
  const modalChanged=mType!==_lastModal;
  _lastModal=mType;
  let h='';
  if(g.phase==='start')h=rStart();
  else if(g.phase==='anim-refuel')h=rRefuelAnim();
  else if(g.phase==='anim-sleep')h=rSleepAnim();
  else if(g.phase==='upgrade')h=rShop();
  else if(g.phase==='profile')h=rProfile();
  else if(g.phase==='win')h=rEnd(true);
  else if(g.phase==='lose')h=rEnd(false);
  else h=rGame();
  root.innerHTML=h+(modal?rModal():'');
  if(modalChanged&&mType){
    const mEl=root.querySelector('.modal,.rf-box');
    if(mEl)mEl.classList.add('modal-in');
  }
  if(prevScene&&g.phase==='game'){
    const fresh=document.getElementById('hscene');
    if(fresh){
      const keepBoost=prevScene.classList.contains('boosting');
      const keepShake=prevScene.classList.contains('shake-hit');
      prevScene.className=fresh.className;
      if(keepBoost)prevScene.classList.add('boosting');
      if(keepShake)prevScene.classList.add('shake-hit');
      prevScene.dataset.t=fresh.dataset.t;
      prevScene.dataset.spd=fresh.dataset.spd;
      const os=prevScene.querySelector('.sun'),ns=fresh.querySelector('.sun');
      if(os&&ns)os.style.cssText=ns.style.cssText;
      const or=prevScene.querySelector('.bike-rig'),nr=fresh.querySelector('.bike-rig');
      if(or&&nr&&or.innerHTML!==nr.innerHTML)or.innerHTML=nr.innerHTML;
      fresh.replaceWith(prevScene);
    }
  }
  if(modalChanged&&modal&&(modal.type==='dayEnd'||modal.type==='monthEnd'))animateModalNums();
  if(DLV&&g.phase==='game'&&!_dlvRafId)dlvRafStart();
  sndBtnSync();musicSync();
}

document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save()});
window.addEventListener('pagehide',()=>save());

// ===== PAUSE =====
let pausedLight=false;
function canPause(){
  if(!g||modal||GT.paused)return false;
  return ['game','anim-refuel','anim-sleep'].includes(g.phase);
}
function pauseGame(){
  if(!canPause())return;
  setPaused(true);
  if(g.phase==='game'){pausedLight=false;modal={type:'pause'};render();return}
  pausedLight=true;showLightPause();
}
function showLightPause(){
  const o=document.getElementById('pause-ov');
  if(o){o.innerHTML=`<div class="pxf2 modal modal-in" role="dialog" aria-modal="true"><div class="m-title" style="color:var(--gold)">${ic('pause',28)} ${T('TẠM DỪNG','PAUSED')}</div><div class="lbl" style="text-align:center">${T('Thời gian đang dừng.','Time is paused.')}</div><button class="btn b-gr blk" onclick="resumeGame()">${T('TIẾP TỤC','RESUME')}</button><button class="btn b-dim blk" style="margin-top:8px" onclick="askHome()">${T('VỀ MÀN HÌNH BẮT ĐẦU','BACK TO START SCREEN')}</button></div>`;o.hidden=false}
  pauseBtnSync();
}
function askHome(){
  const light=pausedLight;
  if(light){pausedLight=false;const o=document.getElementById('pause-ov');if(o){o.hidden=true;o.innerHTML=''}}
  else if(!modal||modal.type!=='pause')return;
  modal={type:'confirmHome',from:light?'light':'pause'};render();
}
function cancelHome(){
  if(!modal||modal.type!=='confirmHome')return;
  if(modal.from==='light'){modal=null;pausedLight=true;render();showLightPause()}
  else{modal={type:'pause'};render()}
}
function goHome(){
  if(!modal||modal.type!=='confirmHome')return;
  const ph=g.phase;
  modal=null;pausedLight=false;
  const o=document.getElementById('pause-ov');if(o){o.hidden=true;o.innerHTML=''}
  stopAllT();if(_dlvRafId){cancelAnimationFrame(_dlvRafId);_dlvRafId=0}DLV=null;g.activeAnim=null;
  if(ph==='game'||ph==='anim-sleep')save();
  setPaused(false);g.phase='start';render();pauseBtnSync();
}
function resumeGame(){
  if(pausedLight){
    pausedLight=false;const o=document.getElementById('pause-ov');if(o){o.hidden=true;o.innerHTML=''}
    setPaused(false);pauseBtnSync();return;
  }
  if(!modal||(modal.type!=='pause'&&!(modal.type==='settings'&&modal.from==='pause')))return;
  modal=null;setPaused(false);render();
}
function pauseBtnSync(){
  const b=document.getElementById('pause-btn');if(!b)return;
  b.hidden=!canPause();
  b.innerHTML=ic('pause',24);
  b.setAttribute('aria-label',T('Tạm dừng','Pause'));
}
document.addEventListener('keydown',e=>{
  if((e.key==='p'||e.key==='P')&&e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
  if(e.key==='p'||e.key==='P'||e.key==='Escape'){
    if(pausedLight||(modal&&modal.type==='pause'))resumeGame();
    else if(modal&&modal.type==='confirmHome')cancelHome();
    else if(modal&&modal.type==='settings'&&modal.from==='pause')closeSettings();
    else if(e.key==='Escape'&&modal&&modal.type==='tut'){if(modal.from==='pause'){modal={type:'pause'};render()}else tutDone()}
    else if(e.key==='Escape'&&modal&&modal.type==='settings')closeSettings();
    else if(e.key==='Escape'&&modal&&['hub','refuel','confirmEnd','milestone','event'].includes(modal.type)){modal=null;render();}
    else if(e.key==='Escape'&&modal&&modal.type==='bj'&&BJ&&BJ.phase!=='play'&&BJ.phase!=='dealer'){bjLeave();}
    else if(canPause())pauseGame();
  }
});

document.addEventListener('visibilitychange',()=>{if(document.hidden&&canPause())pauseGame()});

// ===== EFFECTS: pixel particles on a full-screen canvas =====
const FX={ps:[],run:false,last:0};
function burst(n,colors,opt){
  const cv=document.getElementById('fx');if(!cv)return;
  opt=opt||{};
  if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}
  const cx=opt.x!==undefined?opt.x:innerWidth/2,cy=opt.y!==undefined?opt.y:innerHeight*.38;
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2,v=(opt.v||260)*(.35+Math.random()*.65);
    FX.ps.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(opt.up||160),life:0,max:900+Math.random()*700,s:4+(Math.random()*2|0)*2,c:colors[i%colors.length]});
  }
  if(FX.ps.length>240)FX.ps.splice(0,FX.ps.length-240);
  if(!FX.run){FX.run=true;FX.last=gnow();requestAnimationFrame(fxStep)}
}
function fxStep(){
  const cv=document.getElementById('fx');if(!cv){FX.run=false;FX.ps=[];return}
  const T=gnow(),dt=Math.min(50,T-FX.last);FX.last=T;
  const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);
  FX.ps=FX.ps.filter(p=>p.life<p.max);
  FX.ps.forEach(p=>{
    p.life+=dt;p.vy+=900*dt/1000;p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;
    x.globalAlpha=Math.max(0,1-p.life/p.max);x.fillStyle=p.c;x.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s);
  });
  x.globalAlpha=1;
  if(FX.ps.length)requestAnimationFrame(fxStep);else{FX.run=false;x.clearRect(0,0,cv.width,cv.height)}
}
const FX_COIN=['#ffd23f','#ffb000','#fff3a8'],FX_WIN=['#ffd23f','#ff4d5e','#3dff7a','#4dd2ff','#b36bff'];
