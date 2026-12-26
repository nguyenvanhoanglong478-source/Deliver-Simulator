// ===== 16-BIT PIXEL ART 2D CITY RENDERER (CRISP NEAREST-NEIGHBOR 32x32 TILE ENGINE) =====
const TILE_PX=32; // True 16-bit SNES/GBA 32x32 pixel-art tile grid!
const _mapCache={};
const _sprCache={};
const CAM={x:0,y:0,scale:1,offX:0,offY:0,init:false,tapFx:null};
let _rafId=0,_lastFrame=0,_bgDemo=null;

function hash2(x,y){return((x*374761393+y*668265263)^((x+17)*1274126177))>>>0}

// Helper: compile a string pixel-art matrix + palette into a cached offscreen canvas
function makeSprite(key,rows,pal){
  if(_sprCache[key])return _sprCache[key];
  const h=rows.length,w=rows[0].length;
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const x=cv.getContext('2d');
  for(let r=0;r<h;r++){
    const row=rows[r];
    for(let c=0;c<w;c++){
      const col=pal[row[c]];
      if(col){x.fillStyle=col;x.fillRect(c,r,1,1)}
    }
  }
  _sprCache[key]=cv;
  return cv;
}

// Rotate a pixel sprite canvas cleanly in exact 90-degree increments (0=E, 1=S, 2=W, 3=N) — zero anti-alias blur!
function makeRotSprites(baseKey,rows,pal){
  if(_sprCache[baseKey+'_0'])return[_sprCache[baseKey+'_0'],_sprCache[baseKey+'_1'],_sprCache[baseKey+'_2'],_sprCache[baseKey+'_3']];
  const s0=makeSprite(baseKey+'_0',rows,pal);
  const res=[s0];
  for(let rot=1;rot<4;rot++){
    const k=baseKey+'_'+rot;
    const w=rot%2?s0.height:s0.width,h=rot%2?s0.width:s0.height;
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;
    const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
    ctx.translate(w/2,h/2);ctx.rotate(rot*Math.PI/2);
    ctx.drawImage(s0,-s0.width/2,-s0.height/2);
    _sprCache[k]=cv;res.push(cv);
  }
  return res;
}

// ===== HAND-CRAFTED 16-BIT PIXEL SPRITE MATRICES (facing East -> auto-rotated 4 ways) =====
const CAR_SEDAN=[
  '..kkkkkkkkkk..',
  '.kcccccccccck.',
  'kccbbbbggbbcck',
  'krcbllggggbcyk',
  'kccbbbbggbbcck',
  'krcbllggggbcyk',
  'kccbbbbggbbcck',
  '.kcccccccccck.',
  '..kkkkkkkkkk..',
];
const CAR_TAXI=[
  '..kkkkkkkkkk..',
  '.kyyyyyyyyyyk.',
  'kyybbbbggbbyyk',
  'krybwkggggbywk',
  'kyybkwggggbyyk',
  'krybwkggggbywk',
  'kyybbbbggbbyyk',
  '.kyyyyyyyyyyk.',
  '..kkkkkkkkkk..',
];
const CAR_VAN=[
  '.kkkkkkkkkkkk.',
  'kcccccccccccck',
  'kccddddccggcck',
  'krcddddccggcyk',
  'kccddddccggcck',
  'krcddddccggcyk',
  'kccddddccggcck',
  'kcccccccccccck',
  '.kkkkkkkkkkkk.',
];
const CAR_BUS=[
  '.kkkkkkkkkkkkkkkkkk.',
  'kcccccccccccccccccck',
  'kcggcggcggcggccggcck',
  'krccddddccddddcggcyk',
  'kcccddddccddddcggcck',
  'kcccddddccddddcggcck',
  'krccddddccddddcggcyk',
  'kcggcggcggcggccggcck',
  'kcccccccccccccccccck',
  '.kkkkkkkkkkkkkkkkkk.',
];

// 3 Distinct Top-Down Pixel Motorbike + Rider Sprites (facing East, 18x12 px)
// Legend: k=outline, w=tire, b=bike primary, t=bike trim, m=chrome handlebar,
//         x=cargo box, g=cargo accent, j=rider jacket, h=HELMET COLOR, s=helmet shine, v=visor, l=headlight
const BIKE_SPRITES=[
  // 0: Classic Underbone (narrow nimble pixel chassis)
  [
    '...........kk.....',
    '...kkkk....mk.....',
    '..kggggk..kmk.....',
    '.kxgbbgk.kjjkkwwk.',
    'kkxgbbgkkjjhhvbbkk',
    'kwxgbbgkjjhshvbbll',
    'kwxgbbgkjjhhhvbbl.',
    'kkxgbbgkkjjhhvbbkk',
    '.kxgbbgk.kjjkkwwk.',
    '..kggggk..kmk.....',
    '...kkkk....mk.....',
    '...........kk.....',
  ],
  // 1: Urban Scooter (sleek wide-body fairing + cream trim)
  [
    '..........kkk.....',
    '..kkkkk...kmk.....',
    '.kgggggk.kbbmk....',
    '.kxgbbgkkjjbtkwwk.',
    'kkxgbbgkjjhhvtbbkk',
    'kwxgbbgkjjhshvbbll',
    'kwxgbbgkjjhhhvbbll',
    'kkxgbbgkjjhhvtbbkk',
    '.kxgbbgkkjjbtkwwk.',
    '.kgggggk.kbbmk....',
    '..kkkkk...kmk.....',
    '..........kkk.....',
  ],
  // 2: Metro E-Scooter (sleek neon-striped electric chassis)
  [
    '..........kkk.....',
    '..kkkkk...kmk.....',
    '.kgggggk.kbtmk....',
    '.kxgttgkkjjbtkwwk.',
    'kkxgbbgkjjhhvtbbkk',
    'kwxgttgkjjhshvttll',
    'kwxgttgkjjhhhvttll',
    'kkxgbbgkjjhhvtbbkk',
    '.kxgttgkkjjbtkwwk.',
    '.kgggggk.kbtmk....',
    '..kkkkk...kmk.....',
    '..........kkk.....',
  ],
];

// Pixel-art tree (12x12) for parks & courtyards
const PIXEL_TREE=[
  '....kkkk....',
  '..kkllllkk..',
  '.klggllgglk.',
  '.klgggggggk.',
  'kggggggggddk',
  'klggggggdddk',
  'kggggggddddk',
  '.kggggddddk.',
  '.kdddttdddk.',
  '..kkttttkk..',
  '....kttk....',
  '....kkkk....',
];

function getVehicleSprites(c){
  const k='veh_'+c.type+'_'+c.color;
  const pal={k:'#090e14',c:c.color,y:'#facc15',w:'#f8fafc',b:'#1e293b',g:'#93c5fd',l:'#cbd5e1',d:'#334155',r:'#ef4444'};
  const mat=c.type==='bus'?CAR_BUS:c.type==='taxi'?CAR_TAXI:c.type==='van'?CAR_VAN:CAR_SEDAN;
  return makeRotSprites(k,mat,pal);
}

function getPlayerBikeSprites(bikeId,helmet,cargoColor){
  const k=`pb_${bikeId}_${helmet}_${cargoColor}`;
  const b=BIKES[bikeId]||BIKES[0];
  const pal={
    k:'#070b10',w:'#111827',b:b.color,t:b.trim,m:'#cbd5e1',
    x:'#1e293b',g:cargoColor||'#64748b',j:'#0f766e',
    h:helmet||HELMETS[0],s:'#ffffff',v:'#0f172a',l:'#fef08a',
  };
  return makeRotSprites(k,BIKE_SPRITES[bikeId]||BIKE_SPRITES[0],pal);
}

// ===== PRE-RENDER 16-BIT PIXEL ART STATIC CITY MAP (32x32 PIXEL TILES) =====
function getStaticCanvas(map){
  const key='px_'+map.def.id+'_'+TILE_PX;
  if(_mapCache[key])return _mapCache[key];
  const T=TILE_PX,W=map.w*T,H=map.h*T;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const x=cv.getContext('2d');
  x.imageSmoothingEnabled=false;

  const treeSpr=makeSprite('px_tree',PIXEL_TREE,{k:'#0a2216',l:'#4ade80',g:'#16a34a',d:'#15803d',t:'#78350f'});

  // Base deep pixel sidewalk concrete
  x.fillStyle='#242f3d';x.fillRect(0,0,W,H);

  // Pass 1: Terrain, Pixel Roads, Alleys, Bridges, Water, Parks, Gas & Tea Stalls
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      const ch=map.rows[r][c],px=c*T,py=r*T,h=hash2(c+map.def.id*13,r+5);
      if(ch==='W'){
        // Pixel canal water with subtle dither tiles & concrete embankments
        x.fillStyle='#0d4c6e';x.fillRect(px,py,T,T);
        x.fillStyle='#115c82';
        for(let wy=0;wy<T;wy+=4)for(let wx=((wy/4)%2)*4;wx<T;wx+=8)x.fillRect(px+wx,py+wy,4,2);
        // Stone embankment top/bottom edges
        if(r>0&&map.rows[r-1][c]!=='W'){
          x.fillStyle='#64748b';x.fillRect(px,py,T,3);
          x.fillStyle='#334155';x.fillRect(px,py+3,T,2);
          x.fillStyle='#072d42';x.fillRect(px,py+5,T,2);
        }
        if(r<map.h-1&&map.rows[r+1][c]!=='W'){
          x.fillStyle='#475569';x.fillRect(px,py+T-3,T,3);
          x.fillStyle='#94a3b8';x.fillRect(px,py+T-4,T,1);
        }
      }else if(ch==='P'){
        // Pixel park: dithered emerald turf, stone cross path, wooden bench & pixel trees
        x.fillStyle='#1b593c';x.fillRect(px,py,T,T);
        x.fillStyle='#226e4a';x.fillRect(px+1,py+1,T-2,T-2);
        x.fillStyle='#2a8258';
        for(let gy=3;gy<T-3;gy+=4)for(let gx=3+((gy/4)%2)*2;gx<T-3;gx+=6)x.fillRect(px+gx,py+gy,2,2);
        // Cobble cross footpath
        x.fillStyle='#526273';x.fillRect(px+14,py+2,4,T-4);x.fillRect(px+2,py+14,T-4,4);
        x.fillStyle='#708296';
        for(let k=4;k<T-4;k+=4){x.fillRect(px+15,py+k,2,2);x.fillRect(px+k,py+15,2,2)}
        // Pixel trees in 4 corners
        x.drawImage(treeSpr,px+1,py+1);
        x.drawImage(treeSpr,px+T-13,py+1);
        x.drawImage(treeSpr,px+1,py+T-13);
        x.drawImage(treeSpr,px+T-13,py+T-13);
      }else if(isWalk(ch)){
        // Pixel sidewalk frame & curb border
        x.fillStyle='#4b5c6e';x.fillRect(px,py,T,T);
        x.fillStyle='#3b4a59';
        for(let sx=0;sx<T;sx+=8){x.fillRect(px+sx,py,1,T);x.fillRect(px,py+sx,T,1)}

        const pad=ch==='A'?2:ch==='H'?6:3;
        const nU=r>0&&isWalk(map.rows[r-1][c]),nD=r<map.h-1&&isWalk(map.rows[r+1][c]);
        const nL=c>0&&isWalk(map.rows[r][c-1]),nR=c<map.w-1&&isWalk(map.rows[r][c+1]);
        const rx=px+(nL?0:pad),ry=py+(nU?0:pad),rw=T-(nL?0:pad)-(nR?0:pad),rh=T-(nU?0:pad)-(nD?0:pad);

        // Dark curb outline + asphalt base
        x.fillStyle='#18202a';x.fillRect(rx-1,ry-1,rw+2,rh+2);
        const baseCol=ch==='A'?'#27313d':ch==='B'?'#3b4756':ch==='H'?'#4a5966':ch==='G'?'#2d3b4b':ch==='T'?'#384654':'#303c4a';
        x.fillStyle=baseCol;x.fillRect(rx,ry,rw,rh);

        // Subtle pixel asphalt speckle grain (authentic 16-bit texture!)
        x.fillStyle='rgba(255,255,255,.05)';
        for(let g=0;g<7;g++){
          const gx=((h+g*37)%Math.max(1,rw-2))+rx+1;
          const gy=((h+g*53)%Math.max(1,rh-2))+ry+1;
          x.fillRect(gx,gy,1,1);
        }

        if(ch==='A'){
          // Crisp yellow pixel dashes along avenue center
          x.fillStyle='#eab308';
          if(nL||nR)for(let dx=rx+2;dx<rx+rw-3;dx+=7)x.fillRect(dx,py+15,4,2);
          if(nU||nD)for(let dy=ry+2;dy<ry+rh-3;dy+=7)x.fillRect(px+15,dy,2,4);
        }else if(ch==='R'){
          x.fillStyle='#94a3b8';
          if(nL||nR)for(let dx=rx+3;dx<rx+rw-3;dx+=8)x.fillRect(dx,py+15,3,1);
          if(nU||nD)for(let dy=ry+3;dy<ry+rh-3;dy+=8)x.fillRect(px+15,dy,1,3);
        }else if(ch==='H'){
          // Interlocking Vietnamese alley bricks + mint shortcut curb line
          x.fillStyle='#5c6e7d';
          for(let by=ry+2;by<ry+rh-2;by+=4)for(let bx=rx+((by%8)?2:4);bx<rx+rw-2;bx+=6)x.fillRect(bx,by,3,2);
          x.fillStyle='#10b981';
          if(!nL)x.fillRect(rx,ry,1,rh);
          if(!nR)x.fillRect(rx+rw-1,ry,1,rh);
          if(!nU)x.fillRect(rx,ry,rw,1);
          if(!nD)x.fillRect(rx,ry+rh-1,rw,1);
        }else if(ch==='B'){
          // Canal Bridge: water strips + pixel steel trusses + yellow-black hazard posts
          x.fillStyle='#0d4c6e';x.fillRect(px,py,4,T);x.fillRect(px+T-4,py,4,T);
          x.fillStyle='#94a3b8';x.fillRect(px+4,py,2,T);x.fillRect(px+T-6,py,2,T);
          x.fillStyle='#090e14';x.fillRect(px+6,py,1,T);x.fillRect(px+T-7,py,1,T);
          for(let by=py+2;by<py+T;by+=6){
            x.fillStyle='#f59e0b';x.fillRect(px+4,by,2,3);x.fillRect(px+T-6,by,2,3);
          }
          x.fillStyle='#eab308';
          for(let dy=py+2;dy<py+T-2;dy+=7)x.fillRect(px+15,dy,2,4);
        }else if(ch==='G'){
          // Pixel Gas / Charge Station pad + red-amber canopy + tiny pixel pump
          x.fillStyle='#090e14';x.fillRect(px+2,py+2,T-4,T-4);
          x.fillStyle='#1e293b';x.fillRect(px+3,py+3,T-6,T-6);
          x.fillStyle='#f59e0b';x.fillRect(px+3,py+3,T-6,1);x.fillRect(px+3,py+T-4,T-6,1);
          x.fillRect(px+3,py+3,1,T-6);x.fillRect(px+T-4,py+3,1,T-6);
          // Canopy roof bar
          x.fillStyle='#dc2626';x.fillRect(px+5,py+5,T-10,6);
          x.fillStyle='#f59e0b';x.fillRect(px+5,py+10,T-10,2);
          // Pixel fuel pump
          x.fillStyle='#f8fafc';x.fillRect(px+12,py+15,8,10);
          x.fillStyle='#ef4444';x.fillRect(px+13,py+16,6,4);
          x.fillStyle='#090e14';x.fillRect(px+20,py+17,2,6);
        }else if(ch==='T'){
          // Pixel Vietnamese Sidewalk Iced Tea Stall (umbrella + red/blue plastic stools)
          x.fillStyle='#090e14';x.fillRect(px+2,py+2,T-4,T-4);
          x.fillStyle='#1b3648';x.fillRect(px+3,py+3,T-6,T-6);
          x.fillStyle='#38bdf8';x.fillRect(px+3,py+3,T-6,1);x.fillRect(px+3,py+T-4,T-6,1);
          x.fillRect(px+3,py+3,1,T-6);x.fillRect(px+T-4,py+3,1,T-6);
          // Pixel beach umbrella (12x12 octagonal pixel art)
          x.fillStyle='#0284c7';x.fillRect(px+10,py+6,12,12);
          x.fillStyle='#e0f2fe';x.fillRect(px+16,py+6,6,6);x.fillRect(px+10,py+12,6,6);
          x.fillStyle='#090e14';x.fillRect(px+15,py+11,2,2);
          // Tiny red & blue sidewalk plastic stools!
          x.fillStyle='#ef4444';x.fillRect(px+7,py+21,4,4);
          x.fillStyle='#38bdf8';x.fillRect(px+21,py+21,4,4);
          x.fillStyle='#fbbf24';x.fillRect(px+14,py+22,4,3); // iced tea tray
        }
      }
    }
  }

  // Pixel zebra crosswalks at traffic light junctions
  for(const l of map.lights){
    const px=l.x*T,py=l.y*T;
    x.fillStyle='#cbd5e1';
    for(let k=6;k<T-6;k+=4){
      if(l.y>0&&isWalk(map.rows[l.y-1][l.x]))x.fillRect(px+k,py+1,2,3);
      if(l.y<map.h-1&&isWalk(map.rows[l.y+1][l.x]))x.fillRect(px+k,py+T-4,2,3);
      if(l.x>0&&isWalk(map.rows[l.y][l.x-1]))x.fillRect(px+1,py+k,3,2);
      if(l.x<map.w-1&&isWalk(map.rows[l.y][l.x+1]))x.fillRect(px+T-4,py+k,3,2);
    }
  }

  // Pass 2: Hand-detailed 16-bit Pixel Vietnamese Buildings (#, S, C)
  const roofs=[
    ['#c2593f','#9c402c','#df7457'], // terracotta clay tile
    ['#48657e','#354d61','#60819e'], // blue corrugated tin
    ['#94613f','#73492d','#b37c56'], // warm ochre tile
    ['#3d6b68','#2b4f4d','#528a86'], // retro green tin
    ['#68737d','#4d5761','#818d99'], // flat concrete terrace
  ];
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      const ch=map.rows[r][c];
      if(ch!=='#'&&ch!=='S'&&ch!=='C')continue;
      const px=c*T,py=r*T,h=hash2(c+map.def.id*19,r+7);
      // Pixel sidewalk base + curb shadow
      x.fillStyle='#3c4b5c';x.fillRect(px,py,T,T);
      x.fillStyle='#090e14';x.fillRect(px+4,py+4,T-6,T-6); // crisp drop shadow

      if(ch==='#'){
        const[rm,rd,rh]=roofs[h%roofs.length];
        x.fillStyle='#0a0f16';x.fillRect(px+2,py+2,T-5,T-5); // dark pixel outline
        x.fillStyle=rm;x.fillRect(px+3,py+3,T-7,T-7);
        // Pixel tile ridges or corrugated ribs
        if(h%2===0){
          x.fillStyle=rh;x.fillRect(px+3,py+3,T-7,2);
          x.fillStyle=rd;
          for(let ty=7;ty<T-5;ty+=4)x.fillRect(px+3,py+ty,T-7,1);
        }else{
          x.fillStyle=rd;
          for(let tx=5;tx<T-5;tx+=3)x.fillRect(px+tx,py+3,1,T-7);
          x.fillStyle=rh;x.fillRect(px+3,py+3,T-7,2);
        }
        // Vietnamese rooftop details: stainless water tank, AC box, or potted courtyard tree
        if(h%3===0){
          x.fillStyle='#475569';x.fillRect(px+6,py+8,10,5);
          x.fillStyle='#cbd5e1';x.fillRect(px+7,py+9,8,2);
          x.fillStyle='#f8fafc';x.fillRect(px+7,py+9,6,1);
        }else if(h%3===1){
          x.fillStyle='#94a3b8';x.fillRect(px+T-12,py+7,5,5);
          x.fillStyle='#1e293b';x.fillRect(px+T-11,py+8,3,3);
        }else{
          x.fillStyle='#15803d';x.fillRect(px+T-10,py+T-10,5,5);
          x.fillStyle='#4ade80';x.fillRect(px+T-9,py+T-9,2,2);
        }
      }else if(ch==='S'){
        // Vietnamese Street Shop: dark outline + amber roof + red/cream pixel striped awning
        x.fillStyle='#0a0f16';x.fillRect(px+2,py+2,T-4,T-4);
        x.fillStyle='#b45309';x.fillRect(px+3,py+3,T-6,T-6);
        x.fillStyle='#f59e0b';x.fillRect(px+4,py+4,T-8,13);
        x.fillStyle='#fde68a';x.fillRect(px+5,py+5,T-10,2);
        // Pixel striped awning along south edge
        for(let ax=3;ax<T-3;ax+=4){
          x.fillStyle=(ax%8===3)?'#dc2626':'#fef3c7';
          x.fillRect(px+ax,py+T-11,4,6);
          x.fillStyle=(ax%8===3)?'#991b1b':'#fde68a';
          x.fillRect(px+ax,py+T-5,4,2);
        }
        // Tiny pixel noodle/shop sign bar
        x.fillStyle='#451a03';x.fillRect(px+8,py+9,16,5);
        x.fillStyle='#fef3c7';x.fillRect(px+10,py+11,3,1);x.fillRect(px+15,py+11,3,1);x.fillRect(px+20,py+11,2,1);
      }else if(ch==='C'){
        // Customer Apartment / Office Block: slate pixel facade + glowing warm pixel windows
        x.fillStyle='#0a0f16';x.fillRect(px+2,py+2,T-4,T-4);
        x.fillStyle='#334155';x.fillRect(px+3,py+3,T-6,T-6);
        x.fillStyle='#475569';x.fillRect(px+5,py+5,T-10,T-12);
        x.fillStyle='#64748b';x.fillRect(px+5,py+5,T-10,2);
        // 2x2 warm pixel windows
        const win=[[7,9],[19,9],[7,16],[19,16]];
        win.forEach(([wx,wy])=>{
          x.fillStyle='#0f172a';x.fillRect(px+wx-1,py+wy-1,7,6);
          x.fillStyle='#fde047';x.fillRect(px+wx,py+wy,5,4);
          x.fillStyle='#fef9c3';x.fillRect(px+wx,py+wy,2,2);
        });
        // Sky blue entrance balcony bar
        x.fillStyle='#0ea5e9';x.fillRect(px+5,py+T-6,T-10,2);
      }
    }
  }
  _mapCache[key]=cv;
  return cv;
}

// Compute camera transform keeping crisp pixel scaling
function syncCamera(cv,map,rider,dt){
  const rect=cv.getBoundingClientRect();
  if(rect.width<10||rect.height<10)return false;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const bw=Math.round(rect.width*dpr),bh=Math.round(rect.height*dpr);
  if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh}

  const vw=rect.width,vh=rect.height;
  const worldW=map.w*TILE_PX,worldH=map.h*TILE_PX;
  const fitScale=Math.min((vw-8)/worldW,(vh-8)/worldH);
  const minTileCss=vw<680?44:36;
  const rawScale=Math.max(fitScale,minTileCss/TILE_PX);
  // Snap scale to clean 0.25 increments for razor-sharp pixel art edges
  const scale=Math.max(1,Math.floor(rawScale*4)/4);
  CAM.scale=scale;

  const drawW=worldW*scale,drawH=worldH*scale;
  let tx,ty;
  if(drawW<=vw)tx=Math.round((vw-drawW)/2);
  else{
    const rx=(rider.x+.5)*TILE_PX*scale;
    tx=Math.max(vw-drawW-6,Math.min(6,vw/2-rx));
  }
  if(drawH<=vh)ty=Math.round((vh-drawH)/2);
  else{
    const ry=(rider.y+.5)*TILE_PX*scale;
    ty=Math.max(vh-drawH-6,Math.min(6,vh/2-ry));
  }
  if(!CAM.init){CAM.offX=tx;CAM.offY=ty;CAM.init=true}
  else{
    const k=Math.min(1,(dt||.016)*10);
    CAM.offX+=(tx-CAM.offX)*k;
    CAM.offY+=(ty-CAM.offY)*k;
  }
  return{dpr,vw,vh};
}

function angToDirIdx(ang){
  // Quantize travel angle to 0=East, 1=South, 2=West, 3=North for razor-sharp unrotated pixel sprites
  let a=ang%(Math.PI*2);if(a<0)a+=Math.PI*2;
  return Math.round(a/(Math.PI/2))%4;
}

function renderCityCanvas(cv,S,dt){
  if(!cv||!S)return;
  const dim=syncCamera(cv,S.map,S.rider,dt);if(!dim)return;
  const{dpr,vw,vh}=dim;
  const ctx=cv.getContext('2d');
  const map=S.map,T=TILE_PX;

  ctx.save();
  ctx.scale(dpr,dpr);
  ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#0c1219';ctx.fillRect(0,0,vw,vh);

  const shX=S.shake>0?Math.round((Math.random()-.5)*8*(S.shake/.32)):0;
  const shY=S.shake>0?Math.round((Math.random()-.5)*8*(S.shake/.32)):0;

  ctx.save();
  ctx.translate(Math.round(CAM.offX)+shX,Math.round(CAM.offY)+shY);
  ctx.scale(CAM.scale,CAM.scale);
  ctx.imageSmoothingEnabled=false;

  // 1. Blit 16-bit Pixel Art Static City Canvas
  ctx.drawImage(getStaticCanvas(map),0,0);

  // 2. Stepped Pixel Canal Water Shimmer
  const now=S.elapsed;
  const waveStep=Math.floor(now*4)%8;
  ctx.fillStyle='#7dd3fc';
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      if(map.rows[r][c]!=='W')continue;
      const wx=((c*7+waveStep*2)%22)+2;
      ctx.fillRect(c*T+wx,r*T+10,6,1);
      ctx.fillRect(c*T+((wx+11)%22)+2,r*T+22,5,1);
    }
  }

  // 3. Pixel Traffic Congestion Hazard Tiles
  const blink=Math.floor(now*3)%2;
  for(let r=0;r<map.h;r++){
    for(let c=0;c<map.w;c++){
      const tf=map.traffic[r][c];if(!tf)continue;
      const px=c*T,py=r*T;
      ctx.fillStyle=tf>=2?(blink?'rgba(239,68,68,.38)':'rgba(239,68,68,.24)'):'rgba(245,158,11,.24)';
      ctx.fillRect(px+2,py+2,T-4,T-4);
      if(tf>=2){
        // Stepped pixel hazard corners
        ctx.fillStyle='#fca5a5';
        ctx.fillRect(px+3,py+3,5,1);ctx.fillRect(px+3,py+3,1,5);
        ctx.fillRect(px+T-8,py+3,5,1);ctx.fillRect(px+T-4,py+3,1,5);
        ctx.fillRect(px+3,py+T-4,5,1);ctx.fillRect(px+3,py+T-8,1,5);
        ctx.fillRect(px+T-8,py+T-4,5,1);ctx.fillRect(px+T-4,py+T-8,1,5);
      }
    }
  }

  // 4. Stepped Pixel Tap Ripple
  if(CAM.tapFx){
    CAM.tapFx.t+=dt;
    if(CAM.tapFx.t>.5)CAM.tapFx=null;
    else{
      const sz=Math.round(4+(CAM.tapFx.t/.5)*12);
      const cx=Math.round((CAM.tapFx.x+.5)*T),cy=Math.round((CAM.tapFx.y+.5)*T);
      ctx.strokeStyle='#38bdf8';ctx.lineWidth=1;
      ctx.strokeRect(cx-sz,cy-sz,sz*2,sz*2);
    }
  }

  // 5. Pixel GPS Marching Route (stepped square pixel dots along path!)
  const rd=S.rider;
  if(rd.route.length){
    const routeCol=CAR.upg.radar>=1?'#f59e0b':'#38bdf8';
    const phase=Math.floor(now*10)%4;
    let prevX=(rd.x+.5)*T,prevY=(rd.y+.5)*T;
    let stepIdx=0;
    for(const pt of rd.route){
      const nx=(pt.x+.5)*T,ny=(pt.y+.5)*T;
      const dist=Math.hypot(nx-prevX,ny-prevY);
      const n=Math.max(1,Math.round(dist/4));
      for(let i=0;i<=n;i++){
        if((stepIdx+phase)%2===0){
          const bx=Math.round(prevX+(nx-prevX)*(i/n)),by=Math.round(prevY+(ny-prevY)*(i/n));
          ctx.fillStyle='#070b10';ctx.fillRect(bx-2,by-2,4,4);
          ctx.fillStyle=routeCol;ctx.fillRect(bx-1,by-1,2,2);
        }
        stepIdx++;
      }
      prevX=nx;prevY=ny;
    }
    // Pixel destination marker square
    const last=rd.route[rd.route.length-1];
    const lx=Math.round((last.x+.5)*T),ly=Math.round((last.y+.5)*T),sz=5+(Math.floor(now*5)%2);
    ctx.strokeStyle='#f8fafc';ctx.lineWidth=1;ctx.strokeRect(lx-sz,ly-sz,sz*2,sz*2);
  }

  // 6. Pixel Traffic Lights & CSGT Radar
  for(const l of map.lights){
    const px=l.x*T,py=l.y*T;
    const nsClr=l.nsGreen?(l.yellow?'#f59e0b':'#22c55e'):'#ef4444';
    const ewClr=!l.nsGreen?(l.yellow?'#f59e0b':'#22c55e'):'#ef4444';
    // N-S lamp housing (top-left)
    ctx.fillStyle='#070b10';ctx.fillRect(px+2,py+2,5,5);
    ctx.fillStyle=nsClr;ctx.fillRect(px+3,py+3,3,3);
    // E-W lamp housing (bottom-right)
    ctx.fillStyle='#070b10';ctx.fillRect(px+T-7,py+T-7,5,5);
    ctx.fillStyle=ewClr;ctx.fillRect(px+T-6,py+T-6,3,3);
    // Patrol radar blinking beacon (Radar Lv2)
    if(l.patrol&&CAR.upg.radar>=2){
      const flash=Math.floor(now*8)%2?'#ef4444':'#38bdf8';
      ctx.fillStyle='#070b10';ctx.fillRect(px+T-8,py+2,6,6);
      ctx.fillStyle=flash;ctx.fillRect(px+T-7,py+3,4,4);
    }
  }

  // 7. Pixel NPC Traffic Vehicles (4-way crisp sprites, right-hand lane offset!)
  const hr=shiftHour(S),isNight=hr>=18.5;
  for(const c of S.cars){
    const sprs=getVehicleSprites(c);
    const dirIdx=angToDirIdx(c.ang);
    const spr=sprs[dirIdx];
    const off=4,lx=-c.dy*off,ly=c.dx*off;
    const cx=Math.round((c.x+.5)*T+lx),cy=Math.round((c.y+.5)*T+ly);
    // Night pixel headlight cone
    if(isNight){
      ctx.fillStyle='rgba(254,240,138,.22)';
      if(dirIdx===0)ctx.fillRect(cx+6,cy-4,12,8);
      else if(dirIdx===2)ctx.fillRect(cx-18,cy-4,12,8);
      else if(dirIdx===1)ctx.fillRect(cx-4,cy+6,8,12);
      else ctx.fillRect(cx-4,cy-18,8,12);
    }
    ctx.fillStyle='rgba(0,0,0,.38)';ctx.fillRect(cx-Math.floor(spr.width/2)+1,cy-Math.floor(spr.height/2)+1,spr.width,spr.height);
    ctx.drawImage(spr,cx-Math.floor(spr.width/2),cy-Math.floor(spr.height/2));
  }

  // 8. Incoming Unaccepted Shop Markers (blinking pixel diamond)
  for(const o of S.offers){
    const sx=Math.round((o.shop.x+.5)*T),sy=Math.round((o.shop.y+.5)*T)-1+(Math.floor(now*4+o.id)%2);
    ctx.fillStyle='#070b10';ctx.fillRect(sx-3,sy-3,6,6);
    ctx.fillStyle='#f59e0b';ctx.fillRect(sx-2,sy-2,4,4);
  }

  // 9. Active Order Pixel Pins (L1..L5 pickup, G1..G5 dropoff + pixel timer bar!)
  for(const o of S.bag){
    const isPick=o.status==='pickup';
    const ax=Math.round((isPick?o.shop.ax:o.cust.ax)*T+T/2);
    const ay=Math.round((isPick?o.shop.ay:o.cust.ay)*T+T/2);
    // Stepped pixel target frame on the access road tile
    const pulse=Math.floor(now*5)%2;
    ctx.strokeStyle=o.color;ctx.lineWidth=1;
    ctx.strokeRect(ax-6-pulse,ay-6-pulse,12+pulse*2,12+pulse*2);

    // Pixel pin card hovering over the building
    const px=Math.round((isPick?o.shop.x:o.cust.x)*T+T/2);
    const py=Math.round((isPick?o.shop.y:o.cust.y)*T+T/2)-3+(Math.floor(now*4+o.slotNum)%2);
    const frac=Math.max(0,Math.min(1,isPick?(o.deadline/o.maxDeadline):(o.quality/100)));
    ctx.fillStyle='#070b10';ctx.fillRect(px-10,py-9,20,16);
    ctx.fillStyle=o.color;ctx.fillRect(px-9,py-8,18,11);
    // Tiny pixel pin tail
    ctx.fillStyle='#070b10';ctx.fillRect(px-2,py+7,4,2);ctx.fillRect(px-1,py+9,2,1);
    // Pixel progress strip at bottom of pin
    ctx.fillStyle='#1e293b';ctx.fillRect(px-9,py+4,18,2);
    ctx.fillStyle=frac<.3?'#ef4444':'#f8fafc';ctx.fillRect(px-9,py+4,Math.round(18*frac),2);
    // Crisp badge text (L1 / G1)
    ctx.fillStyle='#070b10';ctx.font='800 8px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText((isPick?'L':'G')+o.slotNum,px,py-2);
  }

  // 10. Player 16-bit Pixel Motorbike & Helmet-Synced Rider
  drawPixelRider(ctx,S,now,isNight);

  // 11. Square Pixel Particles (world-space)
  for(const p of S.particles){
    ctx.globalAlpha=Math.max(0,1-p.life/p.max);
    ctx.fillStyle=p.color;
    const sz=Math.max(2,Math.round(p.sz*.65));
    ctx.fillRect(Math.round((p.x+.5)*T-sz/2),Math.round((p.y+.5)*T-sz/2),sz,sz);
  }
  ctx.globalAlpha=1;

  // 12. Atmospheric Day / Sunset / Night Pixel Lighting
  if(hr>=17){
    const t=Math.min(1,(hr-17)/2.6);
    ctx.fillStyle=hr<18.6?`rgba(217,119,6,${(t*.16).toFixed(3)})`:`rgba(9,16,32,${(.15+t*.22).toFixed(3)})`;
    ctx.fillRect(0,0,map.w*T,map.h*T);
    // Warm pixel streetlamp glow pools at intersections at night
    if(isNight){
      ctx.fillStyle='rgba(253,224,71,.12)';
      for(const l of map.lights)ctx.fillRect(l.x*T-4,l.y*T-4,T+8,T+8);
    }
  }

  // 13. Crisp Pixel Rain Streaks
  if(S.rain){
    ctx.fillStyle='rgba(12,28,50,.18)';ctx.fillRect(0,0,map.w*T,map.h*T);
    ctx.fillStyle='#bae6fd';
    const nDrops=Math.floor(map.w*map.h*.55);
    for(let i=0;i<nDrops;i++){
      const rx=Math.round((i*47+now*115)%(map.w*T));
      const ry=Math.round((i*29+now*220)%(map.h*T));
      ctx.fillRect(rx,ry,1,3);ctx.fillRect(rx-1,ry+3,1,3);
    }
  }

  ctx.restore();

  // 14. Screen-space crisp pixel-framed badges (Red-Light warning + Floating Popups + Off-Screen Arrows)
  const ox=Math.round(CAM.offX)+shX,oy=Math.round(CAM.offY)+shY,sc=CAM.scale;
  if(rd.waitingLight){
    const rx=Math.round(ox+(rd.x+.5)*T*sc),ry=Math.round(oy+(rd.y+.5)*T*sc-24);
    const txt=T('ĐÈN ĐỎ','RED LIGHT');
    ctx.font='800 12px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const bw=Math.round(ctx.measureText(txt).width)+14;
    ctx.fillStyle='#070b10';ctx.fillRect(rx-Math.floor(bw/2)-2,ry-11,bw+4,22);
    ctx.fillStyle='#ef4444';ctx.fillRect(rx-Math.floor(bw/2),ry-9,bw,18);
    ctx.fillStyle='#0f161e';ctx.fillRect(rx-Math.floor(bw/2)+2,ry-7,bw-4,14);
    ctx.fillStyle='#ffffff';ctx.fillText(txt,rx,ry+1);
  }
  for(const pop of S.popups){
    const k=pop.life/pop.max;
    const fx=Math.round(ox+(pop.x+.5)*T*sc),fy=Math.round(oy+(pop.y+.5)*T*sc-20-k*34);
    ctx.globalAlpha=Math.max(0,1-Math.pow(k,2));
    ctx.font='800 13px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const w=Math.round(ctx.measureText(pop.text).width)+16;
    ctx.fillStyle='#070b10';ctx.fillRect(fx-Math.floor(w/2)-2,fy-12,w+4,24);
    ctx.fillStyle=pop.color;ctx.fillRect(fx-Math.floor(w/2),fy-10,w,20);
    ctx.fillStyle='#0f161e';ctx.fillRect(fx-Math.floor(w/2)+2,fy-8,w-4,16);
    ctx.fillStyle=pop.color;ctx.fillText(pop.text,fx,fy+1);
  }
  ctx.globalAlpha=1;
  drawPixelEdgeIndicators(ctx,S,vw,vh);

  ctx.restore();
}

function drawPixelRider(ctx,S,now,isNight){
  const rd=S.rider,bike=curBike(),T=TILE_PX;
  const px=Math.round((rd.x+.5)*T),py=Math.round((rd.y+.5)*T);
  const dirIdx=angToDirIdx(rd.ang);
  const carried=S.bag.find(o=>o.status==='deliver');
  const sprs=getPlayerBikeSprites(CAR.bike,CAR.profile.helmet,carried?carried.color:'#64748b');
  const spr=sprs[dirIdx];

  // Pixel Headlight Beam (stepped retro cone)
  const beamAlpha=isNight?.38:S.rain?.22:.11;
  ctx.fillStyle=`rgba(254,243,199,${beamAlpha})`;
  if(dirIdx===0){ctx.fillRect(px+7,py-4,10,8);ctx.fillRect(px+17,py-7,12,14);ctx.fillRect(px+29,py-9,10,18)}
  else if(dirIdx===2){ctx.fillRect(px-17,py-4,10,8);ctx.fillRect(px-29,py-7,12,14);ctx.fillRect(px-39,py-9,10,18)}
  else if(dirIdx===1){ctx.fillRect(px-4,py+7,8,10);ctx.fillRect(px-7,py+17,14,12);ctx.fillRect(px-9,py+29,18,10)}
  else{ctx.fillRect(px-4,py-17,8,10);ctx.fillRect(px-7,py-29,14,12);ctx.fillRect(px-9,py-39,18,10)}

  // Animated Pixel Exhaust / Boost Trail behind bike
  const moving=rd.route.length>0||rd.dir.dx!==0||rd.dir.dy!==0;
  if(rd.boostLeft>0||moving){
    const puff=Math.floor(now*14)%3;
    const dx=dirIdx===0?-1:dirIdx===2?1:0,dy=dirIdx===1?-1:dirIdx===3?1:0;
    const col=rd.boostLeft>0?(bike.electric?'#10b981':'#f59e0b'):'rgba(203,213,225,.6)';
    ctx.fillStyle=col;
    ctx.fillRect(px+dx*(9+puff*2)-1,py+dy*(9+puff*2)-1,3,3);
    if(rd.boostLeft>0){
      ctx.fillStyle='#fde047';
      ctx.fillRect(px+dx*(13+puff*2)-1,py+dy*(13+puff*2)-1,2,2);
      // Stepped pixel boost frame around rider
      ctx.strokeStyle='#f59e0b';ctx.lineWidth=1;
      ctx.strokeRect(px-10-(puff%2),py-10-(puff%2),20+(puff%2)*2,20+(puff%2)*2);
    }
  }

  // Pixel Shadow & Crisp Sprite
  const sw=spr.width,sh=spr.height;
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(px-Math.floor(sw/2)+1,py-Math.floor(sh/2)+2,sw,sh);
  ctx.drawImage(spr,px-Math.floor(sw/2),py-Math.floor(sh/2));
}

function drawPixelEdgeIndicators(ctx,S,vw,vh){
  const T=TILE_PX;
  for(const o of S.bag){
    const isPick=o.status==='pickup';
    const sx=CAM.offX+((isPick?o.shop.x:o.cust.x)+.5)*T*CAM.scale;
    const sy=CAM.offY+((isPick?o.shop.y:o.cust.y)+.5)*T*CAM.scale;
    if(sx>=18&&sx<=vw-18&&sy>=18&&sy<=vh-18)continue;
    const ex=Math.round(Math.max(18,Math.min(vw-18,sx)));
    const ey=Math.round(Math.max(18,Math.min(vh-18,sy)));
    ctx.fillStyle='#070b10';ctx.fillRect(ex-12,ey-12,24,24);
    ctx.fillStyle=o.color;ctx.fillRect(ex-10,ey-10,20,20);
    ctx.fillStyle='#0f161e';ctx.fillRect(ex-8,ey-8,16,16);
    ctx.fillStyle=o.color;ctx.font='800 12px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText((isPick?'L':'G')+o.slotNum,ex,ey+1);
  }
}

// Mouse click + touch tap & swipe steering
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
      if(Math.abs(dx)>Math.abs(dy))setManualDir(dx>0?1:-1,0);
      else setManualDir(0,dy>0?1:-1);
      return;
    }
    const S=APP.shift;if(!S)return;
    const{tx,ty}=toTile(e.clientX,e.clientY);
    if(tx<0||ty<0||tx>=S.map.w||ty>=S.map.h)return;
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

// Live serene 16-bit pixel city preview for Title Screen
function getBgDemo(){
  if(_bgDemo)return _bgDemo;
  const map=buildMap(0);
  _bgDemo={
    map,elapsed:0,timeLeft:110,duration:180,rain:false,shake:0,
    rider:{x:2,y:4,ang:0,dir:{dx:1,dy:0},route:[],boostLeft:0,waitingLight:false},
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
