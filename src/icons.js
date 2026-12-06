const BIKE="__BIKE__",RIDER="__RIDER__";
// ===== PIXEL ART ASSETS (Open Source CC0 & MIT) =====
// - UI Icons: Pixelarticons by Gerrit Halfmann (https://github.com/halfmage/pixelarticons, MIT License)
// - Driver Portrait: DiceBear Pixel Art (https://github.com/dicebear/dicebear, Design CC0 1.0)
// - Motorbike & Rider: OpenGameArt CC0 packs (Motocross Dirtbike + Human Paperdoll Rider)
const ICONS={
  bowl:{c:'#fb923c',p:'<path d="M4 4h16v2H4zm0 2h2v8H4zm2 8h10v2H6zm14-8h2v4h-2zm-2 4h2v2h-2zm-2-4h2v8h-2zM2 18h18v2H2z"/>'},
  box:{c:'#f0c987',p:'<path d="M10 20h4v2h-4zm0-16h4V2h-4zm0 6h4v2h-4zm4 8h4v2h-4zm0-12h4V4h-4zm0 2h4v2h-4zm4 8h4v2h-4zm0-8h4V6h-4zM6 18h4v2H6zM6 6h4V4H6zm0 2h4v2H6zm-4 8h4v2H2zm0-8h4V6H2z"/><path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2zm-2-6h4v2h-4z"/>'},
  coin:{c:'#fbbf24',p:'<path d="M6 2h6v2H6zM4 4h2v2H4zm8 0h2v2h-2zm-8 8h2v2H4zm8 0h2v2h-2zm-6 2h6v2H6zM2 6h2v6H2zm12 0h2v6h-2z"/><path d="M14 8h4v2h-4zm-4 10h2v2h-2zm8-8h2v2h-2zm-6 10h2v2h-2zm6-2h2v2h-2z"/><path d="M12 20h6v2h-6zm-4-6h2v4H8zm12-2h2v6h-2zM7 6h4v2H7z"/><path d="M9 6h2v6H9zm6 8h2v4h-2zm-1-2h3v2h-3z"/>'},
  bolt:{c:'#4ade80',p:'<path d="M4 13h8v6h2v2h-2v2h-2v-8H2v-4h2v2Zm12 6h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2v-2h2v2Zm-6-6h8v4h-2v-2h-8V5h-2V3h2V1h2v8Zm-8 2H4V9h2v2Zm2-2H6V7h2v2Zm2-2H8V5h2v2Z"/>'},
  gear:{c:'#cbd5e1',p:'<path d="M18 22H13V24H11V22H6V20H18V22ZM4 22H2V20H4V22ZM22 22H20V20H22V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V13H0V11H2V6H4V18ZM8 18H6V16H8V18ZM22 11H24V13H22V18H20V13H16V16H8V8H16V11H20V6H22V11ZM10 10V14H14V10H10ZM8 8H6V6H8V8ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM4 4H2V2H4V4ZM13 2H18V4H6V2H11V0H13V2ZM22 4H20V2H22V4Z"/>'},
  star:{c:'#fbbf24',p:'<path d="M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"/>'},
  starOff:{c:'#3c4b7a',p:'<path d="M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"/>'},
  moon:{c:'#38bdf8',p:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>'},
  bank:{c:'#fbbf24',p:'<path d="M3 5h18v2H3zM1 7h2v10H1zm2 10h18v2H3zM21 7h2v10h-2zM11 9h2v2h-2zm-2 2h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zm4 0h2v2h-2zM5 11h2v2H5z"/>'},
  flag:{c:'#ff5c77',p:'<path d="M4 2h2v20H4z"/><path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>'},
  cal:{c:'#f4f1ea',p:'<path d="M5 4h14v2H5zm0 16h14v2H5zM3 10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z"/>'},
  cloud:{c:'#38bdf8',p:'<path d="M22 10h-4v2h4v-2Zm2 2h-2v6h2v-6Zm-2 6H2v2h20v-2ZM2 12H0v6h2v-6Zm2-2H2v2h2v-2Zm4-2H4v2h4V8Zm8-4h-6v2h6V4Zm-6 2H8v2h2V6Zm0 4H8v2h2v-2Zm8-4h-2v2h2V6Z"/><path d="M20 8h-2v4h2V8Zm-2 4h-2v2h2v-2Z"/>'},
  trophy:{c:'#fbbf24',p:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'},
  back:{c:'#f4f1ea',p:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/><path d="M10 15V7H8v8zm2 2V5h-2v12z"/>'},
  check:{c:'#4ade80',p:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>'},
  warn:{c:'#fbbf24',p:'<path d="M2 10h2v2H2zm0 4h2v-2H2zm20-4h-2v2h2zm0 4h-2v-2h2zM4 8h2v2H4zm0 8h2v-2H4zm16-8h-2v2h2zm0 8h-2v-2h2zM6 6h2v2H6zm0 12h2v-2H6zM18 6h-2v2h2zm0 12h-2v-2h2zM8 4h2v2H8zm0 16h2v-2H8zm8-16h-2v2h2zm0 16h-2v-2h2zM10 2h2v2h-2zm0 20h2v-2h-2zm4-20h-2v2h2zm0 20h-2v-2h2zm-3-5h2v-2h-2zm0-4h2V7h-2z"/>'},
  skull:{c:'#f4f1ea',p:'<path d="M7 20h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-6-4h2v4H9zm4 0h2v4h-2zm-8-2h2v6H5zm12 0h2v6h-2z"/><path d="M3 14h4v2H3zM1 4h2v10H1zm20 0h2v10h-2zM3 2h18v2H3zm14 12h4v2h-4zM8 7h2v4H8zm6 0h2v4h-2z"/>'},
  wrench:{c:'#cbd5e1',p:'<path d="M9 22H7v-2h2v2Zm12-6h2v6h-6v-6h2v-6h2v6Zm-2 2v2h2v-2h-2ZM7 20H5v-8h2v8Zm4 0H9v-8h2v8Zm-6-8H3v-2h2v2Zm8 0h-2v-2h2v2ZM3 10H1V4h2v6Zm12 0h-2V4h2v6Zm4 0h-2V4h2v6Zm4 0h-2V4h2v6ZM7 6h2V2h4v2h-2v4H5V4H3V2h4v4Zm14-2h-2V2h2v2Z"/>'},
  sound:{c:'#38bdf8',p:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>'},
  mute:{c:'#ff5c77',p:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>'},
  pause:{c:'#fbbf24',p:'<path d="M10 20H4V4h6v16Zm8-16v16h-6V4h6Z"/>'},
  heart:{c:'#ff5c77',p:'<path d="M13 22h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 16H5v-2h2v2Zm12 0h-2v-2h2v2ZM5 14H3v-2h2v2Zm16 0h-2v-2h2v2ZM3 12H1V6h2v6Zm20 0h-2V6h2v6ZM13 8h-2V6h2v2ZM5 6H3V4h2v2Zm6 0H9V4h2v2Zm4 0h-2V4h2v2Zm6 0h-2V4h2v2ZM9 4H5V2h4v2Zm10 0h-4V2h4v2Z"/>'},
  house:{c:'#fb923c',p:'<path d="M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z"/>'},
  beer:{c:'#fbbf24',p:'<path d="M16 19H6V17H16V19ZM18 11H20V13H18V17H16V7H6V17H4V5H20V7H18V11ZM22 11H20V7H22V11Z"/>'},
  dice:{c:'#f4f1ea',p:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM8 9h2v6H8z"/><path d="M6 11h6v2H6zm8-2h2v2h-2zm2 4h2v2h-2z"/>'},
  ticket:{c:'#fbbf24',p:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>'},
  pill:{c:'#ff5c77',p:'<path d="M14 22h-4v-2h4v2Zm-4-2H8v-4H4v-2h6v6Zm10-4h-4v4h-2v-6h6v2ZM4 14H2v-4h2v4Zm18 0h-2v-4h2v4Zm-12-4H4V8h4V4h2v6Zm6-2h4v2h-6V4h2v4Zm-2-4h-4V2h4v2Z"/>'},
  chart:{c:'#4ade80',p:'<path d="M4 18H2v-2h2v2Zm2-2H4v-2h2v2Zm8 0h-2v-2h2v2Zm-6-2H6v-2h2v2Zm4 0h-2v-2h2v2Zm4 0h-2v-2h2v2Zm6-8v8h-2v-4h-2V8h-4V6h8Zm-12 6H8v-2h2v2Zm8 0h-2v-2h2v2Z"/>'},
  gold:{c:'#fbbf24',p:'<path d="M7 1h10v2H7zM5 3h2v2H5zm12 0h2v2h-2zm2 2h2v2h-2zm0 8h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2-2h2v2H9zm-2-2h2v2H7zm-2-2h2v2H5zm-2-2h2v2H3zm0-8h2v2H3zM1 7h2v6H1zm20 0h2v6h-2zM3 9h18v2H3zm6-6h2v3H9zM7 6h2v3H7zm8 0h2v3h-2zm-8 5h2v2H7zm2 2h2v3H9zm2 3h2v3h-2zm2-3h2v3h-2zm2-2h2v2h-2zm-2-8h2v3h-2z"/>'},
  shop:{c:'#fb923c',p:'<path d="M3 13h2v8H3zm2 8h14v2H5zm14-8h2v8h-2zm-9-2h4v2h-4zm4-2h4v2h-4zm4 2h4v2h-4zM6 9h4v2H6zm-4 2h4v2H2zM0 7h2v4H0zm2-2h2v2H2zm18 0h2v2h-2zm2 2h2v4h-2zM4 3h16v2H4zm6 12h4v2h-4zm-2 2h2v4H8zm6 0h2v4h-2z"/>'},
  phone:{c:'#38bdf8',p:'<path d="M6 2h12v2H6zm0 18h12v2H6zM4 4h2v16H4zm14 0h2v16h-2zm-7 13h2v2h-2z"/>'},
  bag:{c:'#fbbf24',p:'<path d="M18 5h2v2h-2zM4 3h14v2H4zM2 5h2v14H2zm2 14h16v2H4zm12-4h6v2h-6zm0-4h6v2h-6zm-2 0h2v6h-2z"/><path d="M20 7h2v12h-2zM4 7h16v2H4z"/>'},
  shield:{c:'#38bdf8',p:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>'},
  speed:{c:'#4ade80',p:'<path d="M5 19H3v-2h2v2Zm16 0h-2v-2h2v2ZM3 17H1v-6h2v6Zm11 0h-4v-4h4v4Zm9 0h-2v-6h2v6Zm-7-4h-2v-2h2v2ZM5 11H3V9h2v2Zm13 0h-2V9h2v2ZM9 9H5V7h4v2Zm11 0h-2V7h2v2Zm-5-2H9V5h6v2Z"/>'},
  rest:{c:'#38bdf8',p:'<path d="M2 16h10V8h10v2h-8v6h8v-6h2v10h-2v-2H2v2H0V4h2v12Zm7-1H5v-2h4v2Zm-4-2H3V9h2v4Zm6 0H9V9h2v4ZM9 9H5V7h4v2Z"/>'},
  tabFam:{c:'#ff5c77',p:'<path d="M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z"/>'},
  tabFin:{c:'#4ade80',p:'<path d="M8 8h12v2H8zm0 10h12v2H8zm-2-8h2v8H6zm14 0h2v8h-2zM4 4h12v2H4zm0 10h2v2H4zM2 6h2v8H2zm14 0h2v2h-2zm-4 6h4v4h-4z"/>'},
  tabFun:{c:'#a78bfa',p:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM8 9h2v6H8z"/><path d="M6 11h6v2H6zm8-2h2v2h-2zm2 4h2v2h-2z"/>'},
  finish:{c:'#fbbf24',p:'<path d="M4 2h2v20H4z"/><path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>'},
  fuel:{c:'#fb923c',p:'<path d="M4 3h10v2H4v14h10V5h2v14h2V9h-2V7h2V5h2v14h-2v2H2V3h2zm2 4h6v5H6V7zm2 2v1h2V9H8z"/>'},
};
function ic(name,size){
  const d=ICONS[name];if(!d)return'';size=size||24;
  return`<svg class="px-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${d.c}" shape-rendering="crispEdges" aria-hidden="true">${d.p}</svg>`;
}
function starsHTML(avg,size){
  const n=Math.round(avg);let h='';
  for(let i=1;i<=5;i++)h+=ic(i<=n?'star':'starOff',size||16);
  return`<span class="stars" role="img" aria-label="${T(`${avg.toFixed(1)} trên 5 sao`,`${avg.toFixed(1)} out of 5 stars`)}">${h}</span>`;
}
function starsFixed(n,size){
  let h='';for(let i=1;i<=5;i++)h+=ic(i<=n?'star':'starOff',size||16);
  return`<span class="stars" role="img" aria-label="${T(`${n} trên 5 sao`,`${n} out of 5 stars`)}">${h}</span>`;
}

function pxSvg(rows,pal,w,h,cls){
  let r='';
  for(let y=0;y<rows.length;y++){
    let x=0;const row=rows[y];
    while(x<row.length){
      const ch=row[x];
      if(ch==='.'){x++;continue}
      let len=1;while(x+len<row.length&&row[x+len]===ch)len++;
      r+=`<rect x="${x}" y="${y}" width="${len}" height="1" fill="${pal[ch]}"/>`;
      x+=len;
    }
  }
  return`<svg class="${cls||'px-ic'}" width="${w}" height="${h}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}

const HELMETS=['#ff4d5e','#ffd43b','#38d9ff','#52ff7a','#b983ff','#ff9d2e','#f3efff'];
// Driver portrait using DiceBear Pixel Art (CC0 1.0) components with dynamic helmet color
function avatarHTML(helmet,size){
  const hc=helmet||HELMETS[0],sz=size||40;
  return`<svg class="px-ic" width="${sz}" height="${sz}" viewBox="0 0 16 16" fill="none" shape-rendering="crispEdges" aria-hidden="true">`
    +'<path d="M4 2h8v1h1v3h1v2h-1v3h-1v1H9v1h4v1h1v2H2v-2h1v-1h4v-1H4v-1H3V8H2V6h1V3h1V2Z" fill="#f2c28f"/>'
    +'<path d="M4 2h8v1h1v3h1v2h-1v3h-1v1H4v-1H3V8H2V6h1V3h1V2Z" fill="#fff" fill-opacity=".1"/>'
    +'<path d="M10 13h3v1h1v2H2v-2h1v-1h3v1h4v-1Z" fill="#16a34a"/>'
    +'<path fill="#fff" fill-opacity=".2" d="M4 13h1v3H4zM11 13h1v3h-1z"/>'
    +'<g fill-rule="evenodd" clip-rule="evenodd"><path d="M5 6h1v2H4V7h1V6Zm5 0h1v2H9V7h1V6Z" fill="#fff"/>'
    +'<path d="M6 6v1H5v1h2V6H6Zm5 0v1h-1v1h2V6h-1Z" fill="#1e293b"/>'
    +'<path d="M6 6v1h1V6H6ZM5 7v1h1V7H5Zm6-1v1h1V6h-1Zm-1 1v1h1V7h-1Z" fill="#fff" fill-opacity=".5"/></g>'
    +'<path d="M7 11h2v-1H7v1ZM7 10V9H6v1h1ZM9 10V9h1v1H9Z" fill="#a84332"/>'
    +`<path d="M4 0h8v1h1v1h1v3H2V2h1V1h1V0Z" fill="${hc}"/><path fill="#fff" fill-opacity=".3" d="M11 2h1v3h-1zM9 2h1v3H9z"/>`
    +'</svg>';
}

// Seated rider sprite extracted from OpenGameArt CC0 Paperdoll Rider
function riderHTML(helmet){
  return`<img class="rider-img" src="${RIDER}" alt="">`;
}

// Rear cargo sprite reflecting upgrades (heat/crate) or active order type
const BAG_HEAT=[
  '..kkkkkkkkkkkk..',
  '.krrrrrrrrrrrrk.',
  '.krhhrrrrrrhhhk.',
  'kkrrrrrrrrrrrrkk',
  'kyyyyyyyyyyyyyyk',
  'krrrrrrrrrrrrrrk',
  'krrrddddddddrrrk',
  'krrrddddddddrrrk',
  'krrrrrrrrrrrrrrk',
  'kddddddddddddddk',
  '.kkkkkkkkkkkkkk.',
];
const BAG_CRATE=[
  'kkkkkkkkkkkkkkkk',
  'kbbbbbbccbbbbbbk',
  'kbssssssssssssbk',
  'kbsyyyyyyyyyysbk',
  'kbsddddddddddsbk',
  'kbsskkkkkkkkssbk',
  'kbsddddddddddsbk',
  'kbssssssssssssbk',
  'kbbbbbbbbbbbbbbk',
  'kddddddddddddddk',
  '.kkkkkkkkkkkkkk.',
];
const BAG_BOX=[
  '..kkkkkkkkkkkk..',
  '.kcccccccccccck.',
  '.kcddddttddddck.',
  'kkkkkkkkttkkkkkk',
  'kaaaaaaattaaaaak',
  'kaaaaaaaaaaaaaak',
  'kaaasssaaaaaaaak',
  'kaaaaaaaaaaaaadk',
  'kaaaaaaaaaaaaddk',
  '.kkkkkkkkkkkkkk.',
];
function cargoBagHTML(ups,activeJob){
  if(ups&&ups.heat){
    return pxSvg(BAG_HEAT,{k:'#0a0c16',r:'#e11d48',h:'#fb7185',d:'#9f1239',y:'#fbbf24'},32,22,'cargo-svg');
  }
  if(ups&&ups.crate){
    return pxSvg(BAG_CRATE,{k:'#0a0c16',b:'#1d4ed8',c:'#60a5fa',s:'#475569',d:'#1e293b',y:'#fbbf24'},32,22,'cargo-svg');
  }
  if(activeJob==='food'){
    return pxSvg(BAG_HEAT,{k:'#0a0c16',r:'#ea580c',h:'#fdba74',d:'#9a3412',y:'#f4f1ea'},30,20,'cargo-svg');
  }
  if(activeJob){
    return pxSvg(BAG_BOX,{k:'#0a0c16',a:'#c98a4b',c:'#f0c987',d:'#a56a33',t:'#e8e0c8',s:'#8a5a2b'},30,20,'cargo-svg');
  }
  return'';
}

// 22x14 mini pixel motorbike facing RIGHT for delivery progress track
const MINI_BIKE=[
  '........oooo..........',
  '.......ohhhho.........',
  '.......ohhhVo.........',
  '..oooo..ojjjo.........',
  '.orrrroojjjjjooo......',
  '.orrrroojjjooccco.....',
  '..ooooooooooocclyo....',
  '....okkkkkoocccco.....',
  '..ookkwwkkookkkkko....',
  '.okwwkkkkwwkkwwkkwo...',
  '.okwwsssswwkkssssko...',
  '.okwwsssswwkkssssko...',
  '..okkkkkkkk..kkkkko...',
  '...ooooooo....oooo....',
];
function miniBikeHTML(helmet){
  const hc=helmet||HELMETS[0];
  const pal={o:'#0a0c16',h:hc,V:'#fbbf24',j:'#16a34a',r:'#e11d48',c:'#2563eb',l:'#f4f1ea',y:'#fbbf24',k:'#1e293b',w:'#cbd5e1',s:'#64748b'};
  return pxSvg(MINI_BIKE,pal,26,17,'mini-bike-svg');
}

// Tiling Vietnamese pixel streetscape as an SVG data URI (seeded so it looks identical each load)
function skylineURI(seed,body,win,h){
  let s=seed;const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
  const W=480;let x=0,r='';
  if(seed===7){
    while(x<W){
      const bw=Math.min(W-x,24+Math.floor(rnd()*4)*8);
      const bh=28+Math.floor(rnd()*((h-32)/8))*8;
      const top=h-bh;
      r+=`<rect x="${x}" y="${top}" width="${bw}" height="${bh}" fill="${body}"/>`;
      r+=`<rect x="${x}" y="${top}" width="${bw}" height="3" fill="#324170"/>`;
      if(rnd()>.55&&bw>=24){
        r+=`<rect x="${x+4}" y="${top-8}" width="10" height="6" fill="#64748b"/>`;
        r+=`<rect x="${x+6}" y="${top-2}" width="2" height="2" fill="#475569"/>`;
        r+=`<rect x="${x+10}" y="${top-2}" width="2" height="2" fill="#475569"/>`;
      }else if(rnd()>.65){
        r+=`<rect x="${x+Math.floor(bw/2)}" y="${top-10}" width="2" height="10" fill="#475569"/>`;
        r+=`<rect x="${x+Math.floor(bw/2)-3}" y="${top-8}" width="8" height="2" fill="#475569"/>`;
      }
      for(let wy=top+8;wy<h-8;wy+=12)for(let wx=x+6;wx<x+bw-6;wx+=10)
        if(rnd()>.42)r+=`<rect x="${wx}" y="${wy}" width="4" height="6" fill="${rnd()>.85?'#fbbf24':win}"/>`;
      x+=bw;
    }
  }else{
    while(x<W){
      const bw=Math.min(W-x,32+Math.floor(rnd()*4)*8);
      const bh=24+Math.floor(rnd()*((h-28)/8))*8;
      const top=h-bh;
      r+=`<rect x="${x}" y="${top}" width="${bw}" height="${bh}" fill="${body}"/>`;
      for(let wy=top+6;wy<h-16;wy+=12)for(let wx=x+6;wx<x+bw-8;wx+=12)
        if(rnd()>.35)r+=`<rect x="${wx}" y="${wy}" width="6" height="6" fill="${win}"/>`;
      if(bw>=32&&rnd()>.35){
        const aw=bw-8;
        r+=`<rect x="${x+4}" y="${h-14}" width="${aw}" height="4" fill="#be123c"/>`;
        for(let ax=x+4;ax<x+4+aw;ax+=8)r+=`<rect x="${ax}" y="${h-14}" width="4" height="4" fill="#f4f1ea"/>`;
        r+=`<rect x="${x+6}" y="${h-10}" width="${aw-4}" height="10" fill="#1e293b"/>`;
      }
      if(x+bw<W-12){
        if(rnd()>.5){
          const tx=x+bw-6;
          r+=`<rect x="${tx+2}" y="${h-12}" width="4" height="12" fill="#5c3a21"/>`;
          r+=`<rect x="${tx-2}" y="${h-22}" width="12" height="10" fill="#15803d"/>`;
          r+=`<rect x="${tx}" y="${h-24}" width="8" height="4" fill="#22c55e"/>`;
        }else{
          const lx=x+bw-4;
          r+=`<rect x="${lx}" y="${h-26}" width="2" height="26" fill="#475569"/>`;
          r+=`<rect x="${lx-4}" y="${h-26}" width="6" height="2" fill="#475569"/>`;
          r+=`<rect x="${lx-4}" y="${h-24}" width="4" height="3" fill="#fbbf24"/>`;
        }
      }
      x+=bw;
    }
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" shape-rendering="crispEdges">${r}</svg>`;
  return'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
(function(){
  const rs=document.documentElement.style;
  rs.setProperty('--sky-far',skylineURI(7,'#1d2442','#3b4d82',96));
  rs.setProperty('--sky-near',skylineURI(21,'#11162a','#fbbf24',72));
})();
