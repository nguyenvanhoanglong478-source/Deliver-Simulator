// ===== 60 FPS DPR-SHARP 2D CITY CANVAS RENDERER & TOUCH/MOUSE INPUT =====
const TILE_PX=64; // base offscreen resolution per tile (crisp at all zooms)
const _mapCache={};
const CAM={x:0,y:0,scale:1,offX:0,offY:0,init:false,tapFx:null};
let _rafId=0,_lastFrame=0,_bgDemo=null;

function hash2(x,y){return((x*374761393+y*668265263)^((x+17)*1274126177))>>>0}

// Pre-render static city architecture onto an offscreen canvas for blazing 60 FPS
function getStaticCanvas(map){
  const key=map.def.id+'_'+TILE_PX;
  if(_mapCache[key])return _mapCache[key];
  const T=TILE_PX,W=map.w*T,H=map.h*T;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const x=cv.getContext('2d');

  // Base urban ground / sidewalk concrete
  x.fillStyle='#242e3b';x.fillRect(0,0,W,H);

  // Pass 1: Water, Parks, Roads, Alleys, Bridges, Gas, Tea
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      const ch=map.rows[r][c],px=c*T,py=r*T;
      if(ch==='W'){
        x.fillStyle='#0d4f73';x.fillRect(px,py,T,T);
        // Embankment walls top/bottom
        x.fillStyle='#475569';
        if(r>0&&map.rows[r-1][c]!=='W')x.fillRect(px,py,T,5);
        if(r<map.h-1&&map.rows[r+1][c]!=='W')x.fillRect(px,py+T-5,T,5);
      }else if(ch==='P'){
        x.fillStyle='#1f5c41';x.fillRect(px,py,T,T);
        x.fillStyle='#267350';x.fillRect(px+4,py+4,T-8,T-8);
        // Little park footpath cross
        x.fillStyle='#64748b';x.fillRect(px+T/2-3,py+6,6,T-12);x.fillRect(px+6,py+T/2-3,T-12,6);
        // Layered trees
        const pts=[[15,16],[T-15,17],[16,T-15],[T-16,T-15]];
        pts.forEach(([tx,ty],k)=>{
          x.fillStyle='rgba(0,0,0,.24)';x.beginPath();x.arc(px+tx+2,py+ty+3,9,0,Math.PI*2);x.fill();
          x.fillStyle=k%2?'#15803d':'#16a34a';x.beginPath();x.arc(px+tx,py+ty,9,0,Math.PI*2);x.fill();
          x.fillStyle='#4ade80';x.beginPath();x.arc(px+tx-2,py+ty-2,4,0,Math.PI*2);x.fill();
        });
      }else if(isWalk(ch)){
        // Sidewalk margin & asphalt fill
        x.fillStyle='#475569';x.fillRect(px,py,T,T);
        const pad=ch==='A'?3:ch==='H'?11:6;
        const nU=r>0&&isWalk(map.rows[r-1][c]),nD=r<map.h-1&&isWalk(map.rows[r+1][c]);
        const nL=c>0&&isWalk(map.rows[r][c-1]),nR=c<map.w-1&&isWalk(map.rows[r][c+1]);
        const fill=ch==='A'?'#283240':ch==='B'?'#3b4656':ch==='H'?'#4e5b69':ch==='G'?'#2e3c4c':ch==='T'?'#3b4754':'#313d4c';
        x.fillStyle=fill;
        x.fillRect(px+(nL?0:pad),py+(nU?0:pad),T-(nL?0:pad)-(nR?0:pad),T-(nU?0:pad)-(nD?0:pad));
        // Road center markings
        if(ch==='A'){
          x.strokeStyle='rgba(250,204,21,.68)';x.lineWidth=2.5;x.setLineDash([8,7]);
          if(nL||nR){x.beginPath();x.moveTo(px+(nL?0:pad),py+T/2);x.lineTo(px+T-(nR?0:pad),py+T/2);x.stroke()}
          if(nU||nD){x.beginPath();x.moveTo(px+T/2,py+(nU?0:pad));x.lineTo(px+T/2,py+T-(nD?0:pad));x.stroke()}
          x.setLineDash([]);
        }else if(ch==='R'){
          x.strokeStyle='rgba(226,232,240,.34)';x.lineWidth=1.8;x.setLineDash([6,8]);
          if(nL||nR){x.beginPath();x.moveTo(px+(nL?0:pad),py+T/2);x.lineTo(px+T-(nR?0:pad),py+T/2);x.stroke()}
          if(nU||nD){x.beginPath();x.moveTo(px+T/2,py+(nU?0:pad));x.lineTo(px+T/2,py+T-(nD?0:pad));x.stroke()}
          x.setLineDash([]);
        }else if(ch==='H'){
          // Subtle alley cobble stripes (jam-free shortcut identity!)
          x.strokeStyle='rgba(16,185,129,.28)';x.lineWidth=2;
          if(nU||nD){x.strokeRect(px+pad+2,py+2,T-pad*2-4,T-4)}
          else{x.strokeRect(px+2,py+pad+2,T-4,T-pad*2-4)}
        }else if(ch==='B'){
          // Bridge railings over canal
          x.fillStyle='#0d4f73';x.fillRect(px,py,7,T);x.fillRect(px+T-7,py,7,T);
          x.fillStyle='#cbd5e1';x.fillRect(px+7,py,4,T);x.fillRect(px+T-11,py,4,T);
          x.fillStyle='#f59e0b';
          for(let by=py+4;by<py+T;by+=14){x.fillRect(px+7,by,4,6);x.fillRect(px+T-11,by,4,6)}
          x.strokeStyle='rgba(250,204,21,.7)';x.lineWidth=2.5;x.setLineDash([7,6]);
          x.beginPath();x.moveTo(px+T/2,py);x.lineTo(px+T/2,py+T);x.stroke();x.setLineDash([]);
        }else if(ch==='G'){
          // Gas / Charging station canopy pad
          x.fillStyle='#1e293b';x.fillRect(px+6,py+6,T-12,T-12);
          x.strokeStyle='#f59e0b';x.lineWidth=2.5;x.strokeRect(px+7,py+7,T-14,T-14);
          x.fillStyle='#dc2626';x.fillRect(px+10,py+10,T-20,12);
          x.fillStyle='#f59e0b';x.fillRect(px+10,py+20,T-20,4);
          // Pump icon silhouette
          x.fillStyle='#f8fafc';x.fillRect(px+T/2-6,py+30,12,18);
          x.fillStyle='#ef4444';x.fillRect(px+T/2-4,py+33,8,6);
          x.fillStyle='#f59e0b';x.font='800 10px Nunito,sans-serif';x.textAlign='center';
          x.fillText('GAS',px+T/2,py+19);
        }else if(ch==='T'){
          // Vietnamese sidewalk Iced Tea stall
          x.fillStyle='#1e3a4c';x.fillRect(px+7,py+7,T-14,T-14);
          x.strokeStyle='#38bdf8';x.lineWidth=2.2;x.strokeRect(px+8,py+8,T-16,T-16);
          // Umbrella canopy
          x.fillStyle='#0284c7';x.beginPath();x.arc(px+T/2,py+26,13,0,Math.PI*2);x.fill();
          x.fillStyle='#e0f2fe';x.beginPath();x.moveTo(px+T/2,py+26);x.arc(px+T/2,py+26,13,0,Math.PI/2);x.fill();
          x.beginPath();x.moveTo(px+T/2,py+26);x.arc(px+T/2,py+26,13,Math.PI,Math.PI*1.5);x.fill();
          // Tiny plastic stools
          x.fillStyle='#ef4444';x.fillRect(px+14,py+44,7,7);x.fillStyle='#3b82f6';x.fillRect(px+T-21,py+44,7,7);
          x.fillStyle='#e0f2fe';x.font='800 9px Nunito,sans-serif';x.textAlign='center';
          x.fillText('TEA',px+T/2,py+54);
        }
      }
    }
  }

  // Zebra crosswalks at traffic light intersections
  for(const l of map.lights){
    const px=l.x*T,py=l.y*T;
    x.fillStyle='rgba(248,250,252,.5)';
    for(let k=10;k<T-10;k+=9){
      if(l.y>0&&isWalk(map.rows[l.y-1][l.x]))x.fillRect(px+k,py+2,5,7);
      if(l.y<map.h-1&&isWalk(map.rows[l.y+1][l.x]))x.fillRect(px+k,py+T-9,5,7);
      if(l.x>0&&isWalk(map.rows[l.y][l.x-1]))x.fillRect(px+2,py+k,7,5);
      if(l.x<map.w-1&&isWalk(map.rows[l.y][l.x+1]))x.fillRect(px+T-9,py+k,7,5);
    }
  }

  // Pass 2: Buildings (#, S, C) with architectural roofs & shadows
  const roofPal=['#b8563c','#9a4435','#48637a','#5c6b73','#8c6244','#3b6e6c'];
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      const ch=map.rows[r][c];
      if(ch!=='#'&&ch!=='S'&&ch!=='C')continue;
      const px=c*T,py=r*T,h=hash2(c+map.def.id*19,r+7);
      // Sidewalk base
      x.fillStyle='#394656';x.fillRect(px,py,T,T);
      // Ground shadow
      x.fillStyle='rgba(6,10,18,.42)';x.fillRect(px+8,py+9,T-10,T-10);
      if(ch==='#'){
        const rc=roofPal[h%roofPal.length];
        x.fillStyle='#1f2937';x.fillRect(px+5,py+5,T-10,T-10);
        x.fillStyle=rc;x.fillRect(px+7,py+7,T-14,T-14);
        // Roof ridge or skylight detail
        x.fillStyle='rgba(255,255,255,.14)';x.fillRect(px+7,py+7,T-14,5);
        x.fillStyle='rgba(0,0,0,.18)';x.fillRect(px+7,py+T-12,T-14,5);
        if(h%3===0){
          // Stainless rooftop water tank (classic Vietnam detail!)
          x.fillStyle='#94a3b8';x.fillRect(px+13,py+15,16,9);
          x.fillStyle='#cbd5e1';x.fillRect(px+14,py+16,14,3);
        }else if(h%3===1){
          // AC unit + skylight
          x.fillStyle='#cbd5e1';x.fillRect(px+T-22,py+14,9,9);
          x.fillStyle='#1e293b';x.fillRect(px+13,py+26,16,12);
        }else{
          // Tree in courtyard corner
          x.fillStyle='#15803d';x.beginPath();x.arc(px+T-14,py+T-14,7,0,Math.PI*2);x.fill();
        }
      }else if(ch==='S'){
        // Pickup Shop: warm golden-terracotta roof + red/cream striped awning
        x.fillStyle='#451a03';x.fillRect(px+4,py+4,T-8,T-8);
        x.fillStyle='#d97706';x.fillRect(px+6,py+6,T-12,T-12);
        x.fillStyle='#fbbf24';x.fillRect(px+10,py+10,T-20,T-22);
        // Striped shop awning
        for(let ax=px+6;ax<px+T-6;ax+=8){
          x.fillStyle=((ax-px)%16===6)?'#dc2626':'#fef3c7';
          x.fillRect(ax,py+T-16,8,10);
        }
        x.fillStyle='#451a03';x.font='800 10px Nunito,sans-serif';x.textAlign='center';
        x.fillText('SHOP',px+T/2,py+28);
      }else if(ch==='C'){
        // Customer Building: clean modern apartment / townhouse with teal roof accent
        x.fillStyle='#0f172a';x.fillRect(px+5,py+5,T-10,T-10);
        x.fillStyle='#334155';x.fillRect(px+7,py+7,T-14,T-14);
        x.fillStyle='#475569';x.fillRect(px+10,py+10,T-20,T-20);
        // Lit window grid
        x.fillStyle='#fde68a';
        x.fillRect(px+14,py+15,9,8);x.fillRect(px+T-23,py+15,9,8);
        x.fillRect(px+14,py+30,9,8);x.fillRect(px+T-23,py+30,9,8);
        x.fillStyle='#0ea5e9';x.fillRect(px+10,py+T-14,T-20,4);
      }
    }
  }
  _mapCache[key]=cv;
  return cv;
}

// Compute camera transform fitting full map on Desktop or smooth rider-follow on Mobile
function syncCamera(cv,map,rider,dt){
  const rect=cv.getBoundingClientRect();
  if(rect.width<10||rect.height<10)return false;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const bw=Math.round(rect.width*dpr),bh=Math.round(rect.height*dpr);
  if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh}

  const vw=rect.width,vh=rect.height;
  const worldW=map.w*TILE_PX,worldH=map.h*TILE_PX;
  const fitScale=Math.min((vw-12)/worldW,(vh-12)/worldH);
  // On mobile/narrow viewports, enforce comfortable zoom so roads & pins stay large & tappable
  const minTileCss=vw<680?42:34;
  const scale=Math.max(fitScale,minTileCss/TILE_PX);
  CAM.scale=scale;

  const drawW=worldW*scale,drawH=worldH*scale;
  let tx,ty;
  if(drawW<=vw){tx=(vw-drawW)/2}
  else{
    const rx=(rider.x+.5)*TILE_PX*scale;
    tx=Math.max(vw-drawW-6,Math.min(6,vw/2-rx));
  }
  if(drawH<=vh){ty=(vh-drawH)/2}
  else{
    const ry=(rider.y+.5)*TILE_PX*scale;
    ty=Math.max(vh-drawH-6,Math.min(6,vh/2-ry));
  }
  if(!CAM.init){CAM.offX=tx;CAM.offY=ty;CAM.init=true}
  else{
    const k=Math.min(1,(dt||.016)*9);
    CAM.offX+=(tx-CAM.offX)*k;
    CAM.offY+=(ty-CAM.offY)*k;
  }
  return{dpr,vw,vh};
}

function renderCityCanvas(cv,S,dt){
  if(!cv||!S)return;
  const dim=syncCamera(cv,S.map,S.rider,dt);if(!dim)return;
  const{dpr,vw,vh}=dim;
  const ctx=cv.getContext('2d');
  const map=S.map,T=TILE_PX;

  ctx.save();
  ctx.scale(dpr,dpr);
  ctx.fillStyle='#101720';ctx.fillRect(0,0,vw,vh);

  // Camera shake on red-light fine
  const shX=S.shake>0?(Math.random()-.5)*8*(S.shake/.32):0;
  const shY=S.shake>0?(Math.random()-.5)*8*(S.shake/.32):0;

  ctx.save();
  ctx.translate(CAM.offX+shX,CAM.offY+shY);
  ctx.scale(CAM.scale,CAM.scale);

  // 1. Cached static city layer
  ctx.drawImage(getStaticCanvas(map),0,0);

  // 2. Animated canal ripples
  const now=S.elapsed;
  ctx.strokeStyle='rgba(125,211,252,.36)';ctx.lineWidth=2;
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      if(map.rows[r][c]!=='W')continue;
      const ox=((now*18+c*17)%T);
      ctx.beginPath();ctx.moveTo(c*T+ox*.5,r*T+20);ctx.lineTo(c*T+ox*.5+16,r*T+20);
      ctx.moveTo(c*T+((ox+26)%T)*.6,r*T+44);ctx.lineTo(c*T+((ox+26)%T)*.6+14,r*T+44);
      ctx.stroke();
    }
  }

  // 3. Dynamic Traffic Congestion Overlay
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      const tf=map.traffic[r][c];if(!tf)continue;
      const pulse=.22+.12*Math.sin(now*4+c+r);
      ctx.fillStyle=tf>=2?`rgba(239,68,68,${pulse+.12})`:`rgba(245,158,11,${pulse})`;
      ctx.fillRect(c*T+4,r*T+4,T-8,T-8);
      if(tf>=2){
        ctx.strokeStyle='rgba(254,202,202,.75)';ctx.lineWidth=2.5;
        ctx.strokeRect(c*T+8,r*T+8,T-16,T-16);
      }
    }
  }

  // 4. Tap ripple
  if(CAM.tapFx){
    CAM.tapFx.t+=dt;
    if(CAM.tapFx.t>.55)CAM.tapFx=null;
    else{
      const k=CAM.tapFx.t/.55;
      ctx.strokeStyle=`rgba(56,189,248,${(1-k)*.85})`;ctx.lineWidth=3;
      ctx.beginPath();ctx.arc((CAM.tapFx.x+.5)*T,(CAM.tapFx.y+.5)*T,8+k*24,0,Math.PI*2);ctx.stroke();
    }
  }

  // 5. Planned GPS Route Line
  const rd=S.rider;
  if(rd.route.length){
    ctx.save();
    ctx.strokeStyle=CAR.upg.radar>=1?'#f59e0b':'#38bdf8';
    ctx.lineWidth=6;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.setLineDash([12,10]);ctx.lineDashOffset=-now*48;
    ctx.beginPath();
    ctx.moveTo((rd.x+.5)*T,(rd.y+.5)*T);
    for(const pt of rd.route)ctx.lineTo((pt.x+.5)*T,(pt.y+.5)*T);
    ctx.stroke();
    ctx.setLineDash([]);
    const last=rd.route[rd.route.length-1];
    const pr=11+Math.sin(now*6)*3;
    ctx.strokeStyle='#f8fafc';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc((last.x+.5)*T,(last.y+.5)*T,pr,0,Math.PI*2);ctx.stroke();
    ctx.restore();
  }

  // 6. Traffic Lights & Patrol Radar Indicator
  for(const l of map.lights){
    const cx=(l.x+.5)*T,cy=(l.y+.5)*T;
    const nsClr=l.nsGreen?(l.yellow?'#f59e0b':'#22c55e'):'#ef4444';
    const ewClr=!l.nsGreen?(l.yellow?'#f59e0b':'#22c55e'):'#ef4444';
    // Corner lamp markers
    ctx.fillStyle='#0f172a';
    ctx.fillRect(cx-24,cy-26,12,12);ctx.fillRect(cx+12,cy+14,12,12);
    // N-S signal (top-left corner of junction)
    ctx.fillStyle=nsClr;ctx.beginPath();ctx.arc(cx-18,cy-20,4.5,0,Math.PI*2);ctx.fill();
    // E-W signal (bottom-right corner of junction)
    ctx.fillStyle=ewClr;ctx.beginPath();ctx.arc(cx+18,cy+20,4.5,0,Math.PI*2);ctx.fill();
    // Patrol radar icon if Radar Lv2 owned
    if(l.patrol&&CAR.upg.radar>=2){
      const flash=Math.sin(now*10)>0?'#ef4444':'#3b82f6';
      ctx.fillStyle='rgba(15,23,42,.88)';ctx.beginPath();ctx.arc(cx+18,cy-18,10,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=flash;ctx.beginPath();ctx.arc(cx+18,cy-18,6,0,Math.PI*2);ctx.fill();
    }
  }

  // 7. NPC Traffic Vehicles
  const hr=shiftHour(S),isNight=hr>=18.5;
  for(const c of S.cars){
    ctx.save();
    // Offset slightly to right-hand lane
    const off=9,lx=-c.dy*off,ly=c.dx*off;
    ctx.translate((c.x+.5)*T+lx,(c.y+.5)*T+ly);
    ctx.rotate(c.ang);
    const cw=22*c.len,ch=12;
    if(isNight){
      ctx.fillStyle='rgba(254,240,138,.22)';
      ctx.beginPath();ctx.moveTo(cw/2,0);ctx.lineTo(cw/2+26,-11);ctx.lineTo(cw/2+26,11);ctx.closePath();ctx.fill();
    }
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-cw/2+2,-ch/2+3,cw,ch);
    ctx.fillStyle=c.color;ctx.fillRect(-cw/2,-ch/2,cw,ch);
    ctx.fillStyle='#1e293b';ctx.fillRect(cw/2-8,-ch/2+2,5,ch-4); // windshield
    ctx.fillStyle='#fef08a';ctx.fillRect(cw/2-2,-ch/2+1,2,3);ctx.fillRect(cw/2-2,ch/2-4,2,3); // headlights
    ctx.fillStyle='#ef4444';ctx.fillRect(-cw/2,-ch/2+1,2,3);ctx.fillRect(-cw/2,ch/2-4,2,3); // taillights
    ctx.restore();
  }

  // 8. Subtle unaccepted offer markers on shops
  for(const o of S.offers){
    const sx=(o.shop.x+.5)*T,sy=(o.shop.y+.5)*T;
    ctx.fillStyle='rgba(245,158,11,.25)';ctx.beginPath();ctx.arc(sx,sy,15+Math.sin(now*4+o.id)*2,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#f59e0b';ctx.beginPath();ctx.arc(sx,sy,6,0,Math.PI*2);ctx.fill();
  }

  // 9. Active Order Pins (Pickup & Dropoff with color-matched #1..#5 badges & countdown rings!)
  for(const o of S.bag){
    const isPick=o.status==='pickup';
    const px=(isPick?o.shop.x:o.cust.x)*T+T/2;
    const py=(isPick?o.shop.y:o.cust.y)*T+T/2;
    const bob=Math.sin(now*5+o.slotNum)*3;
    const frac=Math.max(0,Math.min(1,isPick?(o.deadline/o.maxDeadline):(o.quality/100)));
    // Access road target ring
    const ax=(isPick?o.shop.ax:o.cust.ax)*T+T/2;
    const ay=(isPick?o.shop.ay:o.cust.ay)*T+T/2;
    ctx.strokeStyle=o.color;ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(ax,ay,13+Math.sin(now*6)*3,0,Math.PI*2);ctx.stroke();

    // Pin badge over building
    ctx.save();ctx.translate(px,py-4+bob);
    // Countdown/Quality ring
    ctx.fillStyle='#0f172a';ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,16,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle=o.color;ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(0,0,16,-Math.PI/2,-Math.PI/2+Math.PI*2*frac);ctx.stroke();
    // Center badge
    ctx.fillStyle=o.color;ctx.beginPath();ctx.arc(0,0,12,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#0b1118';ctx.font='800 13px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText((isPick?'L':'G')+o.slotNum,0,1);
    ctx.restore();
  }

  // 10. Player Motorbike & Rider (styled by Bike Tier + Helmet Color + Cargo Rack!)
  drawPlayerBike(ctx,S,now,isNight);

  // 11. Particles & On-Map Floating Popups
  for(const p of S.particles){
    ctx.globalAlpha=Math.max(0,1-p.life/p.max);
    ctx.fillStyle=p.color;
    ctx.fillRect((p.x+.5)*T-p.sz/2,(p.y+.5)*T-p.sz/2,p.sz,p.sz);
  }
  ctx.globalAlpha=1;

  for(const pop of S.popups){
    const k=pop.life/pop.max;
    const fx=(pop.x+.5)*T,fy=(pop.y+.5)*T-18-k*34;
    ctx.globalAlpha=Math.max(0,1-Math.pow(k,2));
    ctx.font='800 14px Nunito,sans-serif';ctx.textAlign='center';
    const w=ctx.measureText(pop.text).width+14;
    ctx.fillStyle='rgba(11,17,24,.9)';ctx.fillRect(fx-w/2,fy-11,w,20);
    ctx.strokeStyle=pop.color;ctx.lineWidth=1.8;ctx.strokeRect(fx-w/2,fy-11,w,20);
    ctx.fillStyle=pop.color;ctx.fillText(pop.text,fx,fy+4);
  }
  ctx.globalAlpha=1;

  // 12. Atmospheric Day/Dusk/Night Tint
  if(hr>=17){
    const t=Math.min(1,(hr-17)/2.6);
    const col=hr<18.6?`rgba(217,119,6,${(t*.16).toFixed(3)})`:`rgba(10,18,36,${(.14+t*.22).toFixed(3)})`;
    ctx.fillStyle=col;ctx.fillRect(0,0,map.w*T,map.h*T);
  }

  // 13. Rain Streaks
  if(S.rain){
    ctx.fillStyle='rgba(14,32,56,.18)';ctx.fillRect(0,0,map.w*T,map.h*T);
    ctx.strokeStyle='rgba(186,230,253,.52)';ctx.lineWidth=1.6;
    ctx.beginPath();
    const nDrops=Math.floor(map.w*map.h*.55);
    for(let i=0;i<nDrops;i++){
      const rx=((i*97+now*260)%(map.w*T));
      const ry=((i*53+now*480)%(map.h*T));
      ctx.moveTo(rx,ry);ctx.lineTo(rx-7,ry+16);
    }
    ctx.stroke();
  }

  ctx.restore();

  // 14. Off-Screen Objective Edge Arrows (crucial when zoomed in on Mobile!)
  drawEdgeIndicators(ctx,S,vw,vh);

  ctx.restore();
}

function drawPlayerBike(ctx,S,now,isNight){
  const rd=S.rider,bike=curBike(),T=TILE_PX;
  const px=(rd.x+.5)*T,py=(rd.y+.5)*T;
  ctx.save();
  ctx.translate(px,py);

  // Boost aura
  if(rd.boostLeft>0){
    ctx.strokeStyle='rgba(245,158,11,.85)';ctx.lineWidth=3.5;
    ctx.beginPath();ctx.arc(0,0,22+Math.sin(now*20)*3,0,Math.PI*2);ctx.stroke();
  }
  ctx.rotate(rd.ang);

  // Headlight cone (brighter at evening/night or rain)
  const beamAlpha=isNight?.42:S.rain?.25:.12;
  const grad=ctx.createLinearGradient(12,0,82,0);
  grad.addColorStop(0,`rgba(254,243,199,${beamAlpha})`);
  grad.addColorStop(1,'rgba(254,243,199,0)');
  ctx.fillStyle=grad;
  ctx.beginPath();ctx.moveTo(12,-4);ctx.lineTo(82,-24);ctx.lineTo(82,24);ctx.lineTo(12,4);ctx.closePath();ctx.fill();

  // Boost exhaust trail
  if(rd.boostLeft>0){
    ctx.fillStyle=bike.electric?'rgba(16,185,129,.75)':'rgba(245,158,11,.8)';
    ctx.beginPath();ctx.moveTo(-16,-4);ctx.lineTo(-32-Math.sin(now*30)*6,0);ctx.lineTo(-16,4);ctx.closePath();ctx.fill();
  }

  // Drop shadow
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(2,3,17,10,0,0,Math.PI*2);ctx.fill();

  // Wheels
  ctx.fillStyle='#0f172a';ctx.fillRect(8,-3.5,8,7);ctx.fillRect(-16,-3.5,8,7);

  // Bike Chassis (distinct per Bike Tier)
  ctx.fillStyle=bike.color;
  if(bike.id===1){
    // Sleek wider Scooter body
    ctx.beginPath();ctx.roundRect(-13,-7.5,25,15,6);ctx.fill();
    ctx.fillStyle=bike.trim;ctx.fillRect(-4,-5,10,10);
  }else if(bike.id===2){
    // Futuristic E-Scooter with glowing strip
    ctx.beginPath();ctx.roundRect(-14,-7,27,14,5);ctx.fill();
    ctx.fillStyle='#ecfdf5';ctx.fillRect(-8,-2,18,4);
  }else{
    // Classic Underbone narrow chassis
    ctx.beginPath();ctx.roundRect(-13,-6,25,12,4);ctx.fill();
    ctx.fillStyle=bike.trim;ctx.fillRect(2,-4.5,6,9);
  }

  // Handlebars + mirrors
  ctx.strokeStyle='#cbd5e1';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(9,-11);ctx.lineTo(9,11);ctx.stroke();

  // Rear Cargo Box (expands with bag upgrade + shows carried order color!)
  const bw=10+CAR.upg.bag*1.8,bh=11+CAR.upg.bag*1.5;
  const carried=S.bag.find(o=>o.status==='deliver');
  ctx.fillStyle='#1e293b';ctx.fillRect(-16-bw/2,-bh/2,bw,bh);
  ctx.fillStyle=carried?carried.color:'#64748b';ctx.fillRect(-15-bw/2,-bh/2+1.5,bw-2,bh-3);

  // Rider jacket shoulders
  ctx.fillStyle='#0f766e';ctx.beginPath();ctx.ellipse(0,0,6.5,9.5,0,0,Math.PI*2);ctx.fill();
  // Rider Helmet (synced with profile.helmet!)
  ctx.fillStyle=CAR.profile.helmet||HELMETS[0];
  ctx.beginPath();ctx.arc(2,0,7,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#0f172a';ctx.fillRect(6,-4,3.5,8); // visor
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(0,-2,2.4,0,Math.PI*2);ctx.fill();

  ctx.restore();

  // Red light stop indicator above rider
  if(rd.waitingLight){
    ctx.save();
    ctx.fillStyle='rgba(15,23,42,.95)';ctx.fillRect(px-32,py-38,64,18);
    ctx.strokeStyle='#ef4444';ctx.lineWidth=2;ctx.strokeRect(px-32,py-38,64,18);
    ctx.fillStyle='#ffffff';ctx.font='800 11px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(T('ĐÈN ĐỎ','RED LIGHT'),px,py-29);
    ctx.restore();
  }
}

function drawEdgeIndicators(ctx,S,vw,vh){
  const T=TILE_PX;
  for(const o of S.bag){
    const isPick=o.status==='pickup';
    const sx=CAM.offX+((isPick?o.shop.x:o.cust.x)+.5)*T*CAM.scale;
    const sy=CAM.offY+((isPick?o.shop.y:o.cust.y)+.5)*T*CAM.scale;
    if(sx>=18&&sx<=vw-18&&sy>=18&&sy<=vh-18)continue;
    const cx=vw/2,cy=vh/2,ang=Math.atan2(sy-cy,sx-cx);
    const ex=Math.max(20,Math.min(vw-20,sx));
    const ey=Math.max(20,Math.min(vh-20,sy));
    ctx.save();ctx.translate(ex,ey);
    ctx.fillStyle='#0f172a';ctx.beginPath();ctx.arc(0,0,13,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=o.color;ctx.lineWidth=2.5;ctx.stroke();
    ctx.rotate(ang);
    ctx.fillStyle=o.color;ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(10,-5);ctx.lineTo(10,5);ctx.closePath();ctx.fill();
    ctx.rotate(-ang);
    ctx.fillStyle=o.color;ctx.font='800 11px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(String(o.slotNum),0,1);
    ctx.restore();
  }
}

// Bind mouse click + touch tap & swipe steering directly on the 2D city canvas
function bindCanvasEvents(cv){
  if(!cv||cv._bound)return;
  cv._bound=true;
  let sx=0,sy=0,down=false;
  function toTile(clientX,clientY){
    const r=cv.getBoundingClientRect();
    const wx=(clientX-r.left-CAM.offX)/(TILE_PX*CAM.scale);
    const wy=(clientY-r.top-CAM.offY)/(TILE_PX*CAM.scale);
    return{tx:Math.floor(wx),ty:Math.floor(wy)};
  }
  cv.addEventListener('pointerdown',e=>{
    if(APP.screen!=='play'||APP.modal||GT.paused)return;
    down=true;sx=e.clientX;sy=e.clientY;
  });
  cv.addEventListener('pointerup',e=>{
    if(!down||APP.screen!=='play'||APP.modal||GT.paused){down=false;return}
    down=false;
    const dx=e.clientX-sx,dy=e.clientY-sy,dist=Math.hypot(dx,dy);
    if(dist>=26){
      // Swipe steering!
      if(Math.abs(dx)>Math.abs(dy))setManualDir(dx>0?1:-1,0);
      else setManualDir(0,dy>0?1:-1);
      return;
    }
    const S=APP.shift;if(!S)return;
    const{tx,ty}=toTile(e.clientX,e.clientY);
    if(tx<0||ty<0||tx>=S.map.w||ty>=S.map.h)return;
    // Check if tapping a shop that has an incoming offer -> accept & route!
    const offerAtShop=S.offers.find(o=>o.shop.x===tx&&o.shop.y===ty);
    if(offerAtShop&&S.bag.length<maxBagSlots()){
      acceptOrder(offerAtShop.id);
      focusOrder(offerAtShop.id);
      CAM.tapFx={x:offerAtShop.shop.ax,y:offerAtShop.shop.ay,t:0};
      return;
    }
    const tgt=resolveTarget(S.map,tx,ty);
    if(tgt){
      setRouteTo(tgt.x,tgt.y);
      CAM.tapFx={x:tgt.x,y:tgt.y,t:0};
      sfx('tick');
    }
  });
}

// Live serene city preview for the Title Screen
function getBgDemo(){
  if(_bgDemo)return _bgDemo;
  const map=buildMap(0);
  _bgDemo={
    map,elapsed:0,timeLeft:110,duration:180,rain:false,shake:0,
    rider:{x:2,y:4,ang:0,route:[],boostLeft:0,waitingLight:false},
    cars:spawnCars(map),offers:[],bag:[],popups:[],particles:[],
  };
  return _bgDemo;
}

function startCanvasLoop(){
  if(_rafId)cancelAnimationFrame(_rafId);
  _lastFrame=performance.now();
  CAM.init=false;
  (function frame(now){
    const dt=Math.max(0,Math.min(.05,(now-_lastFrame)/1000));
    _lastFrame=now;
    if(APP.screen==='play'&&APP.shift){
      updateShift(dt);
      const cv=document.getElementById('city-cv');
      if(cv){bindCanvasEvents(cv);renderCityCanvas(cv,APP.shift,GT.paused?0:dt)}
    }else if(APP.screen==='start'){
      const cv=document.getElementById('title-cv');
      if(cv){
        const d=getBgDemo();
        d.elapsed+=dt;
        updateLights(d,dt);updateCars(d,dt);
        // Gentle scenic rider loop on title preview
        if(!d.rider.route.length){
          const pts=[[2,4],[9,4],[9,1],[1,1],[1,7],[9,7]];
          const nxt=pts[Math.floor(d.elapsed/5)%pts.length];
          d.rider.route=findPath(d.map,Math.round(d.rider.x),Math.round(d.rider.y),nxt[0],nxt[1],{});
        }
        if(d.rider.route.length){
          const g=d.rider.route[0],dx=g.x-d.rider.x,dy=g.y-d.rider.y,dist=Math.hypot(dx,dy);
          const step=2.1*dt;
          if(dist<=step){d.rider.x=g.x;d.rider.y=g.y;d.rider.route.shift()}
          else{d.rider.x+=(dx/dist)*step;d.rider.y+=(dy/dist)*step;d.rider.ang=Math.atan2(dy,dx)}
        }
        renderCityCanvas(cv,d,dt);
      }
    }
    _rafId=requestAnimationFrame(frame);
  })(_lastFrame);
}
