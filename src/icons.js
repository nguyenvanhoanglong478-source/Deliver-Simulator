const BIKE="__BIKE__",RIDER="__RIDER__";
// ===== PIXEL ART ASSETS (100% Open Source) =====
// - Primary UI Icons (32x32): Streamline Pixel free icons (https://www.streamlinehq.com, CC BY 4.0)
// - Companion UI Icons (24x24): HackerNoon Pixel Icon Library (https://github.com/HackerNoon/pixel-icon-library, CC BY 4.0)
// - Beer Icon (22x22): Pictogrammers Memory Icons (https://github.com/Pictogrammers/Memory, Apache 2.0)
// - Fuel Pump Icon (24x24 pixel-quantized): Bootstrap Icons fuel-pump-fill (https://github.com/twbs/icons, MIT)
// - Driver Portrait: DiceBear Pixel Art (https://github.com/dicebear/dicebear, Design CC0 1.0)
// - Motorbike & Rider: OpenGameArt CC0 packs (Motocross Dirtbike + Human Paperdoll Rider)
const ICONS={
  bowl:{c:'#fb923c',p:'<path d="M30.47 19.05h-1.52v-1.53h-1.53v1.53H25.9v1.52h-3.05v-1.52h-1.52v-1.53h-4.57v1.53h-3.05v1.52H9.14v-1.52H7.61v-1.53H3.04v1.53H1.52v1.52h1.52v4.57h1.53v-3.05h22.85v3.05h1.53v-3.05h1.52v-1.52H32V16h-1.53zm-4.57 6.09h1.52v1.53H25.9Zm0-16.76h1.52V9.9H25.9Zm-1.52-1.52h1.52v1.52h-1.52ZM6.09 26.67H25.9v1.52H6.09ZM21.33 8.38h1.52V9.9h-1.52Zm0-3.05h3.05v1.53h-3.05ZM18.28 9.9h1.53v1.53h-1.53Zm0-3.04h1.53v1.52h-1.53Zm-3.05 1.52h1.53V9.9h-1.53ZM12.19 9.9h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm-1.53-3.05h10.67v1.52H10.66ZM9.14 8.38h1.52V9.9H9.14ZM7.61 5.33h3.05v1.53H7.61ZM6.09 6.86h1.52v1.52H6.09ZM4.57 25.14h1.52v1.53H4.57Zm0-16.76h1.52V9.9H4.57Z"/><path d="M30.47 16v-1.53h-1.52V9.9h-1.53v4.57H4.57V9.9H3.04v4.57H1.52V16zM0 16h1.52v3.05H0Z"/>'},
  box:{c:'#f0c987',p:'<path d="M28.95 16.765h1.53v1.52h-1.53Z"/><path d="M27.43 15.245h-7.62v-1.53h-1.52v1.53h-4.57v-1.53h-1.53v1.53H4.57v1.52h12.19v1.52h1.53v10.67H6.1v-7.62h9.14v-1.52H3.05v-1.53H1.52v1.53H0v1.52h4.57v9.14h22.86v-9.14H32v-3.05h-1.52v1.53h-3.05v-3.05h1.52v-3.05h-1.52Zm-1.52 13.71h-6.1v-12.19h6.1Z"/><path d="M21.33 12.195h7.62v1.52h1.53v-1.52H32v-1.53H21.33zm-1.52 0h1.52v1.52h-1.52Zm-4.57 6.09h1.52v1.53h-1.52Zm-1.52-9.14h1.52v1.52h1.52v-1.52h1.53v-1.52h1.52v-1.53h-3.05v-4.57h-1.52v4.57h-3.05v1.53h1.53zm-3.05 3.05h1.52v1.52h-1.52Zm-7.62 4.57h1.52v1.52H3.05Zm0-3.05h1.52v1.53H3.05Zm7.62-1.52v-1.53H0v1.53h1.52v1.52h1.53v-1.52z"/>'},
  coin:{c:'#fbbf24',p:'<path d="M18.285 6.095h3.05v1.52h1.52v1.53h1.53v3.05h1.52v7.61h-1.52v3.05h-1.53v1.53h-1.52v1.52h-3.05v1.52h-7.62v1.53h10.67v-1.53h3.05v-1.52h1.52v-1.52h1.53v-1.53h1.52v-3.05h1.52v-7.61h-1.52v-3.05h-1.52v-1.53h-1.53v-1.52h-1.52v-1.52h-3.05v-1.53h-10.67v1.53h7.62z"/><path d="M22.855 12.195h1.53v7.61h-1.53Zm-1.52 7.61h1.52v1.53h-1.52Zm0-9.14h1.52v1.53h-1.52Zm-1.52 10.67h1.52v1.52h-1.52Zm0-12.19h1.52v1.52h-1.52Zm-1.53 13.71h1.53v1.53h-1.53Zm0-15.24h1.53v1.53h-1.53Zm-7.62 16.77h7.62v1.52h-7.62Zm6.1-7.62h1.52v3.04h-1.52Zm0-4.57h1.52v1.52h-1.52Zm-6.1-6.1h7.62v1.52h-7.62Zm3.05 15.24v1.52h1.52v-1.52h1.53v-1.53h-1.53v-3.04h1.53v-1.53h-1.53v-3.04h1.53v-1.53h-1.53v-1.52h-1.52v1.52h-1.52v1.53h1.52v3.04h-1.52v1.53h1.52v3.04h-1.52v1.53zm-3.05-3.05h1.53v1.52h-1.53Zm0-6.09h1.53v3.04h-1.53Zm-3.04 13.71h3.04v1.52h-3.04Zm1.52-3.05h1.52v1.53h-1.52Zm0-15.24h1.52v1.53h-1.52Zm-1.52-3.04h3.04v1.52h-3.04Zm0 16.76h1.52v1.52h-1.52Zm0-12.19h1.52v1.52h-1.52Zm-1.53 15.24h1.53v1.52h-1.53Zm0-4.58h1.53v1.53h-1.53Zm0-9.14h1.53v1.53h-1.53Z"/><path d="M6.095 6.095h1.53v1.52h-1.53Zm-1.52 16.76h1.52v1.53h-1.52Zm0-10.66h1.52v7.61h-1.52Zm0-4.58h1.52v1.53h-1.52Zm-1.53 12.19h1.53v3.05h-1.53Zm0-10.66h1.53v3.05h-1.53Zm-1.52 3.05h1.52v7.61h-1.52Z"/>'},
  bolt:{c:'#4ade80',p:'<path d="M29.71 8.38h1.53V9.9h-1.53ZM28.19 9.9h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm-1.52 1.52h1.52V9.9h-1.52Zm0 19.81v-1.53h1.52v-1.52h-1.52v-1.52h-1.53v1.52h-1.52v1.52h1.52v1.53zm-1.53-15.24h1.53V16h-1.53ZM23.62 16h1.52v1.52h-1.52Zm0-12.19h1.52v1.52h-1.52Zm-1.53 13.71h1.53v1.53h-1.53Zm0-12.19h1.53v1.53h-1.53Zm-1.52 13.72h1.52v1.52h-1.52Zm0-12.19h1.52v1.52h-1.52Zm-1.52 13.71h1.52v1.52h-1.52Zm0-12.19h1.52V9.9h-1.52Zm-1.53 21.33h1.53v1.53h-1.53Zm0-7.62h1.53v1.53h-1.53Zm0-12.19v1.53H16v1.52h9.14v-1.52h-6.09V9.9zM16 23.62h1.52v1.52H16Zm9.14-21.34v1.53h1.53V.76H14.48v1.52zM14.48 25.14H16v1.52h-1.52Zm-1.53 1.52h1.53v1.53h-1.53Zm0-24.38h1.53v1.53h-1.53Zm-1.52 25.91h1.52v1.52h-1.52ZM12.95 16H3.81v1.52h7.62v3.05h1.52zM11.43 3.81h1.52v1.52h-1.52ZM9.9 29.71h1.53v1.53H9.9Zm0-9.14h1.53v4.57H9.9Zm0-15.24h1.53v1.53H9.9ZM8.38 25.14H9.9v4.57H8.38Zm0-18.28H9.9v1.52H8.38ZM6.86 8.38h1.52V9.9H6.86ZM5.33 9.9h1.53v1.53H5.33ZM3.81 22.09h1.52v1.53H3.81Zm0-10.66h1.52v1.52H3.81Zm0-10.67v1.52H2.29v1.53h1.52v1.52h1.52V3.81h1.53V2.28H5.33V.76zM2.29 23.62h1.52v1.52H2.29Zm0-3.05h1.52v1.52H2.29Zm0-7.62h1.52V16H2.29ZM.76 22.09h1.53v1.53H.76Z"/>'},
  gear:{c:'#cbd5e1',p:'<path d="M29.715 14.48v3.05h-1.52v1.52h3.04v-6.1h-3.04v1.53zm-3.05 9.14h1.53v1.52h-1.53Zm0-4.57h1.53v3.05h-1.53Zm0-9.14h1.53v3.04h-1.53Zm0-3.05h1.53v1.52h-1.53Zm-1.52 18.28h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm0-13.72h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm-1.53 21.33h1.53v1.52h-1.53Zm0-13.72h1.53v6.1h-1.53Zm0-9.14h1.53v1.53h-1.53Zm-1.52 21.33h1.52v1.53h-1.52Zm0-6.09h1.52v3.05h-1.52Zm0-9.14h1.52v3.04h-1.52Zm0-4.57h1.52v1.52h-1.52Zm-3.05 21.33h3.05v1.52h-3.05Zm0-4.57h3.05v1.52h-3.05Zm0-13.72h3.05v1.53h-3.05Zm0-4.57h3.05v1.53h-3.05Zm-1.52 25.91h-3.05v-1.53h-1.52v3.05h6.09v-3.05h-1.52zm-4.57-6.1h6.09v1.52h-6.09Zm1.52-4.57h3.05v-1.52h1.52v-3.05h-1.52v-1.53h-3.05v1.53h-1.52v3.05h1.52zm-1.52-12.19h6.09v1.52h-6.09Zm1.52-4.57h3.05v1.52h1.52V.76h-6.09v3.05h1.52zm-4.57 24.38h3.05v1.52h-3.05Zm0-4.57h3.05v1.52h-3.05Zm0-13.72h3.05v1.53h-3.05Zm0-4.57h3.05v1.53h-3.05Zm-1.52 21.33h1.52v1.53h-1.52Zm0-6.09h1.52v3.05h-1.52Zm0-9.14h1.52v3.04h-1.52Zm0-4.57h1.52v1.52h-1.52Zm-1.53 21.33h1.53v1.52h-1.53Zm0-13.72h1.53v6.1h-1.53Zm0-9.14h1.53v1.53h-1.53Zm-1.52 21.33h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm0-13.72h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm-1.52 18.28h1.52v1.52h-1.52Zm0-4.57h1.52v3.05h-1.52Zm0-9.14h1.52v3.04h-1.52Zm0-3.05h1.52v1.52h-1.52Zm0 10.67h-1.53v-3.05h1.53v-1.53H.765v6.1h3.05z"/>'},
  star:{c:'#fbbf24',v:24,p:'<path d="M23 8v2h-1v1h-1v1h-1v1h-1v1h-1v5h1v4h-2v-1h-2v-1h-2v-1h-2v1H9v1H7v1H5v-4h1v-5H5v-1H4v-1H3v-1H2v-1H1V8h7V6h1V4h1V2h1V1h2v1h1v2h1v2h1v2z"/>'},
  starOff:{c:'#3c4b7a',v:24,p:'<path d="M16 8V6h-1V4h-1V2h-1V1h-2v1h-1v2H9v2H8v2H1v2h1v1h1v1h1v1h1v1h1v5H5v4h2v-1h2v-1h2v-1h2v1h2v1h2v1h2v-4h-1v-5h1v-1h1v-1h1v-1h1v-1h1V8zm4 3h-1v1h-1v1h-1v1h-1v5h1v1h-2v-1h-2v-1h-2v1H9v1H7v-1h1v-5H7v-1H6v-1H5v-1H4v-1h4V9h1V8h1V6h1V4h2v2h1v2h1v1h1v1h4z"/>'},
  moon:{c:'#38bdf8',p:'<path d="M29.71 11.43h-1.52v1.52h-1.52v1.53h1.52V16h1.52v-1.52h1.53v-1.53h-1.53zM28.19 22.1h1.52v1.52h-1.52ZM26.67.76v1.53h-1.53v1.52h1.53v1.52h1.52V3.81h1.52V2.29h-1.52V.76zm-1.53 7.62h1.53v1.53h-1.53Zm0 18.29h-1.52v1.52h-1.53v1.53h1.53v1.52h1.52v-1.52h1.53v-1.53h-1.53zm-1.52-7.62h1.52v1.52h-1.52Zm-1.53 3.05h-9.14v1.52h7.62v1.52h1.52zM12.95 8.38v1.53h9.14V6.86h-1.52v1.52zm4.57 16.76h3.05v1.53h-3.05Zm1.53-6.09v-1.52h1.52V16h-1.52v-1.52h-1.53V16H16v1.53h1.52v1.52zM17.52 5.33h3.05v1.53h-3.05ZM9.9 26.67h7.62v1.52H9.9Zm1.53-6.1h1.52v1.53h-1.52Zm0-10.66h1.52v1.52h-1.52ZM9.9 3.81h7.62v1.52H9.9Zm0 7.62h1.53v9.14H9.9ZM6.86 25.14H9.9v1.53H6.86Zm0-19.81H9.9v1.53H6.86ZM5.33 23.62h1.53v1.52H5.33Zm0-16.76h1.53v1.52H5.33ZM3.81 20.57h1.52v3.05H3.81Zm0-12.19h1.52v3.05H3.81ZM2.29 29.72h1.52v1.52H2.29Zm0-18.29h1.52v9.14H2.29ZM.76 3.81h1.53v1.52H.76Z"/>'},
  bank:{c:'#fbbf24',p:'<path d="M30.48 19.045h-1.53V16h-1.52v3.05h-4.57v1.52h-1.53v6.1h1.53v1.52h1.52v1.53h1.53v-1.53h3.04v-1.52h1.53v-1.52H32v-4.58h-1.52Zm-4.57 6.1h-1.53V22.1h1.53Zm3.04 0h-1.52V22.1h1.52Zm-3.04-10.67h1.52v1.52h-1.52Z"/><path d="M24.38 15.995h1.53v1.53h-1.53Zm0-4.57h1.53v3.05h-1.53Zm-3.05-1.52h3.05v1.52h-3.05Zm1.53-6.1h1.52v1.53h-1.52Zm-1.53 25.91h3.05v1.52h-3.05Zm-9.14-1.53h9.14v1.53h-9.14Zm7.62-12.19h1.52v1.53h-1.52Zm-1.52-7.62h1.52v1.53h-1.52Zm1.52-4.57h1.52v-1.52h-1.52V.765h-1.52v1.52h-1.53v1.52h1.53v1.53h1.52zm1.52 10.67v-3.05h-1.52v1.53h-1.52v-1.53h-1.53v3.05zm-7.62-4.57h3.05v1.52h-3.05Zm1.53-4.57h1.52v1.52h-1.52Zm-3.05-1.53h1.52v4.57h-1.52Zm1.52 10.67v-3.05h-1.52v1.53H9.14v1.52zm-3.04-6.1h1.52v1.53h-1.52Zm0-6.09h1.52v1.52h-1.52Zm-1.53 27.43h3.05v1.52H9.14Zm-1.52-3.05h1.52v3.05H7.62Zm0-12.19h1.52v1.52H7.62ZM6.1 9.905h4.57v1.52H6.1Zm0-6.1h4.57v4.57H6.1Zm0-3.04h4.57v1.52H6.1Zm0 24.38h1.52v1.52H6.1Zm0-9.15h1.52v1.53H6.1Zm-1.53 1.53H6.1v7.62H4.57Zm0-9.15H6.1v1.53H4.57Zm0-6.09H6.1v1.52H4.57Zm-1.52 10.67h1.52v1.52H3.05Zm0-9.15h1.52v4.57H3.05Zm-1.53 10.67h1.53v1.52H1.52Zm0-3.05h1.53v1.53H1.52Zm0-10.66h1.53v1.52H1.52ZM0 12.955h1.52v1.52H0Zm0-6.1h1.52v1.52H0Z"/>'},
  flag:{c:'#ff5c77',p:'<path d="M29.715 21.335h1.52v1.52h-1.52Zm0-15.24h1.52v1.52h-1.52Zm-1.52 12.19h1.52v3.05h-1.52Zm0-10.67h1.52v3.05h-1.52Z"/><path d="M19.045 22.855V6.095h10.67v-1.52h-10.67v-1.53h-1.52v16.76H2.285V3.045H.765v27.43h1.52v-9.14h12.19v1.52h1.53v1.52h13.71v-1.52z"/><path d="M26.665 15.235h1.53v3.05h-1.53Zm0-4.57h1.53v3.05h-1.53Zm-1.52 3.05h1.52v1.52h-1.52ZM2.285 1.525h15.24v1.52H2.285Z"/>'},
  gps:{c:'#ff5c77',p:'<path d="M25.905 7.61h1.52v7.62h-1.52Zm-1.52 7.62h1.52v4.57h-1.52Zm0-10.66h1.52v3.04h-1.52Zm-1.53 15.23h1.53v3.05h-1.53Zm0-16.76h1.53v1.53h-1.53Zm-1.52 19.81h1.52v3.05h-1.52Zm0-10.66h-1.52V9.14h-1.53V7.61h-1.52V6.09h1.52V4.57h-4.57v1.52h-1.52v1.52h-1.53v1.53h-1.52v4.57h1.52v1.52h1.53v1.53h1.52v1.52h4.57v-1.52h1.53v-1.53h1.52v-1.52h1.52V9.14h-1.52zm-1.52 13.71h1.52v1.52h-1.52Z"/><path d="M19.815 7.61h1.52v1.53h-1.52Zm0-6.09h3.04v1.52h-3.04Zm-1.53 25.9h1.53v1.53h-1.53Zm0-21.33h1.53v1.52h-1.53Zm-1.52 22.86h1.52v1.52h-1.52Zm-1.53 1.52h1.53V32h-1.53Zm-1.52-1.52h1.52v1.52h-1.52ZM12.195 0h7.62v1.52h-7.62Zm0 27.42h1.52v1.53h-1.52Zm-1.53-1.52h1.53v1.52h-1.53ZM9.145 1.52h3.05v1.52h-3.05Zm0 21.33h1.52v3.05h-1.52Zm-1.53-3.05h1.53v3.05h-1.53Zm0-16.76h1.53v1.53h-1.53Zm-1.52 12.19h1.52v4.57h-1.52Zm0-10.66h1.52v3.04h-1.52Zm-1.52 3.04h1.52v7.62h-1.52Z"/>'},
  cal:{c:'#f4f1ea',p:'<path d="M2.29 9.14h27.42v21.34h1.53V4.57h-1.53V3.05h-4.57V6.1h-1.52V3.05H8.38V6.1H6.86V3.05H2.29v1.52H.76v25.91h1.53zm0 21.34h27.42V32H2.29ZM23.62 0h1.52v3.05h-1.52Z"/><path d="M17.52 15.24v6.09h4.57v3.05h-4.57v1.52h6.1v-6.09h-4.57v-3.05h4.57v-1.52zm-4.57 0h-1.52v1.52H8.38v1.53h3.05v6.09H8.38v1.52H16v-1.52h-3.05zM6.86 0h1.52v3.05H6.86Z"/>'},
  cloud:{c:'#38bdf8',v:24,p:'<path d="M3 16h1v3H3zm2 3h1v3H5zm2-2h1v3H7zm2 2h1v3H9zm4 1h1v3h-1zm-2-3h1v3h-1zm6 3h1v3h-1zm-2-3h1v3h-1zm6 2h1v3h-1zm2-11v5h-1v1h-1v1h-2v1H5v-1H3v-1H2v-1H1V8h1V7h3V4h1V3h1V2h1V1h5v1h1v2h1V3h3v1h1v1h1v2h2v1zm-4 9h1v3h-1z"/>'},
  trophy:{c:'#fbbf24',p:'<path d="M29.715 5.34h1.52v7.61h-1.52Zm-3.05 0h3.05V3.81h-3.05V2.29h-1.52v15.24h1.52v-3.05h3.05v-1.53h-3.05zm-3.05 12.19h1.53v1.52h-1.53Zm-1.52 1.52h1.52v1.52h-1.52ZM9.905 29.72v-1.53h-1.52v1.53h-1.53v1.52h18.29v-1.52h-1.53v-1.53h-1.52v1.53z"/><path d="M19.045 26.67h3.05v1.52h-3.05Zm0-6.1h3.05v1.53h-3.05Zm-1.52-12.19V5.34h-3.05v3.04h-4.57v1.53h1.52v1.52h1.53v1.52h-1.53V16h3.05v-1.52h3.05V16h3.05v-3.05h-1.53v-1.52h1.53V9.91h1.52V8.38zm0 13.72h1.52v4.57h-1.52Zm-4.57 0h1.52v4.57h-1.52Zm-3.05 4.57h3.05v1.52h-3.05Zm0-6.1h3.05v1.53h-3.05Zm-1.52-1.52h1.52v1.52h-1.52ZM6.855.76h18.29v1.53H6.855Zm0 16.77h1.53v1.52h-1.53Zm0-15.24h-1.52v1.52h-3.05v1.53h3.05v7.61h-3.05v1.53h3.05v3.05h1.52zM.765 5.34h1.52v7.61H.765Z"/>'},
  back:{c:'#f4f1ea',v:24,p:'<path d="M1 13v-2h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1V1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1h15v4H8v1h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v-1h-1v-1H9v-1H8v-1H7v-1H6v-1H5v-1H4v-1H3v-1H2v-1z"/>'},
  check:{c:'#4ade80',v:24,p:'<path d="M23 5v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H8v-1H7v-1H6v-1H5v-1H4v-1H3v-1H2v-1H1v-1h1v-1h1V9h1v1h1v1h1v1h1v1h1v1h2v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h1V3h1v1h1v1z"/>'},
  warn:{c:'#fbbf24',p:'<path d="M30.48 27.43H32v3.05h-1.52Zm-1.53-3.05h1.53v3.05h-1.53Zm-27.43 6.1h28.96V32H1.52Zm25.91-9.15h1.52v3.05h-1.52Zm-1.53-3.04h1.53v3.04H25.9Zm-1.52-3.05h1.52v3.05h-1.52Zm-1.52-3.05h1.52v3.05h-1.52Zm-1.53-3.05h1.53v3.05h-1.53Zm-1.52-3.05h1.52v3.05h-1.52Zm-1.52-3.04h1.52v3.04h-1.52Zm0 18.28h-4.58v1.53h-1.52v4.57h1.52v1.52h4.58v-1.52h1.52v-4.57h-1.52zm0-12.19h-4.58v1.53h-1.52v6.09h1.52v3.05h4.58v-3.05h1.52v-6.09h-1.52Zm0 6.1h-1.53v-3.05h-1.52v-1.52h1.52v1.52h1.53ZM16.76 1.52h1.53v1.53h-1.53ZM15.24 0h1.52v1.52h-1.52Zm-1.53 1.52h1.53v1.53h-1.53Zm-1.52 1.53h1.52v3.04h-1.52Zm-1.52 3.04h1.52v3.05h-1.52ZM9.14 9.14h1.53v3.05H9.14Zm-1.52 3.05h1.52v3.05H7.62Zm-1.53 3.05h1.53v3.05H6.09Zm-1.52 3.05h1.52v3.04H4.57Zm-1.52 3.04h1.52v3.05H3.05Zm-1.53 3.05h1.53v3.05H1.52ZM0 27.43h1.52v3.05H0Z"/>'},
  skull:{c:'#f4f1ea',p:'<path d="M28.955 6.86h1.52v13.71h-1.52Zm-1.52 13.71h1.52v1.52h-1.52Zm0-15.24h1.52v1.53h-1.52Zm-1.53 16.76h1.53v1.53h-1.53Zm0-18.28h1.53v1.52h-1.53Zm-1.52 19.81h1.52v6.09h-1.52Zm0-10.67h-3.05v1.52h-1.52v3.05h1.52v1.53h3.05v-1.53h1.52v-3.05h-1.52zm-1.53-10.67h3.05v1.53h-3.05Zm-3.04 27.43h4.57v1.53h-4.57Zm-1.53-4.57h1.53v4.57h-1.53Zm-4.57 4.57h4.57v1.53h-4.57Zm0-9.14h4.57v1.52h-4.57Zm-1.52 4.57h1.52v4.57h-1.52ZM9.145.76h13.71v1.52H9.145Zm-1.52 28.95h4.57v1.53h-4.57Zm3.04-16.76h-3.04v1.52h-1.53v3.05h1.53v1.53h3.04v-1.53h1.53v-3.05h-1.53zM6.095 2.28h3.05v1.53h-3.05Zm0 21.34h1.53v6.09h-1.53Zm-1.52-1.53h1.52v1.53h-1.52Zm0-18.28h1.52v1.52h-1.52Zm-1.52 16.76h1.52v1.52h-1.52Zm0-15.24h1.52v1.53h-1.52Zm-1.53 1.53h1.53v13.71h-1.53Z"/>'},
  wrench:{c:'#cbd5e1',p:'<path d="M30.48 25.9h-1.53v1.53H32v-6.1h-1.52zm-1.53-6.09h1.53v1.52h-1.53Zm-1.52 4.57h1.52v1.52h-1.52Zm-4.57-1.52v4.57h1.52v1.52h1.53v1.53h-4.57V32h6.09v-4.57h-1.52v-3.05h1.52v-1.52zm-3.05 6.09h1.53v1.53h-1.53Zm0-9.14h1.53v1.52h-1.53Zm-1.52 3.05h1.52v6.09h-1.52Zm0-4.58h1.52v1.53h-1.52Zm-1.53 3.05h1.53v1.53h-1.53Zm0-4.57h1.53v1.52h-1.53Zm-1.52 3.05h1.52v1.52h-1.52Zm0-4.57h1.52v1.52h-1.52Zm-1.52 3.04h1.52v1.53h-1.52Zm0-4.57h1.52v1.53h-1.52Zm-1.53 3.05h1.53v1.52h-1.53Zm0-4.57h1.53v1.52h-1.53Zm-1.52 3.05h1.52v1.52h-1.52Zm0-4.57h1.52v1.52h-1.52Zm-1.52 3.04h1.52v1.53H9.15Zm-6.1-1.52h6.1v1.52h-6.1ZM6.1 3.05h1.52v1.52H6.1Z"/><path d="M10.67 1.52v1.53h1.52v6.09h1.53v1.53h1.52v1.52h1.52v1.52h1.53v1.53h1.52v1.52h1.53v1.52h1.52v1.53h6.09v-1.53h-4.57v-1.52h-1.52v-1.52h-1.52v-1.53h-1.53v-1.52h-1.52v-1.52h-1.53V9.14h-1.52V3.05h-1.52V1.52h-1.53V0H4.57v3.05H6.1V1.52zm-9.14 9.15h1.52v1.52H1.53Z"/><path d="M1.53 6.09h1.52v1.53h1.52v1.52h4.58V4.57H7.62v3.05H6.1V6.09H4.57V4.57H0v6.1h1.53z"/>'},
  sound:{c:'#38bdf8',p:'<path d="M30.47 9.905H32v12.19h-1.53Zm-1.52 12.19h1.52v1.52h-1.52Zm0-13.72h1.52v1.53h-1.52Zm-1.52 15.24h1.52v1.52h-1.52Zm0-10.67h1.52v6.1h-1.52Zm0-6.09h1.52v1.52h-1.52Zm-1.53 12.19h1.53v1.52H25.9Zm0-7.62h1.53v1.52H25.9Zm-1.52 3.05h1.52v3.05h-1.52Zm-3.05-9.14h1.52v21.33h-1.52Zm-1.52 21.33h1.52v1.52h-1.52Zm0-22.86h1.52v1.53h-1.52Zm-4.57 24.38h4.57v1.53h-4.57Zm1.52-6.09h1.52v1.52h-1.52Zm0-13.72h1.52v1.53h-1.52Zm-1.52-6.09h4.57v1.52h-4.57Zm0 7.62h1.52v12.19h-1.52Zm-1.53 16.76h1.53v1.52h-1.53Zm0-22.86h1.53v1.53h-1.53Zm-1.52 21.33h1.52v1.53h-1.52Zm0-19.8h1.52v1.52h-1.52Zm-1.53 18.28h1.53v1.52h-1.53Zm0-16.76h1.53v1.52h-1.53Zm-1.52 15.24h1.52v1.52H9.14Zm0-13.72h1.52v1.53H9.14Zm-1.52 12.19h1.52v1.53H7.62Zm0-10.66h1.52v1.52H7.62Zm0 1.52h-6.1v1.52H0v6.1h1.52v1.52h6.1Zm-3.05 3.05H3.05v3.05H1.52v-3.05h1.53v-1.53h1.52Z"/>'},
  mute:{c:'#ff5c77',v:24,p:'<path d="M14 2v20h-3v-1h-1v-1H9v-1H8v-1H7v-1H6v-1H1V8h5V7h1V6h1V5h1V4h1V3h1V2zm8 6v2h-1v1h-1v2h1v1h1v2h-2v-1h-1v-1h-1v1h-1v1h-2v-2h1v-1h1v-2h-1v-1h-1V8h2v1h1v1h1V9h1V8z"/>'},
  pause:{c:'#fbbf24',v:24,p:'<path d="M23 2v20h-1v1h-7v-1h-1V2h1V1h7v1zM9 2h1v20H9v1H2v-1H1V2h1V1h7z"/>'},
  heart:{c:'#ff5c77',p:'<path d="M30.47 8.38H32V16h-1.53ZM28.95 16h1.52v3.05h-1.52Zm0-9.14h1.52v1.52h-1.52Zm-1.52 12.19h1.52v1.52h-1.52Zm0-9.15h1.52v3.05h-1.52Zm0-4.57h1.52v1.53h-1.52ZM25.9 8.38h1.53V9.9H25.9Zm-1.52 12.19h3.05v1.52h-3.05ZM22.85 6.86h3.05v1.52h-3.05Zm-1.52 15.23h3.05v1.53h-3.05ZM19.81 3.81h7.62v1.52h-7.62Zm-1.53 19.81h3.05v1.52h-3.05Zm0-18.29h1.53v1.53h-1.53Zm-1.52 19.81h1.52v1.52h-1.52Zm0-18.28h1.52v1.52h-1.52Zm-1.52 19.8h1.52v1.53h-1.52Zm0-18.28h1.52V9.9h-1.52Zm-1.53 16.76h1.53v1.52h-1.53Zm0-18.28h1.53v1.52h-1.53Zm-3.05 16.76h3.05v1.52h-3.05Zm1.53-18.29h1.52v1.53h-1.52ZM7.62 22.09h3.04v1.53H7.62Zm-3.05-1.52h3.05v1.52H4.57Zm0-16.76h7.62v1.52H4.57ZM3.05 19.05h1.52v1.52H3.05Zm0-13.72h1.52v1.53H3.05ZM1.52 16h1.53v3.05H1.52Zm0-9.14h1.53v1.52H1.52ZM0 8.38h1.52V16H0Z"/>'},
  house:{c:'#fb923c',p:'<path d="M6.855 13.71v-1.52h1.53v-1.52h1.52V9.14h1.52V7.62h1.53V6.1h1.52V4.57h3.05V6.1h1.52v1.52h1.53v1.52h1.52v1.53h1.52v1.52h1.53v1.52h1.52v16.77h1.53V16.76h1.52v-1.52h1.52v-1.53h-1.52v-1.52h-1.52v-1.52h-1.53V9.14h-1.52V7.62h-1.53V6.1h-1.52V4.57h-1.52V3.05h-1.53V1.52h-1.52V0h-3.05v1.52h-1.52v1.53h-1.53v1.52h-1.52V6.1h-1.52v1.52h-1.53v1.52h-1.52v1.53h-1.52v1.52h-1.53v1.52H.765v1.53h1.52v1.52h1.53v13.72h1.52V13.71z"/><path d="M26.665 32v-1.52h-6.09V18.29h-1.53v12.19h-6.09V18.29h-1.53v12.19h-6.09V32z"/><path d="M22.095 19.81h3.05v3.05h-3.05Zm-4.57-10.67h1.52v3.05h-1.52Zm-3.05-1.52h3.05v1.52h-3.05Zm0 15.24h1.53v1.52h-1.53Zm-1.52-6.1h6.09v1.53h-6.09Zm1.52-4.57h3.05v1.52h-3.05Z"/><path d="M12.955 9.14h1.52v3.05h-1.52Zm-6.1 10.67h3.05v3.05h-3.05Z"/>'},
  beer:{c:'#fbbf24',v:22,p:'<path d="M9 15H7V8h2m3 7h-2V8h2m3 11H4V3h11v4h3v1h1v8h-1v1h-3m2-2V9h-2v6m-2 2V6H6v11Z"/>'},
  dice:{c:'#f4f1ea',p:'<path d="M17.525 31.24v-1.52h3.04v-1.53h3.05v-1.52h3.05v-1.53h1.52v-1.52h1.53V8.38h-1.53V6.86h-1.52v1.52h-3.05v1.53h-3.05v1.52h-3.04v1.52h-3.05v1.53H16v15.24h-1.52v1.52Zm6.09-18.29h3.05v1.53h-3.05Zm-4.57 9.15H22.1v3.04h-3.05Zm4.57-16.76h3.05v1.52h-3.05Zm-3.05-1.53h3.05v1.53h-3.05Zm-3.04-1.52h3.04v1.52h-3.04Zm-3.05 4.57h3.05v3.05h-3.05Zm0-6.1h3.05v1.53h-3.05Zm-3.05 27.43h3.05v1.53h-3.05Z"/><path d="M11.425 11.43h3.05v1.52h-3.05Zm0-9.14h3.05v1.52h-3.05Zm0 19.81h3.05v3.04h-3.05Zm0-6.1h3.05v3.05h-3.05Zm-3.05 10.67h3.05v1.52h-3.05Zm0-16.76h3.05v1.52h-3.05Zm0-6.1h3.05v1.53h-3.05Zm-3.04 21.33h3.04v1.53h-3.04Zm0-16.76h3.04v1.53h-3.04Zm0-3.04h3.04v1.52h-3.04Zm0 13.71h3.04v3.05h-3.04Zm0-6.1h3.04V16h-3.04Zm-1.53 10.67h1.53v1.52h-1.53Zm0-16.76h1.53v1.52h-1.53Zm-1.52 1.52h1.52v15.24h-1.52Z"/>'},
  ticket:{c:'#fbbf24',p:'<path d="M30.47 24.38H32v6.1h-1.53Zm0-12.19H32v6.1h-1.53Zm-1.52 10.67h1.52v1.52h-1.52Zm0-4.57h1.52v1.52h-1.52Zm-4.57 12.19V25.9h-1.53v4.58H1.52V32h28.95v-1.52zm3.04-10.67h1.53v3.05h-1.53ZM25.9 3.05h1.52V6.1H25.9ZM24.38 6.1h1.52v3.04h-1.52Zm0-4.58h1.52v1.53h-1.52Zm-1.53 18.29h1.53v3.05h-1.53ZM21.33 0h3.05v1.52h-3.05Zm-3.05 1.52h3.05v1.53h-3.05Zm1.52 15.24H7.61v1.53h6.1v1.52h-1.52v1.52h-1.53v1.53H9.14v1.52H7.61v1.52H19.8v-1.52h1.53v-6.09H19.8zM18.28 6.1h1.52v3.04h-1.52Zm-1.52 0h1.52V3.05h-3.05v1.52h1.53zm-4.57-1.53h3.04V6.1h-3.04ZM9.14 6.1h3.05v1.52H9.14ZM6.09 7.62h3.05v1.52H6.09Zm0 10.67h1.52v6.09H6.09Zm-3.05 1.52h1.53v3.05H3.04Z"/><path d="M22.85 12.19v4.57h1.53v-4.57h6.09v-1.52h-3.05V9.14H25.9v1.53h-4.57V9.14H19.8v1.53h-3.04V7.62h-3.05v1.52h-3.05v1.53H6.09V9.14H3.04v1.53H1.52v1.52zM1.52 22.86h1.52v1.52H1.52Zm0-4.57h1.52v1.52H1.52ZM0 24.38h1.52v6.1H0Zm0-12.19h1.52v6.1H0Z"/>'},
  pill:{c:'#ff5c77',p:'<path d="M30.48 18.29H32v6.09h-1.52Zm-1.52-3.05h1.52v3.05h-1.52Zm0 7.62h-1.53v-1.52h-1.52v-1.53h-1.52v-1.52h-1.53v-1.52h-1.52v-1.53h-1.53v-1.52h-1.52v-1.53h-3.05v1.53h-1.52v1.52h3.05v1.53h1.52v1.52h1.52v1.52h1.53v1.53h1.52v1.52h1.53v1.52h1.52v1.53h1.52v3.05h1.53v-1.53h1.52v-3.05h-1.52zm-1.53-9.14h1.53v1.52h-1.53Z"/><path d="M21.34 28.96v-1.53h-3.05v-1.52h-1.52v-1.53h-1.53v-3.04h-1.52v-6.1H12.2v3.05h-1.53v6.09h1.53v3.05h1.52v1.53h1.52v1.52h3.05V32h6.1v-1.52h3.04v-1.52zm3.05-16.77h3.04v1.53h-3.04Zm-6.1-1.52h6.1v1.52h-6.1ZM3.05 30.48h10.67V32H3.05Zm4.57-13.71h1.53v9.14H7.62Zm-3.04 6.09H6.1v1.52H4.58ZM6.1 7.62h10.67v1.53h1.52V7.62h1.52V6.1h1.53V1.53h-1.53V0H3.05v1.53H1.53V6.1h1.52v1.52h1.53v3.05H6.1Zm10.67-6.09h1.52V6.1h-1.52Zm-3.05 0h1.52V6.1h-1.52Zm-3.05 0h1.53V6.1h-1.53Zm-3.05 0h1.53V6.1H7.62Zm-3.04 0H6.1V6.1H4.58Zm-1.53 9.14h1.53v1.52H3.05ZM1.53 28.96h1.52v1.52H1.53Z"/><path d="M1.53 27.43h6.09v-1.52H1.53v-3.05h3.05v-1.52H1.53v-1.53h3.05v-1.52H1.53v-1.52h6.09v-1.53H1.53v-1.52H0v15.24h1.53zm0-15.24h1.52v1.53H1.53Z"/>'},
  chart:{c:'#4ade80',p:'<path d="M30.48 21.34h-1.52v1.52h1.52v1.52H32v-4.57h-1.52zm-1.52 3.04h1.52v1.53h-1.52Zm0-6.09h1.52v1.52h-1.52Zm-6.1 4.57h6.1v1.52h-6.1Zm0-6.1h6.1v1.53h-6.1Zm0 9.15h6.1v1.52h-6.1Zm-1.52-7.62h1.52v1.52h-1.52Zm-1.53 4.57h-1.52v1.52h1.52v1.53h-1.52v1.52h1.52v1.52h1.53v-7.61h-1.53zm-1.52 6.09h1.52v1.53h-1.52Zm0-9.14h1.52v1.53h-1.52Zm-7.62 10.67h7.62V32h-7.62Zm0-3.05h7.62v1.52h-7.62Zm0-3.05h7.62v1.53h-7.62Zm0-6.09h7.62v1.52h-7.62Zm0-3.05v1.52h3.05v-3.04h-1.53v1.52zm0-3.05h1.52v1.53h-1.52ZM9.15 28.95h1.52v1.53H9.15Z"/><path d="M10.67 27.43v-1.52H9.15v-1.53h1.52v-1.52H9.15v-1.52H7.62v7.61h1.53v-1.52zm-1.52-7.62h1.52v1.53H9.15Zm-6.1-3.05h7.62v1.53H3.05Zm25.91-7.62V0h-9.15v1.53h1.53v1.52h1.52v1.52h-1.52V6.1h-3.05V4.57h-1.52V3.05h-1.53V1.53h-3.05v1.52h-1.52v1.52H9.15V6.1H7.62v1.52H6.1v1.52h3.05V7.62h1.52V6.1h1.52V4.57h3.05V6.1h1.53v1.52h1.52v1.52h3.05V7.62h1.52V6.1h3.05v1.52h1.52v1.52zM3.05 10.67h7.62v1.52H3.05Zm0 16.76H6.1v1.52H3.05Zm0-4.57H6.1v1.52H3.05Zm0-3.05H6.1v1.53H3.05Zm-1.52 6.1h1.52v1.52H1.53Zm0-13.72h1.52v1.53H1.53Z"/><path d="M1.53 16.76h1.52v-1.52H1.53v-1.52H0v12.19h1.53v-3.05h1.52v-1.52H1.53v-1.53h1.52v-1.52H1.53z"/>'},
  gold:{c:'#fbbf24',p:'<path d="M30.47 9.91h-1.52V8.38h-1.52V6.86h-7.62v1.52h-1.53v1.53h-1.52V16H3.04v-1.52H1.52V16H0v12.19h1.52v-7.62h6.1v9.15H3.04v1.52h25.91v-1.52h-4.57v-9.15h6.09v7.62H32V16h-1.53Zm-10.66 1.52h1.52V9.91h1.52V8.38h1.53v1.53h1.52v1.52h-4.57v1.52h4.57v1.53h1.53V16H25.9v-1.52h-4.57v-1.53h-1.52ZM1.52 19.05v-1.52h10.67v1.52Zm21.33 10.67H9.14v-9.15h3.05v1.53h1.52v-4.57h1.53v3.04h1.52v-3.04h1.52v4.57h1.53v-1.53h3.04Zm7.62-10.67H19.81v-1.52h10.66Z"/><path d="M28.95 28.19h1.52v1.53h-1.52Zm0-25.9h1.52v1.52h-1.52Zm-1.52 1.52h1.52v1.53h-1.52ZM22.85.76h1.53v4.58h-1.53Zm-4.57 3.05h1.53v1.53h-1.53Zm-1.52-1.52h1.52v1.52h-1.52ZM13.71 22.1h4.57v1.52h-4.57Zm0-9.15h1.53v1.53h-1.53Z"/><path d="M3.04 12.95h1.53v1.53h7.62v-1.53h1.52v-1.52h1.53V8.38h3.04V6.86h-3.04V3.81h-1.53V2.29h-1.52V.76H4.57v1.53H3.04v1.52H1.52v7.62h1.52Zm1.53-7.61h1.52V3.81h1.53V2.29h1.52v1.52h1.52v1.53H6.09v1.52h4.57v1.52h1.53v1.53h-1.53v1.52H9.14v1.52H7.62v-1.52H6.09V9.91h4.57V8.38H6.09V6.86H4.57ZM1.52 28.19h1.52v1.53H1.52ZM0 11.43h1.52v3.05H0Z"/>'},
  shop:{c:'#fb923c',p:'<path d="M30.47 12.19H25.9V9.14h4.57V6.1h-1.52v1.52H25.9V6.1h-1.52v1.52H19.8V4.57h-1.52v3.05h-4.57V4.57h-1.52v3.05H7.61V6.1H6.09v1.52H3.04V6.1H1.52v3.04h4.57v3.05H1.52V9.14H0v4.58h1.52v16.76H0V32h32v-1.52h-1.53V13.72H32V9.14h-1.53ZM19.8 9.14h4.58v3.05H19.8Zm-6.09 0h4.57v3.05h-4.57Zm-6.1 0h4.58v3.05H7.61Zm21.34 21.34H15.23V16.76h-1.52v13.72H6.09V16.76H4.57v13.72H3.04V13.72h25.91Z"/><path d="M27.42 4.57h1.53V6.1h-1.53Zm0 12.19H25.9v3.05h-3.05v-3.05h3.05v-1.52h-7.62v1.52h3.05v3.05h-3.05v-3.05h-1.52v9.15h10.66Zm-6.09 7.62h-3.05v-3.05h3.05Zm4.57 0h-3.05v-3.05h3.05Zm0-21.33h1.52v1.52H25.9Zm-3.05 1.52h1.53V6.1h-1.53ZM6.09 15.24h7.62v1.52H6.09Zm1.52 6.09h1.53v3.05H7.61Zm0-16.76h1.53V6.1H7.61Z"/><path d="M9.14 4.57h1.52V3.05h3.05v1.52h1.52V3.05h1.53v1.52h1.52V3.05h3.05v1.52h1.52V3.05h3.05V0H6.09v3.05h3.05zM4.57 3.05h1.52v1.52H4.57ZM3.04 4.57h1.53V6.1H3.04Z"/>'},
  phone:{c:'#38bdf8',p:'<path d="M27.425 12.19h1.53v7.62h-1.53Zm-1.52 7.62h1.52v1.52h-1.52Zm0-9.15h1.52v1.53h-1.52Zm-1.53 10.67h1.53v1.53h-1.53Zm0-12.19h1.53v1.52h-1.53Zm-1.52 19.81H4.575V3.05h4.57v1.52h9.14V3.05h4.57v3.04h1.52V1.52h-1.52V0H4.575v1.52h-1.53v28.95h1.53V32h18.28v-1.53h1.52V25.9h-1.52Zm-9.14-27.43h3.05v1.53h-3.05Zm-3.05 0h1.52v1.53h-1.52Z"/><path d="M22.855 16.76h1.52v1.52h-1.52Zm-6.09 6.1h7.61v1.52h-7.61Zm1.52-7.62h4.57v1.52h-4.57Zm0 3.04v1.53h1.52v1.52h1.53v-1.52h1.52v-1.53zm4.57-4.57v-1.52h-1.52v-1.53h-1.53v1.53h-1.52v1.52zm-6.09-6.09h7.61v1.52h-7.61Zm0 6.09h1.52v1.53h-1.52Zm-1.53 7.62h1.53v1.53h-1.53Zm0-12.19h1.53v1.52h-1.53Zm-1.52 10.67h1.52v1.52h-1.52Zm0-9.15h1.52v1.53h-1.52Zm-1.53 1.53h1.53v7.62h-1.53Z"/>'},
  bag:{c:'#fbbf24',p:'<path d="M27.425 18.29h1.53v7.62h-1.53Zm-1.52 7.62h1.52v3.04h-1.52Zm0-10.67h1.52v3.05h-1.52Zm-1.52-1.52h1.52v1.52h-1.52Zm-1.53 15.23h3.05v1.53h-3.05Zm0-16.76h1.53v1.53h-1.53Zm0-7.62h1.53V0h-3.05v1.52h1.52zm-1.52 6.1h1.52v1.52h-1.52Zm0-6.1h1.52V6.1h-1.52ZM9.145 30.48h13.71V32H9.145Zm3.04-16.76v1.52h-1.52v1.52h-1.52v7.62h1.52v1.53h1.52v1.52h7.62v-1.52h1.53v-1.53h1.52v-7.62h-1.52v-1.52h-1.53v-1.52Zm7.62 9.14h-1.52v1.52h-1.52v1.53h-1.53v-1.53h-1.52v-1.52h4.57v-1.53h-4.57v-1.52h-1.53v-1.52h1.53v-1.53h1.52v-1.52h1.53v1.52h1.52v1.53h-4.57v1.52h4.57v1.52h1.52Zm0-13.72h1.53v1.53h-1.53Zm0-3.04h1.53v1.52h-1.53Zm0-4.58h1.53v1.53h-1.53Zm-1.52 1.53h1.52v1.52h-1.52Zm-1.52-1.53h1.52v1.53h-1.52ZM15.235 0h1.53v1.52h-1.53Zm-3.05 7.62h7.62v1.52h-7.62Zm1.53-6.1h1.52v1.53h-1.52Zm-1.53 1.53h1.53v1.52h-1.53Zm-1.52 6.09h1.52v1.53h-1.52Zm0-3.04h1.52v1.52h-1.52Zm0-4.58h1.52v1.53h-1.52Zm-1.52 9.15h1.52v1.52h-1.52Zm0-6.1h1.52V6.1h-1.52Zm-3.05 24.38h3.05v1.53h-3.05Zm1.52-16.76h1.53v1.53h-1.53Zm3.05-10.67V0h-3.05v4.57h1.53V1.52zm-4.57 12.2h1.52v1.52h-1.52Zm-1.52 12.19h1.52v3.04h-1.52Zm0-10.67h1.52v3.05h-1.52Zm-1.53 3.05h1.53v7.62h-1.53Z"/>'},
  shield:{c:'#38bdf8',p:'<path d="M27.43 4.57h1.52v16.76h-1.52ZM25.9 21.33h1.53v3.05H25.9Zm-1.52 3.05h1.52v1.52h-1.52Z"/><path d="M10.66 4.57H7.62V6.1H6.09v15.23h1.53v-6.09h7.62v12.19h-1.53v1.52h4.57v-1.52h3.05V25.9h1.52v-1.52h1.53v-3.05h1.52V6.1h-1.52v9.14h-7.62V4.57h4.57V3.05H10.66zm13.72-1.52h3.05v1.52h-3.05Z"/><path d="M22.85 25.9h1.53v1.53h-1.53Zm-1.52 1.53h1.52v1.52h-1.52Zm0-22.86h3.05V6.1h-3.05Zm0-3.05h3.05v1.53h-3.05Zm-3.05 27.43h3.05v1.53h-3.05Zm-4.57 1.53h4.57V32h-4.57Zm-3.05-1.53h3.05v1.53h-3.05Zm0-3.05h3.05v1.53h-3.05Zm0-25.9h10.67v1.52H10.66ZM9.14 27.43h1.52v1.52H9.14Zm0-3.05h1.52v1.52H9.14ZM7.62 1.52h3.04v1.53H7.62Zm0 24.38h1.52v1.53H7.62Zm0-4.57h1.52v3.05H7.62Zm-1.53 3.05h1.53v1.52H6.09ZM4.57 3.05h3.05v1.52H4.57Zm0 18.28h1.52v3.05H4.57ZM3.05 4.57h1.52v16.76H3.05Z"/>'},
  speed:{c:'#4ade80',v:24,p:'<path d="M19 13v-3h-1V9h-1V6h-1V4h-1V3h-1V2h-1V1h-2v1h1v2h-1v2h-1v1H9v1H8v1H7v1H6v3h1v2H6v-1H5v-2H4v2H3v3h1v2h1v1h1v1h1v1h1v1h8v-1h1v-1h1v-1h1v-2h1v-5zm-2 7h-1v1h-2v1h-4v-1H9v-4h1v-1h1v-1h1v-1h1v-3h-1v-1h-1V9h1v1h2v2h1v5h-1v2h1v-1h1v-1h1z"/>'},
  rest:{c:'#38bdf8',p:'<path d="M28.195 1.52h1.52v1.52h-1.52Zm-1.53 4.57h3.05v1.53h-3.05Zm0-3.05h1.53v1.53h-1.53ZM25.145 0h3.05v1.52h-3.05Zm0 4.57h1.52v1.52h-1.52Zm-3.05 3.05h1.52v1.52h-1.52Zm-1.52 4.57h3.04v1.52h-3.04Zm0-3.05h1.52v1.52h-1.52Zm-1.53-3.05h3.05v1.53h-3.05Zm0 4.57h1.53v1.53h-1.53Zm-4.57 4.57h1.53v9.15h-1.53Zm-1.52-1.52h1.52v1.52h-1.52Zm0-10.67h1.52v6.1h-1.52Z"/><path d="M12.955 18.28h-1.53v12.19h-1.52v-6.09h-1.52v6.09h-1.53V18.28h-1.52v6.1h-1.53v1.52h1.53V32h7.62v-6.1h1.52v-1.52h-1.52zm-1.53-6.09h1.53v1.52h-1.53Zm0-3.05h1.53v1.52h-1.53Zm0-7.62h1.53v1.52h-1.53Zm-4.57 9.14h4.57v1.53h-4.57Zm0-10.66h4.57v1.52h-4.57Zm-1.52 12.19h1.52v1.52h-1.52Zm0-3.05h1.52v1.52h-1.52Zm0-7.62h1.52v1.52h-1.52Zm-1.53 12.19h1.53v1.52h-1.53Zm0-10.67h1.53v6.1h-1.53Zm-1.52 12.19h1.52v9.15h-1.52Z"/>'},
  tabFam:{c:'#ff5c77',p:'<path d="M30.48 21.33H16.77v-1.52h-1.53v-3.05h-1.52v-3.05h-1.53v-3.04h-1.52V9.14h13.71V7.62H7.62v1.52H6.1V6.09h1.52V4.57H0v1.52h1.53v13.72H0v3.05h1.53V32h28.95v-9.14H32v-3.05h-1.52ZM3.05 6.09h1.52v7.62H3.05Zm10.67 24.39h-1.53v-7.62h-1.52v7.62H6.1v-3.05h1.52V25.9H6.1v-3.04H4.57v7.62H3.05V19.81h1.52v-3.05H6.1v-3.05h1.52v-1.52h1.53v1.52h1.52v3.05h1.52v3.05h1.53Zm15.24 0H15.24v-7.62h13.72Z"/><path d="M28.96 16.76h1.52v3.05h-1.52Zm0-13.71h1.52v1.52h-1.52Zm-1.53 10.66h1.53v3.05h-1.53Zm0-12.19h1.53v1.53h-1.53Zm-1.52 9.15h1.52v3.04h-1.52Zm0-6.1h3.05v1.52h-3.05ZM24.38 0h3.05v1.52h-3.05Zm3.05 24.38h-4.57v4.57h4.57Zm-1.52 3.05h-1.53V25.9h1.53ZM24.38 9.14h1.53v1.53h-1.53Zm0-6.09h1.53v1.52h-1.53Zm-4.57 15.23v1.53h6.1v-3.05h-1.53v1.52zm3.05-3.04h1.52v1.52h-1.52Zm0-13.72h1.52v1.53h-1.52Zm-1.52 22.86h-4.57v4.57h4.57Zm-1.53 3.05h-1.52V25.9h1.52Zm-1.52-10.67h1.52v1.52h-1.52Zm0-1.52h4.57v-1.53h-6.09v3.05h1.52zm0-13.72h1.52v3.05h-1.52ZM15.24 0h3.05v1.52h-3.05Zm-4.57 4.57h7.62v1.52h-7.62Zm3.05-3.05h1.52v1.53h-1.52ZM10.67 0h3.05v1.52h-3.05ZM6.1 21.33h4.57v1.53H6.1ZM9.15 1.52h1.52v3.05H9.15ZM6.1 0h1.52v1.52H6.1ZM3.05 1.52h1.52v1.53H3.05Z"/>'},
  tabFin:{c:'#4ade80',p:'<path d="M30.47 10.67h-1.52V9.14h-1.52v1.53h-3.05v1.52h1.52v12.19h-3.05v-4.57h-1.52v4.57h-1.52v-3.05h-1.53v3.05h-4.57v-3.05h-1.52v3.05h-1.53v-4.57H9.14v4.57H6.09V12.19h1.53v-1.52H4.57V9.14H3.04v1.53H1.52V7.62H0v4.57h1.52v15.24H0V32h32v-4.57h-1.53V12.19H32V7.62h-1.53Zm-3.04 1.52h1.52v12.19h-1.52Zm-24.39 0h1.53v12.19H3.04Zm0 13.72h25.91v1.52H3.04Zm27.43 4.57H1.52v-1.53h28.95ZM27.43 6.1h3.04v1.52h-3.04Z"/><path d="M24.38 7.62h3.05v1.52h-3.05Zm0-3.05h3.05V6.1h-3.05ZM21.33 6.1h3.05v1.52h-3.05Zm0-3.05h3.05v1.52h-3.05Zm-3.05 1.52h3.05V6.1h-3.05Zm0-3.05h3.05v1.53h-3.05ZM13.71 6.1v1.52h-1.52v1.52h-1.53v1.53H9.14v4.57h1.52v1.52h1.53v1.53h1.52v1.52h4.57v-1.52h1.53v-1.53h1.52v-1.52h1.52v-4.57h-1.52V9.14h-1.52V7.62h-1.53V6.1Zm4.57 3.04v1.53h-4.57v1.52h4.57v1.52h1.53v1.53h-1.53v1.52h-1.52v1.53h-1.52v-1.53h-1.53v-1.52h4.57v-1.53h-4.57v-1.52h-1.52v-1.52h1.52V9.14h1.53V7.62h1.52v1.52Zm-4.57-6.09h4.57v1.52h-4.57Zm0-3.05h4.57v1.52h-4.57Zm-3.05 4.57h3.05V6.1h-3.05Zm0-3.05h3.05v1.53h-3.05ZM7.62 6.1h3.04v1.52H7.62Zm0-3.05h3.04v1.52H7.62ZM4.57 7.62h3.05v1.52H4.57Zm0-3.05h3.05V6.1H4.57ZM1.52 6.1h3.05v1.52H1.52Z"/>'},
  tabFun:{c:'#a78bfa',p:'<path d="M30.47 6.1H32V32h-1.53Zm-1.52-1.53h1.52V6.1h-1.52Zm-1.53-1.52h1.53v1.52h-1.53ZM25.9 1.52h1.52v1.53H25.9Z"/><path d="M3.04 0v6.1h1.53v1.52h1.52v13.71H4.57v1.53H3.04v1.52H1.52v1.52h19.81V32h1.52v-7.62h1.53v-1.52h1.52v-1.53h1.52V7.62H25.9V6.1h-1.52V1.52h1.52V0Zm7.62 1.52h12.19v3.05H10.66Zm-3.05 0h1.53v3.05H7.61ZM4.57 4.57V1.52h1.52v3.05Zm4.57 18.29H7.61v1.52H6.09v-1.52h1.52v-1.53h1.53Zm4.57 0h-1.52v1.52h-1.53v-1.52h1.53v-1.53h1.52Zm7.62 1.52h-4.57v-1.52h4.57Zm1.52-4.57H10.66v-9.14h12.19Zm1.53-10.67H7.61V7.62h16.77Z"/><path d="M19.8 15.24h1.53v1.52H19.8Zm-1.52-3.05h1.52v1.52h-1.52ZM19.8 32v-3.05h-4.57V32h1.53v-1.52h1.52V32zm-6.09-15.24h6.09v1.53h-6.09Zm0-4.57h1.52v1.52h-1.52Zm-1.52 3.05h1.52v1.52h-1.52ZM0 25.9h1.52V32H0Z"/>'},
  finish:{c:'#fbbf24',v:24,p:'<path d="M22 4v12h-1v1h-2v1h-6v-1H6v-1h6v-4H6v1H5v4h1v1H5v4H3V5H2V3h1V2h2v1h1v2H5v1h1V5h7v1h6v1h-5v4h5v-1h2V6h-2V5h2V4z"/>'},
  fuel:{c:'#fb923c',v:24,p:'<path d="M4 2h11v1h-11zM3 3h13v1h-13zM19 3h1v1h-1zM3 4h13v1h-13zM19 4h2v1h-2zM3 5h3v1h-3zM13 5h3v1h-3zM20 5h2v1h-2zM3 6h3v1h-3zM13 6h3v1h-3zM20 6h2v1h-2zM3 7h3v1h-3zM13 7h3v1h-3zM18 7h4v1h-4zM3 8h3v1h-3zM13 8h3v1h-3zM18 8h4v1h-4zM3 9h3v1h-3zM13 9h3v1h-3zM18 9h4v1h-4zM3 10h3v1h-3zM13 10h3v1h-3zM18 10h4v1h-4zM3 11h3v1h-3zM13 11h3v1h-3zM18 11h4v1h-4zM3 12h13v1h-13zM19 12h2v1h-2zM3 13h13v1h-13zM19 13h2v1h-2zM3 14h13v1h-13zM19 14h2v1h-2zM3 15h15v1h-15zM19 15h2v1h-2zM3 16h13v1h-13zM17 16h1v1h-1zM19 16h2v1h-2zM3 17h13v1h-13zM17 17h1v1h-1zM19 17h2v1h-2zM3 18h13v1h-13zM17 18h4v1h-4zM3 19h13v1h-13zM3 20h13v1h-13zM2 21h15v1h-15z"/>'},
  chevUp:{c:'#cbd5e1',v:24,p:'<path d="M23 16v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-2v1h-1v1H9v1H8v1H7v1H6v1H5v1H4v1H3v-1H2v-1H1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7h1V6h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1z"/>'},
  chevDown:{c:'#cbd5e1',v:24,p:'<path d="M23 8v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1H9v-1H8v-1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1V8h1V7h1V6h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h2v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7h1V6h1v1h1v1z"/>'},
  chevLeft:{c:'#f4f1ea',v:24,p:'<path d="M17 5v2h-1v1h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v1h1v2h-1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1v-1H9v-1H8v-1H7v-2h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h2v1z"/>'},
  chevRight:{c:'#f4f1ea',v:24,p:'<path d="M7 19v-2h1v-1h1v-1h1v-1h1v-1h1v-2h-1v-1h-1V9H9V8H8V7H7V5h1V4h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H8v-1z"/>'},
};
function ic(name,size){
  const d=ICONS[name];if(!d)return'';size=size||24;const v=d.v||32;
  return`<svg class="px-ic" width="${size}" height="${size}" viewBox="0 0 ${v} ${v}" fill="${d.c}" shape-rendering="crispEdges" aria-hidden="true">${d.p}</svg>`;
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
