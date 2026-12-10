// ===== DRIVER PROFILE + CUSTOMER REVIEWS =====
const TPL_VI={
  5:['Giao rất nhanh, {j} còn nguyên vẹn. Năm sao!','{name} thân thiện, giao đúng hẹn. Sẽ đặt lại.','{J} đến sớm hơn dự kiến, đóng gói cẩn thận.','Quá tuyệt vời, shipper nhiệt tình và lịch sự.','Nhanh gọn, không có gì để chê. Cảm ơn bạn!','Giao tận tay, nói chuyện dễ thương. Đánh giá cao.',
    'Vừa đặt xong đã thấy tới, nhanh hơn mình nghĩ nhiều.','{J} còn nguyên, shipper còn chào hỏi rất lễ phép.','Đường đông mà vẫn giao đúng giờ, quá đỉnh.','Shipper gọi trước khi tới, rất chuyên nghiệp.','Năm sao không cần suy nghĩ, lần sau lại gọi bạn này.','{J} được bọc cẩn thận, không sót món nào.','Lịch sự, nhanh nhẹn, giao tới tận cửa luôn.','Dịch vụ tốt, mình sẽ giới thiệu cho bạn bè.','Trời nóng mà bạn vẫn niềm nở, cảm ơn nhiều nhé.','App báo 15 phút mà 10 phút đã tới, cực kỳ nhanh.','Cảm ơn {name} nhiều, {j} đến đúng lúc mình đang cần.','Chạy xe chắc tay, hàng không bị xô lệch gì cả.'],
  4:['Giao khá nhanh, {j} ổn. Chỉ hơi trễ một chút.','Tài xế lịch sự, {j} đầy đủ. Bốn sao nhé.','Ổn áp, lần sau mình vẫn chọn bạn này.','Giao đúng gần giờ hẹn, {j} không sao cả.',
    'Khá tốt, chỉ tiếc là phải chờ thêm vài phút.','{J} ổn, shipper nhã nhặn. Trừ một sao vì hơi trễ.','Hài lòng, nếu nhanh thêm chút nữa là trọn vẹn.','Giao đủ, thái độ tốt, chỉ hơi lòng vòng tìm đường.','Tạm ổn, bạn shipper dễ mến.','{J} đến hơi trễ nhưng shipper xin lỗi rất chân thành.','Nhìn chung tốt, sẽ đặt lại nếu cần.','Đóng gói ổn, chỉ hơi móp nhẹ một góc.'],
  3:['Tạm được, {j} đến hơi trễ so với dự kiến.','Bình thường, không tệ mà cũng chưa nổi bật.','Giao hơi lâu, nhưng {j} vẫn nguyên vẹn.','Cũng được, mong lần sau nhanh hơn chút.',
    'Trễ gần 15 phút, nhưng {j} không bị gì.','Không có gì đặc biệt, giao cho xong là được.','Chờ hơi sốt ruột, bù lại shipper khá lịch sự.','Ba sao thôi, giao chậm hơn app báo.','{J} đến nơi hơi nguội, shipper thì nhã nhặn.','Chấp nhận được, cần cải thiện tốc độ.'],
  2:['Chờ hơi lâu, {j} đến nơi không còn như ban đầu.','Giao trễ khá nhiều, mình phải gọi hai lần.','Hơi thất vọng, {j} bị móp và đến muộn.',
    'Trễ quá, {j} nguội hết rồi mới tới.','Shipper đi lạc, mình phải ra đầu hẻm đón.','{J} bị đổ một ít, giao lại còn chậm.','Không như mong đợi, lần sau chắc mình chọn người khác.','Chờ hơn nửa tiếng, thái độ cũng không vui vẻ lắm.'],
  1:['Quá trễ, {j} nguội ngắt và bị hư. Không hài lòng.','Chờ rất lâu, tài xế không báo gì cả. Một sao.','{J} bị thiếu và hỏng, mình sẽ khiếu nại.',
    'Tệ, một tiếng mới tới, mất hết thiện cảm.','{J} nát bét, không thể dùng được.','Gọi không bắt máy, tới nơi thì hàng hư. Một sao.','Thất vọng hoàn toàn, sẽ không đặt lại.','Giao sai chỗ, trễ hơn nửa tiếng. Rất tệ.'],
};
const TPL_EN={5:['Super fast, the {j} arrived intact. Five stars!','{name} was friendly and on time. Will order again.','The {J} came earlier than expected, carefully packed.','Awesome, the rider was enthusiastic and polite.','Quick and neat, nothing to complain about. Thank you!','Handed it to me in person, lovely to talk to. Highly recommend.','It arrived right after I ordered, way faster than I expected.','The {J} was intact, and the rider greeted me so politely.','Busy streets and still on time, amazing.','The rider called before arriving, very professional.','Five stars, no hesitation, I\'ll book this rider again.','The {J} was wrapped carefully, nothing missing.','Polite, quick, brought it right to my door.','Great service, I\'ll recommend it to friends.','Hot weather and still so friendly, thanks a lot.','The app said 15 minutes but it came in 10, super fast.','Thanks so much {name}, the {j} came right when I needed it.','Steady rider, nothing got knocked around.'],4:['Pretty fast, the {j} was fine. Just a little late.','Polite driver, the {j} was complete. Four stars.','Solid, I\'d pick this rider again.','Arrived close to the promised time, the {j} was fine.','Pretty good, just a few extra minutes of waiting.','The {J} was fine, rider was courteous. One star off for being slightly late.','Satisfied, a bit faster and it would be perfect.','Complete order, good attitude, just circled around a bit looking for the place.','Okay, the rider is likeable.','The {J} came a bit late but the rider apologized sincerely.','Good overall, will order again if needed.','Packed fine, just a slight dent in one corner.'],3:['Okay, the {j} came a little later than expected.','Average, not bad but nothing special.','Took a while, but the {j} was intact.','Fine, hoping for faster next time.','Almost 15 minutes late, but the {j} was fine.','Nothing special, it got delivered and that\'s it.','A bit nerve-wracking to wait, but the rider was fairly polite.','Three stars, slower than the app said.','The {J} arrived a bit cold, the rider was courteous though.','Acceptable, speed needs improving.'],2:['Waited a long time, the {j} wasn\'t the same as when it left.','Quite late, I had to call twice.','A bit disappointed, the {j} was dented and late.','Too late, the {j} was cold by the time it arrived.','The rider got lost, I had to go to the end of the alley to meet them.','Some of the {j} spilled, and it was slow too.','Not what I expected, I\'ll probably pick someone else next time.','Waited over half an hour, and the attitude wasn\'t very cheerful.'],1:['Way too late, the {j} was stone cold and damaged. Not satisfied.','Waited forever, the driver never told me anything. One star.','The {J} was missing and broken, I\'ll file a complaint.','Terrible, took an hour, lost all goodwill.','The {J} was destroyed, completely unusable.','Didn\'t pick up my calls, and the goods were ruined when they arrived. One star.','Totally disappointed, won\'t order again.','Wrong location, over half an hour late. Very bad.']};
const TPL={};for(const k in TPL_VI)TPL[k]=TPL_VI[k].map((v,i)=>T(v,TPL_EN[k][i]));
const CUSTOMERS=[T('Chị Lan','Ms. Lan'),T('Anh Minh','Mr. Minh'),T('Cô Hạnh','Mrs. Hanh'),T('Bạn Tú','Tu'),T('Bé Na','Little Na'),T('Anh Đạt','Mr. Dat'),T('Chị Mai','Ms. Mai'),T('Chú Hùng','Uncle Hung'),T('Bạn Linh','Linh'),T('Anh Phúc','Mr. Phuc'),T('Chị Thảo','Ms. Thao'),T('Bạn Khoa','Khoa'),T('Cô Ngọc','Aunt Ngoc'),T('Anh Long','Mr. Long')];

function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function defProfile(){return{name:'',helmet:HELMETS[0],reviewsOn:true}}
function pname(){return(g.profile&&g.profile.name.trim())||T('Tài xế','Driver')}
function normalizeState(){
  const p=g.profile&&typeof g.profile==='object'?g.profile:{};
  g.profile={
    name:typeof p.name==='string'?p.name.slice(0,16):'',
    helmet:HELMETS.includes(p.helmet)?p.helmet:HELMETS[0],
    reviewsOn:p.reviewsOn!==false,
  };
  if(!Array.isArray(g.reviews))g.reviews=[];
  if(!Array.isArray(g.starHist))g.starHist=g.reviews.slice(0,20).map(r=>r.stars).filter(x=>Number.isFinite(x)&&x>=1&&x<=5);
  if(typeof g.stars!=='number')g.stars=5;
}
function calcStars(){
  const last=(g.starHist&&g.starHist.length)?g.starHist.slice(0,20):g.reviews.slice(0,20).map(r=>r.stars);
  const sum=last.reduce((s,v)=>s+v,0);
  return(25+sum)/(5+last.length);   // five invisible 5-star ratings keep one bad order from wrecking the score
}
function rollRating(ok){
  const r=Math.random();
  if(ok===2)return r<.85?5:4;
  if(ok===1)return r<.2?2:r<.6?3:4;
  return r<.5?1:2;
}
function templateReview(stars,job){
  const food=job.id==='food';
  const pool=TPL[stars];
  const t=pool[rnd(0,pool.length-1)];
  return t.replace(/\{name\}/g,g.profile.name.trim()?T('Tài xế ','Driver ')+pname():T('Tài xế','Driver')).replace(/\{J\}/g,food?T('Đồ ăn','Food'):T('Hàng','Goods')).replace(/\{j\}/g,food?T('đồ ăn','food'):T('hàng','goods'));
}
function addReview(ok,job){
  const stars=rollRating(ok);
  if(!Array.isArray(g.starHist))g.starHist=[];
  g.starHist.unshift(stars);if(g.starHist.length>20)g.starHist.pop();
  g.stars=calcStars();
  if(!g.profile.reviewsOn)return null;
  const r={stars,text:templateReview(stars,job),who:CUSTOMERS[rnd(0,CUSTOMERS.length-1)],job:job.id,day:g.day,month:g.month};
  g.reviews.unshift(r);if(g.reviews.length>40)g.reviews.pop();
  return r;
}

// ---- profile screen actions ----
function goProfile(){if(g.phase==='game'){g.phase='profile';render()}}
function setName(v){g.profile.name=String(v).slice(0,16);const e=document.querySelector('.prof-name');if(e)e.textContent=pname();save()}
function setHelmet(i){g.profile.helmet=HELMETS[i]||HELMETS[0];save();render()}
function toggleReviews(){g.profile.reviewsOn=!g.profile.reviewsOn;save();render()}
