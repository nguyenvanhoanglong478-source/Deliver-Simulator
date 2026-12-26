// ===== 4 VIETNAMESE CITY DISTRICTS & TRAFFIC-AWARE A* PATHFINDING =====
// Tile types:
//   A = Avenue (fast 2-lane road, jams in rush hour, hosts traffic lights)
//   R = Street (standard neighborhood road)
//   H = Alley (shortcut hẻm, never jams, slight heavy-cargo penalty unless e-scooter)
//   B = Bridge (crosses canal, can bottleneck)
//   G = Gas / Charging station (walkable, auto-refuels)
//   T = Sidewalk Tea Stall (walkable, auto-restores stamina)
//   W = Canal / Water (blocked)
//   P = Park (blocked, trees & benches)
//   S = Pickup Shop (building, rider pulls up to adjacent road tile)
//   C = Customer Building (building, rider pulls up to adjacent road tile)
//   # = City Block (decorative Vietnamese roofs & houses)

const WALKABLE=new Set(['A','R','H','B','G','T']);
function isWalk(ch){return WALKABLE.has(ch)}

const SHOP_NAMES=[
  {n:T('Phở Thìn','Pho Thin'),kind:'food'},
  {n:T('Cơm Tấm Sườn','Broken Rice'),kind:'food'},
  {n:T('Trà Sữa Đêm','Night Boba'),kind:'boba'},
  {n:T('Bánh Mì Chảo','Sizzling Banh Mi'),kind:'food'},
  {n:T('Kho Hỏa Tốc','Express Hub'),kind:'express'},
  {n:T('Bún Bò Huế','Hue Beef Noodle'),kind:'food'},
  {n:T('Cà Phê Muối','Salt Coffee'),kind:'boba'},
  {n:T('Siêu Thị Mini','Mini Mart'),kind:'express'},
  {n:T('Ốc Đêm Sài Gòn','Night Snails'),kind:'food'},
  {n:T('Trà Chanh Phố','Lemon Tea'),kind:'boba'},
];
const CUST_NAMES=[
  T('Chung cư A1','Apt Block A1'),T('KTX Khu B','Dorm Block B'),T('Hẻm 42','Alley 42'),
  T('Văn phòng T8','Office Fl.8'),T('Nhà trọ Cô Ba','Co Ba Boarding'),T('Cao ốc Xanh','Green Tower'),
  T('Hẻm 118','Alley 118'),T('Sảnh Hòa Bình','Hoa Binh Hall'),T('Trường ĐH','University Gate'),
  T('Bến Kênh Tây','West Canal'),T('Khu Phố Mới','New Quarter'),T('Chợ Đêm','Night Market'),
  T('Ngõ 19','Lane 19'),T('Bến Cảng','Harbor Gate'),T('Tòa nhà Vàng','Gold Plaza'),
  T('Phòng khám','City Clinic'),T('Studio 9','Studio 9'),T('Khu Dân Cư 5','Block 5'),
];

const DISTRICTS=[
  {
    id:0,
    name:T('Quận 1 · Phố Xóm Trọ','District 1 · Old Quarter'),
    tag:T('Khởi đầu · Phố gọn','Starter · Compact'),
    desc:T('Phố nhỏ dễ thuộc, 1 đại lộ chính và các hẻm tắt. Nơi luyện gom 2 đơn cùng tuyến.','Compact streets with one main avenue and side alleys. Great for learning 2-order batching.'),
    unlockCost:0,reqDist:-1,reqStars:0,
    targets:[42e4,68e4,96e4],
    basePay:78e3,rainProb:.28,cars:7,
    spawn:[2,4],
    grid:[
      '#S#C##C#S##',
      'RRRRARRRRRR',
      'CHP#A#HC##C',
      '#HS#A#H#S##',
      'AAAAAAAAAAA',
      '#R#CATR##R#',
      'CRHHA#RP#RC',
      'RRRRARRRGRR',
      '##C#S##C###',
    ],
  },
  {
    id:1,
    name:T('Quận 2 · Khu Đại Học & Ẩm Thực','District 2 · Campus Food Row'),
    tag:T('Nhiều hẻm · Cao điểm trưa','Alley Maze · Noon Rush'),
    desc:T('Dày đặc quán ăn và trà sữa. Trưa kẹt cứng 2 đại lộ, luồn hẻm tắt là chìa khóa ăn combo.',
           'Packed with food and boba stalls. Two avenues jam at noon—use shortcut alleys to chain combos.'),
    unlockCost:15e5,reqDist:0,reqStars:1,
    targets:[68e4,105e4,148e4],
    basePay:96e3,rainProb:.38,cars:11,
    spawn:[2,4],
    grid:[
      '#S#C#S##C#S##',
      'RRRRARRRARRGR',
      'CH#CAHP#A#H#C',
      '#HS#AHS#A#HS#',
      'AAAAAAAAAAAAA',
      '#H#CATH#ACH##',
      'CHP#A#HCA#HPC',
      'RRRRARRRARRRR',
      '#RC#AG##A#TC#',
      '#S#CRRRRRRR##',
    ],
  },
  {
    id:2,
    name:T('Quận 3 · Cao Ốc & Bờ Kênh','District 3 · Canal Towers'),
    tag:T('2 cây cầu · Đơn hỏa tốc','2 Bridges · Express Pay'),
    desc:T('Dòng kênh chia đôi thành phố với 2 cây cầu. Kẹt cầu Tây thì đổi sang cầu Đông ngay.',
           'A canal splits the city with 2 bridges. When the West Bridge jams, reroute via the East Bridge.'),
    unlockCost:5e6,reqDist:1,reqStars:2,
    targets:[98e4,152e4,215e4],
    basePay:122e3,rainProb:.48,cars:15,
    spawn:[2,4],
    grid:[
      '#S#C##C#S##C#S#',
      'RRRRARRRRRARRRR',
      'CH##A#HC##A#H#C',
      '#HS#ATH#S#AGH##',
      'AAAAAAAAAAAAAAA',
      'WWWWBWWWWWBWWWW',
      'AAAAAAAAAAAAAAA',
      '#R#CA#R##CA#RS#',
      'CRH#A#RP##AHR#C',
      'RRRRARRRGRARRTR',
      '##C#S##C###C###',
    ],
  },
  {
    id:3,
    name:T('Quận 4 · Siêu Đô Thị & Chợ Đêm','District 4 · Metro Night Market'),
    tag:T('3 cầu · Mưa bão & VIP','3 Bridges · Storms & VIP'),
    desc:T('Đô thị lớn nhất với 3 cây cầu, đường vành đai và mưa rào bất chợt. Thử thách tay lái bậc thầy.',
           'Largest metro grid with 3 bridges, ring avenue, and sudden rainstorms. Built for master batchers.'),
    unlockCost:12e6,reqDist:2,reqStars:2,
    targets:[135e4,210e4,295e4],
    basePay:148e3,rainProb:.62,cars:20,
    spawn:[2,4],
    grid:[
      '#S#C##C#S##C##S#C',
      'AAAAAAAAAAAAAAAAA',
      'CH#SA#HC##H#A#SH#',
      '#HP#ATH#S#HPAG#HC',
      'AAAAAAAAAAAAAAAAA',
      'WWWBWWWWBWWWWBWWW',
      'AAAAAAAAAAAAAAAAA',
      '#R#A#CR#A#RC#A#R#',
      'CRSA##RSA#R#SA#RC',
      '#R#AHHR#A#RHHATR#',
      'RRRARRRGARRRRARRR',
      '#C###C##S##C###C#',
    ],
  },
];

// Build runtime map metadata (shops, customers, lights, gas, tea, building variants)
function buildMap(distId){
  const def=DISTRICTS[distId]||DISTRICTS[0];
  const rows=def.grid.map(r=>r.split(''));
  const h=rows.length,w=rows[0].length;
  const shops=[],custs=[],gas=[],tea=[],lights=[],avenues=[],bridges=[],walkList=[];
  const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
  function findAccess(x,y){
    // Prefer A or R over H when adjacent
    let best=null,bestPri=-1;
    for(const[dx,dy]of dirs){
      const nx=x+dx,ny=y+dy;
      if(nx<0||ny<0||nx>=w||ny>=h)continue;
      const ch=rows[ny][nx];
      if(!isWalk(ch))continue;
      const pri=ch==='A'?3:ch==='R'?2:1;
      if(pri>bestPri){bestPri=pri;best={x:nx,y:ny}}
    }
    return best;
  }
  let si=0,ci=0;
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      const ch=rows[y][x];
      if(isWalk(ch))walkList.push({x,y,ch});
      if(ch==='A')avenues.push({x,y});
      if(ch==='B')bridges.push({x,y});
      if(ch==='G')gas.push({x,y});
      if(ch==='T')tea.push({x,y});
      if(ch==='S'){
        const acc=findAccess(x,y);
        const meta=SHOP_NAMES[(distId*3+si)%SHOP_NAMES.length];
        shops.push({id:'s'+si,x,y,ax:acc?acc.x:x,ay:acc?acc.y:y,name:meta.n,kind:meta.kind});
        si++;
      }else if(ch==='C'){
        const acc=findAccess(x,y);
        custs.push({id:'c'+ci,x,y,ax:acc?acc.x:x,ay:acc?acc.y:y,name:CUST_NAMES[(distId*4+ci)%CUST_NAMES.length]});
        ci++;
      }
      // Traffic light where Avenue crosses another Avenue/Bridge orthogonally (at least 3 A/B neighbors)
      if(ch==='A'){
        let hA=0,vA=0;
        if(x>0&&(rows[y][x-1]==='A'||rows[y][x-1]==='B'))hA++;
        if(x<w-1&&(rows[y][x+1]==='A'||rows[y][x+1]==='B'))hA++;
        if(y>0&&(rows[y-1][x]==='A'||rows[y-1][x]==='B'))vA++;
        if(y<h-1&&(rows[y+1][x]==='A'||rows[y+1][x]==='B'))vA++;
        if(hA>=1&&vA>=1){
          lights.push({x,y,phase:(lights.length*4.3)%16,cycle:16,nsGreen:true,yellow:false,patrol:false});
        }
      }
    }
  }
  const traffic=Array.from({length:h},()=>new Uint8Array(w));
  return{def,w,h,rows,shops,custs,gas,tea,lights,avenues,bridges,walkList,traffic};
}

// Resolve a clicked/tapped tile to a walkable road coordinate
function resolveTarget(map,tx,ty){
  tx=Math.max(0,Math.min(map.w-1,Math.floor(tx)));
  ty=Math.max(0,Math.min(map.h-1,Math.floor(ty)));
  if(isWalk(map.rows[ty][tx]))return{x:tx,y:ty};
  // Check if shop or customer
  const sh=map.shops.find(s=>s.x===tx&&s.y===ty);if(sh)return{x:sh.ax,y:sh.ay};
  const cu=map.custs.find(c=>c.x===tx&&c.y===ty);if(cu)return{x:cu.ax,y:cu.ay};
  // Nearest walkable neighbor
  let best=null,bd=99;
  for(const p of map.walkList){
    const d=Math.abs(p.x-tx)+Math.abs(p.y-ty);
    if(d<bd){bd=d;best={x:p.x,y:p.y}}
  }
  return best;
}

// Fast A* pathfinder (returns array of {x,y} excluding start, including goal)
function findPath(map,sx,sy,gx,gy,opts){
  opts=opts||{};
  sx=Math.round(sx);sy=Math.round(sy);gx=Math.round(gx);gy=Math.round(gy);
  if(sx===gx&&sy===gy)return[];
  if(!isWalk(map.rows[sy]&&map.rows[sy][sx])||!isWalk(map.rows[gy]&&map.rows[gy][gx]))return[];
  const W=map.w,H=map.h,N=W*H;
  const gScore=new Float32Array(N).fill(1e9);
  const fScore=new Float32Array(N).fill(1e9);
  const came=new Int32Array(N).fill(-1);
  const closed=new Uint8Array(N);
  const start=sy*W+sx,goal=gy*W+gx;
  gScore[start]=0;
  fScore[start]=Math.abs(gx-sx)+Math.abs(gy-sy);
  const open=[start];
  const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
  while(open.length){
    let bi=0;
    for(let i=1;i<open.length;i++)if(fScore[open[i]]<fScore[open[bi]])bi=i;
    const cur=open[bi];open.splice(bi,1);
    if(cur===goal){
      const path=[];let u=cur;
      while(u!==start&&u!==-1){path.push({x:u%W,y:(u/W)|0});u=came[u]}
      path.reverse();return path;
    }
    if(closed[cur])continue;closed[cur]=1;
    const cx=cur%W,cy=(cur/W)|0;
    for(const[dx,dy]of dirs){
      const nx=cx+dx,ny=cy+dy;
      if(nx<0||ny<0||nx>=W||ny>=H)continue;
      const ch=map.rows[ny][nx];if(!isWalk(ch))continue;
      const ni=ny*W+nx;if(closed[ni])continue;
      let step=ch==='A'?1.0:ch==='B'?1.05:ch==='R'?1.08:ch==='H'?(opts.heavyAlley?1.35:1.15):1.1;
      if(opts.avoidTraffic){
        const tf=map.traffic[ny][nx];
        if(tf===1)step*=2.4;
        else if(tf>=2)step*=4.8;
      }
      const ng=gScore[cur]+step;
      if(ng<gScore[ni]){
        came[ni]=cur;gScore[ni]=ng;
        fScore[ni]=ng+Math.abs(gx-nx)+Math.abs(gy-ny);
        open.push(ni);
      }
    }
  }
  return[];
}
