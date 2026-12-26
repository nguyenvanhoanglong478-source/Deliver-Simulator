// ===== LANGUAGE (VI / EN) =====
const LANG=(()=>{try{return localStorage.getItem('btd_lang')==='en'?'en':'vi'}catch(e){return'vi'}})();
const EN=LANG==='en';
function T(vi,en){return EN?en:vi}
const NUM_LOCALE=EN?'en-US':'vi-VN';
document.documentElement.lang=LANG;
document.title=T('Shipper Phố 2D — Bản đồ Giao hàng','City Rider 2D — Delivery Map');
function setLang(l){
  if(l===LANG)return;
  try{
    if(typeof saveCareer==='function')saveCareer();
    if(typeof APP!=='undefined'&&APP.screen&&APP.screen!=='start'){
      sessionStorage.setItem('btd_city_screen',APP.screen==='play'?'hub':APP.screen);
    }
    localStorage.setItem('btd_lang',l);
  }catch(e){}
  location.reload();
}
function langBtns(){
  return`<span class="lang-sw" role="group" aria-label="Language"><button type="button" class="btn sm ${EN?'b-dim':'b-gr'}" onclick="setLang('vi')" aria-pressed="${!EN}">VI</button><button type="button" class="btn sm ${EN?'b-gr':'b-dim'}" onclick="setLang('en')" aria-pressed="${EN}">EN</button></span>`;
}
