// ===== RESPONSIVE UI RENDERING (START, HUB, LIVE 2D PLAY, MODALS) =====
let _mountedScreen=null,_lastModalType=null,_mobTab='offers';

const TUT_STEPS=[
  {ic:'map',t:T('Chọn đường trên bản đồ 2D','Navigate the 2D City Map'),
   b:T('Chạm hoặc click vào bất kỳ quán, nhà khách hay giao lộ nào để tự dẫn đường. Hoặc dùng phím WASD / mũi tên (hay vuốt trên điện thoại) để rẽ trực tiếp vào hẻm tắt.','Tap or click any shop, customer, or road to auto-route. Or use WASD / Arrow keys (or swipe on mobile) to turn directly into shortcut alleys.')},
  {ic:'box',t:T('Gom nhiều đơn & Ăn Combo','Batch Orders & Chain Combos'),
   b:T('Bấm NHẬN (hoặc phím 1–4) để gom nhiều đơn cùng tuyến. Chạy qua quán tự lấy hàng (mã L1, L2...), chạy tới nhà khách tự giao (mã G1, G2...). Giao liên tiếp trong 17 giây ăn Combo tới +50%!','Tap ACCEPT (or keys 1–4) to batch nearby orders. Ride past shops to auto-pickup (L1, L2...), then drop off at customers (G1, G2...). Chain deliveries within 17s for up to +50% Combo pay!')},
  {ic:'traffic',t:T('Né kẹt xe, Đèn đỏ & Mưa rào','Dodge Jams, Red Lights & Rain'),
   b:T('Giờ cao điểm làm đại lộ kẹt cam/đỏ. Hãy đi Hẻm tắt màu xám xanh (không bao giờ kẹt) hoặc bấm LÁCH (Space) để vượt tắc. Cẩn thận chốt CSGT nếu vượt đèn đỏ! Trời mưa cộng thêm +30% phụ phí.','Rush hour jams main avenues orange/red. Take jam-free green-edged Alleys or hit BOOST (Space) to weave through. Watch for patrols at red lights! Rain adds +30% surge pay.')},
  {ic:'fuel',t:T('Cây xăng & Quán trà đá trên phố','On-Map Gas & Tea Stalls'),
   b:T('Chạy thẳng vào ô GAS trên bản đồ để đổ xăng/sạc pin tự động, hoặc ghé ô TEA để uống trà đá (15K) hồi nhanh +45 thể lực Lách. Chốt ca 3 phút để lấy 1–3 sao và nâng cấp xe trong Gara!','Ride onto GAS tiles to refuel/recharge automatically, or stop at TEA stalls (15K) for +45 boost stamina. Beat the 3-minute shift targets for 1–3 stars and upgrade in the Garage!')},
];

function setMobTab(tab){
  _mobTab=tab;
  renderDispatchPanel();
}
function openHub(tab){
  APP.screen='hub';APP.hubTab=tab||'districts';APP.modal=null;APP.shift=null;setPaused(false);
  renderUI();
}
function setHubTab(tab){
  APP.hubTab=tab;renderUI();
}

// ===== START SCREEN =====
function rStart(){
  const prog=hasCareerProgress();
  const totalStars=CAR.districts.reduce((s,d)=>s+d.stars,0);
  return`<div class="start-wrap">
    <canvas id="title-cv" class="title-bg" aria-hidden="true"></canvas>
    <div class="start-scrim" aria-hidden="true"></div>
    <main class="start-card">
      <div class="start-top">
        <div class="brand-badge">${ic('scooter',34)}<span>${T('Bản đồ thành phố 2D','2D City Delivery')}</span></div>
        ${langBtns()}
      </div>
      <h1 class="start-h1">${T('Shipper Phố 2D','City Rider 2D')}</h1>
      <p class="start-lead">${T('Tự chọn tuyến, gom nhiều đơn, luồn hẻm né kẹt xe và làm chủ 4 quận đô thị trong từng ca chạy 3 phút.','Pick your own routes, batch orders, cut through alleys to dodge rush hour, and master 4 city districts in 3-minute shifts.')}</p>
      ${prog?`<div class="career-strip">
        <div><span>${T('Tiền mặt','Cash')}</span><strong class="c-mint">${fm(CAR.cash)}</strong></div>
        <div><span>${T('Tổng sao','Stars')}</span><strong class="c-amber">${totalStars}/12</strong></div>
        <div><span>${T('Đã giao','Delivered')}</span><strong>${CAR.stats.delivered}</strong></div>
      </div>`:`<div class="feat-pills">
        <span>${ic('map',16)}${T('4 quận bản đồ 2D','4 city districts')}</span>
        <span>${ic('box',16)}${T('Gom tối đa 5 đơn','Batch up to 5')}</span>
        <span>${ic('traffic',16)}${T('Kẹt xe & đèn đỏ thật','Live jams & lights')}</span>
      </div>`}
      <div class="start-btns">
        <button type="button" class="btn b-amber lg blk" onclick="${prog?'openHub(\'districts\')':'startShift(0)'}">${ic('scooter',22)}<span>${prog?T('Tiếp tục sự nghiệp','Continue career'):T('Chạy ca đầu tiên','Start first shift')}</span></button>
        <button type="button" class="btn b-dim blk" onclick="openHub('garage')">${ic('gear',18)}<span>${T('Bản đồ quận & Gara nâng cấp','District map & Garage')}</span></button>
      </div>
    </main>
  </div>`;
}

// ===== HUB SCREEN (DISTRICTS + GARAGE) =====
function rHub(){
  const totalStars=CAR.districts.reduce((s,d)=>s+d.stars,0);
  const body=APP.hubTab==='garage'?rGarage():rDistricts();
  return`<div class="hub-page">
    <header class="hub-bar">
      <button type="button" class="btn sm b-dim" onclick="goTitle()">${ic('back',16)}<span>${T('Trang chủ','Title')}</span></button>
      <div class="hub-who">
        ${avatarHTML(CAR.profile.helmet,34)}
        <div class="hub-who-txt">
          <strong class="drv-preview-name">${esc(pname())}</strong>
          <span>${totalStars}/12 ${T('sao','stars')} · ${CAR.stats.delivered} ${T('đơn','orders')}</span>
        </div>
      </div>
      <div class="cash-pill" aria-label="${T('Tiền mặt','Cash')}">${ic('coin',18)}<strong>${ff(CAR.cash)}</strong></div>
    </header>
    <nav class="hub-nav" role="tablist" aria-label="${T('Mục quản lý','Hub sections')}">
      <button type="button" class="btn ${APP.hubTab==='districts'?'b-amber':'b-dim'}" role="tab" aria-selected="${APP.hubTab==='districts'}" onclick="setHubTab('districts')">${ic('map',18)}<span>${T('Bản đồ 4 quận','4 Districts')}</span></button>
      <button type="button" class="btn ${APP.hubTab==='garage'?'b-amber':'b-dim'}" role="tab" aria-selected="${APP.hubTab==='garage'}" onclick="setHubTab('garage')">${ic('gear',18)}<span>${T('Gara & Nâng cấp','Garage & Gear')}</span></button>
    </nav>
    <main class="hub-main">${body}</main>
  </div>`;
}

function rDistricts(){
  return`<div class="dist-grid">${DISTRICTS.map((d,i)=>{
    const st=CAR.districts[i];
    const unlocked=st.unlocked;
    const reqMet=d.reqDist<0||CAR.districts[d.reqDist].stars>=d.reqStars;
    const canBuy=!unlocked&&reqMet&&CAR.cash>=d.unlockCost;
    return`<article class="card dist-card${unlocked?'':' locked'}">
      <div class="dist-head">
        <div>
          <h2 class="dist-name">${d.name}</h2>
          <div class="dist-tag">${d.tag} · ${d.grid[0].length}×${d.grid.length}</div>
        </div>
        ${unlocked?starsHTML(st.stars,3,20):ic('lock',22)}
      </div>
      <p class="dist-desc">${d.desc}</p>
      <div class="dist-targets">
        <span>${ic('star',14)} ${fm(d.targets[0])}</span>
        <span>${ic('star',14)}${ic('star',14)} ${fm(d.targets[1])}</span>
        <span>${ic('star',14)}${ic('star',14)}${ic('star',14)} ${fm(d.targets[2])}</span>
      </div>
      <div class="dist-foot">
        ${unlocked
          ?`<div class="dist-rec">${T('Kỷ lục:','Best:')} <strong>${st.bestRev?fm(st.bestRev):'—'}</strong> · Combo <strong>x${st.bestCombo||0}</strong></div>
            <button type="button" class="btn b-mint" onclick="startShift(${i})">${ic('scooter',18)}<span>${T('Chạy ca','Start shift')}</span></button>`
          :`<div class="dist-req">${reqMet?T('Đủ điều kiện sao','Star requirement met'):T(`Cần ${d.reqStars} sao ở Quận ${d.reqDist+1}`,`Requires ${d.reqStars}★ in District ${d.reqDist+1}`)}</div>
            <button type="button" class="btn b-amber" onclick="unlockDistrict(${i})" ${canBuy?'':'disabled'}>${T('Mở khóa','Unlock')} · ${fm(d.unlockCost)}</button>`}
      </div>
    </article>`;
  }).join('')}</div>`;
}

function rGarage(){
  const bikesHTML=BIKES.map(b=>{
    const owned=CAR.bikesOwned[b.id],active=CAR.bike===b.id;
    const spdPct=Math.round((b.speed/4.2)*100),alleyPct=Math.round(b.alleyMult*100),ecoPct=Math.round((1.2-b.fuelRate)*140);
    return`<article class="card bike-tile${active?' active':''}">
      <div class="bike-tile-top">
        <span class="bike-swatch" style="--bc:${b.color}"></span>
        <div>
          <h3>${b.name}</h3>
          <div class="muted">${b.electric?T('Chạy điện · Sạc siêu rẻ','Electric · Ultra-cheap charge'):T('Chạy xăng','Petrol engine')}</div>
        </div>
      </div>
      <p class="tile-desc">${b.desc}</p>
      <div class="stat-bars">
        <div><span>${T('Tốc độ','Speed')}</span><div class="mbar"><i class="m-sky" style="transform:scaleX(${spdPct/100})"></i></div></div>
        <div><span>${T('Luồn hẻm','Alleys')}</span><div class="mbar"><i class="m-mint" style="transform:scaleX(${alleyPct/100})"></i></div></div>
        <div><span>${T('Tiết kiệm','Economy')}</span><div class="mbar"><i class="m-amber" style="transform:scaleX(${Math.min(1,ecoPct/100)})"></i></div></div>
      </div>
      <button type="button" class="btn blk ${active?'b-mint':owned?'b-dim':'b-amber'}" onclick="buyBike(${b.id})" ${!owned&&CAR.cash<b.cost?'disabled':''}>
        ${active?T('Đang sử dụng','Equipped'):owned?T('Chọn xe này','Equip bike'):`${T('Mua xe','Buy')} · ${fm(b.cost)}`}
      </button>
    </article>`;
  }).join('');

  const upgHTML=UPGS.map(u=>{
    const lv=CAR.upg[u.id]||0,maxed=lv>=u.max,cost=maxed?0:u.costs[lv];
    const pips=Array.from({length:u.max},(_,k)=>`<i class="pip${k<lv?' on':''}"></i>`).join('');
    return`<article class="card upg-tile">
      <div class="upg-top">
        <span class="upg-ico">${ic(u.icon,24)}</span>
        <div class="upg-meta">
          <div class="upg-head"><h3>${u.name}</h3><span class="pips" aria-label="Lv.${lv}/${u.max}">${pips}</span></div>
          <p class="tile-desc">${maxed?T('Đã đạt cấp tối đa.','Max level reached.'):u.desc(lv)}</p>
        </div>
      </div>
      <button type="button" class="btn sm ${maxed?'b-mint maxed':'b-amber'}" onclick="buyUpg('${u.id}')" ${maxed||CAR.cash<cost?'disabled':''}>
        ${maxed?`${ic('check',14)}<span>${T('Tối đa','Maxed')}</span>`:`${T('Nâng cấp','Upgrade')} · ${fm(cost)}`}
      </button>
    </article>`;
  }).join('');

  const sws=HELMETS.map((c,i)=>`<button type="button" class="h-sw${c===CAR.profile.helmet?' on':''}" style="--hc:${c}" aria-label="${T(`Mũ màu ${i+1}`,`Helmet ${i+1}`)}" onclick="setHelmetColor(${i})"></button>`).join('');

  return`<section class="gar-sec">
      <h2 class="sec-h">${ic('scooter',20)}<span>${T('Đời phương tiện','Bike Fleet')}</span></h2>
      <div class="bike-grid">${bikesHTML}</div>
    </section>
    <section class="gar-sec">
      <h2 class="sec-h">${ic('wrench',20)}<span>${T('Phụ tùng & Công nghệ','Gear & Tech')}</span></h2>
      <div class="upg-grid">${upgHTML}</div>
    </section>
    <section class="gar-sec card driver-card">
      <h2 class="sec-h">${ic('sparkle',20)}<span>${T('Hồ sơ tài xế & Màu mũ (đồng bộ trên bản đồ)','Rider Profile & Helmet Color (synced on map)')}</span></h2>
      <div class="drv-row">
        <div class="drv-av">${avatarHTML(CAR.profile.helmet,64)}</div>
        <div class="drv-fields">
          <label for="drv-name-in">${T('Tên hiển thị','Display name')}</label>
          <input id="drv-name-in" class="txt-in" type="text" maxlength="16" placeholder="${T('Tài xế','Rider')}" value="${esc(CAR.profile.name)}" oninput="setDriverName(this.value)" autocomplete="off">
          <div class="sw-row">${sws}</div>
        </div>
      </div>
    </section>`;
}

// ===== LIVE 2D PLAY SHELL =====
function rPlayShell(){
  const S=APP.shift;if(!S)return'';
  const bike=curBike();
  return`<div class="play-layout">
    <header id="play-hud" class="play-hud">
      <div class="hud-left">
        <span class="hud-dist">${S.map.def.name.split('·')[0].trim()}</span>
        <span id="h-clock" class="hud-chip">${ic('clock',15)}<b>07:00</b></span>
        <span id="h-left" class="hud-chip">${fmClock(S.timeLeft)}</span>
        <span id="h-wx" class="hud-chip wx-chip" hidden></span>
      </div>
      <div class="hud-mid">
        <div class="hud-rev">
          <span>${ic('coin',16)}<b id="h-rev">0 đ</b></span>
          <span id="h-tgt" class="muted">/ ${fm(S.map.def.targets[0])}</span>
        </div>
        <div class="rev-bar"><i id="h-rev-fill"></i></div>
      </div>
      <div class="hud-meters">
        <button type="button" class="meter-btn" onclick="routeToNearest('gas')" title="${T('Dẫn đường tới Cây xăng gần nhất','Route to nearest Gas Station')}">
          ${ic(bike.electric?'battery':'fuel',16)}
          <span class="mwrap"><b id="h-fuel">100%</b><span class="mbar"><i id="h-fuel-bar" class="m-coral"></i></span></span>
        </button>
        <button type="button" class="meter-btn" onclick="routeToNearest('tea')" title="${T('Dẫn đường tới Quán trà đá gần nhất','Route to nearest Tea Stall')}">
          ${ic('tea',16)}
          <span class="mwrap"><b id="h-sta">100</b><span class="mbar"><i id="h-sta-bar" class="m-sky"></i></span></span>
        </button>
        <span id="h-combo" class="combo-pill" hidden></span>
      </div>
    </header>
    <div class="play-stage">
      <div class="map-wrap">
        <canvas id="city-cv" class="city-cv" aria-label="${T('Bản đồ thành phố 2D tương tác','Interactive 2D city map')}"></canvas>
        <div class="map-legend" aria-hidden="true">
          <span><i class="lg-dot lg-alley"></i>${T('Hẻm tắt','Alley')}</span>
          <span><i class="lg-dot lg-jam"></i>${T('Kẹt xe','Jam')}</span>
          <span><i class="lg-dot lg-gas"></i>${T('Xăng','Gas')}</span>
          <span><i class="lg-dot lg-tea"></i>${T('Trà đá','Tea')}</span>
        </div>
        <div class="map-fab">
          <button type="button" id="rescue-btn" class="btn b-red sm" onclick="callRescueFuel()" hidden>${ic('fuel',16)}<span>${T('Cứu hộ xăng (-120K)','Fuel rescue (-120K)')}</span></button>
          <button type="button" id="boost-btn" class="btn b-amber boost-fab" onclick="triggerBoost()">${ic('bolt',20)}<span>${T('Lách','Boost')}</span><kbd>Space</kbd></button>
        </div>
      </div>
      <aside id="dispatch-panel" class="dispatch-panel" aria-label="${T('Bảng điều phối đơn hàng','Order dispatch panel')}"></aside>
    </div>
  </div>`;
}

// Fast 4 Hz HUD updater without touching #city-cv!
function updateLiveHUD(){
  const S=APP.shift;if(!S||APP.screen!=='play')return;
  const $=id=>document.getElementById(id);
  const clk=$('h-clock');if(clk){const b=clk.querySelector('b');if(b)b.textContent=fmShiftHour(S);clk.classList.toggle('rush',S.rush)}
  const lft=$('h-left');if(lft){lft.textContent=fmClock(S.timeLeft);lft.classList.toggle('low',S.timeLeft<=25)}
  const wx=$('h-wx');
  if(wx){
    if(S.rain){wx.hidden=false;wx.className='hud-chip wx-chip rain';wx.innerHTML=ic('cloud',14)+'<span>'+T('Mưa +30%','Rain +30%')+'</span>'}
    else if(S.rush){wx.hidden=false;wx.className='hud-chip wx-chip rush';wx.innerHTML=ic('traffic',14)+'<span>'+T('Cao điểm','Rush hour')+'</span>'}
    else wx.hidden=true;
  }
  const rev=$('h-rev');if(rev)rev.textContent=fm(S.rev);
  const tgs=S.map.def.targets;
  const nextT=S.rev<tgs[0]?tgs[0]:S.rev<tgs[1]?tgs[1]:tgs[2];
  const tgt=$('h-tgt');if(tgt)tgt.textContent='/ '+fm(nextT);
  const rf=$('h-rev-fill');if(rf)rf.style.transform=`scaleX(${Math.min(1,S.rev/tgs[2]).toFixed(3)})`;

  const fEl=$('h-fuel'),fb=$('h-fuel-bar');
  if(fEl)fEl.textContent=Math.round(S.rider.fuel)+'%';
  if(fb){fb.style.transform=`scaleX(${(S.rider.fuel/100).toFixed(3)})`;fb.className=S.rider.fuel<20?'m-red':'m-coral'}
  const sEl=$('h-sta'),sb=$('h-sta-bar');
  if(sEl)sEl.textContent=Math.round(S.rider.stamina);
  if(sb)sb.style.transform=`scaleX(${(S.rider.stamina/100).toFixed(3)})`;

  const cb=$('h-combo');
  if(cb){
    if(S.combo>=2&&S.comboTimer>0){cb.hidden=false;cb.innerHTML=ic('fire',14)+`<b>x${S.combo}</b>`}
    else cb.hidden=true;
  }
  const boostBtn=$('boost-btn');
  if(boostBtn){
    const active=S.rider.boostLeft>0;
    boostBtn.disabled=!active&&(S.rider.stamina<25||S.rider.fuel<=0);
    boostBtn.classList.toggle('active',active);
  }
  const rescueBtn=$('rescue-btn');
  if(rescueBtn)rescueBtn.hidden=S.rider.fuel>5;
}

// Refresh ONLY #dispatch-panel (never touches #city-cv!)
function renderDispatchPanel(){
  const panel=document.getElementById('dispatch-panel'),S=APP.shift;
  if(!panel||!S)return;
  const maxS=maxBagSlots();
  const bagCards=S.bag.length?S.bag.map(o=>{
    const meta=ORDER_TYPES[o.type],isPick=o.status==='pickup';
    const focused=S.rider.focusId===o.id;
    const tPct=Math.max(0,Math.min(1,o.deadline/o.maxDeadline));
    const qPct=Math.max(0,Math.min(1,o.quality/100));
    return`<button type="button" class="ord-card bag-ord${focused?' focused':''}" onclick="focusOrder(${o.id})" style="--oc:${o.color}">
      <span class="ord-badge">${(isPick?'L':'G')+o.slotNum}</span>
      <span class="ord-body">
        <span class="ord-top"><strong>${isPick?T('Lấy: ','Pick: ')+o.shop.name:T('Giao: ','Drop: ')+o.cust.name}</strong><b class="c-mint">${fm(o.basePay)}</b></span>
        <span class="ord-sub">${ic(meta.icon,14)}<span>${isPick?T('Tới quán lấy hàng','Head to pickup'):(o.type==='express'?T('Đang giao hỏa tốc','Express dropoff'):`${T('Chất lượng','Quality')} ${Math.round(o.quality)}%`)}</span><b class="${o.deadline<12?'c-red':''}">${Math.ceil(o.deadline)}s</b></span>
        <span class="mbar thin"><i style="transform:scaleX(${(isPick?tPct:qPct).toFixed(3)});background:var(--oc)"></i></span>
      </span>
    </button>`;
  }).join(''):`<div class="empty-note">${T('Thùng hàng đang trống. Nhận đơn bên dưới để bắt đầu!','Cargo rack empty. Accept orders below to roll out!')}</div>`;

  const offerCards=S.offers.length?S.offers.map((o,idx)=>{
    const meta=ORDER_TYPES[o.type],full=S.bag.length>=maxS;
    const showPay=S.rain?Math.round(o.basePay*1.3):o.basePay;
    return`<div class="ord-card offer-ord">
      <span class="ord-ico">${ic(meta.icon,22)}</span>
      <div class="ord-body">
        <div class="ord-top"><strong>${o.shop.name} → ${o.cust.name}</strong><b class="c-amber">${fm(showPay)}</b></div>
        <div class="ord-sub"><span>${meta.name} · ${o.dist} ${T('ô','blks')}</span>${S.rain?`<span class="surge-tag">+30%</span>`:''}<span class="muted">${Math.ceil(o.ttl)}s</span></div>
      </div>
      <button type="button" class="btn sm b-mint accept-btn" onclick="acceptOrder(${o.id})" ${full?'disabled':''}><span>${T('Nhận','Take')}</span><kbd>${idx+1}</kbd></button>
    </div>`;
  }).join(''):`<div class="empty-note">${T('Đang tìm đơn mới quanh khu vực...','Scanning nearby order requests...')}</div>`;

  panel.innerHTML=`
    <div class="mob-tabs" role="tablist">
      <button type="button" class="btn sm ${_mobTab==='bag'?'b-amber':'b-dim'}" role="tab" aria-selected="${_mobTab==='bag'}" onclick="setMobTab('bag')">${T('Thùng hàng','Cargo')} (${S.bag.length}/${maxS})</button>
      <button type="button" class="btn sm ${_mobTab==='offers'?'b-amber':'b-dim'}" role="tab" aria-selected="${_mobTab==='offers'}" onclick="setMobTab('offers')">${T('Đơn mới','Orders')} (${S.offers.length})</button>
    </div>
    <div class="dp-sec${_mobTab==='bag'?' mob-show':''}">
      <div class="dp-title"><span>${ic('box',16)}${T('Thùng hàng','Cargo Rack')}</span><b>${S.bag.length}/${maxS}</b></div>
      <div class="ord-list">${bagCards}</div>
    </div>
    <div class="dp-sec${_mobTab==='offers'?' mob-show':''}">
      <div class="dp-title"><span>${ic('sparkle',16)}${T('Đơn mới quanh đây','Incoming Orders')}</span><span class="muted">${T('Phím 1–4','Keys 1–4')}</span></div>
      <div class="ord-list">${offerCards}</div>
    </div>`;
}

// ===== MODALS =====
function rModal(){
  const m=APP.modal;if(!m)return'';
  const animCls=_lastModalType!==m.type?' modal-in':'';
  if(m.type==='pause'){
    return`<div class="overlay"><div class="modal${animCls}" role="dialog" aria-modal="true">
      <h2 class="m-title">${ic('pause',26)}<span>${T('Tạm dừng ca chạy','Shift Paused')}</span></h2>
      <p class="m-sub">${T('Bản đồ, đồng hồ và giao thông đã tạm dừng.','City map, clock, and traffic are paused.')}</p>
      <div class="m-stack">
        <button type="button" class="btn b-mint blk" onclick="resumeGame()">${T('Tiếp tục chạy','Resume shift')}</button>
        <button type="button" class="btn b-dim blk" onclick="openSettings()">${ic('sound',18)}<span>${T('Âm thanh & Ngôn ngữ','Sound & Language')}</span></button>
        <button type="button" class="btn b-dim blk" onclick="APP.modal={type:'tut',i:0,from:'pause'};renderUI()">${ic('map',18)}<span>${T('Hướng dẫn lái xe','How to play')}</span></button>
        <button type="button" class="btn b-coral blk" onclick="finishShift()">${ic('flag',18)}<span>${T('Chốt ca sớm & Tính điểm','End shift early')}</span></button>
        <button type="button" class="btn b-dim blk" onclick="leaveShiftToHub('districts')">${T('Về bản đồ Quận','Back to Districts')}</button>
      </div>
    </div></div>`;
  }
  if(m.type==='settings'){
    const onStart=APP.screen==='start';
    return`<div class="overlay" onclick="if(event.target===this)closeSettings()"><div class="modal${animCls}" role="dialog" aria-modal="true">
      <h2 class="m-title">${ic(AUD.on||AUD.sfx?'sound':'mute',26)}<span>${T('Âm thanh & Ngôn ngữ','Sound & Language')}</span></h2>
      <div class="set-list">
        <div class="set-row"><strong>${T('Nhạc nền','Music')}</strong><button type="button" class="btn sm ${AUD.on?'b-mint':'b-dim'}" onclick="toggleMusic()" aria-pressed="${AUD.on}">${AUD.on?T('Bật','On'):T('Tắt','Off')}</button></div>
        <div class="set-row"><span>${T('Bài hát','Track')}</span><span class="trk-ctl">
          <button type="button" class="btn sm b-dim" onclick="skipTrack(-1)" ${onStart?'disabled':''} aria-label="${T('Bài trước','Previous track')}">${ic('chevLeft',16)}</button>
          <button type="button" class="btn sm b-dim" onclick="skipTrack(1)" ${onStart?'disabled':''} aria-label="${T('Bài sau','Next track')}">${ic('chevRight',16)}</button>
        </span></div>
        <div class="trk-name">${onStart?T('Màn hình chính: nhạc nền cố định','Title screen: fixed music'):`${AUD.track+1}/${TRACKS.length} · ${TRACKS[AUD.track].n}`}</div>
        <div class="set-row"><span>${T('Âm lượng nhạc','Music volume')}</span><b id="vol-lbl">${Math.round(AUD.vol*100)}%</b></div>
        <input id="vol-slider" type="range" min="0" max="100" step="5" value="${Math.round(AUD.vol*100)}" oninput="setVolume(this.value)" aria-label="${T('Âm lượng nhạc','Music volume')}">
        <div class="set-row"><strong>${T('Hiệu ứng','Sound effects')}</strong><button type="button" class="btn sm ${AUD.sfx?'b-mint':'b-dim'}" onclick="toggleSfx()" aria-pressed="${AUD.sfx}">${AUD.sfx?T('Bật','On'):T('Tắt','Off')}</button></div>
        <div class="set-row"><span>${T('Âm lượng hiệu ứng','SFX volume')}</span><b id="sfx-lbl">${Math.round(AUD.sfxVol*100)}%</b></div>
        <input id="sfx-slider" type="range" min="0" max="100" step="5" value="${Math.round(AUD.sfxVol*100)}" oninput="setSfxVolume(this.value)" onchange="sfxPreview()" aria-label="${T('Âm lượng hiệu ứng','SFX volume')}">
        <div class="set-row"><span>${T('Ngôn ngữ','Language')}</span>${langBtns()}</div>
        <div class="muted" style="text-align:center;font-size:13px">${T('Bản dựng','Build')} ${BUILD}</div>
      </div>
      <button type="button" class="btn b-mint blk" onclick="closeSettings()">${T('Đóng','Close')}</button>
    </div></div>`;
  }
  if(m.type==='tut'){
    const p=TUT_STEPS[m.i],last=m.i===TUT_STEPS.length-1;
    return`<div class="overlay"><div class="modal${animCls}" role="dialog" aria-modal="true">
      <h2 class="m-title">${ic(p.ic,26)}<span>${p.t}</span></h2>
      <p class="m-body">${p.b}</p>
      <div class="muted" style="text-align:center;margin-bottom:12px">${m.i+1} / ${TUT_STEPS.length}</div>
      <div class="m-pair">
        ${m.i>0?`<button type="button" class="btn b-dim" onclick="APP.modal.i--;renderUI()">${ic('chevLeft',16)}<span>${T('Trước','Back')}</span></button>`:`<button type="button" class="btn b-dim" onclick="tutClose()">${T('Bỏ qua','Skip')}</button>`}
        ${last?`<button type="button" class="btn b-mint" onclick="tutClose()">${T('Bắt đầu chạy!','Let\'s ride!')}</button>`:`<button type="button" class="btn b-amber" onclick="APP.modal.i++;renderUI()"><span>${T('Tiếp','Next')}</span>${ic('chevRight',16)}</button>`}
      </div>
    </div></div>`;
  }
  if(m.type==='summary'){
    const nextDist=m.distId+1<DISTRICTS.length?DISTRICTS[m.distId+1]:null;
    const unlockReady=nextDist&&canUnlockDistrict(nextDist.id);
    return`<div class="overlay"><div class="modal sum-modal${animCls}" role="dialog" aria-modal="true">
      <h2 class="m-title">${ic(m.stars>=1?'trophy':'flag',28)}<span>${T('Tổng kết ca chạy','Shift Summary')}</span></h2>
      <div class="sum-stars">${starsHTML(m.stars,3,36)}</div>
      ${m.newRecord?`<div class="sum-badge">${ic('sparkle',16)}<span>${T('Kỷ lục doanh thu mới!','New revenue record!')}</span></div>`:''}
      <div class="sum-ledger">
        <div><span>${T('Doanh thu đơn hàng','Order revenue')}</span><strong class="c-mint">+${ff(m.rev)}</strong></div>
        <div><span>${T('Xăng / Sạc điện','Fuel / Charge')}</span><strong class="c-coral">-${ff(m.fuelSpent)}</strong></div>
        ${m.teaSpent?`<div><span>${T('Trà đá nạp lực','Iced tea stops')}</span><strong class="c-sky">-${ff(m.teaSpent)}</strong></div>`:''}
        ${m.fines?`<div><span>${T('Phạt vượt đèn đỏ','Red-light fines')}</span><strong class="c-red">-${ff(m.fines)}</strong></div>`:''}
        <div class="sum-total"><span>${T('Thực nhận vào ví','Net added to cash')}</span><strong class="${m.net>=0?'c-amber':'c-red'}">${m.net>=0?'+':''}${ff(m.net)}</strong></div>
      </div>
      <div class="sum-kpis">
        <div><strong>${m.delivered}</strong><span>${T('Đơn giao','Delivered')}</span></div>
        <div><strong>${m.onTime}%</strong><span>${T('Đúng giờ','On-time')}</span></div>
        <div><strong>${m.hotCount}</strong><span>${T('Giao nóng','Hot/Fresh')}</span></div>
        <div><strong>x${m.maxCombo}</strong><span>${T('Max Combo','Max Combo')}</span></div>
      </div>
      ${unlockReady?`<div class="unlock-banner">${ic('sparkle',18)}<span>${T(`Đã đủ điều kiện mở khóa ${nextDist.name}!`,`Ready to unlock ${nextDist.name}!`)}</span></div>`:''}
      <div class="m-stack">
        <button type="button" class="btn b-amber blk" onclick="leaveShiftToHub('garage')">${ic('gear',18)}<span>${T('Vào Gara nâng cấp','Open Garage')} (${fm(CAR.cash)})</span></button>
        <div class="m-pair">
          <button type="button" class="btn b-mint" onclick="startShift(${m.distId})">${T('Chạy lại ca','Replay shift')}</button>
          <button type="button" class="btn b-dim" onclick="leaveShiftToHub('districts')">${T('Chọn quận','Districts')}</button>
        </div>
      </div>
    </div></div>`;
  }
  return'';
}

// ===== MAIN UI MOUNT (preserves live #city-cv canvas across modal/HUD updates!) =====
function renderUI(){
  const screenSlot=document.getElementById('screen-slot');
  const modalSlot=document.getElementById('modal-slot');
  if(!screenSlot||!modalSlot)return;

  if(APP.screen==='play'){
    if(_mountedScreen!=='play'){
      CAM.init=false;
      screenSlot.innerHTML=rPlayShell();
      _mountedScreen='play';
    }
    updateLiveHUD();
    renderDispatchPanel();
  }else{
    if(_mountedScreen!==APP.screen)CAM.init=false;
    screenSlot.innerHTML=APP.screen==='hub'?rHub():rStart();
    _mountedScreen=APP.screen;
  }

  modalSlot.innerHTML=rModal();
  _lastModalType=APP.modal?APP.modal.type:null;
  document.body.classList.toggle('in-play',APP.screen==='play');
  sndBtnSync();
  musicSync();
}

// ===== BOOT =====
loadCareer();
try{
  const rs=sessionStorage.getItem('btd_city_screen');
  if(rs){sessionStorage.removeItem('btd_city_screen');if(rs==='hub')APP.screen='hub'}
}catch(e){}
renderUI();
startCanvasLoop();
