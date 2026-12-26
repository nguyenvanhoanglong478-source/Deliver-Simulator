// ===== CORE 2D CITY SIMULATION, ECONOMY, UPGRADES & PROGRESSION =====
const SHIFT_DUR=180; // 3 minutes per shift (07:00 -> 21:00)
const SAVE_KEY='btd_city_v1';
const ORDER_COLORS=['#f59e0b','#0ea5e9','#10b981','#f43f5e','#f97316'];

const BIKES=[
  {
    id:0,name:T('Xe Số Cũ','Classic Underbone'),cost:0,
    desc:T('Gọn nhẹ, luồn hẻm nhanh, chi phí đổ xăng hợp lý.','Nimble in narrow alleys with low fuel upkeep.'),
    speed:3.15,alleyMult:.94,tipMult:1.0,fragileShield:1.0,fuelRate:1.0,fuelCost:1100,boostRegen:1.0,
    color:'#dc2626',trim:'#f8fafc',electric:false,
  },
  {
    id:1,name:T('Xe Tay Ga Đô Thị','Urban Scooter'),cost:4e6,
    desc:T('Tăng tốc bốc, giảm xóc êm giữ đồ uống tốt, khách thưởng +15% tip.','Quick acceleration, smooth suspension for drinks, +15% tips.'),
    speed:3.65,alleyMult:.9,tipMult:1.15,fragileShield:.55,fuelRate:1.05,fuelCost:1100,boostRegen:1.15,
    color:'#0284c7',trim:'#e0f2fe',electric:false,
  },
  {
    id:2,name:T('Xe Máy Điện Xanh','Metro E-Scooter'),cost:1e7,
    desc:T('Sạc điện siêu rẻ, không giảm tốc trong hẻm, hồi Lách nhanh +40%.','Ultra-cheap charging, zero alley penalty, +40% boost recovery.'),
    speed:4.05,alleyMult:1.0,tipMult:1.2,fragileShield:.5,fuelRate:.72,fuelCost:420,boostRegen:1.4,
    color:'#10b981',trim:'#d1fae5',electric:true,
  },
];

const UPGS=[
  {id:'bag',name:T('Thùng hàng mở rộng','Cargo Rack'),icon:'box',max:3,costs:[6e5,18e5,45e5],
   desc:lv=>T(`Gom cùng lúc ${2+lv} đơn → nâng lên ${3+lv} đơn`,`Batch ${2+lv} orders → upgrade to ${3+lv}`)},
  {id:'therm',name:T('Túi giữ nhiệt Pro','Thermal Bag Pro'),icon:'temp',max:2,costs:[5e5,16e5],
   desc:lv=>lv===0?T('Giảm 30% tốc độ nguội đồ ăn & tan đá','30% slower heat & ice decay'):T('Giảm 55% tốc độ nguội đồ ăn & tan đá','55% slower heat & ice decay')},
  {id:'radar',name:T('Radar Kẹt xe & CSGT','Traffic & Patrol Radar'),icon:'gps',max:2,costs:[7e5,22e5],
   desc:lv=>lv===0?T('Tự động tìm đường vòng tránh đoạn kẹt đỏ','Auto-route around red traffic jams'):T('Hiện chốt CSGT trên bản đồ & +10% đơn hỏa tốc','Reveals patrol traps & +10% express pay')},
  {id:'tires',name:T('Lốp bám đường','Rain-Grip Tires'),icon:'gear',max:2,costs:[55e4,15e5],
   desc:lv=>lv===0?T('Giảm một nửa trượt tốc độ khi trời mưa','Halves rain slowdown & bump damage'):T('Miễn nhiễm trượt tốc độ khi mưa rào','Immune to rain slowdown & potholes')},
  {id:'tank',name:T('Bình xăng / Pin lớn','Extended Tank / Battery'),icon:'fuel',max:2,costs:[45e4,14e5],
   desc:lv=>lv===0?T('+35% quãng đường & nạp nhanh hơn 50%','+35% range & 50% faster refuel'):T('+70% quãng đường & nạp nhanh gấp đôi','+70% range & 2x faster refuel')},
  {id:'engine',name:T('Động cơ tăng áp','Turbo Tune'),icon:'bolt',max:2,costs:[9e5,28e5],
   desc:lv=>lv===0?T('+12% tốc độ tối đa & hồi thể lực Lách nhanh hơn','+12% top speed & faster boost regen'):T('+24% tốc độ tối đa & Lách mạnh hơn','+24% top speed & stronger boost')},
];

const ORDER_TYPES={
  food:{id:'food',name:T('Đồ ăn nóng','Hot Food'),icon:'bowl',payMult:1.0,timeBase:46,decay:1.85},
  boba:{id:'boba',name:T('Trà sữa lạnh','Iced Boba'),icon:'boba',payMult:1.06,timeBase:44,decay:1.75},
  express:{id:'express',name:T('Hỏa tốc','Express'),icon:'box',payMult:1.32,timeBase:38,decay:1.1},
};

function defCareer(){
  return{
    cash:3e5,
    bike:0,
    bikesOwned:[true,false,false],
    upg:{bag:0,therm:0,radar:0,tires:0,tank:0,engine:0},
    profile:{name:'',helmet:HELMETS[0]},
    districts:DISTRICTS.map((d,i)=>({unlocked:i===0,stars:0,bestRev:0,bestCombo:0,shifts:0})),
    stats:{delivered:0,earned:0,bestCombo:0,hotCount:0,shifts:0},
    tutSeen:false,
  };
}

let CAR=defCareer();
const APP={screen:'start',hubTab:'districts',modal:null,shift:null,selDist:0};

// ===== FORMATTERS =====
function fm(n){
  if(!Number.isFinite(n))return'0';
  const a=Math.abs(Math.round(n)),s=n<0?'-':'';
  if(a>=1e6)return s+(a/1e6%1?(a/1e6).toFixed(1):(a/1e6))+T('TR','M');
  if(a>=1e3)return s+Math.round(a/1e3)+'K';
  return s+a.toLocaleString(NUM_LOCALE);
}
function ff(n){return(n<0?'-':'')+Math.abs(Math.round(n)).toLocaleString(NUM_LOCALE)+T(' đ',' VND')}
function fmClock(sec){const m=Math.floor(sec/60),s=Math.floor(sec%60);return m+':'+(s<10?'0':'')+s}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function pname(){return(CAR.profile&&CAR.profile.name.trim())||T('Tài xế','Rider')}
function maxBagSlots(){return 2+(CAR.upg.bag||0)}
function curBike(){return BIKES[CAR.bike]||BIKES[0]}

// ===== PERSISTENCE =====
function normalizeCareer(raw){
  const d=defCareer();
  if(!raw||typeof raw!=='object')return d;
  d.cash=Number.isFinite(raw.cash)?Math.max(0,Math.round(raw.cash)):d.cash;
  if(Array.isArray(raw.bikesOwned)){
    d.bikesOwned=BIKES.map((_,i)=>i===0||!!raw.bikesOwned[i]);
  }
  d.bike=Number.isInteger(raw.bike)&&d.bikesOwned[raw.bike]?raw.bike:0;
  if(raw.upg&&typeof raw.upg==='object'){
    UPGS.forEach(u=>{
      const v=raw.upg[u.id];
      d.upg[u.id]=Number.isInteger(v)?Math.max(0,Math.min(u.max,v)):0;
    });
  }
  if(raw.profile&&typeof raw.profile==='object'){
    d.profile.name=typeof raw.profile.name==='string'?raw.profile.name.slice(0,16):'';
    d.profile.helmet=HELMETS.includes(raw.profile.helmet)?raw.profile.helmet:HELMETS[0];
  }
  if(Array.isArray(raw.districts)){
    d.districts=DISTRICTS.map((_,i)=>{
      const x=raw.districts[i]||{};
      return{
        unlocked:i===0||!!x.unlocked,
        stars:Number.isInteger(x.stars)?Math.max(0,Math.min(3,x.stars)):0,
        bestRev:Number.isFinite(x.bestRev)?Math.max(0,Math.round(x.bestRev)):0,
        bestCombo:Number.isInteger(x.bestCombo)?Math.max(0,x.bestCombo):0,
        shifts:Number.isInteger(x.shifts)?Math.max(0,x.shifts):0,
      };
    });
  }
  if(raw.stats&&typeof raw.stats==='object'){
    ['delivered','earned','bestCombo','hotCount','shifts'].forEach(k=>{
      d.stats[k]=Number.isFinite(raw.stats[k])?Math.max(0,Math.round(raw.stats[k])):0;
    });
  }
  d.tutSeen=!!raw.tutSeen;
  return d;
}
function loadCareer(){
  try{
    const s=localStorage.getItem(SAVE_KEY);
    if(s)CAR=normalizeCareer(JSON.parse(s));
  }catch(e){CAR=defCareer()}
}
function saveCareer(){
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(CAR))}catch(e){}
}
function hasCareerProgress(){
  return CAR.stats.shifts>0||CAR.cash!==3e5||CAR.upg.bag>0||CAR.bike>0;
}
function resetCareer(){
  CAR=defCareer();
  try{localStorage.removeItem(SAVE_KEY)}catch(e){}
  APP.screen='start';APP.modal=null;APP.shift=null;setPaused(false);
  renderUI();
}

// ===== GARAGE & DISTRICT UNLOCKS =====
function canUnlockDistrict(id){
  const def=DISTRICTS[id],st=CAR.districts[id];
  if(!def||!st||st.unlocked)return false;
  const reqOk=def.reqDist<0||(CAR.districts[def.reqDist].stars>=def.reqStars);
  return reqOk&&CAR.cash>=def.unlockCost;
}
function unlockDistrict(id){
  const def=DISTRICTS[id],st=CAR.districts[id];
  if(!def||!st||st.unlocked)return;
  if(def.reqDist>=0&&CAR.districts[def.reqDist].stars<def.reqStars){
    toast(T(`Cần đạt ${def.reqStars} sao ở ${DISTRICTS[def.reqDist].name.split('·')[0].trim()}`,`Need ${def.reqStars} stars in District ${def.reqDist+1}`),'warn');
    return;
  }
  if(CAR.cash<def.unlockCost){toast(T('Chưa đủ tiền mở khóa quận!','Not enough cash to unlock district!'),'bad');return}
  CAR.cash-=def.unlockCost;st.unlocked=true;APP.selDist=id;
  sfx('win');saveCareer();toast(T(`Đã mở khóa ${def.name}!`,`Unlocked ${def.name}!`),'good');renderUI();
}
function buyBike(id){
  const b=BIKES[id];if(!b)return;
  if(CAR.bikesOwned[id]){CAR.bike=id;sfx('tick');saveCareer();renderUI();return}
  if(CAR.cash<b.cost){toast(T('Chưa đủ tiền mua xe!','Not enough cash!'),'bad');return}
  CAR.cash-=b.cost;CAR.bikesOwned[id]=true;CAR.bike=id;
  sfx('buy');saveCareer();toast(T(`Đã mua ${b.name}!`,`Purchased ${b.name}!`),'good');renderUI();
}
function buyUpg(id){
  const u=UPGS.find(x=>x.id===id);if(!u)return;
  const lv=CAR.upg[id]||0;if(lv>=u.max)return;
  const cost=u.costs[lv];
  if(CAR.cash<cost){toast(T('Chưa đủ tiền nâng cấp!','Not enough cash!'),'bad');return}
  CAR.cash-=cost;CAR.upg[id]=lv+1;
  sfx('buy');saveCareer();toast(T(`Đã nâng ${u.name} lên Lv.${lv+1}!`,`Upgraded ${u.name} to Lv.${lv+1}!`),'good');renderUI();
}
function setDriverName(v){
  CAR.profile.name=String(v).slice(0,16);
  const el=document.querySelector('.drv-preview-name');if(el)el.textContent=pname();
  saveCareer();
}
function setHelmetColor(i){
  CAR.profile.helmet=HELMETS[i]||HELMETS[0];
  saveCareer();renderUI();
}

// ===== LIVE 2D SHIFT ENGINE =====
let _nextOrdId=1;
function startShift(distId){
  if(!CAR.districts[distId]||!CAR.districts[distId].unlocked)distId=0;
  APP.selDist=distId;
  const map=buildMap(distId);
  const sp=map.def.spawn;
  const rainStarts=Math.random()<map.def.rainProb?(35+Math.random()*85):999;
  const S={
    distId,map,
    duration:SHIFT_DUR,timeLeft:SHIFT_DUR,elapsed:0,
    rider:{
      x:sp[0],y:sp[1],
      ang:0,vx:0,vy:0,
      dir:{dx:0,dy:0},wantDir:null,
      route:[],dest:null,focusId:null,
      fuel:100,stamina:100,
      boostLeft:0,refueling:false,teaCd:0,
      waitingLight:false,fineCd:0,
    },
    rev:0,spent:0,fines:0,fuelSpent:0,teaSpent:0,
    delivered:0,missed:0,hotCount:0,
    combo:0,comboTimer:0,maxCombo:0,
    rain:false,rainStart:rainStarts,rainEnd:rainStarts+36+Math.random()*14,
    rush:false,jamSeed:Math.floor(Math.random()*999),
    offers:[],bag:[],colorIdx:0,
    cars:spawnCars(map),
    popups:[],particles:[],
    shake:0,
    offerCd:5.5,patrolCd:0,uiDirty:true,hudTick:0,
  };
  APP.shift=S;
  APP.screen='play';
  APP.modal=null;
  setPaused(false);
  // Seed 3 crisp opening orders right away
  for(let i=0;i<3;i++)spawnOffer(S);
  rotatePatrols(S);
  // First-time quick visual guide
  if(!CAR.tutSeen){setPaused(true);APP.modal={type:'tut',i:0}}
  renderUI();
  if(typeof startCanvasLoop==='function')startCanvasLoop();
}

function shiftHour(S){
  S=S||APP.shift;if(!S)return 7;
  return 7+14*(1-S.timeLeft/S.duration);
}
function fmShiftHour(S){
  const h=shiftHour(S),H=Math.floor(h),M=Math.floor((h-H)*6)*10;
  return(H<10?'0':'')+H+':'+(M<10?'0':'')+M;
}
function availCash(){
  const S=APP.shift;
  return CAR.cash+(S?S.rev-S.spent:0);
}

// Spawn atmospheric NPC traffic cars along walkable roads
function spawnCars(map){
  const cars=[];
  const pool=map.walkList.filter(t=>t.ch==='A'||t.ch==='R'||t.ch==='B');
  const styles=[
    {type:'sedan',c:'#e2e8f0',l:1.0},{type:'taxi',c:'#facc15',l:1.0},
    {type:'suv',c:'#38bdf8',l:1.1},{type:'van',c:'#fb923c',l:1.18},
    {type:'bus',c:'#22c55e',l:1.38},
  ];
  const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let i=0;i<map.def.cars&&pool.length;i++){
    const p=pool[(i*7+3)%pool.length];
    const valid=dirs.filter(([dx,dy])=>{
      const nx=p.x+dx,ny=p.y+dy;
      const ch=map.rows[ny]&&map.rows[ny][nx];
      return ch==='A'||ch==='R'||ch==='B';
    });
    const d=valid.length?valid[i%valid.length]:[1,0];
    const st=styles[i%styles.length];
    cars.push({
      x:p.x,y:p.y,dx:d[0],dy:d[1],ang:Math.atan2(d[1],d[0]),
      speed:1.15+(i%4)*.24,type:st.type,color:st.c,len:st.l,
    });
  }
  return cars;
}

// Generate an order connecting a pickup shop and a distinct customer building
function spawnOffer(S){
  if(S.offers.length>=4)return;
  const map=S.map;
  if(!map.shops.length||!map.custs.length)return;
  // Pick shop and customer with decent route distance
  let shop,cust,dist=0;
  for(let tries=0;tries<10;tries++){
    shop=map.shops[Math.floor(Math.random()*map.shops.length)];
    cust=map.custs[Math.floor(Math.random()*map.custs.length)];
    dist=Math.abs(shop.ax-cust.ax)+Math.abs(shop.ay-cust.ay);
    if(dist>=4)break;
  }
  const kindRoll=Math.random();
  const type=kindRoll<.44?shop.kind:(kindRoll<.72?'food':kindRoll<.88?'boba':'express');
  const meta=ORDER_TYPES[type]||ORDER_TYPES.food;
  const distPay=Math.round((map.def.basePay*(0.72+dist*0.095)*meta.payMult)/1000)*1000;
  const deadline=Math.round(meta.timeBase+dist*2.1);
  S.offers.push({
    id:_nextOrdId++,
    type,shop,cust,dist,
    basePay:distPay,
    deadline,maxDeadline:deadline,
    ttl:28,
    quality:100,
    status:'offer',
    color:ORDER_COLORS[0],
    slotNum:0,
  });
  S.uiDirty=true;
}

function acceptOrder(id){
  const S=APP.shift;if(!S||APP.screen!=='play')return;
  if(S.bag.length>=maxBagSlots()){
    toast(T(`Thùng hàng đã đầy (${maxBagSlots()} đơn)!`,`Cargo full (${maxBagSlots()} orders)!`),'warn');
    return;
  }
  const idx=S.offers.findIndex(o=>o.id===id);
  if(idx<0)return;
  const o=S.offers.splice(idx,1)[0];
  o.status='pickup';
  // Assign lowest unused slot number 1..5 for super clear badge matching
  const used=new Set(S.bag.map(x=>x.slotNum));
  let sn=1;while(used.has(sn))sn++;
  o.slotNum=sn;
  o.color=ORDER_COLORS[(sn-1)%ORDER_COLORS.length];
  S.bag.push(o);
  sfx('tick');
  // Auto-route to this pickup if rider is currently idle
  if(!S.rider.route.length&&!S.rider.wantDir){
    focusOrder(o.id);
  }
  S.uiDirty=true;
  renderDispatchPanel();
}

function focusOrder(id){
  const S=APP.shift;if(!S)return;
  const o=S.bag.find(x=>x.id===id);if(!o)return;
  S.rider.focusId=o.id;
  const tgt=o.status==='pickup'?{x:o.shop.ax,y:o.shop.ay}:{x:o.cust.ax,y:o.cust.ay};
  setRouteTo(tgt.x,tgt.y);
  renderDispatchPanel();
}

function routeToNearest(kind){
  const S=APP.shift;if(!S)return;
  const list=kind==='gas'?S.map.gas:S.map.tea;
  if(!list.length)return;
  const r=S.rider;
  let best=list[0],bd=999;
  for(const p of list){
    const d=Math.abs(p.x-r.x)+Math.abs(p.y-r.y);
    if(d<bd){bd=d;best=p}
  }
  setRouteTo(best.x,best.y);
}

function setRouteTo(tx,ty){
  const S=APP.shift;if(!S)return;
  const tgt=resolveTarget(S.map,tx,ty);if(!tgt)return;
  const r=S.rider;
  const sx=Math.round(r.x),sy=Math.round(r.y);
  const hasExp=S.bag.some(o=>o.status==='deliver'&&o.type==='express');
  const path=findPath(S.map,sx,sy,tgt.x,tgt.y,{
    avoidTraffic:CAR.upg.radar>=1,
    heavyAlley:hasExp&&CAR.bike!==2,
  });
  r.wantDir=null;
  r.dir={dx:0,dy:0};
  r.route=path;
  r.dest=tgt;
}

function setManualDir(dx,dy){
  const S=APP.shift;if(!S||APP.screen!=='play'||GT.paused||APP.modal)return;
  const r=S.rider;
  r.wantDir={dx,dy};
  r.route=[];r.dest=null;r.focusId=null;
  // Immediate start if stationary or reversing 180 degrees
  const cx=Math.round(r.x),cy=Math.round(r.y);
  const nx=cx+dx,ny=cy+dy;
  if(r.dir.dx===-dx&&r.dir.dy===-dy&&(r.dir.dx||r.dir.dy)){
    r.dir={dx,dy};
  }else if(r.dir.dx===0&&r.dir.dy===0&&S.map.rows[ny]&&isWalk(S.map.rows[ny][nx])){
    r.dir={dx,dy};
  }
}

function triggerBoost(){
  const S=APP.shift;if(!S||APP.screen!=='play'||GT.paused||APP.modal)return;
  const r=S.rider;
  if(r.boostLeft>0.2)return;
  if(r.stamina<25){toast(T('Hết thể lực! Ghé Quán Trà Đá để hồi nhanh.','Low stamina! Stop by a Tea Stall.'),'warn');return}
  if(r.fuel<=0){toast(T('Hết xăng! Ghé Cây xăng hoặc gọi Cứu hộ.','Out of fuel! Visit a Gas Station or call Rescue.'),'bad');return}
  r.stamina=Math.max(0,r.stamina-25);
  r.boostLeft=2.6+(CAR.upg.engine>=2?.5:0);
  sfx('boost');
  addPopup(S,r.x,r.y,T('LÁCH!','BOOST!'),'#f59e0b');
  renderDispatchPanel();
}

function callRescueFuel(){
  const S=APP.shift;if(!S||S.rider.fuel>5)return;
  const cost=12e4;
  S.spent+=cost;S.fuelSpent+=cost;
  S.rider.fuel=65;
  sfx('fuel');
  addPopup(S,S.rider.x,S.rider.y,T('CỨU HỘ +65% XĂNG','RESCUE +65% FUEL'),'#38bdf8');
  renderDispatchPanel();
}

function addPopup(S,x,y,text,color){
  S.popups.push({x,y,text,color:color||'#f8fafc',life:0,max:1.35});
  if(S.popups.length>18)S.popups.shift();
}
function addParticles(S,x,y,color,n){
  for(let i=0;i<(n||10);i++){
    const a=Math.random()*Math.PI*2,sp=1.2+Math.random()*2.4;
    S.particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,color,life:0,max:.55+Math.random()*.35,sz:3+Math.random()*3});
  }
  if(S.particles.length>80)S.particles.splice(0,S.particles.length-80);
}

function rotatePatrols(S){
  const ls=S.map.lights;if(!ls.length)return;
  ls.forEach(l=>l.patrol=false);
  const count=S.distId>=2?2:1;
  for(let i=0;i<count;i++){
    const idx=Math.floor(Math.random()*ls.length);
    ls[idx].patrol=true;
  }
}

function updateTrafficGrid(S){
  const map=S.map,h=shiftHour(S);
  const isRush=(h>=11&&h<13.5)||(h>=17&&h<19.2);
  S.rush=isRush;
  // Clear grid
  for(let y=0;y<map.h;y++)map.traffic[y].fill(0);
  // Dynamic congestion corridors
  const wave=Math.floor(S.elapsed/14)+S.jamSeed;
  for(let i=0;i<map.avenues.length;i++){
    const a=map.avenues[i];
    const hash=(a.x*7+a.y*13+wave)%11;
    if(isRush){
      if(hash<4)map.traffic[a.y][a.x]=2;      // Red jam!
      else if(hash<8)map.traffic[a.y][a.x]=1; // Orange slow
    }else if(S.rain){
      if(hash<3)map.traffic[a.y][a.x]=1;
    }else{
      if(hash<2)map.traffic[a.y][a.x]=1;
    }
  }
  // On bridge maps, alternate jamming 1 bridge during rush hour so rerouting matters!
  if(map.bridges.length>=2&&isRush){
    const jammedBridge=map.bridges[Math.floor(S.elapsed/24)%map.bridges.length];
    map.traffic[jammedBridge.y][jammedBridge.x]=2;
  }
}

function updateLights(S,dt){
  for(const l of S.map.lights){
    l.phase=(l.phase+dt)%l.cycle;
    const p=l.phase;
    if(p<6.5){l.nsGreen=true;l.yellow=false}
    else if(p<8){l.nsGreen=true;l.yellow=true}
    else if(p<14.5){l.nsGreen=false;l.yellow=false}
    else{l.nsGreen=false;l.yellow=true}
  }
}

function lightBlocks(map,tx,ty,dx,dy){
  const l=map.lights.find(k=>k.x===tx&&k.y===ty);
  if(!l)return null;
  const movingNS=Math.abs(dy)>0;
  const blocked=movingNS?!l.nsGreen:l.nsGreen;
  return blocked?l:null;
}

function updateCars(S,dt){
  const map=S.map,dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  for(const c of S.cars){
    const cx=Math.round(c.x),cy=Math.round(c.y);
    const nx=cx+c.dx,ny=cy+c.dy;
    const tf=map.traffic[cy]?map.traffic[cy][cx]:0;
    const spd=c.speed*(tf>=2?.3:tf===1?.55:1);
    const blk=lightBlocks(map,nx,ny,c.dx,c.dy);
    const distToNext=Math.hypot(nx-c.x,ny-c.y);
    if(blk&&distToNext<.75&&distToNext>.32)continue; // stop cleanly at red light
    c.x+=c.dx*spd*dt;c.y+=c.dy*spd*dt;
    // Reached next tile center -> pick continuation
    if((c.dx>0&&c.x>=nx)||(c.dx<0&&c.x<=nx)||(c.dy>0&&c.y>=ny)||(c.dy<0&&c.y<=ny)||!isWalk(map.rows[ny]&&map.rows[ny][nx])){
      c.x=Math.max(0,Math.min(map.w-1,isWalk(map.rows[ny]&&map.rows[ny][nx])?nx:cx));
      c.y=Math.max(0,Math.min(map.h-1,isWalk(map.rows[ny]&&map.rows[ny][nx])?ny:cy));
      const opts=dirs.filter(([dx,dy])=>{
        const xx=c.x+dx,yy=c.y+dy;
        const ch=map.rows[yy]&&map.rows[yy][xx];
        return ch==='A'||ch==='R'||ch==='B';
      });
      const forward=opts.filter(([dx,dy])=>!(dx===-c.dx&&dy===-c.dy));
      const pickList=forward.length?forward:opts;
      if(pickList.length){
        const same=pickList.find(([dx,dy])=>dx===c.dx&&dy===c.dy);
        const chosen=(same&&Math.random()<.65)?same:pickList[Math.floor(Math.random()*pickList.length)];
        c.dx=chosen[0];c.dy=chosen[1];
        c.ang=Math.atan2(c.dy,c.dx);
      }
    }
  }
}

function updateRider(S,dt){
  const r=S.rider,map=S.map,bike=curBike();
  if(r.boostLeft>0)r.boostLeft=Math.max(0,r.boostLeft-dt);
  if(r.teaCd>0)r.teaCd=Math.max(0,r.teaCd-dt);
  if(r.fineCd>0)r.fineCd=Math.max(0,r.fineCd-dt);

  // Passive stamina regeneration when not boosting
  if(r.boostLeft<=0){
    const regen=(4.2+CAR.upg.engine*1.4)*bike.boostRegen;
    r.stamina=Math.min(100,r.stamina+regen*dt);
  }

  // Compute target direction & movement
  const cx=Math.round(r.x),cy=Math.round(r.y);
  const nearCenter=Math.abs(r.x-cx)<.16&&Math.abs(r.y-cy)<.16;

  // Apply queued manual turn at intersection center
  if(r.wantDir&&nearCenter){
    const nx=cx+r.wantDir.dx,ny=cy+r.wantDir.dy;
    if(map.rows[ny]&&isWalk(map.rows[ny][nx])){
      r.x=cx;r.y=cy;r.dir={dx:r.wantDir.dx,dy:r.wantDir.dy};
    }
  }

  // Determine step target
  let targetX=null,targetY=null,moveDx=0,moveDy=0;
  if(r.route.length){
    const next=r.route[0];
    const ddx=next.x-r.x,ddy=next.y-r.y;
    if(Math.hypot(ddx,ddy)<.08){
      r.x=next.x;r.y=next.y;
      r.route.shift();
      if(!r.route.length)r.dest=null;
    }
    if(r.route.length){
      targetX=r.route[0].x;targetY=r.route[0].y;
      moveDx=Math.sign(targetX-r.x);moveDy=Math.sign(targetY-r.y);
    }
  }else if(r.dir.dx||r.dir.dy){
    const nx=cx+r.dir.dx,ny=cy+r.dir.dy;
    if(nearCenter&&(!map.rows[ny]||!isWalk(map.rows[ny][nx]))){
      r.x=cx;r.y=cy;r.dir={dx:0,dy:0};
    }else{
      moveDx=r.dir.dx;moveDy=r.dir.dy;
      targetX=r.x+moveDx;targetY=r.y+moveDy;
    }
  }

  // Compute real speed with terrain, traffic, rain, cargo, fuel, and boost
  const curCh=(map.rows[cy]&&map.rows[cy][cx])||'R';
  const curTf=(map.traffic[cy]&&map.traffic[cy][cx])||0;
  const hasExpress=S.bag.some(o=>o.status==='deliver'&&o.type==='express');
  let spd=bike.speed*(1+CAR.upg.engine*.12);
  if(curCh==='R')spd*=.94;
  else if(curCh==='B')spd*=.96;
  else if(curCh==='H')spd*=bike.alleyMult*(hasExpress&&CAR.bike!==2?.84:1);
  if(r.boostLeft>0){
    spd*=1.62;
  }else{
    if(curTf===1)spd*=.56;
    else if(curTf>=2)spd*=.34;
  }
  if(S.rain){
    spd*=CAR.upg.tires>=2?1.0:CAR.upg.tires===1?.92:.82;
  }
  if(r.fuel<=0)spd*=.38;

  // Traffic light check ahead
  r.waitingLight=false;
  if(moveDx||moveDy){
    const aheadX=Math.round(r.x+moveDx*.55),aheadY=Math.round(r.y+moveDy*.55);
    const blk=lightBlocks(map,aheadX,aheadY,moveDx,moveDy);
    const distToLight=Math.hypot(aheadX-r.x,aheadY-r.y);
    if(blk&&(aheadX!==cx||aheadY!==cy)&&distToLight<.78&&distToLight>.28){
      if(r.boostLeft>0){
        // Running a red light while boosting!
        if(blk.patrol&&r.fineCd<=0){
          r.fineCd=5;
          const fine=12e4;S.spent+=fine;S.fines+=fine;S.shake=.32;
          sfx('fine');
          addPopup(S,r.x,r.y,T(`-120K VƯỢT ĐÈN ĐỎ!`,`-120K RED LIGHT!`),'#ef4444');
          toast(T('Chốt CSGT phạt 120K lỗi vượt đèn đỏ!','Patrol fined 120K for running a red light!'),'bad');
        }
      }else{
        r.waitingLight=true;
        spd=0;
      }
    }
  }

  // Move rider smoothly
  let moved=0;
  if(spd>0&&(moveDx||moveDy)){
    const step=spd*dt;
    if(r.route.length&&targetX!==null){
      const ddx=targetX-r.x,ddy=targetY-r.y,dist=Math.hypot(ddx,ddy);
      if(dist<=step){r.x=targetX;r.y=targetY;moved=dist}
      else{r.x+=(ddx/dist)*step;r.y+=(ddy/dist)*step;moved=step}
    }else{
      const nx=r.x+moveDx*step,ny=r.y+moveDy*step;
      const checkX=Math.round(nx+moveDx*.42),checkY=Math.round(ny+moveDy*.42);
      if(map.rows[checkY]&&isWalk(map.rows[checkY][checkX])){
        r.x=nx;r.y=ny;moved=step;
      }else{
        r.x=Math.round(r.x);r.y=Math.round(r.y);r.dir={dx:0,dy:0};
      }
    }
    const targetAng=Math.atan2(moveDy,moveDx);
    let diff=targetAng-r.ang;
    while(diff>Math.PI)diff-=Math.PI*2;
    while(diff<-Math.PI)diff+=Math.PI*2;
    r.ang+=diff*Math.min(1,dt*16);
  }

  // Drain fuel proportional to distance driven
  if(moved>0&&r.fuel>0){
    const tankMult=CAR.upg.tank>=2?.58:CAR.upg.tank===1?.74:1.0;
    const drain=moved*1.25*bike.fuelRate*tankMult*(r.boostLeft>0?1.3:1);
    const wasLow=r.fuel<=20;
    r.fuel=Math.max(0,r.fuel-drain);
    if(!wasLow&&r.fuel<=20&&r.fuel>0)toast(T('Sắp hết xăng! Ghé Cây xăng trên bản đồ.','Low fuel! Stop at a Gas Station.'),'warn');
    if(r.fuel===0)S.uiDirty=true;
  }

  // Fragile boba penalty if speeding with boost inside a heavy red jam
  if(moved>0&&r.boostLeft>0&&curTf>=2){
    S.bag.forEach(o=>{
      if(o.status==='deliver'&&o.type==='boba'){
        o.quality=Math.max(10,o.quality-14*dt*bike.fragileShield*(CAR.upg.tires>=1?.6:1));
      }
    });
  }

  // Check Gas Station (auto-refuel on G tile)
  const tileNow=map.rows[Math.round(r.y)]&&map.rows[Math.round(r.y)][Math.round(r.x)];
  r.refueling=false;
  if(tileNow==='G'&&r.fuel<99.5&&availCash()>=bike.fuelCost){
    r.refueling=true;
    const fillRate=42*(CAR.upg.tank>=2?2:CAR.upg.tank===1?1.5:1);
    const add=Math.min(100-r.fuel,fillRate*dt);
    const cost=Math.round(add*bike.fuelCost);
    if(availCash()>=cost&&add>0){
      r.fuel=Math.min(100,r.fuel+add);
      S.spent+=cost;S.fuelSpent+=cost;
      if(Math.floor(S.elapsed*4)!==Math.floor((S.elapsed-dt)*4)){
        sfx('fuel');
        if(r.fuel>=99.5)addPopup(S,r.x,r.y,bike.electric?T('⚡ ĐẦY PIN!','⚡ FULL CHARGE!'):T('⛽ ĐẦY XĂNG!','⛽ TANK FULL!'),'#10b981');
      }
    }
  }

  // Check Sidewalk Tea Stall (auto-drink on T tile when stamina < 85)
  if(tileNow==='T'&&r.stamina<85&&r.teaCd<=0&&availCash()>=15e3){
    r.teaCd=4.5;
    S.spent+=15e3;S.teaSpent+=15e3;
    r.stamina=Math.min(100,r.stamina+45);
    sfx('tea');
    addPopup(S,r.x,r.y,T('TRÀ ĐÁ +45 TL','ICED TEA +45 STA'),'#38bdf8');
    S.uiDirty=true;
  }

  // Check Order Pickups & Dropoffs
  checkOrderStops(S);
}

function checkOrderStops(S){
  const r=S.rider,bike=curBike();
  for(let i=S.bag.length-1;i>=0;i--){
    const o=S.bag[i];
    if(o.status==='pickup'){
      if(Math.hypot(r.x-o.shop.ax,r.y-o.shop.ay)<.72){
        o.status='deliver';o.quality=100;
        sfx('pickup');
        addPopup(S,o.shop.x,o.shop.y,T(`LẤY ĐƠN #${o.slotNum}!`,`PICKED #${o.slotNum}!`),o.color);
        addParticles(S,o.shop.x,o.shop.y,o.color,10);
        // Auto-plot route to customer if this order was focused or route finished
        if(r.focusId===o.id||!r.route.length){
          r.focusId=o.id;
          setRouteTo(o.cust.ax,o.cust.ay);
        }
        S.uiDirty=true;
      }
    }else if(o.status==='deliver'){
      if(Math.hypot(r.x-o.cust.ax,r.y-o.cust.ay)<.72){
        completeShiftOrder(S,i,bike);
      }
    }
  }
}

function completeShiftOrder(S,bagIdx,bike){
  const o=S.bag.splice(bagIdx,1)[0];
  let pay=o.basePay;
  const tags=[];
  // Rain surge +30%
  if(S.rain){pay=Math.round(pay*1.3);tags.push(T('MƯA +30%','RAIN +30%'))}
  // Radar Lv2 express bonus
  if(o.type==='express'&&CAR.upg.radar>=2){pay=Math.round(pay*1.1)}
  // Hot / Fresh bonus +20%
  if((o.type==='food'||o.type==='boba')&&o.quality>=65){
    pay=Math.round(pay*1.2);S.hotCount++;
    tags.push(o.type==='food'?T('NÓNG +20%','HOT +20%'):T('TƯƠI +20%','FRESH +20%'));
  }
  // Bike tip multiplier
  pay=Math.round(pay*bike.tipMult);
  // Chain / Batch Combo!
  if(S.comboTimer>0)S.combo++;else S.combo=1;
  S.comboTimer=17;
  if(S.combo>S.maxCombo)S.maxCombo=S.combo;
  const comboBonus=S.combo>=4?.5:S.combo===3?.3:S.combo===2?.15:0;
  if(comboBonus>0){
    pay=Math.round(pay*(1+comboBonus));
    tags.push(`COMBO x${S.combo}!`);
  }
  pay=Math.round(pay/1000)*1000;
  S.rev+=pay;S.delivered++;
  sfx(S.combo>=2?'combo':'deliver');
  addPopup(S,o.cust.x,o.cust.y,`+${fm(pay)}${tags.length?' · '+tags[0]:''}`,S.combo>=2?'#f59e0b':'#10b981');
  addParticles(S,o.cust.x,o.cust.y,S.combo>=2?'#f59e0b':'#10b981',S.combo>=2?20:14);
  if(S.rider.focusId===o.id)S.rider.focusId=null;
  // Auto-route to next active order in bag if any!
  if(S.bag.length&&!S.rider.route.length&&!S.rider.wantDir){
    focusOrder(S.bag[0].id);
  }
  S.uiDirty=true;
}

function updateOrders(S,dt){
  const thermMult=CAR.upg.therm>=2?.45:CAR.upg.therm===1?.7:1.0;
  const rainCool=S.rain?1.35:1.0;
  // Decay active bag timers & quality
  for(let i=S.bag.length-1;i>=0;i--){
    const o=S.bag[i];
    o.deadline-=dt;
    if(o.status==='deliver'){
      const meta=ORDER_TYPES[o.type];
      o.quality=Math.max(0,o.quality-meta.decay*thermMult*rainCool*dt);
    }
    if(o.deadline<=0){
      S.bag.splice(i,1);
      S.missed++;S.combo=0;S.comboTimer=0;
      const pen=15e3;S.spent+=pen;
      sfx('bad');
      addPopup(S,S.rider.x,S.rider.y,T(`TRỄ ĐƠN #${o.slotNum} -15K`,`LATE #${o.slotNum} -15K`),'#ef4444');
      S.uiDirty=true;
    }
  }
  // Expire ignored offers & spawn fresh ones
  for(let i=S.offers.length-1;i>=0;i--){
    S.offers[i].ttl-=dt;
    if(S.offers[i].ttl<=0){S.offers.splice(i,1);S.uiDirty=true}
  }
  S.offerCd-=dt;
  if(S.offerCd<=0&&S.offers.length<4){
    spawnOffer(S);
    S.offerCd=S.rush?4.2:6.0;
  }
}

function updateShift(dt){
  const S=APP.shift;
  if(!S||APP.screen!=='play'||GT.paused||APP.modal)return;
  dt=Math.max(0,Math.min(.05,dt));
  S.elapsed+=dt;
  S.timeLeft=Math.max(0,S.timeLeft-dt);
  if(S.comboTimer>0){S.comboTimer=Math.max(0,S.comboTimer-dt);if(S.comboTimer===0)S.combo=0}
  if(S.shake>0)S.shake=Math.max(0,S.shake-dt);

  // Weather transition
  const nowRain=S.elapsed>=S.rainStart&&S.elapsed<=S.rainEnd;
  if(nowRain&&!S.rain){
    S.rain=true;sfx('rain');
    toast(T('Trời đổ mưa rào! Phụ phí giao hàng +30%!','Rainstorm started! +30% rain surge pay!'),'warn');
    S.uiDirty=true;
  }else if(!nowRain&&S.rain){
    S.rain=false;S.uiDirty=true;
  }

  // Patrol rotation
  S.patrolCd+=dt;
  if(S.patrolCd>=22){S.patrolCd=0;rotatePatrols(S)}

  updateTrafficGrid(S);
  updateLights(S,dt);
  updateCars(S,dt);
  updateRider(S,dt);
  updateOrders(S,dt);

  // Animate popups & particles
  for(let i=S.popups.length-1;i>=0;i--){
    S.popups[i].life+=dt;
    if(S.popups[i].life>=S.popups[i].max)S.popups.splice(i,1);
  }
  for(let i=S.particles.length-1;i>=0;i--){
    const p=S.particles[i];p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.95;p.vy*=.95;
    if(p.life>=p.max)S.particles.splice(i,1);
  }

  // Refresh HUD cleanly (~4 Hz or on state changes)
  S.hudTick+=dt;
  if(S.uiDirty||S.hudTick>=.25){
    S.hudTick=0;
    if(typeof updateLiveHUD==='function')updateLiveHUD();
    if(S.uiDirty){S.uiDirty=false;if(typeof renderDispatchPanel==='function')renderDispatchPanel()}
  }

  if(S.timeLeft<=0){finishShift()}
}

function finishShift(){
  const S=APP.shift;if(!S||APP.modal&&APP.modal.type==='summary')return;
  setPaused(true);
  const def=S.map.def,st=CAR.districts[S.distId];
  const net=S.rev-S.spent;
  const totalTried=S.delivered+S.missed;
  const onTime=totalTried>0?Math.round((S.delivered/totalTried)*100):100;
  let stars=0;
  if(S.rev>=def.targets[2]&&onTime>=85)stars=3;
  else if(S.rev>=def.targets[1]&&onTime>=70)stars=2;
  else if(S.rev>=def.targets[0])stars=1;

  CAR.cash=Math.max(0,CAR.cash+net);
  const newRecord=S.rev>st.bestRev;
  if(stars>st.stars)st.stars=stars;
  if(S.rev>st.bestRev)st.bestRev=S.rev;
  if(S.maxCombo>st.bestCombo)st.bestCombo=S.maxCombo;
  st.shifts++;
  CAR.stats.delivered+=S.delivered;
  CAR.stats.earned+=S.rev;
  CAR.stats.hotCount+=S.hotCount;
  CAR.stats.shifts++;
  if(S.maxCombo>CAR.stats.bestCombo)CAR.stats.bestCombo=S.maxCombo;
  saveCareer();
  sfx(stars>=1?'win':'bad');
  APP.modal={
    type:'summary',distId:S.distId,stars,rev:S.rev,spent:S.spent,net,
    fuelSpent:S.fuelSpent,teaSpent:S.teaSpent,fines:S.fines,
    delivered:S.delivered,missed:S.missed,onTime,hotCount:S.hotCount,
    maxCombo:S.maxCombo,newRecord,targets:def.targets,
  };
  renderUI();
}

// ===== PAUSE & GLOBAL CONTROLS =====
function canPause(){
  return APP.screen==='play'&&!APP.modal&&!GT.paused;
}
function pauseGame(){
  if(!canPause())return;
  setPaused(true);
  APP.modal={type:'pause'};
  renderUI();
}
function resumeGame(){
  if(!APP.modal||(APP.modal.type!=='pause'&&!(APP.modal.type==='settings'&&APP.modal.from==='pause')))return;
  APP.modal=null;
  setPaused(false);
  renderUI();
}
function leaveShiftToHub(tab){
  APP.modal=null;APP.shift=null;setPaused(false);
  APP.screen='hub';APP.hubTab=tab||'districts';
  renderUI();
}
function goTitle(){
  APP.modal=null;APP.shift=null;setPaused(false);
  APP.screen='start';renderUI();
}
function tutClose(){
  const from=APP.modal&&APP.modal.from;
  CAR.tutSeen=true;saveCareer();
  if(from==='pause'){APP.modal={type:'pause'};renderUI();return}
  APP.modal=null;
  if(APP.screen==='play')setPaused(false);
  renderUI();
}

function pauseBtnSync(){
  const b=document.getElementById('pause-btn');if(!b)return;
  b.hidden=!canPause();
  b.innerHTML=ic('pause',22);
  b.setAttribute('aria-label',T('Tạm dừng','Pause'));
}

// Keyboard: WASD / Arrows steering, Space Boost, 1-4 Quick Accept, P/Esc Pause
document.addEventListener('keydown',e=>{
  const inField=e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  if(e.key==='Escape'||((e.key==='p'||e.key==='P')&&!inField)){
    if(APP.modal&&APP.modal.type==='pause'){resumeGame();return}
    if(APP.modal&&APP.modal.type==='settings'){closeSettings();return}
    if(e.key==='Escape'&&APP.modal&&APP.modal.type==='tut'){tutClose();return}
    if(canPause()){pauseGame();return}
  }
  if(inField||APP.screen!=='play'||APP.modal||GT.paused)return;
  const k=e.key;
  if(k==='ArrowUp'||k==='w'||k==='W'){e.preventDefault();setManualDir(0,-1)}
  else if(k==='ArrowDown'||k==='s'||k==='S'){e.preventDefault();setManualDir(0,1)}
  else if(k==='ArrowLeft'||k==='a'||k==='A'){e.preventDefault();setManualDir(-1,0)}
  else if(k==='ArrowRight'||k==='d'||k==='D'){e.preventDefault();setManualDir(1,0)}
  else if(k===' '){e.preventDefault();triggerBoost()}
  else if(['1','2','3','4'].includes(k)&&APP.shift){
    const o=APP.shift.offers[parseInt(k)-1];if(o)acceptOrder(o.id);
  }
});

document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden'&&canPause())pauseGame();
});

// Toast feedback
let _tTmr;
function toast(msg,cls){
  const el=document.getElementById('toast');if(!el)return;
  el.textContent=msg;el.className=(cls?cls+' ':'')+'show';
  clearTimeout(_tTmr);_tTmr=setTimeout(()=>el.classList.remove('show'),2600);
}
