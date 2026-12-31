// Vạn Kiếp Trợ Thủ — bản MOD cho Vạn Kiếp Tu Tiên (cài bằng link hoặc tệp ở Cấu hình → Mods → Cài mod).
// Build 20261231-game036-v195. Cùng mã với bản bookmarklet; chỉ khác chỗ khởi động: đợi game sẵn sàng rồi tự mở.
(window.tuTienMods ??= []).push({
  id: 'van_kiep_tro_thu',
  ready() {
    const ok = () => { const g = window.game; return !!(g && g.state && g.state.run && g.env && g.env.content && g.env.content.encounters && g.env.world); };
    let started = false;
    const start = () => {
      if (started) return; started = true;
      try {
;(()=>{
'use strict';
const BUILD='20261231-game036-v195',ID='vkt2',g=window.game;
if(!g?.state?.run||!g?.env?.content?.encounters||!g?.env?.world){alert('Game chưa sẵn sàng. Hãy vào một kiếp rồi chạy lại.');return}
try{window.__VKT2__?.destroy?.()}catch{}
document.getElementById(ID)?.remove();document.getElementById(ID+'-style')?.remove();document.getElementById(ID+'-fab')?.remove();

/* ───────── tiện ích chung ───────── */
const C=g.env.content,W=g.env.world;
const A=v=>Array.isArray(v)?v:[];
const N=v=>v!==null&&v!==undefined&&v!==''&&typeof v!=='boolean'&&Number.isFinite(Number(v));
const TP=v=>typeof v==='string'&&v?[v]:A(v);
const T=s=>String(s??'').replace(/[-]/g,'').replace(/\s+/g,' ').trim();
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=n=>Number(n).toLocaleString('vi-VN',{maximumFractionDigits:2});
const norm=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const $=(r,s)=>r.querySelector(s),$$=(r,s)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('vkt2.'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('vkt2.'+k,JSON.stringify(v))}catch{}}};
const run=()=>g.state.run||{};
const me=()=>run().nhanVat||{};
const nowYear=()=>+run().nam||0;
const hasSlot=id=>{if(id==null||id==='')return false;try{return typeof W.hasSlot==='function'?Boolean(W.hasSlot(id)):Boolean(W.slot?.(id))}catch{return false}};
const info=slot=>{try{return W.info(slot)}catch{return null}};
const num=(fn,slot)=>{try{const v=typeof g[fn]==='function'?+g[fn](slot):NaN;return Number.isFinite(v)?v:NaN}catch{return NaN}};
const travelTo=slot=>num('travelYears',slot),milesTo=slot=>num('distanceLi',slot);
/* Gọi thẳng luật của game (bản 0.3.6d trở lên); không có thì trả null để dùng cách tính dự phòng */
const coreOf=(m,f)=>{try{const x=window.tuTien?.core?.[m]?.[f];return typeof x==='function'?x:null}catch{return null}};
let _live=null;
const liveCtx=()=>{if(_live)return _live;try{_live=g.readCtx?.()||null}catch{_live=null}if(_live)setTimeout(()=>{_live=null},0);return _live};
const fmtTime=t=>{if(!N(t))return'—';const y=Number(t),d=Math.round(y*360);if(d<30)return`${Math.max(1,d)} ngày`;const m=Math.round(y*12);if(m<12)return`${m} tháng`;return`${F(Math.round(y*10)/10)} năm`};
const fmtMiles=d=>N(d)?`${F(Math.round(d))} dặm`:'—';
const explored=slot=>A(run().daKhamPha).includes(slot);

/* ───────── cửa mở theo chu kỳ của bí cảnh (khớp với cách game tính) ───────── */
const seedFnv=s=>{let t=2166136261;for(let i=0;i<s.length;i++){t^=s.charCodeAt(i);t=Math.imul(t,16777619)}return t>>>0};
const seedNext=s=>{let t=(seedFnv(s)+1831565813)>>>0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const seedInt=(s,r)=>r[0]+Math.floor(seedNext(s)*(r[1]-r[0]+1));
let noiByLoaiCache=null;
const noiByLoai=()=>noiByLoaiCache||(noiByLoaiCache=(()=>{const m=new Map();for(const d of C.noiChon?.values?.()||[])for(const l of A(d.loai))m.set(l,d);return m})());
function placeDef(slot,r=run()){const ch=r?.noiChon?.[slot];if(ch?.chuNhan)return C.noiChon?.get?.('noi.dong_phu')||null;const i=info(slot);if(!i?.slot?.co_dinh||!i.diaDanh)return null;const d=noiByLoai().get(i.diaDanh.loai)||null;return d&&ch?.biDiet!==undefined?(C.noiChon?.get?.('noi.phe_tich')||d):d}
function placeWindow(slot,r=run()){try{const F=coreOf('world/places','secretRealmWindow'),e=F&&liveCtx();if(e){const w=F(e,r,slot);return w?{...w,span:w.closesAt-w.opensAt}:null}}catch{}const km=placeDef(slot,r)?.khai_mo;if(!km)return null;const a=`${r.seed}|khai_mo|${slot}`,period=seedInt(`${a}|chu_ky`,km.chu_ky_nam),span=Math.min(seedInt(`${a}|mo`,km.mo_nam),period-1),phase=Math.floor(seedNext(`${a}|pha`)*period),c=r.nam-phase,u=Math.floor(c/period),open=c-u*period<span,cycle=open?u:u+1,opensAt=phase+cycle*period;return{open,cycle,opensAt,closesAt:opensAt+span,period,span}}
function closedYears(slot,r=run()){const ch=r?.noiChon?.[slot],a=N(ch?.moLai)&&+ch.moLai>+r.nam?+ch.moLai-+r.nam:0,w=placeWindow(slot,r);if(!w)return a;const s=w.open?(ch?.enteredCycle===w.cycle?w.opensAt+w.period-r.nam:0):w.opensAt-r.nam;return Math.max(a,s)}
/* Tới nơi sau t năm thì cửa có mở không, và còn mở được bao lâu */
function openOnArrival(slot,t){const r=run(),r2={...r,nam:r.nam+(N(t)?t:0)},ch=r.noiChon?.[slot];if(N(ch?.biDiet)&&+ch.biDiet<=r2.nam)return{ok:false,reason:'Đã thành phế tích'};if(ch?.chuNhan)return{ok:false,reason:'Động phủ có chủ'};const c=closedYears(slot,r2);if(c>0)return{ok:false,reason:`Còn đóng cửa ${fmtTime(c)}`};const w=placeWindow(slot,r2);let left=null;if(w)left=w.open?(ch?.enteredCycle===w.cycle?w.closesAt+w.period-r2.nam:w.closesAt-r2.nam):null;return{ok:true,left}}

/* ───────── loại nơi chốn & mức nguy hiểm ───────── */
const PLACE_KIND={sao_huyet:'Sào huyệt yêu thú',di_tich:'Di tích',khoang_mach:'Khoáng mạch',bi_canh:'Bí cảnh'};
const placeKind=i=>PLACE_KIND[String(i?.diaDanh?.loai||'')]||null;
const KIND_ICON={su_kien:'?',chien_dau:'劍',tu_luyen:'坐',cua_hang:'市',bi_canh:'門',dot_pha:'雷',tong_mon:'宗',linh_mach:'泉',di_tich:'碑',sao_huyet:'巢',khoang_mach:'礦',di_bao:'寶'};
const KIND_NAME={su_kien:'Sự kiện',chien_dau:'Chiến đấu',tu_luyen:'Tu luyện',cua_hang:'Cửa hàng',bi_canh:'Bí cảnh',dot_pha:'Đột phá',tong_mon:'Tông môn',linh_mach:'Linh mạch'};

const CG_TEN={0:'Phàm nhân',1:'Luyện khí',2:'Trúc cơ',3:'Kết đan',4:'Nguyên anh',5:'Hóa thần',6:'Luyện hư',7:'Hợp đạo',8:'Đại thừa',9:'Độ kiếp'};
function cgTen(n){
  if(n==null||n==='')return'';
  const k=Math.floor(Number(n));
  if(!Number.isFinite(k))return String(n);
  return T(C.canhGioi?.get?.(k)?.ten||C.canhGioi?.get?.(String(k))?.ten||'')||CG_TEN[k]||('Cảnh '+k);
}
function cgRangeTen(a,b){
  if(a==null&&b==null)return'';
  if(b==null||a===b||Number(a)===Number(b))return cgTen(a);
  return cgTen(a)+' – '+cgTen(b);
}
function playerTier(){const nv=me();const st=Number(nv.tieuCanhGioi);return Number(nv.canhGioi??0)+(Number.isFinite(st)?st:0)/4}
function danger(slot){
  const i=info(slot);if(!i)return{rank:1,label:'Chưa rõ'};
  let abyss=false;try{abyss=W.seaPoint?.(slot)?.loai==='vo_nhai_uyen'}catch{}
  if(!abyss){try{const GAP=coreOf('encounter/danger_level','gapOf'),DL=coreOf('encounter/danger_level','dangerLevel'),e=GAP&&DL&&liveCtx();if(e){const d=GAP(e,e.run,slot);if(Number.isFinite(d)){const L=DL(d),m=Number(L?.max);if(L?.ten)return{rank:m<=-.5?0:m<=.5?1:m<=1.5?2:3,label:T(L.ten),d}}}}catch{}}
  const base=Number(i.capNen??i.canhGioi);if(!Number.isFinite(base)&&!abyss)return{rank:1,label:'Chưa rõ'};
  const d=abyss?Infinity:base-playerTier();
  if(d<=-.5)return{rank:0,label:'An toàn',d};
  if(d<=.5)return{rank:1,label:'Ngang sức',d};
  if(d<=1.5)return{rank:2,label:'Nguy hiểm',d};
  return{rank:3,label:'Tử địa',d};
}
/* Nơi có đi tới được không (đối chiếu chặn đường của game): sương mù chưa mở, bên kia biển */
function slotRevealed(slot){
  try{const v=run().vungDaMo;if(!Array.isArray(v))return true;const t=W.slot?.(slot);if(!t)return true;return v.some(([x,y,r])=>(x-t.x)**2+(y-t.y)**2<=r*r)}catch{return true}
}
function travelBlock(slot,withFog=false){
  try{
    const r=run();if(!slot||slot===r.viTri)return'';
    if(withFog&&!slotRevealed(slot))return'Nơi đó còn phủ mây, chưa đi tới được';
    try{const m=g.travelBlockReason?.(slot);if(m)return String(m)}catch{}
    try{const SB=coreOf('world/sea','seaCrossingBlock'),e=SB&&liveCtx();if(e)return SB(e,e.run,e.run.viTri,slot)||''}catch{}
    let sea=null;try{sea=W.seaPoint?.(slot)||W.seaPoint?.(r.viTri)}catch{}
    if(sea)return'';
    let a,b;try{a=W.tho?.(r.viTri);b=W.tho?.(slot)}catch{}
    if(a==null||b==null||a===b)return'';
    const cg=Math.floor(Number(me().canhGioi??0));
    if(cg>=3)return'';
    const eq=me().trangBi||{},bag=me().tuiDo||{};
    const boat=Object.values(eq).some(id=>(bag[id]??0)>0&&C.items?.get?.(id)?.vuot_bien);
    if(cg>=2&&boat)return'';
    return cg>=2?'Bên kia biển — cần thuyền hoặc pháp khí vượt biển':'Bên kia biển — tới Trúc Cơ mới lên được thuyền';
  }catch{return''}
}

/* ───────── Dị bảo: danh mục đã đối chiếu với game ───────── */
const GUIDE=new Map([{"id":"ev.di_bao_u_hon_dien","ten":"Cửa U Hồn Điện","relic":"item.yeu_hoang_huyet_kinh","gate":[5,5],"hoiChieu":120,"diaDanh":"azgaar:marker:103","dia":{"ten":"U Hồn Điện","han":"幽魂殿","x":1110.1,"y":625.9,"cn":2.8},"chance":0.07,"baoVe":{"ten":"Hạt Hoàng Thủ Lăng","cg":5},"noi":"di_tich"},{"id":"ev.di_bao_kiem_trach","ten":"Kiếm lành giữa đầm","relic":"item.bat_chiet_kiem","gate":[5,5],"hoiChieu":120,"diaDanh":"hoang:394","dia":{"ten":"Kiếm Trạch","han":"劍澤","x":1435.6,"y":529.1,"cn":2.3},"chance":0.07,"baoVe":{"ten":"Vạn Kiếm Oán Hồn","cg":5},"check":"than_thuc +65","noi":"son_thuy"},{"id":"ev.di_bao_tien_van_dien","ten":"Đá ba mặt","relic":"item.tam_sinh_thach","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:102","dia":{"ten":"Tiên Vân Điện","han":"仙雲殿","x":1186.8,"y":645.4,"cn":2.7},"chance":0.03,"check":"dao_tam +75","noi":"di_tich"},{"id":"ev.di_bao_yeu_phong_mo","ten":"Lửa đen Yêu Phong Mộ","relic":"item.cuu_u_hoang_hoa","gate":[5,5],"hoiChieu":120,"diaDanh":"azgaar:marker:34","dia":{"ten":"Yêu Phong Mộ","han":"妖風墓","x":561,"y":257.2,"cn":4.1},"chance":0.07,"baoVe":{"ten":"Hổ Hoàng Tàn Hồn","cg":5},"noi":"di_tich"},{"id":"ev.di_bao_han_giao_linh","ten":"Vảy rồng Giao tộc","relic":"item.thai_co_long_lan","gate":[5,5],"hoiChieu":120,"chance":0.07,"baoVe":{"ten":"Giao Hoàng","cg":5},"tocYeu":"giao","noi":"hoang_da"},{"id":"ev.di_bao_kiem_dai","ten":"Chiến kỳ trên Kiếm Đài","relic":"item.doan_thien_chien_ky","gate":[5,5],"hoiChieu":120,"diaDanh":"azgaar:marker:35","dia":{"ten":"Kiếm Đài","han":"劍台","x":480.7,"y":343.5,"cn":0.1},"chance":0.07,"baoVe":{"ten":"Đoạn Thiên Chiến Hồn","cg":5},"noi":"di_tich"},{"id":"ev.bien_trieu_khu","ten":"Đêm Triều Khư","relic":"item.phong_thien_an","hoiChieu":120,"chance":0.07,"baoVe":{"ten":"Ngũ Tổ Tàn Trận","cg":5}},{"id":"ev.bien_thuyen_rong","ten":"Thuyền đầu rồng","relic":"item.thai_hu_chu","chance":0.03,"check":"than_thuc +100"},{"id":"ev.di_bao_hon_thap","ten":"Kinh không tiếng","relic":"item.luan_hoi_chan_kinh","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:39","dia":{"ten":"Hồn Tháp","han":"魂塔","x":1317.2,"y":691.7,"cn":2.4},"chance":0.03,"check":"ngo_tinh +70","noi":"di_tich"},{"id":"ev.di_bao_u_dien","ten":"Đèn trong U Điện","relic":"item.van_kiep_hon_dang","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:40","dia":{"ten":"U Điện","han":"幽殿","x":1530.2,"y":494.4,"cn":2.4},"chance":0.07,"baoVe":{"ten":"U Minh Quỷ Mẫu","cg":4},"noi":"di_tich"},{"id":"ev.di_bao_lan_dai","ten":"Nhẫn trên ngón xương","relic":"item.can_khon_gioi","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:141","dia":{"ten":"Lan Đài","han":"蘭台","x":344.3,"y":917.5,"cn":4.3},"chance":0.07,"baoVe":{"ten":"Cổ Chiến Khôi Lỗi","cg":5},"noi":"di_tich"},{"id":"ev.di_bao_tan_phong","ten":"Kiếm gãy trên Tàn Phong","relic":"item.toai_thien_kiem","gate":[4,5],"hoiChieu":120,"diaDanh":"hoang:291","dia":{"ten":"Tàn Phong","han":"殘峰","x":1636.8,"y":607.8,"cn":0.4},"chance":0.07,"baoVe":{"ten":"Thái Cổ Lôi Linh","cg":5},"noi":"son_thuy"},{"id":"ev.di_bao_van_dan_trung","ten":"Mộ không đọng tuyết","relic":"item.nghich_menh_dan","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:101","dia":{"ten":"Vạn Đan Trủng","han":"萬丹塚","x":1499,"y":339.3,"cn":0.3},"chance":0.07,"baoVe":{"ten":"Hạn Bạt","cg":4},"noi":"di_tich"},{"id":"ev.di_bao_tuyen_phong","ten":"Bình trên Tuyền Phong","relic":"item.cam_lo_tinh_binh","gate":[4,5],"hoiChieu":120,"diaDanh":"hoang:286","dia":{"ten":"Tuyền Phong","han":"泉峰","x":1117.3,"y":657.2,"cn":2.9},"chance":0.03,"check":"dao_tam +68","noi":"son_thuy"},{"id":"ev.di_bao_dan_coc","ten":"Mộ y gia Đan Cốc","relic":"item.than_nong_bach_thao_kinh","gate":[4,5],"hoiChieu":120,"diaDanh":"hoang:204","dia":{"ten":"Đan Cốc","han":"丹谷","x":1422.7,"y":631.7,"cn":1.9},"chance":0.03,"check":"ngo_tinh +45","noi":"son_thuy"},{"id":"ev.di_bao_xich_trung","ten":"Lò lửa Xích Trủng","relic":"item.hon_nguyen_dan_dinh","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:94","dia":{"ten":"Xích Trủng","han":"赤塚","x":665.1,"y":202.8,"cn":4.9},"chance":0.07,"baoVe":{"ten":"Âm Hỏa Hồn Vương","cg":5},"noi":"di_tich"},{"id":"ev.di_bao_van_son","ten":"Gấu ngủ Vân Sơn","relic":"item.tu_linh_chau","gate":[4,5],"hoiChieu":120,"diaDanh":"hoang:262","dia":{"ten":"Vân Sơn","han":"雲山","x":205.2,"y":614.5,"cn":2.3},"chance":0.07,"baoVe":{"ten":"Thái Nhạc Hùng","cg":5},"noi":"son_thuy"},{"id":"ev.di_bao_kim_dao_dien","ten":"Nghìn chậu đồng","relic":"item.tu_bao_bon","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:36","dia":{"ten":"Kim Đao Điện","han":"金刀殿","x":1573.7,"y":609.3,"cn":1.9},"chance":0.03,"check":"than_thuc +100","noi":"di_tich"},{"id":"ev.di_bao_bang_hon_trung","ten":"Chuông trong mộ băng","relic":"item.do_hon_linh","gate":[4,5],"hoiChieu":120,"diaDanh":"azgaar:marker:90","dia":{"ten":"Băng Hồn Trủng","han":"冰魂塚","x":308,"y":473.2,"cn":2.3},"chance":0.07,"baoVe":{"ten":"Vạn Oán Quỷ","cg":5},"noi":"di_tich"},{"id":"ev.hd_db_linh_quang_khe","ten":"Linh quang dưới khe","gate":[0,2],"noi":"hoang_da"},{"id":"ev.hd_db_bao_quang_day_ho","ten":"Bảo quang đáy hồ","gate":[1,3],"noi":"hoang_da"},{"id":"ev.hd_db_thap_dong_duoi_cat","ten":"Tháp đồng dưới cát","gate":[2,4],"noi":"hoang_da"},{"id":"ev.hd_db_qua_chin_vong_vay","ten":"Linh quả giữa vòng vây","gate":[0,3],"noi":"hoang_da"},{"id":"ev.di_bao_ho_set","ten":"Nhẫn trong hố sét","gate":[4,5],"hoiChieu":30,"check":"ngo_tinh +4","noi":"hoang_da"},{"id":"ev.di_bao_hop_ba_khoa","ten":"Hộp ba khóa","gate":[4,5],"hoiChieu":30,"check":"khi_van +8","noi":"hoang_da"},{"id":"ev.di_bao_keo_dinh","ten":"Kéo đỉnh giữa hồ","gate":[4,5],"hoiChieu":30,"check":"can_cot +4","noi":"hoang_da"}].map(x=>[x.id,x]));
/* game 0.3.6d đổi tên moi_run → per_life, hoi_chieu_nam → cooldown_years (đọc được cả hai) */
function limitsOf(l){return{moi:l?.per_life??l?.moi_run,cd:l?.cooldown_years??l?.hoi_chieu_nam}}
function encounterLimits(enc,r=run()){const id=enc?.id,lq=limitsOf(enc?.limits),lim={moi_run:lq.moi,hoi_chieu_nam:lq.cd},h=r?.history?.[id],lan=Number(h?.lan)||0,act=Object.values(r?.nodes||{}).filter(n=>n?.encounter===id).length,out={exhausted:false,cooldownLeft:0};if(N(lim.moi_run)&&lan+act>=+lim.moi_run)out.exhausted=true;if(N(lim.hoi_chieu_nam)&&h&&N(h.namCuoi)){const left=+h.namCuoi+ +lim.hoi_chieu_nam-(+r.nam||0);if(left>0)out.cooldownLeft=left}return out}

/* ───────── Phái / lối tu: đọc thẳng bảng `schools` của game (không gán cứng) ─────────
   Nhận diện phái của người chơi theo đúng code game (playerSchools): chỉ tính ô của mảnh ĐÃ THÔNG, phái nào chiếm nhiều ô nhất,
   và phải đạt ngưỡng SCHOOL_RECOGNIZE_SHARE (0,4) mới được nhận. Mỗi món thuộc đúng MỘT phái (itemSchool: phái có tag khớp trước, sau đó phái theo hệ). */
/* Số ô của một món: hình món là mảng chuỗi (mỗi chuỗi một hàng, ô trống là khoảng trắng/dấu chấm) — phải đếm ký tự, không đếm số hàng */
const cellCount=it=>{const h=it&&it.hinh;if(!h)return 4;let n=0;for(const row of (Array.isArray(h)?h:[h]))for(const ch of String(row))if(ch!==' '&&ch!=='.'&&ch!=='-'&&ch!=='_'&&ch!=='0')n++;return n||4};
const SchoolDB=(()=>{
  let memo=null,sig='';
  const content=()=>{try{return window.tuTien?.content||window.game?.env?.content}catch{return null}};
  const core=n=>{try{return window.tuTien.core[n]}catch{return undefined}};
  const LEGACY={he_hoa:'hoa_phap',he_loi:'loi_phap',he_bang:'bang_phap',he_thuy:'bang_phap',he_kim:'kim_phap',he_moc:'moc_phap',he_tho:'tho_phap',he_phong:'phong_phap',he_am:'am_phap'};
  function build(){
    const c=content();const sc=c&&c.schools;
    if(!(sc instanceof Map)||!sc.size)return null;
    const sg=[...sc.keys()].join(',');
    if(memo&&sg===sig)return memo;
    sig=sg;const list=[],by=Object.create(null);
    for(const [id,d] of sc){
      const k=String(id).replace(/^school\./,'');
      const tags=A(d.loc?.tag),he=A(d.loc?.he),nl=A(d.ngu_linh);
      const o={k,id,ten:d.ten||k,duong:d.duong||'',nghe:!!d.nghe,tags,he,nl,hasTag:tags.length>0,heOnly:!tags.length&&he.length>0,kit:d.kit||'',ai:A(d.ai),khac:d.khac_build||'',qh:d.quan_he||{},raw:d};
      list.push(o);by[k]=o;
    }
    memo={list,by};return memo;
  }
  const norm=k=>LEGACY[k]||k;
  const db=()=>build();
  /* phái theo game cho 1 món: phái có tag khớp (đúng thứ tự trong content), rồi mới tới phái theo hệ */
  function gameSchoolOf(it){
    const d=db();if(!d||!it)return undefined;
    const t=A(it.tag);
    for(const s of d.list)if(s.hasTag&&s.tags.some(x=>t.includes(x)))return s.k;
    for(const s of d.list)if(s.heOnly&&s.he.some(h=>A(it.he).includes(h)))return s.k;
    return undefined;
  }
  /* món này tính cho phái k không? — phái có bộ lọc (tag/hệ): theo đúng phân loại của game; phái ngự linh (không có bộ lọc): theo loại ô ngự linh của mảnh */
  function matchItem(k,it){
    const d=db();if(!d||!it)return false;
    const s=d.by[norm(k)];if(!s)return false;
    // phái bị «che»: mọi món mang tag của phái đều được game xếp vào phái đứng trước (vd. tag huyet luôn đi kèm ma → game tính là Ma tu) → khớp theo tag của chính phái
    if(s.hasTag&&shadowOf(s.k))return A(it.tag).some(x=>s.tags.includes(x));
    if(s.hasTag||s.heOnly)return gameSchoolOf(it)===s.k;
    if(s.nl.length)return !!((it.ngu_linh&&s.nl.includes(it.ngu_linh.loai))||A(it.tag).includes(s.k));
    return false;
  }
  let shMemo=null;
  /* phái có tag nhưng game không xếp món nào vào chính nó (món có tag đó đều thuộc phái khác đứng trước theo thứ tự content) → trả về phái mà game thực sự tính */
  function shadowOf(k){
    const d=db();if(!d)return null;
    if(!shMemo||shMemo.sig!==sig){
      const c=content(),cnt={},map={};
      if(c&&c.items)for(const [,it] of c.items){
        if(!(it.loai==='cong_phap'||it.loai==='phap_khi')||!it.hinh)continue;
        const t=A(it.tag),g=gameSchoolOf(it);
        for(const s of d.list)if(s.hasTag&&s.tags.some(x=>t.includes(x))){const o=cnt[s.k]=cnt[s.k]||{};o[g]=(o[g]||0)+1}
      }
      for(const kk of Object.keys(cnt)){if(cnt[kk][kk])continue;let b,bn=0;for(const [g,n] of Object.entries(cnt[kk]))if(g!=='undefined'&&n>bn){bn=n;b=g}if(b)map[kk]=b}
      shMemo={sig,map};
    }
    return shMemo.map[norm(k)]||null;
  }
  /* game chỉ nhận phái theo ô kinh mạch khi phái có bộ lọc (tag hoặc hệ); phái ngự linh không có bộ lọc nên không thể 'được nhận' qua lưới */
  const gridRecognized=k=>{const s=def(k);return !!(s&&(s.hasTag||s.heOnly))};
  const def=k=>{const d=db();return d?d.by[norm(k)]:undefined};
  const isTa=k=>def(k)?.duong==='ta';
  /* phái «tà» theo game nhưng chưa chắc có đồ tà: chỉ coi là phải đi đường tà khi đa số món của phái mang tag tà (evilSchoolOf). Vd Ám tu (hệ ám) duong=ta nhưng món không gắn tag tà → không ép đường tà */
  let taMemo=null;
  function wantsTa(k){
    if(!isTa(k))return false;
    const d=db(),c=content();if(!d||!c||!c.items)return true;
    if(!taMemo||taMemo.sig!==sig)taMemo={sig,m:{}};
    const kk=norm(k);if(kk in taMemo.m)return taMemo.m[kk];
    let n=0,e=0;for(const [,it] of c.items){if(!(it.loai==='cong_phap'||it.loai==='phap_khi')||!it.hinh)continue;if(!matchItem(kk,it))continue;n++;if(evilOf(it))e++}
    return taMemo.m[kk]=!n||e*2>=n;
  }
  const list=()=>{const d=db();return d?d.list:[]};
  const recognize=()=>{const v=Number(core('balance/school')?.SCHOOL_RECOGNIZE_SHARE);return Number.isFinite(v)&&v>0&&v<=1?v:.4};
  /* tỉ lệ ô thông theo phái trên một lưới (items: [{id,n,thong}]) — y như playerSchools của game */
  function recognition(pieces){
    const c=content();let total=0;const cnt=new Map();
    for(const q of pieces){if(!q.thong)continue;total+=q.n;const it=c?.items?.get(q.id);const k=gameSchoolOf(it);if(k)cnt.set(k,(cnt.get(k)||0)+q.n)}
    let best,bn=0;for(const [k,n] of [...cnt].sort((a,b)=>a[0].localeCompare(b[0])))if(n>bn){bn=n;best=k}
    const share=total?bn/total:0;
    return{total,best:share>=recognize()-1e-9?best:undefined,top:best,share,shares:Object.fromEntries([...cnt].map(([k,n])=>[k,total?n/total:0])),need:recognize()};
  }
  /* món tà theo code game (evilSchoolOf); dự phòng nếu game đổi tên hàm */
  function evilOf(it){
    try{const f=core('character/evilSchool')?.evilSchoolOf;if(typeof f==='function')return f(it)||null}catch{}
    const t=A(it?.tag),n=['ma','thi','quy','doc','hop_hoan'].find(x=>t.includes(x))||(t.includes('nghich')?'nghich':null);if(n)return n;
    const l=it?.ngu_linh?.loai;return l==='thi'?'thi':l==='hon'?'quy':null;
  }
  const evilSet=()=>{const v=core('character/evilSchool')?.EVIL_SCHOOLS;return Array.isArray(v)&&v.length?v:['ma','nghich','thi','quy','doc','hop_hoan']};
  return{db,list,def,norm,isTa,wantsTa,gridRecognized,shadowOf,gameSchoolOf,matchItem,recognize,recognition,evilOf,evilSet,LEGACY};
})();
/* Đọc từ code game (character/pham, balance/path); không có thì dùng giá trị dự phòng — để tool không vỡ khi game đổi số/tên */
function gameCore(n){try{return window.tuTien?.core?.[n]}catch{return undefined}}
function isNghichThien(it){
  try{const P=gameCore('character/pham');if(P&&typeof P.laNghichThien==='function'&&P.laNghichThien(it))return true;const m=Number(P?.PHAM_NGHICH_THIEN);if(Number.isFinite(m)&&m>0)return (it?.pham_cap??0)>=m}catch{}
  return (it?.pham_cap??0)>=8;
}
function pathShareGame(){const v=Number(gameCore('balance/path')?.PATH_SHARE);return Number.isFinite(v)&&v>0&&v<=1?v:1/3}
function gradeForRealmGame(cg){try{const f=gameCore('character/pham')?.gradeForRealm;const v=typeof f==='function'?Number(f(cg)):NaN;if(Number.isFinite(v)&&v>0)return v}catch{}return cg<=0?2:Math.min(7,cg+2)}
const BuildEngine=(()=>{const S={core:null,abort:false,pref:{},results:null};
  const ANCHORS = {
    eJ:  [/\.doDung\)!=null&&/, 'mô phỏng trận'],
    Vr:  [/\{ten:[\w$]+\.ten,drugResistTran:\{\},drugRetention:/, 'chỉ số nhân vật khi đánh'],
    Ga:  [/muc\?\?"thuong",\w=\w\.canh_gioi/, 'dựng quái'],
    Rt:  [/\(([\w$]+),([\w$]+),([\w$]+)\)\{const [\w$]+=\3\.dac_tinh\?\?\{\},[\w$]+=[\w$]+\(\3\)/, 'tính kinh mạch'],
    Tp:  ['.khuon.split(', 'khuôn kinh mạch'],
    al:  [/\(\w\.hinh\?\?\[\],\w\.xoay\)/, 'ô của mảnh'],
    Jh:  ['Món này đã có trên kinh mạch', 'kiểm tra chỗ đặt'],
    kR:  ['pillOptions:', 'tỉ lệ đột phá'],
    Hon: [/\.tran_phai\)\{if\(\w\.tang!=="dai_tong_mon"/, 'Tàng Kinh Các'],
    wr:  ['["chưa có sư môn"]', 'điều kiện thăng cấp'],
    Kn:  [/\.flags\.mon_phai;if\(typeof \w=="string"\)/, 'sư môn'],
    ke:  [/\.thoNguyen;return \w\+Math\.round\(\w\*\(\w\.lifespanBonusPct/, 'thọ nguyên'],
    Rsn: ['"inner_disciple":"core_disciple";', 'đối thủ khảo hạch'],
    ko:  [/return \w\.run\.tamMa;/, 'quái từ nhân vật'],
    Qn:  [/\[0\]\.ten:`\$\{/, 'tên cảnh giới'],
    mf:  [/\.world\.distance\(\w\.run\.viTri,\w\)\*\w\.yearsPerUnit/, 'thời gian đi đường'],
    Nin: [[/\.qua_cua\|\|\w\.treo_thuong\|\|\w\.bien_co\|\|/, /\.tien_ich\|\|![\w$]+\.dia_diem\|\|/, /\.tien_ich\|\|![\w$]+\.dia_diem\|\|[\w$]+\.an\|\|/], 'tiện ích ở một nơi'],
    H1:  [/\|ke\|\$\{\w\}\|\$\{\w\}`,\{sizeFactor:/, 'hàng trong tiệm'],
  };
  const REGEX_NAMES = {
    rn: [/function ([\w$]+)\(([\w$]+)\)\{return [\w$]+\[Math\.max\(0,Math\.min\([\w$]+,\2\)\)\]\}/, 'bảng cảnh giới'],
    fn: [/class ([\w$]+)\{constructor\(([\w$]+)\)\{this\.state=\2\}static fromSeed/, 'bộ số ngẫu nhiên'],
    No: [/(?:const |[,;])([\w$]+)=\["Tạp dịch","Ngoại môn"/, 'tên cấp bậc tông môn'],
    E1: [/function ([\w$]+)\(([\w$]+),([\w$]+),([\w$]+),([\w$]+)=0\)\{return [\w$]+\(\2,\3,\4,[\w$]+\(\2,\3,"buy",\5\)\)\}/, 'giá mua'],
    gP: [/if\(!([\w$]+)\([\w$]+,[\w$]+\)\)throw new Error\("Nơi đó còn phủ mây/, 'vùng đã khám phá'],
  };

  // Hàm cho tính năng phụ: thiếu thì chỉ tính năng đó tắt, phần còn lại vẫn chạy.
  const ANCHORS_OPT = {
    ni:  [/\.vat\[[\w$]+\]=\([\w$]+\.vat\[[\w$]+\]\?\?0\)\+[\w$]+,!0/, 'thêm đồ vào túi'],
    to:  [/tuViNam:[\w$]+\([\w$]+,!![\w$]+\.song_tu\)/, 'thông tin bế quan'],
    qw:  [/\.untilExhausted&&!/, 'tu vi còn thiếu'],
    Nb:  [/return [\w$]+\([\w$]+\.run\.nhanVat,[\w$]+,[\w$]+,[\w$]+\.tuViNam\/\(/, 'tu vi theo số năm'],
    Di:  [/\*[\w$]+\.cultivationSpeed\}const /, 'tốc độ tu luyện'],
    jan: ['{ten:"Trường thi",diem:0}', 'thi nghề'],
    bb:  ['"đã tới bậc cao nhất"];const', 'điều kiện thi nghề'],
    Lu:  ['Tay nghề còn kém quá xa', 'luyện chế'],
    Pw:  [/\{ten:`Chỉ số \(/, 'điểm luyện chế'],
    Rrn: [/\.treoThuong&&\w\.nam-\w\.treoThuong\.nam</, 'bảng treo thưởng'],
    KI:  [/\.namBongLoc\)\),\[\w,\w\]=/, 'bổng lộc'],
    KS:  ['"đã được tiến cử"', 'tiến cử'],
    Uen: ['"ngang_suc":"an_toan"', 'ước lượng trận của game'],
  };
  const REGEX_OPT = {
    kC: [[/function ([\w$]+)\(([\w$]+),([\w$]+),([\w$]+)\)\{const [\w$]+=[\w$]+\(\2\);return\{mau:/, /function ([\w$]+)\([\w$,=]{0,40}\)\{[^{}]{0,240}return\{mau:/, /function ([\w$]+)\([\w$,=]{0,40}\)\{[\s\S]{0,300}?return\{mau:[\s\S]{0,160}?huyetThem:\[\],manh:\[\]/], 'dựng kinh mạch'],
    IP: [/function ([\w$]+)\(([\w$]+),([\w$]+),([\w$]+),([\w$]+)=0\)\{return [\w$]+\(\2,\3,\4,\5,[\w$]+\(\2,\3,"sell",\5\)\)\}/, 'giá bán'],
  };

  const findAny = (src, a) => Array.isArray(a) ? (a.map((x) => findFn(src, x)).find(Boolean) || null) : findFn(src, a);
  function findFn(src, anchor) {
    let idx = -1, count = 0;
    if (typeof anchor === 'string') {
      idx = src.indexOf(anchor);
      if (idx >= 0) count = src.indexOf(anchor, idx + 1) >= 0 ? 2 : 1;
    } else {
      const re = new RegExp(anchor.source, 'g'); let m;
      while ((m = re.exec(src))) { if (count === 0) idx = m.index; count++; if (count > 1) break; }
    }
    if (count !== 1) return null;
    const j = src.lastIndexOf('function ', idx);
    if (j < 0 || idx - j > 1500) return null;
    const m = /^function ([\w$]+)\(/.exec(src.slice(j, j + 80));
    return m ? m[1] : null;
  }

  // ── Ưu tiên bộ hàm công khai của game (window.tuTien.core): ổn định qua các bản cập nhật, không cần tải lại cả code game.
  // Khóa nội bộ (giữ tên cũ để phần còn lại của tool không đổi) → tên hàm công khai.
  const PUB_MAP = { xo: 'khuonCua', eJ: 'tinhTocChien', Vr: 'taoBenTa', Ga: 'taoBenDich', Rt: 'tinhKinhMach', dmc: 'demonResistCurve', Bj: 'techniqueSpeedBonus', Tp: 'docKhuon', al: 'oCuaManh', Jh: 'kiemTraDat', kR: 'chuanBiDotPha', Hon: 'hangTong', wr: 'thieuDeThangCap', Kn: 'tongMonCua', ke: 'thoNguyenToiDa', Rsn: 'trialOpponent', ko: 'timDich', Qn: 'tenCanhGioi', mf: 'travelYears', Nin: 'facilitiesAt', H1: 'shelfStock', rn: 'canhGioi', fn: 'Rng', E1: 'giaMua', gP: 'slotDaMo', ni: 'nhanVaoTui', to: 'chuanBiBeQuan', qw: 'retreatTargetGain', Nb: 'retreatGain', Di: 'tocDoTuLuyen', jan: 'phanBoKhaoHach', bb: 'thieuDeKhaoHach', Lu: 'chuanBiLuyen', Pw: 'nguonDiemGoc', Rrn: 'bangTreoThuong', KI: 'bongLoc', KS: 'tienCuDuoc', kC: 'taoKinhMach', IP: 'giaBan' };
  function publicCore() {
    const core = window.tuTien && window.tuTien.core;
    if (!core || typeof core !== 'object') return null;
    const idx = core.index || {};
    const find = (n) => { if (typeof idx[n] === 'function') return idx[n]; for (const m of Object.values(core)) { if (m && typeof m[n] === 'function') return m[n]; } return null; };
    const K = {}, missing = [], optMissing = [], LABELS = { xo: 'lưới kinh mạch' };
    for (const o of [ANCHORS, REGEX_NAMES, ANCHORS_OPT, REGEX_OPT]) for (const [k, v] of Object.entries(o)) LABELS[k] = v[1];
    for (const [k, n] of Object.entries(PUB_MAP)) { const f = find(n); if (f) K[k] = f; else if (ANCHORS[k] || REGEX_NAMES[k] || k === 'xo') missing.push(LABELS[k] || k); else optMissing.push(LABELS[k] || k); }
    if (missing.length) return null;
    K.bundle = 'tuTien.core ' + (window.tuTien.gameVersion || '');
    K.optMissing = optMissing; K.PO = 30; K.lost = missing; K.labels = LABELS; K.viaPublic = true; K.pubMap = PUB_MAP;
    K.has = (...ks) => ks.every((k) => K[k]);
    K.need = (feature, ...ks) => { const bad = ks.filter((k) => !K[k]); if (bad.length) throw new Error(`Tính năng "${feature}" cần hàm game [${bad.map((k) => LABELS[k] || k).join(', ')}] mà tool chưa nhận ra sau lần cập nhật game này. Các tính năng khác vẫn dùng bình thường. Mở tab Chẩn đoán để lấy báo cáo gửi Claude.`); };
    return K;
  }
  async function loadCore(progress) {
    const g = window.game;
    { const pc = publicCore(); if (pc) return pc; }
    if (!g || !g.env || !g.env.content) throw new Error('Chưa thấy game. Hãy mở trang game, đợi tải xong rồi bấm lại dấu trang.');
    const tag = document.querySelector('script[type=module][src*="/assets/index-"]') || document.querySelector('script[type=module][src]') || { src: ((performance.getEntriesByType('resource').find((r) => /\/assets\/index-[^/]*\.js(\?|$)/.test(r.name)) || {}).name) };
    if (!tag.src) throw new Error('Không tìm thấy file code chính của game.');
    const url = tag.src, base = url.slice(0, url.lastIndexOf('/') + 1);
    progress('Đang tải code game…');
    let src = await (await fetch(url)).text();
    const names = {}, missing = [];
    for (const [k, [a, label]] of Object.entries(ANCHORS)) { const n = findAny(src, a); if (n) names[k] = n; else missing.push(label); }
    for (const [k, [re, label]] of Object.entries(REGEX_NAMES)) { const m = re.exec(src); if (m) names[k] = m[1]; else missing.push(label); }
    // Bản mới của game: hàm tính kinh mạch tách thành hàm trong (t,n,e) + hàm bọc có cache (t,n)
    if (names.Rt && new RegExp('function ' + names.Rt.replace(/\$/g, '\\$') + '\\([\\w$]+,[\\w$]+,[\\w$]+\\)').test(src)) {
      const m = new RegExp('function ([\\w$]+)\\(([\\w$]+),([\\w$]+)\\)\\{(?:(?!function ).){0,900}?=' + names.Rt.replace(/\$/g, '\\$') + '\\(\\2,\\3,[\\w$]+\\)', 's').exec(src);
      if (m) names.Rt = m[1]; else missing.push('tính kinh mạch (bọc)');
    }
    // Bản mới của game: kiểm tra món (t,n,e,i) tách khỏi hàm kiểm tra chỗ đặt (t,n,e,i=-1)
    if (names.Jh && !new RegExp('function ' + names.Jh.replace(/\$/g, '\\$') + '\\([\\w$]+,[\\w$]+,[\\w$]+,[\\w$]+=-1\\)').test(src)) {
      const m = new RegExp('function ([\\w$]+)\\([\\w$]+,[\\w$]+,[\\w$]+,[\\w$]+=-1\\)\\{(?:(?!function ).){0,400}?' + names.Jh.replace(/\$/g, '\\$') + '\\(', 's').exec(src);
      if (m) names.Jh = m[1]; else missing.push('kiểm tra chỗ đặt (bọc)');
    }
    if (names.Tp) {
      const m = new RegExp(`function ([\\w$]+)\\(([\\w$]+),([\\w$]+)\\)\\{return ${names.Tp.replace(/\$/g, '\\$')}\\(([\\w$]+)\\(\\2,\\3\\)\\)\\}`).exec(src);
      if (m) names.xo = m[1]; else missing.push('lưới kinh mạch');
    }
    const optMissing = [];
    for (const [k, [a, label]] of Object.entries(ANCHORS_OPT)) { const n = findAny(src, a); if (n) names[k] = n; else optMissing.push(label); }
    for (const [k, [re, label]] of Object.entries(REGEX_OPT)) {
      let m = null; for (const r of (Array.isArray(re) ? re : [re])) { m = r.exec(src); if (m) break; }
      let n = m ? m[1] : null;
      if (!n && k === 'kC') n = findFn(src, /huyetThem:\[\],manh:\[\],daLinhNgo:\[\],cho:\{/);
      if (n) names[k] = n; else optMissing.push(label);
    }
    { const m = /,([\w$]+)=\(([\w$]+),([\w$]+),([\w$]+)\)=>\2\.world\.info\(\4\)\.capNen-[\w$]+\(\3\.nhanVat\),([\w$]+)=([\w$]+)=>[\w$]+\.find\(([\w$]+)=>\6<=\7\.max\)/.exec(src); if (m) { names.ua = m[1]; names.is = m[5]; } else optMissing.push('độ nguy hiểm'); }
    let PO = 30; { const m = /,PO=([\w$]+)[,;]/.exec(src); if (m) { const v = new RegExp('[,; ]' + m[1].replace(/\$/g, '\\$') + '=(\\d+(?:\\.\\d+)?)').exec(src); if (v) PO = +v[1]; } }
    
    // Đường dẫn tương đối → tuyệt đối (vì bản sao chạy từ blob:)
    src = src.replace(/from"\.\//g, 'from"' + base).replace(/import\("\.\//g, 'import("' + base);
    // Bản sao chạy từ blob: nên import.meta.url phải trỏ về file gốc của game
    src = src.replace(/import\.meta\.url/g, JSON.stringify(url));
    // Không cho bản sao khởi động lại giao diện game
    // Bản mới (index-DOzQvZmM…): const $b=u8t.createRoot(...hud...);async function Dwe(){...} ... Dwe().catch(...)
    // __tuTienReady không còn nằm sát trước lời gọi boot như bản cũ → phải lấy tên hàm boot TRƯỚC khi thay createRoot.
    let ok1 = false, ok2 = false;
    const bootM = /createRoot\(document\.getElementById\("hud"\)\);async function ([\w$]+)\(\)/.exec(src);
    src = src.replace(/((?:[\w$]+\(\);)*)const ([\w$]+)=[\w$]+\.createRoot\(document\.getElementById\("hud"\)\)/, (_, __, v) => { ok1 = true; return `const ${v}={render(){}}`; });
    // Cũ: ...{__tuTienReady:!0})})boot().catch(
    src = src.replace(/(__tuTienReady:!0\}\)\})([\w$]+)\(\)\.catch\(/, (_, a) => { ok2 = true; return a + 'Promise.resolve().catch('; });
    // Mới: chặn <bootFn>().catch( (tên lấy từ ngay sau createRoot)
    if (!ok2 && bootM) {
      const reBoot = new RegExp('([;}\\s])' + bootM[1].replace(/\$/g, '\\$') + '\\(\\)\\.catch\\(');
      src = src.replace(reBoot, (_, a) => { ok2 = true; return a + 'Promise.resolve().catch('; });
    }
    if (!ok1 || !ok2) throw new Error('Game vừa đổi cách khởi động nên tool chưa chạy được. Hãy chụp màn hình này gửi Claude để sửa tool. (ok1=' + ok1 + ', ok2=' + ok2 + ', boot=' + ((bootM && bootM[1]) || '?') + ')');
    src = src.replace(/window\.addEventListener\("contextmenu",/, 'void("contextmenu",');
    if (names.Uen) {
      const fi = src.indexOf('function ' + names.Uen + '(');
      if (fi >= 0) {
        const seg = src.slice(fi, fi + 2000);
        const seg2 = seg.replace(/if\(([\w$]+)\(\{ta:([\w$]+),dich:([\w$]+)\}\)===0\)return\{level:"unknown",enemy:[\w$]+\.ten\};(const [\w$]+=[\w$]+\([\w$]+,[\w$]+\);return\{)/, (_, g, a, b, rest) => `const __vkAn=${g}({ta:${a},dich:${b}})===0;${rest}an:__vkAn,`);
        if (seg2 !== seg) src = src.slice(0, fi) + seg2 + src.slice(fi + 2000);
      }
    }
    src += `\n;export const __VKT={${Object.entries(names).map(([k, v]) => k + ':' + v).join(',')}};`;
    progress('Đang dựng bộ tính toán…');
    const blobUrl = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    const mod = await import(blobUrl);
    URL.revokeObjectURL(blobUrl);
    const K = mod.__VKT;
    K.bundle = url.split('/').pop();
    K.optMissing = optMissing; K.PO = PO; K.lost = missing;
    const LABELS = { xo: 'lưới kinh mạch' }; for (const o of [ANCHORS, REGEX_NAMES, ANCHORS_OPT, REGEX_OPT]) for (const [k, v] of Object.entries(o)) LABELS[k] = v[1];
    K.labels = LABELS; K.has = (...ks) => ks.every((k) => K[k]);
    K.need = (feature, ...ks) => { const bad = ks.filter((k) => !K[k]); if (bad.length) throw new Error(`Tính năng "${feature}" cần hàm game [${bad.map((k) => LABELS[k] || k).join(', ')}] mà tool chưa nhận ra sau lần cập nhật game này. Các tính năng khác vẫn dùng bình thường. Mở tab Chẩn đoán để lấy báo cáo gửi Claude.`); };
    return K;
  }

  // ───────────────────────── 2. Tiện ích ─────────────────────────
  const G = () => window.game;
  const C = () => G().env.content;
  const clone = (x) => structuredClone(x);
  const sleep0 = (() => {
    // MessageChannel: nhường luồng ngay không bị trình duyệt kẹp ≥4ms như setTimeout lồng nhau
    try { const ch = new MessageChannel(); let q = []; ch.port1.onmessage = () => { const a = q; q = []; for (const f of a) f(); }; return () => new Promise((r) => { q.push(r); ch.port2.postMessage(0); }); }
    catch { return () => new Promise((r) => setTimeout(r, 0)); }
  })();
  // Nhường luồng cho giao diện mỗi ~200ms CPU: mỗi lần nhường trình duyệt/game vẽ lại một khung (~30–60ms chờ), nhường dày (30ms) làm chờ chiếm >50% thời gian xếp; điểm và bố cục không đổi (đã đối chiếu); cập nhật tiến độ ≥250ms/lần.
  // _stp = số lượt chấm đã làm: mọi ngân sách tìm kiếm đếm theo số này (không theo đồng hồ) nên máy nhanh hay chậm đều ra cùng một bộ
  let _stp = 0;
  // _work = tổng thời gian CPU thật đã tính (không kể lúc nhường) — ngân sách thời gian của "polish" tính theo đó nên kết quả không đổi dù nhường nhiều hơn.
  let _yAt = performance.now(), _pAt = 0, _work = 0;
  const workNow = () => _work + (performance.now() - _yAt);
  const yieldIf = async (onP, frac, label) => { _stp++; const n = performance.now(); if (n - _yAt < 200) return; _work += n - _yAt; if (onP && n - _pAt > 250) { _pAt = n; onP(frac, label); } await sleep0(); _yAt = performance.now(); };
  // Bản sao nông cho phép tính: chỉ kinhMach.manh/mastery bị ghi đè (đều gán nguyên khối) nên không cần structuredClone cả nhân vật mỗi lần chấm
  /* Khóa món đang đeo: các mảnh bị khóa luôn được cộng vào mọi phép chấm (S.lockC = ứng viên {m,cells,key}) */
  /* Khóa kiểu «giữ món» (S.reqIds): mọi món đang đeo phải còn trên kinh mạch VÀ còn thông; thiếu món nào bị phạt vượt xa mọi điểm khác, vị trí tự do */
  const reqPenalty = (manh, R) => {
    if (!S.reqIds || !S.reqIds.size) return 0;
    let miss = 0;
    for (const id of S.reqIds) { const i = manh.findIndex((p) => (p.m ? p.m.item : p.item) === id); if (i < 0 || !(R && R.manh && R.manh[i] && R.manh[i].thong)) miss++; }
    return -2e6 * miss;
  };
  const LW = (m) => (S.lockC && S.lockC.length ? m.concat(S.lockC) : m);
  const nvFork = (nv0) => ({ ...nv0, kinhMach: { ...nv0.kinhMach } });
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const HE = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', bang: 'Băng', loi: 'Lôi', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
  const heTen = (h) => HE[h] ?? h;

  const nvNow = () => clone(G().state.run.nhanVat);

  // ───────────────────────── 3. Mô phỏng trận ─────────────────────────
  const enemyRosterCache=new Map();
  /* TRẬN MẪU — dựng bằng chính hàm của game, đọc từ content nên địch / sự kiện mới thêm vào là tự có, không liệt kê tên nào.
     • Phần chính: trận THẬT mà các sự kiện ở cảnh giới của nhân vật khai báo (game tự chọn địch, địch đi kèm, đồng minh, ai đánh trước, ngự thú địch).
     • Phần thử thách: tinh anh / thủ lĩnh có cảnh giới gốc gần nhân vật nhất, ở cùng cảnh giới và hơn một cảnh giới.
     • Mỗi trận đánh 2 lượt may rủi khác nhau; nhân vật vào trận với đầy khí huyết. */
  const SC_EVENT=30, SC_TOTAL=40, SC_SEEDS=2;
  const hash32=(str)=>{let h=2166136261;for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619);return h>>>0};
  const byHash=(f)=>(a,b)=>hash32(f(a))-hash32(f(b));
  const sumHp=(list)=>A(list).reduce((s,u)=>s+(u.khiHuyetToiDa||0),0);
  // Lấy n phần tử rải đều theo độ khó (tổng khí huyết phe địch), nghiêng về phía khó
  function spread(list,n){
    if(list.length<=n)return list.slice();
    const q=list.slice().sort((x,y)=>x.hp-y.hp),out=[];
    for(let i=0;i<n;i++){const t=n<2?1:i/(n-1);out.push(q[Math.min(q.length-1,Math.round(Math.sqrt(t)*(q.length-1)))])}
    const seen=new Set(out);for(const x of q.slice().reverse()){if(seen.size>=n)break;seen.add(x)}
    return [...seen];
  }
  function combatEffects(x,out,d=0){
    if(!x||typeof x!=='object'||d>12)return out;
    if(typeof x.combat==='string')out.push(x);
    for(const k in x)combatEffects(x[k],out,d+1);
    return out;
  }
  function eventScenarios(cg,tc){
    const c=C(),resolve=gameCore('encounter/encounter')?.resolveVars,request=gameCore('combat/combat')?.taoRequest,sides=gameCore('combat/setup')?.dungCacBen;
    if(!resolve||!request||!sides||!c.encounters){S.benchErr='game thiếu hàm dựng trận sự kiện';return[]}
    const run0=structuredClone(g.state.run),meta=JSON.stringify(g.state.meta||{});
    Object.assign(run0.nhanVat,{canhGioi:cg,tieuCanhGioi:tc,thuongThe:0});
    const list=[];
    for(const[id,enc]of c.encounters){const r=enc.tags?.canh_gioi;if(!r||cg<r[0]||cg>r[1])continue;const fx=combatEffects(enc.choices,[]);if(fx.length)list.push([id,enc,fx])}
    list.sort(byHash(x=>x[0]));
    const got=[],perEnemy=new Map();
    for(const[id,enc,fx]of list){
      if(got.length>=220)break;
      try{
        const rng=(k)=>S.core.fn.fromSeed('vktt|tran-mau|'+id+'|'+k);
        const env={...g.env,run:{...run0,nhanVat:structuredClone(run0.nhanVat),npc:structuredClone(run0.npc||{})},meta:JSON.parse(meta),noticeLines:[],rngFor:rng};
        const vars=resolve(env,enc,run0.viTri,{},rng('vars'));
        if(!vars)continue;
        const slot={id,slot:run0.viTri,vars,nodeFlags:{}};env.run.active=slot;env.enc=slot;
        const e=fx[hash32(id)%fx.length],req=request(env,e.combat,e,rng('req'));
        if(!req||req.realmCap||req.stageDown)continue;
        const s=sides(env,req),foes=A(s.dich);
        if(!foes.length||(perEnemy.get(req.enemyId)||0)>=2)continue;
        perEnemy.set(req.enemyId,(perEnemy.get(req.enemyId)||0)+1);
        const bands=A(s.fam?.bands).filter(b=>b.side==='dich');
        got.push({key:'sk|'+id+'|'+req.enemyId,E:foes,req,dm:A(s.dm),bands,fam:bands.length?s.fam:null,hp:sumHp(foes),hard:foes.some(u=>u.muc==='tinh_anh'||u.muc==='boss'),many:foes.length>1});
      }catch(err){S.benchErr=String(err?.message||err)}
    }
    const hard=got.filter(x=>x.hard),many=got.filter(x=>!x.hard&&x.many),one=got.filter(x=>!x.hard&&!x.many);
    const out=[...spread(hard,14),...spread(many,12)];
    out.push(...spread(one,SC_EVENT-out.length));
    if(out.length<SC_EVENT){const seen=new Set(out);out.push(...spread(got.filter(x=>!seen.has(x)),SC_EVENT-out.length))}
    return out;
  }
  function challengeScenarios(cg,tc,n){
    const K=S.core,c=C(),out=[];
    const pool=[...c.enemies].filter(([,d])=>d&&(d.muc==='tinh_anh'||d.muc==='boss')&&!d.guong).sort(byHash(x=>x[0]));
    // cảnh giới gốc gần nhất trước; trong cùng khoảng cách, xen kẽ thủ lĩnh và tinh anh
    const dist=(d)=>Math.abs((d.canh_gioi??0)-cg);
    const boss=pool.filter(x=>x[1].muc==='boss').sort((a,b)=>dist(a[1])-dist(b[1])),elite=pool.filter(x=>x[1].muc!=='boss').sort((a,b)=>dist(a[1])-dist(b[1]));
    const picked=[];for(let i=0;picked.length<n&&(i<boss.length||i<elite.length);i++){if(boss[i])picked.push(boss[i]);if(elite[i]&&picked.length<n)picked.push(elite[i])}
    const higher=Math.round(picked.length*.3);
    picked.forEach(([id,def],i)=>{
      const up=i>=picked.length-higher,rc=up?cg+1:cg,rt=up?0:(tc+i)%4;
      try{const u=K.Ga({...def,canh_gioi:rc,tieu_canh_gioi:rt},c,{muc:def.muc});out.push({key:'tt|'+id+'|'+rc+'.'+rt,E:[u],req:{enemyId:id},dm:[],bands:[],fam:null,hp:sumHp([u])})}
      catch(err){S.benchErr=String(err?.message||err)}
    });
    return out;
  }
  function allGameEnemies(cg,tcP=0){
    const c=C(),key=`${S.core.bundle||'game'}|${cg}.${tcP}|${c.enemies.size}|${c.encounters?.size||0}|${g.state.run?.seed||''}`;
    if(enemyRosterCache.has(key))return enemyRosterCache.get(key);
    const ev=eventScenarios(cg,tcP);
    const base=[...ev,...challengeScenarios(cg,tcP,SC_TOTAL-ev.length)];
    const out=[];
    for(let k=0;k<SC_SEEDS;k++)for(const sc of base)out.push({...sc,id:sc.key+'|'+k,seed:hash32(sc.key+'|'+k)});
    out.base=base.length;
    enemyRosterCache.set(key,out);return out
  }
  const benchEnemies=allGameEnemies;
  // Khi tìm kiếm (ủ nhiệt / lấp hố / đánh bóng) chỉ mô phỏng một phần trận mẫu (rải đều theo cảnh giới + tiểu cảnh); bước chấm kết quả cuối vẫn dùng đủ bộ.
  // Tu luyện gần như không cần trận (trọng số 0,05) nên lấy rất ít. Trước đây mỗi lần chấm chạy 60 trận → ~43% thời gian nằm ở mô phỏng trận.
  const benchFast=(cg,tc,mode)=>{const all=allGameEnemies(cg,tc),n=all.base||all.length,k=mode==='tu'?10:1;if(n<=8)return all.slice(0,n);
    // mỗi trận một lượt may rủi; rải đều các loại trận
    const out=[];for(let i=0;i<n;i+=k)out.push(all[i+(all.length>n&&(i/k)%2?n:0)]);return out};
  /* Phẩm đồ lấp hố. Game không nhân sức theo phẩm (số liệu nằm sẵn trong từng món; phẩm thấp so với pháp lực còn bị trần chiêu và giảm hiệu ứng đồ cũ),
     nên một món phẩm thấp so với cảnh giới đóng góp gần như 0. Điểm cộng "lấp ô / thêm mảnh" chỉ là mồi cho thuật toán — không được tính cho món quá thấp phẩm,
     và packFill (pha lấp hố cuối) không nhét món đó. Ngưỡng: phẩm ≥ phẩm chuẩn − khoảng cho phép (mặc định 2). */
  const fillGap=()=>{const g=S.pref&&S.pref.fillGap;return Number.isFinite(g)?g:2};
  const qualFill=id=>{const it=C().items.get(id);if(!it)return true;const ph=it.pham_cap||1;if(ph>=8)return true;const ref=S.pref&&S.pref._refPham;return !ref||ph>=ref-fillGap()};
  const fillStat=list=>{let f=0,n=0,low=0;for(const p of list){const id=p.m?p.m.item:p.item;if(qualFill(id)){f+=p.cells?p.cells.length:0;n++}else low++}return{f,n,low}};
  /* Đồng hành (quỷ hồn, thi, linh thú, khôi lỗi, cổ trùng): game tự quyết con nào ra trận và mạnh bao nhiêu theo ĐÚNG bộ kinh mạch đang xét
     (tâm pháp mở loại, phẩm công pháp, ngân sách thần thức) — gọi thẳng hàm dựng trận của game, không tự tính. */
  function companionsOf(nv) {
    if (!(nv.familiars || []).length) return null;
    try {
      const s = gameCore('combat/familiar')?.familiarSetup?.({ run: { nhanVat: nv }, content: C() }, {});
      return s?.roster?.some((x) => x.state === 'field') ? s : null;
    } catch (err) { S.famErr = String(err?.message || err); return null; }
  }
  // Giả định cho phái ngự linh: coi như có đủ đồng hành đúng loại ở cảnh giới hiện tại (khuôn lấy từ game, tư chất trung bình); game vẫn giới hạn số con theo thần thức
  function assumeCompanions(nv, school) {
    const kinds = A(SchoolDB.def(school)?.nl); if (!kinds.length) return null;
    const create = gameCore('familiar/familiar')?.createFamiliar, c = C();
    if (typeof create !== 'function') return null;
    const me = { ...nv, familiars: [], familiarSlots: [] }, meta = JSON.parse(JSON.stringify(g.state.meta || {}));
    const env = { run: { nhanVat: me }, content: c, meta, rngFor: (k) => S.core.fn.fromSeed('vktt|dong-hanh|' + k + '|' + me.familiars.length) };
    const names = [];
    for (const kind of kinds) {
      const all = [...c.enemies.values()].filter((e) => A(e.ngu_linh?.loai).includes(kind) && e.muc !== 'boss' && (e.canh_gioi ?? 0) <= nv.canhGioi);
      if (!all.length) continue;
      const power = (e) => (e.canh_gioi ?? 0) * 1000 + (e.he_so_suc?.khi_huyet ?? 1) * (e.he_so_suc?.sat_thuong ?? 1);
      const t = all.sort((a, b) => power(b) - power(a) || String(a.id).localeCompare(String(b.id)))[0];
      for (let i = 0; i < 3; i++) {
        try { const f = create(env, { kind, template: t.id, aptitude: 3, stage: nv.tieuCanhGioi }); me.familiarSlots.push(f.id); } catch (err) { S.famErr = String(err?.message || err); }
      }
      names.push(t.ten);
    }
    if (!me.familiars.length) return null;
    nv.familiars = me.familiars; nv.familiarSlots = me.familiarSlots;
    return names;
  }
  /* Gỡ công pháp mở loại (kể cả chốc lát khi xếp lại) là game thu đồng hành về túi. Nên khi tính, xét MỌI con đang có (mạnh trước),
     game tự chọn con ra trận theo loại đã mở và thần thức; khi xếp xong thì cho đúng các con đó ra trận lại. Linh thú (ô riêng) giữ nguyên. */
  function rankOwnCompanions(nv) {
    const can = gameCore('familiar/familiar')?.canDeploy, cur = new Set(A(nv.familiarSlots));
    const rank = (f) => (Number(f.realm) || 0) * 100 + (Number(f.stage) || 0) * 10 + (Number(f.aptitude) || 0);
    return A(nv.familiars).filter((f) => f && f.kind !== 'linh_thu' && (!can || can(f)))
      .sort((a, b) => rank(b) - rank(a) || (cur.has(b.id) ? 1 : 0) - (cur.has(a.id) ? 1 : 0) || String(a.id).localeCompare(String(b.id))).map((f) => f.id);
  }
  function fieldedWith(nv0, manh) {
    const n = clone(nv0); n.kinhMach.manh = A(manh).map((x) => ({ ...(x.m || x) }));
    return A(companionsOf(n)?.roster).filter((x) => x.kind !== 'linh_thu').map((x) => ({ id: x.familiarId, name: x.name }));
  }
  const nameList = (l) => { const m = new Map(); for (const x of l) m.set(x.name, (m.get(x.name) || 0) + 1); return [...m].map(([n, k]) => (k > 1 ? n + ' ×' + k : n)).join(', '); };
  function deployCompanions(dh) {
    const g = G(), sl = gameCore('familiar/slots'), slots = () => A(g.state.run.nhanVat.familiarSlots);
    if (!sl?.equipFamiliar || !sl?.unequipFamiliar || typeof g.familiarAct !== 'function') return ' Hãy tự cho ra trận: ' + nameList(dh) + '.';
    const act = (fn, id) => { try { g.familiarAct((env) => { const f = A(env.run.nhanVat.familiars).find((x) => x.id === id); return f ? fn(env, f) : undefined; }); } catch (err) { S.famErr = String(err?.message || err); } };
    const same = slots().filter(Boolean).join() === dh.map((x) => x.id).join();
    if (!same) {
      for (const id of slots().filter(Boolean)) act(sl.unequipFamiliar, id);
      for (const x of dh) act(sl.equipFamiliar, x.id);
    }
    g.state.error && g.store?.setState?.({ error: undefined });
    const now = new Set(slots()), on = dh.filter((x) => now.has(x.id)), off = dh.filter((x) => !now.has(x.id));
    return (on.length ? ' Đồng hành ra trận: ' + nameList(on) + '.' : '') + (off.length ? ' Chưa cho ra trận được: ' + nameList(off) + ' (vào Ngự linh đài cho ra trận).' : '');
  }
  const fightMemo = new Map();
  const jk = (o) => JSON.stringify(o, (k, v) => (v instanceof Map || v instanceof Set ? [...v] : v));
  function fight(P, sc, fam) {
    const key = jk(P) + '§' + sc.id + (fam ? '§' + jk(fam) : '');
    let r = fightMemo.get(key);
    if (r) return r;
    const x = fightRun(P, sc, fam);
    r = { thang: x.thang, nHiep: x.nHiep, khiHuyetThapNhat: x.khiHuyetThapNhat, stTa: x.stTa, ketQua: x.ketQua && { enemyFled: x.ketQua.enemyFled } };
    if (fightMemo.size > 60000) fightMemo.clear();
    fightMemo.set(key, r);
    return r;
  }
  function fightRun(P, sc, fam) {
    try {
      const ta = structuredClone(P), mult = sc.req.playerPower;
      if (mult && mult !== 1) { // giống game: hệ số sức người chơi của riêng trận đó
        if (ta.spellPower !== undefined) ta.spellPower *= mult;
        if (ta.bodyPower !== undefined) ta.bodyPower *= mult;
        ta.chieu = ta.chieu.map((m) => ({ ...m, uy: m.uy * mult }));
      }
      const f = sc.bands.length ? { ...(fam || { ...sc.fam, roster: [] }), bands: sc.bands } : fam;
      const tran = gameCore('combat/setup').taoTran(ta, structuredClone(sc.E), structuredClone(sc.req), sc.seed, structuredClone(sc.dm), f ? structuredClone(f) : null);
      return gameCore('combat/autoCombat').moPhongTran(tran, C());
    } catch (err) { S.famErr = String(err?.message || err); }
    return { thang: false, nHiep: 30, khiHuyetThapNhat: 0, stTa: 0 };
  }

  // ───────────────────────── 4. Tối ưu kinh mạch ─────────────────────────

  // Khớp phái: dùng bảng `schools` của game (SchoolDB) — tag/hệ/ngự linh đều đọc từ content, không gán cứng
  const BUILD_TAGS=new Proxy({},{get:()=>[]});
  const NL_BUILD=new Proxy({},{get:(_,k)=>{const d=typeof k==='string'?SchoolDB.def(k):null;return d&&!d.hasTag&&!d.heOnly&&d.nl.length?d.nl[0]:undefined}});
  const schoolMatch=(school,_tags,_raw,it)=>school&&school!=='tu_do'&&SchoolDB.matchItem(school,it);
  function itemElements(it){const hs=A(it?.he);return hs.length?hs:['vo_sac']}
  // Luật tà của game (evilSchoolOf) — gọi trực tiếp hàm của game
  function evilSchoolG(it){return SchoolDB.evilOf(it)}
  function itemAlignment(it){return evilSchoolG(it)?'ta':'chinh'}
  /* Đồ tà (ma/huyết, thi, quỷ, độc cổ, hợp hoan, nghịch) chỉ dùng khi nhân vật đã là tà tu hoặc người dùng chọn hẳn lối tà.
     Chính đạo mà xếp đồ tà vào lưới thì phần ô tà vượt ngưỡng sẽ đẩy đạo đồ sang tà đạo (game: Ol/XC). */
  function evilBlocked(nv,it,school){return !!evilSchoolG(it)&&(nv?.path??'chinh')!=='ta'&&!SchoolDB.isTa(school)}
  // Hệ số phản phệ của thể chất (dac_tinh.phan_phe, mặc định 1): đột phá −min(15%, 3% × điểm nghịch × hệ số)
  function phanPheMul(nv){try{return Number(C().theChat?.get?.(nv?.theChat)?.dac_tinh?.phan_phe??1)||1}catch{return 1}}
  function breakPenalty(nghich,nv){return Math.min(0.15,0.03*(nghich||0)*phanPheMul(nv))}
  function chosenElements(){const p=S.pref||{},subs=A(p.subs).filter(x=>x&&x!=='none'&&x!==p.mainElement);return{main:p.mainElement||'auto',subs}}
  function preferenceScore(manh,mode){const p=S.pref||{},tags=BUILD_TAGS[p.school]||[],chosen=chosenElements(),Cc=C();let z=0;for(const q of manh){const it=Cc.items.get(q?.m?.item||q?.item);if(!it)continue;const raw=[...A(it.tag),...TP(it.tran_phai)],hs=itemElements(it);if(schoolMatch(p.school,tags,raw,it))z+=mode==='danh'?55:mode==='tu'?70:60;if(chosen.main!=='auto'&&hs.includes(chosen.main))z+=mode==='danh'?10:12;for(const [i,h]of chosen.subs.entries())if(hs.includes(h))z+=Math.max(2,8-i);const align=itemAlignment(it);if(p.alignment&&p.alignment!=='auto')z+=align===p.alignment?14:-18}return z}
  /* Thống kê phái trên một cách xếp. Game nhận phái theo SỐ Ô của mảnh đã thông (không phải số món), cần ≥ SCHOOL_RECOGNIZE_SHARE (0,4).
     Mức 2/3 (pathW≥2) = bắt buộc đạt ngưỡng nhận phái; mức 1 chỉ nghiêng về phái, không ép ngưỡng. */
  function schoolStats(manh,mode){
    const school=S.pref?.school||'tu_do';
    if(school==='tu_do')return{main:school,total:manh.length,matched:manh.length,need:0,deficit:0,cTotal:0,cMatched:0,cNeed:0,cDeficit:0};
    let total=0,matched=0,cTotal=0,cMatched=0;
    for(const q of manh){const it=C().items.get(q?.m?.item||q?.item);if(!it)continue;const n=q.cells?q.cells.length:cellCount(it);total++;cTotal+=n;if(schoolMatch(school,null,null,it)){matched++;cMatched+=n}}
    const pw=Number((S.pref&&(S.pref.pathW??S.pref.w))||0);
    const strict=pw>=2&&!(S.pref&&(S.pref._rx||S.pref._short))&&SchoolDB.gridRecognized(school)&&!(S.pref&&S.pref._poolMatch===0);
    let cNeed=(cTotal&&strict)?Math.ceil(cTotal*SchoolDB.recognize()-1e-9):0;
    // Game chọn phái chiếm NHIỀU ô nhất (hòa → phái xếp trước theo tên khóa). Chỉ đủ 40% mà phái khác bằng/hơn thì game nhận phái khác → phải hơn mọi phái khác
    const gk=SchoolDB.shadowOf(school)||school; // phái «bóng» (vd Huyết tu) game tính vào phái mẹ → so với phái mẹ
    if(cNeed&&SchoolDB.list().some(x=>x.k===gk)){
      const cnt=new Map();
      for(const q of manh){const it=C().items.get(q?.m?.item||q?.item);if(!it)continue;const g=SchoolDB.gameSchoolOf(it);if(g&&g!==gk)cnt.set(g,(cnt.get(g)||0)+(q.cells?q.cells.length:cellCount(it)))}
      for(const [g,n] of cnt)cNeed=Math.max(cNeed,n+(gk.localeCompare(g)<0?0:1));
    }
    return{main:school,total,matched,need:0,deficit:0,cTotal,cMatched,cNeed,cDeficit:Math.max(0,cNeed-cMatched),cFrac:cNeed?Math.max(0,cNeed/cTotal-cMatched/cTotal):0};
  }
  // Điều kiện bắt buộc của từng lối (đọc từ code game): Thể tu cần tâm pháp nhãn "the" đang thông (D4 → chiêu thể đánh bằng khí huyết);
  // lối ngự linh cần công pháp mở đúng loại ô; Kiếm tu cần kiếm ra chiêu đang thông. Thiếu thì bị trừ, đủ thì cộng — chỉ khi đã chọn theo lối.
  function schoolReqScore(nv,R){
    const school=S.pref?.school||'tu_do',pw=Number((S.pref&&(S.pref.pathW??S.pref.w))||0);
    if(school==='tu_do'||pw<1||SchoolDB.def(school)?.heOnly)return 0;
    const Cc=C(),th=[];A(nv.kinhMach?.manh).forEach((m,i)=>{const it=Cc.items.get(m.item);if(it&&R.manh?.[i]?.thong)th.push(it)});
    let s=0;const ok=b=>{s+=b?2500:-2500};
    if(school==='the')ok(th.some(it=>it.loai==='cong_phap'&&!it.chieu&&A(it.tag).includes('the')));
    if(NL_BUILD[school]!==undefined)ok(th.some(it=>it.loai==='cong_phap'&&it.ngu_linh&&it.ngu_linh.loai===NL_BUILD[school]));
    if(school==='kiem')ok(th.some(it=>it.chieu&&A(it.tag).includes('kiem')));
    return s;
  }
  function schoolDominanceScore(manh,mode){
    const x=schoolStats(manh,mode);
    if(x.main==='tu_do'||x.total<1)return 0; // kể cả bộ 1 món: trước đây <2 là kẽ hở — 1 món sai phái thoát phạt, còn bộ đủ phái bị trừ «nghịch» nên tool co về 1 món sai phái
    const pw=Number((S.pref&&(S.pref.pathW??S.pref.w))||0);
    // Mức «Đủ phái»/«Thuần phái»: chưa đạt ngưỡng nhận phái của game là điều kiện loại (phạt vượt xa mọi điểm trận/tu luyện), càng thiếu ô càng bị phạt nặng
    // Phái ngự linh (game không nhận qua lưới): mức ≥«Đủ phái» đòi tối thiểu 2 món ngự linh phù hợp (thiếu món nào phạt nặng); thông số này là quy ước của tool, không phải luật game
    if(pw>=2&&!SchoolDB.gridRecognized(x.main)&&!(S.pref&&S.pref._short))return -4e5*Math.max(0,Math.min(2,x.total)-x.matched);
    if(x.cDeficit)return -1e6-6e6*x.cFrac; // theo TỈ LỆ còn thiếu (không theo số ô) để khi phái quá ít đồ, tool không co bộ về vài mảnh
    // Mức «Nghiêng về phái»: thưởng theo số ô đúng phái (không ép)
    if(pw===1||(S.pref&&S.pref._short))return 6000*x.cMatched*(mode==="tu"?.6:1);
    return 0;
  }
  // Game: mC=1/3 — ô tà trên các ô đang thông ≥ 1/3 → path = tà; ngược lại chính
  // Đồng thời độ phủ lối (số ô mảnh khớp lối / tổng ô mảnh thông) nên > 1/3 khi đã chọn lối
  function pathShareInfo(manh){
    const c=C(), school=S.pref?.school||'tu_do';
    const tags=BUILD_TAGS[school]||[];
    let cells=0, matchCells=0, evilCells=0;
    const pieces=[];
    for(const q of manh){
      const id=q?.m?.item||q?.item; const it=c.items.get(id); if(!it)continue;
      const n=q.cells?q.cells.length:cellCount(it);
      cells+=n;
      const raw=[...A(it.tag),...TP(it.tran_phai)];
      if(school!=='tu_do'&&schoolMatch(school,tags,raw,it))matchCells+=n;
      const evil=itemAlignment(it)==='ta';
      if(evil)evilCells+=n;
      pieces.push({id,n,match:school==='tu_do'||schoolMatch(school,tags,raw,it),evil});
    }
    const mC=pathShareGame();
    const shareMatch=cells?matchCells/cells:0;
    const shareEvil=cells?evilCells/cells:0;
    const wantTa=SchoolDB.wantsTa(school)||(S.pref&&S.pref.alignment==='ta');
    const path=shareEvil>=mC-1e-9?'ta':'chinh';
    return {cells,matchCells,evilCells,shareMatch,shareEvil,path,wantTa,mC,okPath:school==='tu_do'?true:(shareMatch>=mC-1e-9),okAlign:wantTa?(path==='ta'):(path==='chinh')};
  }
  function pathShareScore(manh,mode){
    const k=mode==='tu'?0:mode==='can'?.4:.25,p=pathShareInfo(manh);
    const pw=Number((S.pref&&(S.pref.pathW??S.pref.w))||0);
    let s=0;
    const st=schoolStats(manh,mode);
    if(st.main!=='tu_do'){
      // mức 3: món ngoài phái bị phạt mạnh (chỉ còn tâm pháp nền); mức 2: phạt nhẹ; mức 1: gần như không phạt
      if(pw>=1)s-=Math.max(0,st.total-st.matched)*((S.pref&&S.pref._short)?120:pw>=3?800:pw>=2?350:120)*k;
    }
    if(!p.okAlign)s-=25000;
    else s+=3000;
    return s;
  }
  function ruleAudit(nv,R){const pieces=[];for(let i=0;i<A(nv.kinhMach?.manh).length;i++){const m=nv.kinhMach.manh[i],it=C().items.get(m.item),rm=A(R.manh)[i];if(!it)continue;pieces.push({id:m.item,name:it.ten,alignment:itemAlignment(it),elements:itemElements(it),connected:Boolean(rm?.thong),color:rm?.mau??1,generation:rm?.sinhKhac??1,intrinsic:rm?.noiTai??1,route:rm?.kinhLo??1,acupoint:rm?.huyet??1,isEvil:itemAlignment(it)==='ta'&&it.loai==='cong_phap'})}return{pieces,dead:pieces.filter(x=>!x.connected).length,evilActive:pieces.filter(x=>x.isEvil&&x.connected).length,evilTotal:pieces.filter(x=>x.isEvil).length}}
  /* Mô hình linh lực theo đúng lượt đánh của game (AW/pa/bm trong code game):
     - Trong MỘT lượt, nhân vật tung nhiều chiêu liên tiếp (tối đa 8 chiêu công/khống chế, mỗi lần chọn chiêu mạnh nhất đã hết hồi và còn đủ linh lực),
       cộng 1 chiêu thủ (nếu có), rồi đánh thường miễn phí và kết lượt. Tung chiêu KHÔNG kết lượt.
     - Hồi chiêu: sau khi tung ở lượt h, chiêu dùng lại được ở lượt h+hoi+1 (tần suất 1/(hoi+1) lượt — game cũng dùng V5(hoi)=1/(hoi+1)).
     - Linh lực: bắt đầu trận đầy bình (linhLucToiDa); cuối mỗi lượt hồi linhLucMoiLuot (không vượt bình).
     Yêu cầu của người chơi: linh lực tiêu hao mỗi lượt phải ≤ linh lực hồi mỗi lượt (không sống nhờ bình). Nên lượt có giới hạn chỉ cho 1 lượt hồi làm vốn đầu, không tính cả bình.
     Mô phỏng 16 lượt hai lần: (a) không giới hạn linh lực, (b) chỉ dựa vào hồi mỗi lượt. eff = uy chiêu công thực tung / uy lý tưởng.
     D = linh lực tiêu hao MỖI LƯỢT khi tung đủ mọi chiêu đến hạn (tổng phí của các chiêu tung trong lượt, trung bình theo tần suất hồi chiêu). */
  function spiritModel(P){
    const ll=P.linhLucMoiLuot||0,maxll=P.linhLucToiDa!=null?P.linhLucToiDa:ll*3,T=16;
    const all=(P.chieu||[]).filter(x=>x&&x.dang&&(x.uy||0)>0).map(x=>({phi:Math.max(0,x.phi||0),per:Math.max(0,x.hoi||0)+1,uy:x.uy||0,atk:x.dang==='cong'||x.dang==='khong_che',def:x.dang==='thu'}));
    const sk=all.filter(x=>x.atk||x.def);
    if(!sk.length)return{n:0,eff:0,D:0,sumPer:0,ll,maxll,avgUy:0,castRate:0,starved:0,sustain:true,minCost:0,spend:0,burst:0};
    const run=lim=>{const cd=sk.map(()=>0);let sp=Math.min(maxll,ll),atkUy=0,cast=0,spent=0,starve=0,sSteady=0,burst=0,atkSteady=0;
      for(let t=0;t<T;t++){if(t>0)sp=Math.min(maxll,sp+ll);
        let tSpent=0;
        const ok=i=>cd[i]<=t&&(!lim||sk[i].phi<=sp+1e-9);
        // 1 chiêu thủ (mạnh nhất đã hết hồi), như AW
        let bd=-1;for(let i=0;i<sk.length;i++){if(!sk[i].def||cd[i]>t)continue;if(!ok(i)){if(lim)starve++;continue}if(bd<0||sk[i].uy>sk[bd].uy)bd=i}
        if(bd>=0){cd[bd]=t+sk[bd].per;cast++;tSpent+=sk[bd].phi;if(lim)sp-=sk[bd].phi}
        // tối đa 8 chiêu công / khống chế: mỗi lần chọn chiêu mạnh nhất còn tung được
        for(let k=0;k<8;k++){let b=-1;for(let i=0;i<sk.length;i++){if(!sk[i].atk||cd[i]>t)continue;if(!ok(i))continue;if(b<0||sk[i].uy>sk[b].uy)b=i}
          if(b<0)break;cd[b]=t+sk[b].per;cast++;atkUy+=sk[b].uy;if(t>=T/2)atkSteady+=sk[b].uy;tSpent+=sk[b].phi;if(lim)sp-=sk[b].phi}
        if(lim&&sk.some((x,i)=>x.atk&&cd[i]<=t&&x.phi>sp+1e-9))starve++;
        spent+=tSpent;if(t>=T/2)sSteady+=tSpent;if(t===0)burst=tSpent}
      return{atkUy,atkSteady,cast,starve,spent,sSteady,burst}};
    const a=run(false),b=run(true),sumPer=sk.reduce((x,y)=>x+y.phi/y.per,0);
    const eff=a.atkUy>0?Math.min(1,b.atkUy/a.atkUy):1,effS=a.atkSteady>0?Math.min(1,b.atkSteady/a.atkSteady):1,D=a.sSteady/(T/2);
    return{n:sk.length,eff,effSteady:effS,D,sumPer,ll,maxll,avgUy:b.atkUy/T,castRate:b.cast/T,starved:b.starve,sustain:D<=ll+1e-9&&eff>=0.9&&effS>=0.85,minCost:Math.min(...sk.map(x=>x.phi)),spend:b.spent/T,burst:a.burst}}
  function meridianQuality(R,P,mode){const live=(R.manh||[]).filter(Boolean),dead=live.filter(x=>!x.thong).length,connected=live.length-dead,heSo=live.reduce((a,x)=>a+(x.heSo||0),0),huyet=live.filter(x=>(x.huyet||1)>1).length,nghich=R.diemNghich||0,ll=P.linhLucMoiLuot||0,maxll=P.linhLucToiDa||ll*3,costs=(P.chieu||[]).filter(x=>x.dang&&x.phi>0).map(x=>x.phi),minCost=costs.length?Math.min(...costs):0,maxCost=costs.length?Math.max(...costs):0,castReady=!minCost||ll>=minCost,burstReady=!maxCost||maxll>=maxCost;
    // nghịch: game trừ đột phá 3%/điểm (trần 15%) — mode tu gần như không chấp nhận
    let score=connected*3-dead*200000-nghich*(mode==='tu'?5000:mode==='danh'?20:80);
    // Linh lực: không chỉ so 1 chỉ số — mô phỏng xoay vòng chiêu có hồi chiêu + bình linh lực (spiritModel). Thiếu linh lực để đánh = phế.
    const sp=spiritModel(P),sustain=sp.sustain,short=1-sp.eff;
    if(mode==='danh')score+=ll*6+(castReady?40:-8000)+(sustain?50:-2500)-short*30000-(sp.eff<0.6?8000:0)+sp.eff*400-Math.max(0,sp.D-ll)*300+(burstReady?15:-200);
    else if(mode==='tu')score+=ll*1+(castReady?5:0)-short*2500;
    else score+=ll*3+(castReady?20:-1500)-short*9000-(sp.eff<0.5?4000:0)+(sustain?15:-400)-Math.max(0,sp.D-ll)*150;
    return{score,dead,connected,heSo,huyet,nghich,ll,maxll,minCost,maxCost,castReady,burstReady,sp,sustain}}
  function meridianAudit(nv,R,P){const Cc=C(),roles={tam:0,dau:0,phap:0,bao:0},pieces=[];for(let i=0;i<(nv.kinhMach.manh||[]).length;i++){const m=nv.kinhMach.manh[i],it=Cc.items.get(m.item),rm=(R.manh||[])[i];if(!it)continue;let role='Khác';if(it.loai==='cong_phap'){if(it.chieu){roles.dau++;role='Đấu pháp'}else{roles.tam++;role='Tâm pháp'}}else if(it.loai==='phap_khi'){if(it.chieu){roles.phap++;role='Pháp khí'}else{roles.bao++;role='Bảo vật'}}pieces.push({id:m.item,ten:it.ten,role,thong:!!rm?.thong,heSo:rm?.heSo||0,huyet:(rm?.huyet||1)>1,kinhLo:rm?.kinhLo||1,mau:rm?.mau||1,sinhKhac:rm?.sinhKhac||1,noiTai:rm?.noiTai||1})}return{roles,pieces,...meridianQuality(R,P,'danh')}}
  /* Thành thạo (masteryMult): Hg = 0.5 + 0.5·thành thạo; món mới chưa lĩnh ngộ bắt đầu ở 0 (×0.5), viên mãn 500 năm ×1.1.
     Game xem trước đúng như vậy; Rt không tự đặt, nên phải đặt tay — nếu không món mới bị chấm cao hơn thực tế gấp đôi. */
  function applyMastery(nv){
    if(S.pref&&S.pref.hypo)return nv; // giả định: coi như đã tu thành thạo
    try{
      const km=nv.kinhMach,learned=new Set(km.daLinhNgo||[]),m={...(km.mastery||{})};
      const nlf=window.tuTien?.core?.['character/kinh_mach']?.namLinhNgo,c=C();
      for(const p of A(km.manh)){
        if(learned.has(p.item)||m[p.item]!==undefined)continue;
        const it=c.items.get(p.item);
        if(it&&(typeof nlf!=='function'||Number(nlf(it))>0))m[p.item]=0;
      }
      km.mastery=m;
    }catch{}
    return nv;
  }
  // Đọc thẳng hàm của game: tỉ lệ đột phá (chuanBiDotPha) + tu vi mỗi năm bế quan (chuanBiBeQuan) cho bộ kinh mạch đang xét
  function gameCultCtx(nv){const K=S.core,r={...g.state.run,nhanVat:nv};r.rngKeys??={};const meta=g.state.meta||{},rng=new K.fn(r.rng||[1]),cache=new Map();return{...g.env,run:r,meta,rng,enc:r.active,noticeLines:[],rngFor(key){let x=cache.get(key);if(!x){const seed=Object.hasOwn(r.rngKeys,key)?r.rngKeys[key]:undefined;x=seed===undefined?K.fn.fromSeed(`${r.seed}|rng|${key}`):new K.fn(seed);cache.set(key,x)}return x}}}
  function gameCult(nv){const K=S.core;if(!K||!K.kR||!K.to)return null;try{const c=gameCultCtx(nv),h=K.kR(c,{dan:[],thieuDot:0}),b=K.to(c);const tv=b&&!b.chan&&isFinite(b.tuViNam)?b.tuViNam:null;return{tiLe:isFinite(h.tiLe)&&h.tiLe>0?h.tiLe:0,tuVi:tv}}catch{return null}}
  /* Sức dẫn kinh mạch (game 0.3.1): tổng tu luyện từ mảnh vượt +60% thì bị nén dần. Dùng đúng hàm của game nếu có. */
  const tocReal=(R)=>{const t=(R&&R.biDong&&R.biDong.toc_do)||0;try{const f=S.core&&S.core.Bj;if(f&&t>0){const v=f(t);if(Number.isFinite(v))return v}}catch{}return t};
  /* Hàm dựng nhân vật đấu của game duyệt toàn bộ túi ở MỖI lần chấm; công pháp/pháp khí nằm trong túi mà không đặt lên kinh mạch
     không tham gia trận, nên chỉ đưa vào: đồ không phải công pháp/pháp khí + các món đang đặt. Túi càng nhiều đồ càng đỡ. */
  const _restBag = new WeakMap();
  function slimBag(nv, nv0) {
    let rest = _restBag.get(nv0);
    if (!rest) { rest = Object.entries(nv0.tuiDo || {}).filter(([id]) => { const it = C().items.get(id); return !(it && (it.loai === 'cong_phap' || it.loai === 'phap_khi')); }); _restBag.set(nv0, rest); }
    const t = Object.fromEntries(rest);
    for (const m of nv.kinhMach.manh) if (nv.tuiDo && nv.tuiDo[m.item] != null) t[m.item] = nv.tuiDo[m.item];
    return { ...nv, tuiDo: t };
  }
  function makeEval(nv0,enemies,mode){const K=S.core,c=C(),cache=new Map();let refTu;return (manh0,thr)=>{const manh=LW(manh0);const key=mode+'|'+manh.map(p=>p.key).sort().join('|');if(cache.has(key))return cache.get(key);const nv=nvFork(nv0);nv.kinhMach.manh=manh.map(p=>({...p.m}));applyMastery(nv);nv.thuongThe=0;const R=K.Rt(nv,c),P=K.Vr(slimBag(nv,nv0),c),mq=meridianQuality(R,P,mode),dead=mq.dead;let gc=null;if(!dead&&mode!=='danh'){if(refTu===undefined){const n0=clone(nv0);n0.kinhMach.manh=[];refTu=gameCult(n0)?.tuVi||0}gc=gameCult(nv)}let fightScore=0,wins=0;const fam=dead?null:companionsOf(nv);let ub0=null;if(thr!==undefined&&!dead&&mode!=='tu'){const fs1=fillStat(manh),sp1=mq.sp||spiritModel(P),toc1=tocReal(R),dp1=R.biDong?.dot_pha||0;
        let x=preferenceScore(manh,mode)+schoolDominanceScore(manh,mode)+pathShareScore(manh,mode)+schoolReqScore(nv,R)+reqPenalty(manh,R);
        for(const p of manh){const it0=C().items.get(p.m?p.m.item:p.item);if(it0&&evilBlocked(nv0,it0,S.pref&&S.pref.school))x-=4000}
        if(mode==='danh'){const ll=P.linhLucMoiLuot||0;if(sp1.n&&sp1.minCost&&ll<sp1.minCost&&sp1.maxll<sp1.minCost)x-=12000;if(sp1.n<1)x-=6000;
          x+=mq.score*0.3+toc1*15+dp1*8-(mq.nghich||0)*30+fs1.f*22+(fs1.n-fs1.low*6)*40+ll*10+sp1.n*80;ub0={base:x,win:8000,f:6}}
        else{const ktm0=R.biDong?.khang_tam_ma||0;let ktm1=ktm0;try{if(K.dmc&&ktm0>0){const v=K.dmc(ktm0);if(Number.isFinite(v))ktm1=v}}catch{}
          const de=Math.min(0.12,Math.max(0,dp1)),ph=breakPenalty(mq.nghich||0,nv),cult=gc&&gc.tuVi!==null?Math.max(0,de*30000-ph*20000+gc.tiLe*8000+((gc.tuVi!==null&&refTu>0?gc.tuVi/refTu-1:toc1))*1000+ktm1*150):Math.max(0,toc1*2200+de*8000-ph*8000+ktm1*400);
          x+=cult*.45+mq.score+((toc1<=0?-15000:0)+(de<=0?-20000:0))-(mq.nghich||0)*3000+fs1.f*32+(fs1.n-fs1.low*6)*60;ub0={base:x,win:500,f:1}}}
      let left=enemies.length;if(!dead)for(const sc of enemies){
        // Trận thắng cho tối đa 180 điểm trận: ngay cả thắng hết phần còn lại mà vẫn dưới ngưỡng thì cách xếp này chắc chắn bị loại
        if(ub0){const ub=ub0.base+(wins+left)*ub0.win+(fightScore+180*left)*ub0.f;if(ub<thr-1)return{s:ub,wins,n:enemies.length,P,R,mq,school:schoolStats(manh),cut:true}}left--;const r=fight(P,sc,fam),hp=Math.max(0,Math.min(1,(r.khiHuyetThapNhat||0)/Math.max(1,P.khiHuyetToiDa))),dealt=Math.min(1,(r.stTa||0)*Math.max(1,r.nHiep||1)/Math.max(1,sc.hp));if(r.thang){wins++;fightScore+=100+30*hp+50/Math.max(1,r.nHiep||1)}else if(r.ketQua&&r.ketQua.enemyFled){wins++;fightScore+=70+15*hp}else fightScore+=45*dealt}const toc=tocReal(R),dp=R.biDong?.dot_pha||0,ktm=(()=>{const raw=R.biDong?.khang_tam_ma||0;try{if(K.dmc&&raw>0){const v=K.dmc(raw);if(Number.isFinite(v))return v}}catch{}return raw})(),nghich=mq.nghich||0;
      // Code game: phản phệ đột phá = min(0.15, 0.03*diemNghich*phanPhe); trần công pháp dot_pha = 0.12 (md)
      // Điểm nghịch: mảnh tương khắc kề nhau / nằm quá nửa trên ô khắc (tooltip game)
      const phaPhe=breakPenalty(nghich,nv),dpEff=Math.min(0.12,Math.max(0,dp));
      // Độ lấp: số ô bị mảnh chiếm (khuyến khích xếp đầy hơn khi giả định)
      const fs0=fillStat(manh),filled=fs0.f;
      const nPieces=fs0.n-fs0.low*6;
      let score=-dead*1e12,parts=null;
      if(mode==='danh'){
        // Mục tiêu chính: số trận thắng. Lấp ô chỉ phụ. Đủ linh lực ra chiêu.
        const ll=P.linhLucMoiLuot||0,sp=mq.sp||spiritModel(P),nChieu=sp.n;
        if(nChieu&&sp.minCost&&ll<sp.minCost&&sp.maxll<sp.minCost)score-=12000; // không ra nổi chiêu → gần như loại
        if(nChieu<1)score-=6000; // không có chiêu đánh
        // Thắng trận vẫn là chính; lấp ô phụ nhưng đủ mạnh để không để lưới trống (đồ đã đúng cảnh)
        parts={wins:wins*8000,fight:fightScore*6,mq:mq.score*0.3,toc:toc*15,dp:dp*8,nghich:-nghich*30,filled:filled*22,nPieces:nPieces*40,ll:ll*10,nChieu:nChieu*80,eff:sp.eff,fightRaw:fightScore};
        score+=wins*8000+fightScore*6+mq.score*0.3+toc*15+dp*8-nghich*30+filled*22+nPieces*40+ll*10+nChieu*80;
      }else if(mode==='tu'){
        // Tu luyện: toc + đột phá thực; ưu tiên 0 nghịch nhưng vẫn thưởng lấp đầy khi nghịch không tăng
        // Đột phá công pháp là bắt buộc (đến trần 0.12); vượt trần thì phần dư vô giá trị → dồn sang tốc độ tu luyện + kháng tâm ma
        const over=Math.max(0,dp-0.12);
        if(gc&&gc.tuVi!==null){
          // Số liệu thẳng từ game: tỉ lệ đột phá thực (đã gồm trần, phản phệ, tâm ma) + tu vi/năm khi bế quan
          const tuGain=gc.tuVi!==null&&refTu>0?gc.tuVi/refTu-1:toc;
          score+=dpEff*60000-phaPhe*8000+(dp<=0?-30000:0)+gc.tiLe*20000+tuGain*2800+ktm*300-over*300+mq.connected*50+fightScore*.05;
        }else{
        score+=dpEff*60000+(dp<=0?-30000:0)-phaPhe*8000;
        score+=toc*2800+ktm*900-over*300+mq.connected*50+fightScore*.05;}
        score+=filled*30+nPieces*55;
        // Tuyệt đối không điểm nghịch (mỗi điểm −3% đột phá × phản phệ thể chất, trần −15%)
        score-=nghich*40000;
        if(nghich>0)score-=8000;
      }else{
        // Cân bằng: vẫn cần thắng tối thiểu + tu, nhưng phải lấp mạch (trước đây để trống nhiều)
        const combat=Math.max(0,fightScore),cult=gc&&gc.tuVi!==null?Math.max(0,dpEff*30000-phaPhe*20000+gc.tiLe*8000+((gc.tuVi!==null&&refTu>0?gc.tuVi/refTu-1:toc))*1000+ktm*150):Math.max(0,toc*2200+dpEff*8000-phaPhe*8000+ktm*400);
        const floorPenalty=(toc<=0?-15000:0)+(dpEff<=0?-20000:0);
        score+=wins*500+combat*1+cult*.45+mq.score+floorPenalty-nghich*3000+filled*32+nPieces*60;
      }
      score+=preferenceScore(manh,mode)+schoolDominanceScore(manh,mode)+pathShareScore(manh,mode);score+=schoolReqScore(nv,R);score+=reqPenalty(manh,R);
      for(const p of manh){const it0=C().items.get(p.m?p.m.item:p.item);if(it0&&evilBlocked(nv0,it0,S.pref&&S.pref.school))score-=4000} // đồ tà/ma chỉ dành tà tu: bộ hiện tại đang dính cũng bị trừ
      const rules=ruleAudit(nv,R),audit=meridianAudit(nv,R,P),school=schoolStats(manh);
      const out={s:score,wins,n:enemies.length,P,R,mq,enemyCount:enemies.length,rules,audit,school,parts};
      if(cache.size>3000)cache.clear();cache.set(key,out);return out}}
  const _candCache = new WeakMap();
  /* «Đủ phái» / «Thuần phái» mà túi không đủ đồ phái: ép ngưỡng nhận phái sẽ co bộ còn vài món. Khi đó đưa đồ phái đang có vào trước
     (mỗi ô đúng phái được cộng rất cao), lấp phần còn lại bằng món mạnh nhất, và ghi chú cho người chơi.
     Ngưỡng: đồ phái không đủ để một bộ lấp 3/4 số ô mà vẫn đạt tỉ lệ nhận phái của game. */
  function schoolShortage(nv){
    const p=S.pref||{},school=p.school||'tu_do',pw=Number(p.pathW||p.w||0);
    if(p.hypo||school==='tu_do'||pw<2)return null;
    const c=C(),cg=nv.canhGioi||0;let n=0,cells=0;
    for(const [id,q] of Object.entries(nv.tuiDo||{})){
      const it=c.items.get(id);
      if(!(q>0)||!it||(it.loai!=='cong_phap'&&it.loai!=='phap_khi')||!it.hinh||(it.canh_gioi??0)>cg||evilBlocked(nv,it,school)||!SchoolDB.matchItem(school,it))continue;
      n++;cells+=cellCount(it);
    }
    const open=A(nv.kinhMach?.trangThai).filter(x=>x==='thong').length;
    if(!SchoolDB.gridRecognized(school))return n<2?{n,school,nl:true}:null; // phái ngự linh: tool đòi tối thiểu 2 món
    return open&&cells<SchoolDB.recognize()*.75*open?{n,school}:null;
  }
  async function buildCandidates(nv0, hypo=false) {
    const K = S.core, c = C();
    const cg = nv0.canhGioi || 0;
    const p = S.pref || {};
    if (S.pref) { S.pref._rx = false; S.pref._nBag = null; S.pref._relaxed = 0; }
    const school = p.school || 'tu_do';
    const strict = !!(school && school !== 'tu_do' && Number(p.pathW||p.w||0) >= 2);
    let pool, pwReal = null, bagOnly = false;
    if (!hypo) {
      // Cùng rule với giả định, chỉ giới hạn trong túi
      let pw = Number(p.pathW || p.w || 0);
      const tags0 = BUILD_TAGS[school] || [];
      if (school !== 'tu_do' && pw >= 2) {
        const nBag = Object.keys(nv0.tuiDo || {}).filter((id) => {
          const it0 = c.items.get(id);
          if (!it0 || (it0.loai !== 'cong_phap' && it0.loai !== 'phap_khi') || !it0.hinh || (it0.canh_gioi ?? 0) > cg) return false;
          return schoolMatch(school, tags0, [...A(it0.tag), ...TP(it0.tran_phai)].map(String), it0);
        }).length;
        S.pref._nBag = nBag;
        if (nBag < 6 && pw >= 3) { S.pref._relaxed = nBag; S.pref._rx = true; pw = 1; } else { S.pref._relaxed = 0; S.pref._rx = false; }
        if (S.pref._short) pw = 1;
      }
      pool = Object.keys(nv0.tuiDo || {}).filter((id) => {
        const it = c.items.get(id);
        if (!it || (it.loai !== 'cong_phap' && it.loai !== 'phap_khi') || !it.hinh) return false;
        if ((it.canh_gioi ?? 0) > cg) return false;
        if (evilBlocked(nv0, it, school)) return false;
        const raw = [...A(it.tag), ...TP(it.tran_phai)].map(String);
        const match = school === 'tu_do' || schoolMatch(school, tags0, raw, it);
        const isTam = it.loai === 'cong_phap' && !it.chieu;
        if (school !== 'tu_do' && pw >= 3 && !match && !isTam) return false;
        return true;
      });
      if (school && school !== 'tu_do') {
        pool.sort((a, b) => {
          const ia = c.items.get(a), ib = c.items.get(b);
          const ma = schoolMatch(school, tags0, [...A(ia.tag), ...TP(ia.tran_phai)], ia) ? 1 : 0;
          const mb = schoolMatch(school, tags0, [...A(ib.tag), ...TP(ib.tran_phai)], ib) ? 1 : 0;
          if (mb !== ma) return mb - ma;
          return (ib.canh_gioi ?? 0) - (ia.canh_gioi ?? 0);
        });
      }
      // Đường tìm phụ cho túi quá nhiều đồ: xếp hạng món trong túi theo đúng cách của «giả định»
      pwReal = pw; if (p._rank) bagOnly = true;
    }
    if (hypo || bagOnly) {
      // Toàn bộ công pháp/pháp khí có hình, canh_gioi ≤ cảnh hiện tại (không cắt theo tier gắt)
      const scored = [];
      const modeHint = (S.pref && S.pref._mode) || '';
      // Cảnh: đồ ngoài lối chỉ cg-1..cg; đồ đúng lối được cg-2..cg (đủ lựa chọn độc/ma…)
      // Loại nghich_thien / tran_phai
      // Ngoài lối: cg-1..cg · Đúng lối: cg-3..cg (thêm 1 bậc thấp hơn để đủ mảnh lấp / phủ lối)
      const cgMin = Math.max(0, cg - 1);
      const cgMinPath = Math.max(0, cg - 3);
      let pw = bagOnly ? pwReal : Number(p.pathW || p.w || 0);
      if (!bagOnly && school !== 'tu_do' && pw >= 3) {
        // Lối có ít đồ trong cảnh giới này (vd. Phù tu / Trận tu / Khí tu): ép "chỉ đồ lối" sẽ để trống lưới → nới về "ưu tiên"
        let nMatch = 0;
        for (const [, it0] of c.items) {
          if (!it0 || (it0.loai !== 'cong_phap' && it0.loai !== 'phap_khi') || !it0.hinh) continue;
          const i0 = it0.canh_gioi ?? 0; if (i0 > cg || i0 < cgMinPath) continue;
          const t0 = [...(it0.tag || []), ...(typeof it0.tran_phai === 'string' ? [it0.tran_phai] : [])].map(String);
          if (t0.includes('nghich_thien') || t0.includes('di_bao') || isNghichThien(it0) || it0.tran_phai) continue;
          if (schoolMatch(school, BUILD_TAGS[school] || [], t0, it0)) nMatch++;
        }
        if (nMatch < 10) { S.pref._relaxed = nMatch; S.pref._rx = true; pw = 1; } else { S.pref._relaxed = 0; S.pref._rx = false; }
      }
      for (const [id, it] of c.items) {
        if (!it || (it.loai !== 'cong_phap' && it.loai !== 'phap_khi') || !it.hinh) continue;
        if (bagOnly && !((nv0.tuiDo || {})[id] > 0)) continue;
        const icg = it.canh_gioi ?? 0;
        if (icg > cg) continue;
        if (evilBlocked(nv0, it, school)) continue;
        const tags = [...(it.tag || []), ...(typeof it.tran_phai === 'string' ? [it.tran_phai] : [])].map(String);
        if (it.tran_phai) continue;
        // Dị bảo / nghịch thiên / phẩm ≥8 không có để đặt hàng — nhưng nếu đã CÓ trong túi thì vẫn là ứng viên (giả định phải ≥ thực tế)
        if (!((nv0.tuiDo || {})[id] > 0) && (tags.includes('nghich_thien') || tags.includes('di_bao') || isNghichThien(it))) continue;
        const match = school === 'tu_do' || schoolMatch(school, BUILD_TAGS[school] || [], tags, it);
        const isTam = it.loai === 'cong_phap' && !it.chieu;
        // pathW>=2: chỉ đồ lối (+ tâm pháp vô chiêu để đủ linh lực)
        // pathW>=3: chỉ đồ lối
        if (school !== 'tu_do' && pw >= 3 && !match && !isTam) continue;
        if (!match && icg < cgMin) continue;
        if (match && icg < cgMinPath) continue;
        const pc = it.pham_cap || 1;
        let sc = pc * 10 + (it.chieu ? (it.chieu.uy || 0) * 4 : 0)
          + ((it.bi_dong && it.bi_dong.toc_do) || 0) * 14 + ((it.bi_dong && it.bi_dong.dot_pha) || 0) * 16
          + (icg === cg ? 40 : icg === cg - 1 ? 22 : icg === cg - 2 ? 12 : 4);
        const cellsN = cellCount(it);
        if (cellsN <= 3) sc += 6;
        // Đúng lối: cộng rất mạnh để anneal/greedy ưu tiên hết pool lối trước
        if (match) sc += 200 + (pw >= 1 ? 150 : 0) + (pw >= 2 ? 150 : 0);
        else sc -= 40 + pw * 30;
        if (isTam) sc += 12;
        if (modeHint === 'danh') {
          if (it.chieu) sc += 60 + (it.chieu.uy || 0) * 6;
          else sc -= 8;
        }
        if (modeHint === 'tu') {
          sc += ((it.bi_dong && it.bi_dong.toc_do) || 0) * 22 + ((it.bi_dong && it.bi_dong.dot_pha) || 0) * 28;
        }
        try {
          // gradeMult (Phàm ×0.6; Nghịch Thiên theo cảnh giới) và skillCapRatio (chiêu phẩm thấp bị chặn khi pháp lực vượt trần)
          const core = window.tuTien?.core || {};
          const gm = core['character/pham']?.gradeMult?.(it, cg);
          const sp = core['balance/combat']?.spellPower?.(cg, nv0.tieuCanhGioi || 0);
          const cap = it.chieu && sp > 0 ? core['character/pham']?.skillCapRatio?.(it, sp) : 1;
          const fac = (Number.isFinite(gm) ? gm : 1) * (Number.isFinite(cap) ? cap : 1);
          sc += (fac - 1) * 160;
        } catch {}
        scored.push({ id, sc });
      }
      scored.sort((a, b) => b.sc - a.sc);
      // Pool rộng hơn để anneal có chỗ lấp đầy (giới hạn vẫn cần cho máy yếu)
      pool = scored.slice(0, 260).map((x) => x.id);
    }
    { // phẩm chuẩn theo cảnh giới: Hoàng/Huyền… theo TIER_CG (cảnh g ↔ phẩm g+2), nhưng không cao hơn phẩm cao nhất trong pool (người nghèo đồ vẫn được lấp)
      const nat=gradeForRealmGame(cg);let mx=0;for(const id of pool){const it1=c.items.get(id),ph=it1?.pham_cap||0;if(it1&&!isNghichThien(it1)&&ph>mx)mx=ph}
      S.pref=S.pref||{};S.pref._refPham=Math.min(nat,mx||nat);
    }
    { // Lọc phẩm theo mức đã chọn cho TOÀN pool (trước chỉ áp khi lấp hố → đồ thấp 2–3 bậc vẫn lọt vào qua anneal)
      const keep = pool.filter((id) => (S.reqIds && S.reqIds.has(id)) || qualFill(id) || (S.pref._short && SchoolDB.matchItem(school, c.items.get(id)))); // thiếu đồ phái thì món phái phẩm thấp vẫn được dùng
      if (keep.length >= 8 || keep.length === pool.length) pool = keep; else { S.pref._gapRelaxed = pool.length - keep.length; }
    }
    if (S.reqIds && S.reqIds.size) for (const id of S.reqIds) { const it0 = c.items.get(id); if (it0 && it0.hinh && !pool.includes(id)) pool.push(id); }
    if (S.pref) S.pref._poolMatch = (school && school !== 'tu_do') ? pool.filter((id) => SchoolDB.matchItem(school, c.items.get(id))).length : null;
    const reqSig = S.reqIds ? [...S.reqIds].sort().join(',') : '';
    const lockSig = reqSig + '#' + (S.lockM || []).map((m) => m.item + '@' + m.x + ',' + m.y + ',' + m.xoay).join(';');
    const ck = hypo + '|' + pool.join(',') + '|' + fillGap() + '|' + lockSig;
    { const m0 = _candCache.get(nv0); if (m0 && m0.has(ck)) { const r0 = m0.get(ck); S.lockC = r0.lockC || []; return r0; } }
    const nvWork = (hypo || (S.reqIds && S.reqIds.size) || (S.lockM && S.lockM.length)) ? (() => {
      const n = clone(nv0);
      n.tuiDo = { ...(n.tuiDo || {}) };
      for (const id of [...(hypo ? pool : A(S.reqIds && [...S.reqIds])), ...A(S.lockM).map((m) => m.item)]) n.tuiDo[id] = Math.max(n.tuiDo[id] || 0, 1);
      return n;
    })() : nv0;
    const g = K.xo(c, nvWork), cand = {};
    for (const id of pool) {
      await yieldIf();
      const it = c.items.get(id); if (!it) continue;
      const seen = new Set(); cand[id] = [];
      for (let xoay = 0; xoay < 4; xoay++) for (let y = 0; y < g.cao; y++) for (let x = 0; x < g.rong; x++) {
        const m = { item: id, x, y, xoay };
        let err; try { err = K.Jh(nvWork, c, m); } catch (e) { err = 'x'; }
        if (err) continue;
        const cells = K.al(g, m, it); if (!cells) continue;
        const key = id + ':' + [...cells].sort((a, b) => a - b).join(',');
        if (seen.has(key)) continue; seen.add(key);
        cand[id].push({ m, cells, key });
      }
    }
    // Món bị khóa: tính ô chiếm của chúng, loại khỏi ứng viên (không đặt lại/dời) và loại mọi vị trí đè lên ô đã khóa
    const lockC = [];
    if (S.lockM && S.lockM.length) {
      const lockCells = new Set();
      for (const m of S.lockM) {
        const it = c.items.get(m.item); if (!it) continue;
        let cells = null; try { cells = K.al(g, m, it); } catch {}
        if (!cells) continue;
        cells.forEach((x) => lockCells.add(x));
        lockC.push({ m: { ...m }, cells, key: m.item + ':' + m.x + ',' + m.y + ',' + m.xoay });
      }
      const lockIds = new Set(S.lockM.map((m) => m.item));
      for (const id of Object.keys(cand)) {
        if (lockIds.has(id)) { delete cand[id]; continue; }
        cand[id] = cand[id].filter((q) => !q.cells.some((x) => lockCells.has(x)));
      }
    }
    S.lockC = lockC;
    const res = { cand, g, pool, hypo: !!hypo, lockC };
    { let m0 = _candCache.get(nv0); if (!m0) _candCache.set(nv0, m0 = new Map()); m0.set(ck, res); }
    return res;
  }

  // Xếp tham lam nhanh (giống nút tự đặt của game): lần lượt đặt món + vị trí làm tăng điểm nhiều nhất.
  async function greedy(nv0, mode) {
    const K = S.core, c = C(), { cand } = await buildCandidates(nv0, !!(S.pref && S.pref.hypo));
    const quick = (manh0) => {
      const manh = LW(manh0);
      const nv = nvFork(nv0); nv.kinhMach.manh = manh.map((p) => ({ ...p.m })); applyMastery(nv);
      const R = K.Rt(nv, c);
      const uy = (R.chieu || []).reduce((a, x) => a + (x.uyLuc || x.uy || 0) / 10, 0);
      const toc = tocReal(R), dp = Math.min(0.12, R.biDong.dot_pha || 0);
      const w=mode==='tu'?[.35,2800,20000,.15]:mode==='can'?[1.05,1500,6000,.8]:[2.5,2,1,2.2]; // danh: linh lực + uy chiêu
      const thongAll = R.manh.every((m) => !m || m.thong);
      const P=K.Vr(slimBag(nv,nv0),c),mq=meridianQuality(R,P,mode);
      const fs1=fillStat(manh),filled=fs1.f;
      const pack=filled*10+(fs1.n-fs1.low*6)*20;
      const ngh=mq.nghich||0;
      if(mode==='tu'){
        const pack2=filled*30+(fs1.n-fs1.low*6)*40;
        return (thongAll?0:-1e9)+w[0]*R.linhLuc+w[1]*toc+w[2]*dp+w[3]*uy+mq.score-ngh*25000+pack2+preferenceScore(manh,mode)+schoolDominanceScore(manh,mode)+reqPenalty(manh,R);
      }
      if(mode==='can'){
        const pack2=filled*35+(fs1.n-fs1.low*6)*50;
        return !thongAll?-1e15:w[0]*R.linhLuc+w[1]*toc+w[2]*dp+w[3]*uy+mq.score-ngh*1500+pack2+preferenceScore(manh,mode)+schoolDominanceScore(manh,mode)+reqPenalty(manh,R);
      }
      return w[0]*R.linhLuc+w[1]*toc+w[2]*dp+w[3]*uy+mq.score+(thongAll?0:-1e9)-ngh*30+pack*4+preferenceScore(manh,mode)+schoolDominanceScore(manh,mode)+pathShareScore(manh,mode)+reqPenalty(manh,R);
    };
    let cur = [], curS = quick(cur);
    const school=S.pref?.school||'tu_do';
    const tags=BUILD_TAGS[school]||[];
    const idPath=(id)=>{
      if(!school||school==='tu_do')return 0;
      const it=c.items.get(id);if(!it)return 0;
      return schoolMatch(school,tags,[...A(it.tag),...TP(it.tran_phai)],it)?1:0;
    };
    // Greedy: ưu tiên duyệt id đúng lối trước
    const idsAll=Object.keys(cand).sort((a,b)=>idPath(b)-idPath(a));
    for (let round = 0; round < 90; round++) {
      let best = null;
      const used = new Set(cur.flatMap((p) => p.cells));
      // 40 vòng đầu: chỉ đồ lối (nếu còn); sau đó mọi món
      const pathOnly=round<45&&school&&school!=='tu_do';
      for (const id of idsAll) {
        if (cur.some((p) => p.m.item === id)) continue;
        if(pathOnly&&!idPath(id))continue;
        for (const cnd of cand[id]) {
          if (cnd.cells.some((x) => used.has(x))) continue;
          await yieldIf();
          const v = quick([...cur, cnd])+(idPath(id)?5000:0);
          if (!best || v > best.v) best = { v, cnd };
        }
      }
      if (!best || best.v <= curS + 1e-9) {
        if(pathOnly){ /* hết đồ lối → chuyển pha lấp */ continue; }
        break;
      }
      cur.push(best.cnd); curS = best.v;
      await yieldIf();
    }
    return cur.map((p) => ({ ...p.m }));
  }

  async function anneal({ nv0, mode, iters, init, onProg, label, rs = 0, heat = 1, conv = false }) {
    const enemies = benchFast(nv0.canhGioi, nv0.tieuCanhGioi || 0, mode);
    const ev = makeEval(nv0, enemies, mode);
    const { cand, g: gg } = await buildCandidates(nv0, !!(S.pref && S.pref.hypo));
    const ids = Object.keys(cand).filter((k) => cand[k].length);
    // ── Gợi ý theo luật game (đọc từ source): mảnh phải nối đan điền mới "thông"; phủ huyệt ×2 (+25%/huyệt thêm); ô cùng màu hệ 1.0 / cùng họ 0.5 ──
    const kmA = nv0.kinhMach || {};
    const hyS = new Set(kmA.huyetThem || []);
    if (Array.isArray(kmA.huyetGoc) && kmA.huyetGoc.length) kmA.huyetGoc.forEach((i) => hyS.add(i)); else (gg.huyet || []).forEach((v, i) => v && hyS.add(i));
    const orH = (h) => ({ loi: 'moc', phong: 'moc', bang: 'thuy', am: 'thuy' }[h] || h);
    const sgH = (e, t) => (e === 'vo_sac' ? (t === 'vo_sac' ? 1 : 0.5) : (t === e ? 1 : (t === 'vo_sac' || orH(t) === orH(e)) ? 0.5 : 0));
    const nbrs = (i) => { const o = [], x = i % gg.rong, y = Math.floor(i / gg.rong); if (x > 0) o.push(i - 1); if (x < gg.rong - 1) o.push(i + 1); if (y > 0) o.push(i - gg.rong); if (y < gg.cao - 1) o.push(i + gg.rong); return o.filter((k) => gg.vung[k] >= 0); };
    const prior = {};
    for (const id of ids) {
      const it = C().items.get(id); const he = (A(it?.he)[0]) || 'vo_sac';
      for (const cd of cand[id]) {
        let hy = 0, mau = 0;
        for (const x of cd.cells) { if (hyS.has(x)) hy++; mau += sgH(he, (kmA.mau || [])[x] || 'vo_sac'); }
        cd._hy = hy; cd._mau = mau / Math.max(1, cd.cells.length);
        cd._nb = new Set(); for (const x of cd.cells) for (const k of nbrs(x)) cd._nb.add(k);
      }
    }
    let _seed2 = 987654321 + rs * 7919; const rnd2 = () => { _seed2 = (_seed2 + 0x6D2B79F5) | 0; let t = Math.imul(_seed2 ^ (_seed2 >>> 15), 1 | _seed2); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    // Chọn vị trí cho món `id` theo giải đấu nhỏ: ưu tiên nối với chuỗi đã đặt / đan điền, phủ huyệt, đúng màu; vẫn giữ 25% ngẫu nhiên để đa dạng
    const pickC = (id, next, skip = -1) => {
      const arr = cand[id]; if (!arr || !arr.length) return null;
      const used = new Set(); const front = new Set([gg.danDien]);
      next.forEach((p, i) => { if (i !== skip) p.cells.forEach((x) => used.add(x)); });
      next.forEach((p, i) => { if (i !== skip) p.cells.forEach((x) => front.add(x)); });
      const ok = [];
      for (let t = 0; t < 14 && ok.length < 6; t++) { const cd = arr[Math.floor(rnd2() * arr.length)]; if (!cd.cells.some((x) => used.has(x))) ok.push(cd); }
      if (!ok.length) return arr[Math.floor(rnd2() * arr.length)];
      if (rnd2() < 0.25) return ok[Math.floor(rnd2() * ok.length)];
      let best = null, bs = -1e9;
      for (const cd of ok) {
        let touch = 0; for (const x of cd.cells) if (front.has(x)) { touch = 1; break; }
        if (!touch) for (const k of cd._nb) if (front.has(k)) { touch = 1; break; }
        const sc = touch * 3 + cd._hy * 1.4 + cd._mau * 1.2 + rnd2() * 0.5;
        if (sc > bs) { bs = sc; best = cd; }
      }
      return best;
    };
    let seed = 12345 + rs * 104729; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const overlaps = (manh, c, skip = -1) => { const used = new Set(); manh.forEach((p, i) => { if (i !== skip) p.cells.forEach((x) => used.add(x)); }); return c.cells.some((x) => used.has(x)); };
    let cur = [];
    if (init) for (const m of init) { const c = (cand[m.item] || []).find((c) => c.m.x === m.x && c.m.y === m.y && c.m.xoay === m.xoay); if (c && !overlaps(cur, c)) cur.push(c); }
    const e00 = ev(cur); let curS = e00.s, best = cur, bestS = curS;
    // conv: bộ xuất phát chưa đủ ngưỡng nhận phái → ưu tiên nước đi đổi món ngoài phái sang món đúng phái cho tới khi đủ ngưỡng (thay vì đi ngẫu nhiên trong vùng bị phạt hàng triệu điểm)
    const convSch = conv ? ((S.pref && S.pref.school) || 'tu_do') : 'tu_do';
    const isM = (id) => { try { return !!SchoolDB.matchItem(convSch, C().items.get(id)); } catch { return false; } };
    let curDef = (e00.school && e00.school.cDeficit) || 0;
    let T0 = (init && init.length ? 10 : 40) * heat; const dSamples = [];
    for (let it = 0; it < iters; it++) {
      if (S.abort) break;
      await yieldIf(onProg, it / iters, label);
      if (it === 40 && dSamples.length >= 5) { const mean = dSamples.reduce((a, b) => a + b, 0) / dSamples.length; T0 = Math.max(T0, mean * (init && init.length ? 0.25 : 0.6) * heat); }
      const T = Math.max(T0 * 0.01, T0 * (1 - it / iters));
      const free = () => ids.filter((id) => !cur.some((p) => p.m.item === id));
      // Một nước đi hỏng (đè ô / hết món) trước đây ăn luôn một lượt → ở mức «Nhanh» phần lớn lượt bị bỏ phí; nay thử lại tối đa 8 lần cho tới khi ra một nước hợp lệ
      let next = null;
      for (let tr = 0; tr < 8 && !next; tr++) {
        const nx = cur.slice(); const r = rnd();
        if (conv && curDef > 0 && nx.length && rnd() < 0.85) {
          const bad = []; nx.forEach((p, i) => { if (!isM(p.m.item)) bad.push(i); });
          const fm = free().filter(isM); if (!fm.length) continue;
          const id = fm[Math.floor(rnd() * fm.length)];
          if (bad.length && rnd() < 0.8) { const i = bad[Math.floor(rnd() * bad.length)]; const c = pickC(id, nx, i); if (!c || overlaps(nx, c, i)) continue; nx[i] = c; }
          else { const c = pickC(id, nx); if (!c || overlaps(nx, c)) continue; nx.push(c); }
        }
        else if (r < 0.62 || nx.length === 0) { const f = free(); if (!f.length) continue; const id = f[Math.floor(rnd() * f.length)]; const c = pickC(id, nx); if (!c || overlaps(nx, c)) continue; nx.push(c); }
        else if (r < 0.72) nx.splice(Math.floor(rnd() * nx.length), 1);
        else if (r < 0.9) { const i = Math.floor(rnd() * nx.length); const id = nx[i].m.item; const c = pickC(id, nx, i); if (!c || overlaps(nx, c, i)) continue; nx[i] = c; }
        else { const i = Math.floor(rnd() * nx.length); const f = free(); if (!f.length) continue; const id = f[Math.floor(rnd() * f.length)]; const c = pickC(id, nx, i); if (!c || overlaps(nx, c, i)) continue; nx[i] = c; }
        next = nx;
      }
      if (!next) continue;
      // Nhìn trước số ngẫu nhiên sẽ dùng để nhận nước đi tệ hơn (không tiêu nó) → biết ngưỡng phải đạt
      let thr; if (it >= 40) { const s0 = seed, u = rnd(); seed = s0; thr = curS + T * Math.log(u || 1e-300); }
      const e = ev(next, thr);
      if (it < 40 && Math.abs(e.s) < 1e9 && Math.abs(curS) < 1e9 && e.s !== curS) dSamples.push(Math.abs(e.s - curS));
      if (e.s >= curS || rnd() < Math.exp((e.s - curS) / T)) { cur = next; curS = e.s; curDef = (e.school && e.school.cDeficit) || 0; if (e.s > bestS) { best = next; bestS = e.s; } }
    }
    const e = ev(best);
    return{manh:best.map(p=>({...p.m})),score:e.s,wins:e.wins,n:enemies.length,P:e.P,R:e.R,mq:e.mq,rules:e.rules,audit:e.audit,school:e.school,s:e.s};
  }

  // Bỏ khỏi cách xếp mọi món không thông (không có tác dụng gì), rồi chấm lại.
  function stripDead(nv, res, mode) {
    let manh = res.manh.slice();
    for (let k = 0; k < 5; k++) {
      const nv2 = clone(nv); nv2.kinhMach.manh = manh;
      const R = S.core.Rt(nv2, C());
      const keep = manh.filter((m, i) => R.manh[i] && R.manh[i].thong);
      if (keep.length === manh.length) break;
      manh = keep;
    }
    if (manh.length === res.manh.length) return res;
    const nv3 = clone(nv); nv3.kinhMach.manh = manh;
    return { ...evalCurrent(nv3, mode), manh };
  }
  function evalCurrent(nv, mode) {
    const enemies = benchEnemies(nv.canhGioi, nv.tieuCanhGioi || 0);
    const ev = makeEval({ ...clone(nv), kinhMach: { ...clone(nv.kinhMach), manh: [] } }, enemies, mode);
    const manh = nv.kinhMach.manh.map((m) => ({ m, key: m.item + ':' + m.x + ',' + m.y + ',' + m.xoay }));
    const e = ev(manh);
    return{manh:clone(nv.kinhMach.manh),score:e.s,wins:e.wins,n:enemies.length,P:e.P,R:e.R,mq:e.mq,rules:e.rules,audit:e.audit,school:e.school,s:e.s,parts:e.parts};
  }

  // ───────────────────────── 5. Vẽ kinh mạch ─────────────────────────
  const HE_COLOR = { kim:'#c3cad3', moc:'#8fb27a', thuy:'#7fa3c4', hoa:'#d58a6c', tho:'#d2b36e', loi:'#a68cc8', bang:'#b5dbe6', phong:'#9cc7b4', am:'#5b4a78', vo_sac:'#a39b8c' };
  // Biến thể nhạt/đậm cùng tông --he-* của game (khi nhiều mảnh cùng hệ)
  const BASE = { kim:['#c3cad3','#d0d6dd','#b0b8c2'], moc:['#8fb27a','#a0c08c','#7a9c68'], thuy:['#7fa3c4','#93b3cf','#6b8fad'], hoa:['#d58a6c','#e0a088','#c47a5c'], tho:['#d2b36e','#ddc288','#c4a45c'], loi:['#a68cc8','#b8a0d4','#9278b4'], bang:['#b5dbe6','#c8e6ee','#9ecbd8'], phong:['#9cc7b4','#b0d4c4','#88b5a0'], am:['#5b4a78','#6e5c8c','#4a3c64'], vo_sac:['#a39b8c','#b2aba0','#91897c'] };
  const TINT = { kim:'#e8ebef', moc:'#e4eedf', thuy:'#e2ebf2', hoa:'#f3e6df', tho:'#f3ecdf', loi:'#ebe6f3', bang:'#eaf4f7', phong:'#e6f1ec', am:'#e4e0eb', vo_sac:'#ebe8e3' };


  /* Vẽ kinh mạch theo đúng cách game dựng (CSS .km-*): màu ô theo hệ, lớp phủ mảnh, viền sinh/khắc, quầng phẩm, dòng linh khí xanh, icon ở tâm mảnh. */
  function drawGridGame(nv, manh, icons) {
    const K = S.core, c = C();
    const nv2 = clone(nv); nv2.kinhMach.manh = manh;
    const g = K.xo(c, nv2), km = nv2.kinhMach;
    const R = K.Rt(nv2, c);
    const hy = new Set(km.huyetThem || []);
    if (Array.isArray(km.huyetGoc) && km.huyetGoc.length) km.huyetGoc.forEach((i) => hy.add(i)); else g.huyet.forEach((v, i) => v && hy.add(i));
    const cssv = (n, fb) => { try { const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return v || fb; } catch { return fb; } };
    const HEF = { kim: '#c3cad3', moc: '#8fb27a', thuy: '#7fa3c4', hoa: '#d58a6c', tho: '#d2b36e', loi: '#a68cc8', bang: '#b5dbe6', phong: '#9cc7b4', am: '#5b4a78', vo_sac: '#a39b8c' };
    const heC = (h) => cssv('--he-' + h, HEF[h] || '#a39b8c');
    const SINH = cssv('--sinh', '#3f8a4a'), KHAC = cssv('--khac', '#b3322a'), MUC = cssv('--muc', '#2b2b2b'), GIAY = cssv('--giay', '#f0e9d6'), DO = cssv('--chu-do', '#7a1f1a');
    const PH = { 2: '#4f8a3c', 3: '#4a68a6', 4: '#7a4ba3', 5: '#c9661a', 6: '#c64a96', 7: '#b52a24', 8: '#8a4fc0' };
    const phC = (n) => cssv('--pham-' + n, PH[n] || '#888');
    const MC = { loi: 'moc', phong: 'moc', bang: 'thuy', am: 'thuy' }, GEN = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' }, KIL = { kim: 'moc', moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim' };
    const mc = (h) => MC[h] || h;
    const sinh = (a, b) => a !== 'vo_sac' && b !== 'vo_sac' && GEN[mc(a)] === mc(b), khac = (a, b) => a !== 'vo_sac' && b !== 'vo_sac' && KIL[mc(a)] === mc(b);
    const own = new Map(), cellHe = new Map();
    const pcs = manh.map((m, n) => { const it = c.items.get(m.item), rm = R.manh[n] || {}; const cells = (rm.o && rm.o.length ? rm.o : (K.al(g, m, it) || [])); cells.forEach((x, k) => { own.set(x, n); cellHe.set(x, (rm.heO && rm.heO[k]) || (it.he || ['vo_sac'])[0]); }); return { it, cells, rm, thong: !!rm.thong, n }; });
    const hoUng = new Set(A(R.hoUng).map((h) => h.a < h.b ? h.a + ',' + h.b : h.b + ',' + h.a));
    let x0 = 99, y0 = 99, x1 = -1, y1 = -1;
    for (let i = 0; i < g.rong * g.cao; i++) { if (g.vung && g.vung[i] < 0) continue; if (km.trangThai[i] !== 'an' || own.has(i)) { const x = i % g.rong, y = Math.floor(i / g.rong); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } }
    x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(g.rong - 1, x1 + 1); y1 = Math.min(g.cao - 1, y1 + 1);
    const Sz = 72, M = 12, k = Sz / 34, W = (x1 - x0 + 1) * Sz + 2 * M, H = (y1 - y0 + 1) * Sz + 2 * M;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const d = cv.getContext('2d');
    d.fillStyle = GIAY; d.fillRect(0, 0, W, H);
    const PX = (i) => M + (i % g.rong - x0) * Sz, PY = (i) => M + (Math.floor(i / g.rong) - y0) * Sz;
    const mix = (hex, t) => { const m = /^#?([0-9a-f]{6})/i.exec(hex); if (!m) return hex; const v = parseInt(m[1], 16), r = v >> 16, gg = (v >> 8) & 255, b = v & 255, R2 = 255, G2 = 248, B2 = 230; return 'rgb(' + Math.round(r * t + R2 * (1 - t)) + ',' + Math.round(gg * t + G2 * (1 - t)) + ',' + Math.round(b * t + B2 * (1 - t)) + ')'; };
    // 1) ô nền
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * g.rong + x; if (g.vung && g.vung[i] < 0) continue;
      const px = M + (x - x0) * Sz, py = M + (y - y0) * Sz, st = km.trangThai[i];
      if (st === 'an' && !own.has(i)) { d.save(); d.setLineDash([6, 5]); d.strokeStyle = 'rgba(43,43,43,.3)'; d.lineWidth = 2; d.strokeRect(px + 1, py + 1, Sz - 2, Sz - 2); d.restore(); continue; }
      d.fillStyle = heC(km.mau[i] || 'vo_sac'); d.fillRect(px, py, Sz, Sz);
      if (km.mau[i] === 'kim') { const gr = d.createLinearGradient(px, py, px + Sz, py + Sz); gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(.55, 'rgba(255,255,255,0)'); d.fillStyle = gr; d.fillRect(px, py, Sz, Sz); }
      if (st === 'tac') { d.fillStyle = 'rgba(240,233,214,.45)'; d.fillRect(px, py, Sz, Sz); }
      if (st === 'ton') { d.save(); d.beginPath(); d.rect(px, py, Sz, Sz); d.clip(); d.strokeStyle = 'rgba(122,31,26,.45)'; d.lineWidth = 5; for (let t = -Sz; t < 2 * Sz; t += 14) { d.beginPath(); d.moveTo(px + t, py); d.lineTo(px + t + Sz, py + Sz); d.stroke(); } d.restore(); }
      d.strokeStyle = 'rgba(43,43,43,.25)'; d.lineWidth = 1.5; d.strokeRect(px + .75, py + .75, Sz - 1.5, Sz - 1.5);
      if (st === 'tac' || st === 'ton') { d.strokeStyle = st === 'ton' ? DO : 'rgba(43,43,43,.6)'; d.lineWidth = 4; const q = Sz * .3; d.beginPath(); d.moveTo(px + q, py + q); d.lineTo(px + Sz - q, py + Sz - q); d.moveTo(px + Sz - q, py + q); d.lineTo(px + q, py + Sz - q); d.stroke(); }
    }
    // 2) lớp phủ mảnh + quầng phẩm
    const nb = (i) => [[i - g.rong, 0, -1], [i + g.rong, 0, 1], [i - 1, -1, 0], [i + 1, 1, 0]].map(([j, dx, dy]) => { const x = i % g.rong, y = Math.floor(i / g.rong); const out = (dx < 0 && x === 0) || (dx > 0 && x === g.rong - 1) || (dy < 0 && y === 0) || (dy > 0 && y === g.cao - 1); return { j: out ? undefined : j, dx, dy }; });
    pcs.forEach((p) => {
      const ph = p.it.pham_cap || 0, gl = ([0, 0, 3, 4, 5, 6, 7, 8, 8][ph] || 0) * k;
      p.cells.forEach((i) => {
        const px = PX(i), py = PY(i);
        d.fillStyle = ph >= 2 ? 'rgba(255,250,235,.16)' : 'rgba(43,43,43,.2)'; d.fillRect(px, py, Sz, Sz);
        if (ph >= 2) {
          const col = mix(phC(Math.min(ph, 8)), .72);
          nb(i).forEach(({ j, dx, dy }) => {
            if (j !== undefined && own.get(j) === p.n) return;
            const w = gl + 3 * k, gr = dy ? d.createLinearGradient(0, dy < 0 ? py : py + Sz, 0, dy < 0 ? py + w : py + Sz - w) : d.createLinearGradient(dx < 0 ? px : px + Sz, 0, dx < 0 ? px + w : px + Sz - w, 0);
            gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(255,248,230,0)'); d.fillStyle = gr;
            if (dy) d.fillRect(px, dy < 0 ? py : py + Sz - w, Sz, w); else d.fillRect(dx < 0 ? px : px + Sz - w, py, w, Sz);
          });
        }
      });
    });
    // 3) huyệt, đan điền
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * g.rong + x; if (g.vung && g.vung[i] < 0) continue; const px = M + (x - x0) * Sz, py = M + (y - y0) * Sz;
      if (hy.has(i)) { d.beginPath(); d.arc(px + Sz - 9, py + 9, 7, 0, 7); d.fillStyle = '#e0b62c'; d.fill(); d.strokeStyle = 'rgba(43,43,43,.6)'; d.lineWidth = 1.5; d.stroke(); }
      if (i === g.danDien) { d.fillStyle = GIAY; d.fillRect(px, py, Sz, Sz); d.strokeStyle = DO; d.lineWidth = 4; d.strokeRect(px + 2, py + 2, Sz - 4, Sz - 4); d.fillStyle = DO; d.font = 'bold ' + Math.round(Sz * .5) + 'px serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillText('丹', px + Sz / 2, py + Sz / 2 + 2); }
    }
    // 4) viền mảnh: sinh = xanh, khắc = đỏ, còn lại mực
    pcs.forEach((p) => {
      p.cells.forEach((i) => {
        const px = PX(i), py = PY(i), z = cellHe.get(i);
        nb(i).forEach(({ j, dx, dy }) => {
          const q = j === undefined ? undefined : own.get(j);
          if (q === p.n) return;
          let col = MUC, w = 2 * k;
          if (q !== undefined) {
            const o2 = pcs[q], J = cellHe.get(j), key = p.n < q ? p.n + ',' + q : q + ',' + p.n;
            if (hoUng.has(key)) { col = SINH; w = 3 * k; }
            else if (p.thong && o2.thong && (khac(z, J) || khac(J, z))) { col = KHAC; w = 3 * k; }
            else if (p.thong && o2.thong && (sinh(z, J) || sinh(J, z))) { col = SINH; w = 3 * k; }
          }
          d.strokeStyle = col; d.lineWidth = w; d.beginPath();
          const h2 = w / 2;
          if (dy < 0) { d.moveTo(px, py + h2); d.lineTo(px + Sz, py + h2); } else if (dy > 0) { d.moveTo(px, py + Sz - h2); d.lineTo(px + Sz, py + Sz - h2); } else if (dx < 0) { d.moveTo(px + h2, py); d.lineTo(px + h2, py + Sz); } else { d.moveTo(px + Sz - h2, py); d.lineTo(px + Sz - h2, py + Sz); }
          d.stroke();
        });
      });
    });
    // 5) dòng linh khí
    const anchorOf = (cells) => { const pts = cells.map((a) => [a % g.rong + .5, Math.floor(a / g.rong) + .5]), cx = pts.reduce((a, s2) => a + s2[0], 0) / pts.length, cy = pts.reduce((a, s2) => a + s2[1], 0) / pts.length; let bi = 0, bd = 1e9; pts.forEach((t, ii) => { const dd = (t[0] - cx) ** 2 + (t[1] - cy) ** 2; if (dd < bd) { bd = dd; bi = ii; } }); return cells[bi]; };
    const ngb = (i) => { const x = i % g.rong, y = Math.floor(i / g.rong), o = []; if (x > 0) o.push(i - 1); if (x < g.rong - 1) o.push(i + 1); if (y > 0) o.push(i - g.rong); if (y < g.cao - 1) o.push(i + g.rong); return o.filter((v) => !g.vung || g.vung[v] >= 0); };
    const bfs = (cells, st, en) => { const set = new Set(cells), pr = new Map([[st, -1]]), q = [st]; while (q.length && !pr.has(en)) { const b = q.shift(); for (const v of ngb(b)) if (set.has(v) && !pr.has(v)) { pr.set(v, b); q.push(v); } } const out = []; for (let b = en; b >= 0 && b !== undefined; b = pr.get(b)) out.unshift(b); return out; };
    const edges = new Map(), dots = [];
    pcs.forEach((p) => {
      const nu = p.rm && p.rm.nguon; if (!p.thong || !nu) return;
      const src = nu.manh >= 0 ? pcs[nu.manh] : null, f = anchorOf(p.cells);
      const path = [...(!src ? [g.danDien] : bfs(src.cells, anchorOf(src.cells), nu.tu)), ...bfs(p.cells, nu.den, f)];
      for (let b = 1; b < path.length; b++) { const a = path[b - 1], e = path[b], kk = a < e ? a + '-' + e : e + '-' + a; if (!edges.has(kk)) edges.set(kk, [a, e]); }
      dots.push(f);
    });
    if (edges.size) {
      const C2 = (i) => [PX(i) + Sz / 2, PY(i) + Sz / 2];
      const pass = (wd, col, blur) => { d.save(); if (blur) d.filter = 'blur(' + blur + 'px)'; d.strokeStyle = col; d.lineWidth = wd; d.lineCap = 'round'; d.lineJoin = 'round'; d.beginPath(); edges.forEach(([a, e]) => { const A1 = C2(a), B1 = C2(e); d.moveTo(A1[0], A1[1]); d.lineTo(B1[0], B1[1]); }); d.stroke(); d.restore(); };
      pass(.45 * Sz, 'rgba(80,170,255,.75)', .2 * Sz); pass(.18 * Sz, 'rgba(110,195,255,.85)', .07 * Sz); pass(.055 * Sz, 'rgba(170,225,255,.95)', 0);
      dots.forEach((i) => { const [cx, cy] = C2(i); d.beginPath(); d.arc(cx, cy, .1 * Sz, 0, 7); d.fillStyle = '#fff'; d.fill(); d.strokeStyle = 'rgba(170,225,255,.95)'; d.lineWidth = .04 * Sz; d.stroke(); });
    }
    // 6) icon ở tâm mảnh (công thức .km-icon của game) + số thứ tự nhỏ
    pcs.forEach((p) => {
      const ic = icons && icons.get(p.it.id), a = anchorOf(p.cells);
      let mx = 0, my = 0; p.cells.forEach((i) => { mx += i % g.rong; my += Math.floor(i / g.rong); }); mx /= p.cells.length; my /= p.cells.length;
      const cx = PX(a) + Sz / 2 + (mx - a % g.rong) * Sz, cy = PY(a) + Sz / 2 + (my - Math.floor(a / g.rong)) * Sz;
      if (ic && ic.main) {
        const is = Sz * (.62 + .14 * Math.min(p.cells.length, 5)), ix = cx - is / 2, iy = cy - is / 2;
        d.save(); d.globalAlpha = .92; d.shadowColor = 'rgba(255,248,230,.9)'; d.shadowBlur = 5; d.drawImage(ic.main, ix, iy, is, is); d.restore();
        const he0 = (p.it.he || ['vo_sac'])[0];
        if (ic.chieu) { const w = is * .52, bx = ix + is - w + is * .04, by2 = iy + is - w + is * .04; d.save(); d.shadowColor = 'rgba(40,25,10,.4)'; d.shadowBlur = 3; d.fillStyle = heC(he0); d.fillRect(bx, by2, w, w); d.restore(); d.strokeStyle = 'rgba(43,43,43,.6)'; d.lineWidth = 1.5; d.strokeRect(bx, by2, w, w); d.drawImage(ic.chieu, bx + 3, by2 + 3, w - 6, w - 6); }
        else if (ic.trien) { const w = is * .36, bx = ix + is - w + is * .02, by2 = iy + is - w + is * .02; d.save(); d.shadowColor = 'rgba(40,25,10,.4)'; d.shadowBlur = 3; d.fillStyle = heC(ic.heTrien || he0); d.fillRect(bx, by2, w, w); d.restore(); d.strokeStyle = 'rgba(43,43,43,.6)'; d.lineWidth = 1.5; d.strokeRect(bx, by2, w, w); d.fillStyle = '#fff'; d.font = 'bold ' + Math.round(w * .78) + 'px serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillText(ic.trien, bx + w / 2, by2 + w / 2 + 1); }
      }
      const nx = PX(Math.min(...p.cells)) + 17, ny = PY(Math.min(...p.cells)) + 17;
      d.beginPath(); d.arc(nx, ny, 16, 0, 7); d.fillStyle = 'rgba(30,21,18,.9)'; d.fill(); d.strokeStyle = '#fff'; d.lineWidth = 2; d.stroke();
      d.font = 'bold ' + (p.n >= 9 ? 19 : 22) + 'px sans-serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillStyle = '#fff'; d.fillText(String(p.n + 1), nx, ny + 1);
    });
    return `<img class="vk-img" src="${cv.toDataURL('image/png')}" alt="kinh mạch">`;
  }
  /* Icon vật phẩm theo đúng cách game chọn: ảnh riêng (tuTien.assets) hoặc ảnh ghép (công pháp: nền cuộn + biểu tượng chiêu/hệ). */
  const ICON_C = new Map();
  function loadImg(u) { return new Promise((ok) => { if (!u) return ok(null); const im = new Image(); let done = false; const fin = (v) => { if (!done) { done = true; ok(v); } }; im.onload = () => fin(im); im.onerror = () => fin(null); setTimeout(() => fin(null), 6000); im.src = u; }); }
  async function iconOf(id) {
    if (ICON_C.has(id)) return ICON_C.get(id);
    let r = null;
    try {
      const u = gameImgUrl('item', id);
      if (u) { const m = await loadImg(u); if (m) r = { main: m }; }
      else {
        let h = itemComposed(id);
        for (let t = 0; !COMP.has(id) && t < 40; t++) { await new Promise((z) => setTimeout(z, 75)); h = itemComposed(id); }
        h = COMP.get(id) || '';
        if (h) {
          const doc = new DOMParser().parseFromString('<div>' + h + '</div>', 'text/html');
          const mainU = (doc.querySelector('span > img, img') || {}).getAttribute?.('src');
          const chU = (doc.querySelector('.vat-chieu img') || {}).getAttribute?.('src');
          const tri = (doc.querySelector('.vat-trien') || {}).textContent || '';
          const [m, c] = await Promise.all([loadImg(mainU), loadImg(chU)]);
          if (m) r = { main: m, chieu: c || null, trien: c ? '' : tri };
        }
      }
    } catch { r = null; }
    if (r) ICON_C.set(id, r);
    return r;
  }
  async function drawGridIcons(nv, manh, mark) {
    const ids = [...new Set(A(manh).map((m) => m.item))], icons = new Map();
    await Promise.all(ids.map(async (id) => { const r = await iconOf(id); if (r) icons.set(id, r); }));
    if (!icons.size) return null;
    try { return drawGridGame(nv, manh, icons); } catch (e) { console.warn('[VKT] drawGridGame', e); return drawGrid(nv, manh, mark, icons); }
  }
  function drawGrid(nv, manh, mark, icons) {
    const K = S.core, c = C();
    const nv2 = clone(nv); nv2.kinhMach.manh = manh;
    const g = K.xo(c, nv2), km = nv2.kinhMach;
    const hy = new Set(km.huyetThem || []);
    // Huyệt gốc của KIẾP này đã lệch so với khuôn (km.huyetGoc, gdd 11 §2.3); không có (save cũ) mới lấy đúng khuôn
    if (Array.isArray(km.huyetGoc) && km.huyetGoc.length) km.huyetGoc.forEach((i) => hy.add(i));
    else g.huyet.forEach((v, i) => v && hy.add(i));
    const own = {}, cols = [], used = {}, pieces = [];
    const R = K.Rt(nv2, c);
    manh.forEach((m, n) => {
      const it = c.items.get(m.item); const he = (it.he || ['vo_sac'])[0];
      const pal = BASE[he] || ['#888']; cols.push(pal[(used[he] = (used[he] || 0) + 1) % pal.length]);
      const cells = K.al(g, m, it) || []; cells.forEach((x) => (own[x] = n));
      const rm = R.manh[n];
      pieces.push({ it, cells, thong: rm ? rm.thong : false, heSo: rm ? rm.heSo : 0, onHuyet: cells.some((x) => hy.has(x)) });
    });
    // chỉ vẽ vùng có ô mở
    let x0 = 99, y0 = 99, x1 = -1, y1 = -1;
    for (let i = 0; i < g.rong * g.cao; i++) if (km.trangThai[i] !== 'an' || own[i] !== undefined) { const x = i % g.rong, y = Math.floor(i / g.rong); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(g.rong - 1, x1 + 1); y1 = Math.min(g.cao - 1, y1 + 1);
    const Sz = 84, M = 10, W = (x1 - x0 + 1) * Sz + 2 * M, H = (y1 - y0 + 1) * Sz + 2 * M;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const d = cv.getContext('2d');
    d.fillStyle = '#f3ece0'; d.fillRect(0, 0, W, H);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * g.rong + x, px = M + (x - x0) * Sz, py = M + (y - y0) * Sz, st = km.trangThai[i];
      let fill = st === 'an' ? '#f3ece0' : (TINT[km.mau[i]] || '#ddd');
      if (own[i] !== undefined) fill = cols[own[i]];
      d.fillStyle = fill; d.fillRect(px + 2, py + 2, Sz - 4, Sz - 4);
      d.strokeStyle = '#bdb2a3'; d.lineWidth = 2; d.strokeRect(px + 2, py + 2, Sz - 4, Sz - 4);
      if (st === 'tac') { d.fillStyle = '#7a1f1a'; d.font = 'bold 38px sans-serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillText('×', px + Sz / 2, py + Sz / 2); }
      if (i === g.danDien && own[i] === undefined) { d.fillStyle = '#fbf7ef'; d.fillRect(px + 5, py + 5, Sz - 10, Sz - 10); d.strokeStyle = '#7a1f1a'; d.lineWidth = 4; d.strokeRect(px + 5, py + 5, Sz - 10, Sz - 10); d.fillStyle = '#7a1f1a'; d.font = 'bold 40px serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillText('丹', px + Sz / 2, py + Sz / 2 + 2); }
      if (hy.has(i)) { d.beginPath(); d.arc(px + Sz - 16, py + 16, 9, 0, 7); d.fillStyle = '#d9b228'; d.fill(); d.strokeStyle = '#7a5c00'; d.lineWidth = 1.5; d.stroke(); }
      if (mark && mark.has(i)) { d.strokeStyle = '#1a7f37'; d.lineWidth = 7; d.strokeRect(px + 8, py + 8, Sz - 16, Sz - 16); d.fillStyle = '#1a7f37'; d.font = 'bold 18px sans-serif'; d.textAlign = 'left'; d.textBaseline = 'alphabetic'; d.fillText('MỞ', px + 12, py + Sz - 12); }
    }
    pieces.forEach((p, n) => {
      const cs = new Set(p.cells); d.strokeStyle = '#1e1512'; d.lineWidth = 7;
      for (const cI of cs) {
        const x = cI % g.rong, y = Math.floor(cI / g.rong), px = M + (x - x0) * Sz, py = M + (y - y0) * Sz;
        const L = (a, b, e, f) => { d.beginPath(); d.moveTo(a, b); d.lineTo(e, f); d.stroke(); };
        if (!cs.has(cI - g.rong)) L(px, py, px + Sz, py);
        if (!cs.has(cI + g.rong)) L(px, py + Sz, px + Sz, py + Sz);
        if (!cs.has(cI - 1) || x === 0) L(px, py, px, py + Sz);
        if (!cs.has(cI + 1) || x === g.rong - 1) L(px + Sz, py, px + Sz, py + Sz);
      }
      const ic = icons && icons.get(p.it.id);
      if (ic && ic.main) {
        // icon vật phẩm như trong game: đặt ở ô gần tâm mảnh nhất, số thứ tự thu nhỏ ở góc
        let sx = 0, sy = 0; p.cells.forEach((cI) => { sx += cI % g.rong; sy += Math.floor(cI / g.rong); });
        sx /= p.cells.length; sy /= p.cells.length;
        let bc = p.cells[0], bd = 1e9; p.cells.forEach((cI) => { const dd = Math.hypot(cI % g.rong - sx, Math.floor(cI / g.rong) - sy); if (dd < bd) { bd = dd; bc = cI; } });
        const bx = M + (bc % g.rong - x0) * Sz, by = M + (Math.floor(bc / g.rong) - y0) * Sz, is = Sz - 12;
        d.save(); d.shadowColor = 'rgba(0,0,0,.35)'; d.shadowBlur = 6; d.drawImage(ic.main, bx + 6, by + 6, is, is); d.restore();
        if (ic.chieu) { const cs2 = 30, cx = bx + Sz - cs2 - 3, cy = by + Sz - cs2 - 3; d.beginPath(); d.arc(cx + cs2 / 2, cy + cs2 / 2, cs2 / 2, 0, 7); d.fillStyle = 'rgba(30,21,18,.85)'; d.fill(); d.drawImage(ic.chieu, cx + 3, cy + 3, cs2 - 6, cs2 - 6); }
        if (ic.trien) { d.font = 'bold 22px serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.lineWidth = 4; d.strokeStyle = 'rgba(255,255,255,.9)'; d.strokeText(ic.trien, bx + Sz - 18, by + 18); d.fillStyle = '#7a1f1a'; d.fillText(ic.trien, bx + Sz - 18, by + 18); }
        const nx = bx + 15, ny = by + 15; d.beginPath(); d.arc(nx, ny, 13, 0, 7); d.fillStyle = '#1e1512'; d.fill();
        d.font = 'bold 17px sans-serif'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillStyle = '#fff'; d.fillText(String(n + 1), nx, ny + 1);
        return;
      }
      const c0 = Math.min(...p.cells); const x = c0 % g.rong, y = Math.floor(c0 / g.rong);
      const px = M + (x - x0) * Sz + Sz / 2, py = M + (y - y0) * Sz + Sz / 2;
      d.font = 'bold 36px sans-serif'; d.textAlign = 'center'; d.textBaseline = 'middle';
      d.lineWidth = 6; d.strokeStyle = '#1e1512'; d.strokeText(String(n + 1), px, py); d.fillStyle = '#fff'; d.fillText(String(n + 1), px, py);
    });
    const legend = pieces.map((p, n) => `<div class="vk-lg"><span class="vk-sw" style="background:${cols[n]}">${n + 1}</span><b>${esc(p.it.ten)}</b> <span class="vk-mu">· ${esc((p.it.he || ['vo_sac']).map(heTen).join('/'))}${p.onHuyet ? ' · trên huyệt' : ''}${p.thong ? '' : ' · <span class="vk-bad">không thông</span>'}</span></div>`).join('');
    return `<img class="vk-img" src="${cv.toDataURL('image/png')}" alt="kinh mạch">`;
  }

    function applyLayout(target, loadout) {
    const g = G();
    if (!g.state.run || g.state.run.ketThuc) return { ok: false, msg: 'Chưa có kiếp đang chơi.' };
    const km = () => g.state.run.nhanVat.kinhMach;
    const step = (fn) => { const before = JSON.stringify(km().manh); try { fn(); } catch (e) { return String(e && e.message || e); } if (g.state.error) return g.state.error; return JSON.stringify(km().manh) === before ? 'game không nhận thao tác' : null; };
    if (loadout !== undefined) {
      const nLo = (km().loadouts || []).length || 1;
      if (loadout >= nLo) return { ok: false, msg: `Chưa mở Bộ ${loadout + 1}. Mở thêm bộ trong màn Kinh mạch của game trước (bộ 2 tốn 1.000 linh thạch).` };
      if ((km().activeLoadout || 0) !== loadout && typeof g.switchLoadout === 'function') { try { g.switchLoadout(loadout); } catch (e) { return { ok: false, msg: 'Không đổi được bộ: ' + (e.message || e) }; } if (g.state.error) { const er = g.state.error; g.store.setState({ error: undefined }); return { ok: false, msg: 'Game không cho đổi bộ: ' + er + (/Túi/.test(er) ? '. Đổi bộ cần chỗ trống trong túi để cất đồ bộ cũ: bán hoặc vứt bớt đồ rồi bấm lại.' : '') }; } }
    }
    const same = (a, b) => a.item === b.item && a.x === b.x && a.y === b.y && a.xoay === b.xoay;
    const want = target.map((m) => ({ item: m.item, x: m.x, y: m.y, xoay: m.xoay }));
    const wantItems = new Set(want.map((m) => m.item));
    const errs = [];
    const K = S.core, Cc = C();
    const grid = K.xo(Cc, g.state.run.nhanVat);
    const cellsOf = (m) => K.al(grid, m, Cc.items.get(m.item)) || [];
    const wantCells = new Set(want.flatMap(cellsOf));
    const stuck = [];
    const owned = (id) => (g.state.run.nhanVat.tuiDo?.[id] || 0) > 0;
    // dời một món không cần tới chỗ không vướng cách xếp mới (khi túi đầy, không tháo được)
    const parkAway = (i) => {
      const m = km().manh[i];
      for (let xoay = 0; xoay < 4; xoay++) for (let y = 0; y < grid.cao; y++) for (let x = 0; x < grid.rong; x++) {
        const c = cellsOf({ item: m.item, x, y, xoay }); if (!c.length || c.some((q) => wantCells.has(q))) continue;
        if (!step(() => g.doiManh(i, { x, y, xoay }))) return true;
      }
      return false;
    };
    // 1. Tháo món không có trong cách xếp mới
    for (let i = km().manh.length - 1; i >= 0; i--) {
      const m = km().manh[i]; if (wantItems.has(m.item)) continue;
      const e = step(() => g.goManh(i));
      if (e) { const ten = Cc.items.get(m.item)?.ten || m.item; if (cellsOf(m).some((q) => wantCells.has(q)) ? parkAway(i) : true) stuck.push(ten); else errs.push(`Tháo ${ten}: ${e}`); }
    }
    // 2. Dời / đặt, lặp vài vòng vì có món phải chờ món khác dời đi
    for (let pass = 0; pass < 6; pass++) {
      let progress = false, pending = 0;
      for (const w of want) {
        const cur = km().manh; const idx = cur.findIndex((m) => m.item === w.item);
        if (idx >= 0 && same(cur[idx], w)) continue;
        pending++;
        const e = idx >= 0 ? step(() => g.doiManh(idx, { x: w.x, y: w.y, xoay: w.xoay })) : step(() => g.datManh(w));
        if (!e) progress = true; else if (pass === 5) errs.push(`${C().items.get(w.item)?.ten || w.item}: ${e}`);
      }
      if (!pending) break;
      if (!progress) {
        // kẹt: tháo các món còn sai chỗ rồi đặt lại ở vòng sau
        for (let i = km().manh.length - 1; i >= 0; i--) { const m = km().manh[i]; const w = want.find((x) => x.item === m.item); if (w && !same(m, w) && owned(m.item)) step(() => g.goManh(i)); } // món không còn trong túi: tháo ra là mất hẳn → chỉ dời (doiManh)
      }
    }
    g.store && g.store.setState && g.state.error && g.store.setState({ error: undefined });
    const final = km().manh; const okAll = want.every((w) => final.some((m) => same(m, w)));
    const extra = stuck.length ? ` Túi đầy nên chưa tháo được ${stuck.join(', ')} (đã dời ra chỗ không vướng). Đạo hữu hãy tự bán hoặc vứt bớt vật phẩm không cần thiết trong túi rồi bấm xếp lại.` : '';
    return { ok: okAll, bagFull: stuck.length > 0, stuckNames: stuck.slice(), msg: okAll ? `Đã xếp xong ${want.length} món vào kinh mạch${loadout !== undefined ? ' (Bộ ' + (loadout + 1) + ')' : ''}.${extra}` : 'Xếp chưa trọn: ' + (errs.slice(0, 4).join('; ') || 'có món không đặt được') + '.' + extra + ' Phần còn lại xếp tay theo ảnh.' };
  }

  async function ensureCore(progress){if(!S.core)S.core=await loadCore(progress||(()=>{}));return S.core}
  async function packFill(nv0, mode, manh0){
    // Pha 1: hết đồ đúng lối. Pha 2: lấp mọi ô trống còn đặt được (mảnh nhỏ trước), chỉ cần thông + nghịch không xấu hơn nhiều.
    const K=S.core,c=C(),{cand}=await buildCandidates(nv0,!!(S.pref&&S.pref.hypo));
    const school=S.pref?.school||'tu_do';
    const tags=BUILD_TAGS[school]||[];
    const isMatch=(id)=>{
      if(school==='tu_do')return false;
      const it=c.items.get(id);if(!it)return false;
      return schoolMatch(school,tags,[...A(it.tag),...TP(it.tran_phai)],it);
    };
    // Ưu tiên mảnh ít ô để bịt lỗ
    const sizeOf=(id)=>{
      const it=c.items.get(id);if(!it||!it.hinh)return 9;
      return cellCount(it);
    };
    const usedIds=new Set(manh0.map(m=>m.item));
    let cur=[];
    for(const m of manh0){
      const cnd=(cand[m.item]||[]).find(x=>x.m.x===m.x&&x.m.y===m.y&&x.m.xoay===m.xoay);
      if(cnd)cur.push(cnd); else usedIds.delete(m.item);
    }
    const evalN=(manh0)=>{
      const manh=LW(manh0);
      const nv=nvFork(nv0);nv.kinhMach.manh=manh.map(p=>({...p.m}));
      const R=K.Rt(nv,c),P=K.Vr(slimBag(nv,nv0),c);
      const dead=(R.manh||[]).filter(x=>x&&!x.thong).length;
      const filled=fillStat(manh).f;
      let matchCells=0,cells=0;
      for(const p of manh){
        const n=p.cells?p.cells.length:0;cells+=n;
        if(isMatch(p.m.item))matchCells+=n;
      }
      return {eff:spiritModel(P).eff,n:R.diemNghich||0,dead,toc:tocReal(R),dp:R.biDong?.dot_pha||0,ll:P.linhLucMoiLuot||0,uy:(P.chieu||[]).reduce((a,x)=>a+(x.uyLuc||x.uy||0),0),filled,np:manh.length,shareMatch:cells?matchCells/cells:0};
    };
    const idsBySize=Object.keys(cand).sort((a,b)=>sizeOf(a)-sizeOf(b)||(isMatch(b)-isMatch(a)));
    // Lấp hố chỉ nhận món nếu điểm (bộ trận rút gọn) không tụt quá 1% — trước đây có ca nhét món lấp ô làm điểm tụt 5–80%
    let evqF=null;const evqS=(list)=>{evqF=evqF||makeEval(nv0,benchFast(nv0.canhGioi,nv0.tieuCanhGioi||0,mode),mode);return evqF(list).s};
    const tryAdd=async(preferPath,fillMode)=>{
      let base=evalN(cur);
      for(let round=0;round<120;round++){
        let best=null;const top6=[];
        if(S.deadline&&_stp>S.deadline)break;
        const used=new Set(cur.flatMap(p=>p.cells));
        const sd0=schoolDominanceScore(LW(cur),mode); // lấp hố không được kéo tỉ lệ ô của phái xuống dưới ngưỡng nhận phái mà bộ đang đạt
        for(const id of idsBySize){
          if(usedIds.has(id))continue;
          if(S.deadline&&_stp>S.deadline)break;
          if(!qualFill(id))continue; // không nhét món quá thấp phẩm chỉ để lấp ô
          const pathItem=isMatch(id);
          if(preferPath&&!pathItem)continue;
          if(!preferPath&&pathItem)continue;
          for(const cnd of cand[id]){
            if(cnd.cells.some(x=>used.has(x)))continue;
            await yieldIf();
            const next=[...cur,cnd];
            const e=evalN(next);
            if(e.dead>0)continue;
            if(schoolDominanceScore(LW(next),mode)<sd0-1e-6)continue;
            if(mode!=='tu'&&e.eff<0.9&&e.eff<base.eff-0.02)continue; // món này làm thiếu linh lực hơn
            if(mode==='tu'&&e.n>base.n)continue;
            if(mode!=='tu'&&e.n>base.n+(fillMode?3:1))continue;
            let v;
            if(fillMode){
              // Lấp hố: chỉ cần thêm ô + không chết mạch
              v=cnd.cells.length*100 - sizeOf(id)*3 + 20;
              if(e.n>base.n)v-=30*(e.n-base.n);
              // phụ: không giảm ll/uy quá mạnh
              if(mode==='danh'&&e.uy<base.uy-5)v-=15;
            }else{
              v=cnd.cells.length*20+15;
              v+=(e.toc-base.toc)*40+(e.dp-base.dp)*30;
              if(mode==='danh')v+=(e.uy-base.uy)*.4+(e.ll-base.ll)*8;
              if(mode==='tu')v+=(e.toc-base.toc)*70+(e.dp-base.dp)*50;
              if(preferPath)v+=100;
              if(e.n>base.n)v-=50*(e.n-base.n);
            }
            if(fillMode){ if(!top6.length||v>top6[top6.length-1].v||top6.length<6){top6.push({v,cnd,e,id});top6.sort((x,y)=>y.v-x.v);if(top6.length>6)top6.pop()} }
            else if(!best||v>best.v)best={v,cnd,e,id};
          }
        }
        if(fillMode&&top6.length){
          const baseQ=evqS(cur),tol=Math.max(0.01*Math.abs(baseQ),1);
          for(const t of top6){ if(evqS([...cur,t.cnd])>=baseQ-tol){best=t;break} }
        }
        if(!best)break;
        if(fillMode&&best.v<=0)break;
        if(!fillMode&&best.v<=0&&!preferPath)break;
        cur.push(best.cnd);usedIds.add(best.id);base=best.e;
      }
      return base;
    };
    // Pha 1 — đồ lối (nếu có)
    if(school&&school!=='tu_do')await tryAdd(true,false);
    // Pha 2 — lấp hố đồ ngoài lối (ưu tiên mảnh nhỏ)
    await tryAdd(false,true);
    // Pha 3 — nếu còn đồ lối lọt khe
    if(school&&school!=='tu_do')await tryAdd(true,true);
    // Pha 4 — lấp hố lại
    await tryAdd(false,true);
    return cur.map(p=>({...p.m}));
  }
  // Tu luyện/Cân bằng: đột phá công pháp là bắt buộc → chủ động thử cài các tâm pháp có dot_pha trước khi tìm kiếm ngẫu nhiên
  async function dpSeed(nv0,mode,seed){
    const c=C(),enemies=benchFast(nv0.canhGioi,nv0.tieuCanhGioi||0,mode),ev=makeEval(nv0,enemies,mode),{cand}=await buildCandidates(nv0,!!(S.pref&&S.pref.hypo));
    const pack=list=>list.map(m=>({m,key:m.item+':'+m.x+','+m.y+','+m.xoay,cells:(cand[m.item]||[]).find(q=>q.m.x===m.x&&q.m.y===m.y&&q.m.xoay===m.xoay)?.cells||[]}));
    const dpIds=Object.keys(cand).filter(id=>cand[id].length&&(c.items.get(id)?.bi_dong?.dot_pha||0)>0).sort((a,b)=>{const f=id=>{const bd=c.items.get(id).bi_dong;return Math.min(.12,bd.dot_pha||0)*60000+(bd.toc_do||0)*2800};return f(b)-f(a)}).slice(0,6);
    let cur=A(seed).slice(),curS=ev(pack(cur)).s,rr=7;
    const rnd=()=>{rr=(rr*16807)%2147483647;return rr/2147483647};
    for(let round=0;round<2;round++){
      let bestM=null,bestS=curS;
      for(const id of dpIds){
        if(S.abort)return cur;
        if(cur.some(m=>m.item===id))continue;
        const arr=cand[id],tries=Math.min(arr.length,24);
        for(let t=0;t<tries;t++){
          const cd=arr[Math.floor(rnd()*arr.length)];
          const keep=cur.filter(m=>{const q=(cand[m.item]||[]).find(z=>z.m.x===m.x&&z.m.y===m.y&&z.m.xoay===m.xoay);return !(q&&q.cells.some(x=>cd.cells.includes(x)))});
          const trial=[...keep,{...cd.m}],e=ev(pack(trial));
          if(e.s>bestS){bestS=e.s;bestM=trial}
        }
        await yieldIf(null,0);
      }
      if(!bestM)break;cur=bestM;curS=bestS;
    }
    return cur;
  }
  // Đánh bóng cuối: leo đồi thêm món mới / dời mảnh sang vị trí khác cho tới khi không còn cải thiện (kiểm tra thấy tìm ngẫu nhiên đôi khi bỏ sót một món còn đặt thêm được)
  async function polish(nv0,mode,manh,iters,onProg){
    // Hai tầng: quét nhanh bằng bộ trận rút gọn (evq), giữ vài ứng viên tốt nhất rồi mới chấm đủ trận (ev) để quyết định — nhanh hơn ~3 lần mà kết quả cuối vẫn do bộ đủ quyết định.
    const enemies=benchEnemies(nv0.canhGioi,nv0.tieuCanhGioi||0),ev=makeEval(nv0,enemies,mode),evq=makeEval(nv0,benchFast(nv0.canhGioi,nv0.tieuCanhGioi||0,mode),mode),{cand}=await buildCandidates(nv0,!!(S.pref&&S.pref.hypo));
    const pk=l=>l.map(m=>({m,key:m.item+':'+m.x+','+m.y+','+m.xoay}));
    const cellsOf=m=>(cand[m.item]||[]).find(q=>q.m.x===m.x&&q.m.y===m.y&&q.m.xoay===m.xoay)?.cells||[];
    const trialOf=(keep,cd)=>[...keep.filter(m=>!cellsOf(m).some(x=>cd.cells.includes(x))),{...cd.m}];
    const samples=iters>=1500?40:30,t0=_stp,budget=iters>=1500?2400:iters>=800?1200:700,late=()=>_stp-t0>budget;let rr=13;const pr=()=>.95+.03*Math.min(1,(_stp-t0)/budget);
    const rnd=()=>{rr=(rr*16807)%2147483647;return rr/2147483647};
    let cur=A(manh).slice(),curS=ev(pk(cur)).s,curQ=evq(pk(cur)).s;
    for(let round=0;round<3&&!S.abort;round++){
      const top=[];const need=()=>top.length<3?curQ:Math.max(curQ,top[2].q);const offer=(q,tr)=>{if(q<=curQ+1e-6)return;top.push({q,tr});top.sort((x,y)=>y.q-x.q);if(top.length>3)top.pop()};
      const ids=Object.keys(cand).filter(id=>cand[id].length&&!cur.some(m=>m.item===id));
      let k=0;
      for(const id of ids){
        const arr=cand[id];
        for(let t=0;t<Math.min(samples,arr.length);t++){const cd=t<samples/2?arr[Math.floor(t*arr.length/(samples/2))]:arr[Math.floor(rnd()*arr.length)],tr=trialOf(cur,cd);offer(evq(pk(tr),need()).s,tr);await yieldIf(onProg,pr(),'Đánh bóng');if(late())break}
        if(++k%12===0){if(S.abort||late())break}
      }
      for(let i=0;i<cur.length&&!S.abort;i++){
        const keep=cur.filter((_,j)=>j!==i),arr=cand[cur[i].item]||[];
        for(let t=0;t<arr.length;t++){const cd=arr[t],tr=trialOf(keep,cd);offer(evq(pk(tr),need()).s,tr);await yieldIf(onProg,pr(),'Đánh bóng');if(late())break}
        if(late())break;
      }
      let bestT=null,bestS=curS+1e-6;
      for(const c of top){const e=ev(pk(c.tr),bestS).s;if(e>bestS){bestS=e;bestT=c.tr}}
      if(!bestT)break;cur=bestT;curS=bestS;curQ=evq(pk(cur)).s;
    }
    return cur;
  }
  /* Bộ đồ (0.3.0): hiệu ứng bộ chỉ có khi ≥2 món cùng bộ nằm trên kinh mạch. Anneal/polish đổi từng món nên khó tự "đụng" tới bộ.
     Ở đây thử chủ động: với mỗi bộ có ≥2 món trong túi, nhét lần lượt các món vào bố cục tốt nhất (mỗi món thử nhiều vị trí, quét nhanh bằng evq),
     ghi lại bố cục ở mỗi mốc ≥2 món, rồi chấm đủ trận (ev) — chỉ nhận khi điểm thật tăng. */
  async function setPass(nv0,mode,manh,iters,onProg){
    const c0=C();if(!c0.itemSets||!c0.itemSets.size)return manh;
    const enemies=benchEnemies(nv0.canhGioi,nv0.tieuCanhGioi||0),ev=makeEval(nv0,enemies,mode),evq=makeEval(nv0,benchFast(nv0.canhGioi,nv0.tieuCanhGioi||0,mode),mode),{cand}=await buildCandidates(nv0,!!(S.pref&&S.pref.hypo));
    const pk=l=>l.map(m=>({m,key:m.item+':'+m.x+','+m.y+','+m.xoay}));
    const cellsOf=m=>(cand[m.item]||[]).find(q=>q.m.x===m.x&&q.m.y===m.y&&q.m.xoay===m.xoay)?.cells||[];
    const trialOf=(keep,cd)=>[...keep.filter(m=>!cellsOf(m).some(x=>cd.cells.includes(x))),{...cd.m}];
    const sets=[...c0.itemSets.values()].map(st=>({st,own:A(st.mon).filter(id=>cand[id]&&cand[id].length)})).filter(x=>x.own.length>=2).sort((a,b)=>b.own.length-a.own.length);
    if(!sets.length)return manh;
    const samples=iters>=1500?36:24,t0=_stp,budget=iters>=1500?1600:iters>=800?900:600,late=()=>_stp-t0>budget;
    let rr=29;const pr=()=>.96+.02*Math.min(1,(_stp-t0)/budget);const rnd=()=>{rr=(rr*16807)%2147483647;return rr/2147483647};
    let cur=A(manh).slice(),curS=ev(pk(cur)).s;
    for(const {st,own} of sets){
      if(S.abort||late())break;
      const orders=[own,own.slice().reverse(),own.slice(1).concat(own.slice(0,1))];
      const seen=new Set();let bestT=null,bestS=curS+1e-6;
      for(const ord of orders){
        if(S.abort||late())break;
        const sig=ord.join('|');if(seen.has(sig))continue;seen.add(sig);
        let trial=cur.slice(),placed=trial.filter(m=>own.includes(m.item)).length;
        const marks=[];
        for(const id of ord){
          if(trial.some(m=>m.item===id))continue;
          const arr=cand[id];let bq=-Infinity,bt=null;
          for(let t=0;t<Math.min(samples,arr.length);t++){
            const cd=t<samples/2?arr[Math.floor(t*arr.length/(samples/2))]:arr[Math.floor(rnd()*arr.length)];
            const tr=trialOf(trial,cd),q=evq(pk(tr),bq).s;if(q>bq){bq=q;bt=tr}
            await yieldIf(onProg,pr(),'Ghép bộ đồ');if(late())break;
          }
          if(!bt)continue;trial=bt;placed=trial.filter(m=>own.includes(m.item)).length;
          if(placed>=2)marks.push(trial.slice());
        }
        for(const tr of marks){const e=ev(pk(tr),bestS).s;if(e>bestS){bestS=e;bestT=tr}}
      }
      if(bestT){cur=bestT;curS=bestS}
    }
    return cur;
  }
  async function optimizeOne(nv,mode,iters,onProg,seeds){
    await ensureCore();S.abort=!!S.stopReq;if(S.pref)S.pref._mode=mode;
    const nv0=clone(nv);nv0.kinhMach.manh=[];
    S.lockM=null;S.lockC=null;S.reqIds=null;
    await buildCandidates(nv0,!!(S.pref&&S.pref.hypo)); // đặt phẩm chuẩn (_refPham) TRƯỚC khi chấm bộ hiện tại — trước đây chấm bằng giá trị cũ/chưa đặt nên bộ hiện tại được tính điểm "lấp ô" cho cả món thấp phẩm
    const current=evalCurrent(nv,mode);
    // Khóa món đang đeo (chỉ tính các mảnh đang thông). Mức 1 «giữ món»: món phải còn trên kinh mạch, vị trí tự do. Mức 2 «giữ món + vị trí»: cố định chỗ cũ, chỉ xếp thêm vào ô trống.
    S.reqIds=null;
    const lockMode=Number(S.pref&&S.pref.lock)||0;
    /* Món đang lắp mà túi không còn (vd. ám khí đã dùng hết): game không cho dời, tháo ra là không lắp lại được
       → luôn giữ nguyên đúng chỗ cũ, dù có chọn khóa hay không. */
    const thongM=A(nv.kinhMach?.manh).filter((m,i)=>current.R?.manh?.[i]?.thong);
    const owned=(id)=>((nv.tuiDo||{})[id]||0)>0,cp=(m)=>({item:m.item,x:m.x,y:m.y,xoay:m.xoay});
    const fixed=A(nv.kinhMach?.manh).filter(m=>!owned(m.item)).map(cp); // kể cả món đang không thông: tháo ra vẫn mất
    if(S.pref){S.pref._lockN=lockMode?thongM.length:0;S.pref._fixed=fixed.map(m=>m.item)}
    if(lockMode===1){S.reqIds=new Set(thongM.filter(m=>owned(m.item)).map(m=>m.item));S.lockM=fixed.length?fixed:null}
    else if(lockMode){const all=[...thongM.map(cp),...fixed.filter(f=>!thongM.some(m=>m.item===f.item&&m.x===f.x&&m.y===f.y))];S.lockM=all.length?all:null}
    else S.lockM=fixed.length?fixed:null;
    if(S.lockM||S.reqIds?.size)await buildCandidates(nv0,!!(S.pref&&S.pref.hypo));
    const lockIds=new Set(A(S.lockM).map(m=>m.item));
    const mark=()=>{};
    onProg?.(.01,'Xếp nền');
    let seed=await greedy(nv0,mode);
    // Khóa kiểu «giữ món»: nếu bộ nền chưa chứa đủ các món bắt buộc thì xuất phát từ chính bộ đang đeo (hợp lệ sẵn), để tìm kiếm chỉ cải thiện từ đó
    if(S.reqIds&&S.reqIds.size){const have=new Set(A(seed).map(m=>m.item));if([...S.reqIds].some(id=>!have.has(id)))seed=A(nv.kinhMach?.manh).filter((m,i)=>current.R?.manh?.[i]?.thong&&!lockIds.has(m.item)).map(m=>({item:m.item,x:m.x,y:m.y,xoay:m.xoay}))}
    mark('greedy');onProg?.(.03,'Lấp mạch');
    if(mode!=='danh')seed=await dpSeed(nv0,mode,seed);
    seed=await packFill(nv0,mode,seed);
    const a=await anneal({nv0,mode,iters:Math.round(iters*.5),init:seed,onProg:f=>onProg?.(.05+f*.4,'Tối ưu')});
    mark('anneal1');onProg?.(.48,'Lấp lại');
    let mid=await packFill(nv0,mode,a.manh);
    const b=await anneal({nv0,mode,iters:Math.round(iters*.4),init:mid,onProg:f=>onProg?.(.5+f*.4,'Tinh chỉnh')});
    mark('anneal2');onProg?.(.90,'Lối rồi lấp hố 1/4');
    // Trần thời gian cho cả khâu lấp hố (đo theo thời gian tính thật): quá hạn thì bỏ các lượt lấp còn lại, giữ kết quả đang có
    S.deadline=_stp+((S.pref&&S.pref._cap)||(iters>=1500?8000:iters>=800?5000:3000));
    let finalManh=await packFill(nv0,mode,b.manh);
    for(let k=2;k<=4;k++){
      if(S.abort||_stp>S.deadline)break;
      onProg?.(.90+.01*k,'Lối rồi lấp hố '+k+'/4');
      finalManh=await packFill(nv0,mode,finalManh);
    }
    mark('packFill');onProg?.(.95,'Đánh bóng (có thể mất ~20s)');
    finalManh=await polish(nv0,mode,finalManh,iters,onProg);
    mark('polish');const polished=finalManh;
    finalManh=await setPass(nv0,mode,finalManh,iters,onProg);
    mark('setPass');const setted=finalManh;
    S.deadline=_stp+((iters>=1500)?3000:2000);
    onProg?.(.98,'Chốt bộ');
    const polPacked=setted!==polished?await packFill(nv0,mode,polished):null;
    finalManh=await packFill(nv0,mode,finalManh);
    S.deadline=0;mark('final');
    // Mức «Đủ phái»/«Thuần phái»: bộ xuất phát toàn đồ của phái dễ kẹt ở bộ yếu (phái tà: toàn món hồi máu, không thắng nổi trận). Thêm một đường tìm riêng: xếp bộ mạnh nhất không ràng phái, rồi kéo dần về ngưỡng nhận phái của game — bộ pha trộn (vừa đủ ô phái + món mạnh) thường hơn hẳn
    let mixedM=null;
    {
      const sch0=(S.pref&&S.pref.school)||'tu_do',pw0=Number((S.pref&&(S.pref.pathW??S.pref.w))||0);
      if(pw0>=2&&sch0!=='tu_do'&&!S.pref._short&&!lockMode&&!S.abort){
        const sv={pathW:S.pref.pathW,w:S.pref.w,school:S.pref.school};
        let fs=null;
        try{
          S.pref.pathW=0;S.pref.w=0;S.pref.school='tu_do';
          onProg?.(.96,'Thử bộ pha trộn 1/2');
          let g0=await greedy(nv0,mode);
          if(mode!=='danh')g0=await dpSeed(nv0,mode,g0);
          g0=await packFill(nv0,mode,g0);
          const fa=await anneal({nv0,mode,iters:Math.round(iters*.3),init:g0});
          fs=fa.manh;
        }finally{S.pref.school=sv.school;S.pref.pathW=sv.pathW;S.pref.w=sv.w;if(sv.pathW===undefined)delete S.pref.pathW;if(sv.w===undefined)delete S.pref.w}
        if(fs&&fs.length&&!S.abort){
          onProg?.(.975,'Thử bộ pha trộn 2/2');
          const ma=await anneal({nv0,mode,iters:Math.round(iters*.55),init:fs,conv:true,heat:.05});
          mixedM=await packFill(nv0,mode,ma.manh);
        }
      }
    }
    // Cân bằng: xuất phát từ bộ Chiến đấu, gài thêm món đột phá rồi chỉnh tiếp. Không có đường này, tìm kiếm dễ kẹt ở bộ tu tốt mà gần như không đánh được
    let fromFight=null;
    if(mode==='can'&&!lockMode&&!S.abort&&A(seeds?.[0]).length){
      let g3=await dpSeed(nv0,mode,A(seeds[0]).map(m=>({...m})));
      g3=await packFill(nv0,mode,g3);
      const ca=await anneal({nv0,mode,iters:Math.round(iters*.4),init:g3,heat:.3});
      fromFight=await packFill(nv0,mode,ca.manh);
    }
    const enemies=benchEnemies(nv.canhGioi,nv.tieuCanhGioi||0);
    const ev=makeEval(nv0,enemies,mode);
    const pack=list=>list.map(m=>({m,key:m.item+':'+m.x+','+m.y+','+m.xoay}));
    // Túi quá nhiều đồ (>200 công pháp/pháp khí dùng được): đường tìm chính dễ loãng và sót bộ tốt → tìm thêm một lượt trên nhóm món xếp hạng cao trong túi; chỉ được chọn nếu điểm cao hơn
    let rankM=null;
    if(!(S.pref&&S.pref.hypo)&&!lockMode&&!S.abort){
      const c1=C(),usable=Object.keys(nv0.tuiDo||{}).filter(id=>{const it=c1.items.get(id);return it&&(nv0.tuiDo[id]>0)&&(it.loai==='cong_phap'||it.loai==='phap_khi')&&it.hinh&&(it.canh_gioi??0)<=(nv0.canhGioi||0)}).length;
      if(usable>200){
        S.pref._rank=true;
        try{
          onProg?.(.985,'Túi nhiều đồ — tìm thêm trong nhóm tốt nhất');
          let g1=await greedy(nv0,mode);
          if(mode!=='danh')g1=await dpSeed(nv0,mode,g1);
          g1=await packFill(nv0,mode,g1);
          const ra=await anneal({nv0,mode,iters:Math.round(iters*.5),init:g1});
          rankM=await packFill(nv0,mode,ra.manh);
        }finally{delete S.pref._rank}
        await buildCandidates(nv0,false); // trả lại phẩm chuẩn/thống kê của cả túi
      }
    }
    const scored=[
      ...(rankM&&rankM.length?[{manh:rankM,e:ev(pack(rankM))}]:[]),
      {manh:a.manh,e:ev(pack(a.manh))},
      {manh:mid,e:ev(pack(mid))},
      {manh:b.manh,e:ev(pack(b.manh))},
      {manh:finalManh,e:ev(pack(finalManh))},
      {manh:polished,e:ev(pack(polished))},
      {manh:setted,e:ev(pack(setted))},
      ...(polPacked?[{manh:polPacked,e:ev(pack(polPacked))}]:[]),
      ...(mixedM&&mixedM.length?[{manh:mixedM,e:ev(pack(mixedM))}]:[]),
      ...(fromFight&&fromFight.length?[{manh:fromFight,e:ev(pack(fromFight))}]:[]),
      ...A(seeds).filter(x=>A(x).length).map(x=>{const y=lockIds.size?x.filter(m=>!lockIds.has(m.item)):x;return{manh:y,e:ev(pack(y))}})
    ].sort((x,y)=>y.e.s-x.e.s);
    // Gỡ bớt món kéo điểm xuống (vd. chế độ Cân bằng: thêm món chỉ thêm «nghịch» mà không thêm sức) — mỗi lượt bỏ món làm điểm tăng nhiều nhất, tới khi không còn món nào đáng bỏ
    if(!S.abort&&scored[0].manh.length>1&&!lockMode){
      let cur=scored[0].manh,ce=scored[0].e;
      for(let g=0;g<30&&cur.length>1;g++){
        let bi=-1,be=ce;
        for(let i=0;i<cur.length;i++){const e=ev(pack(cur.filter((_,j)=>j!==i)));if(e.s>be.s+1e-6){be=e;bi=i}}
        if(bi<0)break;
        cur=cur.filter((_,j)=>j!==bi);ce=be;
      }
      if(ce!==scored[0].e)scored.unshift({manh:cur,e:ce});
    }
    let best={manh:scored[0].manh,score:scored[0].e.s,s:scored[0].e.s,wins:scored[0].e.wins,n:enemies.length,P:scored[0].e.P,R:scored[0].e.R,mq:scored[0].e.mq,rules:scored[0].e.rules,audit:scored[0].e.audit,hypo:!!(S.pref&&S.pref.hypo)};
    // Tắt khóa để chấm lại bộ ĐẦY ĐỦ (món khóa + món mới) bằng đúng phép chấm thường
    if(S.lockM&&S.lockM.length){best.manh=[...best.manh,...S.lockM.map(m=>({...m}))];S.lockC=null}
    best=stripDead(nv,best,mode);
    const e2=ev(pack(best.manh));
    best={...best,score:e2.s,s:e2.s,wins:e2.wins,P:e2.P,R:e2.R,mq:e2.mq,rules:e2.rules,audit:e2.audit,
      missing:(S.pref&&S.pref.hypo)?[...new Set(best.manh.map(m=>m.item).filter(id=>!((nv.tuiDo||{})[id]>0)))]:[]};
    const candBest={manh:best.manh,score:best.score,wins:best.wins,P:best.P,parts:e2.parts,mq:best.mq};
    if(current.score>=best.score&&!(current.R.manh||[]).some(x=>x&&!x.thong))best={...current,same:true,candBest};else best.candBest=candBest;
    best.cur=current;
    return{current,best,mode};
  }
  /* Mỗi mức tính đi một đường tìm khác nhau, nên mức cao chạy đơn lẻ có lúc ra bộ kém hơn mức thấp. Vì vậy mức cao chạy kèm mọi mức thấp hơn
     (mỗi lượt độc lập, y như khi chọn đúng mức đó) rồi giữ bộ điểm cao nhất của từng hướng → chọn kỹ hơn không bao giờ ra điểm thấp hơn. */
  const LEVELS=[[400,1],[900,1.4],[1600,2],[2800,3]];
  async function optimizeThree(pref,iters,onProg,onPartial){
    S.stopReq=false;
    const lv=LEVELS.filter(([n])=>n<iters).concat([[iters,(LEVELS.find(([n])=>n===iters)||[0,1])[1]]]);
    // «Đủ phái» rộng hơn «Thuần phái» nên không được yếu hơn: chạy kèm một lượt chỉ dùng đồ của phái, hướng nào ra bộ điểm cao hơn thì lấy
    const sch=(pref&&pref.school)||'tu_do',pw=Number((pref&&(pref.pathW??pref.w))||0);
    if(iters>=1600&&pw===2&&sch!=='tu_do'&&!Number(pref&&pref.lock))lv.push([400,1,true]); // chỉ từ «Tính kỹ»: lượt thêm này làm chờ lâu gần gấp đôi ở mức mặc định
    const tot=lv.reduce((a,x)=>a+x[1],0);let done=0,out=null;
    for(const [k,[n,w,pure]] of lv.entries()){
      const p=pure?{...pref,pathW:3,w:3}:pref;
      const r=await optimizeThreeAt(p,n,(f,m,l)=>onProg?.((done+f*w)/tot,m,lv.length>1?('lượt '+(k+1)+'/'+lv.length+(pure?' (thử thuần phái)':'')+' · '+l):l));
      done+=w;
      if(pure){S.pref=pref;if(p._rx||p._short)continue} // phái quá ít đồ thì lượt thuần phái bị nới thành «ưu tiên» → không chắc đủ ngưỡng, bỏ
      if(!out)out={...r};
      else for(const m of Object.keys(r))if(r[m]?.best&&(!out[m]?.best||r[m].best.s>out[m].best.s))out[m]=r[m];
      if(S.stopReq)break;
      // Xong một lượt mà còn lượt sau: đưa bộ đang có ra cho người chơi xem trước
      if(k<lv.length-1)onPartial?.({...out});
    }
    S.results=out;return out;
  }
  async function optimizeThreeAt(pref,iters,onProg){
    (await ensureCore()).need('Tối ưu kinh mạch','eJ','Vr','Ga','Rt','xo','al','Jh','fn');
    S.pref=pref||{};S.abort=!!S.stopReq;
    const nv=nvNow();
    if(S.pref.body&&S.pref.body!=='current'&&C().theChat?.has?.(S.pref.body))nv.theChat=S.pref.body;
    const out={},hypo=!!S.pref.hypo;
    S.famErr=null;S.pref._dh=null;
    S.pref._short=schoolShortage(nv);
    if(A(nv.familiars).length)nv.familiarSlots=rankOwnCompanions(nv);
    const ownNv=clone(nv); // đồng hành THẬT đang có (chưa gồm đồng hành giả định)
    if(hypo&&S.pref.school&&S.pref.school!=='tu_do'){const nm=assumeCompanions(nv,S.pref.school);if(nm)S.pref._dh=nm}
    const dirs=['danh','tu','can'].filter(m=>!S.pref.only||S.pref.only===m),nD=dirs.length;
    for(const[i,mode]of dirs.entries()){
      out[mode]=await optimizeOne(nv,mode,iters,(f,l)=>onProg?.((i+f)/nD,mode,l),Object.values(out).map(o=>o?.best?.manh).filter(Boolean));
      // Phái chọn ở mức «Đủ phái/Thuần phái» mà bộ Chiến đấu chưa thắng nổi trận nào: ở mức tìm nhanh, đường tìm hay kẹt ở bộ toàn đồ phái (phái tà ở cảnh giới cao). Tự tính kỹ hơn một lượt riêng cho Chiến đấu rồi lấy bộ tốt hơn
      if(mode==='danh'&&!S.abort&&out.danh?.best&&!out.danh.best.same&&Number(out.danh.best.wins)===0&&iters<1600){
        const sch1=(S.pref&&S.pref.school)||'tu_do',pw1=Number((S.pref&&(S.pref.pathW??S.pref.w))||0);
        if(sch1!=='tu_do'&&pw1>=2&&!S.pref._short&&!Number(S.pref&&S.pref.lock)){
          const it2=Math.min(1600,iters*4);
          const r2=await optimizeOne(nv,'danh',it2,(f,l)=>onProg?.((i+f)/nD,mode,'Phái này chưa thắng nổi trận — tính kỹ hơn'),[out.danh.best.manh]);
          if(r2?.best&&!r2.best.same&&r2.best.s>out.danh.best.s)out.danh=r2;
        }
      }
      if(out[mode]?.best){
        out[mode].best.hypo=hypo;
        const bag=nv.tuiDo||{};
        const eqNow=new Set(A(nv.kinhMach?.manh).map(m=>m&&m.item));
        const need=A(out[mode].best.manh).map(m=>m.item).filter(id=>(bag[id]||0)<1&&!eqNow.has(id));
        out[mode].best.missing=[...new Set(need)];
      }
      if(S.abort)break;
      if(S.stopReq)break;
    }
    // Chiến đấu chạy trước nên chưa thấy cách xếp của hai bộ sau: thử chúng bằng chính phép chấm Chiến đấu, hơn thì lấy (bảo đảm bộ Chiến đấu thắng nhiều nhất)
    if(!S.abort&&out.danh?.best&&out.tu?.best&&out.can?.best){
      for(const m of['tu','can']){
        const mh=A(out[m]?.best?.manh);if(!mh.length)continue;
        const nv3=clone(nv);nv3.kinhMach.manh=mh.map(x=>({...x}));
        try{const e=evalCurrent(nv3,'danh');
          if(e.score>out.danh.best.score&&!(e.R.manh||[]).some(x=>x&&!x.thong)){const bag=nv.tuiDo||{};out.danh.best={...e,hypo,missing:[...new Set(mh.map(x=>x.item).filter(id=>(bag[id]||0)<1&&!A(nv.kinhMach?.manh).some(m=>m.item===id)))]}}
        }catch{}
      }
    }
    for(const o of Object.values(out))if(o?.best){o.best.short=S.pref._short;o.best.fixed=S.pref._fixed} // sau cùng: bộ Chiến đấu có thể vừa được thay bằng bộ của hướng khác
    for(const o of Object.values(out))if(o?.best)o.best.dh=A(ownNv.familiars).length?fieldedWith(ownNv,o.best.manh):[];
    S.lockM=null;S.lockC=null;S.reqIds=null;
    S.results=out;return out;
  }
  // Món đang lắp mà túi không còn (vd. ám khí đã dùng hết): cách xếp mới không có nó thì tháo ra là không lắp lại được
  function lostOnApply(mode,slot){
    const r=S.results?.[mode]?.best,nv=G().state.run?.nhanVat;if(!r||!nv)return[];
    const km=nv.kinhMach||{},lo=A(km.loadouts)[slot];
    const board=(km.activeLoadout||0)===slot?A(km.manh):A(lo?.manh||lo);
    const keep=new Set(A(r.manh).map(m=>m.item));
    return [...new Set(board.map(m=>m&&m.item).filter(id=>id&&!keep.has(id)&&!((nv.tuiDo||{})[id]>0)))].map(id=>C().items.get(id)?.ten||id);
  }
  function missingForManh(manh){
    const nvl=G().state.run.nhanVat,bag=nvl.tuiDo||{},eq=new Set(A(nvl.kinhMach?.manh).map(m=>m&&m.item));
    return [...new Set(A(manh).map(m=>m.item).filter(id=>(bag[id]||0)<1&&!eq.has(id)))];
  }
  async function apply(mode,slot,opts={}){
    const r=S.results?.[mode]?.best;if(!r)return{ok:false,msg:'Chưa có kết quả.'};
    // Giả định không còn tự thêm đồ vào túi: thiếu món nào thì phải đặt hàng (tab Vật phẩm) rồi mới xếp được.
    const miss=missingForManh(r.manh);
    if(miss.length){
      const names=miss.slice(0,8).map(id=>C().items.get(id)?.ten||id);
      return{ok:false,missing:miss,msg:'Còn thiếu '+miss.length+' món trong túi: '+names.join(', ')+(miss.length>8?'…':'')+'. Hãy đặt hàng các món này (nút "Đặt hàng" ở danh sách món còn thiếu), nhận hàng rồi xếp.'};
    }
    const res=applyLayout(r.manh,slot);
    if(res.ok&&r.dh?.length)res.msg+=deployCompanions(r.dh);
    return res;
  }
  async function applyAll(opts={}){
    const n=(G().state.run.nhanVat.kinhMach.loadouts||[]).length||1;
    const rs=[];
    for(const[m,i] of [['danh',0],['tu',1],['can',2]]){
      if(!S.results?.[m]?.best){rs.push({ok:false,msg:'Chưa tính hướng này.'});continue}
      if(i>=n){rs.push({ok:false,msg:'Chưa mở Bộ '+(i+1)+'.'});continue}
      rs.push(await apply(m,i,opts));
    }
    return rs;
  }
  function cultOf(manh){try{const n=clone(nvNow());n.kinhMach.manh=A(manh).map(p=>({...(p.m||p)}));applyMastery(n);return gameCult(n)}catch{return null}}
  return{ensureCore,optimizeThree,apply,applyAll,lostOnApply,spiritModel,tocReal,cultOf,drawGridIcons,drawGridGameNow(nv,m){try{return drawGridGame(nv,m,null)}catch{return drawGrid(nv,m)}},missingForManh,stop:()=>{S.stopReq=true;S.abort=true},reset:()=>{S.core=null},drawGrid,nvNow,pathShareInfo,get core(){return S.core},get results(){return S.results}};
})();

/* ───────── Dữ liệu: Nhiệm vụ bản đồ / Bí cảnh / Dị bảo ───────── */
const slotLabel=slot=>{const i=info(slot);return T(i?.ten||i?.diaDanh?.ten||slot)};
const countryOf=i=>{const q=i?.quocGia;return T(C.quocGia?.get?.(q)?.ten||'')};

/* Một dòng trên bản đồ: từ điểm sự kiện hoặc nơi chốn đặc biệt */
function makeRow({key,slot,title,kind,icon,enc,tags=[],extraLeft=null,noGate=false}){
  const i=info(slot),rc=reach(slot),travel=rc.travel,miles=rc.miles,est=rc.est,hetHan=N(enc?.__han)?+enc.__han:null;
  const open=noGate?{ok:true,left:null}:openOnArrival(slot,travel);
  const expLeft=hetHan!==null?hetHan-(nowYear()+(N(travel)?travel:0)):null;
  const left=[extraLeft,expLeft,open.left].filter(N).reduce((a,b)=>Math.min(a,b),Infinity);
  const slack=Number.isFinite(left)?left:null;
  const block=rc.block||'';
  const ok=open.ok&&N(travel)&&(expLeft===null||expLeft>=0);
  let road=null;try{if(slot!==run().viTri)road=g.roadDanger?.(slot)||null}catch{}
  return{road,key,slot,title,kind,icon,place:slotLabel(slot),country:countryOf(i),travel,miles,est,slack,ok,block,why:(open.ok?(expLeft!==null&&expLeft<0?'Tới nơi thì đã hết hạn':''):open.reason),danger:danger(slot),tags,terrain:A(i?.diaHinh)}
}

/* Những gì bản đồ game ghi ở một nơi: bí mật, chuỗi việc, thế sự đang diễn */
function nodeInfo(key){try{const D=coreOf('world/places','describeNode'),e=D&&liveCtx();return e?D(e,e.run,key)||null:null}catch{return null}}
/* Ảnh hưởng của một thế sự, đọc từ định nghĩa của game */
const PRICE_VN={pill:'đan dược',tool:'khí cụ',herb:'dược liệu',ore:'khoáng liệu'};
function worldBits(def){
  const out=[],p=Object.entries(def?.price_effect||{}).filter(([k,v])=>PRICE_VN[k]&&N(v)&&+v!==1).map(([k,v])=>`${PRICE_VN[k]} ${+v>1?'đắt hơn':'rẻ hơn'} ${Math.round(Math.abs(v-1)*100)}%`);
  if(p.length)out.push('Giá '+p.join(', '));
  if(def?.blocks_retreat)out.push('Không bế quan được ở đây');
  return out;
}
const worldEvents=def=>uniq(A(def?.encounter).map(id=>{const h=C.encounters.get(id);return h&&!h.an&&!h.mat_bi?T(h.ten||''):''}).filter(Boolean)).slice(0,3);
function eventRows(){
  const r=run(),out=[],seenSlot=new Set();
  for(const [k,node] of Object.entries(r.nodes||{})){
    if(!node||typeof node!=='object'||node.viec)continue;
    const slot=node.slot||k;if(!hasSlot(slot))continue;
    const enc=node.encounter?C.encounters.get(node.encounter):null,i=info(slot),pk=placeKind(i);
    const d=nodeInfo(k);
    if(!enc&&!pk&&!d?.matBi)continue;
    if(node.npc&&!enc)continue;
    seenSlot.add(slot);
    const tags=[],kindKey=enc?(GUIDE.has(enc.id)?'di_bao':enc.kind):(pk==='Bí cảnh'?'bi_canh':pk==='Di tích'?'di_tich':pk==='Khoáng mạch'?'khoang_mach':'sao_huyet');
    const kindName=GUIDE.has(enc?.id)?'Dị bảo':(enc?KIND_NAME[enc.kind]||'Sự kiện':pk||'Nơi có bí mật');
    if(enc?.an)tags.push('Mật bí');
    for(const t of A(enc?.tags?.tinh_chat).slice(0,2))tags.push({co_duyen:'Cơ duyên',ky_van:'Kỳ vận',nguy_hiem:'Việc hiểm',nhan_qua:'Nhân quả'}[t]||null);
    if(node.coDinh)tags.push('Cố định');
    if(d?.chuoi)tags.push('Chuỗi việc');
    if(d?.matBi)tags.push('Có giấu bí mật');
    for(const t of A(d?.theCuc))tags.push(T(String(t)));
    const npcRec=node.npc?run().npc?.[node.npc]:null,npcName=npcRec?.ten?String(npcRec.ten).replace(/[\uE000-\uE0FF]/g,''):'';
    const title=T(npcName&&enc?.ten?`${npcName} — ${enc.ten}`:(enc?.ten||slotLabel(slot)));
    // Bí cảnh đã có tab «Bí cảnh & Dị bảo» — không liệt kê lại trên Bản đồ
    if(kindKey==='bi_canh'||kindName==='Bí cảnh'||pk==='Bí cảnh')continue;
    out.push(makeRow({key:`ev|${slot}|${enc?.id||''}`,slot,title,kind:kindName,icon:KIND_ICON[kindKey]||'事',enc:enc?{__han:node.hetHanNam}:null,tags:uniq(tags.filter(Boolean)),noGate:Boolean(enc)}));
  }
  // Thế sự: bỏ đại hội đấu giá / tông môn tuyển đồ / tông môn đại bỉ (id từ content/world/the_cuc.yaml)
  const SKIP_WORLD=new Set(['world.dai_bi_tong_mon','world.tong_mon_tuyen_do','world.dai_hoi_dau_gia']);
  for(const e of A(r.theGioi?.dangDien)){
    if(!e||!e.daBiet||!hasSlot(e.slot)||SKIP_WORLD.has(e.id))continue;
    const def=C.theCuc?.get?.(e.id),left=+e.denNam-nowYear();
    if(left<=0)continue;
    const ten=T(def?.ten||'');
    // Phòng id đổi tên: lọc thêm theo tên hiển thị
    if(/đại hội đấu giá|tông môn tuyển đồ|tông môn đại bỉ/i.test(ten))continue;
    const ev=worldEvents(def);
    const row=makeRow({key:`tg|${e.id}|${e.slot}`,slot:e.slot,title:ten||'Thế sự',kind:'Thế sự',icon:'訊',enc:{__han:e.denNam},tags:['Tin đã biết',{co_duyen:'Cơ duyên',hiem_hoa:'Hiểm họa',le_hoi:'Lễ hội',tong_mon:'Tông môn'}[def?.nhom]||null].filter(Boolean),noGate:true});
    row.info=[...worldBits(def),ev.length?'Việc có thể gặp: '+ev.join(', '):''].filter(Boolean);out.push(row);
  }
  return out;
}

/* Loại bí cảnh của một nơi (game chọn theo seed) và cửa sổ cảnh giới được vào: tags.canh_gioi của loại đó */
let _bcList=null;
function biCanhEnc(slot){
  try{
    if(!placeDef(slot)?.khai_mo)return null;
    const F=coreOf('world/places','secretRealmType'),e=F&&liveCtx();if(e)return F(e,e.run,slot)||null;
    if(!_bcList)_bcList=[...C.encounters.values()].filter(h=>h&&h.kind==='bi_canh'&&h.tien_ich&&h.dia_diem&&A(h.tags?.noi).includes('bi_canh')&&!h.an&&!h.mat_bi&&(h.weight??1)>0).sort((a,b)=>a.id<b.id?-1:1);
    const i=info(slot),ok=h=>{const o=h.tags||{};return!((o.cap_nen&&(i.capNen<o.cap_nen[0]||i.capNen>o.cap_nen[1]))||(o.dia_hinh&&!o.dia_hinh.some(x=>A(i.diaHinh).includes(x)))||(o.the_luc&&!o.the_luc.some(x=>A(i.theLuc).includes(x)))||(o.quoc_gia&&!(i.quocGia&&o.quoc_gia.includes(i.quocGia)))||(o.toc_yeu&&!(i.tocYeu&&o.toc_yeu.includes(i.tocYeu)))||(o.phe&&!o.phe.includes(i.phe??'chinh')))};
    const l=_bcList.filter(ok),tot=l.reduce((a,h)=>a+(h.weight??1),0);let r=seedNext(`${run().seed}|bi_canh_loai|${slot}`)*tot;
    for(const h of l){r-=h.weight??1;if(r<0)return h}
    return l[l.length-1]||null;
  }catch{return null}
}
function gateLock(range,cg=Math.floor(Number(me().canhGioi??0))){
  if(!Array.isArray(range))return'';
  if(cg>range[1])return`Cấm chế bài xích tu vi ${cgTen(cg)}`;
  if(cg<range[0])return'Tu vi chưa đủ, cấm chế không mở';
  return'';
}
/* Nơi chốn có cửa mở theo chu kỳ (bí cảnh…) đã khám phá */
function realmRows(){
  const out=[];
  for(const s of A(W.slots)){
    if(s.an)continue;
    const def=placeDef(s.id);if(!def?.khai_mo)continue;
    const isEx=explored(s.id),i=info(s.id),w=placeWindow(s.id),closed=closedYears(s.id),rc=reach(s.id),travel=rc.travel;
    const dg=danger(s.id);
    const capRaw=Number(i?.capNen??i?.canhGioi??NaN);
    const selfCg=Math.floor(Number(me().canhGioi??0));
    const CG_FALLBACK={0:'Phàm nhân',1:'Luyện khí',2:'Trúc cơ',3:'Kết đan',4:'Nguyên anh',5:'Hóa thần',6:'Luyện hư',7:'Hợp đạo',8:'Đại thừa',9:'Độ kiếp'};
    const cgKey=N(capRaw)?Math.floor(capRaw):null;
    let cgName=null;
    if(cgKey!=null){
      const fromC=T(C.canhGioi?.get?.(cgKey)?.ten||C.canhGioi?.get?.(String(cgKey))?.ten||'');
      cgName=fromC||cgTen(cgKey);
    }
    const cgDiff=cgKey!=null?(cgKey-selfCg):null;
    const row={key:`bc|${s.id}`,slot:s.id,title:slotLabel(s.id),kind:placeKind(i)||T(def.ten||'Bí cảnh'),icon:KIND_ICON.bi_canh,place:slotLabel(s.id),country:countryOf(i),travel,miles:rc.miles,est:rc.est,explored:isEx,danger:dg,capNen:cgKey,cgName,cgSelf:selfCg,cgDiff,tags:[]};
    row.openNow=closed<=0;row.opensIn=closed;row.winSpan=w?.span??null;row.period=w?.period??null;
    row.closesIn=row.openNow&&w?Math.max(0,w.closesAt-nowYear()):null;
    row.openYear=nowYear()+closed;
    const arrive=N(travel)?openOnArrival(s.id,travel):{ok:false};
    const bce=biCanhEnc(s.id),gate=bce?.tags?.canh_gioi||null,lock=gateLock(gate);row.bcType=bce?T(bce.ten):null;row.gate=gate;row.locked=lock;
    row.block=rc.block||'';row.ok=Boolean(arrive.ok)&&!lock;row.why=lock?lock:arrive.ok?'':(row.openNow&&N(travel)?`Tới nơi thì cửa đã đóng, mở lại sau ${fmtTime(closedYears(s.id,{...run(),nam:nowYear()+travel}))}`:arrive.reason||'');
    row.wait=!row.openNow&&N(travel)?Math.max(0,closed-travel):0;if(lock)row.wait=0;
    out.push(row);
  }
  out.sort((a,b)=>(b.openNow-a.openNow)||(a.openNow?(a.closesIn??1e9)-(b.closesIn??1e9):a.opensIn-b.opensIn));
  return out;
}


/* Thời gian / quãng đường ước tính cho nơi chưa khám phá (game chỉ tính chính xác với nơi đã đi qua) */
let estCache={pos:null,tr:0,mi:0};
function estRatios(){
  const pos=run().viTri;if(estCache.pos===pos&&estCache.tr)return estCache;
  estCache={pos,tr:0,mi:0};
  for(const s of A(run().daKhamPha)){if(s===pos||!hasSlot(s))continue;let d=NaN;try{d=W.distance(pos,s)}catch{}if(!(d>20))continue;const t=travelTo(s),m=milesTo(s);if(N(t)&&N(m)){estCache={pos,tr:t/d,mi:m/d};break}}
  return estCache;
}
function reach(slot){
  const block=travelBlock(slot,true);
  const t=travelTo(slot),m=milesTo(slot);
  if(N(t)&&(t>0||slot===run().viTri))return{travel:t,miles:m,est:false,block};
  let d=NaN;try{d=W.distance(run().viTri,slot)}catch{}
  const r=estRatios();return N(d)&&r.tr?{travel:d*r.tr,miles:d*r.mi,est:true,block}:{travel:NaN,miles:NaN,est:true,block};
}
const slotNear=(x,y)=>{let best=null,bd=1e9;for(const s of A(W.slots)){if(s.an)continue;const d=Math.hypot(s.x-x,s.y-y);if(d<bd){bd=d;best=s.id}}return bd<6?best:null};
const REALM_STAGE=(c,t)=>`${REALMS[c]||'Cảnh giới '+c}${N(t)&&c>0?' '+(STAGES[t]||''):''}`;
const lootText=roi=>{const out=[];for(const x of A(roi)){if(!x||typeof x!=='object')continue;if(x.linh_thach)out.push(`${F(x.linh_thach)} linh thạch`);if(x.tu_vi)out.push(`${F(x.tu_vi)} tu vi`);const it=typeof x.add_item==='string'?x.add_item:x.add_item?.id;if(it&&C.items.get(it))out.push(T(C.items.get(it).ten))}return out};
function effectBits(list,out={combat:[],items:[],other:[]}){
  const walkE=v=>{if(Array.isArray(v)){v.forEach(walkE);return}if(!v||typeof v!=='object')return;
    if(v.combat){const e=C.enemies.get(v.combat);out.combat.push(e?`${T(e.ten)} (${REALM_STAGE(e.canh_gioi,e.tieu_canh_gioi)}${e.muc==='boss'?', thủ lĩnh':''})${A(lootText(e.roi)).length?` — rơi ${lootText(e.roi).slice(0,4).join(', ')}`:''}`:String(v.combat))}
    const it=typeof v.add_item==='string'?v.add_item:v.add_item?.id;if(it)out.items.push(T(C.items.get(it)?.ten||it));
    if(v.injury)out.other.push('bị thương');if(v.linh_thach)out.other.push(`${F(v.linh_thach)} linh thạch`);if(v.tu_vi)out.other.push(`${F(v.tu_vi)} tu vi`);if(v.dao_tam)out.other.push(`đạo tâm ${v.dao_tam>0?'+':''}${v.dao_tam}`);if(v.lore)out.other.push('thu được bí văn');if(v.phuc_phan)out.other.push('kết duyên — có thể được báo đáp về sau');
    for(const k of ['success','partial','failure','effects'])if(v[k])walkE(v[k])};
  walkE(list);return out;
}
const uniq=a=>[...new Set(a)];
function treasureHow(id){
  const enc=C.encounters.get(id);if(!enc)return'';
  const rows=[];
  for(const ch of A(enc.choices)){
    const name=T(ch.text||'Lựa chọn');let line=`<b>${E(name)}</b>`;
    if(ch.check){const st=STAT_VN[ch.check.chi_so]||String(ch.check.chi_so||'').replace(/_/g,' '),have=me().chiSo?.[ch.check.chi_so];line+=` — thử ${E(st)}${ch.check.do_kho?`, độ khó ${E(ch.check.do_kho)}`:''}${N(have)?` (bạn có ${F(have)})`:''}`}
    const bits=[];
    if(ch.success||ch.partial){const o=effectBits([ch.success,ch.partial]);const p=[];if(o.combat.length)p.push('giao chiến với '+uniq(o.combat).join('; '));if(o.items.length)p.push('có thể nhận '+uniq(o.items).join(', '));if(o.other.length)p.push(uniq(o.other).join(', '));if(p.length)bits.push('Thành công: '+p.join(' · '))}
    if(ch.failure){const o=effectBits(ch.failure);const p=[...uniq(o.other),...o.combat.map(x=>'giao chiến với '+x)];bits.push('Thất bại: '+(p.join(', ')||'tay trắng ra về'))}
    if(ch.effects){const o=effectBits(ch.effects);const p=[...uniq(o.combat).map(x=>'giao chiến với '+x),...uniq(o.items).map(x=>'nhận '+x),...uniq(o.other)];if(p.length)bits.push('Kết quả: '+p.join(', '))}
    rows.push(`<div style="margin-top:3px">▸ ${line}${bits.length?`<br><span class="sub">${bits.map(E).join('<br>')}</span>`:''}</div>`);
  }
  const intro=T(String(enc.text||'')).slice(0,200);
  return fillVars(`<div class="sub" style="grid-column:1/4;border-top:1px dashed rgba(43,43,43,.2);padding-top:5px">${intro?`<i>${E(intro)}${enc.text.length>200?'…':''}</i>`:''}${rows.join('')}</div>`,enc);
}
/* Lời sự kiện có chỗ trống ({dia_danh}, {a}…) mà game chỉ điền khi sự kiện diễn ra: thay bằng từ chỉ loại */
function fillVars(html,enc){
  const who={ten:'người đó',the_luc_nguoi:'một tu sĩ',npc:'người đó',enemy:'kẻ địch',item:'một vật'};
  return html.replace(/\{([a-z0-9_]+)(\.[a-z0-9_]+)?\}\s*/g,(m,k,prop)=>{
    if(prop)return prop==='.the_luc'?'một thế lực'+(/\s$/.test(m)?' ':''):'';
    const t=k==='dia_danh'?'nơi đó':who[enc?.vars?.[k]?.from]||'…';
    return t+(/\s$/.test(m)?' ':'');
  });
}

let relicSlotIdx=null;
const relicSlot=id=>{if(!relicSlotIdx){relicSlotIdx=new Map();for(const s of A(W.slots)){const d=info(s.id)?.diaDanh?.id;if(d)relicSlotIdx.set(d,s.id)}}return relicSlotIdx.get(id)||null};
/* Bảng dị bảo dựng sẵn chỉ còn là dự phòng: tên, cảnh giới, hồi chiêu, tỉ lệ, kẻ canh giữ, phép thử đọc lại từ sự kiện của game; sự kiện mới tự được thêm */
let _guideN=0;
function guideSync(){
  if(_guideN===C.encounters.size)return;_guideN=C.encounters.size;
  const isRel=id=>A(C.items.get(id)?.tag).includes('di_bao');
  for(const [id,h] of C.encounters){
    try{
      const txt=JSON.stringify(h.choices||[]),rel=uniq([...txt.matchAll(/"add_item":"(item\.[a-z0-9_]+)"/g)].map(m=>m[1]).filter(isRel));
      if(!rel.length&&!GUIDE.has(id))continue;
      const g0=GUIDE.get(id),g={...(g0||{id})};
      g.ten=h.ten||g.ten;g.relics=rel;if(rel.length&&!rel.includes(g.relic))g.relic=rel[0];
      if(h.tags?.canh_gioi)g.gate=h.tags.canh_gioi;
      const cd=limitsOf(h.limits).cd;if(cd!=null)g.hoiChieu=cd;
      const ch=A(h.choices).find(c=>c.check)?.check;if(ch)g.check=`${ch.chi_so} ${ch.do_kho}`;
      if(rel.length){
        const c=/"(?:relic_chance|ngau_nhien)":([\d.]+)/.exec(txt);if(c)g.chance=+c[1];
        const boss=C.enemies.get((/"combat":"(enemy\.[a-z0-9_]+)"/.exec(txt)||[])[1]);if(boss)g.baoVe={ten:T(boss.ten),cg:boss.canh_gioi};
      }
      const dd=A(h.requires?.dia_danh)[0];if(dd)g.diaDanh=dd;
      if(!g.noi)g.noi=A(h.tags?.noi)[0];
      GUIDE.set(id,g);
    }catch{}
  }
}
const siteSlot=dd=>dd?A(W.slots).find(s=>s.dia_danh===dd)?.id||null:null;
function treasureRows(){
  guideSync();
  const r=run(),active=[],waiting=[];
  const act=new Map();
  for(const [k,node] of Object.entries(r.nodes||{}))if(node?.encounter&&GUIDE.has(node.encounter)&&!node.viec)act.set(node.encounter,{node,slot:node.slot||k});
  for(const [id,gd] of GUIDE){
    const enc=C.encounters.get(id),relic=gd.relic?C.items.get(gd.relic):null,a=act.get(id);
    const base={id,title:T(gd.ten||enc?.ten||id),relic:relic?T(relic.ten):null,boss:gd.baoVe?`${gd.baoVe.ten} (${cgTen(gd.baoVe.cg)})`:null,gate:gd.gate,check:gd.check||null,cooldown:limitsOf(enc?.limits).cd??gd.hoiChieu??null,chance:gd.chance,terrain:gd.noi,placeName:gd.dia?.ten||(siteSlot(gd.diaDanh)?slotLabel(siteSlot(gd.diaDanh)):null)};
    if(a&&hasSlot(a.slot)){
      const row=makeRow({key:`db|${a.slot}|${id}`,slot:a.slot,title:base.title,kind:'Dị bảo',icon:KIND_ICON.di_bao,enc:{__han:a.node.hetHanNam},noGate:true});
      Object.assign(row,base,{group:'active'});row.locked=gateLock(gd.gate);active.push(row);continue;
    }
    const done=(()=>{const f=enc?.requires?.not_flag;return typeof f==='string'&&f.startsWith('di_bao_xong_')&&Boolean(r.flags?.[f])})();
    const lim=enc?encounterLimits(enc):{};
    const slot=siteSlot(gd.diaDanh)||(gd.dia?slotNear(gd.dia.x,gd.dia.y)||relicSlot(gd.diaDanh):null);
    const cd0=0;
    const cd=lim.cooldownLeft>0?lim.cooldownLeft:0;
    waiting.push({...base,group:'wait',done,exhausted:Boolean(lim.exhausted),cd,slot,...(()=>{const q=slot?reach(slot):{travel:NaN,miles:NaN,est:false};return{travel:q.travel,miles:q.miles,est:q.est}})(),
      status:done?'Đã lấy được':lim.exhausted?'Đã dùng hết lượt':cd>0?`Mở lại sau ${fmtTime(cd)}`:'Chưa xuất hiện',sortKey:done?3:lim.exhausted?2:cd>0?1:0});
  }
  waiting.sort((a,b)=>a.sortKey-b.sortKey||(a.sortKey===1?a.cd-b.cd:0)||a.title.localeCompare(b.title,'vi'));
  return{active,waiting};

}

/* Bảo lục Nghịch Thiên: mọi vật tag di_bao đọc thẳng từ dữ liệu game, kèm nguồn có thể có được */
const relicFlag=id=>'di_bao_xong_'+String(id).replace(/^item\./,'');
const relicMeta=id=>{try{return A(g.state.meta?.tienLo?.relics).includes(id)}catch{return false}};
const relicOwned=id=>{const r=run(),n=me();return relicMeta(id)||Boolean(r.flags?.[relicFlag(id)])||Number(n.tuiDo?.[id]||0)>0||Number(n.choCat?.[id]||0)>0||Number(r.tongMon?.storage?.[id]||0)>0};
let _bossRelic=null;
function relicBosses(){
  if(_bossRelic)return _bossRelic;
  _bossRelic=[];
  try{for(const e of C.enemies.values()){const j=JSON.stringify(e.roi||[]);const m=/"roi_di_bao":([\d.]+)/.exec(j);if(m)_bossRelic.push({id:e.id,ten:T(e.ten||e.id),cg:e.canh_gioi,rate:+m[1]})}}catch{}
  return _bossRelic;
}
function relicCatalog(){
  guideSync();
  const bySrc=new Map();for(const [id,gd] of GUIDE)for(const x of uniq([gd.relic,...A(gd.relics)].filter(Boolean)))if(!bySrc.has(x))bySrc.set(x,{id,gd});
  const byBoss=new Map();for(const e of C.enemies.values())for(const m of JSON.stringify(e.roi||[]).matchAll(/"add_item":"(item\.[a-z0-9_]+)"/g))byBoss.set(m[1],uniq([...(byBoss.get(m[1])||[]),`${T(e.ten)} (${cgTen(e.canh_gioi)})`]));
  const rows=[];
  for(const it of C.items.values()){
    if(!A(it.tag).includes('di_bao'))continue;
    const src=bySrc.get(it.id),enc=src?C.encounters.get(src.id):null;
    let where='';
    if(src){const gd=src.gd;where=gd.dia?.ten?`Sự kiện «${T(gd.ten||enc?.ten||src.id)}» cố định tại ${gd.dia.ten}`:`Sự kiện «${T(gd.ten||enc?.ten||src.id)}» ngẫu nhiên${gd.noi?' ('+(TERRAIN_VN[gd.noi]||gd.noi)+')':''}`}
    if(!where&&byBoss.has(it.id))where='Đánh thắng '+byBoss.get(it.id).join(', ')+' thì nhận được';
    rows.push({id:it.id,ten:T(it.ten),loai:it.loai,he:A(it.he),mota:T(it.mo_ta||''),goiy:T(it.goi_y||''),owned:relicOwned(it.id),where,fixed:Boolean(src?.gd?.dia?.ten),encId:src?.id||null});
  }
  rows.sort((a,b)=>(a.owned-b.owned)||(b.fixed-a.fixed)||a.ten.localeCompare(b.ten,'vi'));
  return rows;
}
function abyssTag(){
  const B=window.tuTien?.core?.['balance/tower']||{},from=B.TOWER_RELIC_FROM_FLOOR??40,p=B.TOWER_RELIC_CHANCE??0.015,max=B.TOWER_RELIC_MAX;
  return`<span class="tag">Vô Nhai Uyên: từ thủ quan tầng ${from}, ${F(Math.round(p*1000)/10)}%${max?` (càng sâu càng cao, tối đa ${F(Math.round(max*1000)/10)}%)`:''}</span>`;
}
const relicCard=r=>{
  const bs=relicBosses();
  const tags=[r.where?`<span class="tag ${r.fixed?'g':'o'}">${E(r.where)}</span>`:'<span class="tag o">Không có sự kiện riêng — chỉ rơi ngẫu nhiên</span>',
    bs.length?`<span class="tag">Có thể rơi từ ${bs.length} thủ lĩnh ${E(cgTen(bs[0].cg))} (${(bs[0].rate*100).toFixed(0)}%/trận)</span>`:'',
    abyssTag()].join('');
  return`<article class="card ${r.owned?'late':''}"><div class="ico nd">${itemIco?itemIco(r.id,34):sealIco('寶',34)}</div><div><b>${E(r.ten)}</b><small>${r.owned?'Đã ghi vào Bảo lục / đã lấy':'Chưa có'}</small><div class="sub" style="margin-top:3px">${E(r.goiy||r.mota)}</div><div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">${tags}</div></div></article>`;
};

/* Sắp xếp: tới kịp trước; việc gấp (còn ít thời gian dư) trước; sau đó gần trước */
const tv=r=>N(r.travel)?+r.travel:1e9;
const SORTS={
  urgent:{name:'Khẩn cấp trước',fn:(a,b)=>(a.ok===b.ok?0:a.ok?-1:1)||((a.slack!==null?a.slack:1e9)-(b.slack!==null?b.slack:1e9))||(tv(a)-tv(b))},
  near:{name:'Gần nhất',fn:(a,b)=>(a.ok===b.ok?0:a.ok?-1:1)||(tv(a)-tv(b))},
  kind:{name:'Theo loại',fn:(a,b)=>a.kind.localeCompare(b.kind,'vi')||(tv(a)-tv(b))},
  safe:{name:'An toàn trước',fn:(a,b)=>(a.ok===b.ok?0:a.ok?-1:1)||(a.danger.rank-b.danger.rank)||(tv(a)-tv(b))}
};

/* ───────── Đường đi an toàn & vẽ lên bản đồ ───────── */
function safePath(target){
  const start=run().viTri;if(!hasSlot(start)||!hasSlot(target))return null;
  if(start===target)return{path:[W.slot(start)],target};
  let land=null;try{land=W.tho(start)}catch{}
  const all=A(W.slots).filter(s=>s&&!s.an);
  const build=(sameLand)=>sameLand&&land!=null?all.filter(s=>{try{return W.tho(s.id)===land}catch{return true}}):all.slice();
  const dijkstra=(nodes,step)=>{
    const idx=new Map(nodes.map((s,i)=>[s.id,i]));if(!idx.has(start)||!idx.has(target))return null;
    const n=nodes.length,dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),done=new Uint8Array(n);
    const si=idx.get(start),ti=idx.get(target),dg=new Int8Array(n);
    for(let i=0;i<n;i++)dg[i]=danger(nodes[i].id).rank;
    dist[si]=0;
    for(;;){
      let u=-1,best=Infinity;
      for(let i=0;i<n;i++)if(!done[i]&&dist[i]<best){best=dist[i];u=i}
      if(u<0||u===ti)break;done[u]=1;const a=nodes[u];
      for(let v=0;v<n;v++){
        if(done[v])continue;
        const d=Math.hypot(a.x-nodes[v].x,a.y-nodes[v].y);if(d>step)continue;
        const w=d+2+(v===ti?0:dg[v]===3?40:dg[v]===2?12:0);
        if(dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=u}
      }
    }
    if(!Number.isFinite(dist[ti]))return null;
    const path=[];for(let v=ti;v>=0;v=prev[v]){path.push(nodes[v]);if(v===si)break}path.reverse();
    return path[0]?.id===start?{path,target,len:dist[ti]}:null;
  };
  for(const same of [true,false]){
    const nodes=build(same);
    for(const step of [29.1,42,60,90,140]){
      const r=dijkstra(nodes,step);if(r)return r;
    }
  }
  return null;
}

const mapRoot=()=>{const m=window.map,cam=m?.cam;return m?.app?.stage?.children?.find?.(x=>x?.scale&&x?.position&&Math.abs((x.scale.x||0)-(cam?.scale||0))<1e-6)||null};
function focusMap(slot){
  const m=window.map,cam=m?.cam,root=mapRoot();if(!cam||!hasSlot(slot))return false;
  if(!root&&typeof cam.centerOn!=='function')return false;
  const t=W.slot(slot),sc=Math.max(cam.minScale||.1,Math.min(cam.maxScale||10,cam.scale||1)),vw=cam.width||innerWidth,vh=cam.height||innerHeight;
  if(typeof cam.centerOn==='function'){try{cam.centerOn(t.x,t.y,sc);return true}catch{}}
  const maxX=Math.max(0,(cam.worldWidth||1920)-vw/sc),maxY=Math.max(0,(cam.worldHeight||1080)-vh/sc);
  const x=Math.max(0,Math.min(maxX,t.x-vw/(2*sc))),y=Math.max(0,Math.min(maxY,t.y-vh/(2*sc)));
  cam.x=x;cam.y=y;cam.scale=sc;root.scale.set?.(sc);root.position.set?.(-x*sc,-y*sc);
  for(const fn of cam.listeners||[])try{fn(cam)}catch{}
  return true;
}

/* Hiệu ứng: đường mảnh trắng; mỗi chặng dừng có vòng đỏ lan tỏa; điểm cuối màu cam. Chỉ vẽ nét, không tô nền. */
const COL={path:0xf2f0e6,red:0xff2d2d,orange:0xff9a1f};
let gfx=null,raf=0,drawing=null;
function stopDrawing(){cancelAnimationFrame(raf);raf=0;try{gfx?.parent?.removeChild(gfx);gfx?.destroy?.()}catch{}gfx=null}
function busyNow(){const r=run();return Boolean(r.active||r.tran||r.bienCo)}
function startDrawing(path){
  stopDrawing();drawing=path;
  const m=window.map,root=mapRoot(),cam=m?.cam;if(!root||!cam||!path?.length)return false;
  let Gr=window.PIXI?.Graphics;
  if(!Gr){const st=[...(m?.app?.stage?.children||[])];while(st.length&&!Gr){const x=st.pop();if((x?.lineStyle&&x?.moveTo&&x?.lineTo)||(x?.stroke&&x?.moveTo))Gr=x.constructor;st.push(...(x?.children||[]))}}
  if(!Gr)return false;
  try{gfx=new Gr()}catch{return false}
  gfx.name='vkt2-route';gfx.eventMode='none';gfx.interactive=false;gfx.alpha=1;
  try{root.addChild(gfx)}catch{return false}
  const t0=performance.now();
  const COL_LINE=0xffffff,COL_EDGE=0x1c1917,COL_STOP=0xef4444,COL_DEST=0xf97316;
  const seg=(x1,y1,x2,y2,w,color,alpha)=>{
    try{
      if(typeof gfx.stroke==='function'&&typeof gfx.setStrokeStyle==='function'){
        gfx.moveTo(x1,y1);gfx.lineTo(x2,y2);gfx.stroke({width:w,color,alpha,pixelLine:false,cap:'round',join:'round'});
      }else if(typeof gfx.lineStyle==='function'){
        gfx.lineStyle(w,color,alpha,1,true);gfx.moveTo(x1,y1);gfx.lineTo(x2,y2);
      }else if(typeof gfx.stroke==='function'){
        gfx.moveTo(x1,y1);gfx.lineTo(x2,y2);gfx.stroke({width:w,color,alpha});
      }
    }catch{}
  };
  const ring=(x,y,r,w,color,alpha)=>{
    if(alpha<=0.01||r<=0)return;
    try{
      if(typeof gfx.stroke==='function'&&typeof gfx.circle==='function'){gfx.circle(x,y,r);gfx.stroke({width:w,color,alpha})}
      else if(typeof gfx.lineStyle==='function'){gfx.lineStyle(w,color,alpha);gfx.beginFill?.(color,0);gfx.drawCircle(x,y,r);gfx.endFill?.()}
    }catch{}
  };
  const glow=(x,y,r,color,alpha)=>{
    if(alpha<=0.01||r<=0)return;
    try{
      if(typeof gfx.circle==='function'&&typeof gfx.fill==='function'){gfx.circle(x,y,r);gfx.fill({color,alpha})}
      else{gfx.lineStyle?.(0,color,0);gfx.beginFill?.(color,alpha);gfx.drawCircle?.(x,y,r);gfx.endFill?.()}
    }catch{}
  };
  const frame=()=>{
    if(!gfx?.parent)return;
    raf=requestAnimationFrame(frame);
    const busy=busyNow();
    gfx.visible=!busy;if(busy)return;
    const sc=Math.max(.001,Number(cam.scale)||1),t=(performance.now()-t0)/1000;
    try{gfx.clear?.()}catch{try{gfx.clear()}catch{}}
    try{
      const lw=1.05/sc,edge=1.7/sc,dash=16/sc,gap=8/sc;
      for(let i=1;i<path.length;i++){
        const a=path[i-1],z=path[i],dx=z.x-a.x,dy=z.y-a.y,len=Math.hypot(dx,dy);if(len<=0)continue;
        for(let d=0;d<len;d+=dash+gap){
          const d2=Math.min(len,d+dash);
          const x1=a.x+dx*d/len,y1=a.y+dy*d/len,x2=a.x+dx*d2/len,y2=a.y+dy*d2/len;
          seg(x1,y1,x2,y2,edge,COL_EDGE,.28);
          seg(x1,y1,x2,y2,lw,COL_LINE,.92);
        }
      }
      const marks=[];let last=null;const minGap=28;
      for(let i=1;i<path.length-1;i++){
        const q=path[i];if(last&&Math.hypot(q.x-last.x,q.y-last.y)<minGap)continue;
        marks.push({q,dest:false});last=q;
      }
      marks.push({q:path[path.length-1],dest:true});
      for(const {q,dest} of marks){
        const c=dest?COL_DEST:COL_STOP,base=dest?5.5:4.2;
        glow(q.x,q.y,(base+14)/sc,c,.22);
        glow(q.x,q.y,(base+7)/sc,c,.38);
        ring(q.x,q.y,base/sc,1.4/sc,c,.95);
        ring(q.x,q.y,(base+3)/sc,1/sc,c,.55);
        for(let k=0;k<3;k++){
          const ph=(t*(dest?0.85:1.05)+k/3)%1;
          ring(q.x,q.y,(base+ph*(dest?36:28))/sc,1.2/sc,c,(1-ph)*0.9);
        }
        glow(q.x,q.y,1.8/sc,c,1);
      }
    }catch{stopDrawing()}
  };
  raf=requestAnimationFrame(frame);return true;
}

/* Trạng thái dẫn đường: giữ qua lần tải lại, tự vẽ lại khi nhân vật di chuyển, tự xóa khi đã tới */
const Route={
  target:null,label:'',
  set(slot,label){this.target=slot;this.label=label||slotLabel(slot);try{sessionStorage.setItem('vkt2.route',JSON.stringify({t:slot,l:this.label}))}catch{};return this.redraw()},
  clear(){this.target=null;this.label='';stopDrawing();try{sessionStorage.removeItem('vkt2.route')}catch{};ui.syncRouteChip?.()},
  restore(){try{const x=JSON.parse(sessionStorage.getItem('vkt2.route')||'null');if(x?.t&&hasSlot(x.t)){this.target=x.t;this.label=x.l||'';this.redraw()}}catch{}},
  redraw(){
    if(!this.target)return false;
    if(run().viTri===this.target&&!busyNow()){this.clear();return false}
    const r=safePath(this.target);if(!r){stopDrawing();ui.syncRouteChip?.();return false}
    startDrawing(r.path);ui.syncRouteChip?.();return true;
  }
};
/* mode 'view' = nhìn tới đích; 'go' = nhìn nhân vật */
function showOnMap(slot,label,mode){
  const blk=travelBlock(slot);
  const ok=Route.set(slot,label);
  if(!focusMap(mode==='go'?run().viTri:slot)&&!window.map)return{ok:false,msg:'Chưa mở được bản đồ.'};
  return{ok:true,msg:ok?(blk?'Đã vẽ đường. Lưu ý: '+blk+'.':''):'Không có đường đi an toàn tới nơi này — đã xem vị trí trên bản đồ.'};
}

/* ───────── Giao diện cổ phong ───────── */
const CSS=`
#${ID},#${ID}-fab,#${ID}-chip,#${ID}-toasts,#${ID}-modal{--ink:#f0e9d6;--ink2:#f4eedd;--ink3:#faf6ea;--gold:#7a1f1a;--gold2:rgba(43,43,43,.55);--paper:#2b2b2b;--mute:#6b6558;--red:#7a1f1a;--jade:#2f7a5c;--cyan:#2f6477;--amber:#b4602a;--vang:#9a7322;--vien:rgba(43,43,43,.55);--vien2:rgba(43,43,43,.18);font-family:"Noto Serif","Songti SC","Source Han Serif SC",Georgia,"Times New Roman",serif;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#${ID} *,#${ID}-fab *{box-sizing:border-box;font-family:inherit}
#${ID}-fab{position:fixed;left:10px;bottom:88px;z-index:2147483000;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#2b3550,#0e1118 70%);border:1.5px solid var(--gold);color:var(--gold);font-size:25px;line-height:49px;text-align:center;cursor:pointer;box-shadow:0 0 0 3px rgba(43,43,43,.15),0 6px 18px rgba(0,0,0,.6);user-select:none;touch-action:none}
#${ID}-fab.pulse{animation:vkt2p 1.4s ease-in-out infinite}
@keyframes vkt2p{0%,100%{box-shadow:0 0 0 3px rgba(229,72,58,.35),0 0 0 0 rgba(229,72,58,.6)}50%{box-shadow:0 0 0 3px rgba(229,72,58,.6),0 0 0 14px rgba(229,72,58,0)}}
#${ID}-fab b{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;border-radius:10px;background:var(--red);color:#fff;font:700 12px/20px sans-serif;padding:0 5px;display:none}
#${ID}-fab.has b{display:block}
#${ID}-chip{display:none!important;pointer-events:none!important;visibility:hidden}
#${ID}-afbar{position:fixed;z-index:2147483001;display:flex;flex-direction:column-reverse;align-items:center;gap:6px;pointer-events:auto}
#${ID}-afstats{position:fixed;z-index:2147483646;left:12px;bottom:12px;width:min(380px,calc(100vw - 24px));max-height:min(70vh,520px);overflow:auto;background:linear-gradient(180deg,rgba(22,28,40,.97),rgba(10,12,18,.97));border:1px solid #a8843f;border-radius:12px;padding:0 0 10px;color:#e8dcc8;font:13px/1.4 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.55);pointer-events:auto}
#${ID}-afstats .af-drag{cursor:move;padding:8px 14px 6px;user-select:none;touch-action:none;display:flex;align-items:center;gap:8px}
#${ID}-afstats .af-tg{flex:none;border:1px solid #a8843f;background:transparent;color:#e2b765;border-radius:6px;width:24px;height:24px;cursor:pointer;font-size:13px;line-height:1;padding:0}
#${ID}-afstats.col{width:auto;max-width:min(380px,calc(100vw - 24px))}
#${ID}-afstats.col .af-drag{padding:6px 10px}
#${ID}-afstats .af-row .pos{color:#2f7a5c}#${ID}-afstats .af-row .neg{color:#a3342b}
#${ID}-afstats .af-h{color:#e2b765;font-weight:700;font-size:14px;letter-spacing:.02em}
#${ID}-afstats .af-body{padding:0 14px}
#${ID}-afstats .af-row{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid rgba(168,132,63,.12)}
#${ID}-afstats .af-row3{display:grid;grid-template-columns:minmax(5.5em,1fr) minmax(4.5em,auto) minmax(4.5em,auto) minmax(5em,auto);gap:10px 12px;padding:4px 0;border-bottom:1px solid rgba(168,132,63,.12);align-items:center}
#${ID}-afstats .af-row3.head{opacity:.65;font-size:11px;border-bottom:1px solid rgba(168,132,63,.3)}
#${ID}-afstats .af-row3 .pos{color:#2f7a5c;text-align:right;font-variant-numeric:tabular-nums}
#${ID}-afstats .af-row3 .neg{color:#a3342b;text-align:right;font-variant-numeric:tabular-nums}
#${ID}-afstats .af-row3 .net,#${ID}-afstats .af-row .net{color:#e2b765;text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
#${ID}-afstats .af-k{opacity:.9}
#${ID}-afstats .af-sec{margin-top:8px;padding-top:6px;border-top:1px solid rgba(168,132,63,.28);color:#e2b765;font-size:12px;font-weight:600}
#${ID}-afstats .af-sub{opacity:.7;font-size:11px;margin-top:8px;line-height:1.35}
#${ID}-afbar button{width:40px;height:40px;border:1.5px solid #a8843f;background:radial-gradient(circle at 30% 25%,#2b3550,#0e1118 70%);color:#e2b765;border-radius:50%;padding:0;display:grid;place-items:center;box-shadow:0 3px 12px rgba(0,0,0,.5);cursor:pointer;line-height:0}
#${ID}-afbar button svg{width:18px;height:18px;display:block;fill:currentColor}
#${ID}-afbar[data-paused="1"] button[data-a="pause"]{border-color:#4fc7a0;color:#4fc7a0}
#${ID}-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${ID}-chip button{border:0;background:rgba(255,255,255,.1);color:var(--paper);width:24px;height:24px;border-radius:50%;cursor:pointer}
#${ID}-modal{position:fixed;inset:0;z-index:2147483300;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55);padding:16px;font-family:inherit}
#${ID}-modal .mbox{background:var(--ink3);color:var(--paper);border:1px solid var(--gold);border-radius:6px;max-width:420px;width:100%;max-height:88vh;overflow:auto;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.5)}
#${ID}-modal h3{margin:0 0 8px;font-size:16px;color:var(--gold)}
#${ID}-modal .mb{font-size:13.5px;line-height:1.5}
#${ID}-modal .mb small{color:var(--mute)}
#${ID}-modal .mmsg{margin-top:8px;font-size:13px;color:#a3342b}
#${ID}-modal .macts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
#${ID}-modal button.btn{flex:1 1 auto;min-height:38px;border:1px solid var(--gold2);background:rgba(43,43,43,.08);color:var(--gold);border-radius:3px;padding:6px 10px;font-size:13px;cursor:pointer}
#${ID}-modal button.btn.pri{background:linear-gradient(180deg,#b9362b,#8a241c);border-color:#e5483a;color:#fff}
#${ID}-modal button.btn:disabled{opacity:.45}
#${ID}-toasts{position:fixed;left:10px;right:10px;top:10px;z-index:2147483200;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;max-height:40vh;overflow:hidden}
#${ID}-toasts div{pointer-events:auto;max-width:min(420px,calc(100vw - 28px));width:auto;background:linear-gradient(90deg,#2a1513,#171b25);border:1px solid var(--red);border-left:4px solid var(--red);color:var(--paper);padding:9px 12px;border-radius:8px;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.6);animation:vkt2in .3s;cursor:pointer}
#${ID}-toasts div.ok{border-color:var(--jade);border-left-color:var(--jade);background:linear-gradient(90deg,#10261f,#171b25)}
@keyframes vkt2in{from{transform:translateY(-14px);opacity:0}}
#${ID}{position:fixed;left:8px;bottom:8px;z-index:2147483100;width:min(460px,calc(100vw - 16px));height:min(640px,calc(100dvh - 16px));display:none;flex-direction:column;background:linear-gradient(180deg,var(--ink2),var(--ink));color:var(--paper);border:1px solid var(--gold2);border-radius:12px;box-shadow:0 0 0 1px #000,0 0 0 4px rgba(43,43,43,.12),0 16px 48px rgba(0,0,0,.75);overflow:hidden;font-size:calc(14px*var(--co-chu,1))}
#${ID}.open{display:flex}
#${ID} header{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(43,43,43,.28);background:linear-gradient(90deg,rgba(43,43,43,.12),transparent)}
#${ID} header .seal{width:30px;height:30px;border-radius:6px;background:var(--red);color:#fff;display:grid;place-items:center;font-size:18px;transform:rotate(-4deg);box-shadow:0 0 0 1px #000 inset}
#${ID} header h1{margin:0;font-size:15px;color:var(--gold);letter-spacing:.5px;line-height:1.2}
#${ID} header small{display:block;color:var(--mute);font-size:11.5px}
#${ID} header button{margin-left:auto;border:1px solid var(--gold2);background:transparent;color:var(--gold);border-radius:6px;width:32px;height:32px;font-size:16px;cursor:pointer}
#${ID} .body{flex:1;overflow:auto;padding:8px 10px 12px;-webkit-overflow-scrolling:touch}
#${ID} nav{display:flex;overflow-x:auto;scrollbar-width:none;border-top:1px solid rgba(43,43,43,.28);background:var(--ink)}
#${ID} nav button{flex:1 0 auto;min-width:64px;border:0;background:transparent;color:var(--mute);padding:6px 2px 7px;font-size:11.5px;cursor:pointer;position:relative;line-height:1.25}
#${ID} nav button i{display:block;font-style:normal;font-size:18px;color:inherit}
#${ID} nav button.on{color:var(--gold);background:linear-gradient(180deg,rgba(43,43,43,.14),transparent)}
#${ID} nav button.on::before{content:"";position:absolute;top:0;left:22%;right:22%;height:2px;background:var(--gold)}
#${ID} nav button em{position:absolute;top:2px;right:calc(50% - 22px);background:var(--red);color:#fff;border-radius:9px;font:700 10px/16px sans-serif;min-width:16px;padding:0 4px;font-style:normal}
#${ID} .bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
#${ID} input,#${ID} select{background:var(--ink3);color:var(--paper);border:1px solid rgba(43,43,43,.3);border-radius:7px;padding:7px 8px;font-size:14px;min-width:0}
#${ID} input[type=search],#${ID} .grow{flex:1 1 140px}
#${ID} .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:6px;scrollbar-width:none}
#${ID} .chip{flex:none;border:1px solid rgba(43,43,43,.3);background:transparent;color:var(--mute);border-radius:14px;padding:4px 11px;font-size:12.5px;cursor:pointer}
#${ID} .chip.on{background:var(--gold);color:#1a1205;border-color:var(--gold);font-weight:700}
#${ID} .sum{color:var(--mute);font-size:12px;margin:2px 0 8px}
#${ID} h3{margin:12px 0 6px;font-size:13px;color:var(--gold);letter-spacing:.4px;display:flex;align-items:center;gap:8px}
#${ID} h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(43,43,43,.4),transparent)}
#${ID} .card{position:relative;display:grid;grid-template-columns:34px 1fr auto;gap:4px 10px;background:var(--ink3);border:1px solid rgba(43,43,43,.18);border-left:3px solid var(--jade);border-radius:9px;padding:9px 10px;margin-bottom:8px}
#${ID} .card.late{border-left-color:#6b6f7a;opacity:.62}
#${ID} .card.d2{border-left-color:var(--amber)}#${ID} .card.d3{border-left-color:var(--red)}
#${ID} .seg{display:flex;gap:0;margin:2px 0 8px;border:1px solid var(--gold2);border-radius:9px;overflow:hidden}#${ID} .seg button{flex:1;padding:8px 6px;font:inherit;font-weight:700;background:transparent;color:var(--mute);border:0;border-right:1px solid var(--gold2);cursor:pointer}#${ID} .seg button:last-child{border-right:0}#${ID} .seg button.on{background:var(--gold2);color:#1a1209}#${ID} .hrow{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:2px 0 6px;margin-bottom:2px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}#${ID} .hrow.wrap{flex-wrap:wrap;overflow:visible}#${ID} .hrow .chip{flex:none;white-space:nowrap}#${ID} .hrow .gl{flex:none;align-self:center;font-size:10.5px;letter-spacing:.04em;color:var(--mute);padding:0 2px 0 8px;border-left:1px solid rgba(160,130,60,.4)}#${ID} .mp-tool select{flex:none;max-width:42%}#${ID} .mp-tool .chip{flex:none}#${ID} .mp-tool .chip b{background:var(--gold2);color:#1a1209;border-radius:9px;padding:0 6px;margin-left:3px}#${ID} .chip.x{border-color:var(--cyan);color:var(--cyan)}#${ID} .fpanel{border:1px solid rgba(160,130,60,.4);border-radius:9px;padding:8px 10px;margin:2px 0 8px;display:grid;gap:8px;background:rgba(0,0,0,.12)}#${ID} .fpanel .ft{font-weight:700;margin-bottom:4px;color:var(--gold)}#${ID} .fpanel .frow{display:flex;gap:8px;flex-wrap:wrap}#${ID} .fpanel label{display:grid;gap:3px;font-size:11.5px;color:var(--mute);flex:1 1 140px}#${ID} .fpanel select{width:100%}
#${ID} .ico.nd{border:0;background:none;padding:0;display:grid;place-items:center}#${ID} .seal{display:inline-grid;place-items:center;width:var(--s,34px);height:var(--s,34px);box-sizing:border-box;border-radius:3px;background:#efe6cf;border:2px solid #8a8478;font-weight:700;font-size:calc(var(--s,34px)*.45);color:#6b5a3a;position:relative}#${ID} .seal:not(.fb)::after{content:"";position:absolute;inset:12%;background:var(--c);-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
#${ID} .npc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px;margin-top:6px}#${ID} .npc-grid .npcb{width:100%;height:46px;min-height:46px;padding:3px 6px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.2;overflow:hidden}#${ID} .npc-grid .npcb span{display:block;max-width:100%;font-size:12.5px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}#${ID} .npc-grid .npcb small{display:block;font-size:10.5px;opacity:.75;font-weight:400;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#${ID} .npc-grid .npcb:disabled{opacity:.5;cursor:not-allowed}#${ID} .dl-box{margin-top:8px;border:1px solid var(--vien);padding:6px 8px;background:#ffffff40}#${ID} .dl-box summary{cursor:pointer}#${ID} .dl-r{margin:2px 0}#${ID} .dl-r.ok{color:#2f6b4f}#${ID} .dl-r.no{color:#a3342b}#${ID} .dl-r i{opacity:.8;font-style:normal}
#${ID} .an,#${ID}-fab .an{display:inline-block;width:var(--s,22px);height:var(--s,22px);background:currentColor;-webkit-mask:var(--an) center/contain no-repeat;mask:var(--an) center/contain no-repeat;vertical-align:middle}#${ID} nav button i .an{display:block;margin:0 auto}#${ID} header .seal .an{background:#f0e9d6}#${ID}-fab{display:grid;place-items:center;line-height:1}#${ID}-fab b{position:absolute}#${ID} .gimg{width:20px;height:20px;object-fit:contain;vertical-align:middle;margin-right:5px}#${ID} .gimg.rk{width:16px;height:auto;margin:0 3px 0 0;filter:drop-shadow(0 0 1px #fff)}
#${ID} .gi.k-item:not(.fb){background:none;border:0;overflow:visible}#${ID} .gi.k-item:not(.fb) img{filter:drop-shadow(0 0 1.5px rgba(255,248,230,.9)) drop-shadow(0 1px 1.5px rgba(40,25,10,.45))}#${ID} .gi.fb,#${ID} .gi.k-enemy,#${ID} .gi.k-face{background:#efe6cf;border:2px solid #8a8478;border-radius:3px;color:#6b5a3a;font-weight:700}
#${ID} input[type=checkbox],#${ID} input[type=radio],#${ID} input[type=range]{accent-color:#7a1f1a}#${ID}{--ci:var(--co-icon,1)}#${ID} .an{width:calc(var(--s,22px)*var(--ci));height:calc(var(--s,22px)*var(--ci))}#${ID} .seal,#${ID} .gi{width:calc(var(--s,34px)*var(--ci));height:calc(var(--s,34px)*var(--ci))}
#${ID} header .seal .an.nf,#${ID}-fab .an.nf{background:none;color:#f0e9d6}#${ID} .mchk{display:none}#${ID} .seal.nf::after{display:none}#${ID} .seal.nf::before{content:attr(data-g)}#${ID} .an.nf{-webkit-mask:none;mask:none;background:none;text-align:center;line-height:var(--s,22px);font-weight:700;font-size:calc(var(--s,22px)*.8)}#${ID} .an.nf::before{content:attr(data-g)}
#${ID} .gi .vat-anh{display:block;margin:0;width:100%;height:100%;filter:none;transform:none}#${ID} .gi .vat-anh-ghep>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}#${ID} .gi .vat-anh-ghep>img.vat-anh-goc{inset:auto 0 0 auto;width:52%;height:52%}#${ID} .gi .vat-anh-ghep>.vat-chieu>img{position:static;width:100%;height:100%}#${ID} .gi:has(.vat-anh-ghep){overflow:visible;background:none;border:0}#${ID} .gi{display:inline-grid;place-items:center;flex:none;width:var(--s,34px);height:var(--s,34px);border-radius:8px;overflow:hidden;background:rgba(0,0,0,.22);border:1px solid rgba(160,130,60,.35);font-size:calc(var(--s,34px)*.5);color:var(--gold)}#${ID} .gi img{width:100%;height:100%;object-fit:contain;display:block}#${ID} .gi.fb{border-color:var(--gold2)}#${ID} .card{content-visibility:auto;contain-intrinsic-size:auto 66px}#${ID} .ico{grid-row:1/3;width:34px;height:34px;border-radius:8px;border:1px solid var(--gold2);color:var(--gold);display:grid;place-items:center;font-size:18px;background:rgba(0,0,0,.25)}
#${ID} .card b{font-size:14.5px;color:#fff;line-height:1.3}
#${ID} .card small{display:block}
#${ID} .card small,#${ID} .sub{color:var(--mute);font-size:12px;line-height:1.4}
#${ID} .side{text-align:right;font-size:13px;color:var(--cyan);white-space:nowrap}
#${ID} .side small{display:block}
#${ID} .tags{grid-column:2/4;display:flex;flex-wrap:wrap;gap:4px}
#${ID} details.itm{border-top:1px solid rgba(128,128,128,.25);padding:5px 0}#${ID} details.itm>summary{cursor:pointer}#${ID} .bt-l{margin:4px 0 0 18px;padding:0;font-size:12px}#${ID} .bt-l li{margin:2px 0}#${ID} .panel2{margin:0}
#${ID} .tag{font-size:11.5px;border:1px solid rgba(43,43,43,.28);color:var(--paper);border-radius:4px;padding:1px 6px}
#${ID} .tag.g{border-color:var(--jade);color:var(--jade)}#${ID} .tag.r{border-color:var(--red);color:#a3342b}#${ID} .tag.o{border-color:var(--amber);color:var(--amber)}
#${ID} .card.enc{border:1px solid rgba(120,160,255,.55);margin-bottom:8px}#${ID} .enc-log{display:grid;gap:4px;margin-top:6px;font-size:12.5px;line-height:1.5}#${ID} .enc-ch{opacity:.65;font-style:italic}#${ID} .enc-sys{color:#6c6}#${ID} .enc-say b{color:#8ab4ff}#${ID} .enc-choices .btn{text-align:left;flex:1 1 100%}#${ID} .enc-gift{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;padding:3px 0}#${ID} .npc-panel{display:grid;gap:6px;margin-top:4px}#${ID} .npc-sec{background:rgba(127,127,127,.12);border-radius:8px;padding:6px 8px;font-size:12px;line-height:1.45}#${ID} .npc-sec select{max-width:100%;flex:1}#${ID} .acts{grid-column:1/4;flex-wrap:wrap;display:flex;gap:6px;margin-top:3px}
#${ID} button.btn{flex:1;border:1px solid var(--gold2);background:rgba(43,43,43,.08);color:var(--gold);border-radius:7px;padding:8px 6px;font-size:13px;cursor:pointer;min-height:36px}
#${ID} button.btn:active{background:rgba(43,43,43,.25)}
#${ID} button.btn.pri{background:linear-gradient(180deg,#b9362b,#8a241c);border-color:#e5483a;color:#fff}
#${ID} button.btn:disabled{opacity:.45}
#${ID} .empty{text-align:center;color:var(--mute);padding:26px 10px}
#${ID} .panel{background:var(--ink3);border:1px solid rgba(43,43,43,.2);border-radius:9px;padding:10px;margin-bottom:8px}
#${ID} .form{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#${ID} .form label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--mute)}
#${ID} .form select{width:100%}
#${ID} .seg{display:flex;border:1px solid var(--gold2);border-radius:8px;overflow:hidden;margin:8px 0}
#${ID} .seg button{flex:1;border:0;background:transparent;color:var(--mute);padding:8px 2px;font-size:12.5px;cursor:pointer}
#${ID} .seg button.on{background:var(--gold);color:#1a1205;font-weight:700}
#${ID} .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}
#${ID} .stats div{background:rgba(0,0,0,.25);border-radius:7px;padding:6px;text-align:center;font-size:11.5px;color:var(--mute)}
#${ID} .stats b{display:block;color:var(--gold);font-size:15px}
#${ID} details.sec{border:1px solid var(--vien2,rgba(43,43,43,.25));border-radius:6px;margin:8px 0;background:rgba(0,0,0,.05)}
#${ID} details.sec>summary{cursor:pointer;padding:8px 10px;font-weight:700;color:var(--gold);list-style:none;display:flex;gap:6px;align-items:baseline}
#${ID} details.sec>summary::-webkit-details-marker{display:none}
#${ID} details.sec>summary::before{content:'▸';font-size:11px;opacity:.7}
#${ID} details.sec[open]>summary::before{content:'▾'}
#${ID} details.sec>.secb{padding:0 10px 10px}
#${ID} .grp .gh{display:flex;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid var(--vien2,rgba(43,43,43,.15))}
#${ID} .grp .gt{flex:1;text-align:left;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:2px 0}
#${ID} .grp .gb{padding:2px 0 6px 22px;display:grid;grid-template-columns:1fr;gap:2px}
#${ID} .grp .gb[hidden]{display:none}
#${ID} .grp .gb label{display:flex;gap:6px;align-items:flex-start;line-height:1.35}
#${ID} .grp input[type=checkbox],#${ID} .pol input[type=checkbox]{margin-top:2px}
#${ID} .pol label{display:flex;gap:6px;align-items:flex-start;margin:3px 0}
#${ID} .jrn summary{cursor:pointer;line-height:1.4;padding:3px 0}
#${ID} .jrn{border-bottom:1px solid var(--vien2,rgba(43,43,43,.15))}
#${ID} .bar2{height:5px;background:rgba(43,43,43,.1);border-radius:3px;overflow:hidden;margin:8px 0}
#${ID} .bar2 i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--jade),var(--gold))}
#${ID} .grid svg,#${ID} .grid img{max-width:100%;height:auto;border-radius:8px}
#${ID} .qty{width:72px;flex:none}
#${ID} details{margin-top:6px}#${ID} summary{cursor:pointer;color:var(--gold);font-size:13px;padding:4px 0}
#${ID} .row{display:flex;justify-content:space-between;gap:8px;padding:3px 0;font-size:12.5px;border-bottom:1px dashed rgba(43,43,43,.1)}
.ok{color:var(--jade)}.bad{color:#a3342b}
@media (min-width:700px){#${ID}{left:70px;bottom:20px}}
@media (min-width:1000px){#${ID}{font-size:calc(15px*var(--co-chu,1))}#${ID} header h1{font-size:17px}#${ID} nav button{font-size:12.5px}}
#${ID} header{cursor:move;touch-action:none;user-select:none}
#${ID} header button{cursor:pointer;touch-action:manipulation;margin-left:0}#${ID} header>div:nth-of-type(2){flex:1;min-width:0}
#${ID}-wide{background:none;border:1px solid var(--vien2,#999);border-radius:4px;color:var(--paper);width:32px;height:32px;font-size:16px;line-height:1;display:none}
@media (min-width:900px){#${ID}-wide{display:block}}
#${ID} .rz{position:absolute;right:0;bottom:0;width:22px;height:22px;cursor:nwse-resize;z-index:5;touch-action:none;background:linear-gradient(135deg,transparent 0 55%,var(--mute) 55% 60%,transparent 60% 70%,var(--mute) 70% 75%,transparent 75% 85%,var(--mute) 85% 90%,transparent 90%)}
#${ID}.wide .body{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));gap:8px 10px;align-content:start}
#${ID}.wide .body>*{grid-column:1/-1;min-width:0}
#${ID}.wide .body>article.card{grid-column:auto}
@media (max-width:380px){#${ID} .card{grid-template-columns:28px 1fr auto}#${ID} .ico{width:28px;height:28px;font-size:15px}#${ID} nav button{font-size:10.5px}}


/* ===== Giao diện đồng bộ với game (giấy · mực · chu sa) ===== */
#${ID}{background:var(--ink);border:1px solid var(--vien);outline:1px solid var(--vien2);outline-offset:-5px;border-radius:1px;box-shadow:0 2px 10px #2b2b2b33,0 10px 30px #2b2b2b4d;color:var(--paper)}
#${ID}::before{content:"";position:absolute;inset:-4px;pointer-events:none;z-index:1;background:var(--goc) top left/18px 18px no-repeat,var(--goc-tr) top right/18px 18px no-repeat,var(--goc-bl) bottom left/18px 18px no-repeat,var(--goc-br) bottom right/18px 18px no-repeat}
#${ID} header{border-bottom:1px solid var(--vien2);background:none}
#${ID} header .seal{border-radius:1px;box-shadow:none;background:#7a1f1a;color:#f0e9d6;transform:none}
#${ID} header h1{color:#7a1f1a;letter-spacing:.08em}
#${ID} header button,#${ID} button.btn,#${ID} .seg,#${ID} .chip{border-radius:1px}
#${ID} header button,#${ID} button.btn{border:1px solid var(--vien);background:linear-gradient(180deg,#ffffff8c,#f0e9d699);color:var(--paper);box-shadow:inset 0 0 0 2px #ffffff59,inset 0 -1px 0 2px #2b2b2b0f;transition:color .15s,border-color .15s,background-color .15s}
#${ID} header button:hover,#${ID} button.btn:hover:not(:disabled){color:#7a1f1a;border-color:#7a1f1a;background:#7a1f1a12}
#${ID} button.btn.pri{background:#7a1f1a;border-color:#7a1f1a;color:#f0e9d6;box-shadow:inset 0 0 0 2px #7a1f1a,inset 0 0 0 3px #f0e9d6bf,0 2px 6px #7a1f1a40}
#${ID} button.btn.pri:hover:not(:disabled){background:#5e1713;border-color:#5e1713;color:#f0e9d6}
#${ID} button.btn:active{background:#7a1f1a22}
#${ID} nav{border-top:1px solid var(--vien2);background:none}
#${ID} nav button{color:var(--mute)}
#${ID} nav button.on{color:#7a1f1a;background:#7a1f1a12}
#${ID} nav button.on::before{background:#7a1f1a}
#${ID} nav button em,#${ID}-fab b{background:#7a1f1a;color:#f0e9d6}
#${ID} input,#${ID} select,#${ID} textarea{background:#ffffff80;color:var(--paper);border:1px solid var(--vien);border-radius:1px;padding:5px 8px;font-size:13px}
#${ID} input:focus,#${ID} textarea:focus{outline:none;border-color:#7a1f1a;background:#fff}
#${ID} .chip{border:1px solid var(--vien);background:linear-gradient(180deg,#ffffff8c,#f0e9d699);color:var(--paper);padding:3px 10px;font-size:12px}
#${ID} .chip:hover{color:#7a1f1a;border-color:#7a1f1a}
#${ID} .chip.on{background:#7a1f1a;border-color:#7a1f1a;color:#f0e9d6;font-weight:600}
#${ID}-modal{background:rgba(20,18,14,.5)}#${ID}-modal .mbox{background:#f0e9d6;color:#2b2b2b;border:1px solid #2b2b2b8c;border-radius:1px;box-shadow:inset 0 0 0 3px #ffffff59,0 10px 34px #0000007a;padding:16px 18px;max-width:440px}#${ID}-modal h3{color:#7a1f1a;letter-spacing:.06em;font-size:17px;border-bottom:1px solid #2b2b2b2e;padding-bottom:6px}#${ID}-modal .mb small{color:#6b6558}#${ID}-modal .mb b{color:#7a1f1a}#${ID}-modal .macts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}#${ID}-modal button.btn{border:1px solid #2b2b2b8c;border-radius:1px;background:linear-gradient(180deg,#ffffff8c,#f0e9d699);color:#2b2b2b;box-shadow:inset 0 0 0 2px #ffffff59,inset 0 -1px 0 2px #2b2b2b0f;min-height:40px;font-weight:600}#${ID}-modal button.btn:hover:not(:disabled){color:#7a1f1a;border-color:#7a1f1a;background:#7a1f1a12}#${ID}-modal button.btn.pri{background:#7a1f1a;border-color:#7a1f1a;color:#f0e9d6;box-shadow:inset 0 0 0 2px #7a1f1a,inset 0 0 0 3px #f0e9d6bf,0 2px 6px #7a1f1a40}#${ID}-modal button.btn.pri:hover:not(:disabled){background:#5e1713;color:#f0e9d6}#${ID}-modal .mmsg{color:#a3342b}
#${ID} h3{color:#7a1f1a;letter-spacing:.06em}
#${ID} h3::after{background:linear-gradient(90deg,var(--vien),transparent)}
#${ID} .card,#${ID} .panel{background:#ffffff59;border:1px solid var(--vien2);border-left:3px solid var(--jade);border-radius:1px}
#${ID} .panel{border-left:1px solid var(--vien2)}
#${ID} .card.late{border-left-color:#9a958a;opacity:.7}
#${ID} .card.d2{border-left-color:var(--amber)}#${ID} .card.d3{border-left-color:#7a1f1a}
#${ID} .ico{border:1px solid var(--vien);color:#7a1f1a;background:#ffffff59;border-radius:1px}
#${ID} .card b,#${ID} .stats b{color:var(--paper)}#${ID} .stats b{color:#7a1f1a}
#${ID} .side{color:var(--cyan)}
#${ID} .tag{border:1px solid var(--vien2);color:var(--paper);border-radius:1px;background:#ffffff40}
#${ID} .tag.g{border-color:var(--jade);color:var(--jade)}#${ID} .tag.r{border-color:#7a1f1a;color:#7a1f1a}#${ID} .tag.o{border-color:var(--amber);color:var(--amber)}
#${ID} .seg{border:1px solid var(--vien)}#${ID} .seg button{color:var(--mute)}#${ID} .seg button.on{background:#7a1f1a;color:#f0e9d6}
#${ID} .stats div{background:#2b2b2b0f;border-radius:1px}
#${ID} .bar2{background:#2b2b2b1a;border-radius:0}
#${ID} .bar2 i{background:linear-gradient(90deg,var(--jade),#9a7322)}
#${ID} .row{border-bottom:1px dashed var(--vien2)}
#${ID} summary{color:#7a1f1a}
#${ID} .grid svg,#${ID} .grid img{border-radius:1px}
.ok{color:var(--jade)}.bad{color:#a3342b}
#${ID}-fab{background:var(--ink);border:1.5px solid #7a1f1a;color:#7a1f1a;box-shadow:0 0 0 3px #7a1f1a26,0 3px 10px #2b2b2b4d}
#${ID}-afbar button{background:var(--ink);border:1.5px solid #7a1f1a;color:#7a1f1a;box-shadow:0 3px 10px #2b2b2b4d}
#${ID}-afbar[data-paused="1"] button[data-a="pause"]{border-color:var(--jade);color:var(--jade)}
#${ID}-afstats{background:#f0e9d6f5;border:1px solid var(--vien);outline:1px solid var(--vien2);outline-offset:-4px;border-radius:1px;color:var(--paper);font-family:"Noto Serif",Georgia,serif;box-shadow:0 6px 24px #2b2b2b59}
#${ID}-afstats .af-tg{border:1px solid var(--vien);color:#7a1f1a;border-radius:1px;background:#ffffff80}
#${ID}-afstats .af-h,#${ID}-afstats .af-sec{color:#7a1f1a}
#${ID}-afstats .af-row .net,#${ID}-afstats .af-row3 .net{color:#9a7322}
#${ID}-afstats .af-row{border-bottom:1px solid var(--vien2)}#${ID}-afstats .af-row3{border-bottom:1px solid var(--vien2)}
#${ID}-afstats .af-sec{border-top:1px solid var(--vien2)}
#${ID}-toasts div{background:#f0e9d6;color:var(--paper);border:1px solid var(--vien);border-left:3px solid #7a1f1a;border-radius:1px;font-size:13px;line-height:1.5;box-shadow:0 8px 28px #2b2b2b66;outline:1px solid var(--vien2);outline-offset:-4px}
#${ID}-toasts div.ok{border-left-color:var(--jade);background:#f0e9d6}
#${ID}-toasts div.warn{border-left-color:var(--amber)}#${ID}-toasts div.err{border-left-color:#7a1f1a}

/* icon tool gắn vào thẻ nhân vật của game */
#${ID}-fab.docked{position:absolute!important;left:auto!important;bottom:auto!important;top:3px!important;right:26px!important;width:22px;height:22px;border:0;border-radius:0;background:transparent;box-shadow:none;font-size:15px;line-height:22px;color:#7a1f1a;animation:none;z-index:2;display:block}
#${ID}-fab.docked:hover{color:#5e1713}
#${ID}-fab.docked.has{color:#b52a24}
#${ID}-fab.docked b{top:-2px;right:-4px;min-width:14px;height:14px;font-size:10px;line-height:14px;padding:0 3px;border-radius:7px}
.hud-trang-thai.thu-gon>#${ID}-fab{display:block!important}
#${ID}-afbar.incard{position:absolute!important;top:0;right:48px;left:auto!important;bottom:auto!important;flex-direction:row;gap:0;z-index:2}
#${ID}-afbar.incard button{width:30px;height:30px;border:0!important;border-radius:2px;background:transparent!important;box-shadow:none!important;color:#7a1f1a}
#${ID}-afbar.incard button:hover{background:#7a1f1a1a!important}
#${ID}-afbar.incard button svg{width:15px;height:15px}
.hud-trang-thai.thu-gon>#${ID}-afbar{display:flex!important}
#${ID}-afsum{position:absolute;top:27px;right:6px;z-index:2;text-align:left;font-size:11px;line-height:1.3;color:var(--paper);cursor:pointer;white-space:nowrap;padding:1px 3px;border-radius:1px}
#${ID}-afsum span{display:block}#${ID}-afsum.one span{display:inline}#${ID}-afsum:not(.one) .sep{display:none}
#${ID}-afsum:hover{background:#7a1f1a14;color:#7a1f1a}
#${ID}-afsum b{color:#7a1f1a;font-weight:600}
.hud-trang-thai.thu-gon>#${ID}-afsum{display:block!important}
/* dropdown kiểu game */
.vk-sel{display:inline-flex;align-items:center;gap:6px;min-width:0;text-align:left;font:inherit;font-size:13px;color:#2b2b2b;background:linear-gradient(180deg,#ffffff8c,#f0e9d699);border:1px solid rgba(43,43,43,.55);border-radius:1px;padding:5px 8px;cursor:pointer;box-shadow:inset 0 0 0 2px #ffffff59,inset 0 -1px 0 2px #2b2b2b0f}
.vk-sel:hover:not(:disabled),.vk-sel[aria-expanded=true]{color:#7a1f1a;border-color:#7a1f1a;background:#7a1f1a12}
.vk-sel:disabled{opacity:.5;cursor:not-allowed}
.vk-sel .vk-lab{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vk-sel .vk-arr{flex:none;font-size:9px;opacity:.6}
#${ID} .form .vk-sel{width:100%}
.vk-pop{position:fixed;z-index:2147483300;background:#f0e9d6;border:1px solid rgba(43,43,43,.55);outline:1px solid rgba(43,43,43,.18);outline-offset:-4px;box-shadow:0 8px 28px #2b2b2b66;overflow:auto;padding:4px 0;font:13px/1.4 "Noto Serif",Georgia,serif;color:#2b2b2b;scrollbar-width:thin}
.vk-opt{position:relative;padding:3px 10px 3px 22px;cursor:pointer;overflow-wrap:anywhere}
.vk-opt.active{background:#7a1f1a14}.vk-opt.sel{color:#7a1f1a;font-weight:600}
.vk-opt.sel::before{content:"◆";position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:8px}
.vk-opt.dis{opacity:.45;cursor:not-allowed}
.vk-hide{display:none!important}
`;
const styleEl=document.createElement('style');styleEl.id=ID+'-style';styleEl.textContent=CSS;document.head.appendChild(styleEl);

const TABS=[['quest','事','Nhiệm vụ'],['map','地','Bản đồ'],['realm','秘','Bí cảnh&Dị bảo'],['auto','自','Auto Farm'],['bounty','賞','Treo thưởng'],['people','人','Nhân mạch'],['sect','宗','Tông môn'],['breakthrough','破','Đột phá'],['build','脈','Kinh mạch'],['luan','輪','Luân hồi'],['dung','容','Dịch Dung'],['items','寶','Vật phẩm'],['check','察','Kiểm tra']];
const panel=document.createElement('div');panel.id=ID;panel.setAttribute('role','dialog');
panel.innerHTML=`<header><div class="seal">仙</div><div><h1>Vạn Kiếp Trợ Thủ</h1><small id="${ID}-sub"></small></div><button id="${ID}-wide" title="Mở rộng / thu nhỏ (kéo thanh tiêu đề để di chuyển, kéo góc dưới phải để đổi cỡ)" aria-label="Mở rộng">⤢</button><button id="${ID}-x" aria-label="Thu gọn">✕</button></header><div class="rz" title="Kéo để đổi cỡ"></div><div class="body" id="${ID}-body"></div><nav>${TABS.map(([k,i,n])=>`<button data-t="${k}"><i>${i}</i>${n}</button>`).join('')}</nav>`;
const fab=document.createElement('div');fab.id=ID+'-fab';fab.innerHTML='仙<b></b>';fab.title='Vạn Kiếp Trợ Thủ';
const chip=document.createElement('div');chip.id=ID+'-chip';chip.innerHTML='<span></span><button aria-label="Xóa đường">✕</button>';
const toasts=document.createElement('div');toasts.id=ID+'-toasts';
const modal=document.createElement('div');modal.id=ID+'-modal';
document.body.append(panel,fab,chip,toasts,modal);
const body=$(panel,'.body'),navEl=$(panel,'nav');
/* Chống giật khi đang cuộn: (1) không dựng lại DOM nếu HTML không đổi, (2) hoãn mọi lần làm mới tự động khi người dùng đang cuộn/chạm */
const scr={t:0,touch:false,prog:false};
(()=>{const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');let last='';
  /* chỉ bỏ qua khi HTML y hệt VÀ không ai sửa DOM sau lần dựng trước (nhiều tab chèn thêm phần tử sau khi gán innerHTML) */
  let dirtyF=false;const note=rs=>{if(rs.some(r=>!(r.type==='attributes'&&r.attributeName==='open')))dirtyF=true};const mo=new MutationObserver(note);mo.observe(body,{childList:true,subtree:true,attributes:true,characterData:true});
  Object.defineProperty(body,'innerHTML',{configurable:true,get(){return d.get.call(this)},set(v){v=String(v);note(mo.takeRecords());const dirty=dirtyF;
    if(v===last&&!dirty&&this.firstChild)return;last=v;const k=this.scrollTop;scr.prog=true;d.set.call(this,v);this.scrollTop=k;scr.prog=false;mo.takeRecords();dirtyF=false}});
  const mark=()=>{scr.t=performance.now()};
  body.addEventListener('scroll',()=>{if(!scr.prog)mark()},{passive:true});
  body.addEventListener('wheel',mark,{passive:true});
  body.addEventListener('touchstart',()=>{scr.touch=true;mark()},{passive:true});
  const end=()=>{scr.touch=false;mark()};body.addEventListener('touchend',end,{passive:true});body.addEventListener('touchcancel',end,{passive:true});
})();
const userScrolling=()=>scr.touch||performance.now()-scr.t<700;
panel.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.parentNode?.classList?.contains('gi')){const q=t.parentNode;q.classList.add('fb');q.textContent=q.dataset.fb||''}},true);
const ui={tab:store.get('tab','quest'),isOpen:false,tabState:{}};
/* Vị trí / cỡ cửa sổ: kéo thanh tiêu đề để dời, kéo góc dưới phải để đổi cỡ, nút ⤢ để mở rộng (PC). Nhớ lại lần sau. */
const PG={pos:store.get('panelPos',null),size:store.get('panelSize',null),wide:store.get('panelWide',false)};
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
function applyPanelGeom(){
  const vw=innerWidth,vh=innerHeight,wideOk=vw>=900,wide=!!PG.wide&&wideOk;
  panel.classList.toggle('wide',wide);
  let w=0,h=0;
  if(PG.size){w=PG.size.w;h=PG.size.h}
  else if(wide){w=Math.min(1240,vw-100);h=Math.min(920,vh-32)}
  else if(vw>=1000){w=660;h=Math.min(800,vh-32)}
  if(w){w=clampN(w,320,vw-8);h=clampN(h,380,vh-8);panel.style.width=w+'px';panel.style.height=h+'px'}else{panel.style.width='';panel.style.height=''}
  if(PG.pos){const rw=panel.offsetWidth||w||460,rh=panel.offsetHeight||h||640;panel.style.left=clampN(PG.pos.l,0,Math.max(0,vw-Math.min(rw,vw)))+'px';panel.style.top=clampN(PG.pos.t,0,Math.max(0,vh-Math.min(rh,vh)))+'px';panel.style.bottom='auto'}
  else{panel.style.left='';panel.style.top='';panel.style.bottom=''}
  const wb=panel.querySelector('#'+ID+'-wide');if(wb)wb.textContent=wide?'⤡':'⤢';
}
(function(){
  const hd=panel.querySelector('header'),rz=panel.querySelector('.rz'),wb=panel.querySelector('#'+ID+'-wide');
  let d=null;
  hd.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button>0)return;const r=panel.getBoundingClientRect();d={x:e.clientX,y:e.clientY,l:r.left,t:r.top};try{hd.setPointerCapture(e.pointerId)}catch{}e.preventDefault()});
  hd.addEventListener('pointermove',e=>{if(!d)return;PG.pos={l:d.l+e.clientX-d.x,t:d.t+e.clientY-d.y};applyPanelGeom()});
  const up=()=>{if(!d)return;d=null;store.set('panelPos',PG.pos)};
  hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up);
  hd.addEventListener('dblclick',e=>{if(e.target.closest('button'))return;PG.pos=null;PG.size=null;PG.wide=false;store.set('panelPos',null);store.set('panelSize',null);store.set('panelWide',false);applyPanelGeom()});
  let z=null;
  rz.addEventListener('pointerdown',e=>{const r=panel.getBoundingClientRect();z={x:e.clientX,y:e.clientY,w:r.width,h:r.height};PG.pos=PG.pos||{l:r.left,t:r.top};try{rz.setPointerCapture(e.pointerId)}catch{}e.preventDefault();e.stopPropagation()});
  rz.addEventListener('pointermove',e=>{if(!z)return;PG.size={w:z.w+e.clientX-z.x,h:z.h+e.clientY-z.y};applyPanelGeom()});
  const upz=()=>{if(!z)return;z=null;store.set('panelSize',PG.size);store.set('panelPos',PG.pos)};
  rz.addEventListener('pointerup',upz);rz.addEventListener('pointercancel',upz);
  wb.onclick=()=>{PG.wide=!(PG.wide&&innerWidth>=900);PG.size=null;store.set('panelWide',PG.wide);store.set('panelSize',null);applyPanelGeom()};
  addEventListener('resize',applyPanelGeom);
  applyPanelGeom();
})();

function placeToasts(){try{const r=fab.getBoundingClientRect(),top=r.top+r.height/2<innerHeight/2;toasts.style.top=top?'auto':'10px';toasts.style.bottom=top?'10px':'auto'}catch{}}
function toast(msg,kind='',ms=4200){
  placeToasts();
  while(toasts.childElementCount>=4)toasts.firstElementChild?.remove();
  const d=document.createElement('div');if(kind)d.className=kind;
  d.textContent=msg;toasts.appendChild(d);
  const t=setTimeout(()=>d.remove(),ms);
  d.onclick=()=>{clearTimeout(t);d.remove()};
}
/* Chip dẫn đường đã bỏ — chỉ toast 1 lần khi bấm; đường vẫn vẽ trên map tới khi tới nơi */
ui.syncRouteChip=()=>{chip.style.display='none'};
$(chip,'button').onclick=()=>Route.clear();

/* kéo biểu tượng tới chỗ khác */
(()=>{const pos=store.get('fab',null);if(pos){fab.style.left=Math.min(pos[0],innerWidth-56)+'px';fab.style.top=Math.min(pos[1],innerHeight-56)+'px';fab.style.bottom='auto';chip.style.left=Math.min(pos[0]+60,innerWidth-120)+'px';chip.style.top=pos[1]+8+'px';chip.style.bottom='auto'}
let d=null;fab.addEventListener('pointerdown',e=>{if(fab.classList.contains('docked'))return;d={x:e.clientX,y:e.clientY,l:fab.offsetLeft,t:fab.offsetTop,m:false};try{fab.setPointerCapture(e.pointerId)}catch{}});
fab.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>6)d.m=true;if(d.m){const l=Math.max(4,Math.min(innerWidth-56,d.l+dx)),t=Math.max(4,Math.min(innerHeight-56,d.t+dy));fab.style.left=l+'px';fab.style.top=t+'px';fab.style.bottom='auto';chip.style.left=Math.min(l+60,innerWidth-120)+'px';chip.style.top=t+8+'px';chip.style.bottom='auto';try{AutoFarm.running&&AutoFarm.syncFab()}catch{}}});
fab.addEventListener('pointerup',()=>{if(!d)return;const moved=d.m;d=null;if(moved){fab._moved=true;store.set('fab',[fab.offsetLeft,fab.offsetTop])}});
fab.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(fab._moved){fab._moved=false;return}ui.isOpen?ui.close():ui.open()})})();

ui.open=()=>{applyPanelGeom();ui.isOpen=true;ui._t=Date.now();panel.classList.add('open');if(!fab.classList.contains('docked'))fab.style.display='none';Alerts.markSeen();render()};
ui.close=()=>{ui.isOpen=false;panel.classList.remove('open');fab.style.display=''};
/* chặn click dư ngay sau khi vừa mở panel */
panel.addEventListener('click',e=>{if(Date.now()-(ui._t||0)<400){e.preventDefault();e.stopPropagation()}},true);
$(panel,'#'+ID+'-x').onclick=ui.close;
navEl.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;ui.tab=b.dataset.t;store.set('tab',ui.tab);render()};
function syncNav(){const m=iconMode();if(ui._navMode!==m){ui._navMode=m;$$(navEl,'button').forEach(b=>{const t=TABS.find(x=>x[0]===b.dataset.t),i=$(b,'i');if(t&&i)i.innerHTML=tabIco(t[0],t[1])});const sl=$(panel,'header .seal');if(sl)sl.innerHTML=m==='an'?anEl('lookup',20,'仙'):'仙';fab.firstChild&&fab.firstChild.nodeType===3?fab.firstChild.remove():0;if(!fab.querySelector('.an'))fab.insertAdjacentHTML('afterbegin',m==='an'?anEl('lookup',28,'仙'):'仙');else if(m!=='an'){fab.querySelector('.an').remove();fab.insertAdjacentHTML('afterbegin','仙')}}$$(navEl,'button').forEach(b=>{const on=b.dataset.t===ui.tab;b.classList.toggle('on',on);if(on&&ui._navTab!==ui.tab){ui._navTab=ui.tab;try{navEl.scrollTo({left:Math.max(0,b.offsetLeft-(navEl.clientWidth-b.offsetWidth)/2),behavior:'auto'})}catch{}}});const n=Alerts.count;$$(navEl,'em').forEach(x=>x.remove());if(n.realm){$(navEl,'[data-t=realm]').insertAdjacentHTML('beforeend',`<em>${n.realm}</em>`)}}

const hdrSub=()=>{const r=run(),i=info(r.viTri);const cg=C.canhGioi?.get?.(me().canhGioi)?.ten;return`Năm ${F(Math.floor(r.nam))} · ${T(i?.ten||'')}`};
function render(){
  try{gameTablesSync()}catch{}
  if(!ui.isOpen)return;
  const keep=body.scrollTop;$(panel,'#'+ID+'-sub').textContent=hdrSub();
  ui._sig=null;const fn=VIEWS[ui.tab]||VIEWS.quest;fn();syncNav();body.scrollTop=keep;
  /* nội dung nạp/đổi chiều cao sau đó (ảnh, thẻ vật phẩm...) không được kéo trang lệch: đặt lại vị trí nếu người dùng chưa cuộn */
  if(keep>0){const t0=scr.t,tab=ui.tab,fix=()=>{if(ui.tab===tab&&scr.t===t0&&!scr.touch&&Math.abs(body.scrollTop-keep)>2){scr.prog=true;body.scrollTop=keep;scr.prog=false}};requestAnimationFrame(fix);setTimeout(fix,150);setTimeout(fix,600)}
}
function softRender(){if(!ui.isOpen)return;if(userScrolling()){clearTimeout(ui._srT);ui._srT=setTimeout(softRender,450);return}
  /* đang đọc giữa trang (vừa cuộn xuống trong 40s): không dựng lại, chờ thêm */
  if(body.scrollTop>40&&performance.now()-scr.t<40000){clearTimeout(ui._srT);ui._srT=setTimeout(softRender,5000);return}const a=document.activeElement;if(a&&panel.contains(a)&&/INPUT|SELECT/.test(a.tagName))return;if(ui.tab==='build'||ui.tab==='check'||ui.tab==='breakthrough')return;if(ui.tab==='auto'){AutoFarm.refreshLogOnly?.();return}
  if(ui.tab==='quest'||ui.tab==='realm'||ui.tab==='map'){let sg='';try{sg=tabSig(ui.tab)}catch{}if(sg&&sg===ui._sig){const sub=$(panel,'#'+ID+'-sub');if(sub)sub.textContent=hdrSub();return}render();ui._sig=sg;return}
  render()}
function tabSig(tab){
  const q=x=>N(x)?(+x).toFixed(2):'';
  const yr=Math.floor(nowYear()*20)+'|'+run().viTri+'|'+Math.floor(Number(me().canhGioi??0))+'.'+Number(me().tieuCanhGioi??0);
  if(tab==='map')return yr+'|'+(ui._mapSig||'');
  if(tab==='quest')return yr+'|'+eventRows().map(r=>r.key+':'+(r.ok?1:0)+':'+q(r.travel)+':'+q(r.slack)).join(';');
  const bc=realmRows(),tr=treasureRows();
  return yr+'|'+bc.map(r=>r.slot+(r.ok?1:0)+(r.openNow?1:0)+q(r.travel)+q(r.opensIn)+q(r.closesIn)).join(';')+'|'+tr.active.map(r=>r.key+q(r.travel)+(r.ok?1:0)).join(';')+'|'+tr.waiting.map(r=>r.id+q(r.cd)).join(';');
}

const cardHtml=(r,opts={})=>`<article class="card ${r.ok?'':'late'} d${r.danger?.rank>=2?r.danger.rank:0}" data-slot="${E(r.slot)}" data-title="${E(r.title)}"><div class="ico nd">${sealIco(r.icon||'?',34)}</div><div><b>${E(r.title)}</b><small>${E(r.kind)} · ${E(r.place)}${r.country?' · '+E(r.country):''}</small></div><div class="side">${fmtTime(r.travel)}<small>${fmtMiles(r.miles)}</small></div><div class="tags">${r.ok?'<span class="tag g">Tới kịp</span>':`<span class="tag r">${E(r.why||'Không tới kịp')}</span>`}${r.slack!==null&&r.ok?`<span class="tag o">Còn ${fmtTime(Math.max(0,r.slack))} khi tới nơi</span>`:''}${r.danger?.rank>=1?`<span class="tag ${r.danger.rank>=2?'r':''}">${r.danger.label}</span>`:''}${r.block?`<span class="tag o">⚠ ${E(r.block)}</span>`:''}${r.road?.text?`<span class="tag ${r.road.strongerRealm?'r':'o'}">${E(T(r.road.text))}</span>`:''}${A(r.tags).map(t=>`<span class="tag">${E(t)}</span>`).join('')}${opts.extra||''}</div>${A(r.info).length?`<div class="sub" style="grid-column:1/-1">${r.info.map(E).join(' · ')}</div>`:''}${opts.after||''}<div class="acts"><button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button></div></article>`;

body.addEventListener('click',e=>{
  const tg=e.target.closest('[data-npctoggle]');
  if(tg){const id=tg.dataset.npctoggle;pUi.open[id]=!pUi.open[id];render();return}
  const ngo=e.target.closest('[data-npcgo]');
  if(ngo&&ngo.dataset.npcgo==='root'){try{g.revealNpcRoot(ngo.dataset.id);toast('Đã dò căn cốt.','ok',2500)}catch(x){toast(String(x?.message||x))}render();return}
  if(ngo){let err='';try{err=npcLaunch(ngo.dataset.npcgo,ngo.dataset.id,ngo.dataset.arg||'')}catch(x){err=String(x?.message||x)}if(err){toast(err,'',6000);render();return}ui.close();toast('Đã mở trong game — chọn trực tiếp ở màn hình game.','ok',3500);return}
  const ech=e.target.closest('[data-encch]');
  if(ech){try{let v=null;try{v=g.encounterView?.()}catch{}const i=+ech.dataset.encch,c=v?.choices?.find(x=>x.index===i);if(c?.xacNhan&&!confirm(strip((c.xacNhan.tieu_de||'')+'\n'+(c.xacNhan.noi_dung||''))))return;g.choose(i)}catch(x){toast(String(x?.message||x))}render();return}
  if(e.target.closest('[data-encclose]')){try{g.closeEncounter()}catch(x){toast(String(x?.message||x))}render();return}
  const egf=e.target.closest('[data-encgift]');
  if(egf){try{const q=egf.parentElement.querySelector('.enc-q');g.resume({itemId:egf.dataset.encgift,qty:q?Math.max(1,+q.value||1):1})}catch(x){toast(String(x?.message||x))}render();return}
  if(e.target.closest('[data-encskip]')){try{g.resume(null)}catch(x){toast(String(x?.message||x))}render();return}
  if(e.target.closest('[data-encmin]')){ui.close();return}
  const npn=e.target.closest('[data-npcpin]');
  if(npn){try{g.toggleNpcPin(npn.dataset.npcpin)}catch(x){toast(String(x?.message||x))}render();return}
  if(e.target.closest('[data-npcend]')){try{g.endCompanion(e.target.closest('[data-npcend]').dataset.npcend)}catch(x){toast(String(x?.message||x))}render();return}
  const na=e.target.closest('[data-npcact]');
  if(na){
    const k=na.dataset.npcact;
    if(k==='view'||k==='go'){const slot=na.dataset.slot2;if(!slot||!hasSlot(slot))return toast('Vị trí này không còn hợp lệ.');const res=showOnMap(slot,na.dataset.t2||'',k);if(!res.ok)return toast(res.msg);ui.close();toast(res.msg||(k==='go'?'Đã vẽ đường đi an toàn.':'Đang xem trên bản đồ.'),res.msg?'':'ok',3200);return}
    try{
      if(k==='hunt'){const id=na.dataset.id,blk=g.huntBlock?.(id);if(blk)return toast(blk);g.huntEnemy(id);toast('Đã truy tìm '+strip(run().npc[id]?.ten||'kẻ thù')+'.','ok');ui.close();return}
      if(k==='invite'){const id=na.dataset.npc,sel=na.parentElement.querySelector('select'),item=sel?.value;if(!item)return toast('Túi không có vật truyền âm.');g.inviteFriend(item,id);toast('Đã gửi lời mời tới '+strip(run().npc[id]?.ten||'')+'.','ok');ui.close();return}
    }catch(err){toast(String(err?.message||err))}
    return;
  }
  const b=e.target.closest('[data-act]');if(!b)return;const card=b.closest('[data-slot]');
  if(b.dataset.act==='view'||b.dataset.act==='go'){
    const slot=card?.dataset.slot;if(!slot||!hasSlot(slot))return toast('Vị trí này không còn hợp lệ.');
    const res=showOnMap(slot,card.dataset.title,b.dataset.act);
    if(!res.ok)return toast(res.msg);
    ui.close();if(res.msg)toast(res.msg,'');else toast(b.dataset.act==='go'?'Đã vẽ đường đi an toàn tới '+card.dataset.title:'Đang xem '+card.dataset.title+' · đường đi an toàn đã được vẽ','ok',3200);
  }
});

const VIEWS={};

/* ───────── Thông báo khi thu gọn ───────── */
const Alerts={
  count:{realm:0},seen:new Set(store.get('seen.'+run().seed,[])),cur:new Map(),ready:false,
  collect(){
    const m=new Map();
    for(const r of realmRows())if(r.openNow&&r.ok){const w=placeWindow(r.slot);m.set(`bc|${r.slot}|${w?.cycle}`,{label:`Bí cảnh ${r.title} đang mở cửa`,tab:'realm'})}
    for(const r of treasureRows().active)if(r.ok||!N(r.travel))m.set(r.key,{label:`Dị bảo xuất hiện: ${r.title} (${r.place})${r.locked?' — ngoài tầm cảnh giới, nguy hiểm':''}`,tab:'realm'});
    return m;
  },
  check(){
    try{ORD.check()}catch{}
    let cur;try{cur=this.collect()}catch{return}
    this.cur=cur;
    if(!(this.notified instanceof Set))this.notified=new Set();
    for(const k of [...this.notified])if(!cur.has(k))this.notified.delete(k);
    const fresh=[...cur].filter(([k])=>!this.seen.has(k));
    if(ui.isOpen){this.markSeen();return}
    if(this.ready){
      const untoast=fresh.filter(([k])=>!this.notified.has(k));
      if(untoast.length){
        for(const [k,v] of untoast.slice(0,3)){toast(v.label);this.notified.add(k)}
        if(untoast.length>3)toast(`Và ${untoast.length-3} thông tin mới khác`);
      }
    }
    this.ready=true;
    this.count={realm:fresh.length};
    fab.classList.toggle('has',fresh.length>0);
    fab.classList.toggle('pulse',fresh.length>0);
    $(fab,'b').textContent=fresh.length||'';
  },
  markSeen(){for(const k of this.cur.keys())this.seen.add(k);this.seen=new Set([...this.seen].filter(k=>this.cur.has(k)||this.seen.size<200));store.set('seen.'+run().seed,[...this.seen]);this.count={realm:0};fab.classList.remove('has','pulse');$(fab,'b').textContent=''}
};

/* ───────── Tab: Nhiệm vụ (trước đây là «Bản đồ») ───────── */
const mapUi={q:'',sort:'urgent',kind:'all',onlyOk:true};
VIEWS.quest=()=>{
  const all=eventRows(),kinds=[...new Set(all.map(r=>r.kind))].sort((a,b)=>a.localeCompare(b,'vi'));
  const q=norm(mapUi.q);
  let rows=all.filter(r=>(mapUi.kind==='all'||r.kind===mapUi.kind)&&(!mapUi.onlyOk||r.ok)&&(!q||norm([r.title,r.place,r.kind,r.country,A(r.tags).join(' '),A(r.info).join(' ')].join(' ')).includes(q)));
  rows.sort(SORTS[mapUi.sort].fn);
  const stuck=run().realmTrip?'Ngươi đang ở trong bí cảnh, phải đi ra bằng cửa ra trước đã.':run().active?'Đang dở một sự kiện nên chưa đi được.':'';
  body.innerHTML=`${stuck?`<div class="sum" role="status">⚠ ${E(stuck)}</div>`:''}<div class="bar"><input type="search" id="m-q" placeholder="Tìm sự kiện, địa danh…" value="${E(mapUi.q)}" class="grow"><select id="m-sort">${Object.entries(SORTS).map(([k,v])=>`<option value="${k}" ${k===mapUi.sort?'selected':''}>${v.name}</option>`).join('')}</select></div>
  <div class="chips">${['all',...kinds].map(k=>`<button class="chip ${mapUi.kind===k?'on':''}" data-kind="${E(k)}">${k==='all'?'Tất cả':E(k)}</button>`).join('')}<button class="chip ${mapUi.onlyOk?'on':''}" id="m-ok">Chỉ nơi tới kịp</button></div>
  <div class="sum">Trên bản đồ: ${rows.length}/${all.length} mục · ${E(SORTS[mapUi.sort].name.toLowerCase())}</div>
  ${rows.map(r=>cardHtml(r)).join('')||'<div class="empty">Không có mục phù hợp.<br>Thử bỏ bớt bộ lọc.</div>'}`;
  $(body,'#m-q').oninput=e=>{mapUi.q=e.target.value;clearTimeout(mapUi.t);mapUi.t=setTimeout(()=>{VIEWS.quest();$(body,'#m-q').focus();const i=$(body,'#m-q');i.setSelectionRange(i.value.length,i.value.length)},220)};
  $(body,'#m-sort').onchange=e=>{mapUi.sort=e.target.value;render()};
  $$(body,'[data-kind]').forEach(b=>b.onclick=()=>{mapUi.kind=b.dataset.kind;render()});
  $(body,'#m-ok').onclick=()=>{mapUi.onlyOk=!mapUi.onlyOk;render()};
};

/* ───────── Tab: Bản đồ (tra cứu mọi nơi trên bản đồ) ───────── */
/* Dữ liệu lấy thẳng từ world của game: slot → info(slot) (loại địa danh, quốc gia, cấp nền, địa hình, tộc yêu);
   điểm săn yêu dùng hàm game huntTargets/huntCount (world/hunt) chạy trên bản sao ngữ cảnh đặt vị trí ở ô cần xem. */
const MAP_LOAI={kinh_do:'Kinh đô',thanh:'Thành',tran:'Trấn',thon:'Thôn',tong_mon:'Tông môn',nui:'Núi',rung:'Rừng',coc:'Cốc',dong:'Đồng hoang',dam:'Đầm',thac:'Thác',hoang_mac:'Hoang mạc',dinh:'Đỉnh',di_tich:'Di tích',bi_canh:'Bí cảnh',sao_huyet:'Sào huyệt yêu thú',linh_mach:'Linh mạch',khoang_mach:'Khoáng mạch',phuong_thi:'Phường thị',an_si:'Ẩn sĩ',quan_ai:'Quan ải'};
/* Biểu tượng địa danh đúng như Chú giải của game: ấn /img/node/<tên>.webp tô màu theo ký hiệu, nền giấy + viền */
const NODE_SEAL={村:'thon',鎮:'tran',城:'thanh',京:'kinh_do',宗:'tong',門:'bi_canh',巢:'sao_huyet',靈:'linh_dia',墟:'phe_tich',碑:'di_tich',府:'dong_phu',野:'hoang_da','?':'su_kien',劍:'chien_dau',坐:'tu_luyen',市:'cua_hang',雷:'dot_pha',泉:'linh_mach',秘:'mat_bi',賞:'viec',脈:'noi_linh_mach',礦:'khoang_mach',關:'quan_ai',坊:'phuong_thi',庵:'an_si',原:'wild_plain_grass',林:'wild_forest_pines',嶺:'wild_mountain_ridge',沼:'wild_marsh_reeds',漠:'wild_desert_dunes',淵:'vo_nhai_uyen'};
const NODE_COL={村:'#7a5a2e',鎮:'#d07a1e',城:'#b5352a',京:'#a87c0a',宗:'#1f5a6e',門:'#5b3d7a',碑:'#7a6a4a',巢:'#8a3a1f',靈:'#3d6b45',墟:'#6b6358',府:'#a31d1d',脈:'#2a8077',礦:'#6e4b2a',關:'#4b5563',坊:'#8a6a1e',庵:'#5f6f52',野:'#4f5f1c',原:'#66721f',林:'#2e5b2a',嶺:'#5a5f6b',沼:'#466c78',漠:'#b39257','?':'#4a4a4a',劍:'#b23a2a',坐:'#2f6a8c',市:'#b08a2e',雷:'#6a3d9a',泉:'#2a8077',秘:'#1e1e1e',賞:'#9a5a12'};
const WILD_ICON={hoang_nguyen:'原',rung_ram:'林',son_mach:'嶺',ho_nuoc:'沼',hoang_mac:'漠'};
let sealOk=null;
(()=>{try{const im=new Image();im.onload=()=>{sealOk=true};im.onerror=()=>{sealOk=false};im.src='/img/node/thon.webp'}catch{sealOk=false}})();
const nodeGlyph=id=>{try{const d=placeDef(id);if(!d)return'';if(d.id==='noi.hoang_da'){const dh=A(info(id)?.diaHinh).find(k=>WILD_ICON[k]);return WILD_ICON[dh]||'原'}return d.icon||''}catch{return''}};
const sealIco=(glyph,sz=34)=>{const n=NODE_SEAL[glyph];if(!n||iconMode()==='han')return`<span class="seal fb" style="--s:${sz}px">${E(glyph||'地')}</span>`;return`<span class="seal" data-g="${E(glyph)}" style="--s:${sz}px;--m:url(/img/node/${n}.webp);--c:${NODE_COL[glyph]||'#4a4a4a'}"><img class="mchk" src="/img/node/${n}.webp" alt="" onerror="this.parentNode.classList.add('nf')"></span>`};
/* Bộ biểu tượng theo cài đặt của game (ấn khắc "an" hay chữ Hán "han"): đọc từ thanh công cụ game đang hiển thị */
const iconMode=()=>{try{const j=JSON.parse(localStorage.getItem('tu-tien.icons')||'{}');return j.ui==='han'?'han':'an'}catch{return'an'}};
const UI_AN={quest:'su_kien',map:'ban_do',realm:'bi_canh',auto:'chien_dau',bounty:'viec',people:'nhan_mach',sect:'tong',breakthrough:'dot_pha',build:'noi_linh_mach',items:'cua_hang',check:'lookup',luan:'thanh_tuu',dung:'nhan_mach',logo:'lookup'};
const anEl=(name,sz,glyph='')=>`<span class="an" data-g="${E(glyph)}" style="--an:url(/img/node/${name}.webp);--s:${sz}px"><img class="mchk" src="/img/node/${name}.webp" alt="" onerror="this.parentNode.classList.add('nf')"></span>`;
const tabIco=(k,glyph)=>iconMode()==='an'&&UI_AN[k]?anEl(UI_AN[k],22,glyph):E(glyph);
/* Ảnh nhóm hành động của game (/img/icon/<tên>.webp) — ảnh nhỏ màu, ẩn đi nếu không tải được */
const grpIco=(name,sz=20)=>`<img class="gimg" src="/img/icon/${name}.webp" alt="" width="${sz}" height="${sz}" onerror="this.remove()">`;
const rankSeal=muc=>muc==='boss'?'<img class="gimg rk" src="/img/ui/an-boss.webp" alt="" onerror="this.remove()" title="Đầu lĩnh">':muc==='tinh_anh'?'<img class="gimg rk" src="/img/ui/an-tinh-anh.webp" alt="" onerror="this.remove()" title="Tinh anh">':'';
const sealRaw=(name,col,sz=34,glyph='宗')=>iconMode()==='han'?`<span class="seal fb" style="--s:${sz}px">${E(glyph)}</span>`:`<span class="seal" data-g="${E(glyph)}" style="--s:${sz}px;--m:url(/img/node/${name}.webp);--c:${col}"><img class="mchk" src="/img/node/${name}.webp" alt="" onerror="this.parentNode.classList.add('nf')"></span>`;
const SECT_SEAL={dai_tong_mon:'sect_great_hall',tong_mon:'tong',mon_phai:'sect_minor'},SECT_COL={chinh:'#1f5a6e',ma:'#8e1b2e',ta:'#6b2a9a'};
const sectSeal=(x,sz)=>sealRaw(SECT_SEAL[x.tang]||'tong',SECT_COL[x.cm]||SECT_COL.chinh,sz);
const placeIco=(id,loai,sz)=>sealIco(nodeGlyph(id)||MAP_GLYPH[loai]||'野',sz);
const MAP_GLYPH={kinh_do:'京',thanh:'城',tran:'鎮',thon:'村',tong_mon:'宗',nui:'嶺',rung:'林',coc:'野',dong:'原',dam:'沼',thac:'野',hoang_mac:'漠',dinh:'嶺',di_tich:'碑',bi_canh:'門',sao_huyet:'巢',linh_mach:'脈',khoang_mach:'礦',phuong_thi:'坊',an_si:'庵',quan_ai:'關'};
const MAP_ICON={kinh_do:'都',thanh:'城',tran:'鎮',thon:'村',tong_mon:'宗',nui:'山',rung:'林',coc:'谷',dong:'原',dam:'澤',thac:'瀑',hoang_mac:'漠',dinh:'峰',di_tich:'跡',bi_canh:'秘',sao_huyet:'巢',linh_mach:'脈',khoang_mach:'礦',phuong_thi:'市',an_si:'隱',quan_ai:'關'};
const MAP_WILD=['rung','nui','coc','dong','dam','hoang_mac','dinh'];
const MAP_SUBS=[
  ['thanh_thi','Thành thị',['kinh_do','thanh'],'Kinh đô và thành lớn: cửa hàng, đấu giá, nhiệm vụ, quán trọ.'],
  ['thon_tran','Thôn trấn',['tran','thon'],'Trấn và thôn: chợ nhỏ, nhận việc, phàm nhân.'],
  ['di_tich','Bí cảnh · Di tích',['bi_canh','di_tich'],'Nơi thăm dò; thời gian mở cửa xem tab Bí cảnh & Dị bảo.'],
  ['mach','Linh mạch · Khoáng mạch',['linh_mach','khoang_mach'],'Linh khí dày để tu luyện; khoáng mạch để đào.'],
  ['khac','Phường thị · Ẩn sĩ · Quan ải',['phuong_thi','an_si','quan_ai'],'Các nơi đặc biệt khác.'],
  ['sao_huyet','Sào huyệt yêu thú',['sao_huyet'],'Hang ổ yêu thú, thường rất nguy hiểm.'],
  ['tim','Tìm vật phẩm',Object.keys(MAP_LOAI).filter(k=>k!=='tong_mon'),'Tra khắp bản đồ: gõ tên vật (nguyên liệu, linh dược, trứng thú, bí phương, yêu tài…) hoặc chọn loại vật; hiện nơi săn được, nơi bán, nơi có cơ duyên.'],
  ['farm','Điểm farm săn yêu',MAP_WILD,'Hoang dã săn được yêu: gõ tên nguyên liệu hoặc thảo dược để tìm vùng có nó; danh sách và tỉ lệ do game tính tại từng ô.']
];
const MAP_MODES=[['dd','Địa danh'],['tim','Tìm vật'],['farm','Săn yêu']];
const MAP_CATS=MAP_SUBS.filter(x=>x[0]!=='tim'&&x[0]!=='farm');
const mapMode=()=>mapSt.sub==='tim'?'tim':mapSt.sub==='farm'?'farm':'dd';
const KIND_GROUPS=[['Nguyên liệu',['yeu_tai','linh_duoc','nguyen_lieu','trung_thu']],['Công thức · pháp',['don_phuong','cong_phap','phu_luc','tran_ban','tran_van']],['Đồ dùng',['dan_duoc','phap_khi','dung_cu','phuong_tien','tru_vat','di_hoa','dac_san']]];
const mapSt={sell:null,back:null,sub:store.get('mapSub','thanh_thi'),q:'',qg:'all',sort:'near',lv:'all',loai:'all',kind:'all',safe:false,left:false,clan:false,n:40,t:0,filtOpen:store.get('mapFilt',innerWidth>700)};
const MapDB={key:'',list:[],byId:new Map(),hunt:new Map(),huntKey:''};
/* ───────── Ảnh của game (tuTien.assets): icon vật, yêu thú, mặt NPC — tải lười, có chữ dự phòng khi không có ảnh ───────── */
const IMGC=new Map(),IMGC_MISS=new Map();
function gameImgUrl(kind,id,a,b,c){
  const k=kind+'|'+id+'|'+(a??'')+'|'+(b??'')+'|'+(c??'');let u=IMGC.get(k);if(u!==undefined&&(u||Date.now()<(IMGC_MISS.get(k)||0)))return u;
  try{const AS=window.tuTien?.assets;u=kind==='face'?AS?.npcFace?.(id,a,b,c):AS?.get?.(kind,id)}catch{}
  u=typeof u==='string'?u:'';if(IMGC.size>6000){IMGC.clear();IMGC_MISS.clear()}IMGC.set(k,u);if(!u)IMGC_MISS.set(k,Date.now()+4000);return u;
}
/* Công pháp & Bí phương không có ảnh riêng: game tự ghép (nền cuộn sách + biểu tượng chiêu/thành phẩm). Dùng đúng bộ dựng của game
   (ui.kit.itemIcon), chụp lại HTML tĩnh một lần rồi dán vào mọi chỗ cần, nên giống hệt trong game. */
const COMP=new Map(),COMP_Q=[],COMP_P=new Set();let COMP_RUN=false,COMP_HOST=null;
function itemComposed(id){
  if(COMP.has(id))return COMP.get(id);
  if(!COMP_P.has(id)&&window.tuTien?.ui?.kit?.itemIcon){COMP_P.add(id);COMP_Q.push(id);if(!COMP_RUN){COMP_RUN=true;setTimeout(compPump,0)}}
  return'';
}
function compPump(){
  const kit=window.tuTien?.ui?.kit;if(!kit?.itemIcon){COMP_RUN=false;return}
  if(!COMP_HOST||!COMP_HOST.isConnected){COMP_HOST=document.createElement('div');COMP_HOST.style.cssText='position:fixed;left:-9999px;top:0;width:60px;height:60px;visibility:hidden;pointer-events:none';document.body.appendChild(COMP_HOST)}
  const batch=COMP_Q.splice(0,24),els=[];
  for(const id of batch){try{const n=kit.itemIcon({id,size:48});COMP_HOST.appendChild(n);els.push([id,n])}catch{COMP.set(id,'')}}
  const grab=(tries)=>{
    const wait=[];
    for(const [id,n] of els){
      const v=n.querySelector('.vat-anh');
      if(v){let h=v.outerHTML.replace(/\scho-tai|\svua-tai/g,'').replace(/style="[^"]*"/,'style="width:100%;height:100%"').replace(/\sloading="[^"]*"/g,'');COMP.set(id,h);n.remove();paintComposed(id)}
      else if(tries>0)wait.push([id,n]);else{COMP.set(id,'');n.remove()}
    }
    if(wait.length){els.length=0;els.push(...wait);setTimeout(()=>grab(tries-1),60)}
    else next();
  };
  const next=()=>{if(COMP_Q.length)setTimeout(compPump,16);else COMP_RUN=false};
  setTimeout(()=>grab(10),30);
}
function paintComposed(id){
  const h=COMP.get(id);if(!h)return;
  try{document.querySelectorAll('[data-cid]').forEach(el=>{if(el.dataset.cid!==id||el.dataset.done)return;el.innerHTML=h;el.classList.remove('fb');el.dataset.done='1'})}catch{}
}
const gi=(kind,id,fb,sz,a,b,c)=>{
  const u=gameImgUrl(kind,id,a,b,c);
  if(!u&&kind==='item'){const lo=C.items?.get?.(id)?.loai;if(lo==='cong_phap'||lo==='don_phuong'){const h=itemComposed(id);if(h)return`<span class="gi k-item" style="--s:${sz||34}px;position:relative">${h}</span>`;return`<span class="gi k-item fb" style="--s:${sz||34}px" data-fb="${E(fb||'')}" data-cid="${E(id)}">${E(fb||'')}</span>`}}
  return`<span class="gi k-${kind}${u?'':' fb'}" style="--s:${sz||34}px" data-fb="${E(fb||'')}">${u?`<img src="${E(u)}" loading="lazy" decoding="async" alt="">`:E(fb||'')}</span>`};
const ITEM_GLYPH={dan_duoc:'丹',linh_duoc:'藥',nguyen_lieu:'材',yeu_tai:'妖',trung_thu:'卵',don_phuong:'方',cong_phap:'法',phap_khi:'器',phu_luc:'符',tran_ban:'陣',tran_van:'紋',di_hoa:'異',dac_san:'產',dung_cu:'具',phuong_tien:'騎',tru_vat:'囊'};
const itemIco=(id,sz)=>gi('item',id,ITEM_GLYPH[C.items.get(id)?.loai]||'物',sz);
const enemyIco=(id,sz)=>gi('enemy',id,'妖',sz);
function npcIco(id,sz){
  const n=run().npc?.[id];if(!n)return gi('x','','人',sz);
  const age=Math.max(1,Math.floor((nowYear())-(Number(n.namSinh)||nowYear()-25)));
  return gi('face',id,n.gioiTinh==='nu'?'女':'男',sz,n.gioiTinh==='nu'?'nu':'nam',age,n.danhPhan);
}
const coreFn=n=>{try{const c=window.tuTien?.core;if(!c)return null;if(typeof c.index?.[n]==='function')return c.index[n];for(const m of Object.values(c))if(m&&typeof m[n]==='function')return m[n]}catch{}return null};
const KIND_VI={dan_duoc:'Đan dược',phu_luc:'Phù lục',cong_phap:'Công pháp',phap_khi:'Pháp khí',linh_duoc:'Linh dược',nguyen_lieu:'Nguyên liệu',yeu_tai:'Yêu tài',don_phuong:'Bí phương',tru_vat:'Trữ vật',dung_cu:'Dụng cụ',phuong_tien:'Phương tiện',di_hoa:'Dị hỏa',dac_san:'Hàng buôn',tran_van:'Trận văn',trung_thu:'Trứng thú',tran_ban:'Trận bàn',lenh_bai:'Lệnh bài',puppet_part:'Bộ phận khôi lỗi',khac:'Khác'};
const KIND_FILT=['yeu_tai','linh_duoc','nguyen_lieu','trung_thu','don_phuong','dan_duoc','cong_phap','phap_khi','phu_luc','tran_ban','tran_van','di_hoa','dac_san','dung_cu','phuong_tien','tru_vat'];
const PHAM_V=['Phàm','Hoàng','Huyền','Địa','Thiên','Tiên','Thần'];
const gradeTxt=(a,b)=>{const x=PHAM_V[Math.max(1,a)-1]||'?',y=PHAM_V[Math.max(1,b)-1]||'?';return a===b?x+' phẩm':x+'–'+y+' phẩm'};
/* Hàng hóa & cơ duyên tại từng ô — gọi hàm placeInfo của game (danh mục theo loại vật + phẩm cấp, các duyên có thể gặp) */
let _mctx=null;
function mapCtx(){const k=run().seed+'|'+Math.floor(nowYear()*12)+'|'+me().canhGioi;if(!_mctx||_mctx.k!==k)_mctx={k,e:g.readCtx?.()};return _mctx.e}
function mapPlace(id){
  const D=mapBase(),nv=me(),key=run().seed+'|'+nv.canhGioi+'|'+nv.tieuCanhGioi;
  if(D.plKey!==key){D.pl=new Map();D.plKey=key;D.idx=new Map();D.idxKey='';D.idxPos=0}
  if(D.pl.has(id))return D.pl.get(id);
  let out={goods:[],occ:[]};
  try{const PI=coreFn('placeInfo'),e=mapCtx();if(PI&&e){const r=PI({...e,run:{...e.run,viTri:id}});out={goods:A(r.goods).map(x=>({kind:x.kind,a:x.minGrade,b:x.maxGrade,some:!!x.sometimes})),occ:A(r.occasions).map(o=>({id:o.id,ten:T(o.ten),goods:A(o.goods).map(x=>({kind:x.kind,a:x.minGrade,b:x.maxGrade,some:!!x.sometimes}))}))}}}catch{}
  D.pl.set(id,out);return out;
}
/* Chỉ mục tìm kiếm: lập dần ở nền để gõ tìm không bị đơ */
/* Kệ hàng THẬT (tiệm, đấu giá, sự kiện đang bày) lấy từ bộ quét của "Tìm nơi bán" */
function mapShelf(slot){return SELL.cache?.bySlot?.get(slot)||[]}
let _inm=null;
function itemNameIdx(){
  if(_inm&&_inm.n===C.items.size)return _inm.l;
  const l=[];for(const [id,rec] of C.items){const nm=T(rec.ten||'');if(nm)l.push({id,nm,n:norm(nm),pc:rec.pham_cap||0})}
  _inm={n:C.items.size,l};return l;
}
/* Nền: dò kệ hàng thật rồi lập lại chỉ mục để gõ tên vật phẩm cụ thể cũng tìm được */
function mapShelfBoot(){
  if(SELL.cache||SELL.prep||SELL.boot)return;
  SELL.boot={a:0,b:0};
  sellPrepare((a,b)=>{SELL.boot.a=a;SELL.boot.b=b;if(ui.isOpen&&ui.tab==='map'&&!mapSt.sell){const e=$(body,'#mp-shelf');if(e)e.textContent=`đang dò kệ hàng thật ${a}/${b}`}})
    .then(()=>{SELL.boot=null;const D=mapBase();D.idx=new Map();D.idxDone='';D.idxRun=false;if(ui.isOpen&&ui.tab==='map'&&!mapSt.sell)VIEWS.map()})
    .catch(()=>{SELL.boot=null});
}
function mapIdxOne(x,D){
  if(D.idx.has(x.id))return D.idx.get(x.id);
  const kinds=new Set(),hay=[x.ten,x.qgTen,MAP_LOAI[x.loai]];
  const pl=mapPlace(x.id);
  for(const it of mapShelf(x.id)){kinds.add(it.kind);hay.push(it.nm,KIND_VI[it.kind]||'');if(it.auction)hay.push('đấu giá dau gia')}
  for(const gd of pl.goods){kinds.add(gd.kind);hay.push(KIND_VI[gd.kind]||'')}
  for(const o of pl.occ){hay.push(o.ten);for(const gd of o.goods){kinds.add(gd.kind);hay.push(KIND_VI[gd.kind]||'')}}
  if(MAP_WILD.includes(x.loai)||x.loai==='sao_huyet'){
    const h=mapHunt(x.id);
    if(h){for(const t of h.tg){hay.push(t.ten);for(const d of t.drops){hay.push(d.ten);const k=C.items.get(d.id)?.loai;if(k)kinds.add(k)}}for(const z of h.herbs){hay.push(z.ten);kinds.add('linh_duoc')}}
  }
  const r={hay:norm(hay.join(' ')),kinds};D.idx.set(x.id,r);return r;
}
function mapPrefetch(first){
  const D=mapBase();if(D.list[0])mapPlace(D.list[0].id);
  if(D.idxDone===D.plKey)return;
  const pri=new Set(first||[]);
  D.q=D.list.filter(x=>!D.idx.has(x.id)).sort((a,b)=>(pri.has(b.loai)?1:0)-(pri.has(a.loai)?1:0));
  D.qi=0;
  if(D.idxRun)return;D.idxRun=true;let last=0;
  const step=()=>{
    try{
      const t0=performance.now();
      while(D.qi<D.q.length&&performance.now()-t0<12)mapIdxOne(D.q[D.qi++],D);
    }catch{D.qi=D.q.length}
    const busy=D.qi<D.q.length;
    if(!busy||(performance.now()-last>1800)){
      last=performance.now();
      if(ui.isOpen&&ui.tab==='map'&&(mapSt.q||mapSt.kind!=='all')){try{const ae=document.activeElement,typing=ae&&ae.id==='mp-q';if(userScrolling()&&!typing){clearTimeout(ui._mpT);ui._mpT=setTimeout(()=>{if(ui.isOpen&&ui.tab==='map')VIEWS.map()},600)}else{VIEWS.map();if(typing){const i=$(body,'#mp-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)}}}catch{}}
    }
    if(busy){setTimeout(step,0);return}
    D.idxRun=false;D.idxDone=D.plKey;
  };
  setTimeout(step,30);
}
function mapBase(){
  const r=run(),key=r.seed+'|'+A(W.slots).length;
  if(MapDB.key===key)return MapDB;
  const list=[];
  for(const sl of A(W.slots)){
    if(!sl||sl.an)continue;
    const i=info(sl.id);if(!i)continue;
    const loai=String(i.diaDanh?.loai||'');if(!MAP_LOAI[loai])continue;
    list.push({id:sl.id,x:sl.x,y:sl.y,loai,ten:T(i.ten||i.diaDanh?.ten||sl.id),cap:Number(i.capNen),qg:i.quocGia||'',qgTen:countryOf(i),dh:A(i.diaHinh),toc:i.tocYeu||''});
  }
  MapDB.key=key;MapDB.list=list;MapDB.byId=new Map(list.map(x=>[x.id,x]));MapDB.hunt=new Map();MapDB.huntKey='';MapDB.plKey='';MapDB.pl=new Map();MapDB.idx=new Map();MapDB.idxPos=0;MapDB.idxDone='';MapDB.idxRun=false;
  return MapDB;
}
/* Yêu thú ở từng ô hoang dã — gọi đúng hàm huntTargets của game với vị trí giả lập tại ô đó */
const huntMax=()=>Number(window.tuTien?.core?.['balance/encounter']?.HUNTS_PER_SLOT)||3;
function mapHunt(id){
  const D=mapBase(),nv=me(),key=run().seed+'|'+nv.canhGioi+'|'+nv.tieuCanhGioi;
  if(D.huntKey!==key){D.hunt=new Map();D.huntKey=key}
  if(D.hunt.has(id))return D.hunt.get(id);
  let out=null;
  try{
    const HT=coreFn('huntTargets'),HC=coreFn('huntCount'),e=mapCtx();
    if(HT&&e){
      const e2={...e,run:{...e.run,viTri:id}};
      const HD=coreFn('huntDrops'),HB=coreFn('herbsAt');
      const tg=A(HT(e2)).map(x=>{const en=C.enemies.get(x.id);let dl=[];try{dl=HD?A(HD(e2,x.id)).map(d=>({id:d.id,ten:T(d.ten),p:Number(d.chance)||0})):A(x.drops).map(t=>({id:'',ten:T(t),p:0}))}catch{}return{id:x.id,ten:T(x.ten),chance:x.chance,months:x.months,local:!!x.local,cg:Number(en?.canh_gioi??0),tcg:Number(en?.tieu_canh_gioi??0),muc:en?.muc||'',drops:dl}});
      let herbs=[];try{herbs=HB?A(HB(e2,id)).map(h=>({id:h.id,ten:T(h.ten),cg:Number(h.canh_gioi)||0})):[]}catch{}
      let used=0;try{used=HC?Number(HC(e2,id))||0:0}catch{}
      const max=huntMax();
      out={tg,herbs,max,left:Math.max(0,Math.floor(max-used+1e-9))};
    }
  }catch{}
  D.hunt.set(id,out);return out;
}
const capIdx=c=>Math.max(0,Math.min(cgTop(),Math.floor((Number(c)||0)+1e-9)));
const capLabel=c=>{const k=capIdx(c);return cgTen(k)+(Number.isFinite(c)?` (${F(Math.round(c*10)/10)})`:'')};
/* Những gì bản đồ game ghi thêm ở một nơi (chỉ nơi nhân vật đã biết) */
function placeTags(it,here){
  const out=[],add=(t,c='')=>out.push(`<span class="tag ${c}">${E(t)}</span>`),d=nodeInfo(it.id);
  if(d){
    if(d.noiChon===false&&d.ten)add('Đang có: '+T(String(d.ten)),'o');
    if(d.ben)add('Bến thuyền vượt biển');
    if(d.khoa)add('Lối vào đang bị chặn','o');
    if(d.matBi)add('Có giấu bí mật','g');
    if(d.chuoi)add('Chuỗi việc');
    const rl=d.realm,y=Number(rl?.years);
    if(rl&&y>0)add(rl.open?`Đang mở, còn ${fmtTime(y)}`:`Mở lại sau ${fmtTime(y)}`,rl.open?'g':'');
    else if(rl?.open)add('Đang mở','g');
    for(const t of A(d.theCuc))add(T(String(t)),'o');
  }
  if(!here){try{const rd=g.roadDanger?.(it.id);if(rd?.text)add(T(rd.text),rd.strongerRealm?'r':'o')}catch{}}
  return out;
}
function placeCard(it,extra=''){
  const rc=reach(it.id),dg=danger(it.id),here=run().viTri===it.id;
  const tags=[];
  if(here)tags.push('<span class="tag g">Đang ở đây</span>');
  else if(explored(it.id))tags.push('<span class="tag">Đã khám phá</span>');
  if(dg.rank>=1)tags.push(`<span class="tag ${dg.rank>=2?'r':''}">${E(dg.label)}</span>`);else tags.push('<span class="tag g">An toàn</span>');
  if(rc.block)tags.push(`<span class="tag o">⚠ ${E(rc.block)}</span>`);
  const tz=it.toc?T(C.tocYeu?.get?.('toc.'+it.toc)?.ten||''):'';
  if(tz&&it.loai==='sao_huyet')tags.push(`<span class="tag">Tộc ${E(tz)}</span>`);
  tags.push(...placeTags(it,here));
  return`<article class="card d${dg.rank>=2?dg.rank:0}" data-slot="${E(it.id)}" data-title="${E(it.ten)}"><div class="ico nd">${placeIco(it.id,it.loai,34)}</div><div><b>${E(it.ten)}</b><small style="display:block">${E(MAP_LOAI[it.loai])}${it.qgTen?' · '+E(it.qgTen):''} · cấp nền ${E(capLabel(it.cap))}</small></div><div class="side">${here?'—':fmtTime(rc.travel)}<small>${here?'':fmtMiles(rc.miles)}</small></div><div class="tags">${tags.join('')}</div>${extra}<div class="acts"><button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button></div></article>`;
}
function farmExtra(it,qn){
  const h=mapHunt(it.id);if(!h)return'';
  const tg=[...h.tg].sort((a,b)=>b.chance-a.chance||a.cg-b.cg);
  const lo=tg.length?Math.min(...tg.map(x=>x.cg)):0,hi=tg.length?Math.max(...tg.map(x=>x.cg)):0;
  const pc=p=>p>=0.995?'chắc chắn':Math.max(1,Math.round(p*100))+'%';
  let hit='';
  if(qn){
    const m=matInfo(h,qn);
    hit=m.lines.slice(0,4).map(l=>`<div class="tag g" style="display:block;margin:3px 0;white-space:normal;line-height:1.4">${anEl('lookup',13)} ${E(l)}</div>`).join('');
  }
  const rows=tg.map(x=>`<div style="margin:3px 0;display:flex;gap:8px;align-items:flex-start">${enemyIco(x.id,30)}<div style="min-width:0">${rankSeal(x.muc)}<b>${E(x.ten)}</b> <span class="sub">— ${E(cgTen(x.cg))}${x.muc==='boss'?' · thủ lĩnh':''} · gặp ${Math.round(x.chance*100)}%${x.local?' · tộc bản địa':''}</span>${x.drops.length?`<div class="sub" style="padding-left:10px">Rơi: ${E(x.drops.slice(0,6).map(d=>d.ten+(d.p?' '+pc(d.p):'')).join(', '))}</div>`:''}</div></div>`).join('');
  const hb=h.herbs.length?`<div style="margin:4px 0"><b>Thảo dược có thể hái</b> <span class="sub">— ${E(h.herbs.map(x=>x.ten).join(', '))}</span></div>`:'';
  const head=tg.length?`Lượt săn còn: <b>${h.left}/${h.max}</b> · ${tg.length} loài yêu (${E(cgTen(lo))}${hi!==lo?' – '+E(cgTen(hi)):''})`:'Không có yêu thú để săn';
  return`<div class="sub" style="grid-column:1/-1;margin:4px 0 2px;line-height:1.5">${head} · linh khí ${E(F(Math.round(spiritAt(it.id)*10)/10))}${hit}<details style="margin-top:4px"${qn&&hit?' open':''}><summary style="cursor:pointer;color:var(--cyan)">${tg.length?'Xem yêu thú, vật rơi, thảo dược':'Xem thảo dược'}</summary>${rows}${hb}</details></div>`;
}
/* Khớp nguyên liệu: tìm trong vật rơi của yêu thú (tỉ lệ gặp × tỉ lệ rơi) và thảo dược hái được */
function matInfo(h,qn){
  const lines=[];let best=0;
  for(const t of h.tg)for(const d of t.drops)if(norm(d.ten).includes(qn)){const p=t.chance*(d.p||0.05);best=Math.max(best,p);lines.push({p,txt:`${d.ten}: rơi từ ${t.ten} (gặp ${Math.round(t.chance*100)}%${d.p?`, rơi ${d.p>=0.995?'chắc chắn':Math.round(d.p*100)+'%'}`:''})`})}
  for(const hb of h.herbs)if(norm(hb.ten).includes(qn)){best=Math.max(best,0.05);lines.push({p:0.05,txt:`${hb.ten}: thảo dược hái được tại vùng này`})}
  lines.sort((a,b)=>b.p-a.p);
  return{best,lines:lines.map(x=>x.txt)};
}
const matScoreC=new Map();
function matScore(x,qn){
  const k=x.id+'|'+qn,c=matScoreC.get(k);if(c!==undefined)return c;
  let b=0;const h=MAP_WILD.includes(x.loai)||x.loai==='sao_huyet'?mapHunt(x.id):null;
  if(h)b=matInfo(h,qn).best;
  const pl=mapPlace(x.id);
  for(const gd of pl.goods)if(norm(KIND_VI[gd.kind]||'').includes(qn))b=Math.max(b,0.04);
  if(matScoreC.size>6000)matScoreC.clear();matScoreC.set(k,b);return b;
}
function shelfExtra(id,qn){
  const l=mapShelf(id);if(!l.length)return'';
  const m=qn?l.filter(x=>norm(x.nm).includes(qn)||norm(KIND_VI[x.kind]||'').includes(qn)):[];
  if(!m.length)return'';
  m.sort((a,b)=>b.pc-a.pc);
  return`<div class="sub" style="grid-column:1/-1;margin:4px 0 2px;line-height:1.5"><b>Đang bày thật tại đây</b> <span class="sub">(${F(m.length)} món khớp)</span><div class="chips" style="flex-wrap:wrap;overflow:visible;margin-top:3px">${m.slice(0,8).map(x=>`<span class="tag g" style="white-space:normal">${E(x.nm)} · ${E(GRADE_NAMES[x.pc]||'')}${x.soon?(x.soon==='ky_sau'?' · đấu giá kỳ sau, sau '+fmtTime(x.wait):x.soon==='hoi_muon'?' · đại hội (không kịp)':' · đại hội sắp mở, sau '+fmtTime(x.wait)):x.auction?' · đấu giá':x.left>1?' · còn '+F(x.left):''}</span>`).join('')}${m.length>8?`<span class="tag">…+${F(m.length-8)}</span>`:''}</div></div>`;
}
function goodsExtra(it,qn){
  const sh=shelfExtra(it.id,qn);
  const pl=mapPlace(it.id);if(!pl.goods.length&&!pl.occ.length)return sh;
  const chip=gd=>`<span class="tag ${qn&&norm(KIND_VI[gd.kind]||'').includes(qn)?'g':''}">${E(KIND_VI[gd.kind]||gd.kind)} · ${E(gradeTxt(gd.a,gd.b))}${gd.some?' · đôi khi':''}</span>`;
  const hit=[];
  if(qn){for(const gd of pl.goods)if(norm(KIND_VI[gd.kind]||'').includes(qn))hit.push(`${KIND_VI[gd.kind]}: có ở nơi này (${gradeTxt(gd.a,gd.b)}${gd.some?', đôi khi':''})`);for(const o of pl.occ){const m=o.goods.filter(gd=>norm(KIND_VI[gd.kind]||'').includes(qn));if(norm(o.ten).includes(qn)||m.length)hit.push(`Duyên “${o.ten}”${m.length?': '+m.map(gd=>KIND_VI[gd.kind]+' '+gradeTxt(gd.a,gd.b)).join(', '):''}`)}}
  const hl=hit.slice(0,4).map(l=>`<div class="tag g" style="display:block;margin:3px 0;white-space:normal;line-height:1.4">${anEl('lookup',13)} ${E(l)}</div>`).join('');
  const goods=pl.goods.length?`<div style="margin:4px 0"><b>Có thể kiếm / mua</b><div class="chips" style="flex-wrap:wrap;overflow:visible;margin-top:3px">${pl.goods.map(chip).join('')}</div></div>`:'';
  const occ=pl.occ.length?`<div style="margin:4px 0"><b>Duyên có thể gặp</b>${pl.occ.map(o=>`<div class="sub" style="margin:2px 0"><b>${E(o.ten)}</b>${o.goods.length?' — '+E(o.goods.map(gd=>(KIND_VI[gd.kind]||gd.kind)+' '+gradeTxt(gd.a,gd.b)).join(', ')):''}</div>`).join('')}</div>`:'';
  return sh+`<div class="sub" style="grid-column:1/-1;margin:2px 0;line-height:1.5">${hl}<details${hit.length?' open':''}><summary style="cursor:pointer;color:var(--cyan)">Hàng hóa &amp; cơ duyên (${pl.goods.length+pl.occ.length})</summary>${goods}${occ}<div class="sub">Theo cảnh giới hiện tại; hàng trên kệ đổi theo năm.</div></details></div>`;
}
function spiritAt(id){try{const f=coreFn('spiritQi'),e=mapCtx();return f&&e?Number(f({...e,run:{...e.run,viTri:id}},id))||0:0}catch{return 0}}
VIEWS.map=()=>{
  if(mapSt.sell)return sellView();
  const D=mapBase(),sub=MAP_SUBS.find(x=>x[0]===mapSt.sub)||MAP_SUBS[0],loais=sub[2],isFarm=sub[0]==='farm';
  const cur=D.byId.get(run().viTri)||(()=>{const s=hasSlot(run().viTri)?W.slot(run().viTri):null;return s?{x:s.x,y:s.y}:{x:0,y:0}})();
  const q=norm(mapSt.q);
  let base=D.list.filter(x=>loais.includes(x.loai));
  const qgs=[...new Map(base.filter(x=>x.qg).map(x=>[x.qg,x.qgTen||x.qg])).entries()].sort((a,b)=>a[1].localeCompare(b[1],'vi'));
  let rows=base.filter(x=>(mapSt.qg==='all'||x.qg===mapSt.qg)&&(mapSt.loai==='all'||x.loai===mapSt.loai)&&(mapSt.lv==='all'||capIdx(x.cap)===+mapSt.lv));
  if(mapSt.safe)rows=rows.filter(x=>danger(x.id).rank<=1);
  mapPrefetch(loais);
  if(mapMode()==='tim'||q)mapShelfBoot();
  const needIdx=!!q||mapSt.kind!=='all';
  let itemChips='';
  if(q.length>=2&&mapMode()!=='dd'){
    const im=itemNameIdx().filter(x=>x.n.includes(q)).sort((a,b)=>(b.n.startsWith(q)-a.n.startsWith(q))||b.pc-a.pc||a.nm.length-b.nm.length).slice(0,14);
    if(im.length)itemChips=`<div class="sub" style="margin:4px 2px 2px"><b>Vật phẩm trùng tên</b> — bấm để xem nơi còn hàng:</div><div class="hrow" style="flex-wrap:wrap">${im.map(x=>`<button class="chip" data-sellitem="${E(x.id)}" style="color:${phamColor(x.pc)}">${E(x.nm)}</button>`).join('')}</div>`;
  }
  const idxPct=D.list.length?Math.round(100*D.idx.size/D.list.length):100,idxBusy=D.idxDone!==D.plKey;
  if(isFarm&&(mapSt.left||mapSt.clan))rows=rows.filter(x=>{const h=mapHunt(x.id);return h&&(!mapSt.left||(h.left>0&&h.tg.length>0))&&(!mapSt.clan||h.tg.some(t=>t.local))});
  if(needIdx)rows=rows.filter(x=>{const ix=D.idx.get(x.id);if(!ix)return false;return(mapSt.kind==='all'||ix.kinds.has(mapSt.kind))&&(!q||ix.hay.includes(q))});
  const dist=x=>Math.hypot(x.x-cur.x,x.y-cur.y);
  const SORT={near:['Gần nhất',(a,b)=>dist(a)-dist(b)],capup:['Cấp nền thấp → cao',(a,b)=>(a.cap-b.cap)||dist(a)-dist(b)],capdn:['Cấp nền cao → thấp',(a,b)=>(b.cap-a.cap)||dist(a)-dist(b)],name:['Tên A → Z',(a,b)=>a.ten.localeCompare(b.ten,'vi')]};
  if((isFarm||mapSt.sub==='tim')&&q)SORT.khop=['Khớp vật phẩm nhất',(a,b)=>(matScore(b,q)-matScore(a,q))||dist(a)-dist(b)];
  if(isFarm)SORT.many=['Nhiều loài yêu nhất',(a,b)=>((mapHunt(b.id)?.tg.length||0)-(mapHunt(a.id)?.tg.length||0))||dist(a)-dist(b)];
  if(mapSt.sort==='khop'&&!SORT.khop)mapSt.sort='near';
  if((isFarm||mapSt.sub==='tim')&&q&&mapSt.sortAuto!==q){mapSt.sortAuto=q;if(rows.length)mapSt.sort='khop'}
  if(!q)mapSt.sortAuto='';
  if(!SORT[mapSt.sort])mapSt.sort='near';
  rows.sort(SORT[mapSt.sort][1]);
  const shown=rows.slice(0,mapSt.n);
  const mode=mapMode(),cats=MAP_CATS;
  const lvName=v=>v==='all'?'':cgTen(+v);
  const qgName=mapSt.qg==='all'?'':(qgs.find(x=>x[0]===mapSt.qg)?.[1]||mapSt.qg);
  /* chip lọc đang bật — bấm × để gỡ từng cái */
  const act=[];
  if(mapSt.kind!=='all')act.push(['kind','Loại: '+(KIND_VI[mapSt.kind]||mapSt.kind)]);
  if(mapSt.qg!=='all')act.push(['qg','Nước: '+qgName]);
  if(mapSt.loai!=='all')act.push(['loai','Loại nơi: '+(MAP_LOAI[mapSt.loai]||mapSt.loai)]);
  if(mapSt.lv!=='all')act.push(['lv','Cấp nền: '+lvName(mapSt.lv)]);
  if(mapSt.safe)act.push(['safe','Vừa sức']);
  if(isFarm&&mapSt.left)act.push(['left','Còn lượt săn']);
  if(isFarm&&mapSt.clan)act.push(['clan','Tộc yêu bản địa']);
  const nAct=act.length-(mapSt.kind!=='all'&&mode==='tim'?1:0); /* chip "Loại vật" của chế độ Tìm vật nằm sẵn ở hàng trên, không tính vào số bộ lọc ẩn */
  const modeBar=`<div class="seg" id="mp-modes">${MAP_MODES.map(([k,n])=>`<button class="${k===mode?'on':''}" data-mmode="${k}">${E(n)}</button>`).join('')}</div>`;
  const catBar=mode==='dd'?`<div class="hrow" id="mp-cats">${cats.map(x=>`<button class="chip ${x[0]===mapSt.sub?'on':''}" data-msub="${x[0]}">${E(x[1])}<span class="sub"> ${D.list.filter(y=>x[2].includes(y.loai)).length}</span></button>`).join('')}</div>`:'';
  const kindBar=mode==='tim'?`<div class="hrow" id="mp-kinds"><button class="chip ${mapSt.kind==='all'?'on':''}" data-mkind="all">Tất cả</button>${KIND_GROUPS.map(([gn,ks])=>`<span class="gl">${E(gn)}</span>${ks.map(k=>`<button class="chip ${mapSt.kind===k?'on':''}" data-mkind="${k}">${E(KIND_VI[k])}</button>`).join('')}`).join('')}</div>`:'';
  const ph=mode==='dd'?'Tìm địa danh…':mode==='tim'?'Tìm vật: tên hoặc loại (yêu tài, linh dược, trứng thú, bí phương…)':'Tìm nguyên liệu, thảo dược, yêu thú muốn săn…';
  const toolbar=`<div class="bar mp-tool"><input type="search" id="mp-q" placeholder="${E(ph)}" value="${E(mapSt.q)}" class="grow"><select id="mp-sort" title="Sắp xếp">${Object.entries(SORT).map(([k,v])=>`<option value="${k}" ${k===mapSt.sort?'selected':''}>${E(v[0])}</option>`).join('')}</select><button class="chip ${mapSt.filtOpen?'on':''}" id="mp-ftog">Lọc${nAct?` <b>${nAct}</b>`:''}</button></div>`;
  const actBar=act.length?`<div class="hrow mp-act">${act.map(([k,t])=>`<button class="chip on x" data-mclear="${k}">${E(t)} ✕</button>`).join('')}<button class="chip" data-mclear="all">Xóa lọc</button></div>`:'';
  const loaiSel=loais.length>1?`<label>Loại nơi<select id="mp-loai"><option value="all">Mọi loại</option>${loais.map(l=>`<option value="${l}" ${mapSt.loai===l?'selected':''}>${E(MAP_LOAI[l])}</option>`).join('')}</select></label>`:'';
  const panelF=mapSt.filtOpen?`<div class="fpanel">
    <div class="fsec"><div class="ft">Vị trí</div><div class="frow"><label>Quốc gia<select id="mp-qg"><option value="all">Mọi quốc gia</option>${qgs.map(([k,n])=>`<option value="${E(k)}" ${mapSt.qg===k?'selected':''}>${E(n)}</option>`).join('')}</select></label>${loaiSel}</div></div>
    <div class="fsec"><div class="ft">Độ khó của vùng <span class="sub">(cấp nền = cảnh giới của vùng)</span></div><div class="hrow wrap">${[['all','Mọi cấp'],...cgRange(0).map(k=>[String(k),cgTen(k)])].map(([k,n])=>`<button class="chip ${String(mapSt.lv)===k?'on':''}" data-mlv="${k}">${E(n)}</button>`).join('')}<button class="chip ${mapSt.safe?'on':''}" id="mp-safe" title="Không cao hơn bạn quá nửa cảnh giới">Chỉ nơi vừa sức</button></div></div>
    ${isFarm?`<div class="fsec"><div class="ft">Săn yêu</div><div class="hrow wrap"><button class="chip ${mapSt.left?'on':''}" id="mp-left">Còn lượt săn</button><button class="chip ${mapSt.clan?'on':''}" id="mp-clan">Có tộc yêu bản địa</button></div></div>`:''}
  </div>`:'';
  ui._mapSig=[mapSt.sub,mapSt.q,mapSt.qg,mapSt.sort,mapSt.lv,mapSt.loai,mapSt.kind,idxBusy,mapSt.safe,mapSt.left,mapSt.clan,mapSt.n,mapSt.filtOpen,rows.length,shown.map(x=>x.id).join(',')].join('|');
  body.innerHTML=`${modeBar}${catBar}${kindBar}${toolbar}${actBar}${panelF}
  ${mode==='dd'?`<div class="sub" style="margin:2px 2px 4px">${E(sub[3])}</div>`:''}
  ${itemChips}
  <div class="sum">${rows.length}/${base.length} nơi · ${E(SORT[mapSt.sort][0].toLowerCase())}${needIdx&&idxBusy?` · <span style="color:var(--amber)">đang lập chỉ mục ${idxPct}%… kết quả sẽ đầy đủ sau ít giây</span>`:''}${needIdx&&SELL.boot?` · <span style="color:var(--amber)" id="mp-shelf">đang dò kệ hàng thật ${SELL.boot.a}/${SELL.boot.b}</span>`:''}</div>
  ${shown.map(it=>placeCard(it,(MAP_WILD.includes(it.loai)||it.loai==='sao_huyet'?farmExtra(it,q):'')+goodsExtra(it,q))).join('')||'<div class="empty">Không có nơi phù hợp.<br>Thử bỏ bớt bộ lọc.</div>'}
  ${rows.length>shown.length?`<div class="acts" style="justify-content:center;margin:8px 0"><button class="btn" id="mp-more">Xem thêm ${Math.min(40,rows.length-shown.length)} nơi (còn ${rows.length-shown.length})</button></div>`:''}`;
  $$(body,'[data-sellitem]').forEach(b=>b.onclick=()=>sellOpen(b.dataset.sellitem,'map'));
  const reset=()=>Object.assign(mapSt,{qg:'all',lv:'all',loai:'all',kind:'all',safe:false,left:false,clan:false,sort:'near',n:40});
  $$(body,'[data-mmode]').forEach(b=>b.onclick=()=>{const m=b.dataset.mmode;if(m===mapMode())return;if(mapMode()==='dd')mapSt.lastCat=mapSt.sub;mapSt.sub=m==='dd'?(mapSt.lastCat&&MAP_CATS.some(x=>x[0]===mapSt.lastCat)?mapSt.lastCat:'thanh_thi'):m;store.set('mapSub',mapSt.sub);reset();render()});
  $$(body,'[data-msub]').forEach(b=>b.onclick=()=>{mapSt.sub=b.dataset.msub;store.set('mapSub',mapSt.sub);reset();render()});
  $$(body,'[data-mkind]').forEach(b=>b.onclick=()=>{mapSt.kind=b.dataset.mkind;mapSt.n=40;render()});
  $$(body,'[data-mlv]').forEach(b=>b.onclick=()=>{mapSt.lv=mapSt.lv===b.dataset.mlv?'all':b.dataset.mlv;mapSt.n=40;render()});
  $$(body,'[data-mclear]').forEach(b=>b.onclick=()=>{const k=b.dataset.mclear;if(k==='all')reset();else{const z={kind:'all',qg:'all',loai:'all',lv:'all',safe:false,left:false,clan:false};mapSt[k]=z[k]}mapSt.n=40;render()});
  const on=(id,fn)=>{const el=$(body,'#'+id);if(el)el.onclick=fn};
  on('mp-ftog',()=>{mapSt.filtOpen=!mapSt.filtOpen;store.set('mapFilt',mapSt.filtOpen);render()});
  on('mp-safe',()=>{mapSt.safe=!mapSt.safe;mapSt.n=40;render()});on('mp-left',()=>{mapSt.left=!mapSt.left;mapSt.n=40;render()});on('mp-clan',()=>{mapSt.clan=!mapSt.clan;mapSt.n=40;render()});
  on('mp-more',()=>{mapSt.n+=40;render()});
  const sel=(id,key)=>{const el=$(body,'#'+id);if(el)el.onchange=e=>{mapSt[key]=e.target.value;mapSt.n=40;render()}};
  sel('mp-sort','sort');sel('mp-qg','qg');sel('mp-loai','loai');
  const qi=$(body,'#mp-q');qi.oninput=e=>{mapSt.q=e.target.value;mapSt.n=40;clearTimeout(mapSt.t);mapSt.t=setTimeout(()=>{VIEWS.map();const i=$(body,'#mp-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)};
};

/* ───────── Tab: Bí cảnh & Dị bảo ───────── */
function realmNote(slot){
  let h='';const d=nodeInfo(slot);
  if(d?.khoa)h+='<span class="tag o">Lối vào đang bị chặn</span>';
  for(const t of A(d?.theCuc))h+=`<span class="tag o">${E(T(String(t)))}</span>`;
  try{const rd=slot!==run().viTri&&g.roadDanger?.(slot);if(rd?.text)h+=`<span class="tag ${rd.strongerRealm?'r':'o'}">${E(T(rd.text))}</span>`}catch{}
  return h;
}
const realmCard=r=>{
  const big=r.openNow?(r.closesIn!==null?`Đóng sau ${fmtTime(r.closesIn)}`:'Đang mở'):`Mở sau ${fmtTime(r.opensIn)}`;
  const gateTag=(r.bcType?`<span class="tag">${E(r.bcType)}</span>`:'')+(r.gate?`<span class="tag ${r.locked?'r':'g'}">Vào được: ${E(cgRangeTen(r.gate[0],r.gate[1]))}</span>`:'');
  const reachTag=gateTag+(!r.locked&&!r.openNow&&r.wait>0?`<span class="tag o">Nên khởi hành sau ${fmtTime(r.wait)} để tới đúng lúc mở</span>`:r.ok?(r.openNow?'<span class="tag g">Tới kịp khi cửa còn mở</span>':(r.wait>0?`<span class="tag o">Nên khởi hành sau ${fmtTime(r.wait)} để tới đúng lúc mở</span>`:'<span class="tag g">Tới nơi vừa lúc mở cửa</span>')):`<span class="tag r">${E(r.why||'Không tới kịp')}</span>`);
  return`<article class="card ${r.openNow?'':'late'}" data-slot="${E(r.slot)}" data-title="${E(r.title)}"><div class="ico nd">${sealIco('門',34)}</div><div><b>${E(r.title)}</b><small>${E(r.kind)}${r.country?' · '+E(r.country):''}</small></div><div class="side" style="color:${r.openNow?'var(--jade)':'var(--amber)'}"><b style="color:inherit;font-size:14px">${E(big)}</b><small>${r.openNow?'':'năm '+Math.floor(r.openYear)}</small></div><div class="tags">${reachTag}${r.cgName?`<span class="tag ${r.cgDiff>=2?'r':r.cgDiff>=1?'o':r.cgDiff<=-1?'g':''}">Cấp nền: ${E(r.cgName)}${r.cgDiff!=null?(r.cgDiff>0?' · cao hơn ngươi '+r.cgDiff+' cảnh':r.cgDiff<0?' · thấp hơn ngươi '+(-r.cgDiff)+' cảnh':' · ngang cảnh giới'):''}</span>`:''}${r.danger?`<span class="tag ${r.danger.rank>=2?'r':r.danger.rank>=1?'o':'g'}">${E(r.danger.label||'')}</span>`:''}${r.winSpan!==null?`<span class="tag">Mỗi lần mở ${fmtTime(r.winSpan)}</span>`:''}${r.period?`<span class="tag">Chu kỳ ${fmtTime(r.period)}</span>`:''}${N(r.travel)?`<span class="tag">Đi ${r.est?'khoảng ':''}${fmtTime(r.travel)} · ${r.est?'~':''}${fmtMiles(r.miles)}</span>`:''}${r.block?`<span class="tag o">⚠ ${E(r.block)}</span>`:''}${realmNote(r.slot)}</div><div class="acts"><button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button></div></article>`;
};
const STAT_VN0={than_thuc:'thần thức',ngo_tinh:'ngộ tính',dao_tam:'đạo tâm',khi_van:'khí vận',can_cot:'căn cốt',than_phap:'thân pháp'},TERRAIN_VN={di_tich:'Di tích',son_thuy:'Sơn thủy',hoang_da:'Hoang dã'};
/* tên chỉ số: ưu tiên bảng thuật ngữ của chính game (tn.<khóa>), thiếu thì dùng bảng dự phòng, rồi mới tới khóa thô */
const STAT_VN=new Proxy(STAT_VN0,{get(t,k){if(typeof k!=='string')return t[k];let v;try{v=T(C.thuatNgu?.get?.('tn.'+k)?.ten||'')}catch{}return v||t[k]}});
/* nhãn "bị động" của bộ trang bị: SCALAR_DEFS của game (nhãn + đơn vị) → tự theo khi game thêm loại mới */
const prettyKey=k=>{let v;try{v=T(C.thuatNgu?.get?.('tn.'+k)?.ten||'')}catch{}return v||STAT_VN0[k]||String(k).replace(/_/g,' ')};
const bdLabel=(k,v)=>{
  const d=(_gx('SCALAR_DEFS')||{})[k];
  if(d&&typeof v==='number'){let lab=String(T(d.label||k)).toLowerCase();return lab+' '+(d.unit==='pct'?(v>=0?'+':'')+F(Math.round(v*1000)/10)+'%':(v>=0?'+':'')+F(v))}
  if(v&&typeof v==='object')return prettyKey(k)+': '+Object.entries(v).map(([a,b])=>prettyKey(a)+' '+(typeof b==='number'?(b>=0?'+':'')+F(Math.round(b*100)/100):String(b))).join(', ');
  return prettyKey(k)+' '+(typeof v==='number'?F(Math.round(v*1000)/1000):String(v));
};
const checkVn=s=>String(s||'').replace(/[a-z_]+/g,m=>STAT_VN[m]||m.replace(/_/g,' '));
const treasureWaitCard=r=>{
  const state=r.done?'Đã lấy':r.exhausted?'Hết lượt':r.cd>0?`Mở lại sau ${fmtTime(r.cd)}`:'Chưa xuất hiện';
  const col=r.cd>0?'var(--amber)':'var(--mute)';
  return`<article class="card late" ${r.slot?`data-slot="${E(r.slot)}" data-title="${E(r.title)}"`:''}><div class="ico nd">${sealIco('秘',34)}</div><div><b>${E(r.title)}</b><small>${E([r.placeName,r.terrain&&(TERRAIN_VN[r.terrain]||r.terrain.replace(/_/g,' '))].filter(Boolean).join(' · '))}</small></div><div class="side" style="color:${col}"><b style="color:inherit;font-size:14px">${E(state)}</b>${r.cd>0?`<small>năm ${Math.floor(nowYear()+r.cd)}</small>`:''}</div><div class="tags">${r.relic?`<span class="tag o">Dị bảo: ${E(r.relic)}</span>`:''}${r.boss?`<span class="tag r">Canh giữ: ${E(r.boss)}</span>`:''}${r.gate?`<span class="tag">Cảnh giới: ${E(cgRangeTen(r.gate[0],r.gate[1]))}</span>`:''}${r.check?`<span class="tag">Cần: ${E(checkVn(r.check))}</span>`:''}${r.chance&&!r.done?`<span class="tag">Khoảng ${F(r.chance*100)}% mỗi lần xuất hiện</span>`:''}${r.cooldown?`<span class="tag">Hồi chiêu ${r.cooldown} năm</span>`:''}${N(r.travel)?`<span class="tag">Đi ${r.est?'khoảng ':''}${fmtTime(r.travel)} · ${r.est?'~':''}${fmtMiles(r.miles)}</span>`:''}</div>${treasureHow(r.id)}${r.slot&&!r.done?'<div class="acts"><button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button></div>':''}</article>`;
};
VIEWS.realm=()=>{
  const sub=ui.tabState.realmSub||'bi_canh';
  const bc=realmRows(),tr=treasureRows(),act=[...tr.active].sort(SORTS.urgent.fn);
  const opened=bc.filter(r=>r.openNow).length,rc0=relicCatalog();
  const tCard=r=>cardHtml(r,{after:treasureHow(r.id),extra:[r.relic?`<span class="tag o">Dị bảo: ${E(r.relic)}</span>`:'',r.boss?`<span class="tag r">Canh giữ: ${E(r.boss)}</span>`:'',r.gate?`<span class="tag ${r.locked?'o':'g'}">Cảnh giới đề xuất: ${E(cgRangeTen(r.gate[0],r.gate[1]))}${r.locked?' · ngoài tầm — game vẫn cho vào, kẻ canh giữ rất khó đánh':''}</span>`:'',r.check?`<span class="tag">Cần: ${E(checkVn(r.check))}</span>`:'',r.cooldown?`<span class="tag">Hồi chiêu ${r.cooldown} năm</span>`:''].join('')});
  const subNav=`<div class="row" style="gap:6px;margin:0 0 10px;flex-wrap:wrap">
    <button type="button" class="btn ${sub==='bi_canh'?'on':''}" data-realm-sub="bi_canh">Bí cảnh · ${bc.length}${opened?` · mở ${opened}`:''}</button>
    <button type="button" class="btn ${sub==='di_bao'?'on':''}" data-realm-sub="di_bao">Dị bảo · ${act.length+tr.waiting.length}${act.length?` · hiện ${act.length}`:''}</button>
    <button type="button" class="btn ${sub==='bao_luc'?'on':''}" data-realm-sub="bao_luc">Bảo lục Nghịch Thiên · ${rc0.filter(x=>x.owned).length}/${rc0.length}</button>
  </div>`;
  let main='';
  if(sub==='bao_luc'){
    main=`<h3>${grpIco('su_kien',20)}Vật Nghịch Thiên (dị bảo) trong game · ${rc0.length}</h3><div class="sub" style="margin:0 2px 6px">Mọi vật tag dị bảo đọc từ dữ liệu game; «đã có» tính theo Bảo lục qua các kiếp. Vật chưa có nguồn cố định vẫn có thể rơi từ thủ lĩnh Hóa Thần cuối cảnh hoặc ở Vô Nhai Uyên; game ưu tiên rơi vật bạn chưa từng có. Thủ lĩnh: ${E(relicBosses().map(b=>b.ten).join(', '))}.</div>${rc0.map(relicCard).join('')}`;
  }else if(sub==='di_bao'){
    main=`<h3>${grpIco('su_kien',20)}Dị bảo đang xuất hiện · ${act.length}</h3>${act.map(tCard).join('')||'<div class="empty">Chưa có dị bảo nào xuất hiện.</div>'}
    <h3>${grpIco('su_kien',20)}Các dị bảo khác · ${tr.waiting.length}</h3>${tr.waiting.map(treasureWaitCard).join('')||'<div class="empty">Không có.</div>'}`;
  }else{
    main=`<h3>${grpIco('tham_hiem',20)}Bí cảnh · ${bc.length} (đang mở ${opened}) · xếp theo giờ mở cửa</h3>${bc.map(realmCard).join('')||'<div class="empty">Chưa có bí cảnh nào.</div>'}`;
  }
  body.innerHTML=subNav+main;
  $$(body,'[data-realm-sub]').forEach(b=>b.onclick=()=>{ui.tabState.realmSub=b.dataset.realmSub;VIEWS.realm()});
};

/* ───────── Tab: Kinh mạch (Build) ───────── */

const ELEMS=[['kim','Kim'],['moc','Mộc'],['thuy','Thủy'],['hoa','Hỏa'],['tho','Thổ'],['bang','Băng'],['loi','Lôi'],['phong','Phong'],['am','Ám'],['vo_sac','Vô sắc']];
const ELEMENT_NAMES=Object.fromEntries(ELEMS);
const HE_COLOR={kim:'#c3cad3',moc:'#8fb27a',thuy:'#7fa3c4',hoa:'#d58a6c',tho:'#d2b36e',loi:'#a68cc8',bang:'#b5dbe6',phong:'#9cc7b4',am:'#5b4a78',vo_sac:'#a39b8c'};
/* ───────── Lối build (gom từ tab Lối Build + Kinh mạch huuhoang; luật đối chiếu content/code game) ───────── */
// XOt trong code game: [0,0,.06,.08,.1,.12,.15,.2] — dị hỏa cùng hệ chiêu +6%…+20% theo phẩm
// mC=1/3, fy=[5,5,10,20,40,60] — tỉ lệ mảnh tà / năm giữ lưới tà
const TIER_CG=[0,0,1,2,3,4,5,99];
const PHAM_TEN=['Phàm','Hoàng','Huyền','Địa','Thiên','Tiên','Thần','Nghịch Thiên'];
const DIHOA_PCT=[0,0,6,8,10,12,15,20];
const tierCg=it=>{
  if(it.tran_phai)return 4;
  const n=Math.max(1,Math.min(8,it.pham_cap||2));
  if(isNghichThien(it))return TIER_CG[7]; // Nghịch Thiên không «cũ» theo cảnh giới
  try{const g=gameCore('character/pham')?.GRADES?.[n-1];const v=g&&Number(g.canhGioi);if(Number.isFinite(v))return v}catch{}
  return TIER_CG[n-1];
};
const freshAt=(it,R)=>R<=tierCg(it)+1;
const isTaItem=it=>!!SchoolDB.evilOf(it);
const BUILDS_OLD=[
  {k:'kiem',ten:'Kiếm tu',nhom:'Chính đạo',core:['Đồ kiếm tu đặt trên kinh mạch như đồ khác; thể chất có kiếm cốt thì chiêu kiếm mạnh thêm. (lời game)','Thể chất Kiếm cốt: uy lực kiếm +25%, kinh lộ tối đa 7 công pháp. (dữ liệu game)','Chính đạo: mỗi điểm tâm ma trừ 1% đột phá; hóa giải bằng đan tĩnh tâm, tĩnh tâm ở chùa, sư phụ áp chế. (lời game)']},
  {k:'the',ten:'Thể tu',nhom:'Chính đạo',core:['Trước hết phải có tâm pháp luyện thể thông mạch; có rồi thì quyền cước và chiêu công của đồ thể tu đánh bằng khí huyết thân thể thay cho pháp lực, chưa có thì đồ thể tu chỉ như món thường. Khí huyết càng dày đòn càng nặng nhưng càng về sau càng tăng chậm: nên kèm căn cốt và đồ tăng khí huyết. (lời game)','Thể chất: Thiết cốt (khí huyết +30%, hộ thể +5%, thể uy lực +15%), Huyền Vũ (khí huyết +40%, tu chậm), Hoang Cổ thánh thể (khí huyết +50%, tu chậm). (dữ liệu game)','Chính đạo: mỗi điểm tâm ma trừ 1% đột phá; hóa giải bằng đan tĩnh tâm, tĩnh tâm ở chùa, sư phụ áp chế. (lời game)']},
  {k:'phat',ten:'Phật tu',nhom:'Chính đạo',core:['Chính đạo: mỗi điểm tâm ma trừ 1% đột phá; hóa giải bằng đan tĩnh tâm, tĩnh tâm ở chùa, sư phụ áp chế. (lời game)','Game không có mô tả cơ chế riêng nào khác cho lối Phật ngoài nhãn đồ "phat" và sơn môn phái Phật, nên tool không ghi thêm.']},
  {k:'ma',ten:'Ma tu',nhom:'Tà đạo',core:['Mảnh tà (ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan) chiếm từ 1/3 số ô đang thông trên kinh mạch thì lưới ngả tà; giữ lưới đủ 5/5/10/20/40/60 năm (Phàm Nhân → Hóa Thần) thì đạo cơ đổi theo, đổi lưới về giữa chừng thì mất số năm đã dồn. (lời game)','Ma niệm làm chiêu tà mạnh thêm và tu nhanh hơn, đột phá không bị trừ. Trần khống ma = 30 + 10 × cảnh giới + bản tâm; vượt trần thì trong trận dễ mất kiểm soát, đột phá dễ tẩu hỏa. (lời game)','Mang mảnh tà là có ma khí: vào đất chính đạo có thể bị nhận ra; thành lớn, sơn môn, chùa soi kỹ nhất. (lời game)']},
  {k:'doc',ten:'Độc cổ',nhom:'Tà đạo',core:['Mảnh tà (ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan) chiếm từ 1/3 số ô đang thông trên kinh mạch thì lưới ngả tà; giữ lưới đủ 5/5/10/20/40/60 năm (Phàm Nhân → Hóa Thần) thì đạo cơ đổi theo, đổi lưới về giữa chừng thì mất số năm đã dồn. (lời game)','Ma niệm làm chiêu tà mạnh thêm và tu nhanh hơn, đột phá không bị trừ. Trần khống ma = 30 + 10 × cảnh giới + bản tâm; vượt trần thì trong trận dễ mất kiểm soát, đột phá dễ tẩu hỏa. (lời game)','Mang mảnh tà là có ma khí: vào đất chính đạo có thể bị nhận ra; thành lớn, sơn môn, chùa soi kỹ nhất. (lời game)','Trùng (ngự linh loại "trung") cần tâm pháp đúng loại thông trên kinh mạch. Thể chất Vạn Độc: độc uy lực +30%. (lời + dữ liệu game)']},
  {k:'hop_hoan',ten:'Hợp hoan',nhom:'Tà đạo',core:['Mảnh tà (ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan) chiếm từ 1/3 số ô đang thông trên kinh mạch thì lưới ngả tà; giữ lưới đủ 5/5/10/20/40/60 năm (Phàm Nhân → Hóa Thần) thì đạo cơ đổi theo, đổi lưới về giữa chừng thì mất số năm đã dồn. (lời game)','Ma niệm làm chiêu tà mạnh thêm và tu nhanh hơn, đột phá không bị trừ. Trần khống ma = 30 + 10 × cảnh giới + bản tâm; vượt trần thì trong trận dễ mất kiểm soát, đột phá dễ tẩu hỏa. (lời game)','Mang mảnh tà là có ma khí: vào đất chính đạo có thể bị nhận ra; thành lớn, sơn môn, chùa soi kỹ nhất. (lời game)']},
  {k:'thi',ten:'Luyện thi',nhom:'Tà đạo',core:['Mảnh tà (ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan) chiếm từ 1/3 số ô đang thông trên kinh mạch thì lưới ngả tà; giữ lưới đủ 5/5/10/20/40/60 năm (Phàm Nhân → Hóa Thần) thì đạo cơ đổi theo, đổi lưới về giữa chừng thì mất số năm đã dồn. (lời game)','Ma niệm làm chiêu tà mạnh thêm và tu nhanh hơn, đột phá không bị trừ. Trần khống ma = 30 + 10 × cảnh giới + bản tâm; vượt trần thì trong trận dễ mất kiểm soát, đột phá dễ tẩu hỏa. (lời game)','Mang mảnh tà là có ma khí: vào đất chính đạo có thể bị nhận ra; thành lớn, sơn môn, chùa soi kỹ nhất. (lời game)','Thi khôi (ngự linh loại "thi") cần tâm pháp đúng loại thông trên kinh mạch. Thể chất Âm Hồn: người luyện thi, dưỡng hồn nuôi thi khôi, quỷ hồn tốn ít ngự lực hơn. (lời + dữ liệu game)']},
  {k:'quy',ten:'Quỷ tu',nhom:'Tà đạo',core:['Mảnh tà (ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan) chiếm từ 1/3 số ô đang thông trên kinh mạch thì lưới ngả tà; giữ lưới đủ 5/5/10/20/40/60 năm (Phàm Nhân → Hóa Thần) thì đạo cơ đổi theo, đổi lưới về giữa chừng thì mất số năm đã dồn. (lời game)','Ma niệm làm chiêu tà mạnh thêm và tu nhanh hơn, đột phá không bị trừ. Trần khống ma = 30 + 10 × cảnh giới + bản tâm; vượt trần thì trong trận dễ mất kiểm soát, đột phá dễ tẩu hỏa. (lời game)','Mang mảnh tà là có ma khí: vào đất chính đạo có thể bị nhận ra; thành lớn, sơn môn, chùa soi kỹ nhất. (lời game)','Quỷ hồn (ngự linh loại "hon") cần tâm pháp đúng loại thông trên kinh mạch. Thể chất Âm Hồn: dưỡng hồn, quỷ hồn tốn ít ngự lực hơn. (lời + dữ liệu game)']},
  {k:'ngu_thu',ten:'Ngự thú',nhom:'Ngự linh',core:['Ngự thú, trùng, khôi lỗi, thi, hồn cần một tâm pháp đúng loại thông trên kinh mạch; tháo tâm pháp thì con loại đó về túi. Mỗi con tốn thần thức theo tư chất và cảnh giới. (lời game)','Linh thú ai cũng nuôi được; ngự thú, trùng tự lớn theo năm và lớn thêm khi cho ăn; tới bình cảnh phải tiến hóa mới lên tiếp. (lời game)']},
  {k:'khoi_loi',ten:'Khôi lỗi',nhom:'Ngự linh',core:['Ngự thú, trùng, khôi lỗi, thi, hồn cần một tâm pháp đúng loại thông trên kinh mạch; tháo tâm pháp thì con loại đó về túi. Mỗi con tốn thần thức theo tư chất và cảnh giới. (lời game)','Khôi lỗi, thi, hồn tự tế luyện chậm hơn, chủ luyện thêm thì lớn nhanh; không vượt cảnh giới chủ. (lời game)']},
  {k:'phu',ten:'Phù tu',nhom:'Nghề',core:['Chế phù: điểm nghề = tính(thần thức) + tính(chỉ số phụ) / 2 (chỉ số chính của luyện đan, chế phù, luyện bảo). Phù dùng giữa trận: công, khống chế, hộ thân; phẩm phù thấp hơn cảnh giới mình thì nhạt đi. (lời game)']},
  {k:'tran',ten:'Trận tu',nhom:'Nghề',core:['Trận nào cũng bày được; sức theo phẩm trận bàn so với đối tượng (thấp ba phẩm trở xuống không tác dụng, cao hơn thì mạnh hơn). Bày giữa trận là hết lượt, mỗi phe tối đa 2 trận, mỗi trận khóa một phần linh lực tối đa tới khi tan; trận nhãn vỡ thì tan. (lời game)']},
  {k:'dan',ten:'Đan tu',nhom:'Nghề',core:['Luyện đan dùng chung điểm nghề với chế phù, luyện bảo (thần thức + chỉ số phụ). (lời game)','Thể chất Bách Thảo: dược kháng chậm, đan hồi trong trận mạnh thêm 50%. (dữ liệu game)']},
  {k:'khi',ten:'Khí tu (luyện bảo)',nhom:'Nghề',core:['Luyện bảo: tinh huyết rút từ thọ nguyên, luyện thành là mất thật; nghề càng cao càng hao ít và càng ít hỏng. (lời game)']},
];
for(const [h,ten] of [['am','Ám tu'],['loi','Lôi tu'],['hoa','Hỏa tu'],['bang','Băng tu'],['phong','Phong tu'],['kim','Kim tu'],['moc','Mộc tu'],['thuy','Thủy tu'],['tho','Thổ tu']]){
  BUILDS_OLD.push({k:'he_'+h,ten,nhom:'Theo hệ',elem:h,core:['Mỗi mảnh kề nhau tương sinh +15%, tương khắc −15%; mảnh sinh kém phẩm góp ít hơn (kém một phẩm +10%, kém hai +5%, kém từ ba không góp). Hệ biến dị (Lôi, Phong, Băng, Ám) tính như hệ gốc, Ám như Thủy. (lời game)','Dị hỏa trang bị: chiêu có hệ trùng hệ dị hỏa (trừ vô sắc) được nhân thêm 6% (Huyền), 8% (Địa), 10% (Thiên), 12% (Tiên), 15% (Thần), 20% (Nghịch Thiên). (code game)'].concat(({am:'Thể chất Cửu U: uy lực hệ Ám +25%. Ám không mặc định là tà: mảnh tà chỉ gồm ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan. (dữ liệu + lời game)',bang:'Thể chất Cửu Âm tuyệt mạch: uy lực hệ Băng +25%, tu luyện nhanh hơn. (dữ liệu game)',hoa:'Thể chất Liệt Dương: uy lực hệ Hỏa +25%, nhưng phản phệ tà công ×1,5. (dữ liệu game)'})[h]?[({am:'Thể chất Cửu U: uy lực hệ Ám +25%. Ám không mặc định là tà: mảnh tà chỉ gồm ma công, tà công, luyện thi, quỷ tu, độc cổ, hợp hoan. (dữ liệu + lời game)',bang:'Thể chất Cửu Âm tuyệt mạch: uy lực hệ Băng +25%, tu luyện nhanh hơn. (dữ liệu game)',hoa:'Thể chất Liệt Dương: uy lực hệ Hỏa +25%, nhưng phản phệ tà công ×1,5. (dữ liệu game)'})[h]]:[])});
}
// Hệ số chung của kinh mạch — đọc từ hàm computeMeridians/gearOutput của game (mọi lối đều dùng)
const KM_COMMON=['Mảnh chỉ "thông" khi nối liền đan điền qua các công pháp kề nhau (pháp khí chỉ cần chạm đan điền hoặc chạm công pháp đã thông); mảnh gắn nhãn nghịch chỉ thông khi kề một mảnh khắc nó. (code game)','Sức mảnh = màu × huyệt × sinh khắc × nội tại × kinh lộ. Màu: 0,85 + 0,45 × độ hợp trung bình của các ô mảnh phủ, tức ×0,85 đến ×1,30; ô cùng hệ = 1, ô xám hoặc cùng họ gốc (Lôi/Phong→Mộc, Băng/Ám→Thủy) = 0,5, khác hệ = 0; mảnh vô sắc đặt lên ô xám = 1, lên ô màu = 0,5. (code game)','Huyệt đạo: mảnh phủ 1 huyệt ×2, mỗi huyệt thêm +0,25. Nội tại tương sinh (mảnh nhiều hệ tự sinh nhau) ×1,1. Kinh lộ (chỉ pháp khí): +10% cho mỗi mảnh cùng họ hệ trên chuỗi, tối đa 5 mảnh (Kiếm cốt 7). (code game)','Tốc độ tu, đột phá, kháng tâm ma, an tức của công pháp chỉ phụ thuộc độ thuần thục và phẩm, KHÔNG nhân theo vị trí/màu/huyệt: ở chế độ Tu luyện chỉ cần mảnh thông và tránh cặp nghịch. Chỉ số, khí huyết, hộ thể, linh lực, uy lực chiêu thì nhân theo sức mảnh. (code game)','Hiệu lực mảnh còn nhân theo phẩm và thuần thục: Phàm phẩm ×0,6; đồ Nghịch Thiên theo cảnh giới (×0,6 tới Trúc Cơ, ×0,85 ở Kim Đan, ×1,15 từ Nguyên Anh); thuần thục ×(0,5 + 0,5 × độ thuần thục), Viên mãn ×1,1; linh lực mảnh vô sắc ×0,85; cùng một món mặc hai lần chỉ tính một. (code game)'];
BUILDS_OLD.forEach(b=>{b.core=KM_COMMON.concat(b.core)});
/* Danh sách phái = bảng `schools` của game (tự theo khi game thêm/đổi phái). Lời giải thích cũ (đã đối chiếu code game) giữ làm chú thích; phái mới thì sinh chú thích từ chính dữ liệu game. */
const BUILDS=[];
const NHOM_ORDER=['Chính đạo','Tà đạo','Ngự linh','Nghề','Theo hệ'];
const REL_TXT={cung:'cùng đạo',hop:'hợp',trung:'trung lập',ky:'kỵ',khac:'khắc'};
function refreshBuilds(){
  const L=SchoolDB.list();if(!L.length)return false;
  const sig=L.map(x=>x.k+x.ten).join('|');if(BUILDS._sig===sig)return true;BUILDS._sig=sig;
  const rev=Object.fromEntries(Object.entries(SchoolDB.LEGACY).filter(([k])=>k!=='he_thuy').map(([a,b])=>[b,a]));
  const nm=k=>SchoolDB.def(k)?.ten||k;
  const out=L.map(sd=>{
    const old=BUILDS_OLD.find(x=>x.k===sd.k)||BUILDS_OLD.find(x=>x.k===rev[sd.k]);
    const nhom=sd.nghe?'Nghề':sd.nl.length?'Ngự linh':sd.heOnly?'Theo hệ':sd.duong==='ta'?'Tà đạo':'Chính đạo';
    const auto=[];
    const flt=[...sd.tags.map(t=>'nhãn «'+t+'»'),...sd.he.map(h=>'hệ '+(ELEMENT_NAMES[h]||h))];
    if(flt.length)auto.push('Game nhận đồ của phái này theo: '+flt.join(', ')+(sd.heOnly?' (chỉ tính món không thuộc phái nào có nhãn riêng).':'.')+' Mỗi món chỉ thuộc một phái; phái chiếm từ '+Math.round(SchoolDB.recognize()*100)+'% số ô đã thông trên kinh mạch (nhiều nhất) thì game nhận bạn theo phái đó. (code game)');
    else if(sd.nl.length)auto.push('Phái ngự linh: không nhận theo nhãn đồ; cần công pháp mở đúng loại ô ngự linh ('+sd.nl.join(', ')+'). (dữ liệu game)');
    if(sd.duong==='ta')auto.push('Tà đạo (dữ liệu game).');
    const rel=Object.entries(sd.qh).map(([k,v])=>nm(k)+': '+(REL_TXT[v]||v));if(rel.length)auto.push('Quan hệ với phái khác: '+rel.join(', ')+'. (dữ liệu game)');
    try{ /* nội tại phái trên đồ (bi_dong_phai) — lời của game */
      const fn=window.tuTien.core['character/schoolPassive']?.schoolPassiveItemLines;let best=null;
      if(typeof fn==='function'){for(const it of C.items.values()){if(!A(it.bi_dong_phai).length||!SchoolDB.matchItem(sd.k,it))continue;if(!best||(it.pham_cap||0)>(best.pham_cap||0))best=it}
        if(best){const ln=fn(best);if(ln&&ln.length)auto.push('Nội tại phái (ví dụ «'+best.ten+'»): '+ln.map(x=>String(x).replace(/\{[^}]+\}/g,'')).join(' · '))}}
    }catch{}
    return{k:sd.k,ten:sd.ten,nhom,duong:sd.duong,nghe:sd.nghe,heOnly:sd.heOnly,elems:sd.he,elem:sd.heOnly?sd.he[0]:undefined,core:(old?old.core:KM_COMMON.slice()).concat(auto)};
  });
  out.sort((a,b)=>NHOM_ORDER.indexOf(a.nhom)-NHOM_ORDER.indexOf(b.nhom));
  const sg=BUILDS._sig;BUILDS.splice(0,BUILDS.length,...out);BUILDS._sig=sg;
  return true;
}
try{refreshBuilds()}catch{}
function buildMatch(b,it){
  if(!b||!it)return false;
  return SchoolDB.matchItem(b.k,it);
}
function itemGroup(it){
  if(it.loai==='cong_phap'||it.loai==='phap_khi'){
    if(it.ngu_linh&&!it.chieu)return 'ngulinh';
    if(!it.chieu)return it.loai==='cong_phap'?'tam':'bd';
    const d=it.chieu?.dang;return d==='cong'?'cong':d==='khong_che'?'kc':'thu';
  }
  if(it.loai==='tran_ban')return 'tran';
  if(it.loai==='phu_luc')return 'phu';
  if(it.loai==='trung_thu')return 'trung';
  if(it.loai==='nguyen_lieu'&&A(it.tag).includes('khoi_loi'))return 'dopho';
  if(it.loai==='di_hoa')return 'dihoa';
  if(it.loai==='dung_cu')return 'dungcu';
  return null;
}
const GROUP_TEN={tam:'Tâm pháp',ngulinh:'Ngự linh (mở ô)',cong:'Chiêu công',kc:'Khống chế',thu:'Thủ / hồi',bd:'Pháp bảo bị động',trung:'Trứng thú',dopho:'Đồ phổ khôi',tran:'Trận bàn',phu:'Phù lục',dihoa:'Dị hỏa',dungcu:'Dụng cụ nghề'};
const BUILD_EXTRA={ngu_thu:['trung'],khoi_loi:['dopho'],tran:['tran','dungcu'],phu:['phu','dungcu'],dan:['dihoa','dungcu'],khi:['dihoa','dungcu'],ma:['tran'],quy:['tran'],am:['dihoa']};
const NGHE_DC={dan:'luyen_dan',khi:'luyen_bao',phu:'che_phu',tran:'tran_phap'};
function buildPicks(b,R){
  const Cc=C,out={};
  for(const it of Cc.items.values()){
    const g=itemGroup(it);if(!g)continue;
    if((it.canh_gioi??0)>R)continue;
    let ok=buildMatch(b,it);
    const extra=BUILD_EXTRA[b.k]||[];
    if(!ok&&extra.includes(g)){
      if(g==='dungcu')ok=it.dung_cu===NGHE_DC[b.k];
      else if(g==='dihoa')ok=!b.elem||b.elems.some(h=>A(it.he).includes(h));
      else if(g==='tran')ok=b.k==='tran'||(b.k==='quy'&&it.tran_phap?.kieu==='cau_hon')||(b.k==='ma'&&it.tran_phap?.kieu==='huyet_te');
      else ok=true;
    }
    if(b.elem&&['trung','dopho','dungcu'].includes(g))ok=false;
    if(b.elem&&(g==='dihoa'||g==='tran')&&!b.elems.some(h=>A(it.he).includes(h)))ok=false;
    if(b.elem&&g==='tran'&&!(it.tran_phap&&it.tran_phap.kieu==='ngu_hanh'))ok=false;
    if(!ok)continue;
    if(g!=='dungcu'&&g!=='dopho'&&g!=='trung'&&!freshAt(it,R))continue;
    const tc=tierCg(it);
    const sc=(it.pham_cap||1)*10+(tc>=R-1?30:0)+(it.theo_kiep?-100:0)+(A(it.tag).includes('chi_khai_bao')?-5:0)
      +(it.chieu?(it.chieu.uy||0)*5:0)+((it.bi_dong&&it.bi_dong.toc_do)||0)*10+(it.ngu_linh&&it.ngu_linh.o?8*it.ngu_linh.o:0);
    (out[g]=out[g]||[]).push({it,sc});
  }
  for(const g of Object.keys(out))out[g]=out[g].sort((a,b)=>b.sc-a.sc).slice(0,g==='dungcu'?2:4).map(x=>x.it);
  return out;
}
// Hệ hợp của lối = 2 hệ xuất hiện nhiều nhất trong các món mang nhãn lối đó (đếm từ content game), không ghi tay
const _buildHeMemo={};
function buildHe(b){
  if(b.elem)return b.elems.slice();
  if(_buildHeMemo[b.k])return _buildHeMemo[b.k];
  const cnt={};for(const it of C.items.values()){if(!(it.loai==='cong_phap'||it.loai==='phap_khi')||!buildMatch(b,it))continue;for(const h of A(it.he))if(h!=='vo_sac')cnt[h]=(cnt[h]||0)+1}
  return _buildHeMemo[b.k]=Object.entries(cnt).sort((x,y)=>y[1]-x[1]).slice(0,2).map(x=>x[0]);
}
function buildFit(b,nv){
  let s=0;const why=[];const Cc=C;
  let onKm=0,inBag=0;
  for(const m of A(nv.kinhMach?.manh)){const it=Cc.items.get(m.item);if(it&&buildMatch(b,it))onKm++}
  for(const [id,n] of Object.entries(nv.tuiDo||{})){const it=Cc.items.get(id);if(n>0&&it&&(it.loai==='cong_phap'||it.loai==='phap_khi')&&buildMatch(b,it))inBag++}
  if(onKm){s+=3*onKm;why.push(onKm+' món trên kinh mạch')}
  if(inBag){s+=inBag;why.push(inBag+' món trong túi')}
  const lc=A(nv.linhCan?.he);
  const hm=buildHe(b).filter(h=>lc.includes(h));
  if(hm.length){s+=4*hm.length;why.push('hợp linh căn '+hm.map(h=>ELEMENT_NAMES[h]||h).join('/'))}
  // Thể chất hợp lối — suy từ đặc tính (dac_tinh) của chính thể chất trong content game, không ghi tay từng thể chất:
  //  · uy_luc_he {hệ: x}  → lối có hệ đó (loc.he của phái)      · <lối>_uy_luc (kiem_uy_luc, doc_uy_luc, the_uy_luc…) → lối trùng tên
  //  · dan_tran / duoc_khang > 0 → Đan tu (thuốc ngấm, đan hồi mạnh)   · ep_bang / ep_am / than_am → hệ băng / ám
  //  · phan_phe (phản phệ tà công): < 1 hợp lối đi đường tà, > 1 kỵ lối đi đường tà
  try{
    const tdef=C.theChat?.get?.(nv.theChat),dt=tdef&&tdef.dac_tinh||{};
    const sch=SchoolDB.def(b.k)||{},locHe=A(sch.he),locTag=A(sch.tags);
    const keyBase=String(b.k).replace(/^school\./,'');
    const wantHe=new Set(Object.keys(dt.uy_luc_he||{}));
    if(dt.ep_bang)wantHe.add('bang');if(dt.ep_am||dt.than_am)wantHe.add('am');
    let fit=0;
    if(locHe.some(h=>wantHe.has(h)))fit=1;
    for(const k of Object.keys(dt)){const m=k.match(/^([a-z_]+)_uy_luc$/);if(m&&(m[1]===keyBase||locTag.includes(m[1])))fit=1}
    if(keyBase==='dan'&&(Number(dt.dan_tran)>0||Number(dt.duoc_khang)>0))fit=1;
    if(Object.keys(dt.giam_ngu_luc||{}).some(k=>A(sch.nl).includes(k)))fit=1; // giảm ngự lực nuôi thú/trùng → phái ngự linh tương ứng
    if(fit){s+=8;why.push('thể chất hợp')}
    const pp=Number(dt.phan_phe);
    if(SchoolDB.isTa(b.k)&&Number.isFinite(pp)){if(pp<1){s+=8;why.push('thể chất giảm phản phệ tà công')}else if(pp>1){s-=6;why.push('thể chất tăng phản phệ tà công ×'+pp)}}
  }catch{}
  return{s,why};
}
const PATH_MUC_F=()=>{const need=Math.round(SchoolDB.recognize()*100);return[
  ['0','Tự do — mạnh nhất, không xét phái'],
  ['1','Nghiêng về phái — ưu tiên đồ của phái, không ép'],
  ['2','Đủ phái — ≥'+need+'% ô thông thuộc phái, còn lại chọn mạnh nhất'],
  ['3','Thuần phái — chỉ đồ của phái (+ tâm pháp nền)']]};
const PATH_HINT=()=>{const need=Math.round(SchoolDB.recognize()*100);return{
  0:'Xếp theo sức mạnh thuần, không quan tâm phái.',
  1:'Đồ của phái được cộng điểm, nhưng không bắt buộc. Game chỉ nhận phái khi ≥'+need+'% ô thông thuộc phái nên mức này có thể chưa đủ.',
  2:'Bắt buộc đủ ≥'+need+'% ô thông thuộc phái (ngưỡng nhận phái của game) để được hưởng nội tại phái; phần còn lại dùng đồ mạnh nhất, kể cả ngoài phái. Nếu túi không đủ đồ phái, tool xếp đồ phái đang có rồi lấp bằng món khác và ghi chú.',
  3:'Chỉ dùng đồ của phái và tâm pháp nền. Nếu phái có quá ít đồ ở cảnh giới này, tool tự nới về mức «Đủ phái». Nếu túi không đủ đồ phái, tool xếp đồ phái đang có rồi lấp bằng món khác và ghi chú.'}};


const MODES=[['danh','Chiến đấu'],['tu','Tu luyện'],['can','Cân bằng']];
const bld={pref:{body:'current',mainElement:'auto',subs:[],school:'tu_do',alignment:'auto'},iters:900,busy:false,results:null,mode:'danh',msg:''};
const opt=(arr,v)=>arr.map(([k,n])=>`<option value="${E(k)}" ${k===v?'selected':''}>${E(n)}</option>`).join('');
function rootText(){const lc=me().linhCan;if(!lc||typeof lc!=='object')return'—';return[({vo:'Vô linh căn',tap:'Tạp linh căn',song:'Song linh căn',thien:'Thiên linh căn',bien_di:'Biến dị linh căn'})[lc.pham]||lc.pham,A(lc.he).map(h=>ELEMENT_NAMES[h]||h).join(' · ')].filter(Boolean).join(' · ')}
function bodyOptions(){const cur=me().theChat,col=C.theChat,out=[['current',`Hiện tại · ${T(col?.get?.(cur)?.ten||cur||'—')}`]];if(col instanceof Map)for(const[id,r] of col)if(id!==cur)out.push([id,T(r?.ten||id)]);return out}

function buildResultHtml(){
  const res=bld.results?.[bld.mode];if(!res)return'';
  const b=res.best,c=res.current,R=b.R||{},P=b.P||{},delta=(b.s??b.score??0)-(c.s??c.score??0);
  let rules=b.rules,audit=b.audit;
  let pieces=A(rules&&rules.pieces);
  if(!pieces.length&&audit&&audit.pieces){
    pieces=A(audit.pieces).map(p=>({name:p.ten||p.name,elements:A(p.he||p.elements),alignment:p.alignment||(p.isEvil?'ta':'chinh'),connected:p.thong??p.connected,heSo:p.heSo}));
  }
  if(!pieces.length&&b.manh){
    pieces=A(b.manh).map((m,i)=>{
      const it=C.items.get(m.item),rm=A(R.manh)[i];
      return{id:m.item,item:m.item,name:it?.ten||m.item,elements:A(it?.he),alignment:isTaItem(it)?'ta':'chinh',connected:rm?!!rm.thong:true,heSo:rm?.heSo};
    });
  }
  if(pieces.length&&R.manh){
    pieces=pieces.map((x,i)=>{
      if(x.heSo!=null)return x;
      const rm=A(R.manh)[i];
      return rm?Object.assign({},x,{heSo:rm.heSo}):x;
    });
  }
  const nEn=b.n||b.enemyCount||0,nghich=R.diemNghich||0,dp=R.biDong?.dot_pha||0;
  const ppMul=Number(C.theChat?.get?.(me().theChat)?.dac_tinh?.phan_phe??1)||1,phaPhe=Math.min(0.15,0.03*nghich*ppMul),dpShow=Math.min(0.12,dp),netBreak=dpShow-phaPhe;
  let grid='';try{
    const gk='vkgrid-'+(b.manh||[]).map(m=>m.item+'@'+m.x+','+m.y+','+(m.xoay||0)).join('|');
    window.__vkGridIc=window.__vkGridIc||new Map();
    const cached=window.__vkGridIc.get(gk);
    grid=(cached||BuildEngine.drawGridGameNow(BuildEngine.nvNow(),b.manh)).replace('class="vk-img"','class="grid-img" data-gk="'+(gk.length>200?gk.slice(0,200):gk).replace(/"/g,'')+'"');
    if(!cached){const nvA=BuildEngine.nvNow(),mA=b.manh;BuildEngine.drawGridIcons(nvA,mA).then(h=>{if(!h)return;window.__vkGridIc.set(gk,h);const key=(gk.length>200?gk.slice(0,200):gk).replace(/"/g,'');document.querySelectorAll('img.grid-img').forEach(el=>{if(el.dataset.gk===key){const m=/src="([^"]+)"/.exec(h);if(m)el.src=m[1]}})}).catch(()=>{})}
  }catch{}
  const modeNote=bld.mode==='danh'?'Bộ Chiến đấu tối ưu số trận thắng trên trận mẫu.'
    :bld.mode==='tu'?'Bộ Tu luyện chuyên bế quan/đột phá: bắt buộc có đột phá công pháp đến trần 12%; vượt trần thì dồn sang tốc độ tu luyện + kháng tâm ma; không để điểm nghịch (mỗi điểm −3% đột phá × phản phệ thể chất, tối đa −15%). Số thắng chỉ để tham khảo.'
    :'Bộ Cân bằng: giữ số thắng trận mẫu ở mức khá và vẫn có đột phá + tốc độ tu luyện, hạn chế điểm nghịch.';
  // Chỉ mảnh thông. Format: Tên · Hệ/Cảnh/xHệSố  (vd Thủy/Hóa Thần/x1.25) — không kèm phẩm
  pieces=pieces.filter(x=>x.connected!==false);
  const pieceRows=pieces.map((x,idx)=>{
    const he0=A(x.elements)[0]||'vo_sac';
    const col=HE_COLOR[he0]||HE_COLOR.vo_sac||'#a39b8c';
    const heTxt=A(x.elements).map(h=>ELEMENT_NAMES[h]||h).join('/')||'—';
    const it=C.items.get(x.id)||C.items.get(x.item);
    const cgTxt=it!=null&&it.canh_gioi!=null?cgTen(it.canh_gioi):(x.cap||'—');
    const hs=x.heSo!=null?x.heSo:null;
    const mid=E(heTxt)+'/'+E(String(cgTxt))+'/'+(hs!=null?('x'+F(hs)):'x?');
    return '<div class="row" style="align-items:center;gap:6px;padding:3px 0;border-bottom:1px dashed rgba(43,43,43,.07)">'
      +'<span style="width:1.4em;text-align:right;opacity:.65;flex:none">'+String(idx+1)+'</span>'
      +'<i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:'+col+';flex:none"></i>'
      +'<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">'+E(x.name)+' · '+mid+'</span></div>';
  }).join('');
  // ── Trình bày dạng văn bản từng dòng; số liệu theo chỉ số trong game (không dùng "điểm heuristic") ──
  const cur=c||{},cR=cur.R||{},cP=cur.P||{};
  const kv=(lab,val,cls)=>'<div class="row"><span>'+lab+'</span><b'+(cls?' class="'+cls+'"':'')+' style="text-align:right">'+val+'</b></div>';
  const head=t=>'<div class="sub" style="margin:10px 0 2px"><b style="color:var(--gold)">'+t+'</b></div>';
  const sg=(n,o,f,eps)=>{const ff=f||(x=>x);n=Number(n);o=Number(o);if(!Number.isFinite(n))return '—';if(!Number.isFinite(o))return F(ff(n));const d=n-o;if(Math.abs(d)<(eps||1e-9))return F(ff(n));return F(ff(o))+' → '+F(ff(n))+' <small>('+(d>0?'+':'−')+F(Math.abs(ff(d)))+')</small>'};
  const clsD=(n,o,upGood=true)=>!Number.isFinite(n-o)||Math.abs(n-o)<1e-9?'':((n>o)===upGood?'ok':'r');
  const pct=x=>x*100;
  const sp=BuildEngine.spiritModel(P),spC=BuildEngine.spiritModel(cP);
  const cultN=BuildEngine.cultOf(b.manh),cultC=BuildEngine.cultOf(c&&c.manh);
  const tocN=BuildEngine.tocReal(R),tocC=BuildEngine.tocReal(cR);
  const winsN=b.wins??0,winsC=cur.wins??0;
  const hpN=P.khiHuyetToiDa||0,hpC=cP.khiHuyetToiDa||0;
  const kRaw=R.biDong?.khang_tam_ma||0,kRawC=cR.biDong?.khang_tam_ma||0;
  const kDmc=x=>{try{const K=BuildEngine.core;if(K&&K.dmc&&x>0){const q=K.dmc(x);if(Number.isFinite(q))return q}}catch{}return x};
  const nghichC=cR.diemNghich||0,dpC=cR.biDong?.dot_pha||0;
  const netC=Math.min(0.12,dpC)-Math.min(0.15,0.03*nghichC*ppMul);
  const chgTxt=[];
  const pushC=(lab,n,o,f,eps,upGood=true)=>{n=Number(n);o=Number(o);if(!Number.isFinite(n)||!Number.isFinite(o))return;const d=n-o;if(Math.abs(d)<eps)return;const v=f?f(Math.abs(d)):Math.abs(d);chgTxt.push('<span class="'+((d>0)===upGood?'ok':'r')+'">'+lab+' '+(d>0?'+':'−')+(typeof v==='string'?v.replace('.',','):F(v))+'</span>')};
  pushC('trận mẫu thắng',winsN,winsC,null,1);
  pushC('khí huyết',hpN,hpC,Math.round,1);
  if(sp.n||spC.n)pushC('uy lực/lượt',sp.avgUy,spC.avgUy||0,Math.round,1);
  pushC('linh lực hồi/lượt',P.linhLucMoiLuot||0,cP.linhLucMoiLuot||0,null,.05);
  pushC('tốc độ tu luyện',tocN,tocC,x=>Math.round(pct(x)*10)/10+'%',.005);
  if(cultN&&cultC&&cultN.tuVi!=null&&cultC.tuVi!=null)pushC('tu vi/năm',cultN.tuVi,cultC.tuVi,x=>Math.round(x*100)/100,.01);
  if(cultN&&cultC)pushC('tỉ lệ đột phá',cultN.tiLe,cultC.tiLe,x=>Math.round(pct(x)*10)/10+'%',.0005);
  pushC('điểm nghịch',nghich,nghichC,null,1,false);
  const sumLine=b.same?'<span class="tag g">Cách xếp hiện tại đã là bộ tốt nhất tool tìm được</span>'
    :(chgTxt.length?'<div style="margin:2px 0 6px"><b>So với bộ đang dùng:</b> '+chgTxt.join(' · ')+'</div>':'<span class="tag">Không khác biệt đáng kể so với bộ đang dùng</span>');
  const skills=A(P.chieu).map(x=>'<div class="row"><span>'+E(String(x.ten||'?'))+' <small>· '+E(DANG_NAME[x.dang]||x.dang||'')+'</small></span><span style="text-align:right">uy '+F(Math.round(x.uy||0))+' · phí '+F(x.phi||0)+' · '+((x.hoi||0)>0?'hồi '+F(x.hoi)+' lượt':'mỗi lượt')+'</span></div>').join('');
  const csR=R.biDong?.chi_so||{},csTxt=Object.entries(csR).filter(([,v])=>v).map(([k,v])=>E((STAT_VN[k]||k))+' '+(v>0?'+':'')+F(v)).join(' · ');
  const setHtml=(()=>{try{
    const bag=me().tuiDo||{},onGrid=new Map();
    A(b.manh).forEach((m,i)=>{const rm=A(R.manh)[i];onGrid.set(m.item,rm?!!rm.thong:true)});
    const cnt={};
    for(const [id,th] of onGrid){const sid=C.setOfItem?.get?.(id);if(!sid)continue;if(th)cnt[sid]=(cnt[sid]||0)+1;else if(!(sid in cnt))cnt[sid]=0}
    const bits=[];
    const TX={toc_do:['tốc độ tu luyện',x=>'+'+F(x*100)+'%'],dot_pha:['đột phá',x=>'+'+F(x*100)+'%'],khi_huyet:['khí huyết',x=>'+'+F(x*100)+'%'],ho_the:['hộ thể',x=>'+'+F(x*100)+'%'],khang_tam_ma:['kháng tâm ma',x=>'+'+F(x*100)+'%'],an_tuc:['an tức',x=>'+'+F(x)]};
    const EFN0={poison:['Trúng độc',5],burn:['Thiêu đốt',5],bleed:['Xuất huyết',5],empower:['Cường hóa quyền cước',1],chill:['Hàn khí',3],haste:['Ngự phong',1],sunder:['Phá giáp',2],decay:['Tuyệt hồi',2],regen:['Hồi xuân',1],shieldBreak:['Phá thuẫn',1],cleanse:['Tịnh hóa',1],endure:['Bất khuất',1],detonate:['Dẫn bạo',1],steal:['Đoạt linh',1]};
    const EFN=new Proxy(EFN0,{get(t,k){if(typeof k!=='string')return t[k];try{const r=(_gx('STATUS_RULES')||{})[k];if(r&&r.name)return[T(r.name),Number(r.maxStack)||1]}catch{}return t[k]}});
    const pc=x=>Math.round((x==null?1:x)*100);
    const efVn=e=>{const k=e.kind,nm=e.kind==='mark'?(e.markName||{loi_an:'Lôi ấn',huyet_an:'Huyết ấn',hon_an:'Hồn ấn'}[e.mark]||'Ấn ký'):(EFN[k]?EFN[k][0]:k),all=e.scope==='allies';
      if(k==='chill')return nm+' · '+pc(e.chance)+'% · '+e.turns+' lượt · gây −'+Math.round((e.ratio||0)*0.5*100)+'% mỗi tầng · 3 tầng thì đóng băng';
      if(k==='haste')return nm+' · '+(all?'cả phe':'bản thân')+' · '+e.turns+' lượt'+(all?'':' từ lượt sau')+' · chiêu cùng phẩm trở xuống đang chờ hồi −1 mỗi lượt, trừ chiêu này';
      if(k==='sunder')return nm+' · '+pc(e.chance)+'% · '+e.turns+' lượt · nhận +'+pc(e.ratio)+'% · hộ thể −25% mỗi tầng';
      if(k==='shieldBreak'){const r=pc(e.ratio==null?0.5:e.ratio);return nm+' · '+pc(e.chance)+'% · '+e.turns+' lượt · xé '+r+'% thuẫn đang có, thuẫn mới −'+r+'%'}
      if(k==='detonate')return nm+' · nổ '+pc(e.ratio==null?0.8:e.ratio)+'% sát thương còn lại của vết thương theo lượt ('+A(e.kinds||['poison','burn','bleed']).map(x=>EFN[x]?EFN[x][0]:x).join(', ')+')';
      if(k==='steal')return nm+' · '+pc(e.chance)+'% · cướp '+(e.count||1)+' hiệu ứng tốt của địch';
      if(k==='cleanse')return nm+' · '+(all?'cả phe':'bản thân')+' · gỡ '+(e.count||1)+' hiệu ứng hại';
      if(k==='endure')return nm+' · '+(all?'cả phe':'bản thân')+' · '+e.turns+' lượt · hộ thể +'+pc(e.ratio==null?0.2:e.ratio)+'%, đỡ một đòn chết (mỗi trận một lần)';
      if(k==='decay')return nm+' · '+pc(e.chance)+'% · '+e.turns+' lượt · mục tiêu hồi khí huyết −'+pc(e.ratio)+'% mỗi tầng';
      if(k==='regen')return nm+' · '+(all?'cả phe':'bản thân')+' · '+e.turns+' lượt · hồi khí huyết mỗi lượt';
      if(k==='slow')return nm+' · '+pc(e.chance)+'% · '+e.turns+' lượt · chiêu địch đang hồi bị chậm thêm (mỗi lần vào hồi chỉ chậm một lần)';
      if(k==='afterimage')return nm+' · '+(all?'cả phe':'bản thân')+' · giảm '+pc(e.ratio)+'% đòn đánh một mục tiêu kế tiếp';
      if(k==='charge')return nm+' · bản thân · chiêu công kế tiếp nhân thêm '+pc(e.ratio)+'% sát thương trực tiếp';
      if(k==='reflect')return nm+' · bản thân'+(e.turns!=null?' · '+e.turns+' lượt':'')+' · trả lại sát thương cho kẻ đánh trúng'+(e.ratio!=null?' ('+pc(e.ratio)+'%)':'');
      /* hiệu ứng lạ (game thêm sau này): chỉ ghi những trường có thật, không bịa số */
      const st=EFN[k];
      return nm+(e.chance!=null?' · '+pc(e.chance)+'%':'')+(all?' · cả phe':'')+(e.turns!=null?' · '+e.turns+' lượt':'')+(e.ratio!=null?' · tỉ lệ '+pc(e.ratio)+'%':'')+(e.count!=null?' · '+e.count+' hiệu ứng':'')+(st&&st[1]>1?' · tối đa '+st[1]+' tầng':'')};
    const SCN={single:'đơn mục tiêu',spread:'lan',all:'toàn bộ địch',self:'bản thân',allies:'đồng đội'};
    const effTxt=(ef,tt)=>{const o=[];const bd=ef.bi_dong||{};for(const[k,v]of Object.entries(bd)){if(k==='chi_so'){for(const[k2,v2]of Object.entries(v||{}))o.push(E(STAT_VN[k2]||k2)+' +'+F(v2))}else if((_gx('SCALAR_DEFS')||{})[k]||!TX[k])o.push(E(bdLabel(k,v)));else o.push(TX[k][0]+' '+TX[k][1](v))}
      const cb=ef.chieu_bo;if(cb){const q=[];if(cb.uy)q.push('uy lực +'+F(cb.uy*100)+'%');if(cb.phi)q.push('phí −'+F(cb.phi*100)+'%');if(cb.hoi)q.push('hồi −'+cb.hoi+' lượt');A(cb.effects).forEach(x=>q.push(E(efVn(x))));if(q.length)o.push('Chiêu của bộ: '+q.join(', '))}
      const ch=ef.chieu;if(ch){const q=[E(DANG_NAME[ch.dang]||ch.dang||''),'uy '+F(ch.uy)];const sc=ch.scope||(ch.dang==='thu'||ch.dang==='hoi_phuc'?'self':'single');q.push('phạm vi '+(SCN[sc]||sc));if(ch.controlTurns)q.push('khống chế '+ch.controlTurns+' lượt'+(ch.controlChance!=null?' ('+pc(ch.controlChance)+'%)':''));if(ch.shieldTurns)q.push('thuẫn '+ch.shieldTurns+' lượt');if(ch.devour)q.push('nuốt');A(ch.effects).forEach(x=>q.push(E(efVn(x))));
        o.push('Chiêu hợp kích «'+E(String(T(ch.ten||'')))+'»: tự phát sau mỗi '+(tt||3)+' chiêu của bộ — '+q.join(' · '))}
      return o.join('<br>')};
    for(const sid of Object.keys(cnt)){const st=C.itemSets?.get?.(sid);if(!st)continue;const n=cnt[sid],tot=A(st.mon).length;
      const tiers=Object.keys(st.bac||{}).map(Number).sort((x,y)=>x-y);const act=tiers.filter(t=>t<=n);
      const full=n>=tot;
      let h='<div style="margin:6px 0 2px"><b>Bộ '+E(String(T(st.ten||sid)))+'</b> — <b class="'+(act.length?'ok':'r')+'">'+n+'/'+tot+' món'+(full?' · ĐỦ BỘ':act.length?' · kích hoạt bậc '+act.join(', '):' · chưa kích hoạt (cần ≥2 món)')+'</b></div>'+(st.mo_ta?'<div class="sub" style="padding-left:10px">'+E(String(T(st.mo_ta)))+'</div>':'');
      h+=A(st.mon).map(id=>{const it=C.items.get(id)||{},ten=it.ten||id,st2=onGrid.has(id)?(onGrid.get(id)?'<span class="ok">✓ đang xếp trên kinh mạch</span>':'<span class="r">⚠ xếp nhưng đứt mạch</span>'):((bag[id]||0)>0?'<span class="ok">● có trong túi (chưa xếp)</span>':'<span class="r">✗ chưa có</span>');
        return '<div class="row" style="padding-left:10px"><span>'+E(String(T(ten)))+' <small>· '+E(cgTen(it.canh_gioi??0))+' · '+E(PHAM_TEN[(it.pham_cap||1)-1]||'')+'</small></span><span style="text-align:right">'+st2+'</span></div>'}).join('');
      h+=tiers.map(t=>{const ef=st.bac[t]||{};const on=t<=n;return '<div class="sub" style="padding-left:10px;opacity:'+(on?1:.6)+'">'+(on?'✓':'○')+' '+t+' món'+(t===tot?' (đủ bộ)':'')+': '+effTxt(ef,st.tich_the)+'</div>'}).join('');
      bits.push(h)}
    return bits.length?head('Bộ đồ')+bits.join(''):''}catch(e){return ''}})();
  const psTxt=(()=>{try{
    const ps=BuildEngine.pathShareInfo(A(b.manh).map(m=>({item:m.item,cells:null,m})));
    const want=bld.path&&bld.path.w>0?bld.path.k:'';
    const rec=SchoolDB.recognition(A(b.manh).map((m,i)=>{const it=C.items.get(m.item);const n=A(R.manh)[i]&&A(A(R.manh)[i].o).length||cellCount(it);return{id:m.item,n,thong:A(R.manh)[i]?!!A(R.manh)[i].thong:true}}));
    const nm=k=>SchoolDB.def(k)?.ten||k||'—';
    const need=Math.round(rec.need*100);
    let line;
    if(rec.best)line='Game nhận: <b>'+E(nm(rec.best))+'</b> ('+F(rec.share*100)+'% ô thông)';
    else line='Chưa phái nào đạt '+need+'%'+(rec.top?' (cao nhất: '+E(nm(rec.top))+' '+F(rec.share*100)+'%)':'');
    let ok=true,tail='';
    if(want&&!SchoolDB.gridRecognized(want)){ok=true;tail=' · game không nhận «'+E(nm(want))+'» qua ô kinh mạch (phái này không có bộ lọc đồ); tool đòi ≥2 món ngự linh phù hợp — hiện có '+A(b.manh).filter(m=>SchoolDB.matchItem(want,C.items.get(m.item))).length+' món'}
    else if(want&&SchoolDB.shadowOf(want)){const par=SchoolDB.shadowOf(want);ok=rec.best===par;tail=' · game không tính riêng «'+E(nm(want))+'»: các món của phái này được game tính vào «'+E(nm(par))+'»'+(ok?' ✓':' ⚠ chưa đạt '+need+'% của «'+E(nm(par))+'»')}
    else if(want){ok=rec.best===want;tail=ok?' ✓ đúng phái đã chọn':' ⚠ chưa đạt '+need+'% của «'+E(nm(want))+'»'+((rec.shares[want]||0)>0?' (đang '+F((rec.shares[want]||0)*100)+'%)':'')}
    return kv('Phái game sẽ nhận',line+tail,ok?'ok':'r')
      +kv('Đường tu',F(ps.shareEvil*100)+'% ô tà → '+(ps.path==='ta'?'Tà đạo':'Chính đạo')+(ps.okAlign?'':' ⚠ lệch hướng đã chọn'),ps.okAlign?'ok':'r');
  }catch(e){return''}})();
  const spOk=sp.sustain,deadN=(rules&&rules.dead)||(b.mq&&b.mq.dead)||0;
  const shortTxt=(()=>{try{
    const sh=b.short;if(!sh)return '';
    const name=E(SchoolDB.def(sh.school)?.ten||sh.school),used=A(b.manh).filter(m=>SchoolDB.matchItem(sh.school,C.items.get(m.item))).length;
    if(sh.nl)return '<div style="margin:0 0 8px;padding:8px;border:1px solid var(--gold);border-radius:6px"><b>Ghi chú:</b> Trong túi chỉ có <b>'+sh.n+'</b> món ngự linh hợp «'+name+'» (cần ít nhất 2). '+(used?'Tool đã xếp <b>'+used+'</b> món đó, các ô còn lại lấp bằng món mạnh nhất.':'Bộ này không đặt được món đó, nên xếp theo món mạnh nhất.')+'</div>';
    const head=sh.n?'Trong túi chỉ có <b>'+sh.n+'</b> món «'+name+'» dùng được, chưa đủ để lấp kinh mạch mà vẫn giữ ngưỡng nhận phái. Tool đã xếp <b>'+used+'</b> món «'+name+'», các ô còn lại lấp bằng món mạnh nhất.'
      :'Trong túi chưa có món «'+name+'» nào dùng được, nên tool xếp theo món mạnh nhất.';
    return '<div style="margin:0 0 8px;padding:8px;border:1px solid var(--gold);border-radius:6px"><b>Ghi chú:</b> '+head+' Game có nhận phái hay không: xem dòng «Phái game sẽ nhận».</div>';
  }catch(e){return ''}})();
  const fixTxt=A(b.fixed).length?'<div class="sub" style="margin:0 0 8px"><b>Giữ nguyên chỗ:</b> «'+A(b.fixed).map(id=>E(C.items.get(id)?.ten||id)).join('», «')+'» đang lắp nhưng không còn trong túi, game không cho dời và tháo ra là mất.</div>':'';
  // Chọn «Đủ phái» / «Thuần phái» mà trong túi quá ít đồ phái đó thì bộ bị co còn vài món (để giữ đúng ngưỡng nhận phái) → nói rõ trước khi người chơi bấm xếp
  const thinTxt=(()=>{try{
    const k=bld.path&&bld.path.w>=2?bld.path.k:'';if(!k||k==='tu_do'||b.same||b.short)return '';
    const open=A(me().kinhMach?.trangThai).filter(x=>x==='thong').length,used=A(R.manh).reduce((n,x)=>n+(x&&x.thong?A(x.o).length:0),0);
    if(!open||used>=open*.5)return '';
    return '<div style="margin:0 0 8px;padding:8px;border:1px solid #a3342b;border-radius:6px"><b class="r">⚠ Bộ này rất yếu:</b> không đủ đồ «'+E(SchoolDB.def(k)?.ten||k)+'» để vừa đạt ngưỡng nhận phái vừa lấp kinh mạch, nên chỉ dùng '+used+'/'+open+' ô. Muốn mạnh hơn, hãy chọn «Nghiêng về phái» hoặc không chọn phái rồi phân tích lại.</div>';
  }catch(e){return ''}})();
  const _html=(function(){return '<div class="panel"><div class="sub" style="margin-bottom:6px">'+modeNote+((b.hypo||bld.hypo)?' <b>[Giả định]</b>':'')+'</div>'+shortTxt+fixTxt+thinTxt+(A(b.missing).length?missingOrderHtml(b.missing):'')
    +sumLine
    +'<div class="grid" style="margin-top:6px">'+grid+'</div>'
    +'<div style="margin-top:10px"><div class="sub" style="margin-bottom:4px"><b>Từng mảnh trên kinh mạch ('+pieces.length+')</b></div>'
    +(pieces.length?pieceRows:'<div class="sub">Không đọc được danh sách mảnh.</div>')
    +'<details class="vk-det" style="margin-top:12px"'+(window.__vkDetOpen?' open':'')+' ontoggle="window.__vkDetOpen=this.open"><summary style="cursor:pointer;font-weight:700;color:var(--gold);padding:6px 0">▸ Thông số chi tiết (chiến đấu · chiêu thức · tu luyện · bộ đồ)</summary>'
    +head('Chiến đấu')
    +kv('Thắng trận mẫu',sg(winsN,winsC,null,.5)+' / '+nEn,clsD(winsN,winsC))
    +kv('Khí huyết tối đa',sg(hpN,hpC,Math.round,.5),clsD(hpN,hpC))
    +kv('Linh lực hồi mỗi lượt',sg(P.linhLucMoiLuot||0,cP.linhLucMoiLuot||0,null,.05),clsD(P.linhLucMoiLuot||0,cP.linhLucMoiLuot||0))
    +kv('Linh lực tối đa (bình)',sg(P.linhLucToiDa||0,cP.linhLucToiDa||0,null,.05),clsD(P.linhLucToiDa||0,cP.linhLucToiDa||0))
    +kv('Uy lực trung bình mỗi lượt (xoay vòng chiêu)',sp.n?sg(sp.avgUy,spC.avgUy||0,Math.round,.5):'—',sp.n?clsD(sp.avgUy,spC.avgUy||0):'')
    +(sp.n?kv('Linh lực tiêu hao mỗi lượt',F(Math.round(sp.D*10)/10)+' <small>(tổng phí các chiêu tung trong 1 lượt, ~'+F(Math.round(sp.castRate*10)/10)+' chiêu/lượt; lượt mở màn dồn tối đa '+F(Math.round(sp.burst*10)/10)+')</small>'):'')
    +kv('Đủ linh lực ra chiêu',(sp.D<=sp.ll+1e-9&&spOk?'✓ đủ':'⚠ thiếu')+' <small>(tiêu '+F(Math.round(sp.D*10)/10)+'/lượt '+(sp.D<=sp.ll+1e-9?'≤':'>')+' hồi '+F(sp.ll)+'/lượt; tung được '+F(Math.round(sp.eff*100))+'% số chiêu đến hạn)</small>',(sp.D<=sp.ll+1e-9&&spOk)?'ok':'r')
    +(R.biDong?.ho_the?kv('Hộ thể',F(pct(R.biDong.ho_the))+'%'):'')
    +(R.biDong?.an_tuc?kv('An tức',F(R.biDong.an_tuc)):'')
    +head('Chiêu thức ('+A(P.chieu).length+')')+(skills||'<div class="sub">Không có chiêu.</div>')
    +head('Tu luyện & đột phá')
    +kv('Tốc độ tu luyện','+'+sg(pct(tocN),pct(tocC),null,.5)+'%'+((R.biDong?.toc_do||0)-tocN>0.02?' <span class="sub">(gốc +'+F(Math.round(pct(R.biDong.toc_do)))+'%, vượt sức dẫn kinh mạch nên bị nén)</span>':''),clsD(tocN,tocC))
    +(cultN&&cultN.tuVi!=null?kv('Tu vi mỗi năm bế quan (theo game)',sg(cultN.tuVi,cultC&&cultC.tuVi!=null?cultC.tuVi:cultN.tuVi,x=>Math.round(x*100)/100,.01),cultC&&cultC.tuVi!=null?clsD(cultN.tuVi,cultC.tuVi):''):'')
    +(cultN?kv('Tỉ lệ đột phá (theo game)',sg(pct(cultN.tiLe),pct(cultC?cultC.tiLe:cultN.tiLe),x=>Math.round(x*10)/10,.05)+'%',cultC?clsD(cultN.tiLe,cultC.tiLe):''):'')
    +kv('Đột phá từ công pháp','+'+F(dp*100)+'%'+(dp>0.12?' → kẹp '+F(dpShow*100)+'% (trần của game)':''))
    +kv('Điểm nghịch',nghich+(nghich>0?' (−'+F(phaPhe*100)+'% đột phá)':'')+(nghichC!==nghich?' <small>(hiện tại '+nghichC+')</small>':''),nghich>0?'r':'')
    +kv('Đột phá thực (sau trừ nghịch)',(netBreak>=0?'+':'')+F(netBreak*100)+'%'+(Math.abs(netBreak-netC)>1e-9?' <small>(hiện tại '+(netC>=0?'+':'')+F(netC*100)+'%)</small>':''),netBreak<0?'r':'')
    +(kRaw>0?kv('Kháng tâm ma',F(kDmc(kRaw)*100)+'%'+(kDmc(kRaw)<kRaw-1e-6?' <small>(thô '+F(kRaw*100)+'%, game nén)</small>':'')+(Math.abs(kRaw-kRawC)>1e-9?' <small>(hiện tại '+F(kDmc(kRawC)*100)+'%)</small>':'')):'')
    +(csTxt?kv('Chỉ số cộng thêm',csTxt):'')
    +head('Kinh mạch')
    +kv('Thông mạch',(b.mq?.connected||0)+'/'+A(b.manh).length+(deadN?' · '+deadN+' mảnh đứt mạch':''),deadN?'r':'ok')
    +psTxt
    +setHtml
    +'</details>'
    +'</div></div>';})();
  return _html.replace(/[−-]?\bNaN\b/g,'—').replace(/\bInfinity\b/g,'—');
}
VIEWS.build=()=>{
  const p=bld.pref;
  const nv=me();
  gameTablesSync();try{refreshBuilds()}catch{}const R0=Math.max(0,Math.min(cgTop(),Number(nv.canhGioi)||0));
  if(bld.path&&bld.path.k)bld.path.k=SchoolDB.norm(bld.path.k);
  if(p.school)p.school=SchoolDB.norm(p.school);
  if(!bld.path)bld.path={k:(p.school&&p.school!=='tu_do')?p.school:'',w:(p.school&&p.school!=='tu_do')?1:0};

  const lc=nv.linhCan||{};
  const heList=A(lc.he).filter(Boolean);
  const mainHe=heList[0]||'auto';
  const subHe=heList.slice(1);
  const pathK=bld.path.k||'';
  const pathW=bld.path.w||0;
  const school=pathK&&pathW>0?pathK:'tu_do';
  const align=SchoolDB.wantsTa(school)?'ta':'auto';
  p.body='current';
  p.mainElement=mainHe==='auto'?'auto':mainHe;
  p.subs=subHe.slice();
  p.school=school;
  p.alignment=align;

  const ranked=BUILDS.map(b=>({b,f:buildFit(b,nv)})).sort((a,c)=>c.f.s-a.f.s);
  const curB=pathK?BUILDS.find(x=>x.k===pathK):null;
  const R=bld.buildR!=null?bld.buildR:R0;
  bld.buildR=R;

  const nhomList=[...new Set(BUILDS.map(b=>b.nhom))];
  const optB=b=>'<option value="'+E(b.k)+'" '+(b.k===pathK?'selected':'')+'>'+E(b.ten)+'</option>';
  const schoolSel='<select id="b-school" class="grow" title="Danh sách phái đọc từ game">'+'<option value="tu_do" '+(!pathK?'selected':'')+'>Không chọn phái</option>'+nhomList.map(n=>'<optgroup label="'+E(n)+'">'+BUILDS.filter(b=>b.nhom===n).map(optB).join('')+'</optgroup>').join('')+'</select>';
  const wSel='<select id="b-pw" class="grow" '+(pathK?'':'disabled ')+'title="'+E(PATH_HINT()[pathW]||'')+'">'+PATH_MUC_F().map(([v,t])=>'<option value="'+v+'" '+(String(pathW)===v?'selected':'')+'>'+E(t)+'</option>').join('')+'</select>';
  const gapSel='<select id="b-gap" class="grow" title="Đồ thấp phẩm hơn mức này (so với phẩm chuẩn của cảnh giới) không được nhét chỉ để lấp ô trống">'+[['1','Lấp hố: chỉ đồ sát phẩm chuẩn (kém ≤1 bậc)'],['2','Lấp hố: cho đồ kém ≤2 bậc'],['3','Lấp hố: cho đồ kém ≤3 bậc'],['9','Lấp hố: nhét gì cũng được']].map(([k,n])=>'<option value="'+k+'" '+(String(bld.fillGap??2)===k?'selected':'')+'>'+n+'</option>').join('')+'</select>';
  const dirSel='<select id="b-dir" class="grow" title="Tính cả 3 thì các hướng dùng cách xếp của nhau, có khi mạnh hơn hẳn. Chỉ tính một hướng thì chờ ngắn hơn nhưng bộ có thể yếu hơn.">'+[['','Tính cả 3 hướng'],...MODES.map(([k,n])=>[k,'Chỉ '+n+' (nhanh, có thể yếu hơn)'])].map(([k,n])=>'<option value="'+k+'" '+((bld.only||'')===k?'selected':'')+'>'+E(n)+'</option>').join('')+'</select>';
  const itSel='<select id="b-it" class="grow" title="Mức cao hơn tính kèm cả các mức thấp hơn rồi giữ bộ tốt nhất, nên không ra điểm thấp hơn nhưng chờ lâu hơn. Từ «Tính kỹ», mức «Đủ phái» còn thử thêm bộ thuần phái">'+[['400','Nhanh'],['900','Cân bằng'],['1600','Tính kỹ'],['2800','Rất kỹ']].map(([k,n])=>'<option value="'+k+'" '+(String(bld.iters)===k?'selected':'')+'>Mức tính: '+n+'</option>').join('')+'</select>';
  const rSel='<div class="chips" style="flex-wrap:wrap;margin:6px 0">'+cgRange(1).map(r=>'<button type="button" class="chip '+(r===R?'on':'')+'" data-br="'+r+'">'+E(cgTen(r))+(r===R0?' · hiện':'')+'</button>').join('')+'</div>';

  let picksHtml='';
  if(curB){
    const picks=buildPicks(curB,R);
    const ORDER=['tam','ngulinh','cong','kc','thu','bd','trung','dopho','tran','phu','dihoa','dungcu'];
    const row=it=>{
      const own=(nv.tuiDo&&nv.tuiDo[it.id]>0)||A(nv.kinhMach?.manh).some(m=>m.item===it.id);
      return '<div class="row"><span><b>'+E(it.ten)+'</b>'+(own?' <span class="tag g">có</span>':'')+'<small> · '+E(A(it.he).map(h=>ELEMENT_NAMES[h]||h).join('/')||'—')+' · '+E(PHAM_TEN[(it.pham_cap||1)-1]||'')+' · từ '+E(cgTen(it.canh_gioi??0))+'</small></span><b>'+(it.gia?'~'+F(it.gia):'—')+'</b></div>';
    };
    picksHtml=ORDER.filter(g=>picks[g]?.length).map(g=>'<div class="sub" style="margin-top:8px"><b>'+E(GROUP_TEN[g])+'</b></div>'+picks[g].map(row).join('')).join('')||'<div class="sub">Chưa có món phù hợp ở cảnh giới này trong content.</div>';
  }
  const fitLine=ranked.slice(0,3).map(x=>'<b>'+E(x.b.ten)+'</b>'+(x.f.why.length?' ('+E(x.f.why.join(', '))+')':'')).join(' · ');
  const theChatTen=T(C.theChat?.get?.(nv.theChat)?.ten||nv.theChat||'—');
  const nLoad=Math.max(1,A(nv.kinhMach?.loadouts).length||1);
  const hePhuTxt=subHe.length?subHe.map(h=>ELEMENT_NAMES[h]||h).join(', '):'—';

  const applyBar=bld.results?('<div style="margin:8px 0">'
    +'<div class="bar" style="flex-wrap:wrap;gap:6px">'
    +[0,1,2].map(i=>'<button type="button" class="btn '+(i===0?'pri':'')+'" data-apply-slot="'+i+'" '+(i>=nLoad?'disabled':'')+'>Xếp vào bộ '+(i+1)+(i>=nLoad?' (chưa mở)':'')+'</button>').join('')
    +'</div>'
    +(bld.results[bld.mode]?.best?.dh?.length?'<div class="sub" style="margin-top:6px">Đồng hành ra trận với bộ này (bấm xếp thì tool tự cho ra trận): '+E((l=>{const m=new Map();for(const x of l)m.set(x.name,(m.get(x.name)||0)+1);return [...m].map(([n,k])=>k>1?n+' ×'+k:n).join(', ')})(bld.results[bld.mode].best.dh))+'</div>':'')
    +(nLoad>1&&MODES.every(([k])=>bld.results[k])?'<div class="bar" style="margin-top:6px"><button type="button" class="btn" id="b-apply-all" style="width:100%">'+(nLoad>2?'Xếp cả 3 bộ (Chiến đấu / Tu luyện / Cân bằng)':'Xếp 2 bộ đã mở (Chiến đấu / Tu luyện)')+'</button></div>':'')
    +'</div>'):'';

  body.innerHTML='<div class="panel"><b style="color:var(--gold)">Kinh mạch · Lối build</b>'
    +'<div class="sub">Chọn phái (đọc từ game) + cách theo phái + mức tính + mức lấp hố. Thông số nhân vật đọc tự động.</div>'
    +'<div class="bar" style="margin-top:8px;flex-wrap:wrap;gap:6px">'+schoolSel+wSel+dirSel+itSel+gapSel+'</div>'
    +'<div class="sub" style="margin-top:8px"><b>Món đang đeo</b> ('+A(nv.kinhMach?.manh).length+' món trên kinh mạch hiện tại)</div>'
    +'<select id="b-lock" class="grow" style="margin-top:4px" title="Chỉ tính các món đang thông mạch; món đứt mạch không được giữ">'+[['0','Không khóa — tool tự chọn lại toàn bộ'],['1','Giữ các món đang đeo — được dời chỗ, xếp lại cho tối ưu'],['2','Giữ món và vị trí — chỉ lấp thêm vào ô trống']].map(([v,t])=>'<option value="'+v+'" '+(String(bld.lock||0)===v?'selected':'')+'>'+E(t)+'</option>').join('')+'</select>'
    +'<div class="sub" style="margin-top:6px">'+(pathK?E(PATH_HINT()[pathW]||'')+(SchoolDB.gridRecognized(pathK)?(SchoolDB.shadowOf(pathK)?' <b>Lưu ý:</b> game tính các món của phái này vào «'+E(SchoolDB.def(SchoolDB.shadowOf(pathK))?.ten||SchoolDB.shadowOf(pathK))+'»; đủ ngưỡng là game nhận phái đó.':''):' <b>Lưu ý:</b> game không nhận phái này qua ô kinh mạch (món của phái chỉ được game tính theo hệ) nên từ mức «Đủ phái» tool chỉ đòi tối thiểu 2 món ngự linh phù hợp (quy ước của tool).'):'Chưa chọn phái: tool chỉ xét sức mạnh.')+'</div>'
    +'<div class="sub" style="margin-top:6px">Phái hợp thể chất/linh căn: '+(fitLine||'—')+'</div></div>'
    +'<div class="panel"><div class="sub" style="line-height:1.55">'
    +'<div><b>Thông số đang áp dụng</b></div>'
    +'<div>'+E(cgTen(nv.canhGioi))+(N(nv.tieuCanhGioi)?' · '+(['Sơ','Trung','Hậu','ĐVM'][nv.tieuCanhGioi]||''):'')+' · '+E(theChatTen)+'</div>'
    +'<div>Linh căn: '+E(rootText())+'</div>'
    +'<div>Hệ chính: '+E(mainHe==='auto'?'—':(ELEMENT_NAMES[mainHe]||mainHe))+' · Hệ phụ: '+E(hePhuTxt)+'</div>'
    +'<div>Lối xếp: '+E(curB?curB.ten:'Không ép lối')+(pathW?' (mức '+pathW+')':'')+' · '+(align==='ta'?'Tà (theo lối)':'Theo lối')+' · Bộ mở: '+nLoad+'/3</div>'
    +'</div></div>'
    +(curB?('<div class="panel"><b style="color:var(--gold)">'+E(curB.ten)+' · cốt lõi</b>'
      +'<ul style="margin:6px 0 0;padding-left:18px;font-size:13px">'+curB.core.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
      +'<div class="sub" style="margin-top:8px">Đồ lắp gợi ý ở '+E(cgTen(R))+':</div>'
      +rSel+picksHtml+'</div>'):'')
    +'<div class="panel"><b style="color:var(--gold)">Xếp kinh mạch tối ưu</b>'
    +'<div class="sub" style="margin-bottom:8px">Trận mẫu: các trận trong sự kiện của cảnh giới này + tinh anh, thủ lĩnh; mỗi trận đánh 2 lần, đầy khí huyết. Dùng đồ trong túi, theo lối và thông số trên.</div>'
    +'<div class="acts" style="flex-wrap:wrap;gap:4px">'
    +'<button class="btn pri" id="b-go" style="padding:4px 8px;font-size:12px" '+(bld.busy?'disabled':'')+'>'+(bld.busy?'…':'Phân tích thực tế')+'</button>'
    +'<button class="btn" id="b-go-hypo" style="padding:4px 8px;font-size:12px" '+(bld.busy?'disabled':'')+' title="Cùng thuật toán; pool = toàn đồ game phù hợp cảnh giới">Phân tích giả định</button>'
    +'<button class="btn" id="b-stop" style="padding:4px 8px;font-size:12px" '+(bld.busy?'':'disabled')+'>Dừng</button>'
    +'</div>'
    +'<div class="sub" style="margin-top:4px">Hai chế độ cùng thuật toán xếp. <b>Thực tế</b> = đồ trong túi · <b>Giả định</b> = cả đồ chưa có (đúng cảnh). Món còn thiếu sẽ hiện kèm nút <b>Đặt hàng</b> (cọc 30%, hàng về sau vài năm); có đủ đồ trong túi mới xếp được.</div>'
    +'<div class="bar2"><i id="b-bar"></i></div><div class="sub" id="b-msg">'+E(bld.msg)+(bld.results&&bld.hypo?' <span class="tag o">Chế độ giả định</span>':'')+'</div></div>'
    +(bld.results?('<div class="seg">'+MODES.filter(([k])=>bld.results[k]).map(([k,n])=>'<button type="button" data-mode="'+k+'" class="'+(bld.mode===k?'on':'')+'">'+n+'</button>').join('')+'</div>'
      +(bld.busy?'<div style="margin:8px 0"><div class="sub">Đây là bộ tạm, tool vẫn đang tìm bộ tốt hơn. Vừa ý thì lấy luôn, không thì cứ chờ.</div><button type="button" class="btn pri" id="b-take" style="width:100%;margin-top:6px">Lấy bộ này, không tìm nữa</button></div>':applyBar)+buildResultHtml()):'');

  const syncPath=(fromSchool)=>{
    const k=$(body,'#b-school')?.value||'tu_do';
    let w=+($(body,'#b-pw')?.value||0);
    if(fromSchool&&k!=='tu_do'&&w===0)w=2; // vừa chọn phái mà mức còn 0 → mặc định "Đủ phái"; người chơi tự chọn "Tự do" thì giữ nguyên
    bld.path={k:k==='tu_do'?'':k,w:k==='tu_do'?0:w};
    p.school=k==='tu_do'?'tu_do':k;
    bld.iters=+($(body,'#b-it')?.value||bld.iters);
  };
  $(body,'#b-school')&&($(body,'#b-school').onchange=()=>{syncPath(true);VIEWS.build()});
  $(body,'#b-pw')&&($(body,'#b-pw').onchange=()=>{syncPath();VIEWS.build()});
  $(body,'#b-lock')&&($(body,'#b-lock').onchange=()=>{bld.lock=+$(body,'#b-lock').value});
  $(body,'#b-it')&&($(body,'#b-it').onchange=()=>{bld.iters=+$(body,'#b-it').value});
  $(body,'#b-dir')&&($(body,'#b-dir').onchange=()=>{bld.only=$(body,'#b-dir').value});
  $(body,'#b-gap')&&($(body,'#b-gap').onchange=()=>{bld.fillGap=+$(body,'#b-gap').value});
  $$(body,'[data-br]').forEach(el=>el.onclick=()=>{bld.buildR=+el.dataset.br;VIEWS.build()});
  $$(body,'[data-mode]').forEach(x=>x.onclick=()=>{bld.mode=x.dataset.mode;VIEWS.build()});
  $(body,'#b-stop')&&($(body,'#b-stop').onclick=()=>{bld.stopped=true;BuildEngine.stop()});
  $(body,'#b-take')&&($(body,'#b-take').onclick=()=>{bld.stopped=true;BuildEngine.stop();const b=$(body,'#b-take');b.disabled=true;b.textContent='Đang chốt bộ…'});
  const runOptimize=async(hypo)=>{
    syncPath();
    const he=A((me().linhCan||{}).he);
    p.body='current';
    p.mainElement=he[0]||'auto';
    p.subs=he.slice(1);
    p.school=bld.path.k&&bld.path.w>0?bld.path.k:'tu_do';
    p.alignment=SchoolDB.wantsTa(p.school)?'ta':'auto';
    p.hypo=!!hypo;
    p.fillGap=Number.isFinite(bld.fillGap)?bld.fillGap:2;
    p.pathW=bld.path.w||0;
    p.only=bld.only||'';
    p.lock=Number(bld.lock)||0;
    bld.hypo=!!hypo;
    bld.results=null;bld.busy=true;bld.stopped=false;bld.msg=hypo?'Đang xếp giả định (toàn đồ game)…':'Đang chuẩn bị…';VIEWS.build();
    const msg=()=>$(body,'#b-msg'),bar=()=>$(body,'#b-bar');
    try{
      await BuildEngine.ensureCore(x=>{if(msg())msg().textContent=x});
      bld.results=await BuildEngine.optimizeThree(p,bld.iters,(f,m,l)=>{if(bar())bar().style.width=Math.round(f*100)+'%';if(msg())msg().textContent=(MODES.find(x=>x[0]===m)?.[1]||'')+' · '+l+' · '+Math.round(f*100)+'%'},(part)=>{bld.results=part;if(!part[bld.mode])bld.mode=Object.keys(part)[0]||'danh';if(ui.tab==='build'&&ui.isOpen)VIEWS.build()});
      if(!bld.results[bld.mode])bld.mode=Object.keys(bld.results)[0]||'danh';
      bld.msg=bld.stopped?'Đã dừng. Đây là bộ tốt nhất tìm được đến lúc dừng.':(hypo?'Xong giả định. Món còn thiếu hiện ở bên dưới kèm nút Đặt hàng; có đủ đồ trong túi thì xếp vào bộ được.':'Xong. Chọn hướng, bấm xếp vào bộ 1/2/3 hoặc xếp cả 3 bộ.')+((hypo&&p.school&&p.school!=='tu_do'&&bld.path.w>=2&&SchoolDB.gridRecognized(p.school)&&p._poolMatch===0)?(' Game chưa có món nào của «'+E(SchoolDB.def(p.school)?.ten||p.school)+'» ở cảnh giới này nên không thể đạt ngưỡng nhận phái.'):'')+((p.school&&p.school!=='tu_do'&&!SchoolDB.gridRecognized(p.school))?(' Game không nhận «'+E(SchoolDB.def(p.school)?.ten||p.school)+'» theo ô kinh mạch; tool chỉ đòi tối thiểu 2 món ngự linh phù hợp.'):'')+((!hypo&&p.school&&p.school!=='tu_do'&&p._nBag!=null&&p._nBag<4&&!p._relaxed)?(' Túi chỉ có '+p._nBag+' món thuộc phái này nên khó đạt ngưỡng nhận phái — thử «Phân tích giả định» để biết nên mua món nào.'):'')+((p.lock&&p._lockN&&p.school&&p.school!=='tu_do'&&bld.path.w>=2&&SchoolDB.gridRecognized(p.school)&&!(()=>{try{const bb=bld.results[bld.mode].best,C0=window.tuTien.content;const rec=SchoolDB.recognition(A(bb.manh).map((m,i)=>({id:m.item,n:A(A(bb.R?.manh)[i]?.o).length||cellCount(C0.items.get(m.item)),thong:A(bb.R?.manh)[i]?!!A(bb.R.manh)[i].thong:true})));return rec.best===(SchoolDB.shadowOf(p.school)||p.school)}catch{return false}})())?' Lưu ý: món đang đeo chiếm nhiều ô nên có thể không đủ ngưỡng nhận phái — xem dòng «Phái game sẽ nhận»; muốn đủ phái hãy bỏ khóa hoặc chọn «Nghiêng về phái».':'')+(p.lock?(p._lockN?(p.lock===1?(' Đã giữ '+p._lockN+' món đang đeo (được dời chỗ).'):(' Đã khóa '+p._lockN+' món đang đeo tại vị trí cũ.')):' Không có món nào đang thông để khóa.'):'')+(p._dh?(' Điểm đấu tính kèm đồng hành giả định: '+p._dh.join(', ')+' (tư chất trung bình, số con theo thần thức). Bạn chưa có chúng thì đấu thật sẽ yếu hơn.'):'')+(p._relaxed?(' Phái này chỉ có '+p._relaxed+' món dùng được ở cảnh giới này — đã nới từ «Thuần phái» về «Nghiêng về phái» để không bỏ trống kinh mạch.'):'');
    }catch(e){console.error(e);bld.msg='Chưa tính được: '+(e?.message||e)}
    finally{bld.busy=false;if(ui.tab==='build'&&ui.isOpen)VIEWS.build()}
  };
  $(body,'#b-go')&&($(body,'#b-go').onclick=()=>runOptimize(false));
  $(body,'#b-go-hypo')&&($(body,'#b-go-hypo').onclick=()=>runOptimize(true));
  $$(body,'[data-order-item]').forEach(b=>b.onclick=()=>orderConfirm(b.dataset.orderItem,1,()=>render()));
  $$(body,'[data-sell]').forEach(b=>b.onclick=()=>sellOpen(b.dataset.sell,ui.tab));
  $$(body,'[data-order-go]').forEach(b=>b.onclick=()=>{itemSub.v='orders';ui.tab='items';store.set('tab','items');render()});
  const confirmLost=list=>{
    const lost=[...new Set(list.flatMap(([m,i])=>BuildEngine.lostOnApply(m,i)))];
    return !lost.length||window.confirm('Món «'+lost.join('», «')+'» đang lắp nhưng không còn trong túi. Xếp bộ này sẽ tháo nó ra và KHÔNG lắp lại được. Vẫn xếp?');
  };
  $$(body,'[data-apply-slot]').forEach(btn=>btn.onclick=async()=>{
    const slot=+btn.dataset.applySlot;
    if(!confirmLost([[bld.mode,slot]]))return;
    const r=await BuildEngine.apply(bld.mode,slot,{hypo:!!bld.hypo});
    toast((r.ok?'Đã xếp «'+(MODES.find(x=>x[0]===bld.mode)?.[1]||bld.mode)+'» vào Bộ '+(slot+1)+'. ':'')+(r.msg||''),r.ok?'ok':'',8000);
    if(r.bagFull)bagFullModal(r.stuckNames);
    render();
  });
  $(body,'#b-apply-all')&&($(body,'#b-apply-all').onclick=async()=>{
    const nLo=Math.max(1,A(me().kinhMach?.loadouts).length);
    if(!confirmLost([['danh',0],['tu',1],['can',2]].filter(([,i])=>i<nLo)))return;
    const rs=await BuildEngine.applyAll({hypo:!!bld.hypo});
    toast(rs.map((y,i)=>'Bộ '+(i+1)+' ('+MODES[i][1]+'): '+y.msg).join('\n'),'ok',10000);
    { const bf=rs.find(y=>y.bagFull);if(bf)bagFullModal(bf.stuckNames) }
    render();
  });
};


/* ───────── Đặt hàng vật phẩm (thay cho thêm thẳng vào túi) ─────────
   Cọc 30% khi đặt; hàng về sau vài năm tùy phẩm; hàng về thì trả nốt phần còn lại để nhận vào túi.
   Chưa đủ tiền thì giữ thêm 5 năm; quá hạn giữ thì mất hàng và cả tiền cọc. Chỉ Dị bảo (Nghịch Thiên) không đặt được. */
const ORDER_CFG={
  deposit:0.3,            // tiền cọc = 30% giá
  holdYears:5,            // hàng về được giữ bao lâu; bấm "Giữ thêm" cộng thêm chừng này
  extendFee:0.1,          // phí giữ thêm = 10% giá đơn hàng
  maxExtend:1,            // chỉ được giữ thêm 1 lần
  mult:{1:1,2:2,3:3,4:4,5:5,6:7,7:10},   // hệ số giá theo phẩm (Phàm ×1 … Thiên ×5, Tiên ×7, Thần ×10); Nghịch Thiên không đặt được
  wait:{1:0.5,2:1,3:2,4:3,5:4,6:5,7:5},  // số năm chờ hàng theo phẩm (tối đa 5)
  maxQty:{1:15,2:10,3:5,4:3,5:1,6:1,7:1}
};
function orderBlock(id){
  const r=C.items.get(id);
  if(!r)return'Không có vật phẩm này.';
  if(A(r.tag).includes('di_bao')||A(r.tag).includes('nghich_thien')||isNghichThien(r))return'Dị bảo (Nghịch Thiên) không đặt mua được.';
  if(!(r.gia>0))return'Vật này không có giá nên không đặt được.';
  if(!ORDER_CFG.mult[r.pham_cap])return(GRADE_NAMES[r.pham_cap]||'Phẩm này')+' không cho đặt hàng.';
  return'';
}
const orderMult=id=>ORDER_CFG.mult[C.items.get(id)?.pham_cap]||0;
const orderUnit=id=>Math.round((C.items.get(id)?.gia||0)*orderMult(id));
const orderWait=id=>ORDER_CFG.wait[C.items.get(id)?.pham_cap]||0;
const orderMaxQty=id=>ORDER_CFG.maxQty[C.items.get(id)?.pham_cap]||1;
const orderDeposit=total=>Math.ceil(total*ORDER_CFG.deposit);
const money=()=>Number(me().linhThach)||0;
const itemName=id=>T(C.items.get(id)?.ten||id);
const yrs=n=>(Math.round(n*10)/10).toLocaleString('vi-VN')+' năm';

const Modal={
  q:[],cur:null,
  push(m){this.q.push(m);if(!this.cur)this.next()},
  next(){
    const m=this.q.shift();this.cur=m||null;
    if(!m){modal.style.display='none';modal.innerHTML='';return}
    modal.innerHTML=`<div class="mbox" role="alertdialog"><h3>${E(m.title)}</h3><div class="mb">${m.html}</div><div class="mmsg"></div><div class="macts">${(m.btns||[{t:'Đóng'}]).map((b,i)=>`<button class="btn ${b.pri?'pri':''}" data-i="${i}">${E(b.t)}</button>`).join('')}</div></div>`;
    modal.style.display='flex';
    $$(modal,'[data-i]').forEach(bt=>bt.onclick=async()=>{
      const b=(m.btns||[{t:'Đóng'}])[+bt.dataset.i];let keep=null;
      try{keep=b.fn?await b.fn():null}catch(e){keep=String(e?.message||e)}
      if(typeof keep==='string'&&keep){$(modal,'.mmsg').textContent=keep;return}
      this.next();
    });
  }
};
function bagFullModal(names){
  Modal.push({title:'Túi đồ đã đầy',html:`<p>Túi đầy nên chưa làm tiếp được${names&&names.length?` (<b>${E(names.join(', '))}</b>)`:''}.</p><p>Đạo hữu hãy tự <b>bán hoặc vứt bớt vật phẩm không cần thiết</b> trong túi, rồi bấm lại.</p>`,btns:[{t:'Đã rõ',pri:true}]});
}

/* Đơn đặt hàng của tool nằm TRONG trạng thái của game (run.vktDon) và mọi thay đổi (tiền, đồ, đơn) đi qua g.dev — một giao dịch duy nhất:
   lỗi giữa chừng thì game trả lại nguyên trạng, game tự lưu và cập nhật giao diện; tải lại save cũ thì đơn cũng quay về đúng lúc đó. */
function gameTx(fn){
  let out={ok:false,msg:'Game chưa nhận thao tác này (đang có việc dang dở?).'};
  const err0=g.state.error;
  try{g.dev(ctx=>{out=fn(ctx)||{ok:true}})}catch(e){out={ok:false,msg:String(e?.message||e)}}
  const er=g.state.error;
  if(er&&er!==err0){
    try{g.store.setState({error:undefined})}catch{}
    out=/VKT_ABORT/.test(String(er))?{ok:false,bag:true,msg:'Túi không đủ chỗ cho cả đơn hàng — chưa mất linh thạch nào. Hãy tự bán hoặc vứt bớt vật phẩm rồi thanh toán lại.'}:{ok:false,msg:'Game từ chối: '+String(er).replace(/^Error:\s*/,'')};
  }
  return out;
}
const TUI=()=>window.tuTien?.core?.['character/tui_do'];
const ORD={
  mig:null,
  list_(){const l=run().vktDon;return Array.isArray(l)?l:[]},
  /* chuyển đơn cũ (lưu ngoài game ở bản trước) vào trạng thái game, một lần cho mỗi kiếp */
  migrate(){
    const seed=run().seed??'x';if(this.mig===seed)return;this.mig=seed;
    const k='orders.'+seed;let old=[];try{old=store.get(k,[])}catch{}
    if(!Array.isArray(old)||!old.length)return;
    const r=gameTx(ctx=>{if(!Array.isArray(ctx.run.vktDon))ctx.run.vktDon=old.map(o=>({...o}));return{ok:true}});
    if(r.ok)try{store.set(k,[])}catch{}
  },
  load(){this.migrate();return this.list_()},
  flags(){const k='orderflags.'+(run().seed??'x');let f={};try{f=store.get(k,{})||{}}catch{}return{f,save:()=>{try{store.set(k,f)}catch{}}}},
  status(o){const y=nowYear();return y<o.readyYear?'wait':(y<=o.holdUntil?'ready':'lost')},
  readyCount(){return this.load().filter(o=>this.status(o)==='ready').length},
  byItem(id){return this.load().find(o=>o.item===id)},
  place(id,qty){
    const blk=orderBlock(id);if(blk)return{ok:false,msg:blk};
    qty=Math.floor(Number(qty));if(!Number.isFinite(qty)||qty<1)return{ok:false,msg:'Số lượng phải từ 1 trở lên.'};
    if(qty>orderMaxQty(id))return{ok:false,msg:`Mỗi đơn tối đa ${orderMaxQty(id)} món loại này.`};
    this.migrate();
    const total=orderUnit(id)*qty,dep=orderDeposit(total);
    const r=gameTx(ctx=>{
      const nv=ctx.run.nhanVat,have=Number(nv.linhThach)||0;
      if(have<dep)return{ok:false,msg:`Chưa đủ linh thạch đặt cọc: cần ${F(dep)}, đang có ${F(have)}.`};
      const y=Number(ctx.run.nam)||0,ready=y+orderWait(id);
      nv.linhThach=have-dep;
      (Array.isArray(ctx.run.vktDon)?ctx.run.vktDon:(ctx.run.vktDon=[])).push({id:'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),item:id,qty,total,deposit:dep,orderedYear:y,readyYear:ready,holdUntil:ready+ORDER_CFG.holdYears,ext:0});
      return{ok:true};
    });
    if(!r.ok)return r;
    return{ok:true,msg:`Đã đặt «${itemName(id)}»${qty>1?' ×'+qty:''}: cọc ${F(dep)} linh thạch, hàng về sau ${yrs(orderWait(id))}.`};
  },
  find(oid){return this.load().find(o=>o.id===oid)},
  remaining(o){return Math.max(0,o.total-o.deposit)},
  extendFee(o){return Math.ceil(o.total*ORDER_CFG.extendFee)},
  canExtend(o){return (o.ext||0)<ORDER_CFG.maxExtend},
  pay(oid){
    const o0=this.find(oid);if(!o0)return{ok:false,msg:'Không còn đơn này.'};
    if(this.status(o0)==='wait')return{ok:false,msg:'Hàng chưa về.'};
    if(this.status(o0)==='lost')return{ok:false,msg:'Đơn đã quá hạn giữ.'};
    if(run().tran)return{ok:false,msg:'Đang trong trận, chờ xong trận rồi nhận hàng.'};
    const T1=TUI();
    if(!T1||typeof T1.nhanVaoTui!=='function'||typeof T1.conCho!=='function')return{ok:false,msg:'Chưa nhận ra hàm nhận đồ của game sau lần cập nhật này.'};
    const qtyOf=(nv,id)=>Number(nv.tuiDo?.[id]||0);
    const r=gameTx(ctx=>{
      const lst=Array.isArray(ctx.run.vktDon)?ctx.run.vktDon:[],o=lst.find(x=>x.id===oid),nv=ctx.run.nhanVat;
      if(!o)return{ok:false,msg:'Không còn đơn này.'};
      const y=Number(ctx.run.nam)||0;
      if(y<o.readyYear)return{ok:false,msg:'Hàng chưa về.'};
      if(y>o.holdUntil)return{ok:false,msg:'Đơn đã quá hạn giữ.'};
      const rest=Math.max(0,o.total-o.deposit),have=Number(nv.linhThach)||0;
      if(have<rest)return{ok:false,short:true,msg:`Chưa đủ linh thạch: cần ${F(rest)}, đang có ${F(have)}. ${(o.ext||0)<ORDER_CFG.maxExtend?`Có thể bấm "Giữ thêm ${ORDER_CFG.holdYears} năm" (phí ${F(Math.ceil(o.total*ORDER_CFG.extendFee))}).`:'Đơn này đã giữ thêm một lần, không giữ thêm được nữa.'}`};
      if(!T1.conCho(nv,ctx.content,o.item))return{ok:false,bag:true,msg:'Túi đầy! Hãy tự bán hoặc vứt bớt vật phẩm không cần thiết, rồi thanh toán lại.'};
      const before=qtyOf(nv,o.item);
      nv.linhThach=have-rest;
      const okAdd=T1.nhanVaoTui(ctx,o.item,o.qty);
      /* nhận không đủ (túi chỉ chứa được một phần / để riêng chờ cất) → ném lỗi để game hoàn lại TOÀN BỘ, không mất tiền */
      if(okAdd===false||qtyOf(ctx.run.nhanVat,o.item)-before<o.qty||(T1.coDoChoCat&&T1.coDoChoCat(ctx.run.nhanVat)))throw new Error('VKT_ABORT');
      const left=lst.filter(x=>x!==o);if(left.length)ctx.run.vktDon=left;else delete ctx.run.vktDon;
      return{ok:true,rest,qty:o.qty,item:o.item};
    });
    if(!r.ok)return r;
    return{ok:true,msg:`Vật phẩm «${itemName(r.item)}»${r.qty>1?' ×'+r.qty:''} đã được giao đến túi đồ của đạo hữu (đã trả nốt ${F(r.rest)} linh thạch).`};
  },
  extend(oid){
    const o0=this.find(oid);if(!o0)return{ok:false,msg:'Không còn đơn này.'};
    const r=gameTx(ctx=>{
      const o=(ctx.run.vktDon||[]).find(x=>x.id===oid),nv=ctx.run.nhanVat;
      if(!o)return{ok:false,msg:'Không còn đơn này.'};
      const y=Number(ctx.run.nam)||0;
      if(y>o.holdUntil)return{ok:false,msg:'Đơn đã quá hạn giữ.'};
      if((o.ext||0)>=ORDER_CFG.maxExtend)return{ok:false,msg:'Đơn này đã giữ thêm một lần rồi, không giữ thêm được nữa.'};
      const fee=Math.ceil(o.total*ORDER_CFG.extendFee),have=Number(nv.linhThach)||0;
      if(have<fee)return{ok:false,msg:`Chưa đủ linh thạch trả phí giữ thêm: cần ${F(fee)}, đang có ${F(have)}.`};
      nv.linhThach=have-fee;o.holdUntil+=ORDER_CFG.holdYears;o.ext=(o.ext||0)+1;
      return{ok:true,fee,left:o.holdUntil-y,item:o.item};
    });
    if(!r.ok)return r;
    const fl=this.flags();if(fl.f[oid]){fl.f[oid].warned=false;fl.save()}
    return{ok:true,msg:`Đã giữ thêm ${ORDER_CFG.holdYears} năm cho «${itemName(r.item)}», phí ${F(r.fee)} linh thạch (hạn mới còn ${yrs(r.left)}).`};
  },
  check(){
    if(!run().nhanVat)return;
    const list=this.load();if(!list.length)return;
    const fl=this.flags();let dirty=false;
    for(const o of [...list]){
      const st=this.status(o),F0=fl.f[o.id]||(fl.f[o.id]={});
      if(st==='lost'){
        if(F0.lostShown)continue;F0.lostShown=true;dirty=true;
        const id=o.id,it=o.item,q=o.qty,dep=o.deposit;
        /* gỡ đơn quá hạn qua giao dịch của game, hoãn ra ngoài nhịp cập nhật hiện tại để khỏi chồng chéo */
        setTimeout(()=>{const r=gameTx(ctx=>{const l=(ctx.run.vktDon||[]).filter(x=>x.id!==id);if(l.length)ctx.run.vktDon=l;else delete ctx.run.vktDon;return{ok:true}});if(r.ok){Modal.push({title:'Quá hạn giữ hàng',html:`<p>Đạo hữu không thanh toán kịp nên <b>${E(itemName(it))}${q>1?' ×'+q:''}</b> đã bị người khác lấy mất, tiền cọc <b>${F(dep)}</b> linh thạch cũng không được hoàn lại.</p>`,btns:[{t:'Đã rõ'}]});if(ui.isOpen&&ui.tab==='items')VIEWS.items()}},0);
      }else if(st==='ready'&&!F0.told){
        F0.told=true;dirty=true;this.arrivalModal(o);
      }else if(st==='ready'&&!F0.warned&&o.holdUntil-nowYear()<=1){
        F0.warned=true;dirty=true;toast(`Sắp hết hạn giữ «${itemName(o.item)}» (còn ${yrs(o.holdUntil-nowYear())}). Hãy thanh toán hoặc giữ thêm.`,'',9000);
      }
    }
    if(dirty)fl.save();
  },
  arrivalModal(o){
    const rest=this.remaining(o);
    Modal.push({title:'Hàng đã về',html:`<p>Vật phẩm <b>${E(itemName(o.item))}${o.qty>1?' ×'+o.qty:''}</b> đã được giao tới.</p><p>Thanh toán nốt <b>${F(rest)}</b> linh thạch để nhận vào túi đồ (đạo hữu đang có ${F(money())}).</p><small>Hạn giữ hàng còn ${yrs(o.holdUntil-nowYear())}. Quá hạn sẽ mất hàng và cả tiền cọc ${F(o.deposit)}.${this.canExtend(o)?` Được giữ thêm 1 lần ${ORDER_CFG.holdYears} năm, phí ${F(this.extendFee(o))} (10%).`:''}</small>`,
      btns:[
        {t:'Thanh toán',pri:true,fn:()=>{const r=this.pay(o.id);if(!r.ok)return r.msg;toast(r.msg,'ok',6000);if(ui.tab==='items'&&ui.isOpen)VIEWS.items();else render()}},
        ...(this.canExtend(o)?[{t:`Giữ thêm ${ORDER_CFG.holdYears} năm (phí ${F(this.extendFee(o))})`,fn:()=>{const r=this.extend(o.id);if(!r.ok)return r.msg;toast(r.msg,'ok',6000)}}]:[]),
        {t:'Để sau'}
      ]});
  }
};
function syncGame(){}

function orderConfirm(id,qty,after){
  const blk=orderBlock(id);if(blk){toast(blk,'',5000);return}
  const total=orderUnit(id)*qty,dep=orderDeposit(total),rec=C.items.get(id),mult=orderMult(id);
  Modal.push({title:'Đặt hàng',html:`<p><b style="color:${phamColor(rec.pham_cap)}">${E(itemName(id))}</b>${qty>1?' ×'+qty:''} <small>(${E(GRADE_NAMES[rec.pham_cap]||'')})</small></p>
    <p>Giá: <b>${F(total)}</b> linh thạch <small>(giá gốc ${F(rec.gia)} × ${mult}${qty>1?' × '+qty:''})</small><br>Cọc ngay 30%: <b>${F(dep)}</b> · trả nốt khi nhận: <b>${F(total-dep)}</b><br>Hàng về sau <b>${yrs(orderWait(id))}</b>, giữ hàng ${ORDER_CFG.holdYears} năm kể từ lúc về (giữ thêm được 1 lần, phí 10%).</p>
    <small>Đạo hữu đang có ${F(money())} linh thạch. Quá hạn giữ mà chưa thanh toán sẽ mất hàng và tiền cọc.</small>`,
    btns:[{t:`Đặt hàng (cọc ${F(dep)})`,pri:true,fn:()=>{const r=ORD.place(id,qty);if(!r.ok)return r.msg;toast(r.msg,'ok',6000);after&&after()}},{t:'Thôi'}]});
}
/* Một dòng thao tác đặt hàng cho thẻ vật phẩm */
function orderRowHtml(id,r){
  const blk=orderBlock(id);
  if(blk)return`<small style="grid-column:1/3;color:var(--mute)">${E(blk)}</small>`;
  const o=ORD.byItem(id),mq=orderMaxQty(id);
  return`<div class="acts" style="grid-column:1/3"><input class="qty" type="number" inputmode="numeric" min="1" max="${mq}" value="1" aria-label="Số lượng"><button class="btn pri" data-order="${E(id)}">Đặt hàng</button></div><small style="grid-column:1/3">Giá ${F(orderUnit(id))}/món (×${orderMult(id)}) · cọc ${F(orderDeposit(orderUnit(id)))} · về sau ${yrs(orderWait(id))}${o?` · <b>đang có đơn</b>`:''}</small>`;
}
/* ───────── Tìm nơi bán: dò kệ hàng + đấu giá của từng nơi bằng chính hàm của game, tính tại NĂM TỚI NƠI (kệ đổi hàng mỗi năm) ───────── */
const SELL={cache:null,st:new Map(),prep:null};
const sellKeyNow=()=>`${run().seed}|${Math.floor(nowYear())}|${run().viTri||''}|${me().canhGioi}|${me().tieuCanhGioi}|${A(W.slots).length}|${Object.keys(run().noiChon||{}).length}`;
/* Mọi nơi trong thế giới: kể cả chưa khám phá, ẩn sương mù, tông môn ẩn, hoang dã, động phủ (haven) và ngoài hải */
function sellSlots(e){
  const out=[],seen=new Set(),add=sl=>{if(sl&&sl.id&&!seen.has(sl.id)){seen.add(sl.id);out.push(sl)}};
  A(W.slots).forEach(add);
  const w=e.world||{},arr=x=>Array.isArray(x)?x:(x&&typeof x==='object'?Object.values(x):[]);
  arr(w.seaSlots).forEach(add);arr(w.havenSlots).forEach(add);
  return out;
}
async function sellPrepare(onProg){
  const key=sellKeyNow();if(SELL.cache?.key===key)return SELL.cache;
  if(SELL.prep&&SELL.prep.key===key)return SELL.prep.p;
  const p=(async()=>{
    const c=window.tuTien?.core||{},PA=c.index?.placeActivities,SS=c['encounter/shop/index'],ML=c['world/market_rules'],LK=c['world/lookup'],AU=c['encounter/auction'];
    if(!(PA&&SS?.shelfStock&&SS?.shopItemsAt&&ML?.baseStock&&ML?.boughtAt&&ML?.stockKey&&ML?.stockLeft&&LK?.stocksItem&&LK?.shopNameAt&&LK?.sellsItem&&AU?.periodKey&&AU?.buildAuction&&typeof g.readCtx==='function'))throw new Error('Không đọc được hàm kệ hàng của game (bản game có thể đã đổi).');
    const e=g.readCtx(),base=+e.run.nam,idx=new Map(),pairs=[],slots=sellSlots(e);
    const put=(id,row)=>{let l=idx.get(id);if(!l)idx.set(id,l=[]);l.push(row)};
    const soon=new Map(),putSoon=(id,row)=>{let l=soon.get(id);if(!l)soon.set(id,l=[]);l.push(row)};
    let n=0;
    for(const sl of slots){
      if(++n%10===0){onProg&&onProg(n,slots.length);await new Promise(r=>setTimeout(r,0))}
      const tv=travelTo(sl.id);if(!N(tv))continue;
      let acts;try{e.run.nam=base+tv;acts=PA(e,sl.id)}catch{continue}
      for(const a of A(acts)){
        const d=e.content.encounters.get(a.id);if(!d)continue;
        try{
          if(d.dau_gia){
            const k=AU.periodKey(e,d,{slot:sl.id}),au=AU.buildAuction(e,d,{slot:sl.id},k);
            for(const lot of A(au?.lots))put(lot.itemId,{slot:sl.id,tv,enc:d.id,shop:T(d.ten||'Đấu giá'),auction:true,left:1,start:lot.start,src:a.loai,sec:!!sl.an});
            const cy=Number(d.dau_gia.chu_ky_nam)||0;
            if(cy>0){const k2=k+cy,au2=AU.buildAuction(e,d,{slot:sl.id},k2),wait=Math.max(0,k2-(base+tv));
              for(const lot of A(au2?.lots))putSoon(lot.itemId,{slot:sl.id,tv,enc:d.id,shop:T(d.ten||'Đấu giá'),auction:true,start:lot.start,kind:'ky_sau',wait,sec:!!sl.an})}
          }else if(d.kind==='cua_hang'||A(d.ke_hang).length){
            pairs.push({slot:sl.id,tv,d});
            const shelf=A(SS.shelfStock(e,d.id,sl.id)),shop=T(String(LK.shopNameAt(e,d,sl.id)||d.ten||'Tiệm'));
            for(const id of A(SS.shopItemsAt(e,[d.id],sl.id))){
              if(!LK.stocksItem(e,d,sl.id,id))continue;
              const se=shelf.find(x=>x.itemId===id),ch=d.choices?.find(cc=>A(cc.effects).some(x=>x.mua!==undefined&&(typeof x.mua==='string'?x.mua:x.mua&&x.mua.id)===id));
              const bq=ML.baseStock(e,id,sl.id,se?{ton:se.ton}:ch),left=ML.stockLeft(bq,ML.boughtAt(e,sl.id,ML.stockKey(d.id,id),bq));
              if(left>0)put(id,{slot:sl.id,tv,enc:d.id,shop,left,src:a.loai,sec:!!sl.an});
            }
          }
        }catch{}
      }
    }
    /* Đại hội đấu giá (thế cục): đang diễn ra mà không kịp tới + sắp mở theo lịch của game */
    try{
      const TG=e.run.theGioi||{},defs=[...e.content.theCuc.values()].map(tc=>({tc,encs:A(tc.encounter).map(i=>e.content.encounters.get(i)).filter(d=>d&&d.dau_gia&&!d.dau_gia.chu_ky_nam)})).filter(x=>x.encs.length);
      const slotOk=new Map(slots.map(x=>[x.id,x]));
      for(const {tc,encs} of defs){
        const dur=A(tc.keo_dai_nam),ev=[];
        for(const x of A(TG.dangDien))if(x.id===tc.id&&slotOk.has(x.slot))ev.push({slot:x.slot,from:x.tuNam,to:x.denNam,known:true});
        for(const [k,v] of Object.entries(TG.lich||{})){const m=k.split('@');if(m[0]===tc.id&&slotOk.has(m[1])&&v>base&&!ev.some(z=>z.slot===m[1]&&z.from>=v-1e-6))ev.push({slot:m[1],from:v,to:v+(dur.length?(dur[0]+dur[1])/2:0.5),known:false,sched:true})}
        for(const z of ev){
          const tv=travelTo(z.slot);if(!N(tv))continue;
          const arrive=base+tv;if(z.known&&arrive<z.to)continue; /* kịp tới: đã nằm trong bộ quét thường */
          for(const d of encs){
            let au;try{au=AU.buildAuction(e,d,{slot:z.slot},z.from)}catch{continue}
            for(const lot of A(au?.lots))putSoon(lot.itemId,{slot:z.slot,tv,enc:d.id,shop:T(d.ten||'Đại hội đấu giá'),auction:true,start:lot.start,kind:z.known?'hoi_muon':'hoi_sap',wait:Math.max(0,z.from-base),endsIn:z.to-base,sec:!!slotOk.get(z.slot)?.an})
          }
        }
      }
    }catch(err){console.warn('hoi dau gia',err)}
    e.run.nam=base;
    const bySlot=new Map();
    for(const [iid,rows] of idx){const rec=C.items.get(iid);if(!rec)continue;const nm=T(rec.ten||''),kd=rec.loai||'';for(const r of rows){let l=bySlot.get(r.slot);if(!l)bySlot.set(r.slot,l=[]);l.push({id:iid,nm,kind:kd,left:r.left,auction:!!r.auction,shop:r.shop,pc:rec.pham_cap||0})}}
    for(const [iid,rows] of soon){const rec=C.items.get(iid);if(!rec)continue;const nm=T(rec.ten||''),kd=rec.loai||'';for(const r of rows){let l=bySlot.get(r.slot);if(!l)bySlot.set(r.slot,l=[]);l.push({id:iid,nm,kind:kd,left:1,auction:true,shop:r.shop,pc:rec.pham_cap||0,soon:r.kind,wait:r.wait})}}
    return SELL.cache={key,idx,soon,pairs,e,base,LK,slots,bySlot,rnd:new Map(),pool:new Map()};
  })();
  SELL.prep={key,p};
  try{return await p}finally{SELL.prep=null}
}
/* Tiệm ngẫu nhiên (gánh hàng rong, chợ đêm thú cổ…): game chọn khi nơi đó "làm mới sự kiện", nên chỉ tính được XÁC SUẤT
   bằng đúng hàm đủ điều kiện + trọng số của game, mô phỏng cách game bốc sự kiện (bốc không hoàn lại, k theo loại nơi). */
function sellPool(c,slot){
  let r=c.pool.get(slot);if(r)return r;
  const D=c.e.content,DR=window.tuTien.core['encounter/director'],rej=DR.placeRejecter(c.e,slot);
  const list=[];
  try{for(const d of D.encounters.values()){
    if(d.tien_ich||(d.lam_moi||'thoang_qua')!=='thoang_qua'||rej(d))continue;
    if(!DR.eligible(c.e,d,slot))continue;
    let w=0;try{w=Number(DR.weightFor(c.e,d,slot))||0}catch{w=Number(d.weight)||1}
    if(w>0)list.push({d,w});
  }}catch{}
  let kr=[1,2];try{const kind=info(slot)?.diaDanh?.loai;for(const v of D.noiChon.values())if(A(v.loai).includes(kind)&&A(v.so_su_kien).length===2){kr=v.so_su_kien;break}}catch{}
  r={list,kr};c.pool.set(slot,r);return r;
}
function sellChance(r,dId){
  const {list,kr}=r,i0=list.findIndex(x=>x.d.id===dId);if(i0<0)return 0;
  let hit=0;const T=300;
  for(let t=0;t<T;t++){
    const k=kr[0]+Math.floor(Math.random()*(kr[1]-kr[0]+1));let pool=list.slice(),sum=pool.reduce((a,x)=>a+x.w,0);
    for(let j=0;j<k&&pool.length;j++){let u=Math.random()*sum,q=0;for(;q<pool.length-1;q++){u-=pool[q].w;if(u<=0)break}const x=pool[q];if(x.d.id===dId){hit++;break}sum-=x.w;pool.splice(q,1)}
  }
  return hit/T;
}
async function sellRandom(id,onProg){
  const c=SELL.cache;if(c.rnd.has(id))return c.rnd.get(id);
  const out=[],have=new Set((c.idx.get(id)||[]).map(r=>r.slot+'|'+r.enc));
  const DR=window.tuTien.core['encounter/director'],cand=[...c.e.content.encounters.values()].filter(d=>!d.tien_ich&&!d.dau_gia&&d.kind==='cua_hang'&&A(d.ke_hang).length&&!d.bien_co);
  let n=0;
  for(const sl of c.slots){
    if(++n%40===0){onProg&&onProg(n,c.slots.length);await new Promise(r=>setTimeout(r,0))}
    const tv=travelTo(sl.id);if(!N(tv))continue;
    let hits=[];
    try{c.e.run.nam=c.base+tv;
      for(const d of cand){if(have.has(sl.id+'|'+d.id))continue;
        if(!DR.eligible(c.e,d,sl.id))continue;
        if(DR.placeRejecter(c.e,sl.id)(d))continue;
        if(c.LK.sellsItem(c.e,d,sl.id,id))hits.push(d)}
    }catch{}
    for(const d of hits){const ch=sellChance(sellPool(c,sl.id),d.id);if(ch>0)out.push({slot:sl.id,tv,enc:d.id,shop:T(d.ten||'Tiệm'),chance:ch,sec:!!sl.an})}
  }
  c.e.run.nam=c.base;
  out.sort((a,b)=>b.chance-a.chance||a.tv-b.tv);
  c.rnd.set(id,out);return out;
}
function sellLater(id){
  const c=SELL.cache,out=[],seen=new Set((c.idx.get(id)||[]).map(r=>r.slot+'|'+r.enc));
  for(const q of c.pairs){if(seen.has(q.slot+'|'+q.d.id))continue;try{c.e.run.nam=c.base+q.tv;if(c.LK.sellsItem(c.e,q.d,q.slot,id))out.push({slot:q.slot,tv:q.tv,shop:T(String(c.LK.shopNameAt(c.e,q.d,q.slot)||q.d.ten||'Tiệm'))})}catch{}}
  c.e.run.nam=c.base;return out.sort((a,b)=>a.tv-b.tv);
}
async function sellFind(id){
  const prev=SELL.st.get(id);if(prev?.busy)return;
  SELL.st.set(id,{busy:true,prog:''});
  try{
    await sellPrepare((a,b)=>{const s=SELL.st.get(id);if(s&&s.busy){s.prog=`${a}/${b} nơi`;const el=body.querySelector('#sl-prog');if(el)el.textContent=s.prog}});
    const c=SELL.cache,now=(c.idx.get(id)||[]).slice().sort((a,b)=>a.tv-b.tv||milesTo(a.slot)-milesTo(b.slot)),later=sellLater(id);
    SELL.st.get(id).prog='ước lượng tiệm ngẫu nhiên…';
    const rnd=await sellRandom(id,(a,b)=>{const s=SELL.st.get(id);if(s&&s.busy){s.prog=`tiệm ngẫu nhiên ${a}/${b}`;const el=body.querySelector('#sl-prog');if(el)el.textContent=s.prog}});
    SELL.st.set(id,{now,later,rnd,soon:(c.soon.get(id)||[]).slice().sort((a,b)=>(a.wait||0)-(b.wait||0)||a.tv-b.tv),total:c.slots.length,shown:6,year:Math.floor(nowYear())});
  }catch(e){SELL.st.set(id,{err:String(e?.message||e)})}
  sellPaint(id);
}
function sellPaint(id){if(ui.isOpen&&ui.tab==='map'&&mapSt.sell===id)VIEWS.map()}
function sellOpen(id,from){
  mapSt.sell=id;mapSt.back=from||null;mapSt.sn=8;mapSt.sn2=6;mapSt.sn3=6;mapSt.sn4=6;
  ui.tab='map';store.set('tab','map');
  const s=SELL.st.get(id),stale=s&&!s.busy&&s.year!==Math.floor(nowYear());
  if(!s||s.err||stale)sellFind(id);
  render();try{body.scrollTop=0}catch{}
}
function sellExtra(r,kind){
  const tg=[];
  if(kind==='now'){
    if(r.auction)tg.push(`<span class="tag o">${E(r.shop)} · đấu giá, có đối thủ tranh${N(r.start)?` · khởi điểm ${F(r.start)} linh thạch`:''}</span>`);
    else tg.push(`<span class="tag g">${E(r.shop)} · còn ${F(r.left)} món</span>`);
  }else if(kind==='soon'){
    const w=N(r.wait)?r.wait:0,lbl={ky_sau:`đấu giá kỳ sau, mở sau ${fmtTime(w)}`,hoi_muon:`đại hội đang diễn ra nhưng kết thúc sau ${fmtTime(r.endsIn)}, đi mất ${fmtTime(r.tv)} nên không kịp`,hoi_sap:`đại hội dự kiến mở sau ${fmtTime(w)} (theo lịch của game, món có thể lệch chút)`}[r.kind]||'đấu giá sắp tới';
    tg.push(`<span class="tag o">${E(r.shop)} · ${E(lbl)}${N(r.start)?` · khởi điểm ${F(r.start)} linh thạch`:''}</span>`);
  }else if(kind==='rnd')tg.push(`<span class="tag o">${E(r.shop)} · gặp ngẫu nhiên, khoảng ${Math.max(1,Math.round(r.chance*100))}% mỗi lần làm mới</span>`);
  else tg.push(`<span class="tag">${E(r.shop)} · năm nay chưa bày, thử ghé lại năm khác</span>`);
  if(r.sec)tg.push('<span class="tag">Nơi ẩn / chưa lộ trên bản đồ</span>');
  return`<div class="tags" style="grid-column:1/-1;margin:2px 0">${tg.join('')}</div>`;
}
function sellCard(r,kind){
  const D=mapBase(),it=D.byId.get(r.slot);
  if(it)return placeCard(it,sellExtra(r,kind));
  const i=info(r.slot),title=T(i?.ten||i?.diaDanh?.ten||r.slot);
  return`<article class="card" data-slot="${E(r.slot)}" data-title="${E(title)}"><div><b>${E(title)}</b></div><div class="side">${fmtTime(r.tv)}</div>${sellExtra(r,kind)}<div class="acts"><button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button></div></article>`;
}
function sellView(){
  const id=mapSt.sell,s=SELL.st.get(id),rec=C.items.get(id)||{};
  const back=mapSt.back&&mapSt.back!=='map'?`<button class="btn" id="sl-back">← Quay lại ${E((TABS.find(x=>x[0]===mapSt.back)||[])[2]||'')}</button>`:'';
  let h=`<div class="card" style="grid-template-columns:auto 1fr;margin-bottom:6px">${itemIco(id,40)}<div><b style="color:${phamColor(rec.pham_cap)}">${E(itemName(id))}</b><small style="display:block">${E(GRADE_NAMES[rec.pham_cap]||'')} · Tìm nơi bán — giá niêm yết ${F(orderUnit(id))}</small></div></div>
  <div class="acts" style="margin:0 0 6px">${back}<button class="btn" id="sl-again">Dò lại</button><button class="btn" id="sl-exit">Thoát tìm nơi bán</button></div>`;
  if(!s||s.busy)h+=`<div class="empty">Đang dò kệ hàng các nơi… <span id="sl-prog">${E(s?.prog||'')}</span></div>`;
  else if(s.err)h+=`<div class="sub" style="color:#a3342b">${E(s.err)}</div>`;
  else{
    const yr=Math.floor(nowYear());
    if(s.year!==yr)h+=`<div class="sub"><span class="tag o">Đã sang năm mới — kệ hàng đổi, bấm “Dò lại”.</span></div>`;
    const n=mapSt.sn||8,sure=s.now.filter(r=>r.src==='tien_ich'),temp=s.now.filter(r=>r.src!=='tien_ich');
    const sec=(t,hint)=>`<div class="sum">${t}</div>${hint?`<div class="sub" style="margin:0 2px 4px">${hint}</div>`:''}`;
    if(sure.length)h+=sec(`${F(sure.length)} nơi chắc chắn còn hàng khi bạn tới`,'Tiệm cố định và nhà đấu giá của nơi đó (đã tính theo năm tới nơi, đã trừ hàng bị mua hết) · gần nhất trước')+sure.slice(0,n).map(r=>sellCard(r,'now')).join('')+(sure.length>n?`<div class="acts" style="justify-content:center;margin:8px 0"><button class="btn" id="sl-more">Xem thêm ${Math.min(8,sure.length-n)} nơi (còn ${sure.length-n})</button></div>`:'');
    if(temp.length)h+=sec(`${F(temp.length)} nơi đang có sự kiện bày món này`,'Sự kiện/thế cục đã xuất hiện sẵn tại nơi đó (chợ phiên, đại hội đấu giá, gánh hàng rong…). Có thể đổi khi nơi đó làm mới sự kiện.')+temp.slice(0,mapSt.sn2||6).map(r=>sellCard(r,'now')).join('')+(temp.length>(mapSt.sn2||6)?`<div class="acts" style="justify-content:center;margin:8px 0"><button class="btn" id="sl-more2">Xem thêm ${Math.min(6,temp.length-(mapSt.sn2||6))} nơi (còn ${temp.length-(mapSt.sn2||6)})</button></div>`:'');
    if(!s.now.length)h+=`<div class="empty"><span class="tag r">Hiện không nơi nào chắc chắn bày bán hoặc đấu giá món này</span></div>`;
    const sn=s.soon||[];
    if(sn.length)h+=sec(`${F(sn.length)} phiên đấu giá khác có món này`,'Đấu giá kỳ sau của nhà đấu giá, đại hội đã diễn ra nhưng không kịp tới, và đại hội sắp mở theo lịch của game · sớm nhất trước')+sn.slice(0,mapSt.sn4||6).map(r=>sellCard(r,'soon')).join('')+(sn.length>(mapSt.sn4||6)?`<div class="acts" style="justify-content:center;margin:8px 0"><button class="btn" id="sl-more4">Xem thêm ${Math.min(6,sn.length-(mapSt.sn4||6))} phiên (còn ${sn.length-(mapSt.sn4||6)})</button></div>`:'');
    const rn=s.rnd||[];
    if(rn.length)h+=sec(`${F(rn.length)} nơi có thể gặp tiệm ngẫu nhiên bán món này`,'Game bốc ngẫu nhiên khi nơi đó làm mới sự kiện, nên không chắc có. Tỉ lệ là ước tính theo đúng điều kiện và trọng số của game · cao nhất trước')+rn.slice(0,mapSt.sn3||6).map(r=>sellCard(r,'rnd')).join('')+(rn.length>(mapSt.sn3||6)?`<div class="acts" style="justify-content:center;margin:8px 0"><button class="btn" id="sl-more3">Xem thêm ${Math.min(6,rn.length-(mapSt.sn3||6))} nơi (còn ${rn.length-(mapSt.sn3||6)})</button></div>`:'');
    if(!s.now.length&&!(s.rnd||[]).length&&!(s.soon||[]).length&&s.later.length)h+=`<div class="sum">Các tiệm có thể bày món này vào năm khác</div>${s.later.slice(0,5).map(r=>sellCard(r,'later')).join('')}${s.later.length>5?`<div class="sub">…và ${F(s.later.length-5)} tiệm khác.</div>`:''}`;
    if(!s.now.length&&!(s.rnd||[]).length&&!(s.soon||[]).length&&!s.later.length)h+=`<div class="sub">Món này không có trong kệ tiệm nào; chỉ gặp nhờ cơ duyên, rơi từ quái, hoặc đặt hàng qua tool.</div>`;
    h+=`<div class="sub" style="margin-top:6px;opacity:.8">Đã quét ${F(s.total||0)} nơi, kể cả nơi chưa khám phá và tông môn ẩn. Gánh hàng rong dọc đường là sự kiện ngẫu nhiên lúc đi đường nên không thể chỉ ra nơi cụ thể. Đấu giá còn phụ thuộc đối thủ trả giá.</div>`;
  }
  ui._mapSig='sell|'+id+'|'+(s?(s.busy?'b'+(s.prog||''):s.year+'|'+(s.now?.length||0)):'')+'|'+(mapSt.sn||8);
  body.innerHTML=h;
  const on=(i,f)=>{const el=$(body,'#'+i);if(el)el.onclick=f};
  on('sl-back',()=>{const t=mapSt.back;mapSt.sell=null;mapSt.back=null;ui.tab=t;store.set('tab',t);render()});
  on('sl-exit',()=>{mapSt.sell=null;mapSt.back=null;render()});
  on('sl-again',()=>{sellFind(id);render()});
  on('sl-more',()=>{mapSt.sn=(mapSt.sn||8)+8;VIEWS.map()});on('sl-more2',()=>{mapSt.sn2=(mapSt.sn2||6)+6;VIEWS.map()});on('sl-more3',()=>{mapSt.sn3=(mapSt.sn3||6)+6;VIEWS.map()});on('sl-more4',()=>{mapSt.sn4=(mapSt.sn4||6)+6;VIEWS.map()});
}
/* Danh sách món còn thiếu của bộ giả định, kèm nút đặt hàng */
function missingOrderHtml(ids0){
  // Lọc theo túi TẠI LÚC VẼ (không theo lúc xếp): món đã về túi / đang chờ cất thì không còn là "thiếu"
  const eqNow=new Set(A(me().kinhMach?.manh).map(m=>m&&m.item));
  const ids=A(ids0).filter(id=>!(inBag(id)>0||eqNow.has(id)));
  if(!ids.length&&A(ids0).length)return`<div class="sub" style="margin:6px 0 2px"><span class="tag g">Đã đủ ${A(ids0).length} món trong túi</span> — bấm «Xếp vào bộ» để xếp lên kinh mạch.</div>`;
  const rows=ids.map(id=>{
    const blk=orderBlock(id),o=ORD.byItem(id),rec=C.items.get(id)||{};
    let act;
    if(waiting(id)>0)act=`<span class="tag o" title="Túi đầy nên món này đang nằm ở chờ cất">Đang chờ cất vào túi</span>`;
    else if(o){const st=ORD.status(o);act=st==='wait'?`<span class="tag o">Đã đặt · về sau ${yrs(o.readyYear-nowYear())}</span>`:`<span class="tag g">Hàng đã về</span> <button class="btn" data-order-go="1" style="flex:none;padding:2px 8px;font-size:12px">Thanh toán</button>`}
    else if(blk)act=`<span class="tag r" title="${E(blk)}">Không đặt được</span>`;
 else if(money()<orderDeposit(orderUnit(id)))act=`<span class="tag o" title="Cần ${F(orderDeposit(orderUnit(id)))} linh thạch đặt cọc">Chưa đủ tiền cọc ${F(orderDeposit(orderUnit(id)))}</span>`;
    else act=`<button class="btn pri" data-order-item="${E(id)}" style="flex:none;padding:2px 8px;font-size:12px">Đặt hàng · cọc ${F(orderDeposit(orderUnit(id)))}</button>`;
    const sb=`<button class="btn" data-sell="${E(id)}" style="flex:none;padding:2px 8px;font-size:12px" title="Chuyển sang tab Bản đồ và liệt kê các nơi còn hàng">Tìm nơi bán</button>`;
    return`<div><div class="card" style="grid-template-columns:auto 1fr auto;padding:6px 8px">${itemIco(id,30)}<div><b style="color:${phamColor(rec.pham_cap)}">${E(itemName(id))}</b><small> ${E(GRADE_NAMES[rec.pham_cap]||'')}${blk?' · '+E(blk):` · giá ${F(orderUnit(id))}`}</small></div><div class="side">${act}<div style="margin-top:4px">${sb}</div></div></div></div>`;
  }).join('');
  return`<div class="sub" style="margin:6px 0 2px"><b>Còn thiếu ${A(ids).length} món</b> — cần đủ trong túi mới xếp được:</div>${rows}`;
}
/* Tab con: Đã đặt hàng */
function viewOrders(){
  const list=ORD.load().slice().sort((a,b)=>a.readyYear-b.readyYear);
  const locked=list.reduce((t,o)=>t+o.deposit,0);
  const cards=list.map(o=>{
    const st=ORD.status(o),rec=C.items.get(o.item)||{},rest=ORD.remaining(o);
    const status=st==='wait'?`<span class="tag o">Chờ hàng · còn ${yrs(o.readyYear-nowYear())}</span>`:`<span class="tag g">Hàng đã về</span> <small>hạn giữ còn ${yrs(o.holdUntil-nowYear())}</small>`;
    const acts=st==='ready'?`<div class="acts" style="grid-column:1/4"><button class="btn pri" data-pay="${o.id}">Thanh toán ${F(rest)}</button>${ORD.canExtend(o)?`<button class="btn" data-ext="${o.id}">Giữ thêm ${ORDER_CFG.holdYears} năm · phí ${F(ORD.extendFee(o))}</button>`:''}</div>`:'';
    return`<article class="card" style="grid-template-columns:auto 1fr auto">${itemIco(o.item,36)}<div><b style="color:${phamColor(rec.pham_cap)}">${E(itemName(o.item))}${o.qty>1?' ×'+o.qty:''}</b><small>${E(GRADE_NAMES[rec.pham_cap]||'')} · giá ${F(o.total)} · đã cọc ${F(o.deposit)} · còn nợ ${F(rest)}</small></div><div class="side">${status}</div>${acts}<small class="addmsg" style="grid-column:1/3"></small></article>`;
  }).join('');
  body.insertAdjacentHTML('beforeend',`<div class="sub" style="margin:8px 0">Linh thạch đang có: <b>${F(money())}</b> · tiền cọc đang giữ: <b>${F(locked)}</b> · ${list.length} đơn</div>${cards||'<div class="empty">Chưa có đơn đặt hàng nào. Vào "Danh sách", chọn món rồi bấm Đặt hàng.</div>'}<div class="sub" style="margin-top:10px">Luật: cọc 30% khi đặt · hàng về sau 0,5–5 năm tùy phẩm · về rồi trả nốt để nhận vào túi · hàng về được giữ ${ORDER_CFG.holdYears} năm · giữ thêm được 1 lần ${ORDER_CFG.holdYears} năm, phí 10% giá đơn · quá hạn mất hàng và tiền cọc · hệ số giá: Phàm→Thiên ×1…×5, Tiên ×7, Thần ×10 · Nghịch Thiên (dị bảo) không đặt được.</div>`);
  const redo=()=>{VIEWS.items()};
  $$(body,'[data-pay]').forEach(b=>b.onclick=()=>{const card=b.closest('.card'),r=ORD.pay(b.dataset.pay);if(r.ok){toast(r.msg,'ok',6000);redo()}else{$(card,'.addmsg').textContent=r.msg;$(card,'.addmsg').style.color='#a3342b';if(r.bag)bagFullModal()}});
  $$(body,'[data-ext]').forEach(b=>b.onclick=()=>{const r=ORD.extend(b.dataset.ext);toast(r.msg,r.ok?'ok':'',5000);redo()});
}

/* ───────── Tab: Vật phẩm ───────── */
const TYPE_NAMES={cong_phap:'Công pháp',phap_khi:'Pháp khí',dan_duoc:'Đan dược',nguyen_lieu:'Nguyên liệu',linh_duoc:'Linh dược',yeu_tai:'Yêu tài',phu_luc:'Phù lục',tran_ban:'Trận bàn',don_phuong:'Đơn phương',dung_cu:'Dụng cụ',di_hoa:'Dị hỏa',dac_san:'Đặc sản',phuong_tien:'Phương tiện',tru_vat:'Trữ vật',trung_thu:'Trứng thú',lenh_bai:'Lệnh bài',tran_van:'Trận văn',khac:'Khác'};
const GRADE_NAMES={1:'Phàm phẩm',2:'Hoàng phẩm',3:'Huyền phẩm',4:'Địa phẩm',5:'Thiên phẩm',6:'Tiên phẩm',7:'Thần phẩm',8:'Nghịch Thiên'};
let itemIdx=null;
const setNameOf=id=>{try{const sid=C.setOfItem?.get?.(id);return sid?String(T(C.itemSets?.get?.(sid)?.ten||'')):''}catch{return''}};
const itemIndex=()=>itemIdx||(itemIdx=[...C.items].map(([id,r])=>({id,r,name:T(r.ten||id),key:norm(`${r.ten||''} ${TYPE_NAMES[r.loai]||r.loai||''} ${A(r.tag).join(' ')} ${A(r.he).join(' ')} ${setNameOf(id)}`)})).sort((a,b)=>a.name.localeCompare(b.name,'vi')));
const itemUi={q:'',type:'all',grade:'all',he:'all',bag:false,limit:30,open:store.get('itemOpen',true)};
const inBag=id=>Number(me().tuiDo?.[id]||0),waiting=id=>Number(me().choCat?.[id]||0);
/* ───────── Tab con: Tìm theo hình (công pháp / pháp khí) ───────── */
const PHAM_COLOR_DEF={1:'#2b2b2b',2:'#4f8a3c',3:'#4a68a6',4:'#7a4ba3',5:'#c9661a',6:'#c64a96',7:'#b52a24',8:'#8a4fc0'};
let gameColors=null;
function detectGameColors(){
  if(gameColors)return gameColors;
  const out={he:{},pham:{}};
  try{
    for(const sh of document.styleSheets){
      let rules;try{rules=sh.cssRules}catch{continue}
      for(const r of rules||[]){
        const sel=r.selectorText,col=r.style&&r.style.color;
        if(!sel||!col)continue;
        let m=sel.match(/\.(?:pham|grade|rarity|q|p)[-_]?([1-8])\b/i);if(m&&!out.pham[m[1]])out.pham[m[1]]=col;
        m=sel.match(/\.(?:he|el|element|hanh)[-_](kim|moc|thuy|hoa|tho|bang|loi|phong|am|vo_sac)\b/i);if(m&&!out.he[m[1].toLowerCase()])out.he[m[1].toLowerCase()]=col;
      }
    }
  }catch{}
  return gameColors=out;
}
const heColor=h=>{const c=detectGameColors().he[h];return colorOk(c)?c:(h==='am'?'#9a86c8':HE_COLOR[h])||'#7a1f1a'};
const colorOk=c=>!!c&&!/transparent|inherit|currentcolor|initial|unset|var\(|rgba?\([^)]*[,/]\s*0(\.0+)?\s*\)\s*$/i.test(String(c).trim());
const phamColor=p=>{const c=detectGameColors().pham[p];return colorOk(c)?c:(PHAM_COLOR_DEF[p]||'#7a1f1a')};
const heHtml=list=>A(list).map(h=>`<span style="background:${heColor(h)};color:${h==='am'?'#f0e9d6':'#2b2b2b'};font-weight:600;padding:0 5px;border:1px solid rgba(43,43,43,.3)">${E(ELEMENT_NAMES[h]||h)}</span>`).join(' ');
const gradeHtml=p=>N(p)?`<span style="color:${phamColor(p)};font-weight:700">${E(GRADE_NAMES[p]||('Phẩm '+p))}</span>`:'';
const shapeUi={cells:new Set(),tab:'exact',loai:'all',mirror:false,grade:'all',res:null,limit:20};
const SHAPE_N=7;
const parseHinh=h=>{
  const out=[];
  A(h).forEach((row,y)=>{[...String(row)].forEach((ch,x)=>{if(ch!==' '&&ch!=='.'&&ch!=='-'&&ch!=='_'&&ch!=='0')out.push([x,y])})});
  return out;
};
const canonShape=(pts,mirror)=>{
  if(!pts.length)return '';
  const norm1=p=>{const mx=Math.min(...p.map(q=>q[0])),my=Math.min(...p.map(q=>q[1]));return p.map(q=>[q[0]-mx,q[1]-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(q=>q.join(',')).join(';')};
  const rot=p=>p.map(([x,y])=>[-y,x]);
  const flip=p=>p.map(([x,y])=>[-x,y]);
  let best=null;
  for(const base of mirror?[pts,flip(pts)]:[pts]){
    let cur=base;
    for(let r=0;r<4;r++){const k=norm1(cur);if(best===null||k<best)best=k;cur=rot(cur)}
  }
  return best;
};
let shapeIdxCache=null;
const shapeIndex=()=>{
  if(shapeIdxCache)return shapeIdxCache;
  const rows=[];
  for(const [id,r] of C.items){
    if(r.loai!=='cong_phap'&&r.loai!=='phap_khi')continue;
    if(!Array.isArray(r.hinh))continue;
    const pts=parseHinh(r.hinh);
    if(!pts.length)continue;
    rows.push({id,r,pts,n:pts.length,k0:canonShape(pts,false),k1:canonShape(pts,true)});
  }
  return shapeIdxCache=rows;
};
const PASSIVE_LABEL={toc_do:'Tốc độ tu luyện',dot_pha:'Tỉ lệ đột phá',khi_huyet:'Khí huyết',ho_the:'Hộ thể',khang_tam_ma:'Kháng tâm ma'};
function passiveLines(bd){
  const out=[];if(!bd)return out;
  let defs=null;
  try{const core=window.tuTien?.core||{};defs=core['character/statDefs']?.STAT_DEFS||null}catch{}
  const fmt=(v,unit)=>unit==='pct'?('+'+F(v*100)+'%'):((v>0?'+':'')+F(v));
  const byKey=new Map();
  if(defs)for(const d of defs)byKey.set(d.key,d);
  for(const [k,v] of Object.entries(bd)){
    if(k==='chi_so'&&v&&typeof v==='object'){
      for(const [c,x] of Object.entries(v)){const d=byKey.get('chi_so.'+c);out.push((d?.label||c)+' '+fmt(Number(x),d?.unit||'flat'))}
      continue;
    }
    if(!N(v))continue;
    const d=byKey.get(k);
    out.push((d?.label||PASSIVE_LABEL[k]||k)+' '+fmt(Number(v),d?.unit||(Math.abs(v)<1?'pct':'flat')));
  }
  return out;
}
const DANG_NAME={cong:'Công',thu:'Thủ',khong_che:'Khống chế',hoi_phuc:'Hồi phục'};
function shapeCardHtml(r,id){
  const pts=parseHinh(r.hinh);
  const w=Math.max(...pts.map(p=>p[0]))+1,h=Math.max(...pts.map(p=>p[1]))+1;
  const on=new Set(pts.map(p=>p.join(',')));
  let mini=`<div style="display:grid;grid-template-columns:repeat(${w},13px);gap:2px;flex:none">`;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)mini+=`<i style="width:13px;height:13px;border-radius:2px;background:${on.has(x+','+y)?'var(--gold)':'rgba(43,43,43,.07)'}"></i>`;
  mini+='</div>';
  let kind=TYPE_NAMES[r.loai]||r.loai||'';
  try{const f=window.tuTien?.core?.['character/pieces']?.itemKindName||window.tuTien?.core?.['index']?.itemKindName;if(typeof f==='function')kind=f(r)||kind}catch{}
  const ch=r.chieu;
  const lines=[];
  if(N(r.linh_luc))lines.push(`Linh lực gốc/lượt: <b>${F(r.linh_luc)}</b>`);
  if(ch)lines.push(`Chiêu <b>${E(T(ch.ten||''))}</b> · ${E(DANG_NAME[ch.dang]||ch.dang||'')} · phí ${F(ch.phi||0)} · hồi ${F(ch.hoi||0)} · uy ${F(ch.uy||0)}`);
  const pl=passiveLines(r.bi_dong);
  if(pl.length)lines.push('Bị động: '+E(pl.join(' · ')));
  if(A(r.he).length>1)lines.push('Mảnh đa hệ: '+heHtml(r.he));
  if(r.tran_phai)lines.push('Trận phái: '+E(String(r.tran_phai)));
  const tags=A(r.tag).filter(Boolean);
  const own=inBag(id);
  return `<article class="card" data-item="${E(id)}" style="grid-template-columns:auto 1fr;gap:10px;align-items:start;border-left:3px solid ${phamColor(r.pham_cap)}">${mini}<div>
    <b style="color:${phamColor(r.pham_cap)}">${E(T(r.ten||id))}</b>${own>0?` <small>(túi: ${F(own)})</small>`:''}
    <small style="display:block">${E(kind)} · ${gradeHtml(r.pham_cap)}${N(r.canh_gioi)?` · ${E(cgTen(r.canh_gioi)||('cảnh '+r.canh_gioi))}`:''}${A(r.he).length?' · '+heHtml(r.he):''} · ${pts.length} ô</small>
    ${lines.map(l=>`<small style="display:block;margin-top:2px">${l}</small>`).join('')}
    ${r.mo_ta?`<small style="display:block;margin-top:3px;opacity:.75">${E(T(r.mo_ta))}</small>`:''}
    ${tags.length?`<small style="display:block;margin-top:2px;opacity:.6">${E(tags.join(' · '))}</small>`:''}
    ${r.gia?`<small style="display:block;opacity:.6">Giá ${F(r.gia)}</small>`:''}
  </div></article>`;
}
/* small ⊆ big (cho phép xoay 90°, tuỳ chọn lật gương, tịnh tiến): mảnh `small` đặt vừa vào vùng `big` */
function shapeFits(small,big,mirror){
  if(!small.length||small.length>big.length)return false;
  const bigSet=new Set(big.map(q=>q.join(',')));
  const rot=p=>p.map(([x,y])=>[-y,x]),flip=p=>p.map(([x,y])=>[-x,y]);
  for(const base of mirror?[small,flip(small)]:[small]){
    let cur=base;
    for(let r=0;r<4;r++){
      const a0=cur[0];
      for(const b0 of big){
        const dx=b0[0]-a0[0],dy=b0[1]-a0[1];
        if(cur.every(q=>bigSet.has((q[0]+dx)+','+(q[1]+dy))))return true;
      }
      cur=rot(cur);
    }
  }
  return false;
}
function shapeSearch(){
  const pts=[...shapeUi.cells].map(s=>s.split(',').map(Number));
  if(!pts.length){shapeUi.res=null;return}
  const key=canonShape(pts,shapeUi.mirror);
  const pass=x=>(shapeUi.loai==='all'||x.r.loai===shapeUi.loai)&&(shapeUi.grade==='all'||String(x.r.pham_cap)===shapeUi.grade);
  const exact=[],fit=[],contain=[];
  for(const x of shapeIndex()){
    if(!pass(x))continue;
    if(x.n===pts.length&&(shapeUi.mirror?x.k1:x.k0)===key){exact.push(x);continue}
    if(x.n<pts.length&&shapeFits(x.pts,pts,shapeUi.mirror))fit.push(x);
    else if(x.n>pts.length&&shapeFits(pts,x.pts,shapeUi.mirror))contain.push(x);
  }
  const byGrade=(a,b)=>(b.r.pham_cap||0)-(a.r.pham_cap||0)||String(a.r.ten).localeCompare(String(b.r.ten),'vi');
  exact.sort(byGrade);
  fit.sort((a,b)=>b.n-a.n||byGrade(a,b));       // lấp được nhiều ô nhất trước
  contain.sort((a,b)=>a.n-b.n||byGrade(a,b));   // sát hình vẽ nhất trước
  shapeUi.res={n:pts.length,exact:exact.map(x=>x.id),fit:fit.map(x=>x.id),contain:contain.map(x=>x.id)};
}
let shapeTimer=null;
const shapeLive=()=>{clearTimeout(shapeTimer);shapeTimer=setTimeout(()=>{shapeSearch();renderShapeResults()},120)};
function renderShapeResults(){
  const box=$(body,'#sh-res');if(!box)return;
  const r=shapeUi.res;
  if(!r){box.innerHTML='<div class="sub">Vẽ tới đâu lọc tới đó. Chưa vẽ ô nào.</div>';return}
  const tabs=[['exact','Khớp đúng',r.exact],['fit','Ráp vừa',r.fit],['contain','Chứa hình',r.contain]];
  if(!tabs.find(t=>t[0]===shapeUi.tab&&t[2].length)){const f=tabs.find(t=>t[2].length);if(f)shapeUi.tab=f[0]}
  const cur=tabs.find(t=>t[0]===shapeUi.tab)||tabs[0];
  const hint={exact:'Cùng hình với hình vẽ (xoay 90° vẫn khớp).',fit:'Mảnh nhỏ hơn, đặt lọt trong vùng đã vẽ — nhiều ô nhất trước.',contain:'Mảnh lớn hơn, hình vẽ nằm trọn bên trong — sát hình nhất trước.'}[cur[0]];
  const lim=shapeUi.limit;
  box.innerHTML=`<div class="bar" style="gap:6px;flex-wrap:wrap">${tabs.map(([k,t,ids])=>`<button class="chip ${k===cur[0]?'on':''}" data-shtab="${k}">${t} (${F(ids.length)})</button>`).join('')}</div>
    <div class="sub">Hình ${r.n} ô${shapeUi.mirror?' · cho lật gương':''} — ${E(hint)}</div>`
    +(cur[2].slice(0,lim).map(id=>shapeCardHtml(C.items.get(id),id)).join('')||'<div class="sub">Không có mảnh nào ở nhóm này.</div>')
    +(cur[2].length>lim?'<button class="btn" id="sh-more" style="width:100%">Xem thêm</button>':'');
  $$(box,'[data-shtab]').forEach(b=>b.onclick=()=>{shapeUi.tab=b.dataset.shtab;shapeUi.limit=20;renderShapeResults()});
  $(box,'#sh-more')?.addEventListener('click',()=>{shapeUi.limit+=20;renderShapeResults()});
}
function viewShapeSearch(){
  const grades=[...new Set(shapeIndex().map(x=>x.r.pham_cap).filter(N))].sort((a,b)=>a-b);
  let cells='';
  for(let y=0;y<SHAPE_N;y++)for(let x=0;x<SHAPE_N;x++){
    const on=shapeUi.cells.has(x+','+y);
    cells+=`<div class="shc" data-c="${x},${y}" style="aspect-ratio:1;border-radius:4px;cursor:pointer;border:1px solid rgba(43,43,43,.3);background:${on?'var(--gold)':'rgba(43,43,43,.06)'}"></div>`;
  }
  body.insertAdjacentHTML('beforeend',`<div class="panel"><b style="color:var(--gold)">Tìm công pháp / pháp khí theo hình</b>
    <div class="sub">Chấm hoặc kéo để vẽ (lưới ${SHAPE_N}×${SHAPE_N}); kết quả lọc ngay khi vẽ. Vị trí trên lưới không quan trọng, xoay 90° vẫn khớp.</div>
    <div id="sh-grid" style="display:grid;grid-template-columns:repeat(${SHAPE_N},1fr);gap:3px;max-width:300px;margin:8px 0;touch-action:none;user-select:none">${cells}</div>
    <div class="bar" style="flex-wrap:wrap;gap:6px">
      <select id="sh-loai"><option value="all">Công pháp + Pháp khí</option><option value="cong_phap" ${shapeUi.loai==='cong_phap'?'selected':''}>Chỉ công pháp</option><option value="phap_khi" ${shapeUi.loai==='phap_khi'?'selected':''}>Chỉ pháp khí</option></select>
      <select id="sh-grade"><option value="all">Mọi phẩm</option>${grades.map(g2=>`<option value="${g2}" ${String(shapeUi.grade)===String(g2)?'selected':''}>${E(GRADE_NAMES[g2]||('Phẩm '+g2))}</option>`).join('')}</select>
      <button class="chip ${shapeUi.mirror?'on':''}" id="sh-mirror">Cho lật gương</button>
    </div>
    <div class="bar" style="gap:6px"><button class="btn pri" id="sh-go">Tìm lại</button><button class="btn" id="sh-clear">Xóa hình</button><span class="sub" id="sh-cnt">${shapeUi.cells.size} ô</span></div>
  </div><div id="sh-res"></div>`);
  const grid=$(body,'#sh-grid');
  const paint=(el,val)=>{
    const c=el?.dataset?.c;if(!c)return;
    if(val)shapeUi.cells.add(c);else shapeUi.cells.delete(c);
    el.style.background=val?'var(--gold)':'rgba(43,43,43,.06)';
    $(body,'#sh-cnt').textContent=shapeUi.cells.size+' ô';
    shapeLive();
  };
  let painting=null;
  const rootN=panel.getRootNode();
  const at=e=>{const el=(rootN.elementFromPoint?rootN:document).elementFromPoint(e.clientX,e.clientY);return el&&el.closest?el.closest('.shc'):null};
  grid.addEventListener('pointerdown',e=>{const el=at(e);if(!el)return;e.preventDefault();painting=!shapeUi.cells.has(el.dataset.c);paint(el,painting);try{grid.setPointerCapture(e.pointerId)}catch{}});
  grid.addEventListener('pointermove',e=>{if(painting===null)return;const el=at(e);if(el)paint(el,painting)});
  const stop=()=>{painting=null};
  grid.addEventListener('pointerup',stop);grid.addEventListener('pointercancel',stop);
  $(body,'#sh-loai').onchange=e=>{shapeUi.loai=e.target.value;shapeLive()};
  $(body,'#sh-grade').onchange=e=>{shapeUi.grade=e.target.value;shapeLive()};
  $(body,'#sh-mirror').onclick=e=>{shapeUi.mirror=!shapeUi.mirror;e.currentTarget.classList.toggle('on',shapeUi.mirror);shapeLive()};
  $(body,'#sh-clear').onclick=()=>{shapeUi.cells.clear();shapeUi.res=null;$$(body,'.shc').forEach(el=>el.style.background='rgba(43,43,43,.06)');$(body,'#sh-cnt').textContent='0 ô';renderShapeResults()};
  $(body,'#sh-go').onclick=()=>{shapeSearch();renderShapeResults()};
  if(shapeUi.cells.size&&!shapeUi.res)shapeSearch();
  renderShapeResults();
}

const itemSub={v:'list'};
VIEWS.items=()=>{
  if(itemSub.v==='shape')body.innerHTML='';else if(itemSub.v==='orders')body.innerHTML='';else VIEWS.itemsList();
  const bar=`<div class="bar" id="i-sub" style="gap:6px"><button class="chip ${itemSub.v==='list'?'on':''}" data-sub="list">Danh sách</button><button class="chip ${itemSub.v==='shape'?'on':''}" data-sub="shape">Tìm theo hình</button><button class="chip ${itemSub.v==='orders'?'on':''}" data-sub="orders">Đã đặt hàng${ORD.load().length?` (${ORD.load().length}${ORD.readyCount()?' · '+ORD.readyCount()+' đã về':''})`:''}</button></div>`;
  body.insertAdjacentHTML('afterbegin',bar);
  $$(body,'#i-sub [data-sub]').forEach(b=>b.onclick=()=>{itemSub.v=b.dataset.sub;VIEWS.items()});
  if(itemSub.v==='shape')viewShapeSearch();
  if(itemSub.v==='orders')viewOrders();
};
VIEWS.itemsList=()=>{
  // Đủ mọi entry trong content.items (Map game); bộ lọc loai/phẩm khớp enum game
  const allIdx=itemIndex();
  const typeOrder=['cong_phap','phap_khi','dan_duoc','linh_duoc','nguyen_lieu','yeu_tai','phu_luc','tran_ban','don_phuong','dung_cu','di_hoa','dac_san','phuong_tien','tru_vat','trung_thu','lenh_bai','tran_van','khac'];
  const types=[...new Set(allIdx.map(x=>x.r.loai).filter(Boolean))].sort((a,b)=>{
    const ia=typeOrder.indexOf(a),ib=typeOrder.indexOf(b);
    return (ia<0?99:ia)-(ib<0?99:ib)||String(TYPE_NAMES[a]||a).localeCompare(TYPE_NAMES[b]||b,'vi');
  });
  const grades=[...new Set(allIdx.map(x=>x.r.pham_cap).filter(N))].sort((a,b)=>a-b);
  const needHe=itemUi.type==='cong_phap'||itemUi.type==='phap_khi';
  if(!needHe)itemUi.he='all';
  const heSet=new Set();
  if(needHe){
    for(const x of allIdx){
      if(x.r.loai!==itemUi.type)continue;
      for(const h of A(x.r.he))if(h)heSet.add(h);
    }
  }
  const heList=[...heSet].sort((a,b)=>String(ELEMENT_NAMES[a]||a).localeCompare(ELEMENT_NAMES[b]||b,'vi'));
  const q=norm(itemUi.q);
  const all=allIdx.filter(x=>{
    if(itemUi.type!=='all'&&x.r.loai!==itemUi.type)return false;
    if(itemUi.grade!=='all'&&String(x.r.pham_cap)!==itemUi.grade)return false;
    if(needHe&&itemUi.he!=='all'&&!A(x.r.he).includes(itemUi.he))return false;
    if(itemUi.bag&&!(inBag(x.id)>0||waiting(x.id)>0))return false;
    if(q&&!x.key.includes(q)&&!norm(x.name).includes(q))return false;
    return true;
  });
  const shown=all.slice(0,itemUi.limit);
  const heSel=needHe?`<select id="i-he"><option value="all">Mọi hệ</option>${heList.map(h=>`<option value="${E(h)}" ${itemUi.he===h?'selected':''}>${E(ELEMENT_NAMES[h]||h)}</option>`).join('')}</select>`:'';
  body.innerHTML=`<div class="bar"><input type="search" id="i-q" placeholder="Tìm vật phẩm…" value="${E(itemUi.q)}" class="grow"></div>
  <div class="bar" style="flex-wrap:wrap;gap:6px">
    <select id="i-type"><option value="all">Mọi loại</option>${types.map(t=>`<option value="${E(t)}" ${itemUi.type===t?'selected':''}>${E(TYPE_NAMES[t]||t)}</option>`).join('')}</select>
    <select id="i-grade"><option value="all">Mọi phẩm</option>${grades.map(g=>`<option value="${g}" ${String(itemUi.grade)===String(g)?'selected':''}>${E(GRADE_NAMES[g]||('Phẩm '+g))}</option>`).join('')}</select>
    ${heSel}
    <button class="chip ${itemUi.bag?'on':''}" id="i-bag">Đang có</button>
    <button class="chip" id="i-fold" title="Mở hoặc thu gọn chi tiết của mọi vật phẩm đang hiện">${itemUi.open?'Thu gọn chi tiết':'Mở chi tiết'}</button>
  </div>
  <div class="sum">${F(all.length)} / ${F(allIdx.length)} vật phẩm${all.length>shown.length?` · hiện ${shown.length}`:''}</div>
  ${shown.map(({id,r})=>`<article class="card" data-item="${E(id)}" style="grid-template-columns:auto 1fr auto">${itemIco(id,36)}<div><b style="color:${phamColor(r.pham_cap)}">${E(T(r.ten||id))}</b><small>${E(TYPE_NAMES[r.loai]||r.loai||'')} · ${gradeHtml(r.pham_cap)}${N(r.canh_gioi)?` · ${E(cgTen(r.canh_gioi)||('cảnh '+r.canh_gioi))}`:''}${A(r.he).length?' · '+heHtml(r.he):''}${setNameOf(id)?' · <b title="Đủ 2 món trở lên trên kinh mạch thì có hiệu ứng bộ">Bộ '+E(setNameOf(id))+'</b>':''}</small></div><div class="side">${inBag(id)?`Túi: ${F(inBag(id))}`:''}${waiting(id)?`<small>Chờ cất: ${F(waiting(id))}</small>`:''}</div><details class="itd" data-id="${E(id)}" ${itemUi.open?'open':''} style="grid-column:1/-1"><summary style="cursor:pointer;color:var(--cyan);font-size:12px">Chi tiết vật phẩm</summary><div class="itd-body">${r.mo_ta?`<small class="itd-fb">${E(T(r.mo_ta))}</small>`:''}</div></details>${orderRowHtml(id,r)}</article>`).join('')||'<div class="empty">Không tìm thấy vật phẩm.</div>'}
  ${all.length>shown.length?'<button class="btn" id="i-more" style="width:100%">Xem thêm</button>':''}`;
  let t;$(body,'#i-q').oninput=e=>{itemUi.q=e.target.value;itemUi.limit=30;clearTimeout(t);t=setTimeout(()=>{VIEWS.items();const i=$(body,'#i-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)},250)};
  $(body,'#i-type').onchange=e=>{itemUi.type=e.target.value;if(itemUi.type!=='cong_phap'&&itemUi.type!=='phap_khi')itemUi.he='all';itemUi.limit=30;render()};
  $(body,'#i-grade').onchange=e=>{itemUi.grade=e.target.value;itemUi.limit=30;render()};
  $(body,'#i-he')&&($(body,'#i-he').onchange=e=>{itemUi.he=e.target.value;itemUi.limit=30;render()});
  $(body,'#i-bag').onclick=()=>{itemUi.bag=!itemUi.bag;itemUi.limit=30;render()};
  $(body,'#i-more')?.addEventListener('click',()=>{itemUi.limit+=30;render()});
  $(body,'#i-fold').onclick=()=>{itemUi.open=!itemUi.open;store.set('itemOpen',itemUi.open);VIEWS.itemsList()};
  /* Thẻ chi tiết do chính game dựng (chỉ số, tác dụng, yêu cầu, nguyên liệu…), gắn khi mở để nhẹ */
  $$(body,'details.itd').forEach(d=>{
    const fill=()=>{const box=$(d,'.itd-body');if(!box||box.dataset.mounted)return;box.dataset.mounted='1';try{const k=window.tuTien?.ui?.kit;if(k?.itemCard){const n=k.itemCard({id:d.dataset.id});box.innerHTML='';box.appendChild(n)}}catch{}};
    if(d.open)fill();d.addEventListener('toggle',()=>{if(d.open)fill()});
  });
  $$(body,'[data-order]').forEach(b=>b.onclick=()=>{const card=b.closest('[data-item]'),q=Math.max(1,Math.floor(Number($(card,'.qty').value)||1));orderConfirm(b.dataset.order,q,()=>VIEWS.items())});
  $$(body,'.qty').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')i.closest('[data-item]').querySelector('[data-order]')?.click()});
};


/* ───────── Tab: Kiểm tra ───────── */
function checks(){
  const rows=[],add=(group,name,ok,note='')=>rows.push({group,name,ok,note}),nv=me(),r=run();
  const fnOk=k=>typeof g[k]==='function';
  add('Chức năng của game','Thời gian đi đường',fnOk('travelYears'));add('Chức năng của game','Quãng đường (dặm)',fnOk('distanceLi'));
  add('Chức năng của game','Việc treo thưởng đã nhận',fnOk('orderList'));add('Chức năng của game','Tiện ích tại nơi chốn',fnOk('facilitiesAt'));
  add('Chức năng của game','Đổi bộ kinh mạch',fnOk('switchLoadout'));add('Chức năng của game','Đặt / tháo mảnh kinh mạch',fnOk('datManh')&&fnOk('goManh')&&fnOk('doiManh'));
  // Game 0.3.0 (không bắt buộc ở bản cũ: thiếu thì tool tự dùng đường cũ)
  {const G3='Tính năng game 0.3.0',opt=(name,ok,note)=>add(G3,name,ok?true:null,ok?'':(note||'Bản game này chưa có — tool dùng đường cũ'));
   opt('Kết bạn / Tỏ lòng / Ngỏ ý (startBond, personCard)',fnOk('startBond')&&fnOk('personCard'));
   opt('Dò căn cốt (revealNpcRoot)',fnOk('revealNpcRoot'));
   opt('Từ biệt đồng hành (endCompanion)',fnOk('endCompanion'));
   opt('Bỏ đồ chờ cất (catDoCho / boHetDoCho)',fnOk('catDoCho')&&fnOk('boHetDoCho'));
   opt('Bộ đồ (itemSets)',Boolean(C.itemSets&&C.itemSets.size),'Không có dữ liệu bộ đồ');
   opt('Đường cong kháng tâm ma (demonResistCurve)',Boolean(BuildEngine.core&&typeof BuildEngine.core.dmc==='function'),'Chưa chuẩn bị / bản game cũ — kháng tâm ma tính thô');}
  add('Dữ liệu kiếp này','Vị trí nhân vật',hasSlot(r.viTri));add('Dữ liệu kiếp này','Kinh mạch',Array.isArray(nv.kinhMach?.manh));add('Dữ liệu kiếp này','Túi đồ',typeof nv.tuiDo==='object');
  add('Dữ liệu kiếp này','Bản đồ',typeof window.map?.cam==='object','Mở bản đồ để vẽ đường');
  const K=BuildEngine.core;
  if(!K)add('Tính toán nâng cao','Chưa chuẩn bị',null,'Bấm "Kiểm tra lại"');
  else{for(const [k,label] of Object.entries(K.labels||{}))if(k!=='PO'&&!(K.viaPublic&&!(k in (K.pubMap||{}))))add('Tính toán nâng cao',label,Boolean(K[k]));add('Tính toán nâng cao','Phiên bản game đang chạy',true,K.bundle||'')}
  return rows;
}
/* ───────── Tab: Luân hồi (thành tựu, Bảo lục, truyền thuyết xuyên kiếp) ───────── */
const ACH_GRP=[['canh_gioi','Cảnh giới'],['pham_chat','Phẩm chất'],['tong_mon','Tông môn'],['dao_lu','Nhân duyên'],['ket_nghia','Nhân duyên'],['nuoc','Trúc cơ theo nước'],['nghe','Nghề'],['vo_nhai_uyen','Vô Nhai Uyên'],['chet','Cách chết'],['bao_luc','Bảo lục'],['tuyet_menh','Độc mệnh']];
const achGroup=id=>{const k=String(id).replace(/^thanh_tuu\./,'').split('.')[0];return(ACH_GRP.find(x=>k===x[0]||k.startsWith(x[0]))||[k,'Khác'])[1]};
const luanUi={tab:'tuu',showDone:false};
VIEWS.luan=()=>{
  const m=g.state.meta||{},tl=m.tienLo||{},got=new Set(A(tl.thanhTuu)),lore=new Set(A(tl.lore));
  const list=[...C.thanhTuu.values()],pts=list.reduce((a,x)=>a+(Number(x.diem)||0),0),gotPts=list.filter(x=>got.has(x.id)).reduce((a,x)=>a+(Number(x.diem)||0),0);
  const rc=relicCatalog(),rcOwned=rc.filter(x=>x.owned).length,loreAll=[...C.lore.values()];
  const tabs=[['tuu',`Thành tựu · ${got.size}/${list.length}`],['lore',`Truyền thuyết · ${loreAll.filter(x=>lore.has(x.id)).length}/${loreAll.length}`]];
  let main='';
  if(luanUi.tab==='lore'){
    main=`<div class="sub" style="margin:0 2px 6px">Truyền thuyết chưa tìm ra được giấu nội dung để khỏi lộ cốt truyện; chỉ hiện số lượng theo nhóm.</div>`+
      [...new Set(loreAll.map(x=>x.nhom))].map(nh=>{const xs=loreAll.filter(x=>x.nhom===nh),k=xs.filter(x=>lore.has(x.id));
        return`<article class="card"><div class="ico nd">${sealIco('書',34)}</div><div><b>${E(nh.replace(/_/g,' '))}</b><small>${k.length}/${xs.length} mảnh đã biết</small>${k.map(x=>`<details style="margin-top:3px"><summary>${E(T(x.ten))}</summary><div class="sub">${E(T(x.text||'').trim())}</div></details>`).join('')}${xs.length>k.length?`<div class="sub" style="margin-top:3px">Còn ${xs.length-k.length} mảnh chưa tìm ra.</div>`:''}</div></article>`}).join('');
  }else{
    const grp=new Map();
    for(const x of list){const gn=achGroup(x.id);if(!grp.has(gn))grp.set(gn,[]);grp.get(gn).push(x)}
    main=`<div class="bar"><label class="sub"><input type="checkbox" id="l-done" ${luanUi.showDone?'checked':''}> Hiện cả thành tựu đã đạt</label></div>`+
      [...grp].map(([gn,xs])=>{
        xs.sort((a,b)=>(got.has(a.id)-got.has(b.id))||(Number(b.diem)||0)-(Number(a.diem)||0));
        const rows=xs.filter(x=>luanUi.showDone||!got.has(x.id));
        if(!rows.length)return'';
        return`<h3>${E(gn)} · ${xs.filter(x=>got.has(x.id)).length}/${xs.length}</h3>`+rows.map(x=>{
          const ok=got.has(x.id),hid=x.an&&!ok;
          return`<article class="card ${ok?'late':''}"><div class="ico nd">${sealIco(ok?'成':'未',30)}</div><div><b>${hid?'Thành tựu ẩn':E(T(x.ten))}</b><small>${hid?'Chưa lộ điều kiện — cứ chơi rồi sẽ biết.':E(T(x.mo_ta||''))}</small></div><div class="side"><b>${ok?'✓':'+'+F(x.diem||0)}</b><small>điểm</small></div></article>`}).join('');
      }).join('');
  }
  body.innerHTML=`<div class="panel"><b style="color:var(--gold)">Luân hồi · kiếp ${F(m.kiep||run().kiep||0)}</b><div class="sub">Điểm thành tựu ${F(gotPts)}/${F(pts)} · điểm luân hồi hiện có ${F(m.diemLuanHoi||0)} · Bảo lục Nghịch Thiên ${rcOwned}/${rc.length}${rcOwned<rc.length?' (xem tab Bí cảnh & Dị bảo → Bảo lục)':''}</div></div>
  <div class="bar">${tabs.map(([k,n])=>`<button type="button" class="btn ${luanUi.tab===k?'on':''}" data-luan="${k}">${E(n)}</button>`).join('')}</div>${main}`;
  for(const b of $$(body,'[data-luan]'))b.onclick=()=>{luanUi.tab=b.dataset.luan;VIEWS.luan()};
  const dn=$(body,'#l-done');if(dn)dn.onchange=()=>{luanUi.showDone=dn.checked;VIEWS.luan()};
};

/* ───────── Tab: Dịch Dung Quán (đổi tên nhân vật) ───────── */
const DUNG_FEE=10000,DUNG_MAX=24;
const dungUi={name:'',msg:'',ok:true};
function dungCheck(raw){
  const t=String(raw??'').replace(/\s+/g,' ').trim();
  if(!t)return{ok:false,msg:'Hãy nhập tên mới.'};
  if([...t].length>DUNG_MAX)return{ok:false,msg:`Tên tối đa ${DUNG_MAX} ký tự.`};
  if(/[\u0000-\u001f\u007f<>\uE000-\uF8FF]/.test(t))return{ok:false,msg:'Tên có ký tự không dùng được.'};
  if(t===me().ten)return{ok:false,msg:'Trùng tên hiện tại.'};
  return{ok:true,name:t};
}
function dungDoi(raw){
  const c=dungCheck(raw);if(!c.ok)return c;
  const old=me().ten;
  const r=gameTx(ctx=>{
    const nv=ctx.run.nhanVat,have=Number(nv.linhThach)||0;
    if(have<DUNG_FEE)return{ok:false,msg:`Chưa đủ linh thạch: cần ${F(DUNG_FEE)}, đang có ${F(have)}.`};
    nv.linhThach=have-DUNG_FEE;nv.ten=c.name;
    for(const e of A(ctx.run.thienKieuBang?.ds))if(e&&e.id==='nguoi_choi')e.ten=c.name;
    return{ok:true};
  });
  if(!r.ok)return r;
  return{ok:true,msg:`Đã đổi tên «${old}» thành «${c.name}», tốn ${F(DUNG_FEE)} linh thạch.`};
}
VIEWS.dung=()=>{
  const nv=me(),have=Number(nv.linhThach)||0,enough=have>=DUNG_FEE;
  body.innerHTML=`<div class="panel"><b style="color:var(--gold)">Dịch Dung Quán</b><div class="sub">Đổi tên đổi diện, người cũ coi như không quen. Mỗi lần đổi tốn <b>${F(DUNG_FEE)}</b> linh thạch (bạn có ${F(have)}). Tên mới hiện ở mọi nơi trong game, kể cả Thiên Kiều Bảng.</div></div>
  <div class="panel"><div class="sub">Tên hiện tại: <b>${E(nv.ten||'—')}</b></div><div class="bar" style="margin-top:6px"><input type="text" id="d-name" class="grow" maxlength="${DUNG_MAX}" placeholder="Tên mới (tối đa ${DUNG_MAX} ký tự)" value="${E(dungUi.name)}"><button class="btn ${enough?'on':''}" id="d-go" ${enough?'':'disabled'}>Đổi tên · ${F(DUNG_FEE)}</button></div>${dungUi.msg?`<div class="sub" style="margin-top:6px;color:${dungUi.ok?'var(--jade)':'var(--red,#c4472c)'}">${E(dungUi.msg)}</div>`:''}</div>`;
  $(body,'#d-name').oninput=e=>{dungUi.name=e.target.value};
  $(body,'#d-go').onclick=()=>{
    const c=dungCheck(dungUi.name);if(!c.ok){dungUi.msg=c.msg;dungUi.ok=false;VIEWS.dung();return}
    if(!confirm(`Đổi tên thành «${c.name}»? Tốn ${F(DUNG_FEE)} linh thạch.`))return;
    const r=dungDoi(dungUi.name);dungUi.msg=r.msg;dungUi.ok=r.ok;if(r.ok)dungUi.name='';VIEWS.dung();
  };
};

VIEWS.check=()=>{
  const rows=checks(),bad=rows.filter(x=>x.ok===false),groups=[...new Set(rows.map(x=>x.group))];
  body.innerHTML=`<div class="panel"><b style="color:var(--gold)">${bad.length?`${bad.length} mục chưa khớp với bản game hiện tại`:'Mọi mục đều khớp với bản game'}</b><div class="sub">Phiên bản trợ thủ ${E(BUILD)}. Game vừa cập nhật mà có chức năng không chạy thì bấm kiểm tra lại, rồi sao chép báo cáo gửi cho người làm.</div><div class="acts" style="margin-top:8px"><button class="btn pri" id="c-run">Kiểm tra lại</button><button class="btn" id="c-copy">Sao chép báo cáo</button></div><div class="sub" id="c-msg"></div></div>
  ${groups.map(gr=>`<h3>${E(gr)}</h3><div class="panel">${rows.filter(x=>x.group===gr).map(x=>`<div class="row"><span>${x.ok===true?'<b class="ok">✔</b>':x.ok===false?'<b class="bad">✘</b>':'…'} ${E(x.name)}</span><small>${E(x.note)}</small></div>`).join('')}</div>`).join('')}`;
  $(body,'#c-run').onclick=async e=>{e.target.disabled=true;const m=$(body,'#c-msg');BuildEngine.reset();try{await BuildEngine.ensureCore(x=>{m.textContent=x})}catch(err){m.textContent='Chưa chuẩn bị được: '+(err.message||err)}render()};
  $(body,'#c-copy').onclick=async()=>{const rep=JSON.stringify({ban:BUILD,gio:new Date().toISOString(),game:BuildEngine.core?.bundle||null,thieu:BuildEngine.core?.lost||null,loi:rows.filter(x=>x.ok===false).map(x=>`${x.group}: ${x.name}`),dat:rows.filter(x=>x.ok===true).length},null,2),m=$(body,'#c-msg');try{await navigator.clipboard.writeText(rep);m.textContent='Đã sao chép báo cáo.'}catch{m.textContent=rep}};
};

/* ───────── Tab: Đột phá & Thọ ───────── */
const REALMS=['Phàm Nhân','Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần'],STAGES=['Sơ kỳ','Trung kỳ','Hậu kỳ','Đại viên mãn'],BASE_LIFE=[70,120,280,550,1100,2200];
const effectItems=key=>[...C.items.values()].filter(it=>A(it.dung).some(d=>d&&typeof d==='object'&&key in d));
const effectOf=(it,key)=>{for(const d of A(it.dung))if(d&&typeof d==='object'&&key in d)return d[key]};
const ownedText=id=>inBag(id)>0?`<b class="ok">Có ${F(inBag(id))}</b>`:'<span class="sub">Chưa có</span>';
const pillRow=(it,extra)=>`<div class="row"><span><b>${E(T(it.ten))}</b>${extra?` · ${E(extra)}`:''}${it.gia?` <small>(giá ${F(it.gia)})</small>`:''}</span>${ownedText(it.id)}</div>`;
function coreContext(){const K=BuildEngine.core,r=structuredClone(run()),meta=structuredClone(g.state.meta||{}),rng=new K.fn(r.rng),cache=new Map();r.rngKeys??={};return{...g.env,run:r,meta,rng,enc:r.active,noticeLines:[],rngFor(key){let x=cache.get(key);if(!x){const seed=Object.hasOwn(r.rngKeys,key)?r.rngKeys[key]:undefined;x=seed===undefined?K.fn.fromSeed(`${r.seed}|rng|${key}`):new K.fn(seed);cache.set(key,x)}return x}}}
/* ───────── Cơ duyên phá bình cảnh ─────────
   Game: mọi mốc tiểu cảnh (từ Trúc Cơ) và Luyện Khí Đại viên mãn đều có bình cảnh = hdn[cảnh]×tu vi tiểu cảnh (cdn cho Đại viên mãn Luyện Khí).
   Tu vi dư khi đã đầy dồn vào bình cảnh ×0,1 (bế quan cũng lấp dần); đan phá chướng / lựa chọn "co_duyen_binh_canh" trong sự kiện cộng thẳng L9t[cảnh]×giá trị của bình cảnh.
   Sự kiện trên bản đồ chọn theo loại nơi (tags.noi ~ id/nhóm của loại nơi), địa hình, cấp nền, quốc gia…, cảnh giới; khi đang ở ngưỡng bình cảnh sự kiện co_duyen được ×3 trọng số (CO_DUYEN_WEIGHT_AT_GATE), co_duyen/ky_van ×0,6. */
const BC_HDN=[0,0,.15,.1,.1,.1],BC_CDN=[0,.5,0,0,0,0],BC_L9T=[0,.3,.3,.2,.15,.1];
/* ───────── Bảng theo cảnh giới: đọc thẳng từ game (tự mở rộng khi game thêm cảnh giới mới) ─────────
   Giá trị cứng ở trên chỉ là dự phòng nếu game đổi tên/di dời hằng số. */
const _gx=(()=>{let idx=null;const build=()=>{idx=Object.create(null);try{const c=window.tuTien.core;for(const k of Object.keys(c)){const m=c[k];if(!m||typeof m!=='object')continue;let ks;try{ks=Object.keys(m)}catch{continue}for(const n of ks){if(!(n in idx))idx[n]=k}}}catch{}};
  return n=>{try{if(!idx)build();let k=idx[n];if(!k){build();k=idx[n]}if(!k)return undefined;return window.tuTien.core[k][n]}catch{return undefined}}})();
const _fit=(arr,n)=>{arr=A(arr).map(Number);if(!arr.length)return arr;while(arr.length<n)arr.push(arr[arr.length-1]);return arr};
let _rsig='';
function gameTablesSync(){
  try{
    const list=_gx('CANH_GIOI');
    if(!Array.isArray(list)||!list.length)return false;
    const sig=list.length+'|'+list.map(r=>r&&r.id).join(',');
    if(sig===_rsig)return true;
    _rsig=sig;const n=list.length;
    const nm=list.map((r,i)=>T(r&&r.ten||'')||CG_TEN[i]||('Cảnh '+i));
    REALMS.splice(0,REALMS.length,...nm);
    const tho=list.map(r=>Number(r&&r.thoNguyen));
    if(tho.every(Number.isFinite))BASE_LIFE.splice(0,BASE_LIFE.length,...tho);
    const st=_gx('TIEU_CANH_GIOI');if(Array.isArray(st)&&st.length)STAGES.splice(0,STAGES.length,...st.map(x=>T(x)));
    const put=(dst,src)=>{if(Array.isArray(src)&&src.length&&src.every(x=>Number.isFinite(Number(x))))dst.splice(0,dst.length,..._fit(src,n))};
    put(BC_HDN,_gx('BINH_CANH_TIEU'));put(BC_CDN,_gx('PEAK_BOTTLENECK'));put(BC_L9T,_gx('CO_DUYEN_PHAN'));
    try{put(AutoFarm.LL_CAP,_gx('EXPERIENCE_CAP'));put(AutoFarm.LL_REALM,_gx('LICH_LUYEN_REALM_FACTOR'))}catch{}
    for(const a of [BC_HDN,BC_CDN,BC_L9T,BASE_LIFE]){const f=_fit(a,n);if(f.length>a.length)a.splice(0,a.length,...f)}
    return true;
  }catch{return false}
}
/* cảnh giới cao nhất hiện có (đọc từ game; dự phòng 5) */
const cgTop=()=>{const m=Number(_gx('CANH_GIOI_MAX'));if(Number.isFinite(m)&&m>=1)return Math.floor(m);const l=_gx('CANH_GIOI');return Array.isArray(l)&&l.length>1?l.length-1:5};
const cgRange=(from=0)=>{const a=[];for(let i=from;i<=cgTop();i++)a.push(i);return a};
const tieuTop=()=>{const m=Number(_gx('TIEU_MAX'));return Number.isFinite(m)&&m>=1?Math.floor(m):3};
let _bcEvCache=null;
function bcEvents(cg){
  const key=run().seed+'|'+cg+'|'+C.encounters.size;
  if(_bcEvCache&&_bcEvCache.key===key)return _bcEvCache.list;
  const list=[];
  const find=(o,res)=>{if(Array.isArray(o)){for(const x of o)find(x,res);return}if(o&&typeof o==='object'){if('co_duyen_binh_canh' in o){const v=Number(o.co_duyen_binh_canh);if(Number.isFinite(v))res.push(v)}for(const k in o)find(o[k],res)}};
  for(const e of C.encounters.values()){
    if(!e||e.bien_co||!(e.weight??1)||e.qua_cua||e.nhan_mach||e.treo_thuong||e.phu_de!==undefined||e.noi_con!==undefined)continue;
    const t=e.tags||{};if(t.dac_trung||t.khong_dac_trung)continue;
    if(t.canh_gioi&&(cg<t.canh_gioi[0]||cg>t.canh_gioi[1]))continue;
    let best=0,check=false;
    for(const ch of A(e.choices)){
      const gate=ch?.hien_khi?.o_binh_canh;if(typeof gate==='number'&&gate!==cg)continue;
      const vals=[];find(ch,vals);if(!vals.length)continue;
      const v=Math.max(...vals);if(v>best){best=v;check=!!ch.check}
    }
    list.push({id:e.id,ten:T(String(e.ten||e.id)).replace(/\{[^}]*\}/g,'…'),w:(e.weight??1),t,bc:best,check,cd:A(t.tinh_chat).includes('co_duyen'),kv:A(t.tinh_chat).includes('ky_van'),mb:!!e.mat_bi,lim:e.limits?{moi_run:limitsOf(e.limits).moi,hoi_chieu_nam:limitsOf(e.limits).cd}:null,rq:e.requires||null});
  }
  _bcEvCache={key,list};return list;
}
function bcSpots(cg,atGate,max=8){
  const evs=bcEvents(cg),r=run(),hist=r.history||{},nam=+r.nam||0;
  if(!evs.some(e=>e.bc>0))return{spots:[],events:0};
  const ok=evs.filter(e=>{const h=hist[e.id];if(e.lim){if(e.lim.moi_run!==undefined&&(h?.lan||0)>=e.lim.moi_run)return false;if(e.lim.hoi_chieu_nam!==undefined&&h&&nam-h.namCuoi<e.lim.hoi_chieu_nam)return false}
    const nf=e.rq&&e.rq.not_flag;if(typeof nf==='string'&&r.flags?.[nf])return false;return true});
  const gate=atGate?3:1,loaiDef=noiByLoai(),spots=[];
  for(const pl of A(mapBase().list)){
    const i=info(pl.id);if(!i)continue;const def=loaiDef.get(pl.loai);if(!def)continue;
    const idn=String(def.id||'').replace(/^noi\./,''),dh=A(i.diaHinh),tl=A(i.theLuc);
    let W=0,B=0,Bg=0;const hit=[];
    for(const e of ok){
      const t=e.t;
      if(t.noi&&!(t.noi.includes('moi_noi')||t.noi.includes(idn)||(def.nhom&&t.noi.includes(def.nhom))))continue;
      if(t.cap_nen&&(i.capNen<t.cap_nen[0]||i.capNen>t.cap_nen[1]))continue;
      if(t.dia_hinh&&!t.dia_hinh.some(x=>dh.includes(x)))continue;
      if(t.the_luc&&!t.the_luc.some(x=>tl.includes(x)))continue;
      if(t.quoc_gia&&!(i.quocGia&&t.quoc_gia.includes(i.quocGia)))continue;
      if(t.toc_yeu&&!(i.tocYeu&&t.toc_yeu.includes(i.tocYeu)))continue;
      if(t.phe&&!t.phe.includes(i.phe??'chinh'))continue;
      const w=e.w*(e.cd?gate:1)*((e.cd||e.kv)?0.6:1)*(e.mb?3:1);
      W+=w;if(e.bc>0){B+=w;Bg+=w*e.bc*BC_L9T[cg];hit.push({ten:e.ten,gain:e.bc*BC_L9T[cg],check:e.check,w})}
    }
    if(W>0&&B>0)spots.push({id:pl.id,ten:pl.ten,loai:pl.loai,pct:B/W,exp:Bg/W,hit:hit.sort((a,b)=>b.w-a.w)});
  }
  spots.sort((a,b)=>b.exp-a.exp);
  const top=spots.slice(0,40);
  for(const s of top){s.tv=travelTo(s.id);s.mi=milesTo(s.id)}
  const here=run().viTri;
  top.sort((a,b)=>(b.exp/(0.15+(N(b.tv)?b.tv:3)))-(a.exp/(0.15+(N(a.tv)?a.tv:3))));
  return{spots:top.slice(0,max),events:ok.filter(e=>e.bc>0).length,here};
}
let btToken=0;
VIEWS.breakthrough=()=>{
  const tok=++btToken,nv=me(),cg=+nv.canhGioi||0,tc=+nv.tieuCanhGioi||0;
  const head=`<div class="panel"><b style="color:var(--gold)">${E(REALMS[cg]||'Cảnh giới '+cg)} · ${E(STAGES[tc]||'')}</b><div class="sub">Tu vi ${F(nv.tuVi||0)}${nv.binhCanh>0?` · đã tích ${F(nv.binhCanh)} ở bình cảnh`:''} · tuổi ${F(Math.floor(nv.tuoi||0))}</div><div class="sub" id="bt-state">Đang tính thọ nguyên và tu vi còn thiếu…</div></div><div id="bt-rest"></div>`;
  body.innerHTML=head;
  (async()=>{
    let K;try{K=await BuildEngine.ensureCore()}catch(e){K=null}
    if(tok!==btToken||ui.tab!=='breakthrough'||!ui.isOpen)return;
    const out=[];let life=null,left=null,need=null,nextNeed=null,retreat=null,years=null,stagn=false,base=null,options=[];
    if(K){
      try{const c=coreContext(),n2=c.run.nhanVat;life=K.ke?K.ke(n2):null;left=N(life)&&N(n2.tuoi)?life-n2.tuoi:null;
        try{need=K.qw?.(c,{untilExhausted:true});nextNeed=K.qw?.(c,{nextMinorRealm:true})}catch{}
        try{retreat=K.to?.(c);if(retreat&&!retreat.chan&&N(retreat.tuViNam)&&retreat.tuViNam>0&&N(need)){years=need/retreat.tuViNam;try{stagn=K.Nb?.(c,retreat,{dan:[],danSo:{}},years)<need*.97}catch{}}}catch{}
        try{const pc=()=>{const x=coreContext(),q=x.run.nhanVat;if(!(N(need)&&need<=0)){q.tieuCanhGioi=3;q.tuVi=1e12;q.binhCanh=0}return x};const h=K.kR(pc(),{dan:[],thieuDot:0});base=h.tiLe;const usable=[...new Set(h.danDung||[])],burn=[0,...A(h.thieuDot).map((x,i)=>x.duoc?i+1:null).filter(Boolean)],sets=[[],...usable.map(x=>[x])];
          for(let i=0;i<usable.length;i++)for(let j=i+1;j<usable.length;j++)sets.push([usable[i],usable[j]]);
          for(const dan of sets)for(const thieuDot of burn){try{const z=K.kR(pc(),{dan,thieuDot});options.push({dan,thieuDot,rate:z.tiLe,burn:thieuDot?A(h.thieuDot)[thieuDot-1]?.nam:null,nguon:A(z.nguon)})}catch{}}
          options.sort((a,b)=>b.rate-a.rate)}catch{}
      }catch{}
    }
    const nm=id=>T(C.items.get(id)?.ten||id),top=cg>=REALMS.length-1&&tc>=tieuTop(),done=N(need)&&need<=0,ok=!done&&years!==null&&left!==null?years<left-5:null;
    $(body,'#bt-state').innerHTML=left!==null?`Thọ ${F(Math.floor(nv.tuoi||0))} / ${F(life)} · còn <b>${fmtTime(left)}</b>`:(K?'Chưa đọc được thọ nguyên.':'Chưa chuẩn bị được phép tính của game — mở tab Kiểm tra để xem chi tiết.');
    const next=cg+1,PHAM={ha:'Hạ phẩm',trung:'Trung phẩm',thuong:'Thượng phẩm',hoan_my:'Hoàn Mỹ'},pct=v=>`${v>=0?'+':'−'}${F(Math.round(Math.abs(v)*1000)/10)}%`;
    const MA_NOTE={goc:'Tỉ lệ gốc của cảnh giới đang xung kích',linh_khi:'Linh khí nơi bạn đột phá',pham:'Phẩm chất đạo cơ hiện tại',linh_can:'Linh căn của bạn',phan_phe:'Game trừ thẳng vào tỉ lệ',do_kho:'Độ khó của ván chơi'};
    const D=window.tuTien?.core?.['character/describe']||{},safe=f=>{try{return f()}catch{return null}};
    const NVx=(()=>{try{return coreContext().run.nhanVat}catch{return null}})();
    /* thông tin chi tiết của một vật phẩm: công dụng theo dữ liệu game + dòng mô tả do chính game sinh ra */
    const itemInfo=it=>{const L=[];
      for(const e of A(it.dung)){if(!e||typeof e!=='object')continue;
        if(e.pha_binh_canh)L.push(`Dùng khi chạm bình cảnh ở ${REALMS[e.pha_binh_canh.canh_gioi]??'?'}: phá ${F((e.pha_binh_canh.phan??1)*100)}% bình cảnh, bước sang tiểu cảnh kế`);
        if(e.heal_breakthrough_scar!==undefined)L.push(`Chữa 1 vết chấn tổn do thất bại đột phá lên ${REALMS[e.heal_breakthrough_scar]??'?'}`);
        if(e.duong_pham)L.push(`Ôn dưỡng đạo cơ ${REALMS[e.duong_pham.canh_gioi]??'?'}: ngồi ${F(e.duong_pham.nam)} năm, phẩm chất +1 bậc (mỗi cảnh giới một lần)`)}
      const dp=it.dot_pha;if(dp&&typeof dp==='object'){
        const eff=safe(()=>D.breakthroughPillEffect(dp));if(eff)L.push(`Khi đột phá: ${eff}`);
        L.push(dp.canh_gioi!==undefined?`Chỉ hợp lúc xung kích ${REALMS[dp.canh_gioi]??'?'}`:(dp.canh_gioi_toi_da!==undefined?`Dùng được khi xung kích tới tối đa ${REALMS[dp.canh_gioi_toi_da]??'?'}`:'Hợp mọi cảnh giới'))}
      const g1=NVx?safe(()=>D.itemUseEffectLines(it,{nv:NVx,content:C})):null;for(const l of A(g1))if(l&&!L.includes(l))L.push(l);
      const R=NVx?safe(()=>D.itemDrugResistanceLines(NVx,C,it)):null;
      return{L,R:A(R)}};
    const itemCard=(it,note)=>{const i=itemInfo(it),short=i.L[0]||'';
      return `<details class="itm"><summary><b>${E(T(it.ten))}</b>${note?` · <span class="sub">${E(note)}</span>`:''} ${ownedText(it.id)}${it.gia?` <small>(giá ${F(it.gia)})</small>`:''}</summary><div class="sub">${E(T(it.mo_ta||''))}</div>${i.L.length?`<ul class="bt-l">${i.L.map(l=>`<li>${E(T(l))}</li>`).join('')}</ul>`:(short?'':'')}${i.R.length?`<div class="sub" style="margin-top:4px">Dược kháng của bạn:</div><ul class="bt-l">${i.R.map(l=>`<li>${E(T(l))}</li>`).join('')}</ul>`:''}</details>`};
    const itemsOf=(key,filter)=>effectItems(key).filter(filter||(()=>true)).sort((a,b)=>inBag(b.id)-inBag(a.id)||(a.gia||0)-(b.gia||0));
    const grp=(title,list,fn,empty)=>`<div class="sub" style="margin:8px 0 4px"><b>${title}</b> (${list.length})</div>${list.map(fn).join('')||`<div class="sub">${empty||'Không có.'}</div>`}`;
    /* H: bản tính của game ở trạng thái Đại viên mãn (dự tính nếu chưa tới) */
    let H=null,preview=false;
    if(K&&!top){try{const c=coreContext(),n2=c.run.nhanVat;if(tc<3||!done){preview=true;n2.tieuCanhGioi=3;n2.tuVi=1e12;n2.binhCanh=0}H=K.kR(c,{dan:[],thieuDot:0})}catch{H=null}}
    /* 1. kế hoạch tu luyện */
    if(top||done)out.push(`<h3>${grpIco('tu_luyen',20)}Tu vi</h3><div class="panel"><div class="sub">${top?`${REALMS[cg]} Đại viên mãn là mức cao nhất mà game hiện có — không còn cảnh giới kế để đột phá. Việc còn lại là giữ thọ nguyên và tìm cơ duyên.`:'Tu vi đã đủ Đại viên mãn, chỉ còn chờ đột phá lên cảnh giới kế.'}</div></div>`);
    else out.push(`<h3>${grpIco('tu_luyen',20)}Kế hoạch tới Đại viên mãn</h3><div class="panel"><div class="stats"><div>Tu vi còn thiếu<b>${N(need)?F(need):'?'}</b></div><div>Tới tiểu cảnh kế<b>${N(nextNeed)?F(nextNeed):'?'}</b></div><div>Tu vi mỗi năm<b>${N(retreat?.tuViNam)?F(retreat.tuViNam):'—'}</b></div></div>${years!==null?`<div class="sub">Bế quan tại đây cần khoảng <b>${fmtTime(years)}</b>.</div>`:''}${ok===null?'':`<div class="tags" style="margin-top:6px"><span class="tag ${ok?'g':'r'}">${ok?'Kịp: còn dư thọ an toàn':'Không kịp: thọ hiện có không đủ nếu bế quan ở đây'}</span></div>`}${retreat?.chan?`<div class="tags" style="margin-top:6px"><span class="tag r">Chỗ này không bế quan được: ${E(retreat.chan)}</span></div>`:''}${stagn?'<div class="tags" style="margin-top:6px"><span class="tag o">Lịch luyện có thể cạn giữa chừng, nên xen kẽ đi đánh hoặc đi xa.</span></div>':''}<div class="sub" style="margin-top:6px">Mỗi nơi bế quan cho tu vi mỗi năm khác nhau (linh mạch, động phủ, tông môn). Nếu không kịp, hãy đổi chỗ bế quan hoặc kéo dài thọ nguyên.</div></div>`);
    /* 2. bình cảnh */
    if(!top&&!done){const barrier=itemsOf('pha_binh_canh',it=>effectOf(it,'pha_binh_canh')?.canh_gioi===cg),other=itemsOf('pha_binh_canh',it=>effectOf(it,'pha_binh_canh')?.canh_gioi!==cg);
      out.push(`<h3>${grpIco('tu_luyen',20)}Bình cảnh trong tiểu cảnh</h3><div class="panel"><div class="sub">Tu vi đầy một tiểu cảnh thì phần dư dồn vào bình cảnh; chưa tích đủ thì chưa lên được. Đan phá chướng chỉ dùng được khi đã chạm bình cảnh${nv.binhCanh>0?` — bạn đang tích <b>${F(nv.binhCanh)}</b>`:''}. Game cũng tự dùng đan đã chuẩn bị khi chạm bình cảnh.</div>${grp(`Đan hợp ${REALMS[cg]}`,barrier,it=>itemCard(it),'Cảnh giới này không có đan phá chướng riêng.')}<details><summary class="sub">Đan phá chướng của cảnh giới khác (${other.length})</summary>${other.map(it=>itemCard(it,`cho ${REALMS[effectOf(it,'pha_binh_canh')?.canh_gioi]}`)).join('')}</details></div>`)}
    /* 2b. cơ duyên phá bình cảnh */
    try{if(!top){
      const stageThr=(tc>=tieuTop()?BC_CDN[cg]:BC_HDN[cg])||0;
      if(stageThr>0){
        const atGate=(N(nextNeed)&&nextNeed<=1e-6)||nv.binhCanh>0;
        const thr=atGate?stageThr*(+nv.tuVi||0):NaN,have=+nv.binhCanh||0,leftB=N(thr)?Math.max(0,thr-have):NaN;
        const Nv=0.1,rate=retreat&&!retreat.chan&&N(retreat.tuViNam)?retreat.tuViNam*Nv:NaN,yrs=N(leftB)&&N(rate)&&rate>0?leftB/rate:NaN;
        const sp=bcSpots(cg,atGate,8);
        let h=`<h3>${grpIco('tu_luyen',20)}Phá bình cảnh: bế quan hay đi tìm cơ duyên</h3><div class="panel">`;
        h+=`<div class="sub">Từ Trúc Cơ trở đi, mỗi tiểu cảnh đều có <b>bình cảnh</b> = ${F(stageThr*100)}% tu vi của tiểu cảnh đó (Luyện Khí Đại viên mãn: 50%). Có <b>3 đường</b>: <b>(1)</b> cứ bế quan — tu vi dư đã đầy được dồn vào bình cảnh với tỉ lệ ×${Nv}; <b>(2)</b> uống đan phá chướng; <b>(3)</b> gặp cơ duyên (sự kiện có lựa chọn "bình cảnh" — mỗi lần cộng ${F(BC_L9T[cg]*50)}–${F(BC_L9T[cg]*200)}% bình cảnh).</div>`;
        if(atGate){h+=`<div class="stats" style="margin-top:6px"><div>Bình cảnh cần<b>${F(Math.round(thr))}</b></div><div>Đã tích<b>${F(Math.round(have))}</b></div><div>Còn thiếu<b>${F(Math.round(leftB))}</b></div></div>`;
          if(N(yrs)){const okY=left!==null?yrs<left-5:null;h+=`<div class="tags" style="margin-top:6px"><span class="tag ${okY===false?'r':'g'}">Chỉ cần bế quan tại đây: khoảng ${fmtTime(yrs)}${okY===false?' — vượt thọ còn lại, cần đan hoặc cơ duyên':''}</span></div>`}
          else if(retreat?.chan)h+=`<div class="tags" style="margin-top:6px"><span class="tag o">Chỗ này không bế quan được (${E(retreat.chan)}) — đổi chỗ bế quan để bình cảnh tự đầy.</span></div>`}
        else h+=`<div class="sub" style="margin-top:6px">Bạn chưa chạm bình cảnh của tiểu cảnh này; khi tu vi đầy, game mới bắt đầu tích bình cảnh. Cơ duyên bên dưới chỉ phát huy khi đã chạm bình cảnh.</div>`;
        if(sp.spots.length){
          h+=`<div class="sub" style="margin:8px 0 4px"><b>Nơi nên ghé tìm cơ duyên</b> (xếp theo hiệu quả/quãng đường; ${sp.events} sự kiện cơ duyên hợp ${REALMS[cg]}${atGate?', đang ở ngưỡng nên cơ duyên ×3 trọng số':''})</div>`;
          h+=sp.spots.map(x=>{const per=x.exp;const need=N(leftB)&&per>0&&thr>0?Math.ceil((leftB/thr)/per):null;
            return `<article class="card" data-slot="${E(x.id)}" data-title="${E(x.ten)}"><div><b>${E(x.ten)}</b><small style="display:block">${E(MAP_LOAI[x.loai]||x.loai)} · mỗi lần ghé ra cơ duyên phá bình cảnh khoảng <b>${F(Math.round(x.pct*1000)/10)}%</b>${need?` · cần chừng <b>${F(need)}</b> lần`:''}</small><small class="sub" style="display:block">${x.hit.slice(0,3).map(y=>E(y.ten)+' (+'+F(Math.round(y.gain*1000)/10)+'%'+(y.check?', có thử thách':'')+')').join(' · ')}</small></div><div class="side">${N(x.tv)?fmtTime(x.tv):'—'}</div><div class="acts"><button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button></div></article>`}).join('');
          h+=`<div class="sub" style="margin-top:6px">Tỉ lệ tính từ chính bảng sự kiện của game (loại nơi, địa hình, cấp nền, cảnh giới, lượt đã dùng/hồi chiêu); chưa tính các điều kiện riêng của từng sự kiện (quan hệ, cờ cốt truyện) nên chỉ là ước lượng tương đối. Mỗi sự kiện chỉ ra một lần trong một thời gian nên đừng ghé một chỗ mãi.</div>`}
        else h+=`<div class="sub" style="margin-top:6px">Không tìm thấy sự kiện cơ duyên phá bình cảnh nào hợp ${REALMS[cg]} trong bản đồ này.</div>`;
        h+=`</div>`;out.push(h)}}}catch(e){console.error('bcSpots',e)}
    /* 3. đột phá */
    const cat=[...C.items.values()].filter(it=>it.dot_pha&&typeof it.dot_pha==='object');
    const fitRealm=it=>{const d=it.dot_pha;return d.canh_gioi!==undefined?d.canh_gioi===next:(d.canh_gioi_toi_da!==undefined?next<=d.canh_gioi_toi_da:true)};
    const optOf=id=>A(H?.pillOptions).find(o=>o.id===id);
    const best=options[0];
    if(!top){
      let h='';
      if(H&&H.chan)h+=`<div class="tags" style="margin-bottom:6px"><span class="tag r">Game báo chưa đột phá được: ${E(T(String(H.chan)))}</span></div>`;
      if(preview)h+=`<div class="sub" style="margin-bottom:6px">Các con số dưới đây là <b>dự tính như thể bạn đã đạt Đại viên mãn</b> (tu vi vẫn chưa đủ nên chưa đột phá được).</div>`;
      h+=base!==null?`<div class="stats"><div>Không dùng gì<b>${F(Math.round(base*1000)/10)}%</b></div>${best?`<div>Tốt nhất đang có<b>${F(Math.round(best.rate*1000)/10)}%</b></div>`:''}</div>`:'<div class="sub">Chưa tính được tỉ lệ ở trạng thái hiện tại.</div>';
      if(H&&A(H.nguon).length)h+=`<div class="sub" style="margin:8px 0 4px"><b>Tỉ lệ không dùng gì được cộng từ đâu</b></div>${A(H.nguon).map(n=>`<div class="row"><span>${E(T(n.ten))}<br><small class="sub">${E(MA_NOTE[n.ma]||'')}</small></span><b style="color:${n.gt<0?'#a3342b':'inherit'}">${pct(n.gt)}</b></div>`).join('')}<div class="row"><span><b>Cộng lại</b></span><b>${F(Math.round(H.tiLe*1000)/10)}%</b></div>`;
      if(H&&H.cho){const c=H.cho;h+=`<div class="sub" style="margin:8px 0 4px"><b>Nơi đột phá hiện tại: ${E(T(c.ten||''))}</b></div><div class="panel2">${c.linhKhi?`<div class="row"><span>Linh khí: <b>${E(T(c.linhKhi.ten||''))}</b><br><small class="sub">${E(T(c.linhKhi.loi||''))}</small></span><b>${c.linhKhi.heSo!==undefined?'×'+F(c.linhKhi.heSo):''}</b></div>`:''}${c.doYen?`<div class="row"><span>Độ yên: ${E(T(c.doYen))}</span></div>`:''}${N(c.quay)?`<div class="row"><span>Nguy cơ bị quấy rầy giữa chừng<br><small class="sub">${A(c.lyDoQuay).map(x=>E(T(x))).join(' · ')}</small></span><b>${F(Math.round(c.quay*100))}%</b></div>`:''}${A(c.formationOptions).length?`<div class="row"><span>Trận pháp có thể bố: ${A(c.formationOptions).map(f=>E(T(f.ten||f.id||String(f)))).join(', ')}</span></div>`:''}</div><div class="sub">Nơi bế quan tốt (động phủ, tông môn, linh mạch…) có linh khí đậm và yên hơn. Từ Kết Đan trở lên có thể thuê linh mạch làm nơi đột phá${N(H.siteRent)?` (${F(H.siteRent)} linh thạch)`:''}.</div>`}
      if(H&&A(H.pham).length)h+=`<div class="sub" style="margin:8px 0 4px"><b>Phẩm chất kết thành có thể ra</b>: ${A(H.pham).map(x=>E(PHAM[x]||x)).join(' · ')}</div>`;
      if(H&&A(H.capOptions).length)h+=`<div class="sub" style="margin:8px 0 4px"><b>Cầu phẩm (hạ mục tiêu để dễ qua hơn)</b></div>${A(H.capOptions).map(c=>`<div class="row"><span>Chỉ cầu tới ${E(PHAM[c.cap]||c.cap)}</span><b>${pct(c.bonus)}</b></div>`).join('')}`;
      if(H&&A(H.thieuDot).length)h+=`<div class="sub" style="margin:8px 0 4px"><b>Thiêu đốt thọ nguyên để tăng tỉ lệ</b></div>${A(H.thieuDot).map((x,i)=>`<div class="row"><span>Đốt ${i+1} nấc: mất ${F(x.nam)} năm thọ${x.duoc?'':' <span class="tag r">không đủ thọ</span>'}</span><b>${pct(x.tiLe)}</b></div>`).join('')}`;
      if(best)h+=`<div class="tags" style="margin:8px 0"><span class="tag g">Tốt nhất với đồ đang có: ${best.dan.length?best.dan.map(nm).join(' + '):'không dùng đan'}${best.thieuDot?` · đốt ${best.thieuDot} nấc thọ${N(best.burn)?' (−'+F(best.burn)+' năm)':''}`:''} → ${F(Math.round(best.rate*1000)/10)}%</span></div>`;
      if(options.length>1)h+=`<details><summary>Các phương án khác (${Math.min(options.length,10)} cao nhất)</summary>${options.slice(0,10).map(x=>`<div class="row"><span>${x.dan.length?x.dan.map(nm).join(' + '):'Không dùng đan'}${x.thieuDot?` · đốt ${x.thieuDot} nấc`:''}</span><b>${F(Math.round(x.rate*1000)/10)}%</b></div>`).join('')}</details>`;
      const mine=cat.filter(fitRealm).sort((a,b)=>inBag(b.id)-inBag(a.id)||(b.dot_pha.ti_le||0)-(a.dot_pha.ti_le||0)),rest=cat.filter(it=>!fitRealm(it));
      const noteOf=it=>{const o=optOf(it.id);return o?(o.reason?`không dùng được: ${o.reason}`:'dùng được'):''};
      h+=grp(`Đan và linh quả hỗ trợ đột phá lên ${REALMS[next]||'cảnh giới kế'} (game cho mang tối đa ${F(safe(()=>window.tuTien.core['balance/breakthrough'].SO_DAN_TOI_DA)||2)} loại)`,mine,it=>itemCard(it,noteOf(it)),'Không có.');
      h+=`<details><summary class="sub">Đan dành cho cảnh giới khác (${rest.length})</summary>${rest.map(it=>itemCard(it,it.dot_pha.canh_gioi!==undefined?`cho ${REALMS[it.dot_pha.canh_gioi]}`:`tối đa ${REALMS[it.dot_pha.canh_gioi_toi_da]??'?'}`)).join('')}</details>`;
      h+=`<div class="sub" style="margin-top:6px">Công pháp, pháp khí có nội tại "đột phá" trên kinh mạch cũng cộng thêm tỉ lệ — dùng tab Kinh mạch, chọn hướng Tu luyện.</div>`;
      out.push(`<h3>${grpIco('tu_luyen',20)}Đột phá lên ${E(REALMS[next]||'cảnh giới kế')}</h3><div class="panel">${h}</div>`)}
    /* 4. chấn tổn */
    {const scar=Number(run().flags?.[`dot_pha_that_bai.${next}`]||0),all=itemsOf('heal_breakthrough_scar'),mineH=all.filter(it=>Number(effectOf(it,'heal_breakthrough_scar'))===next);
      out.push(`<h3>${grpIco('tu_luyen',20)}Chấn tổn đột phá</h3><div class="panel"><div class="sub">${scar>0?`Đạo cơ đang có <b>${scar}</b> vết rạn do đột phá thất bại, làm giảm tỉ lệ lần sau (game trừ mỗi vết ${F((safe(()=>window.tuTien.core['balance/breakthrough'].PREV_FAIL_PENALTY[cg])||0.05)*100)}%).`:'Hiện chưa có vết rạn nào. Thất bại một lần đột phá sẽ để lại chấn tổn và giảm tỉ lệ lần sau; đan dưới đây chữa được.'}</div>${(top?'':grp(`Đan chữa cho đột phá lên ${REALMS[next]||'?'}`,mineH,it=>itemCard(it),'Không có đan chữa phù hợp.'))}<details><summary class="sub">${top?'Các đan chữa chấn tổn':'Đan chữa của cảnh giới khác'} (${top?all.length:all.length-mineH.length})</summary>${all.filter(it=>top||!mineH.includes(it)).map(it=>itemCard(it)).join('')}</details></div>`)}
    /* 5. ôn dưỡng phẩm chất */
    {const nur=itemsOf('duong_pham'),G=window.tuTien?.core?.['progress/grade'],why=NVx&&G?safe(()=>G.nurtureBlockReason(NVx,cg)):null;
      if(nur.length)out.push(`<h3>${grpIco('tu_luyen',20)}Ôn dưỡng phẩm chất</h3><div class="panel"><div class="sub">Nâng phẩm chất đạo cơ của cảnh giới bạn đang đứng (Trúc Cơ → Hóa Thần). Mỗi cảnh giới chỉ ôn dưỡng một lần; phẩm càng cao thì tỉ lệ đột phá cảnh giới kế càng lớn.${why?` <b class="${'bad'}">Hiện không ôn dưỡng được: ${E(T(why))}</b>`:` <b class="ok">Hiện ôn dưỡng được.</b>`}</div>${nur.map(it=>itemCard(it,`cho ${REALMS[effectOf(it,'duong_pham')?.canh_gioi]}`)).join('')}</div>`)}
    /* 6. tu vi / luyện hóa */
    {const tv=itemsOf('tu_vi'),tl=itemsOf('tu_luyen');
      out.push(`<h3>${grpIco('tu_luyen',20)}Đan tăng tu vi & luyện hóa</h3><div class="panel"><div class="sub">Rút ngắn thời gian bế quan. Dùng dồn nhiều viên cùng loại thì càng về sau càng nhạt (dược kháng), mỗi cảnh giới được thấm thêm vài viên.</div>${grp('Cộng thẳng tu vi',tv,it=>itemCard(it))}${grp('Ngồi luyện hóa để tăng tốc tu luyện',tl,it=>itemCard(it))}</div>`)}
    /* 7. tâm ma */
    {const tm=itemsOf('tam_ma',it=>A(it.dung).some(d=>d&&d.tam_ma<0));
      out.push(`<h3>${grpIco('tu_luyen',20)}Giảm tâm ma</h3><div class="panel"><div class="sub">Tâm ma cao làm đột phá dễ sinh biến (ngưỡng tinh anh ${F(safe(()=>window.tuTien.core['balance/breakthrough'].TAM_MA_ELITE_AT)||15)}, ngưỡng boss ${F(safe(()=>window.tuTien.core['balance/breakthrough'].TAM_MA_BOSS_AT)||40)}). Các vật phẩm này làm tâm lặng; dùng dồn thì hiệu quả giảm.</div>${tm.map(it=>itemCard(it)).join('')||'<div class="sub">Không có.</div>'}</div>`)}
    /* 8. thọ nguyên */
    {const lifeItems=effectItems('tho_nguyen').sort((a,b)=>inBag(b.id)-inBag(a.id)||(effectOf(b,'tho_nguyen')||0)-(effectOf(a,'tho_nguyen')||0));
      out.push(`<h3>${grpIco('tu_luyen',20)}Thọ nguyên</h3><div class="panel"><div class="sub">Thọ gốc theo cảnh giới: ${BASE_LIFE.map((v,i)=>`${REALMS[i]} ${v}`).join(' · ')}. Bạn được cộng thêm ${F(nv.thoNguyenThem||0)} năm${nv.lifespanLost?`, đã hao mất ${F(nv.lifespanLost)} năm`:''}. Lên cảnh giới mới sẽ nâng thọ gốc. Số "+năm" trong từng vật phẩm đã tính dược kháng hiện tại của bạn.</div>${lifeItems.map(it=>itemCard(it,`+${F(effectOf(it,'tho_nguyen'))} năm gốc`)).join('')||'<div class="sub">Không có vật phẩm kéo dài thọ nguyên.</div>'}</div>`)}
    $(body,'#bt-rest').innerHTML=out.join('');
  })();
};

/* ───────── Tab: Auto Farm (API game: enterNode / tocChienTran / leavePlace) ───────── */
/* ───────── Phân nhóm sự kiện (từ content game 2026-11-09): [nhóm, khóa, nhãn, số sự kiện, số sự kiện có cửa nguy, danh sách id bỏ "ev."] ───────── */
/* Hiệu ứng đổi thân phận lâu dài. KHÔNG đưa roi_toc / roi_ho (rơi đồ từ tộc, họ yêu thú — có trong mọi trận săn) vào đây: từng làm mọi lần săn bị coi là «đổi thế lực». */
const AF_JOIN_KEYS=['lap_the_luc','lap_the_luc_ta','diet_the_luc','nhap_gia','tuyen_gia_chu','len_tong_chu','len_lao_to','phe_tong_chu','gui_con_nhap_tong','gui_con_vao_tong','nhan_quoc_su','nhan_khach_khanh','khach_khanh_tong','lam_ngo_khach_khanh','dinh_phai','lap_tru','mo_quan_ly','nhan_ho_toc','ve_su_mon','ket_cuc_trieu_dinh','ket_cuc_dai_chien','giu_nui','hop_muu','san_nghiep_thu'];
const AF_GROUPS=[["san","Săn yêu & thú dữ"],["hoang","Hoang dã & thám hiểm"],["bicanh","Bí cảnh · dị bảo · di tích"],["bienco","Biến cố dọc đường"],["thanh","Thành trấn & phong thổ"],["nhan","Nhân mạch & duyên"],["nghe","Nghề & ngự linh"],["treo","Treo thưởng & nhiệm vụ"],["quanly","Quản lý · thế lực · gia tộc"],["danhtieng","Danh tiếng & đạo thống"],["tongmon","Tông môn"],["ta","Tà đạo & tâm ma"],["khac","Khác"]];
const gameAutoOn=()=>{try{return JSON.parse(localStorage.getItem('tu-tien:combat-automation')||'{}').enabled===true}catch{return false}};
const AF_SUBS=[["nhan","ban_menh","Bản mệnh",2,0,"ev.ban_menh_lao_tho ev.ban_menh_truong_lao_giang"],["bicanh","bi_canh/chan_truyen","Bí cảnh · Chân truyền",3,1,"ev.bc_lien_thu_pha_cam ev.bc_chan_truyen_trong_thuong ev.bc_chan_truyen_chan_loi"],["bicanh","bi_canh/hung_dia","Bí cảnh · Hung địa",3,0,"ev.thien_co_cac ev.huyet_tri ev.hong_hoang_coc"],["bicanh","bi_canh/linh_vat","Bí cảnh · Linh vật",3,0,"ev.van_duoc_vien ev.han_bang_dong ev.thien_loi_tri"],["bicanh","bi_canh/loi_tat","Bí cảnh · Lối tắt",5,0,"ev.loi_tat_thu_cua ev.loi_tat_dan_duong ev.loi_tat_mo_cua_som ev.loi_tat_hon_giu_cong ev.loi_tat_yeu_vuc"],["bienco","bien_co/an_tinh_the_luc","Biến cố · Ẩn tình thế lực",9,0,"ev.bc_at_bi_vay_giua_duong ev.bc_at_trung_doc_trong_rung ev.bc_at_lo_dinh ev.at_trong_trung_linh_can ev.at_do_ba_chieu ev.at_son_mon_giu_khach ev.at_the_gia_moi_khach ev.at_tong_mon_moi_khach ev.at_uy_ap_ep_moi"],["bienco","bien_co/be_quan","Biến cố · Bế quan",35,6,"ev.bq_rung_hoi_am ev.bq_rung_tan_tu_rinh ev.bq_rung_to_nhen ev.bq_son_chu_hang ev.bq_son_tranh_linh_nhan ev.bq_son_bong_ung ev.bq_ho_suong_tanh ev.bq_ho_thuy_quy ev.bq_ho_tieng_hat ev.bq_mac_cat_dong ev.bq_mac_xin_nuoc ev.bq_mac_chuot_mo ev.bq_bang_tim_hoi_am ev.bq_bang_xac_trong_bang ev.bq_yv_tuan_lanh_dia ev.bq_yv_bay_nho ev.bq_yv_ma_tu_luyen_hon ev.bq_tt_trom_phong ev.bq_tt_ke_say_dap_cua ev.bq_tt_dom_tui ev.bq_tt_bo_khoai_kham ev.bq_tt_linh_don_kham ev.bq_tt_tieu_nhi_ban_tin ev.bq_tm_pha_cam_che ev.bq_tm_ma_tu_lan_vao ev.bq_tm_su_huynh_doi_cho ev.bq_tm_than_thuc_dom ev.bq_tm_tieng_tieu ev.bq_tm_chien_thu ev.bq_dp_yeu_doi_dat ev.bq_dp_tan_tu_chiem_phu ev.bq_dp_ke_lan_dau ev.bq_dp_thu_dao_vach ev.bq_dp_ke_thu_tim_toi ev.bq_dp_tham_bau"],["bienco","bien_co/di_tuong","Biến cố · Dị tượng",20,4,"ev.bc_dt_bao_quang ev.bc_dt_o_thu_giu_bao ev.bc_dt_tong_mon_phong_nui ev.bc_dt_lo_dan_co ev.bc_dt_co_bia_hien_chu ev.bc_dt_kiep_loi_xua_thu ev.bc_dt_tam_ma_lac_chu ev.bc_dt_di_vat_do_kiep ev.bc_dt_bam_tu_phuong_thi ev.bc_dt_thich_khach_quan_tro ev.bc_dt_chan_duong_doat_bao ev.bc_dt_bang_huu_moi_quen ev.bc_dt_mat_na_dong ev.bc_dt_tan_hon_duoi_nui ev.bc_dt_ngoc_gian_co_tu ev.bc_dt_tieng_noi_trong_dau ev.bc_dt_thon_vang_nguoi ev.bc_dt_gieng_hoa_do ev.bc_dt_doan_nguoi_bi_xich ev.bc_dt_te_dan_chin_cot"],["bienco","bien_co/duong","Biến cố · Đường đi",26,1,"ev.dc_cay_do_chan_loi ev.dc_bui_ram_dong ev.dc_tho_san_chay_toi ev.dc_doan_buon_bi_vay ev.dc_cau_treo ev.dc_nghi_gian_te ev.dc_bo_khoai_bat_nham ev.dc_tram_thu_phi ev.dc_thuy_quai_keo_chan ev.dc_hang_tru_bao_tuyet ev.dc_cat_sut ev.dc_bay_vay_lua_trai ev.dc_gia_nguoi_gap_nan ev.dc_ung_sa_xuong ev.dc_chan_giua_may ev.dc_huyet_te_tran ev.dc_ten_tam_doc ev.dc_bang_truy_na ev.dc_suong_do ev.dc_co_trung_giang ev.dc_canh_bang_che_troi ev.dc_nguyen_anh_doat_xa ev.dc_lao_ganh_cui ev.dc_nguoi_ngoi_xem ev.dau_gia_bam_duoi ev.dc_ganh_hang_rong"],["san","bien_co/hoang_da","Biến cố · Hoang dã",18,2,"ev.bc_hd_danh_hoi_linh_khi ev.bc_hd_soi_vay ev.bc_hd_gau_thuc_giac ev.bc_hd_thuy_yeu_keo_nguoi ev.bc_hd_bong_ung ev.bc_hd_bao_cat ev.bc_hd_thu_me_tim_con ev.bc_hd_bang_nut ev.bc_hd_tuan_son ev.bc_hd_dai_yeu_ve_hang ev.bc_hd_son_tac_vay ev.bc_hd_tan_tu_dom_ngo ev.bc_hd_cuu_kiem_khach ev.bc_hd_sat_thu_nham_nguoi ev.bc_hd_ma_tu_bat_hon ev.bc_hd_am_phong ev.bc_hd_linh_duoc_chin ev.bc_hd_to_nhen"],["bienco","bien_co/lao_quai","Biến cố · Lão quái",12,5,"ev.lq_thieu_nien_mat_gia ev.lq_khach_thuc_hai ev.lq_lao_ma_thay_xac ev.lq_lenh_truy_sat ev.lq_lao_to_xuat_quan ev.lq_cuoc_ba_chieu ev.lq_lao_quai_mua_tho ev.lq_dan_co_tieng_khoc ev.lq_nguoi_lam_chung ev.lq_lien_thu_tru_ma ev.lq_ho_phap_do_kiep ev.lq_nguyen_anh_lanh_nan"],["bienco","bien_co/noi_gian","Biến cố · Nội gián",3,2,"ev.bc_noi_gian_ma_dao ev.bc_noi_gian_chinh_dao ev.bc_noi_gian_lo"],["bienco","bien_co/phan_do","Biến cố · Phản đồ",3,0,"ev.bc_pd_chay_tron ev.bc_pd_hang_an ev.bc_pd_gui_boc"],["ta","bien_co/tam_ma","Biến cố · Tâm ma",9,9,"ev.tam_ma_tieng_go_cua ev.tam_ma_bong_tren_vach ev.tam_ma_mau_tren_tay ev.tam_ma_co_nhan_ve ev.tam_ma_tieng_thi_tham ev.tam_ma_guong_dong ev.tam_ma_doat_than ev.tam_ma_tram_mat ev.tam_ma_ho_mau"],["bienco","bien_co/thanh_tran","Biến cố · Thành trấn",25,5,"ev.bc_yeu_thu_vao_lang ev.bc_yeu_thu_so_cui ev.bc_ac_ba_thu_tien ev.bc_ke_say_gay_su ev.bc_ke_cap_cat_tui ev.bc_vu_gian_bac ev.bc_cong_tu_phi_xe ev.bc_gioi_nghiem_luong ev.bc_bo_khoai_doi_le ev.bc_khe_uoc_gia ev.bc_co_trong_tra ev.bc_gac_cong_dem_tuyet ev.bc_thuy_quy_ben ev.bc_mo_quang_thi_bien ev.bc_gian_te_bat_con_tin ev.bc_tu_cau_ken_re ev.bc_cuop_tien_trang ev.bc_ta_tu_khach_diem ev.bc_bi_bat_nham ev.bc_kiem_khach_doi_dau ev.bc_xac_chet_day ev.bc_sat_thu_trong_quan ev.bc_thu_trieu_pha_cong ev.bc_suong_den_nuot_pho ev.bc_lao_quai_doat_xa"],["san","bien_co/the_cuc","Biến cố · Thú cuồng",23,3,"ev.bc_hn_thu_cuong_vao_lang ev.bc_hn_bay_thu_danh_hoi ev.bc_hn_huyet_nguyet_lang ev.bc_hn_tu_si_mat_tri ev.bc_hn_mo_mo_dau_lang ev.dc_hn_quy_hoa_dan_loi ev.tt_giu_cong_thanh ev.tt_dot_thu_hai ev.tt_thu_vuong ev.bc_tt_dan_chay_nan ev.bc_tt_thu_lac_dan ev.gc_chieu_mo_ngoai_vien ev.dc_gc_hoi_theo_phe ev.dc_gc_nghi_gian_te ev.dc_gc_thuong_binh ev.bc_gc_trung_thu_luong ev.bc_hn_cong_dong_som ev.bc_hn_cho_te_huyet ev.bc_hn_co_nhan_phat_cuong ev.bc_hn_gieng_nhuom_do ev.bc_hn_cuong_si_go_cua ev.bc_mt_hem_toi_bat_nguoi ev.bc_mt_xac_kho_giua_pho"],["bienco","bien_co/the_luc","Biến cố · Thế lực",23,0,"ev.bc_tl_nhuong_duong ev.bc_tl_cuop_hang ev.bc_tl_treo_gheo ev.bc_tl_doi_mua_bao_vat ev.bc_tl_uc_hiep_tan_tu ev.bc_tl_danh_phu_khuan ev.bc_tl_hoi_muon_tien ev.bc_tl_tranh_cho_tra_lau ev.bc_tl_tranh_linh_duoc ev.bc_tl_thu_kiem ev.bc_tl_chan_truyen_ngua_mat ev.bc_tl_tuan_nui ev.bc_tl_tranh_con_moi ev.bc_tl_thu_chan_cua_tiem ev.bc_tl_thu_vay_quan_tro ev.bc_tl_thu_chien_thu ev.bc_tl_thu_cao_thi ev.bc_tl_cg_trieu_dinh_moi ev.bc_tl_cg_ep_ky_minh_uoc ev.bc_tl_cg_hich_tru_ma ev.bc_tl_cg_hoa_dam ev.bc_tl_cg_huyet_lenh ev.bc_tl_cg_bien_ai_cau_vien"],["bienco","bien_co/the_luc_dap_mat","Biến cố · Thế lực chạm mặt",7,0,"ev.tl_dm_ao_vai_vao_tiem ev.tl_dm_nha_gian_dau_gia ev.tl_dm_dung_ngoai_cua ev.tl_dm_dong_tien_duoi_dat ev.tl_dm_ba_chieu_giua_cho ev.tl_dm_lao_to_xuat_quan ev.tl_dm_uy_ap_cong_thanh"],["bienco","bien_co/tho_nguyen","Biến cố · Thọ nguyên",7,2,"ev.tho_dien_tho_dan ev.tho_tin_thai_tue ev.tho_huyet_tho_dan ev.tho_ho_phap_lan_cuoi ev.tho_ngo_dao_la_roi ev.tho_co_nhan_lam_chung ev.tho_mo_dong_nien"],["ta","bien_co/tru_ma","Biến cố · Trừ ma",9,0,"ev.tru_ma_kiem_tu_tuan_son ev.tru_ma_phu_chieu_ma ev.tru_ma_dao_si_giu_lang ev.tru_ma_chap_su_tran ev.tru_ma_kinh_chieu_ma ev.tru_ma_mieu_chuc_go_chuong ev.tru_ma_cam_ve_kinh_thanh ev.tru_ma_chap_phap_son_mon ev.tru_ma_la_han_tran"],["bienco","bien_co/truy_na","Biến cố · Truy nã",20,1,"ev.tn_chap_phap_quan_tro ev.tn_bo_khoai_bang_truy_na ev.tn_tho_san_tien_thuong ev.tn_tieu_nhi_bao_tin ev.tn_dam_dong_lanh_thuong ev.tn_truong_lao_dich_than ev.tn_ho_ve_thuong_hoi ev.tn_linh_don_ai_quan ev.tn_co_su_mieu ev.td_quan_tro ev.td_cong_thanh ev.td_bat_bong_giua_duong ev.td_lan_theo_khi_tuc ev.td_bao_vay_luc_dieu_tuc ev.td_rung_sau ev.gt_su_gia_doi_boi_thuong ev.gt_nho_trung_gian ev.gt_lap_cong ev.gt_thinh_toi_son_mon ev.tn_nuoc_truy_na"],["nhan","chung","Chung",6,1,"ev.nhap_mon_tien_duyen ev.linh_duoc_canh_giu ev.linh_duoc_canh_giu_manh ev.lao_gia_hap_hoi ev.tan_tu_chan_duong ev.ma_tu_ra_tay"],["nhan","chuyen_xua","Chuyện xưa",16,1,"ev.cx_tra_lau_ngu_to ev.cx_hat_toc_canh_dien ev.cx_bich_hoa_doan_thien ev.cx_lao_binh_ke_chuyen ev.cx_lang_gia_ke_chuyen ev.cx_so_tran_huyet_sat ev.cx_bia_vong_hai ev.cx_ngu_dan_dem_trieu ev.cx_rua_gia_bai_bien ev.cx_lao_lai_do ev.cx_bia_kim_cuong ev.cx_ngu_to_tu ev.cx_thien_that_trong ev.cx_thay_boi_loi_sam ev.cx_tam_thien_su ev.cx_dai_tinh_tuong"],["tongmon","cong_pha_son_mon","Công phá sơn môn",3,0,"ev.cong_pha_son_mon ev.cong_pha_tong_mon ev.cong_pha_dai_tong"],["bicanh","di_bao","Dị bảo",22,6,"ev.di_bao_u_hon_dien ev.di_bao_kiem_trach ev.di_bao_tien_van_dien ev.di_bao_yeu_phong_mo ev.di_bao_han_giao_linh ev.di_bao_kiem_dai ev.bien_trieu_khu ev.bien_thuyen_rong ev.di_bao_hon_thap ev.di_bao_u_dien ev.di_bao_lan_dai ev.di_bao_tan_phong ev.di_bao_van_dan_trung ev.di_bao_tuyen_phong ev.di_bao_dan_coc ev.di_bao_xich_trung ev.di_bao_van_son ev.di_bao_kim_dao_dien ev.di_bao_bang_hon_trung ev.di_bao_ho_set ev.di_bao_hop_ba_khoa ev.di_bao_keo_dinh"],["bicanh","di_tich","Di tích",30,2,"ev.dao_boi_di_tich ev.ditich_bia_da ev.ditich_cam_che_tan ev.ditich_ngoc_gian_vo ev.ditich_mo_gio ev.ditich_thach_su ev.ditich_ke_dao_trom ev.ditich_tran_phap_cu ev.ditich_kiem_gay ev.ditich_quan_tai_xich ev.ditich_den_truong_minh ev.ditich_tieng_go ev.ditich_tre_chep_bia ev.ditich_hanh_lang_no ev.ditich_dong_ho_cat ev.ditich_hu_tro ev.ditich_guong_co ev.ditich_khoi_cho_lenh ev.ditich_nguoi_trong_xich ev.ditich_cua_da_uong_mau ev.ditich_thu_chua_gui ev.ditich_dien_ngung_thoi ev.ditich_vong_thien_dai ev.ditich_dinh_dong ev.ditich_nguoi_hoa_da ev.ditich_am_binh_tuan ev.ditich_sap_co_vat ev.ditich_truyen_thua_chon_mot ev.ditich_tran_nhan_song ev.ditich_mo_co_chu"],["hoang","dia_diem/an_si","Địa điểm · Ẩn sĩ",3,0,"ev.as_chi_diem ev.as_doi_kinh ev.as_vuon_thuoc"],["hoang","dia_diem/khoang_mach","Địa điểm · Khoáng mạch",6,0,"ev.km_dao_khoang ev.km_phu_mo_bi_xich ev.km_sap_ham ev.km_son_mon_doi_phi ev.km_tranh_mo ev.km_da_song"],["hoang","dia_diem/linh_mach","Địa điểm · Linh mạch",5,0,"ev.lm_tan_tu_chiem_mach ev.lm_son_mon_rao_mach ev.lm_thu_giu_mat_mach ev.lm_ke_tron_ben_mach ev.lm_mach_reo"],["hoang","dia_diem/phuong_thi","Địa điểm · Phường thị",4,2,"ev.pt_doi_chac ev.pt_phap_khi_gia ev.pt_leu_tra_tin_tuc ev.pt_ban_sach_tra_no"],["hoang","dia_diem/quan_ai","Địa điểm · Quan ải",6,1,"ev.qa_phi_qua_ai ev.qa_hang_lau ev.qa_linh_ai_sach_nhieu ev.qa_tham_bao_vuot_bien ev.tn_quan_ai_doi_chieu ev.tn_quan_ai_phuc_binh"],["hoang","dong_phu","Động phủ",8,4,"ev.dp_vach_rong ev.dp_khach_tru_mua ev.dp_ong_truc_hut_mach ev.dp_dan_xin_nuoc ev.dp_kiem_y_trong_da ev.dp_chu_cu_ve ev.dp_kiep_van_nho ev.dp_guong_chu_cu"],["san","giao_chien","Giao chiến",1,0,"ev.yeu_thu_lang_thang"],["san","hang","Hang ổ",8,0,"ev.hang_xa_quat ev.hang_lang_oa ev.hang_hat_sao ev.co_tu_dong_phu ev.thu_luyen_thap ev.vuong_lang ev.van_thi_quat ev.am_thanh"],["san","hanh_dong","Hành động (săn yêu, bế quan…)",10,0,"ev.be_quan ev.be_quan_tiep ev.khai_phu ev.dot_pha ev.luyen_che ev.san_yeu ev.truy_tim_yeu ev.truy_tim_dau_dan ev.td_quay_lai ev.truy_thu"],["hoang","hoang_da/cam_dia","Hoang dã · Cấm địa",8,5,"ev.hd_cd_cam_dia_mo_cua ev.hd_cd_xich_phong_an ev.hd_cd_ket_trong_cam_dia ev.hd_cd_dao_van_vach ev.hd_cd_trang_mau ev.hd_cd_ngu_tinh_lien_chau ev.hd_cd_khe_nut_troi ev.hd_cd_thien_hoa_roi"],["san","hoang_da/chu_o","Hoang dã · Lãnh thổ có chủ",2,0,"ev.chu_o_lanh_tho ev.chu_o_hang_trong"],["hoang","hoang_da/chung","Hoang dã · Chung",16,3,"ev.hd_chung_bia_vo_tu ev.hd_chung_hang_rong ev.hd_chung_xac_vo_danh ev.hd_chung_nguoi_nha_tim ev.hd_chung_kiem_khach ev.hd_chung_duoc_dai_nhan_ra ev.hd_chung_chuong_duoi_dat ev.hd_chung_binh_tro chain.hd_chung_binh_tro ev.hd_chung_binh_tro_tha ev.hd_chung_thien_kiep_nguoi_khac ev.hd_chung_dong_phu_tu_mo ev.hd_chung_than_thuc_do_xet ev.hd_chung_nguyen_anh_duoi_giet ev.hd_chung_dai_nang_toa_hoa ev.hd_chung_linh_khi_trieu"],["san","hoang_da/dai_yeu","Hoang dã · Đại yêu",10,3,"ev.hd_dy_vuong_chiem_mach ev.hd_dy_yeu_su_thu_cong ev.hd_dy_vuong_trong_thuong ev.hd_dy_hai_vuong_tranh_mach ev.hd_dy_vuong_mung_tho ev.hd_dy_vuong_lac_con ev.hd_dy_lang_duoi_mach_can ev.hd_dy_thu_trieu_dau_song ev.hd_dy_bai_xac_sau_trieu ev.hd_dy_thuong_doan_giua_trieu"],["bicanh","hoang_da/di_bao","Hoang dã · Dị bảo",4,0,"ev.hd_db_linh_quang_khe ev.hd_db_bao_quang_day_ho ev.hd_db_thap_dong_duoi_cat ev.hd_db_qua_chin_vong_vay"],["san","hoang_da/di_thu","Hoang dã · Dị thú",6,0,"ev.di_thu_huy_oc_dao chain.di_thu_huy ev.di_thu_huy_hang ev.di_thu_quy_nguu ev.di_thu_tuong_da ev.di_thu_hung_thu"],["hoang","hoang_da/hai_dao","Hoang dã · Hải đảo",15,3,"ev.hd_dao_ke_bi_day ev.hd_dao_chim_non_tren_ghenh ev.hd_dao_thuyen_ma ev.hd_dao_thu_trong_chai ev.hd_dao_hai_tac_giu_nguoi ev.hd_dao_so_hai_than ev.hd_dao_xac_kinh ev.hd_dao_hai_thi ev.hd_dao_dao_troi ev.hd_dao_nguoi_giu_den ev.hd_dao_duong_da_duoi_trieu ev.hd_dao_dao_cam_kiem ev.hd_dao_bang_trung_lao ev.hd_dao_dao_dang_chim ev.hd_dao_bong_cua_troi"],["hoang","hoang_da/ho_nuoc","Hoang dã · Hồ nước",16,6,"ev.hd_ho_trai_ngoc_dem_trang ev.hd_ho_dien_trieu_khu ev.hd_ho_giao_thuc_day ev.hd_ho_lao_chai_ca_la ev.hd_ho_dan_dem_tren_nuoc ev.hd_ho_thuyen_khong_nguoi chain.hd_ho_hop_nguoi_chet ev.hd_ho_hop_b2 ev.hd_ho_bang_giua_he ev.hd_ho_ke_luyen_ho ev.hd_ho_ly_ngu_do_kiep ev.hd_ho_cho_day_ho ev.hd_ho_bong_khong_theo ev.hd_ho_luoi_cau_thang ev.hd_ho_giao_nhan_bi_xich ev.hd_ho_bia_tren_mai_rua"],["hoang","hoang_da/hoang_mac","Hoang dã · Hoang mạc",16,1,"ev.hd_mac_gieng_co ev.hd_mac_di_chi_duoi_cat ev.hd_mac_bao_cat ev.hd_mac_lai_buon_can_nuoc ev.hd_mac_thanh_ao_anh chain.hd_mac_dao_mo ev.hd_mac_nguoi_dao_mo ev.hd_mac_ham_mo_thu_hai ev.hd_mac_oc_dao_di ev.hd_mac_nguoi_mua_bong ev.hd_mac_mo_than_giu_nuoc ev.hd_mac_phan_do_cho_chet ev.hd_mac_chuot_buon_mo ev.hd_mac_sao_roi ev.hd_mac_doan_lac_da_ma ev.hd_mac_nguoi_dem_cat"],["hoang","hoang_da/hoang_nguyen","Hoang dã · Hoang nguyên",14,3,"ev.hd_bang_suoi_am ev.hd_bang_bang_phong_co_tu ev.hd_bang_hang_hung_ngu_dong ev.hd_bang_linh_gac_dai_canh ev.hd_bang_chim_bang_goi_bay ev.hd_bang_bang_nguyen_dap_loi ev.hd_bang_diem_danh_duoi_bang ev.hd_bang_sen_tuyet_bo_chay ev.hd_bang_xac_di_ve_bac ev.hd_bang_sam_duoi_bang ev.hd_bang_bai_nga_cu_tuong ev.hd_bang_tuong_bang_giong_nguoi ev.hd_bang_ai_bang_thu_phi ev.hd_bang_be_trong_bang"],["hoang","hoang_da/khoi_loi","Hoang dã · Khôi lỗi",4,0,"ev.khoi_loi_dong_phu_bo ev.khoi_loi_cam_che_co ev.khoi_loi_lo_luyen_thi ev.khoi_loi_ai_co"],["san","hoang_da/linh_thu","Hoang dã · Linh thú",4,3,"ev.linh_thu_loc_dan_duong ev.linh_thu_dieu_trom ev.linh_thu_cam_ly ev.linh_thu_thuc_thiet"],["hoang","hoang_da/rung_ram","Hoang dã · Rừng rậm",17,6,"ev.hd_rung_qua_chin ev.hd_rung_dong_phu_goc_co ev.hd_rung_cay_thanh_tinh ev.hd_rung_tho_san_ket_bay ev.hd_rung_hac_mua_trang ev.hd_rung_cay_gia_xin_nuoc chain.hd_rung_cay_gia ev.hd_rung_cay_gia_b2 ev.hd_rung_ken_nguoi ev.hd_rung_mua_hat ev.hd_rung_vo_ho ev.hd_rung_lao_don_cay ev.hd_rung_cho_dem_yeu ev.hd_rung_kiem_trong_cay ev.hd_rung_tang_le_vuon ev.hd_rung_hoa_ru_ngu ev.hd_rung_bong_khong_chu"],["hoang","hoang_da/son_mach","Hoang dã · Sơn mạch",15,6,"ev.hd_son_vach_ngan_kim ev.hd_son_long_mach_thuc_tinh ev.hd_son_dai_yeu_thuc_giac ev.hd_son_hai_nguoi_tranh_chi ev.hd_son_kiem_gay_tren_suon ev.hd_son_nui_don_dem ev.hd_son_son_than_sap_tan ev.hd_son_van_co_tren_dinh ev.hd_son_yeu_nup_tranh_kiep ev.hd_son_quan_tai_tren_vach ev.hd_son_lao_ganh_da ev.hd_son_da_va_troi_roi ev.hd_son_bac_da_len_may ev.hd_son_yeu_ruoc_dau ev.hd_son_gio_qua_khe"],["hoang","hoang_da/tien_ich","Hoang dã · Tiện ích",2,0,"ev.hd_nghi_chan ev.hd_hai_thuoc_dai"],["san","hoang_da/yeu_vuc","Hoang dã · Yêu vực",16,7,"ev.hd_yeu_bai_xuong ev.hd_yeu_lang_vuong_mo_ban ev.hd_yeu_ranh_gioi ev.hd_yeu_tu_binh ev.hd_yeu_bang_cho_nguoi chain.hd_yeu_hung_loi_the ev.hd_yeu_hung_loi_the ev.hd_yeu_hung_tra_loi ev.hd_yeu_hoc_lam_nguoi ev.hd_yeu_xu_an ev.hd_yeu_do_hoa_hinh ev.hd_yeu_dem_quy ev.hd_yeu_ba_nuoi_yeu ev.hd_yeu_nguoi_hoa_yeu ev.hd_yeu_van_bat_up ev.hd_yeu_non_bam_theo"],["san","ke_dich_nguoi","Kẻ địch là người",10,4,"ev.kdn_son_tac_chan_deo ev.kdn_thuy_tac_moc_thuyen ev.kdn_luu_khau_vao_lang ev.kdn_ung_bo_khoai_duoi ev.kdn_luong_dao_binh ev.kdn_thinh_ap_tieu ev.kdn_viem_thay_cung_nuoi_co ev.kdn_am_sat_chen_tra ev.kdn_bang_truy_na ev.kdn_nghia_dao_tren_mai"],["nghe","nghe/che_phu","Nghề · Chế phù",6,5,"ev.cp_phu_thuong_doi ev.cp_lang_ta_khi ev.cp_bua_gia ev.cp_hoc_tro_chep_len ev.cp_dau_phu ev.cp_phu_su_mu"],["nghe","nghe/chung","Nghề · Chung",17,8,"ev.mui_dan_yeu_thu ev.mui_dan_ke_cuop ev.mui_dan_tan_tu ev.mui_dan_ke_xin ev.di_hoa_dia_tam ev.di_hoa_cuu_u ev.di_hoa_tam_muoi ev.di_hoa_huyen_bang ev.di_hoa_tu_loi ev.di_hoa_cot_linh ev.di_hoa_thai_duong ev.di_hoa_niet_ban ev.di_hoa_cuu_thien ev.di_hoa_canh_kim ev.di_hoa_hau_tho ev.di_hoa_cuong_phong ev.lo_co_ngu_to"],["nghe","nghe/luyen_bao","Nghề · Luyện bảo",6,4,"ev.lb_lao_binh_dat_kiem ev.lb_phoi_doi_mau ev.lb_hoc_viec_chep_trom ev.lb_hoi_dau_khi ev.lb_dao_gia_quan_ai ev.lb_lo_co_dia_hoa"],["nghe","nghe/luyen_dan","Nghề · Luyện đan",9,4,"ev.ld_sam_mung_tho ev.ld_phu_de_do_benh chain.ld_phu_de_do_benh ev.ld_phu_de_toi_han ev.ld_dan_ha_chan_cho ev.ld_thu_tu_cau_dan ev.ld_don_phuong_bi_chep ev.ld_hoi_dau_dan ev.ld_lo_cuoi_cua_lao"],["nghe","nghe/tran_phap","Nghề · Trận pháp",6,1,"ev.tp_rao_thon_mua_dong ev.tp_me_tran_chan_duong ev.tp_thieu_chu_thay_tran ev.tp_tran_giu_kho ev.tp_doi_gia_thu_tran ev.tp_va_dai_tran"],["nghe","ngu_linh/khoi_loi","Ngự linh · Khôi lỗi",7,0,"ev.kl_sap_tho_khoi ev.kl_lau_co_quan ev.kl_tho_khoi_gap_nan ev.kl_xuong_khoi_bo_hoang ev.kl_dien_co_quan ev.kl_mo_thien_cong ev.kl_dau_khoi_an_cuoc"],["nghe","ngu_linh/linh_thu","Ngự linh · Linh thú",14,0,"ev.lt_danh_hoi_bui_ram ev.lt_danh_hoi_mat_ho ev.lt_danh_hoi_nen_gach ev.lt_danh_hoi_cat_vang ev.lt_loc_bay_tho_san ev.lt_tho_dem_trang ev.lt_cam_ly_lao_ngu ev.lt_thanh_dieu_bay_dan ev.lt_bach_trach_vach_da ev.lt_tam_bao_cho_chon ev.lt_thuc_thiet_tho_ren ev.lt_tinh_net ev.lt_kho_cua_no ev.lt_hoa_hinh"],["nghe","ngu_linh/linh_thu_ket_giao","Ngự linh · Kết giao linh thú",12,3,"ev.nl_lt_ho_trang_mac_bay ev.nl_lt_chuot_vang_tha_bac ev.nl_lt_soi_con_theo_chan ev.nl_lt_ho_me_trung_ten ev.nl_lt_ran_xanh_nghe_kinh ev.nl_lt_hac_dau_dinh_nui ev.nl_lt_qua_lua_dau_xom ev.nl_lt_mat_troi_thu_hai ev.nl_lt_trau_xanh_dao_truong ev.nl_lt_meo_den_tren_noc ev.nl_lt_ngua_lua_bat_kham ev.nl_lt_khi_tim_don_set"],["nghe","ngu_linh/than_thu","Ngự linh · Thần thú",8,0,"ev.nl_than_ly_long_doi_te ev.nl_than_lan_hoa_cuong ev.nl_than_dao_biet_lan ev.nl_than_loan_thu_suc ev.nl_than_rong_mac_can ev.nl_than_lan_trung_ten ev.nl_than_quy_len_bai ev.nl_than_to_loan_hoa_da"],["nghe","ngu_linh/thi_hon","Ngự linh · Thi hồn",8,1,"ev.cho_am_dem ev.thi_ke_dao_mo ev.thi_xac_than_lang ev.thi_mo_tuong_quan ev.thi_lang_thi_vuong ev.hon_phien_vo_chu ev.hon_quy_thanh ev.hon_dien_quy_mau"],["nghe","ngu_linh/thu_trung","Ngự linh · Thú / trùng",16,1,"ev.nl_thu_lao_chan_yeu ev.nl_thu_xac_trong_hang ev.nl_trung_co_su_doi_ruong ev.nl_trung_o_co_trong_dam ev.nl_cho_dem_thu_co ev.nl_thu_mo_ngu_thu_su ev.nl_thu_hai_cot_thu_hoang ev.nl_trung_dong_co_vuong ev.nl_trung_co_mau_ngu_dong ev.nl_thu_cam_ly_vuot_thac ev.nl_thu_chon_vang_duoi_trom ev.nl_thu_to_thanh_dieu ev.nl_thu_dinh_gio ev.nl_thu_luyen_huyet_tinh ev.nl_thu_bai_tu_lan ev.nl_thu_ho_phach_co"],["nghe","ngu_linh/trung_hoa_than","Ngự linh · Trùng hóa thần",3,0,"ev.nl_thu_to_liet_khong_ung ev.nl_thu_to_phan_son_ho ev.nl_thu_to_bich_lan_mang"],["nhan","nhan_mach/ban_be","Nhân mạch · Bạn bè",23,2,"ev.ban_luan_dao ev.ban_doi_vat ev.ban_xem_dau ev.ban_thu_nha ev.ban_thu_nha_toi ev.ban_chen_mung ev.ban_chuyen_que ev.ban_say_ruou ev.ban_cho_phien ev.ban_tung_thieu ev.ban_ti_thi ev.ban_gui_gam ev.ban_toc_bac ev.ban_goi_tien_boi ev.ban_giua_hai_ben ev.ban_hoa_giai ev.ban_dan_nguoi_toi ev.ban_nhac_no ev.ban_giu_ho ev.ban_lac_loi ev.ban_do_de ev.ban_mua_do_gia ev.rung_dong"],["nhan","nhan_mach/chung","Nhân mạch · Chung",10,1,"ev.ruou_luan_dao ev.ban_cu_ghe_tham ev.ban_cu_dai_khach ev.ban_gap_nan ev.tien_ban ev.ke_gay_kho ev.ke_thu_phuc_kich ev.ke_thu_vu_oan ev.tu_thu_sat_thu ev.tu_thu_cai_bay"],["nhan","nhan_mach/chuoc_nguoi","Nhân mạch · Chuộc người",5,5,"ev.chuoc_ban_hon_phien ev.chuoc_ket_nghia_tong_giam ev.chuoc_dao_lu_yeu_vuong ev.chuoc_tri_ky_khe_uoc ev.chuoc_su_phu_ke_thu_cu"],["nhan","nhan_mach/dao_lu","Nhân mạch · Đạo lữ",27,3,"ev.song_tu ev.dl_ky_niem ev.dl_ho_phap ev.dl_gap_nan ev.dl_xa_cach ev.dl_tranh_cai ev.dl_vuot_truoc ev.dl_hop_kich ev.dl_ke_theo_duoi ev.dl_du_ngoan ev.dl_luyen_dan ev.dl_con_tin_ke_thu ev.dl_ghen ev.dl_ghen_thai_bo ev.dl_gian_doi ev.dl_tho_nguyen ev.dl_linh_duoc ev.dl_nguoi_cu ev.dl_don_thoi ev.dl_dat_ten ev.dl_linh_dien ev.dl_bat_trom ev.dl_chieu_toi ev.dl_bay_phu ev.ly_tan ev.dl_con_tin_con_nho ev.dl_ghen_moi"],["nhan","nhan_mach/doi_su","Nhân mạch · Đối sự",8,4,"ev.ban_thuong_xin_dan ev.ban_thuong_ho_phap ev.ban_thuong_ke_danh_len ev.ban_mat_di_vat ev.ban_mat_dap_mo ev.ban_mat_ke_nhat_xac ev.ban_mat_truy_hung ev.ban_mat_yeu_thu_giu_xac"],["nhan","nhan_mach/doi_thu","Nhân mạch · Đối thủ",4,0,"ev.dt_bia_co ev.dt_canh_bao ev.dt_tranh_suat ev.dt_ten_tren_loi_dai"],["nhan","nhan_mach/hau_boi","Nhân mạch · Hậu bối",5,1,"ev.hau_boi_quy_cua ev.hau_boi_loi_dai ev.hau_boi_chon_truyen_nhan ev.hau_boi_de_truyen_thua ev.hau_boi_hoi_dao"],["nhan","nhan_mach/hiem_khich","Nhân mạch · Hiềm khích",5,0,"ev.hiem_tranh_hang ev.hiem_chan_cau ev.hiem_sa_co ev.hiem_linh_tuyen ev.hiem_thue_nguoi"],["ta","nhan_mach/hop_hoan","Nhân mạch · Hợp hoan",1,0,"ev.thai_bo"],["nhan","nhan_mach/ket_nghia","Nhân mạch · Kết nghĩa",6,3,"ev.ket_nghia_huyet_thu ev.ket_nghia_mua_chuoc ev.ket_nghia_em_nho ev.ket_nghia_mung_tho ev.ket_nghia_che_cho ev.ket_nghia_chia_phuc"],["nhan","nhan_mach/nhan_vat","Nhân mạch · Nhân vật",12,0,"ev.gap_thien_kieu ev.gap_nguoi_su_mon ev.gap_ninh_tam_sinh ev.thach_dau ev.tam_su ev.tri_ky ev.ket_nghia ev.nhan_duyen ev.tham_ban_cu ev.anh_mat_khac_thuong ev.ban_phan_boi ev.ninh_tranh_co_duyen"],["nhan","nhan_mach/quen_biet","Nhân mạch · Quen biết",7,0,"ev.qb_mon_do_cu ev.qb_ru_hai_thuoc ev.qb_hoi_muon ev.qb_hoi_muon_toi ev.qb_tin_don ev.qb_canh_duoc_vien ev.qb_muon_but_ky"],["nhan","nhan_mach/sam_hoi","Nhân mạch · Sám hối",5,2,"ev.sam_hoi_quy_ke_thu ev.sam_hoi_no_mau ev.sam_hoi_chen_tra ev.sam_hoi_ke_mang_oan ev.sam_hoi_tre_mo_coi"],["nhan","nhan_mach/su_mon","Nhân mạch · Sư môn",10,2,"ev.bai_su ev.thinh_giao ev.su_phu_giao_viec ev.su_phu_viec_ban ev.su_phu_gap_nan ev.su_phu_toa_hoa ev.dau_hieu_an_y ev.doat_xa ev.dong_mon_nho_giup ev.dong_mon_ham_hai"],["nhan","nhan_mach/su_phu","Nhân mạch · Sư phụ",6,1,"ev.su_phu_khao_hach ev.su_phu_goi_ve ev.su_phu_dua_thu ev.su_phu_chuyen_cu ev.su_phu_trach_phat ev.su_phu_chi_diem"],["nhan","nhan_mach/tham_bi_canh","Nhân mạch · Thám bí cảnh",14,0,"ev.bc_thap_loi_moi ev.bc_thap_ban_do ev.bc_thap_cua_da ev.bc_thap_thu_ho ev.bc_thap_tro_mat ev.bc_thap_chia_bau ev.bc_cao_loi_moi ev.bc_cao_lenh_bai ev.bc_cao_tran_nhan ev.bc_cao_thu_ho ev.bc_cao_tro_mat ev.bc_cao_chia_bau chain.tham_bi_canh_thap chain.tham_bi_canh_cao"],["nhan","nhan_mach/thu_oan","Nhân mạch · Thù oán",15,2,"ev.oan_tra_lau_cham_mat ev.oan_dau_gia_tranh_mua ev.oan_cong_thanh_vu_cao ev.oan_chung_chuyen_do ev.oan_tuu_lau_say ev.oan_cho_ngoai_cua ev.oan_su_phu_ra_mat ev.oan_tran_vay_cho_ngoi ev.oan_con_tin_the_luc ev.oan_con_tin_ma_tu ev.oan_con_tin_son_trai ev.oan_con_tin_dao_lu ev.oan_duoc_tha_dan_duong ev.oan_duoc_tha_do_don ev.oan_duoc_tha_bao_oan"],["nhan","nhan_mach/tinh_y","Nhân mạch · Tình ý",8,0,"ev.ty_ngam_trang ev.ty_vat_ky_niem ev.ty_hieu_lam ev.ty_cham_thuong ev.ty_ke_thu_ba ev.ty_hoi_dao_tam ev.ty_giai_vay ev.ty_lo_hen"],["nhan","nhan_mach/tri_ky","Nhân mạch · Tri kỷ",6,0,"ev.tk_dem_luan_dao ev.tk_hau_su ev.tk_cung_ngo ev.tk_bong_tam_ma ev.tk_lau_ngay ev.tk_van_co_do"],["nhan","nhan_qua","Nhân quả",5,0,"ev.bao_an ev.bao_an_co_ten ev.bao_thu ev.bao_thu_co_ten ev.bao_thu_thue_nguoi"],["treo","noi_chon","Nơi chốn (nhiệm vụ lớn)",46,4,"ev.tra_lau_nghe_tin ev.bang_cao_thi ev.ke_moc_tui ev.dan_lang_cau_cuu ev.dau_gia_hoi ev.dau_gia_lau ev.dau_gia_hanh ev.thu_trieu_cong_thanh ev.ma_tu_tan_sat ev.son_mon_dong_kin ev.tuyen_do_dai_hoi ev.nhiem_vu_tong_mon ev.dong_mon_khieu_khich ev.cam_dia_hau_son ev.bi_canh_tham_hiem ev.truyen_thua_co_tu ev.tranh_doat_bao_vat ev.san_yeu_thu ev.diet_sao_huyet ev.ngoa_son_ngo_dao ev.hai_thuoc_son_da ev.dong_phu_an ev.phe_tich_hoang_vu ev.khai_dong_phu_son_thuy ev.dong_phu ev.teleport_talisman ev.dp_thu_pha_linh_dien ev.dp_tan_tu_luc_loi ev.dp_khach_tru_nho ev.dp_ke_thu_do_toi ev.dp_yeu_toc_doi_dat ev.dp_am_khi_vach_sau ev.dp_linh_duoc_dot_bien ev.dp_mach_nuoc_doi_dong ev.dp_ban_cu_ghe ev.dp_cam_che_hu ev.dp_mach_khoang ev.tru_ma_lenh ev.lien_minh_tram_yeu ev.phe_tich_luc_loi ev.phe_tich_am_khi ev.co_mo_ta_vat ev.khach_diem ev.thuong_doan_tuyen_ho_ve ev.du_dan_su ev.thien_kieu_qua_duong"],["hoang","phe_tich","Phế tích",8,3,"ev.pt_bia_cong_duc ev.pt_bua_com_con_nong ev.pt_ke_dao_mo ev.pt_gieng_biet_noi ev.pt_tran_cu_con_chay ev.pt_den_truong_minh ev.pt_vo_phong_an ev.pt_pho_ngung_dong"],["thanh","phong_tho/bac_minh","Phong thổ · Bạc mệnh",20,4,"ev.minh_luat_khach ev.minh_khach_ke_thu ev.minh_tuan_bien ev.minh_mieu_huyen_vu ev.minh_rua_mac_can ev.minh_dai_canh ev.minh_ro_tien_co ev.minh_chung_lo ev.minh_tam_bang ev.minh_tre_tap_giao ev.minh_sinh_le_da_thu ev.minh_on_khong_qua_dem ev.minh_linh_nho_nha ev.minh_dong_da_do ev.minh_ngan_hac_tram_tran ev.minh_cau_ca_lo_bang ev.minh_xe_tiep_te ev.minh_khach_dong_cung ev.minh_vach_bang_lo_dien ev.minh_bang_do_tham"],["thanh","phong_tho/lac_dao_thanh","Phong thổ · Lạc Đao Thành",10,2,"ev.lac_dao_mat_dam ev.lac_dao_thu_ben_kia chain.lac_dao_thanh ev.lac_dao_ba_loi_moi ev.lac_dao_chan_su_gia ev.lac_dao_vay_phu ev.lac_dao_ke_bao_tin ev.lac_dao_yen_ba_phe ev.lac_dao_so_tuan_thuyen ev.lac_dao_ben_vang"],["thanh","phong_tho/le_hoi","Phong thổ · Lễ hội",14,1,"ev.vong_to_thich_khach ev.vong_to_truong_lao ev.vong_to_kiem_gay ev.dang_hoi_khe_uoc ev.dang_hoi_den_nguoc_dong ev.te_quan_thieu_do_cung ev.te_quan_ten_khong_doc ev.te_quan_linh_ve_an_co ev.dai_han_dai_canh ev.dai_han_cuc_quang ev.dai_han_thu_doi ev.ruoc_than_kieu_nang ev.ruoc_than_cam_hoi ev.ruoc_than_ran_trang"],["thanh","phong_tho/luong","Phong thổ · Lương",6,2,"ev.luong_doi_dau_yeu ev.luong_ngoai_quan_ai ev.luong_le_te_quan ev.luong_den_do ev.luong_trung_binh ev.luong_chuong_ngan_chung"],["thanh","phong_tho/thinh","Phong thổ · Thịnh",7,2,"ev.thinh_khe_uoc ev.thinh_tien_mang ev.thinh_hai_than ev.thinh_ban_tin ev.thinh_van_bao_cho_vay ev.thinh_doi_no ev.thinh_hang_lau"],["thanh","phong_tho/ung","Phong thổ · Ưng",6,1,"ev.ung_tu_bai ev.ung_to_mieu ev.ung_thu_sinh ev.ung_ngu_dan_vot_do ev.ung_luat_phu_thanh ev.ung_cuu_hac"],["thanh","phong_tho/viem","Phong thổ · Viêm",6,2,"ev.viem_mieu_than ev.viem_ruoc_than ev.viem_su_tru_ta ev.viem_rung_thuoc ev.viem_khat_thuc ev.viem_luc_soat_ta_vat"],["ta","ta_phai/dac_trung","Tà phái · Đặc trưng",20,11,"ev.hac_thi_ta_phai ev.hac_thi_tang_vat ev.hac_thi_treo_dau ev.hac_thi_dan_khong_nhan ev.phan_da_ma_tiem_quan_tai ev.phan_da_ma_do_tham ev.phan_da_ma_le_nhap ev.phan_da_ma_vay_bat ev.hop_hoan_lau_huong_phong ev.hop_hoan_lau_lo_dinh ev.hop_hoan_lau_me_huong ev.hop_hoan_lau_hoa_khoi ev.cho_no_san_sau ev.cho_no_tu_si_phe ev.cho_no_bo_tron ev.cho_no_ho_dau ev.mieu_ta_than_te_song ev.mieu_ta_than_mo_mat ev.mieu_ta_than_tu_tu ev.cho_thi_hon_ta_phai"],["ta","ta_phai/gay_su","Tà phái · Gây sự",7,0,"ev.gay_su_tuan_khu ev.gay_su_thi_danh_hoi ev.gay_su_lang_tat_den ev.gay_su_ba_dong ev.gay_su_quan_ruou ev.gay_su_my_nhan ev.gay_su_huyet_ky"],["ta","ta_phai/thon_tran","Tà phái · Thôn trấn",17,6,"ev.dat_ta_bang_treo_dau ev.dat_ta_hang_cam ev.dat_ta_mua_tin ev.dat_ta_canh_lo_thi ev.dat_ta_u_co ev.dat_ta_thu_mua_mau ev.dat_ta_hu_hon ev.dat_ta_cho_nguoi ev.dat_ta_dang_nguoi ev.dat_ta_ke_tron ev.dat_ta_doi_no_thue ev.dat_ta_ke_do_duong ev.dat_ta_dai_sinh_tu ev.dat_ta_thue_vao_thanh ev.dat_ta_quan_tro_kin ev.dat_ta_phan_do ev.dat_ta_ma_dau_xem_cot"],["ta","ta_tu","Tà tu",10,10,"ev.ta_tu_tre_linh_can ev.ta_tu_dao_co_xin_tha ev.ta_tu_co_nhan ev.ta_tu_thon_dich ev.ta_tu_thu_non ev.ta_tu_xac_cha ev.ta_tu_oan_hon ev.ta_tu_be_quan_khach ev.ta_tu_long_tu ev.ta_tu_hoi_den"],["ta","ta_vat","Tà vật",11,5,"ev.tv_lh_thay_phap_nuoi_quy ev.tv_lh_co_mat_chu ev.tv_mq_thi_trong_ham ev.tv_mq_da_den_goi ev.tv_pt_tuong_chet_tuan_thanh ev.tv_pt_tieng_hat_ru ev.tv_ho_thuy_quy_tim_the ev.tv_rung_thu_sinh_mieu_hoang ev.tv_mac_han_bat ev.tv_phi_cuong ev.tv_quy_vuong"],["san","than_thu","Thần thú",20,2,"ev.than_thu_lan_dau_chan chain.than_thu_ky_lan ev.than_thu_lan_tho_san ev.than_thu_lan_nguoi_nga ev.than_thu_ky_lan ev.than_thu_vu_da_lan chain.than_thu_huyen_vu ev.than_thu_vu_lai_do ev.than_thu_vu_huyen_quy ev.than_thu_huyen_vu ev.than_thu_phuong_ngo_dong chain.than_thu_phuong ev.than_thu_phuong_cuop_trung ev.than_thu_phuong_thu_vay ev.than_thu_phuong ev.than_thu_long_vay_luoi chain.than_thu_long ev.than_thu_long_giao_canh ev.than_thu_long_xoay ev.than_thu_long_hon"],["thanh","thanh_tran/buon_chuyen","Thành trấn · Buôn chuyến",23,2,"ev.bc_ung_kiem_phoi ev.bc_ung_van_phong ev.bc_ung_te_khi ev.bc_thinh_cang_thi ev.bc_luong_quan_thi ev.bc_minh_cho_bang ev.bc_viem_cho_thao ev.bc_thu_mua_hang_xa ev.bc_thinh_thuong_hoi ev.bc_tram_thue ev.bc_thuong_doan_ho_tong ev.bc_cuop_hang ev.bc_buon_lau_qua_ai ev.bc_hang_gia ev.bc_lai_buon_tinh_ranh ev.bc_khe_uoc_van_bao ev.bc_giao_hang_van_bao ev.bc_ngu_nhan_doi_hang ev.bc_co_tien_chi_lo ev.van_bao_phan_hoi ev.van_bao_phan_hoi_ngoai ev.van_bao_truy_no ev.van_bao_treo_thuong"],["thanh","thanh_tran/cho_den","Thành trấn · Chợ đen",2,0,"ev.cd_an_tuc_phuong ev.cd_hac_thi"],["thanh","thanh_tran/chung","Thành trấn · Chung",31,5,"ev.thon_dam_cuoi ev.thon_tre_linh_can ev.thon_bo_ruong ev.thon_gieng_can ev.thon_cu_gia_gap_tien ev.thon_soi_ve_lang ev.tran_quan_tro_dem ev.tran_ly_truong_nho ev.tran_kiem_khach ev.tran_phu_xe_dem ev.tran_doan_hat ev.thanh_nha_mon_oan ev.thanh_lau_xanh ev.thanh_dai_tran_nut ev.thanh_de_tu_xuong_nui ev.thanh_tri_phu_cau_dan ev.kinh_hoang_tu_chieu_mo ev.kinh_cam_quan_tra_xet ev.kinh_quoc_su ev.kinh_ung_the_gia_chon_phe ev.kinh_thinh_van_bao_khach_khanh ev.ky_van_mua_ca ev.ky_van_dam_cuoi_chuot ev.ky_van_tieng_dan_dem ev.ky_van_nguoi_dien_tien_tri ev.ky_van_bong_tren_mai ev.ky_van_sao_roi ev.tiem_tap_hoa ev.public_teleport ev.tinh_that_thue ev.ganh_hang_rong"],["thanh","thanh_tran/dau_gia","Thành trấn · Đấu giá",2,2,"ev.dau_gia_rinh_doat ev.dau_gia_rinh_bay"],["thanh","thanh_tran/gia_toc","Thành trấn · Gia tộc",18,6,"ev.gia_toc_khao_linh_can ev.gia_toc_thu_tu_chuong_ngua ev.gia_toc_dem_te_to ev.gia_toc_hon_dang ev.gia_toc_chen_com_khach_cu ev.gia_toc_thoai_hon ev.gia_toc_khach_khanh_mot_ngay ev.gia_toc_kk_noi_gian ev.gia_toc_kk_dau_thiep ev.gia_toc_kk_tang_thu ev.gia_toc_ung_chao_loang ev.gia_toc_thinh_khe_uoc ev.gia_toc_luong_ra_ai ev.gia_toc_viem_than_tu_duong ev.gia_toc_minh_thu_phuong_nam ev.gia_toc_tranh_mo chain.gia_toc_mo_doi ev.gia_toc_mo_sap"],["thanh","thanh_tran/hoai_bich","Thành trấn · Hoài bích",3,3,"ev.hb_thieu_gia_ep_gia ev.hb_chan_truyen_nhan_vo ev.hb_noi_mon_ty_thi"],["thanh","thanh_tran/lam_cong","Thành trấn · Làm công",28,3,"ev.lam_cong_boc_vac ev.lam_cong_dung_bep ev.lam_cong_ganh_nuoc ev.lam_cong_thu_gap chain.lam_cong_thu_gap ev.lam_cong_thu_gap_chan_duong ev.lam_cong_gac_kho ev.lam_cong_keo_be ev.lam_cong_kiem_dau_tay ev.lam_cong_lao_tho_giu_chan ev.lam_cong_dung_nha ev.lam_cong_gat_thue ev.lam_cong_chan_trau ev.lam_cong_hai_sam ev.lam_cong_viet_thu ev.lam_cong_tu_duong ev.lam_cong_dao_gieng ev.lam_cong_chuot_kho ev.lam_cong_canh_ruong ev.lam_cong_dap_de ev.lam_cong_ke_chuyen ev.lam_cong_quet_cho ev.lam_cong_tuong_thanh ev.lam_cong_cheo_do ev.lam_cong_trong_lo_dan ev.lam_cong_thuong_doan chain.lam_cong_thuong_doan ev.lam_cong_thuong_doan_ha_trai"],["thanh","thanh_tran/lam_phat","Thành trấn · Làm phát",4,0,"ev.lam_phat_tuu_lau_dan ev.lam_phat_tra_quan_phu ev.lam_phat_chuong_quy_than ev.lam_phat_thuong_nhan_nghi"],["thanh","thanh_tran/loi_dai","Thành trấn · Lôi đài",3,0,"ev.loi_dai_treo_thuong ev.dau_truong_ngam ev.loi_dai_danh_thay"],["thanh","thanh_tran/mua_tin","Thành trấn · Mua tin",24,1,"ev.mua_tin_dong_phu chain.mua_tin_dong_phu ev.mua_tin_dong_phu_toi ev.mua_tin_dong_phu_rong ev.mua_tin_linh_duoc chain.mua_tin_linh_duoc ev.mua_tin_linh_duoc_toi ev.mua_tin_linh_duoc_rong ev.mua_tin_khe_uoc chain.mua_tin_khe_uoc ev.mua_tin_khe_uoc_toi ev.mua_tin_khe_uoc_rong ev.mua_tin_dai_yeu chain.mua_tin_dai_yeu ev.mua_tin_dai_yeu_toi ev.mua_tin_dai_yeu_rong ev.mua_tin_que_mieu chain.mua_tin_que_mieu ev.mua_tin_que_mieu_toi ev.mua_tin_que_mieu_rong ev.mua_tin_xac_bang chain.mua_tin_xac_bang ev.mua_tin_xac_bang_toi ev.mua_tin_xac_bang_rong"],["thanh","thanh_tran/pham_nhan","Thành trấn · Phàm nhân",24,2,"ev.pn_hoi_dap_nieu ev.pn_hoi_vat_lang ev.pn_choi_ga_dau_dinh ev.pn_tre_dong_tuong ev.pn_an_gio_nha_la ev.pn_dam_ma_thieu_nguoi ev.pn_ca_de_kho ev.pn_sot_ret_dau_mua ev.pn_thay_cung_danh_ta ev.pn_lu_ve_dem ev.pn_le_cau_mua ev.pn_ban_con_mua_doi ev.pn_quan_thu_thue ev.pn_leu_chong_di_thi ev.pn_lop_hoc_truong_lang ev.pn_tu_si_lam_phep ev.pn_lang_thang_xem_cot ev.pn_an_may_doi_com ev.pn_nguoi_cung_que ev.pn_tin_tong_mon_thu_do ev.pn_cuop_mua_gat ev.pn_den_troi_nguoc ev.pn_ga_gay_nua_dem ev.pn_cay_da_ke_chuyen"],["thanh","thanh_tran/pho_thi","Thành trấn · Phố thị",42,13,"ev.song_bac_chieu_bac ev.song_bac_con_no ev.song_bac_tu_si_bip ev.song_bac_cam_phap_khi ev.song_bac_van_cuoc_tho ev.tra_trang_quan_tra ev.tra_trang_tra_vuong_hoi ev.tra_trang_che_co_thanh_tinh ev.tra_trang_no_mua_che ev.tra_trang_bai_hat_hai_che ev.y_quan_kham_benh ev.y_quan_dich_benh ev.y_quan_lang_trung_an_the ev.y_quan_thu_thuoc ev.y_quan_benh_nhan_ngu ev.y_quan_cau_dan ev.tuu_phuong_quan_ruou ev.tuu_phuong_chum_tram_nam ev.tuu_phuong_say_ruou_lo_loi ev.tuu_phuong_dau_ruou_hao_kiet ev.tuu_phuong_khi_gia_doi_ruou ev.dien_trang_tru_hai_ruong ev.dien_trang_ta_dien_noi_day ev.dien_trang_ruong_linh_mach ev.dien_trang_bu_nhin ev.dien_trang_tieu_thu_linh_can ev.phuong_thi_cho_tu_si ev.phuong_thi_hang_tu_tong_mon ev.phuong_thi_dau_gia_nho ev.phuong_thi_bi_bam_duoi ev.phuong_thi_sap_khong_nguoi ev.phuong_thi_dat_luyen ev.phuong_thi_mua_dan_doc ev.the_gia_phu_de ev.the_gia_bong_loc ev.the_gia_hon_su_ep_buoc ev.the_gia_tranh_ngoi_gia_chu ev.the_gia_con_chau_y_the ev.the_gia_ban_bau_vat ev.the_gia_biet_vien_bi_diet ev.the_gia_toc_hoi_so_tai ev.the_gia_lao_to_be_quan"],["thanh","thanh_tran/son_thuy","Thành trấn · Sơn thủy",47,11,"ev.lc_cho_ca ev.lc_luoi_vot_do_co ev.lc_te_ha_ba ev.lc_thu_du_bai_lau ev.lc_dem_ca_noi ev.bd_thue_do ev.bd_do_dem ev.bd_khach_la_tren_do ev.bd_thuy_tac_chan_do ev.bd_kien_hang_nang_tay ev.mq_lo_quang ev.mq_sap_ham ev.mq_ap_boc_lot ev.mq_mach_linh_thach ev.mq_tieng_cuoc_dem ev.ls_leu_thuoc_da ev.ls_di_san_cung_tho ev.ls_bay_yeu_thu ev.ls_tho_san_mat_tich ev.ls_le_tra_xuong ev.dt_nha_thu_thuoc ev.dt_vuon_thuoc_bi_trom ev.dt_sam_hoa_hinh ev.dt_thu_thuoc_moi ev.dt_ep_ban_ruong_thuoc ev.lr_lo_ren ev.lr_ban_ve_co ev.lr_doi_kiem ev.lr_kiem_khoc_trong_lo ev.lr_ren_lai_phap_khi ev.lr_dat_luyen ev.lr_khi_su_luu_lac ev.st_chuong_chua_hoang ev.st_ban_nui ev.st_che_vach_da ev.st_phu_ong_cau_tien ev.st_coc_vong ev.st_hai_vang_trang ev.st_hac_dua_thu ev.st_cam_su_ben_thac ev.st_phong_nui_ngam_trang ev.st_da_tam_sinh ev.st_do_thu_tho ev.st_tan_hon_muon_than ev.st_lao_doi_tho ev.st_hac_chet_tren_dinh ev.st_da_vong_phu"],["thanh","thanh_tran/tin_nguong","Thành trấn · Tín ngưỡng",37,8,"ev.cho_phien_sap_hang ev.cho_phien_ngoc_phat_sang ev.cho_phien_sap_khong_nguoi ev.cho_phien_thu_phi_cho ev.cho_phien_ke_bam_duoi ev.mieu_tho_thap_huong ev.mieu_tho_the_cau_khan ev.mieu_tho_xa_nuong ev.mieu_tho_den_do ev.mieu_tho_tuong_nut ev.mieu_tho_bua_tran_trach ev.mieu_tho_phu_su_qua_duong ev.lang_hoang_lua_xanh ev.lang_hoang_xuong_duoi_gieng ev.lang_hoang_lao_dao_lap_dan ev.lang_hoang_ruoc_dau_dem ev.lang_hoang_gieng_co ev.tran_bien_quan_nhu ev.tran_bien_bat_phu ev.tran_bien_buon_lau ev.tran_bien_lua_hieu ev.tran_bien_cot_moc ev.tram_dich_quay ev.tram_dich_thu_khan ev.tram_dich_ho_tong ev.tram_dich_ngua_ve_mot_minh ev.tram_dich_ngua_kho_mau ev.hoc_duong_tang_thu ev.hoc_duong_thu_sinh_bi_bat ev.hoc_duong_sach_chep_sai ev.hoc_duong_ban_de ev.hoc_duong_chu_bo ev.co_tu_thien_duong ev.cung_duong_cao_tang ev.cung_duong_dao_quan ev.cung_duong_mieu_xa ev.cung_duong_phap_hoi"],["thanh","thanh_tran/treo_thuong","Thành trấn · Treo thưởng",1,0,"ev.bang_treo_thuong"],["thanh","thanh_tran/vu_oan","Thành trấn · Vụ oan",6,0,"ev.vu_oan_ben_gieng ev.vu_oan_nha_tro ev.vu_oan_den_hon chain.vu_oan_tim_hung ev.vu_oan_lan_dau ev.vu_oan_bat_hung"],["nhan","tien_duyen","Tiên duyên",9,1,"ev.td_lao_dao_tro_nho ev.td_sap_sach_cu ev.td_van_co_ben_ho ev.td_tan_quyen_mieu_hoang ev.td_nguoi_dat_ben ev.td_hoc_viec_y_quan ev.td_nghe_giang_ngoai_tuong ev.td_ngoc_gian_bai_bun ev.td_theo_xe_tieu"],["tongmon","tong_mon","Tông môn",26,3,"ev.chap_su_duong ev.tang_kinh_cac ev.bao_kho ev.linh_mach_tong_mon ev.dai_bi ev.truy_na ev.dan_phong ev.khi_phong ev.phu_duong ev.dan_ha_khao_hach ev.son_mon_tu_thu ev.son_mon_khac_phe ev.son_mon_khac_phe_truy ev.son_mon_khac_phe_truy_2 ev.son_mon_khac_phe_truy_nang ev.son_mon_khac_phe_truy_cuc ev.nhan_su_tong_mon ev.tinh_tam_chua ev.tm_cg_lao_to_xuat_quan ev.tm_cg_ghe_truong_lao ev.tm_cg_moc_gioi_linh_mach ev.tm_cg_su_gia_chien_thu ev.tm_cg_tong_kho_can ev.tm_cg_ma_tong_vay_nui ev.tong_vu ev.gia_vu"],["tongmon","tong_mon_khoi_loi","Tông môn · khôi lỗi",6,1,"ev.kl_tm_khoi_gac_nui ev.kl_tm_xuong_co_quan ev.kl_tm_tim_lieu ev.kl_tm_khoi_phat_cuong ev.kl_tm_dau_khoi ev.kl_tm_khoi_to_su"],["tongmon","tong_mon_noi","Tông môn · nội bộ",13,0,"ev.tm_duoc_vien ev.tm_khoang_mach ev.tm_phu_cac ev.tm_tran_cac ev.tm_kiem_trung ev.tm_thu_vien ev.tm_luyen_the_tri ev.tm_giang_duong ev.tm_am_cac ev.tm_huyet_tri ev.tm_co_hon_quat ev.tm_luyen_hon_dien ev.tm_huong_cac"],["tongmon","tong_mon_tinh_that","Tông môn · tĩnh thất",2,0,"ev.tinh_that_tong_mon ev.tinh_that_mat_do"],["tongmon","tong_mon_xet_an","Tông môn · xét án",1,0,"ev.chap_phap_xet_an"],["treo","treo_thuong/bat_cuop","Treo thưởng · Bắt cướp",6,0,"ev.tt_bat_cuop ev.tt_bat_cuop_thuy_tac ev.tt_bat_cuop_trom_trau ev.tt_bat_cuop_phu_nha ev.tt_bat_cuop_van_bao ev.tt_bat_cuop_linh_mach"],["treo","treo_thuong/ho_tong","Treo thưởng · Hộ tống",5,0,"ev.tt_ho_tong_thuong_doan ev.tt_ho_tong_van_bao ev.tt_ho_tong_dan_chay_nan ev.tt_ho_tong_dich_tram ev.tt_ho_tong_tuan_bien"],["treo","treo_thuong/ta_dao","Treo thưởng · Trừ tà đạo",5,0,"ev.tt_ta_vat ev.tt_ta_vat_phe_tich ev.tt_ma_tu ev.tt_ta_vat_chua ev.tt_thi_tu_dao_mo"],["treo","treo_thuong/theo_phe","Treo thưởng · Theo phe",8,0,"ev.tm_tru_ma_gieng_co ev.tm_tru_ma_lang_trung_gia ev.tm_tru_ma_chuong_hon ev.tm_tru_ma_ma_dau ev.tm_cuop_xe_dan ev.tm_san_de_tu ev.tm_cuop_dan_lu ev.tm_phuc_chan_truyen"],["tongmon","treo_thuong/tong_mon","Treo thưởng · Tông môn",19,0,"ev.tm_tru_yeu ev.tm_ap_tai ev.tm_yeu_duoc_vien ev.tm_yeu_dam_nuoc ev.tm_yeu_dau_dan ev.tm_yeu_ho_toc ev.tm_diet_ma_tu ev.tm_tru_ta_vat ev.tm_ta_tu_huyet_te ev.tm_phan_do_bi_kip ev.tm_phan_do_dan_phong ev.tm_phan_do_chan_truyen ev.tm_ap_tai_dan ev.tm_ho_tong_tan_de_tu ev.tm_ap_tai_linh_thach ev.tm_mo_linh_thach ev.tm_doat_duoc_vien ev.tm_dong_phu_cu ev.tm_mat_tham"],["treo","treo_thuong/tru_yeu","Treo thưởng · Trừ yêu",7,0,"ev.tt_tru_yeu ev.tt_tru_yeu_ben_do ev.tt_tru_yeu_deo_nui ev.tt_tru_yeu_hai_thuoc ev.tt_tru_yeu_lang_bay ev.tt_tru_yeu_xa_mieu ev.tt_tru_yeu_tuyet_bang"],["treo","treo_thuong/truy_na","Treo thưởng · Truy nã",5,0,"ev.tt_truy_na_dao_pham ev.tt_truy_na_trai_chu ev.tt_truy_na_yeu_vuong ev.tt_truy_na_huyet_lenh ev.tt_truy_na_ma_dau"],["treo","treo_thuong/viec_co_ten","Treo thưởng · Việc có tên",9,0,"ev.tm_ve_que_dong_mon ev.tm_tim_dai_de_tu ev.tm_noi_gian ev.tm_hoa_giai ev.tm_dua_thu ev.tm_doi_kiem ev.tm_dan_thi_luyen ev.tm_doi_thu_so_tai ev.tm_mo_co_nhan"],["hoang","vuot_bien","Vượt biên",12,0,"ev.ben_ngao_duong ev.bien_bang_troi ev.bien_tuan_thuyen_minh ev.ben_vinh_trieu ev.bien_giao_tuan ev.bien_trieu_rut ev.ben_lac_khu ev.bien_hai_tac ev.bien_dao_dam ev.bien_cuong_phong ev.bien_ngu_nhan ev.bien_giao_chan"],["nhan","xuat_than/khoi_dau","Xuất thân · Khởi đầu",3,0,"chain.nhan_co_tan_hon ev.nhan_phat_sang ev.tan_hon_thuc_tinh"],["nhan","xuat_than/theo_nuoc","Xuất thân · Theo nước",16,5,"ev.xt_tu_bai_lac_de ev.xt_mo_dung_doi_an ev.xt_hop_niem_sap ev.xt_khe_uoc_dan_ha ev.xt_lo_dan_bo_hoang ev.xt_trieu_binh_cu ev.xt_dong_doi_dao_binh ev.xt_huyet_thu_goi_ve ev.xt_truy_con_tin ev.xt_so_binh_goi_ten ev.xt_mo_ong_duoi_tuyet ev.xt_lua_dai_tat ev.xt_khoi_hieu_la ev.xt_xa_toc_doi_an ev.xt_so_bach_an ev.xt_chen_ruou_gio_ret"],["bienco","bien_co/chan_su","Biến cố · Chấn sư",6,0,"ev.cs_cuop_cong_pham ev.cs_chan_thu_sung ev.cs_huyet_phien ev.cs_sat_thu_nham_nguoi ev.cs_giu_lam_con_tin ev.cs_dan_duong_gia"],["bienco","bien_co/nguoi_toi","Biến cố · Người ở trọ",6,1,"ev.nguoi_o_tru_ma ev.nguoi_o_cuop ev.nguoi_o_moi_luan_dao ev.nguoi_o_ti_thi ev.nguoi_o_ra_tay ev.ke_thu_gap_mat"],["bienco","bien_co/nguoi_toi_bien_the","Biến cố · Người ở trọ (biến thể)",35,12,"ev.nguoi_o_tru_ma.de_tu ev.nguoi_o_tru_ma.kho_hanh ev.nguoi_o_tru_ma.tan_tu ev.nguoi_o_tru_ma.quan_ai ev.nguoi_o_tru_ma.thanh ev.nguoi_o_tru_ma.hoang_da ev.nguoi_o_cuop.thon ev.nguoi_o_cuop.tan_tu ev.nguoi_o_cuop.thanh ev.nguoi_o_cuop.de_tu ev.nguoi_o_cuop.thuong_nhan ev.nguoi_o_cuop.hoang_da ev.nguoi_o_moi_luan_dao.kho_hanh ev.nguoi_o_moi_luan_dao.de_tu ev.nguoi_o_moi_luan_dao.quan_tra ev.nguoi_o_moi_luan_dao.duoc_si ev.nguoi_o_moi_luan_dao.tho_ren ev.nguoi_o_moi_luan_dao.hoang_da ev.nguoi_o_tru_ma.yeu ev.nguoi_o_tru_ma.thuong_nhan ev.nguoi_o_tru_ma.phuong_thi ev.nguoi_o_tru_ma.bi_canh ev.nguoi_o_tru_ma.thon ev.nguoi_o_cuop.yeu ev.nguoi_o_cuop.quan_binh ev.nguoi_o_cuop.phuong_thi ev.nguoi_o_cuop.bi_canh ev.nguoi_o_cuop.hai ev.nguoi_o_cuop.khoang_mach ev.nguoi_o_moi_luan_dao.yeu ev.nguoi_o_moi_luan_dao.thuong_nhan ev.nguoi_o_moi_luan_dao.quan_binh ev.nguoi_o_moi_luan_dao.lam_nghe ev.nguoi_o_moi_luan_dao.son_thuy ev.nguoi_o_moi_luan_dao.bi_canh"],["tongmon","cong_pha_hoang_thanh","Công phá hoàng thành",1,1,"ev.cong_pha_hoang_thanh"],["tongmon","cong_pha_phu_de","Công phá phủ đệ",1,1,"ev.cong_pha_phu_de"],["tongmon","cong_pha_vuong_dinh","Công phá vương đình",1,1,"ev.cong_pha_vuong_dinh"],["tongmon","dai_hoi_lien_tong","Đại hội liên tông",2,0,"ev.dai_hoi_lien_tong ev.dai_hoi_nhan_thuong"],["danhtieng","danh_tieng/ac","Danh tiếng · Ác",3,1,"ev.dt_ac_pho_dong_cua ev.dt_ac_ke_thach_danh ev.dt_ac_xin_theo_hau"],["danhtieng","danh_tieng/do_mon","Danh tiếng · Độ môn",2,0,"ev.dt_dm_quan_tru_ruou ev.dt_dm_ta_tu_don_sap"],["danhtieng","danh_tieng/hau_due","Danh tiếng · Hậu duệ",4,2,"ev.hd_hau_nhan_tim_toi ev.hd_du_dang_phuc_kich ev.hd_nguoi_xin_lap_the ev.hd_huyet_chu_ta_tong"],["danhtieng","danh_tieng/nghe","Danh tiếng · Nghề",2,0,"ev.dt_nghe_xin_chua ev.dt_nghe_tho_xin_chi"],["danhtieng","danh_tieng/thien","Danh tiếng · Thiện",3,0,"ev.dt_thien_dan_cau_giup ev.dt_thien_tre_bat_chuoc ev.dt_thien_ke_mao_danh"],["danhtieng","danh_tieng/vo","Danh tiếng · Võ",2,0,"ev.dt_vo_kiem_khach_xin_dau ev.dt_vo_moi_day_dan_binh"],["danhtieng","dao_thong/dong_dao","Đạo thống · Đồng đạo",7,0,"ev.dd_luan_kiem ev.dd_luyen_than ev.dd_luan_phap ev.dd_ma_mon ev.dd_am_mon ev.dd_doc_mon ev.dd_thich_khach"],["danhtieng","dao_thong/moi_gia_nhap","Đạo thống · Mời gia nhập",2,1,"ev.dt_su_gia_moi_tong ev.dt_son_mon_dong_dao"],["bienco","gap_go/thien_tai","Gặp gỡ · Thiên tai",4,0,"ev.thien_tai_bi_bat_nat ev.thien_tai_quy_truoc_cua ev.thien_tai_co_nhi_yeu_thu ev.thien_tai_bi_ban"],["hoang","hoang_da/san_nghiep_nho","Hoang dã · Sản nghiệp nhỏ",3,0,"ev.hd_dao_quang_mach ev.hd_hai_duoc_vien ev.hd_thu_linh_dien"],["nhan","nhan_mach/ban_ket_duyen","Nhân mạch · Bạn kết duyên",2,0,"ev.ban_ket_duyen_le_moi ev.su_phu_ket_duyen"],["nhan","nhan_mach/bi_hai","Nhân mạch · Bị hại",3,0,"ev.bi_hai_di_vat ev.bi_hai_nhan_chung ev.bi_hai_dap_mo"],["nhan","nhan_mach/chon_phe","Nhân mạch · Chọn phe",3,0,"ev.chon_phe_nho_ra_mat ev.chon_phe_hen_dau ev.chon_phe_doi_cat_dut"],["nhan","nhan_mach/con_ban_yeu","Nhân mạch · Con bán yêu",8,1,"ev.con_thuc_tinh_thu ev.con_thuc_tinh_ho ev.con_thuc_tinh_thuy ev.con_thuc_tinh_vu ev.con_thuc_tinh_doc ev.con_ban_yeu_bi_xua ev.con_ban_yeu_bi_san ev.con_ban_yeu_tru_ta"],["nhan","nhan_mach/con_cai","Nhân mạch · Con cái",10,2,"ev.con_dat_ten ev.con_trac_linh_can ev.con_om_nang ev.con_hoi_tu_hanh ev.con_truong_thanh ev.con_lac_loi ev.con_thanh_tai ev.con_ket_duyen ev.con_bao_co_chau ev.con_cau_cuu"],["nhan","nhan_mach/con_o_nha","Nhân mạch · Con ở nhà",1,1,"ev.con_o_nha"],["nhan","nhan_mach/dao_lu_khac_toc","Nhân mạch · Đạo lữ khác tộc",1,0,"ev.dao_lu_khac_toc"],["nhan","nhan_mach/do_de","Nhân mạch · Đồ đệ",9,1,"ev.do_de_bai_su ev.do_de_gay_hoa ev.do_de_vuot_su ev.do_de_ket_duyen ev.do_de_cau_cuu ev.do_de_bao_thu_thang ev.do_de_bao_thu_bai ev.do_de_phan_su ev.do_de_xuat_su"],["nhan","nhan_mach/ho_phap","Nhân mạch · Hộ pháp",1,0,"ev.ho_phap"],["nhan","nhan_mach/ket_giao","Nhân mạch · Kết giao",3,0,"ev.moi_ruou_ket_giao ev.to_long ev.ngo_y"],["nhan","nhan_mach/ngu_linh_nguoi_than","Nhân mạch · Linh thú của người thân",10,0,"ev.nl_con_xin_linh_thu ev.nl_con_nho_om_linh_thu ev.nl_dao_lu_cung_linh_thu ev.nl_dao_lu_so_thi_hon ev.nl_do_de_thao_khoi_loi ev.nl_con_tien_hoa ev.nl_con_moi ev.nl_do_de_xin_lieu ev.nl_dao_lu_cung_con ev.nl_con_nga_nguoi_than_buon"],["nhan","nhan_mach/nuoi_day","Nhân mạch · Nuôi dạy",2,2,"ev.dd_thinh_giao ev.do_de_o_day"],["quanly","quan_ly/chien_su","Quản lý · Chiến sự",4,0,"ev.chien_su_giao_tranh ev.giu_phu ev.tuyen_chien_thu ev.chien_dich_ket_ke"],["quanly","quan_ly/gia_toc","Quản lý · Gia tộc",5,2,"ev.lap_hao_toc ev.gia_lap_tru ev.gia_bo_nha ev.gia_ra_rieng ev.gia_lao_to"],["quanly","quan_ly/hop_muu","Quản lý · Hợp mưu",6,2,"ev.hop_muu ev.thu_hop_muu ev.thu_nhiep_chinh ev.dep_loan_truong_lao ev.dep_loan_de_tu ev.dep_loan_gian_te"],["quanly","quan_ly/hop_muu_toc","Quản lý · Hợp mưu (tộc)",1,1,"ev.hop_muu_toc"],["quanly","quan_ly/khach_khanh","Quản lý · Khách khanh",8,2,"ev.khach_khanh_tong_xin ev.khach_khanh_tong_thu ev.moi_truong_lao_khach ev.moi_nghia_tu ev.khach_khanh_tra_loi ev.khach_khanh_doi_bong ev.khach_khanh_bo_di ev.khach_khanh_bi_tim"],["quanly","quan_ly/khach_khanh_tong","Quản lý · Khách khanh tông",5,0,"ev.tang_kinh_khach ev.bao_kho_khach ev.dien_nhiem_vu_khach ev.tl_tranh_vi_phieu_khach ev.tinh_that_phu_nguoi_nha"],["quanly","quan_ly/lao_to","Quản lý · Lão tổ",4,1,"ev.lao_to_giang_dao ev.lao_to_phe_tong_chu ev.lao_to_thu_trieu ev.lao_to_mat_ghe"],["quanly","quan_ly/lap_nha","Quản lý · Lập nhà",2,1,"ev.mua_phu_de ev.chi_nhanh_xong"],["quanly","quan_ly/lap_tong","Quản lý · Lập tông",4,2,"ev.khai_son ev.dung_lai_son_mon ev.tong_tan ev.dai_dien_thang_tang"],["quanly","quan_ly/len_dinh","Quản lý · Lên đỉnh",5,4,"ev.tuyen_tong_chu ev.thu_tuyen_tong_chu ev.thinh_thoai_vi ev.doat_vi ev.thinh_len_lao_to"],["quanly","quan_ly/lien_hon","Quản lý · Liên hôn",5,3,"ev.lien_hon_le ev.nhap_gia ev.thu_ve_ban_ke_vi ev.tuyen_gia_chu ev.chieu_hang_ket"],["quanly","quan_ly/nghi_su","Quản lý · Nghị sự",1,0,"ev.nghi_su_bat_su_gia"],["quanly","quan_ly/san_nghiep","Quản lý · Sản nghiệp",9,4,"ev.san_nghiep_bat_gap ev.sn_cuop_xe_quang ev.sn_cuop_ganh_thuoc ev.sn_cuop_hom_thue ev.sn_mo_nha_sap_ham ev.sn_trom_vuon_thuoc ev.sn_ky_duoc_no_hoa ev.sn_mat_mach_ket_tuy ev.sn_can_gian_cho_nha"],["quanly","the_luc/chien_tranh","Thế lực · Chiến tranh",9,1,"ev.ct_bat_phu ev.ct_nan_dan ev.ct_tan_binh ev.ct_cuop_luong ev.ct_cua_thanh_dong ev.ct_lang_giua_hai_quan ev.ct_am_sat_tuong ev.ct_hich_tong_quan ev.ct_theo_quan"],["quanly","the_luc/dai_chien","Thế lực · Đại chiến",5,5,"ev.dai_chien_chan_vien_binh ev.dai_chien_xe_luong_dan ev.dai_chien_ho_thuong_binh ev.dai_chien_doi_tu_binh ev.dai_chien_chien_hon"],["quanly","the_luc/giu_nui","Thế lực · Giữ núi",10,5,"ev.giu_nui ev.giu_nui_tong_mon ev.giu_nui_dai_tong ev.xuat_chinh ev.xuat_chinh_tong_mon ev.xuat_chinh_dai_tong ev.giu_nui_yeu_trieu ev.xuat_chinh_theo_toc ev.xuat_chinh_phat_yeu ev.giu_vuong_dinh"],["quanly","the_luc/hai_nha","Thế lực · Hại nhà",28,3,"ev.tl_thon_tinh_lenh_tong ev.tl_thon_tinh_son_mon ev.tl_thon_tinh_gia_toc ev.tl_thon_tinh_tham_vo ev.tl_thon_tinh_yeu_trieu ev.tl_thon_tinh_su_cau_hoa ev.tl_thon_tinh_phat_yeu ev.tl_thon_tinh_bang_san_yeu ev.tl_thon_tinh_rao_rung ev.tl_bao_thu_lenh_tong ev.tl_bao_thu_son_mon ev.tl_bao_thu_gia_toc ev.tl_lien_hon_tieu_gia ev.tl_lien_hon_gia_toc ev.tl_lien_hon_am_thinh ev.tl_ket_minh_lenh_tong ev.tl_ket_minh_son_mon ev.tl_ket_minh_gia_toc ev.tl_ket_minh_yeu_vuong ev.tl_ket_minh_yeu_su ev.tl_chu_hau_phan_lenh_tong ev.tl_chu_hau_phan_son_mon ev.tl_chu_hau_phan_gia_toc ev.tl_chu_hau_phan_tra_lenh ev.tl_chu_hau_phan_doi_cong_toc ev.tl_cau_vien_tieu_gia ev.tl_cau_vien_gia_toc ev.tl_cau_vien_giu_le"],["quanly","the_luc/hau_due","Thế lực · Hậu duệ",1,0,"ev.hau_due_gap"],["quanly","the_luc/hoang_thanh_chuc","Thế lực · Hoàng thành (chức)",12,6,"ev.hoang_thanh_thu_cung_phung ev.ho_quoc_cu_quoc_su ev.hoang_thanh_vua_moi_quoc_su ev.hoang_thanh_ho_gia_dem ev.hoang_thanh_hoang_tu_loi_keo ev.hoang_thanh_cong_chua_xin_hoc ev.hoang_thanh_kieu_dem ev.hoang_thanh_thai_tu_trung_doc ev.hoang_thanh_vua_hoi_truong_sinh ev.hoang_thanh_tong_doi_cong ev.hoang_thanh_cau_mua ev.tien_khoa_thi"],["quanly","the_luc/hoang_thanh_su_kien","Thế lực · Hoàng thành (sự kiện)",6,0,"ev.hoang_thanh_cong_chua ev.hoang_thanh_hoang_tu_chieu_mo ev.hoang_thanh_kim_bai ev.hoang_thanh_yen_tho ev.hoang_thanh_quoc_su_xem_sao ev.hoang_thanh_kiem_ho_sen"],["quanly","the_luc/moi_mat","Thế lực · Mời mặt",11,7,"ev.tl_lap_moi_khai_son ev.tl_lap_moi_chi_phai ev.tl_lap_moi_lap_nha ev.tl_lap_moi_tach_ra ev.tl_phuc_dung_don_nen ev.tl_phuc_dung_nha_cu ev.tl_phuc_dung_ke_diet_cu ev.tl_ta_phai_mat_tich ev.tl_ta_phai_chieu_mo ev.tl_ta_phai_te_mau ev.tl_ta_phai_chu_tri"],["quanly","the_luc/phu_khach_khanh","Thế lực · Phủ khách khanh",9,9,"ev.phu_de_thu_khach_khanh ev.phu_kk_thieu_gia_bo_nha ev.phu_kk_chuyen_hang_qua_deo ev.phu_kk_ho_phap ev.phu_kk_doi_no ev.phu_kk_linh_dien ev.phu_kk_ke_rinh_kho ev.phu_kk_theo_chu_du_yen ev.phu_kk_chi_diem_hau_boi"],["quanly","the_luc/phu_su_kien","Thế lực · Phủ đệ (sự kiện)",24,3,"ev.phu_hoi_so_quy ev.phu_hoi_moi_hang_la ev.phu_hoi_thach_cong ev.phu_hoi_khe_uoc ev.phu_hao_toc_tranh_nuoc ev.phu_hao_toc_dao_pho_rach ev.phu_hao_toc_thu_chuoc ev.phu_hao_toc_dao_tren_vach ev.phu_the_gia_lao_to_xuat_quan ev.phu_the_gia_chi_nhanh_nop_cong ev.phu_the_gia_ho_phap ev.phu_the_gia_dien_vo_truong ev.phu_tieu_cuc_ap_tieu ev.phu_tieu_cuc_tieu_ky ev.phu_tieu_cuc_tieu_su_gay_chan ev.phu_thuong_hoi_can_hai_day ev.phu_thuong_hoi_trom_kho ev.phu_thuong_hoi_gom_gao ev.phu_bang_tranh_pho ev.phu_bang_bang_quy ev.phu_bang_noi_phan ev.phu_vo_quan_ba_quyen ev.phu_vo_quan_ngoai_tuong ev.phu_vo_quan_vo_pho_to_su"],["quanly","the_luc/su_mon_bi_diet","Thế lực · Sư môn bị diệt",3,1,"ev.su_mon_bi_diet ev.tim_dong_mon ev.su_mon_moi_ve"],["quanly","the_luc/trieu_dinh_ho_quoc","Thế lực · Triều đình hộ quốc",7,6,"ev.trieu_truong_sinh_bang_vang ev.trieu_truong_sinh_lo_dan ev.trieu_truong_sinh_phuong_si ev.trieu_truong_sinh_dan_gia ev.trieu_ho_quoc_tien_cu ev.trieu_ho_quoc_loi_dai ev.trieu_ho_quoc_pha_ung_cu"],["quanly","the_luc/trieu_dinh_ngoi","Thế lực · Triều đình ngôi vị",8,7,"ev.tn_hoang_tu_chieu_mo ev.tn_chan_duong ev.tn_keo_the_gia ev.tn_dem_dong_cung ev.mp_mat_thu ev.mp_ho_gia ev.mp_cong_cung ev.mp_thang_thuoc"],["quanly","the_luc/trong_nha_bien_co","Thế lực · Trong nhà biến cố",12,6,"ev.tl_pd_xuong_nui ev.tl_pd_cam_thu ev.tl_pd_gia_phap ev.tl_ng_bo_cau_dem ev.tl_ng_so_hang ev.tl_ng_mua_chuoc ev.tl_mt_mo_to_su ev.tl_mt_khau_quyet ev.tl_mt_truyen_nhan ev.tl_bv_lo_dan ev.tl_bv_khi_thanh ev.tl_bv_trung_no"],["quanly","the_luc/trong_nha_ke_vi","Thế lực · Trong nhà kế vị",22,16,"ev.tl_tranh_vi_son_mon ev.tl_tranh_vi_dai_tong ev.tl_tranh_vi_kiem_dai ev.tl_tranh_vi_gia_toc ev.tl_tranh_vi_dau_suc ev.tl_tranh_vi_to_an ev.tl_tranh_vi_huong_me ev.tl_be_quan_son_mon ev.tl_be_quan_loi_van ev.tl_be_quan_mat_tran ev.tl_be_quan_gia_toc ev.tl_tho_tan_son_mon ev.tl_tho_tan_giang_dao ev.tl_tho_tan_gia_toc ev.tl_tho_tan_don_truyen ev.tl_thien_tai_son_mon ev.tl_thien_tai_dai_tong ev.tl_thien_tai_gia_toc ev.tl_thien_tai_ngu_thu ev.tl_phan_gia_tu_duong ev.tl_phan_gia_so_sach ev.tl_phan_gia_cua_hieu"],["quanly","the_luc/trong_thanh_loi","Thế lực · Trong thành (lợi)",8,0,"ev.tl_tranh_loi_loi_dai ev.tl_tranh_loi_cot_moc ev.tl_tranh_loi_phan_xu ev.tl_tranh_loi_mach_khoang ev.tl_thuong_chien_dau_gia ev.tl_thuong_chien_ho_hang ev.tl_thuong_chien_kho_hang ev.tl_thuong_chien_ep_gia"],["quanly","the_luc/trong_thanh_nguoi","Thế lực · Trong thành (người)",9,7,"ev.tl_bao_ke_bang_hoi ev.tl_bao_ke_bang_nha ev.tl_bao_ke_nha_nho ev.tl_bao_ke_nha_lon ev.tl_bao_ke_thuong_hoi ev.tl_gui_con_ho_tong ev.tl_gui_con_khao_hach ev.tl_gui_con_don_truyen ev.tl_gui_con_tien_cu"],["quanly","the_luc/vay_son","Thế lực · Vây sơn",7,3,"ev.vs_mo_nguoi_giu_nui ev.vs_trai_quan_vay ev.vs_thu_cau_vien ev.vs_su_gia_ben_vay ev.vs_yeu_non_trong_long ev.vs_nanh_cau_vien ev.vs_tim_cua_vuong_dinh"],["quanly","toc_yeu/cho_doi","Tộc yêu · Chờ đợi",9,0,"ev.cho_doi_lang ev.cho_doi_ho ev.cho_doi_giao ev.cho_doi_bang ev.cho_doi_hung ev.cho_doi_ho_cop ev.cho_doi_hat ev.cho_doi_vien ev.cho_doi_xa"],["quanly","toc_yeu/cua_vao","Tộc yêu · Cửa vào",14,6,"ev.tuan_ve_duoi_danh ev.tuan_ve_lang ev.tuan_ve_ho ev.tuan_ve_giao ev.tuan_ve_bang ev.tuan_ve_hung ev.tuan_ve_ho_cop ev.tuan_ve_hat ev.tuan_ve_vien ev.tuan_ve_xa ev.cuu_nguoi_toc_gap_nan ev.toc_yeu_mac_bay ev.toc_yeu_trong_thuong ev.toc_yeu_di_vat"],["quanly","toc_yeu/hai_toc","Tộc yêu · Hải tộc",3,0,"ev.cho_hai_toc_dao ev.cho_hai_toc_cung ev.quy_lao_chuyen_cu"],["quanly","toc_yeu/ho_toc","Tộc yêu · Hộ tộc",2,2,"ev.moi_ho_toc ev.thach_dau_ho_toc"],["quanly","toc_yeu/lenh_san","Tộc yêu · Lệnh săn",3,3,"ev.toc_lenh_san_tru_yeu ev.toc_lenh_san_bat_thu ev.toc_lenh_san_yeu_dan"],["quanly","toc_yeu/noi_con","Tộc yêu · Nội con",8,0,"ev.ngu_nhan_mac_luoi ev.ruong_dong_duoi_ran ev.hat_dem_trang ev.thuy_thu_nho_bo ev.thuy_cung_giot_mau ev.quy_ve_dat_cu ev.kho_vat_chim ev.giao_tre_thach_dau"],["quanly","toc_yeu/thu_khach_khanh","Tộc yêu · Thu khách khanh",24,24,"ev.thu_khach_khanh_toc ev.thu_khach_khanh_toc.lang ev.thu_khach_khanh_toc.ho_cop ev.thu_khach_khanh_toc.ho ev.thu_khach_khanh_toc.giao ev.thu_khach_khanh_toc.bang ev.thu_khach_khanh_toc.hung ev.thu_khach_khanh_toc.hat ev.thu_khach_khanh_toc.vien ev.thu_khach_khanh_toc.xa ev.vuong_dinh_linh_viec ev.vd_kk_ke_mo_yeu_dan ev.vd_kk_su_gia_nguoi ev.vd_kk_tieu_yeu_vao_thanh ev.vd_kk_phan_xu_bo_lac ev.vd_kk_ho_phap_lot_xac ev.vd_kk_ban_yeu_tai ev.thu_khach_khanh_toc.bo_lac ev.thu_khach_khanh_toc.lang.bo_lac ev.thu_khach_khanh_toc.ho_cop.bo_lac ev.thu_khach_khanh_toc.ho.bo_lac ev.thu_khach_khanh_toc.vien.bo_lac ev.thu_khach_khanh_toc.xa.bo_lac ev.thu_khach_khanh_toc.giao.bo_lac"],["tongmon","tong_mon_bi_canh","Tông môn · bí cảnh",1,0,"ev.tm_bi_canh_tranh_suat"],["tongmon","tong_mon_chap_phap","Tông môn · chấp pháp",1,1,"ev.chap_phap_duong"],["tongmon","tong_mon_chuc_duong","Tông môn · chức đường",9,1,"ev.tm_cd_an_trom_duoc ev.tm_cd_an_dong_mon ev.tm_cd_so_toi ev.tm_cd_dan_phong ev.tm_cd_khi_phong ev.tm_cd_ngoai_vu ev.tm_cd_truyen_cong ev.tm_cd_ho_son_tran ev.tm_cd_tuan_son"],["tongmon","tong_mon_gac","Tông môn · gác",1,0,"ev.tran_thu"],["tongmon","tong_mon_gui_con","Tông môn · gửi con",1,1,"ev.gui_con_nhap_tong"],["tongmon","tong_mon_tinh_huong/gian_diep","Tông môn · Tình huống · Gián điệp",5,4,"ev.tt_gd_ong_thu_duoi_goi ev.tt_gd_xuong_nui_ngay_ram ev.tt_gd_ke_la_mua_chuoc ev.tt_gd_su_huynh_ru_re ev.tt_gd_thu_nghi_noi_gian"],["tongmon","tong_mon_tinh_huong/ngoai_dich","Tông môn · Tình huống · Ngoại địch",5,0,"ev.tt_nd_tap_dich_la_mat ev.tt_nd_phuc_kich_chan_nui ev.tt_nd_de_tu_mat_tich ev.tt_nd_kiem_khach_do_nui ev.tt_nd_tran_ky_la"],["tongmon","tong_mon_tinh_huong/so_toi","Tông môn · Tình huống · Sổ tội",6,3,"ev.tong_st_tien_bit_mieng ev.tong_st_lam_thay_viec ev.tong_st_me_cau_xin ev.tong_st_nho_bao_che ev.tong_st_ke_bi_duoi_ve ev.tong_st_ke_bi_duoi_rinh"],["tongmon","tong_mon_tinh_huong/tranh_chap","Tông môn · Tình huống · Tranh chấp",6,0,"ev.tong_tc_tranh_linh_duoc ev.tong_tc_su_huynh_ep_nop ev.tong_tc_ep_su_de ev.tong_tc_cay_the ev.tong_tc_chia_cong ev.tong_tc_an_chan_bong_loc"],["tongmon","tong_mon_tran_thu","Tông môn · trấn thủ",22,2,"ev.tong_gac_ke_la_xin_vao ev.tong_gac_khach_tong_khac ev.tong_gac_no_mau_cu ev.tong_gac_yeu_thu_lac ev.tong_gac_de_tu_xuong_nui ev.tong_gac_hac_giay ev.tong_gac_trom_kinh ev.tong_gac_xin_xem_trom ev.tong_gac_tan_hon_trong_sach ev.tong_gac_duoc_vien_sau ev.tong_gac_ham_mo_sap ev.tong_gac_thu_xong_chuong ev.tong_gac_kiem_trung_ngan ev.tong_gac_kho_phu_chay ev.tong_gac_tran_nhan_lech ev.tong_gac_luyen_the_tri ev.tong_gac_giang_duong_ac_khach ev.tong_gac_cam_tu_gay ev.tong_gac_huyet_tri_tran ev.tong_gac_co_mau_xong ev.tong_gac_hon_thoat_phien ev.tong_gac_huong_me_lot"],["nhan","tranh_co_duyen","Tranh cơ duyên",1,0,"ev.tranh_co_duyen"],["tongmon","treo_thuong/tong_mon_ngoai_vu","Treo thưởng · Tông môn ngoại vụ",19,0,"ev.nv_su_than_dai_tiec ev.nv_su_than_duoc_vien ev.nv_su_trung_van_dap ev.nv_su_trung_che_le ev.nv_su_thu_chien_thu ev.nv_su_thu_nghi_hoa ev.nv_su_thu_giu_khach ev.nv_ho_than_luan_kiem ev.nv_ho_than_kiem_co_nhan ev.nv_ho_trung_kham_xet ev.nv_ho_trung_seo_cu ev.nv_ho_thu_chuoc_nguoi ev.nv_ho_thu_loi_dai ev.nv_don_len_nui ev.nv_don_thu_linh_can ev.nv_don_me_theo ev.tm_tran_thu_san_nghiep ev.tm_chan_nguoi_tong_thu ev.tm_don_duong_san_nghiep"],["tongmon","tongmon/dac_biet","Tuyển đồ · đại bỉ · công phá (nhận theo tên/ID đặc biệt)",0,0,""],["khac","khac","Sự kiện mới / chưa phân loại",0,0,""]];
const AF_FLAGS=['onlySanYeu','preferNear','includeNearPlaces','includeMapNodes','includeWildSan','tocChien','skipTuDia','autoChoose','pauseIfNoHeal'];
const AutoFarm={
  running:false,timer:null,stepN:0,paused:false,emptyScans:0,needInteractHere:false,
  opts:{
    onlySanYeu:false,
    includeWildSan:true,
    includeMapNodes:true,
    includePlaceActs:true,
    includeNearPlaces:true,
    includeHaiThuoc:false,
    includeDuocVien:false, // Hái dược viên + Chờ mùa thuốc (sản nghiệp dược viên, 0.3.0): tốn thời gian nên mặc định tắt
    preferNear:true,
    tocChien:true,
    skipTuDia:true,
    autoChoose:true,
    autoHeal:true,
    bqHeal:true,bqMinLevel:2, // hết thuốc mà bị thương từ mức này: tự bế quan đủ năm để lành hẳn
    sell:{on:false,when:'full',minStacks:60,kinds:[],grades:[1,2,3],keepEach:0,keepHeal:true,trade:'all',trip:true,tripYears:0.3},
    healMinLevel:1,
    pauseIfNoHeal:true,
    pursuit:'release',
    apex:'fallback',
    minLifeYears:3,
    avoidBeasts:'Bạch Hạc Linh',
    xuTri:'tha',
    mini:'auto',
    realm:'auto',
    focus:'balanced',
    llFull:'tiep',
    grpOff:null,
    pol:null,
    radiusWorld:55,
    radiusYears:0.25,
    delayMs:800
  },
  stats:{ok:0,skip:0,err:0,heal:0},
  log:[],
  slotBan:null,
  recentSlots:null,
  /* ── Ghi hành động tay (để học pattern farm) ── */
  rec:{on:false,events:[],hooks:null,unsub:null,lastSnap:null},
  push(msg,kind='',extra){
    const line={
      t:new Date().toISOString(),
      tShow:new Date().toLocaleTimeString('vi-VN',{hour12:false}),
      msg:String(msg),
      kind:kind||'',
      nam:nowYear(),
      viTri:run().viTri||null,
      active:run().active?.id||null,
      waiting:run().active?.waiting?.kind||null,
      thuongThe:Number(me().thuongThe||0),
      extra:extra||null
    };
    // Khi auto chạy: gắn snap đầy đủ (noiActs/choices/risk…) giống ghi tay để xuất log inspect
    if(this.running||kind==='ok'||kind==='err'){
      try{line.snap=this.richSnap?.()||null}catch{line.snap=null}
    }
    this.log.push(line);
    if(this._decOpen&&this._dec)this._dec.notes.push(String(msg).slice(0,160));
    if(this.log.length>400)this.log.shift();
    try{console.log('[AutoFarm]',line.kind||'info',line.msg,line)}catch{}
    this.refreshLogOnly();
    if(this.running){
      try{this.trackGains();this.syncGainsBar()}catch(e){try{console.warn('[AutoFarm] gains',e)}catch{}}
    }
  },

  /* ── Snapshot lợi ích khi auto (tu vi / linh thạch / túi theo phẩm) ── */
  PHAM_TEN:['','Phàm phẩm','Hoàng phẩm','Huyền phẩm','Địa phẩm','Thiên phẩm','Tiên phẩm','Thần phẩm','Nghịch Thiên'],
  itemPham(id){
    try{
      const it=C.items?.get?.(id)||C.items?.get?.(String(id).replace(/\.\d+$/,''));
      const p=Number(it?.pham_cap??it?.phamCap??0);
      return Number.isFinite(p)&&p>0?Math.min(8,Math.floor(p)):0;
    }catch{return 0}
  },
  bagByPham(){
    const r=run(), bag=r.nhanVat?.tuiDo||r.nhanVat?.tui||{};
    const by={};
    let total=0;
    for(const [id,qty] of Object.entries(bag||{})){
      const n=Number(qty)||0; if(n<=0)continue;
      const p=this.itemPham(id)||1;
      by[p]=(by[p]||0)+n;
      total+=n;
    }
    return{by,total};
  },
  STAT_KEYS:['than_thuc','ngo_tinh','khi_van','than_phap','can_cot','dao_tam','tam_ma'],
  STAT_LABELS:{than_thuc:'Thần thức',ngo_tinh:'Ngộ tính',khi_van:'Khí vận',than_phap:'Thân pháp',can_cot:'Căn cốt',dao_tam:'Đạo tâm',tam_ma:'Tâm ma'},
  /* Tu vi TÍCH LŨY: lên tiểu cảnh giới thì nv.tuVi về 0 nên không thể trừ trực tiếp.
     Cộng thêm tuViCan của mọi tiểu cảnh giới đã qua (hàm của game) để số đo liên tục. */
  tuViCum(nv){
    const raw=Number(nv.tuVi||0);
    try{
      const core=window.tuTien?.core||{};
      const rl=core['kernel/realms']||core['index']||{};
      const fn=rl.tuViCan;
      if(typeof fn!=='function')return raw;
      const cg=Number(nv.canhGioi||0),tc=Number(nv.tieuCanhGioi||0);
      const tmax=Number(rl.TIEU_MAX);
      const top=Number.isFinite(tmax)&&tmax>0?tmax:3;
      let sum=0;
      for(let c=0;c<=cg;c++){
        const lim=c<cg?top:tc-1;
        for(let t=0;t<=lim;t++){let v=0;try{v=Number(fn(c,t))}catch{}if(Number.isFinite(v)&&v>0)sum+=v}
      }
      return sum+raw;
    }catch{return raw}
  },
  charSnapshot(){
    const nv=me()||{};
    const bag=this.bagByPham();
    const chi={};
    const srcChi=nv.chiSo||{};
    for(const k of this.STAT_KEYS)chi[k]=Number(srcChi[k]||0);
    return{
      nam:nowYear(),
      linhThach:Number(nv.linhThach||0),
      tuVi:Number(nv.tuVi||0),
      binhCanh:Number(nv.binhCanh||0),
      tuViTong:Number(nv.tuVi||0)+Number(nv.binhCanh||0),
      lichLuyen:this.llInfo(nv).cur,
      tieu:Number(nv.tieuCanhGioi||0),
      canhGioi:Number(nv.canhGioi||0),
      thuongThe:Number(nv.thuongThe||0),
      chiSo:chi,
      bagTotal:bag.total,
      bagByPham:bag.by
    };
  },
  gainsDelta(){
    const base=this.gainsBase; if(!base)return null;
    const now=this.charSnapshot();
    const dPham={};
    const keys=new Set([...Object.keys(base.bagByPham||{}),...Object.keys(now.bagByPham||{})]);
    for(const k of keys){
      const d=(now.bagByPham[k]||0)-(base.bagByPham[k]||0);
      if(d)dPham[k]=d;
    }
    const acc=this.gainsAcc||{};
    const pair=(key, net)=>{
      const a=acc[key]||{};
      return{net, plus:a.plus??Math.max(0,net), minus:a.minus??Math.max(0,-net)};
    };
    const chi={};
    for(const k of this.STAT_KEYS){
      const b=Number(base.chiSo?.[k]||0), n=Number(now.chiSo?.[k]||0);
      const a=acc.chiSo?.[k]||{};
      const net=n-b;
      chi[k]={net, plus:a.plus??Math.max(0,net), minus:a.minus??Math.max(0,-net)};
    }
    return{
      linhThach:pair('linhThach', now.linhThach-base.linhThach),
      tuVi:(()=>{const a=acc.tuVi||{plus:0,minus:0};return{net:a.plus-a.minus,plus:a.plus,minus:a.minus}})(),
      canhGioi:pair('canhGioi', now.canhGioi-base.canhGioi),
      lichLuyen:pair('lichLuyen', (now.lichLuyen||0)-(base.lichLuyen||0)),
      bagTotal:now.bagTotal-base.bagTotal,
      bagByPham:dPham,
      chiSo:chi,
      now,base
    };
  },
  trackGains(){
    if(!this.gainsBase){
      try{this.gainsBase=this.charSnapshot();this.gainsPrev=this.gainsBase}catch{return}
    }
    const keys=this.STAT_KEYS||['than_thuc','ngo_tinh','khi_van','than_phap','can_cot','dao_tam','tam_ma'];
    const now=this.charSnapshot();
    const prev=this.gainsPrev||this.gainsBase;
    if(!this.gainsAcc){
      this.gainsAcc={
        linhThach:{plus:0,minus:0},tuVi:{plus:0,minus:0},lichLuyen:{plus:0,minus:0},canhGioi:{plus:0,minus:0},
        chiSo:Object.fromEntries(keys.map(k=>[k,{plus:0,minus:0}]))
      };
    }
    const acc=this.gainsAcc;
    if(!acc.chiSo)acc.chiSo={};
    const bump=(bucket, before, after)=>{
      if(!bucket)return;
      const d=Number(after||0)-Number(before||0);
      if(d>0)bucket.plus+=d;
      else if(d<0)bucket.minus+=-d;
    };
    bump(acc.linhThach, prev.linhThach, now.linhThach);
    if(!acc.lichLuyen)acc.lichLuyen={plus:0,minus:0};
    bump(acc.lichLuyen, prev.lichLuyen??now.lichLuyen, now.lichLuyen);
    // Tu vi: cộng dồn theo phiên. Lên tiểu/đại cảnh giới thì tu vi về 0 → không tính là mất, phần mới có sau khi lên tính là nhận.
    if(now.canhGioi>prev.canhGioi||(now.canhGioi===prev.canhGioi&&now.tieu>prev.tieu)){
      acc.tuVi.plus+=Math.max(0,Number(now.tuViTong)||0);
    }else if(now.canhGioi<prev.canhGioi||now.tieu<prev.tieu){
      // tụt cảnh giới: không suy ra được mất bao nhiêu, bỏ qua nhịp này
    }else bump(acc.tuVi, prev.tuViTong??prev.tuVi, now.tuViTong??now.tuVi);
    bump(acc.canhGioi, prev.canhGioi, now.canhGioi);
    for(const k of keys){
      if(!acc.chiSo[k])acc.chiSo[k]={plus:0,minus:0};
      bump(acc.chiSo[k], Number(prev.chiSo?.[k]||0), Number(now.chiSo?.[k]||0));
    }
    this.gainsPrev=now;
  },
  gainsHtml(){
    const d=this.gainsDelta();
    if(!d)return '<div class="sub">Chưa chạy auto — chưa có thống kê nhận.</div>';
    const cell=(n)=>{const x=Number(n)||0;return (x>0?'+':'')+F(x)};
    const pair=p=>{
      if(p&&typeof p==='object')return p;
      const n=Number(p)||0;return{plus:Math.max(0,n),minus:Math.max(0,-n),net:n};
    };
    const row3=(label,p)=>{
      const x=pair(p);
      return `<div class="af-row3"><span>${E(label)}</span><span class="pos">${cell(x.plus)}</span><span class="neg">${x.minus?('-'+F(x.minus)):'0'}</span><span class="net">${cell(x.net)}</span></div>`;
    };
    const pham=Object.keys(d.bagByPham||{}).sort((a,b)=>Number(a)-Number(b)).map(p=>{
      const ten=this.PHAM_TEN[Number(p)]||('Phẩm '+p);
      const v=d.bagByPham[p];
      return `<div class="af-row"><span>${E(ten)}</span><span class="net">${cell(v)}</span></div>`;
    }).join('')||'<div class="sub">Không đổi</div>';
    return `<div class="af-sec">Tài nguyên</div>
      <div class="af-row3 head"><span></span><span>+</span><span>−</span><span>Thực</span></div>
      ${row3('Tu vi', d.tuVi)}
      ${row3('Linh thạch', d.linhThach)}
      ${row3('Lịch luyện', d.lichLuyen)}
      <div class="af-sec">Chỉ số</div>
      <div class="af-row3 head"><span></span><span>+</span><span>−</span><span>Thực</span></div>
      ${this.STAT_KEYS.map(k=>row3(this.STAT_LABELS[k]||k, d.chiSo?.[k])).join('')}
      <div class="af-sec">Vật phẩm (theo phẩm)</div>
      ${pham}
      <div class="sub" style="margin-top:6px">Năm ${F(d.base.nam)} → ${F(d.now.nam)}</div>`;
  },

  richSnap(){
    const r=run(),a=r.active;
    let view=null,noi=null,block=null;
    try{view=typeof g.encounterView==='function'?g.encounterView():null}catch{}
    try{noi=typeof g.noiView==='function'?g.noiView():null}catch{}
    try{block=typeof g.targetHuntBlock==='function'?g.targetHuntBlock():null}catch{}
    const defInfo=id=>{try{const d=this.encDef(id);if(!d)return null;const tg=d.tags||{};return{kind:d.kind||null,nhom:d.nhom||null,tc:tg.tinh_chat||null,ten:T(d.ten||''),lamMoi:d.lam_moi||null,hoiChieu:limitsOf(d.limits).cd??null}}catch{return null}};
    const acts=A(noi?.hoatDong).map(x=>{
      let farm=null,nonFarm=null;
      try{farm=this.isFarmPlaceAct(x);nonFarm=this.isNonFarmEnc(x.id)}catch{}
      return{id:x.id,loai:x.loai,ten:T(x.ten||''),locked:x.lockedReason||null,an:!!x.an,theCuc:x.theCuc||x.tenTheCuc||null,group:x.group||null,note:x.note||null,farm,nonFarm,def:defInfo(x.id)};
    }).slice(0,30);
    const choices=A(view?.choices).map(c=>{
      let sp=null;try{const q=this.choiceSpendsResource(c);sp=q.spends?{lt:q.linhThach,ch:q.congHien,tho:q.thoNguyen||0,txt:q.textHint}:null}catch{}
      return{
        index:c.index,text:this.stripText(c.text).slice(0,120),
        risk:c.risk?.level||null,riskRaw:c.risk&&typeof c.risk==='object'?c.risk:null,chance:c.chance,thoat:!!c.thoat,available:c.available!==false,
        phucHet:!!c.phucHet,vat:A(c.vat).slice(0,4),lock:c.lockedReason||c.khoa||null,spends:sp
      };
    }).slice(0,20);
    let life=null;try{life=this.lifeLeft()}catch{}
    return{
      nam:r.nam,viTri:r.viTri,oNoi:r.oNoi||null,
      thuongThe:Number(r.nhanVat?.thuongThe||0),
      canhGioi:Number(r.nhanVat?.canhGioi||0),
      linhThach:Number(r.nhanVat?.linhThach||0),
      lichLuyen:this.llInfo(r.nhanVat||{}).cur,
      tuVi:Number(r.nhanVat?.tuVi||0),tieu:Number(r.nhanVat?.tieuCanhGioi||0),tuViCum:this.tuViCum(r.nhanVat||{}),
      active:a?{id:a.id,slot:a.slot,done:!!a.done,waiting:a.waiting?.kind||null}:null,
      encKind:view?.kind||(this.encDef?this.encDef(a?.id)?.kind:null)||null,
      huntBlock:block?String(block):null,
      sanYeuLeft:this.sanYeuLeft?this.sanYeuLeft(r.viTri):null,
      noiActs:acts,
      noiMeta:noi?{ten:T(noi.ten||''),loai:noi.loai||null,trangThai:A(noi.trangThai).map(x=>this.stripText(x)).slice(0,6),suKienConNam:noi.suKienConNam??null,theCuc:A(noi.theCuc).slice(0,4)}:null,
      activeDef:a?defInfo(a.id):null,
      lifeLeft:life,tuoi:r.nhanVat?.tuoi??null,
      choices,
      gains:this.gainsDelta()
    };
  },
  dumpState(tag){
    const r=run(),a=r.active;
    let view=null,viewErr=null;
    try{view=typeof g.encounterView==='function'?g.encounterView():null}catch(e){viewErr=String(e.message||e)}
    const st={
      tag,nam:r.nam,viTri:r.viTri,ketThuc:!!r.ketThuc,
      thuongThe:Number(r.nhanVat?.thuongThe||0),
      active:a?{id:a.id,slot:a.slot,done:!!a.done,waiting:a.waiting?.kind||null,scene:a.scene||null}:null,
      truyDuoi:r.truyDuoi?{ten:r.truyDuoi.ten,den:r.truyDuoi.den}:null,
      viewErr,viewChoices:A(view?.choices).map(c=>({index:c.index,available:c.available,chance:c.chance,text:String(c.text||'').slice(0,60),thoat:!!c.thoat,risk:c.risk?.level||null})),
      targets:this.targets().slice(0,12).map(t=>({slot:t.slot,enc:t.enc,travel:t.travel,left:t.left,mode:t.mode})),
      nodeSample:this.nodeEncounterSample(20),
      healPick:this.pickHealItem(),
      opts:{...this.opts},stats:{...this.stats},stepN:this.stepN,running:this.running,paused:this.paused,
      gains:this.gainsDelta(),gainsBase:this.gainsBase||null
    };
    this.push('STATE '+tag,'dbg',st);
    return st;
  },
  recSnap(){
    const r=run(),a=r.active;
    let view=null,noi=null,hunts=null,block=null,pursuit=null,xutri=null,placeInfo=null;
    try{view=typeof g.encounterView==='function'?g.encounterView():null}catch{}
    try{noi=typeof g.noiView==='function'?g.noiView():null}catch{}
    try{hunts=typeof g.huntTargets==='function'?g.huntTargets():null}catch{}
    try{block=typeof g.targetHuntBlock==='function'?g.targetHuntBlock():null}catch{}
    try{pursuit=typeof g.pursuitOptions==='function'?g.pursuitOptions():null}catch{}
    try{xutri=typeof g.cachXuTri==='function'?g.cachXuTri():null}catch{}
    try{placeInfo=typeof g.placeInfo==='function'?g.placeInfo():null}catch{}
    const node=r.nodes?.[r.viTri];
    const bag=A(r.nhanVat?.tui||r.tui);
    const healIds=['item.hoi_xuan_dan','item.kim_sang_duoc','item.sinh_co_dan','item.tai_tao_dan','item.bat_tu_dan'];
    const healBag=bag.filter(it=>{
      const id=String(it?.id||it||'');
      return healIds.some(h=>id.startsWith(h))||/hoi_xuan|kim_sang|sinh_co|tai_tao|bat_tu|tri_thuong|hoi_mau/i.test(id);
    }).map(it=>({id:it.id||it,so:it.so||it.qty||1})).slice(0,12);
    // Node gần (map encounters) — chỉ id
    const nearNodes=[];
    try{
      const nodes=r.nodes||{};
      for(const [slot,n] of Object.entries(nodes)){
        if(!n||!n.encounter)continue;
        const m=milesTo(slot);
        if(N(m)&&m<=30)nearNodes.push({slot,enc:n.encounter,miles:m});
      }
      nearNodes.sort((a,b)=>(a.miles||9)-(b.miles||9));
    }catch{}
    return {
      nam:r.nam,
      viTri:r.viTri,
      oNoi:r.oNoi||null,
      thuongThe:Number(r.nhanVat?.thuongThe||0),
      canhGioi:r.nhanVat?.canhGioi??null,
      active:a?{
        id:a.id,slot:a.slot,done:!!a.done,
        waiting:a.waiting?.kind||null,
        waitingData:a.waiting?.data?JSON.parse(JSON.stringify(a.waiting.data,(k,v)=>typeof v==='function'?undefined:v)):null
      }:null,
      tran:r.tran?{
        ketThuc:!!r.tran.ketThuc,
        ketQua:typeof r.tran.ketThuc==='string'?r.tran.ketThuc:null,
        phe:r.tran.phe||null,
        luot:r.tran.luot??null,
        daGiaoChien:r.tran.daGiaoChien??null,
        hiep:r.tran.hiep??null,
        ta:r.tran.ta?{kh:Math.round(r.tran.ta.khiHuyet||0),khMax:Math.round(r.tran.ta.khiHuyetToiDa||0),ll:r.tran.ta.linhLuc??null,llTurn:r.tran.ta.linhLucMoiLuot??null,ddt:!!r.tran.ta.daDanhThuong,hoi:r.tran.ta.hoi||null,
          chieu:A(r.tran.ta.chieu).map(c=>({id:c.id,ten:c.ten,dang:c.dang,phi:c.phi,hoi:c.hoi,uy:c.uy}))}:null,
        dich:A(r.tran.dich).slice(0,4).map(d=>({id:d.id,ten:d.ten,kh:Math.round(d.khiHuyet||0),khMax:Math.round(d.khiHuyetToiDa||0),muc:d.muc||null}))
      }:null,
      bienCo:r.bienCo?{encounter:r.bienCo.encounter||r.bienCo.id||true,slot:r.bienCo.slot||null}:null,
      thongBao:r.thongBao?{text:String(r.thongBao.text||r.thongBao||'').slice(0,120)}:null,
      thongBaoDai:!!r.thongBaoDai,
      nodeEnc:node?.encounter||null,
      sanYeuLeft:this.sanYeuLeft(r.viTri),
      sanYeuRaw:r.sanYeu?.[r.viTri]??null,
      huntBlock:block?String(block):null,
      huntTargets:A(hunts).slice(0,15).map(h=>({
        id:h.id||h.enemyId||h.beastId||null,
        ten:T(h.ten||h.name||''),
        risk:h.risk?.level||h.nguyHiem||null
      })),
      noiActs:A(noi?.hoatDong).map(x=>({
        id:x.id,loai:x.loai,ten:T(x.ten||''),locked:x.lockedReason||null
      })).slice(0,40),
      placeTabs:A(noi?.tabs||noi?.tab).slice(0,10),
      placeBeasts:A(placeInfo?.beasts||placeInfo?.yeuThu).slice(0,10).map(b=>({id:b.id||b,ten:T(b.ten||'')})),
      choices:A(view?.choices).map(c=>({
        index:c.index,
        text:String(c.text||'').slice(0,100),
        chance:c.chance,
        risk:c.risk?.level||null,
        thoat:!!c.thoat,
        available:c.available!==false,
        effect:c.effect||null
      })).slice(0,25),
      pursuit:A(pursuit).map(p=>({id:p.id||p.value||p,text:T(p.ten||p.text||p)})).slice(0,8),
      xuTriOpts:A(xutri).map(x=>({id:x.id||x.value||x,text:T(x.ten||x.text||x)})).slice(0,8),
      healBag:healBag,
      nearNodes:nearNodes.slice(0,12)
    };
  },
  recSerialize(args){
    try{
      return JSON.parse(JSON.stringify(args,(k,v)=>{
        if(typeof v==='function')return undefined;
        if(typeof v==='bigint')return Number(v);
        if(v&&typeof v==='object'){
          // cắt object quá sâu
        }
        return v;
      }));
    }catch{
      try{return args.map(a=>{try{return typeof a==='object'?JSON.stringify(a).slice(0,200):a}catch{return String(a)}})}catch{return [String(args)]}
    }
  },
  recPush(kind,detail,extra){
    if(!this.rec.on)return;
    const ev={
      t:new Date().toISOString(),
      tShow:new Date().toLocaleTimeString('vi-VN',{hour12:false}),
      kind,
      detail:detail===undefined?null:detail,
      extra:extra||null,
      snap:this.recSnap()
    };
    this.rec.events.push(ev);
    if(this.rec.events.length>2000)this.rec.events.splice(0,this.rec.events.length-2000);
    try{console.log('[AF-REC]',kind,detail)}catch{}
    this.refreshRecOnly();
  },
  refreshRecOnly(){
    if(!ui.isOpen||ui.tab!=='auto')return;
    const el=$(body,'#af-rec-log');if(!el)return;
    const n=this.rec.events.length;
    el.innerHTML=(this.rec.on?`<div class="sub g">Đang ghi · ${n} sự kiện</div>`:`<div class="sub">Đã ghi ${n} sự kiện</div>`)+
      this.rec.events.slice().reverse().slice(0,50).map(x=>{
        let d='';
        try{d=typeof x.detail==='string'?x.detail:JSON.stringify(x.detail??'').slice(0,140)}catch{d=''}
        return `<div class="sub">[${E(x.tShow)}] <b>${E(x.kind)}</b> ${E(d)}</div>`;
      }).join('');
  },
  startRecord(){
    if(this.rec.on)return;
    this.rec.on=true;
    this.rec.events=[];
    this.rec.lastSnap=this.recSnap();
    this.recPush('record_start','Bắt đầu ghi — thao tác trên game như bình thường; mọi API + đổi state sẽ được lưu');
    // Hook rộng các API game (act + đọc liên quan farm)
    const names=[
      'travelTo','enterNode','chooseActivity','leavePlace','reopenPlace','doAction','choose',
      'xuTri','choosePursuit','closeEncounter','resume','tocChienTran','hanhDongTran','xongTran',
      'useItem','targetedHunt','turnOnPursuer','dongThongBao','closeLongNotice','ngoiDoi','beQuan',
      'luyenChe','dotPha','nhapDinh','xungKich'
    ];
    this.rec.hooks=this.rec.hooks||{};
    for(const name of names){
      if(typeof g[name]!=='function')continue;
      if(this.rec.hooks[name])continue;
      const orig=g[name].bind(g);
      this.rec.hooks[name]=orig;
      g[name]=(...args)=>{
        let ret,err;
        const ser=this.recSerialize(args);
        try{ret=orig(...args)}catch(e){err=String(e&&e.message||e);try{this.recPush('api:'+name+':err',{args:ser,error:err})}catch{}throw e}
        try{this.recPush('api:'+name,{args:ser,ret:ret===undefined?null:(typeof ret==='object'?this.recSerialize(ret):ret)})}catch{}
        return ret;
      };
    }
    // Hook g.act nếu có — bắt mọi action nội bộ
    if(typeof g.act==='function'&&!this.rec.hooks.act){
      const origAct=g.act.bind(g);
      this.rec.hooks.act=origAct;
      g.act=(fn,label)=>{
        try{this.recPush('api:act',{label:label||null,fn:String(fn).slice(0,80)})}catch{}
        return origAct(fn,label);
      };
    }
    // Subscribe state — diff đầy đủ hơn
    try{
      this.rec.unsub=g.store?.subscribe?.(()=>{
        if(!this.rec.on)return;
        const cur=this.recSnap();
        const prev=this.rec.lastSnap||{};
        const diffs=[];
        const keys=['viTri','oNoi','thuongThe','nodeEnc','sanYeuLeft','huntBlock','thongBaoDai'];
        for(const k of keys){
          const a=prev[k],b=cur[k];
          if(JSON.stringify(a)!==JSON.stringify(b))diffs.push([k,a,b]);
        }
        if((prev.active?.id||null)!==(cur.active?.id||null)||(prev.active?.waiting||null)!==(cur.active?.waiting||null)||(prev.active?.done||null)!==(cur.active?.done||null))
          diffs.push(['active',prev.active||null,cur.active||null]);
        if(JSON.stringify(prev.tran)!==JSON.stringify(cur.tran))diffs.push(['tran',prev.tran||null,cur.tran||null]);
        if(JSON.stringify(prev.bienCo)!==JSON.stringify(cur.bienCo))diffs.push(['bienCo',prev.bienCo||null,cur.bienCo||null]);
        if(JSON.stringify(prev.thongBao)!==JSON.stringify(cur.thongBao))diffs.push(['thongBao',prev.thongBao||null,cur.thongBao||null]);
        // noiActs id list đổi
        const pa=A(prev.noiActs).map(x=>x.id).join(','),ca=A(cur.noiActs).map(x=>x.id).join(',');
        if(pa!==ca)diffs.push(['noiActs',A(prev.noiActs).map(x=>x.id),A(cur.noiActs).map(x=>x.id)]);
        // choices text
        const pc=A(prev.choices).map(c=>c.index+':'+c.text).join('|'),cc=A(cur.choices).map(c=>c.index+':'+c.text).join('|');
        if(pc!==cc)diffs.push(['choices',A(prev.choices),A(cur.choices)]);
        if(diffs.length)this.recPush('state',diffs);
        this.rec.lastSnap=cur;
      });
    }catch(e){this.recPush('warn','subscribe: '+(e.message||e))}
    toast('Đang ghi đầy đủ thao tác game — xong bấm Dừng ghi + Xuất ghi','ok',4500);
    this.push('Ghi hành động: BẬT (full)','ok');
    if(ui.isOpen&&ui.tab==='auto')VIEWS.auto();
  },
  stopRecord(){
    if(!this.rec.on&&!this.rec.hooks)return;
    const n=this.rec.events.length;
    this.rec.events.push({
      t:new Date().toISOString(),
      tShow:new Date().toLocaleTimeString('vi-VN',{hour12:false}),
      kind:'record_stop',detail:'Dừng ghi · '+n+' sự kiện',snap:this.recSnap(),extra:null
    });
    this.rec.on=false;
    if(this.rec.hooks){
      for(const [name,orig] of Object.entries(this.rec.hooks)){
        try{g[name]=orig}catch{}
      }
      this.rec.hooks=null;
    }
    try{this.rec.unsub?.()}catch{}
    this.rec.unsub=null;
    toast('Đã dừng ghi ('+this.rec.events.length+' sự kiện). Bấm Xuất ghi để tải file.','ok',4000);
    this.push('Ghi hành động: TẮT · '+this.rec.events.length+' events','ok');
    if(ui.isOpen&&ui.tab==='auto')VIEWS.auto();
  },
  exportRecord(){
    // Tóm tắt để inspect nhanh
    const apis={},acts={},slots={},choices=[];
    for(const e of this.rec.events){
      if(String(e.kind).startsWith('api:')){
        const k=e.kind;
        apis[k]=(apis[k]||0)+1;
        const args=e.detail?.args;
        if(k==='api:chooseActivity'&&args?.[0])acts[args[0]]=(acts[args[0]]||0)+1;
        if(k==='api:enterNode'&&args?.[0])slots[args[0]]=(slots[args[0]]||0)+1;
        if(k==='api:choose'){
          const idx=args?.[0];
          const ch=A(e.snap?.choices).find(c=>c.index===idx);
          choices.push({idx,text:ch?.text||null,risk:ch?.risk||null,active:e.snap?.active?.id||null,viTri:e.snap?.viTri});
        }
      }
    }
    const payload={
      build:BUILD,
      at:new Date().toISOString(),
      kind:'autofarm-action-record',
      note:'Full record: mọi API game + diff state (noiActs, choices, combat, bag thuốc…)',
      count:this.rec.events.length,
      summary:{
        apiCounts:apis,
        chooseActivityCounts:acts,
        enterNodeCounts:slots,
        chooses:choices.slice(0,80)
      },
      endSnap:this.recSnap(),
      events:this.rec.events
    };
    const text=JSON.stringify(payload,null,2);
    try{
      const blob=new Blob([text],{type:'application/json'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download=`autofarm-record-${Date.now()}.json`;
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),20_000);
    }catch{}
    try{navigator.clipboard?.writeText?.(text)}catch{}
    toast('Đã tải + copy bản ghi ('+this.rec.events.length+' sự kiện)','ok',3500);
    this.push('Xuất bản ghi hành động ('+this.rec.events.length+')','ok');
  },
  exportLog(){
    const payload={
      build:BUILD,
      at:new Date().toISOString(),
      note:'Log auto đầy đủ: mỗi dòng có snap (noiActs, choices+risk, active, sanYeuLeft, gains). Dòng "pick →" có dec (mọi lựa chọn: ev, thành phần, rủi ro, lý do bị loại, điểm); dòng "kết quả" ghi thay đổi LT/tu vi/thương/tâm ma/năm/vật phẩm sau sự kiện',
      state:this.dumpState('export'),
      gains:this.gainsDelta(),
      gainsBase:this.gainsBase||null,
      log:this.log,
      record:this.rec.events.slice(-200)
    };
    const text=JSON.stringify(payload,null,2);
    try{
      const blob=new Blob([text],{type:'application/json'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download=`autofarm-log-${Date.now()}.json`;
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),20_000);
    }catch{}
    try{navigator.clipboard?.writeText?.(text)}catch{}
    toast('Đã tải + copy log AutoFarm','ok',3200);
    this.push('Đã export log ('+this.log.length+' dòng)');
  },
  refreshLogOnly(){
    if(!ui.isOpen||ui.tab!=='auto')return;
    const el=$(body,'#af-log');if(!el)return;
    const sm=$(body,'#sl-msg');if(sm&&this._sellMsg&&sm.textContent!==this._sellMsg)sm.textContent=this._sellMsg;
    const sig=this.log.length+'|'+(this.log[this.log.length-1]?.t||'');
    if(el._sig===sig&&el.firstChild){const st0=$(body,'#af-stats');if(st0)st0.textContent=`OK ${this.stats.ok} · bỏ ${this.stats.skip} · lỗi ${this.stats.err} · chữa ${this.stats.heal||0}${this.running?(this.paused?' · TẠM DỪNG':' · ĐANG CHẠY'):''}`;return}
    el._sig=sig;
    const h0=el.offsetHeight,above=el.getBoundingClientRect().bottom<body.getBoundingClientRect().top+4,k0=body.scrollTop;
    el.innerHTML=this.log.slice().reverse().map(x=>{
      const k=x.kind||'';
      const cls=k==='err'?' r':k==='ok'?' g':k==='dbg'?'':'';
      const t=x.tShow||x.t||'';
      return `<div class="sub${cls}">[${E(t)}]${k?` <b>${E(k)}</b>`:''} ${E(x.msg)}</div>`;
    }).join('')||'<div class="sub">Chưa có nhật ký.</div>';
    if(above){const dh=el.offsetHeight-h0;if(dh)body.scrollTop=k0+dh}
    const st=$(body,'#af-stats');
    if(st)st.textContent=`OK ${this.stats.ok} · bỏ ${this.stats.skip} · lỗi ${this.stats.err} · chữa ${this.stats.heal||0}${this.running?(this.paused?' · TẠM DỪNG':' · ĐANG CHẠY'):''}`;
    this.syncGainsBar?.();
  },

  /* ── Thương thế & chữa trị ── */
  /* ── Ngân sách thọ nguyên: mỗi bước đi tốn năm; cạn thọ = hết kiếp ── */
  lifeLeft(){
    try{
      const nv=me();
      const k=window.tuTien?.core?.['character/character'];
      let life=null;
      if(k&&typeof k.thoNguyenToiDa==='function')life=k.thoNguyenToiDa(nv);
      else if(N(nv.thoNguyenToiDa))life=+nv.thoNguyenToiDa;
      if(!N(life)||!N(nv.tuoi))return null;
      return life-nv.tuoi;
    }catch{return null}
  },
  avoidList(){
    return String(this.opts.avoidBeasts||'').split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
  },
  minLife(){return Math.max(0,Number(this.opts.minLifeYears)||0)},
  /* Đi quãng travel (năm) có còn đủ thọ dự phòng không */
  affordable(travel){
    const lf=this.lifeLeft();
    if(lf==null)return true;
    return lf-(N(travel)?+travel:0)>this.minLife();
  },
  /* Có thể săn yêu thật tại ô này không (thành/thôn mặc định báo 3 lượt nhưng KHÔNG có act săn) */
  canHuntHere(slot){
    slot=slot||run().viTri;
    if(this.sanYeuLeft(slot)<=0)return false;
    const b=slot===run().viTri?this.huntBlockedHere():null;
    if(b&&/săn cạn|hoang dã|lần theo dấu/i.test(String(b)))return false;
    if(this.isNoiChon(slot)||placeDef(slot)){
      return slot===run().viTri&&this.inPlace()&&!!this.placeActs().find(a=>a&&a.id==='ev.san_yeu'&&!a.lockedReason);
    }
    return true;
  },
  /* Ở lại săn nốt, có giới hạn thử để không đứng yên vô hạn */
  tryStayHunt(here,left){
    const key=here+'|'+left+'|'+nowYear().toFixed(3);
    if(this._stayKey===key){
      if(++this._stayN>=4){
        this._stayKey=null;this._stayN=0;
        this.push('Săn tại chỗ không tiến triển → bỏ ô '+here,'dbg');
        this.banSlot(here,this.huntRecoveryYears());
        return false;
      }
    }else{this._stayKey=key;this._stayN=0}
    try{g.reopenPlace?.()}catch{}
    try{
      if(!run().active){g.chooseActivity?.('ev.san_yeu');this._lastEncAtPlace='ev.san_yeu';this._doneHere=true;this._pendingNode={slot:here,enc:'ev.san_yeu',at:Date.now()}}
    }catch(e){this.push('stay hunt: '+(e.message||e),'dbg')}
    this.push('Ở lại săn nốt · còn '+left,'dbg');
    return true;
  },
  injuryLevel(){return Math.max(0,Math.min(3,Number(me().thuongThe||0)))},
  injuryName(lv){return ['Lành lặn','Thương nhẹ','Thương nặng','Trọng thương'][Math.max(0,Math.min(3,lv|0))]||'?'},
  itemHealPower(it){
    if(!it)return 0;
    let t=0;
    for(const e of A(it.dung)){
      if(typeof e?.thuong_the==='number')return 0;
      if(typeof e?.heal==='number')t+=e.heal;
    }
    return t;
  },
  healTooWeakSafe(nv,it){
    if(!it)return true;
    try{
      const core=window.tuTien?.core||{};
      const fn=core['kernel/effects']?.healTooWeak||core['index']?.healTooWeak;
      if(typeof fn==='function')return !!fn(nv,it);
    }catch{}
    const slack=Number(it.canh_gioi);
    return Number.isFinite(slack)&&nv.canhGioi>slack+1;
  },
  pickHealItem(){
    const nv=me(),need=this.injuryLevel();
    if(need<=0)return null;
    /* Ưu tiên hàm chọn đan của chính game (core/character/heal_item): đã tính sẵn cảnh giới đan, đan vô dụng, rẻ nhất đủ chữa */
    try{
      const hi=window.tuTien?.core?.['character/heal_item'];
      if(hi&&typeof hi.pickHealItem==='function'){
        const p=hi.pickHealItem(nv,C.items,'cheapest',run().flags||nv.flags||{});
        if(p&&p.id&&(nv.tuiDo?.[p.id]||0)>0&&!this.healTooWeakSafe(nv,C.items?.get?.(p.id))){
          const it=C.items?.get?.(p.id);
          return{id:p.id,heal:Number(p.heal)||1,gia:Number(it?.gia||0),ten:T(it?.ten||p.id)};
        }
      }
    }catch{}
    const bag=nv.tuiDo||{};
    const cand=[];
    for(const [id,qty] of Object.entries(bag)){
      if(!(qty>0))continue;
      const it=C.items?.get?.(id);
      const heal=this.itemHealPower(it);
      if(heal<=0)continue;
      // Đan yếu hơn cảnh giới (kể cả luật đạo lộ, vd. Nghịch Thiên cần đan cao hơn một bậc) — dùng đúng hàm của game
      if(this.healTooWeakSafe(nv,it))continue;
      cand.push({id,heal,gia:Number(it.gia||0),ten:it.ten||id});
    }
    if(!cand.length)return null;
    // Ưu tiên đủ chữa hết, rẻ nhất; không đủ thì heal cao nhất
    const full=cand.filter(x=>x.heal>=need).sort((a,b)=>a.gia-b.gia||a.id.localeCompare(b.id));
    if(full.length)return full[0];
    return cand.sort((a,b)=>b.heal-a.heal||a.gia-b.gia)[0];
  },
  tryHeal(reason){
    if(!this.opts.autoHeal)return 'off';
    const lv=this.injuryLevel();
    const min=Math.max(1,Number(this.opts.healMinLevel||1));
    if(lv<min)return 'ok';
    if(run().active||run().tran||run().bienCo)return 'busy';
    const pick=this.pickHealItem();
    if(!pick&&this.opts.bqHeal&&lv>=Math.max(1,Number(this.opts.bqMinLevel||2))){
      const r=this.retreatHeal();
      if(r==='healed')return 'healed';
      if(r==='partial')return 'partial';
    }
    if(!pick){
      if(!this._noHealAt||Date.now()-this._noHealAt>120000){this._noHealAt=Date.now();this.push(`Thương thế: ${this.injuryName(lv)} — túi không có đan chữa dùng được`,lv>=2?'err':'dbg',{reason})}
      if(this.opts.pauseIfNoHeal&&lv>=2){
        this.paused=true;this.syncFab();
        toast('Auto tạm dừng: bị '+this.injuryName(lv)+' mà không có thuốc','',4000);
        return 'no-item-pause';
      }
      return 'no-item';
    }
    try{
      if(typeof g.useItem!=='function')throw new Error('Không có useItem');
      g.useItem(pick.id);
      this.stats.heal=(this.stats.heal||0)+1;
      const after=this.injuryLevel();
      this.push(`Chữa thương: ${pick.ten} (−${pick.heal}) · còn ${this.injuryName(after)}`,'ok',{reason,before:lv,after});
      return after>0?'partial':'healed';
    }catch(e){
      this.push('useItem chữa lỗi: '+(e.message||e),'err');
      return 'err';
    }
  },
  /* ── Bế quan dưỡng thương: hết thuốc thì ngồi đúng số năm để thương thế lành hẳn (bế quan lành nhanh ×1,5, lại còn được tu vi) ── */
  retreatHeal(){
    const lv=this.injuryLevel();if(lv<=0)return 'ok';
    if(this.busy())return 'busy';
    try{
      const K=window.tuTien?.core?.['kernel/time'];
      const need=Number(K?.namLanhHet?.(me()));
      if(!(need>0))return 'ok';
      const years=Math.max(1/12,need/1.5+0.03);
      if(typeof g.chuanBiBeQuan!=='function'||typeof g.beQuan!=='function'||typeof g.nhapDinh!=='function')throw new Error('Game không có API bế quan');
      const q=g.chuanBiBeQuan({nam:years,dan:[]}),cb=q?.cb;
      if(!cb)throw new Error('Không đọc được điều kiện bế quan');
      if(cb.chan){this.noteOnce('bqchan',`Bế quan dưỡng thương bị chặn ở đây: ${this.stripText(cb.chan)}`);return 'blocked'}
      const life=this.lifeLeft?.();
      if(N(life)&&years>=life-this.minLife()){this.noteOnce('bqlife','Không bế quan dưỡng thương: thọ còn quá ít');return 'blocked'}
      const y=Math.min(years,Number(cb.namToiDa)||years);
      const rent=Number(cb.rentPerYear||0)*y;
      if(rent>Number(me().linhThach||0)){this.noteOnce('bqrent','Không đủ linh thạch trả chỗ ngồi bế quan');return 'blocked'}
      g.beQuan();
      if(run().active?.id!=='ev.be_quan')throw new Error('Không mở được bế quan');
      g.choose(0);
      if(run().active?.waiting?.kind!=='be_quan'){try{g.closeEncounter?.()}catch{}throw new Error('Không vào được bảng nhập định')}
      const before=this.injuryName(lv),nam0=nowYear();
      g.nhapDinh({nam:y,dan:[]});
      try{if(run().active?.waiting?.kind==='be_quan')g.nhapDinh(null)}catch{}
      const after=this.injuryLevel();
      this.stats.bq=(this.stats.bq||0)+1;
      this.push(`Bế quan dưỡng thương ${y.toFixed(2)} năm (${before} → ${this.injuryName(after)}) · +${(nowYear()-nam0).toFixed(2)} năm`,'ok',{need,years:y});
      return after>0?'partial':'healed';
    }catch(e){
      this.push('Bế quan dưỡng thương lỗi: '+(e.message||e),'err');
      try{if(run().active?.id==='ev.be_quan'||run().active?.waiting?.kind==='be_quan')g.closeEncounter?.()}catch{}
      return 'err';
    }
  },
  noteOnce(key,msg){this._noted=this._noted||{};if(this._noted[key]&&Date.now()-this._noted[key]<30000)return;this._noted[key]=Date.now();this.push(msg,'err')},

  /* ── Tự bán đồ: dùng đúng "Bán nhanh" của game (previewBulkSell/shopSellBulk) theo loại + phẩm đã tick ── */
  sellRanges(){const gs=[...new Set(A(this.opts.sell.grades).map(Number).filter(x=>x>=1&&x<=8))].sort((a,b)=>a-b),out=[];for(const x of gs){const l=out[out.length-1];if(l&&l[1]===x-1)l[1]=x;else out.push([x,x])}return out},
  sellFilters(){
    const o=this.opts.sell,kinds=A(o.kinds);if(!kinds.length)return[];
    const hold={};
    if(o.keepHeal){for(const [id,q] of Object.entries(me().tuiDo||{})){if(q>0&&this.itemHealPower(C.items?.get?.(id))>0)hold[id]=q}}
    return this.sellRanges().map(([a,b])=>({kinds:[...kinds],minGrade:a,maxGrade:b,keepEach:Math.max(0,Math.min(99,Math.floor(Number(o.keepEach)||0))),hold,...(o.trade&&o.trade!=='all'?{trade:o.trade}:{})}));
  },
  sellPreview(filters){let q=0,p=0;for(const f of filters){try{const v=g.previewBulkSell(f);q+=v.totalQty||0;p+=v.totalPrice||0}catch{}}return{q,p}},
  bagCount(){return Object.values(me().tuiDo||{}).reduce((x,y)=>x+(y>0?y:0),0)},
  /* Gọi thẳng "Bán nhanh" trong túi đồ của tool (cùng hàm giá IP của game, không cần tiệm/thành thị) */
  sellAnywhere(){
    const o=this.opts.sell;if(!A(o.kinds).length||!A(o.grades).length)return'nofilter';
    if(run().tran)return'busy';
    const r=qsAutoSell({kinds:A(o.kinds),grades:A(o.grades).map(Number),keepEach:0,keepHeal:!!o.keepHeal,isHeal:it=>this.itemHealPower(it)>0});
    if(!r){this._sellMsg='Đang nạp hàm giá của game…';return'wait'}
    if(r.noprice){this._sellMsg='Lỗi: không nạp được hàm giá — '+r.noprice;this.noteOnce('sellnoprice','Tự bán: không nạp được hàm giá của game ('+r.noprice+')');return'err'}
    if(r.err){this.push('Bán nhanh lỗi: '+r.err,'err');return'err'}
    this._sellMsg=r.pcs?`Lần bán gần nhất: ${F(r.pcs)} cái, +${F(r.gold)} linh thạch`:`Chưa có gì để bán (túi ${r.total} loại, ${r.match} khớp loại+phẩm)`;
    if(!r.pcs)return'nothing'
    this._selfLt=(this._selfLt||0)+r.gold;this._soldBag=this._soldBag||{};for(const [i,q] of Object.entries(r.sold||{}))this._soldBag[i]=(this._soldBag[i]||0)+q;this.stats.sell=(this.stats.sell||0)+r.pcs;this.stats.sellGain=(this.stats.sellGain||0)+r.gold;
    this.push(`Bán nhanh: ${F(r.kinds)} món (${F(r.pcs)} cái), +${F(r.gold)} linh thạch`+(r.skipped.length?` · bỏ qua ${r.skipped.length} món không bán được`:''),'ok',{sold:r.pcs,gain:r.gold});
    return'sold';
  },
  sellDue(){
    const o=this.opts.sell;if(!o.on||!A(o.kinds).length||!A(o.grades).length)return false;
    if(this._sellAt&&Date.now()<this._sellAt)return false;
    const stacks=Object.values(me().tuiDo||{}).filter(q=>q>0).length;
    return stacks>=Math.max(1,Number(o.minStacks)||60)||Object.keys(me().choCat||{}).length>0;
  },
  /* Mỗi nhịp rảnh: tới hạn thì Bán nhanh ngay trong túi */
  sellStep(){
    if(!this.running||this.paused)return false;
    if(!this.sellDue())return false;
    const d=this.sellAnywhere();
    if(d==='sold'){this._sellAt=Date.now()+3000;return true}
    if(d==='wait'||d==='busy')return false;
    this._sellAt=Date.now()+(d==='err'?30000:15000);return false;
  },
  ensureHealthy(beforeFight){
    let guard=0;
    while(this.injuryLevel()>=Math.max(1,Number(this.opts.healMinLevel||1))&&guard++<4){
      const st=this.tryHeal(beforeFight?'pre-fight':'tick');
      if(st==='healed'||st==='ok'||st==='off')break;
      if(st==='no-item-pause'||st==='busy'||st==='err'||st==='no-item')return st;
      if(st==='partial')continue;
      break;
    }
    const lv=this.injuryLevel();
    // Trọng thương: không nên đánh tiếp
    if(lv>=3){
      this.push('Trọng thương — tạm dừng để tránh tử vong','err');
      this.paused=true;this.syncFab();
      toast('Auto tạm dừng: Trọng thương','',3500);
      return 'critical';
    }
    // Thương nặng trước trận → cảnh báo, vẫn cho đánh nếu user tắt pause
    if(beforeFight&&lv>=2&&this.opts.pauseIfNoHeal&&!this.pickHealItem()){
      this.push('Thương nặng + hết thuốc — tạm dừng','err');
      this.paused=true;this.syncFab();
      return 'no-item-pause';
    }
    return 'ok';
  },

  /* ── Mục tiêu farm ── */
  nearSlots(){
    const r=run(),here=r.viTri,out=[];
    const R=Number(this.opts.radiusWorld)||55;
    try{
      const slots=A(W.slots);
      for(const s of slots){
        const id=s?.id||s;if(!id)continue;
        let d=NaN;
        try{d=milesTo(id)}catch{}
        if(id===here||(N(d)&&d<=R)||explored(id))out.push(typeof s==='object'?s:{id});
      }
    }catch{
      for(const id of A(r.daKhamPha))out.push({id});
      if(here)out.push({id:here});
    }
    // Ưu tiên đã khám phá + gần
    const uniq=new Map();
    for(const s of out){const id=s?.id||s;if(id)uniq.set(id,s)}
    return [...uniq.values()];
  },
  isNoiChon(slot){
    try{
      if(run().noiChon?.[slot]?.chuNhan)return true;
      const i=info(slot),loai=i?.diaDanh?.loai;
      if(loai&&!/hoang_da|son_thuy|bien|rung/i.test(String(loai))&&placeDef(slot))return true;
    }catch{}
    return false;
  },
  sanYeuLeft(slot){
    try{
      // Game: kp=3, FZ=2; used=cp = max(0, n[0]-(nam-n[1])/FZ); left=max(0,floor(kp-cp))
      // Chưa săn lần nào (row null) → used=0 → còn 3 lần (không phải 0)
      const KP=3,FZ=2;
      const r=run(),row=r.sanYeu?.[slot];
      if(row==null)return KP;
      let used=0;
      if(Array.isArray(row)){
        const c=Number(row[0])||0, y=Number(row[1])||0;
        used=Math.max(0,c-(Number(r.nam||0)-y)/FZ);
      }else if(typeof row==='object'){
        used=Number(row.lan||row[0]||0);
      }else{
        used=Number(row)||0;
      }
      return Math.max(0,Math.floor(KP-used));
    }catch{return 0}
  },
  huntBlockedHere(){
    try{
      if(typeof g.targetHuntBlock==='function'){
        const b=g.targetHuntBlock();
        if(b)return String(b);
      }
    }catch(e){return String(e.message||e)}
    if(this.sanYeuLeft(run().viTri)<=0)return 'Yêu thú quanh đây đã bị săn cạn';
    return null;
  },
  listHuntBeasts(){
    // Ưu tiên API huntTargets (đúng game); fallback placeInfo.beasts
    let list=[];
    try{
      if(typeof g.huntTargets==='function')list=A(g.huntTargets());
    }catch{}
    if(!list.length){
      try{
        const pi=typeof g.placeInfo==='function'?g.placeInfo():null;
        list=A(pi?.beasts);
      }catch{}
    }
    return list.map(b=>({id:b.id||b,ten:b.ten||b.id||b,chance:b.chance,local:b.local,raw:b}));
  },
  encDef(id){
    try{return C.encounters?.get?.(id)||null}catch{return null}
  },
  /* ───────── Nhật ký sự kiện: gặp gì, có lựa chọn nào, vì sao chọn, kết quả ra sao (để sửa lỗi / tối ưu) ───────── */
  jr:{cur:null,list:[],loaded:false,saveT:null,seq:0},
  jrnLoad(){
    if(this.jr.loaded)return;this.jr.loaded=true;
    try{const a=store.get('afJrn',[]);if(Array.isArray(a)){this.jr.list=a.slice(-150);this.jr.seq=Number(this.jr.list[this.jr.list.length-1]?.n||0)}}catch{}
  },
  jrnSave(){
    clearTimeout(this.jr.saveT);
    this.jr.saveT=setTimeout(()=>{try{store.set('afJrn',this.jr.list.slice(-150))}catch{}},1500);
  },
  jrnSnap(){
    try{
      const s=this.charSnapshot(),nv=me()||{};
      return{nam:s.nam,lt:s.linhThach,tv:s.tuViTong,ll:+Number(s.lichLuyen||0).toFixed(1),th:s.thuongThe,cg:s.canhGioi,tieu:s.tieu,chi:s.chiSo,bag:s.bagTotal,tho:Number(nv.thoNguyen??NaN)}
    }catch{return null}
  },
  jrnDelta(a,b){
    if(!a||!b)return null;
    const d={};
    for(const k of ['lt','tv','ll','th','cg','tieu','bag']){const x=Number(b[k])-Number(a[k]);if(Number.isFinite(x)&&Math.abs(x)>1e-9)d[k]=+x.toFixed(2)}
    if(Number.isFinite(a.tho)&&Number.isFinite(b.tho)&&a.tho!==b.tho)d.tho=+(b.tho-a.tho).toFixed(2);
    const nam=Number(b.nam)-Number(a.nam);if(nam>1e-9)d.nam=+nam.toFixed(2);
    for(const k of Object.keys(b.chi||{})){const x=Number(b.chi[k])-Number(a.chi?.[k]||0);if(Math.abs(x)>1e-9)d[k]=+x.toFixed(2)}
    return d;
  },
  jrnTail(a,n=10){
    try{return A(a?.transcript).slice(-n).map(x=>this.stripText(typeof x==='string'?x:(x.text||x.msg||JSON.stringify(x))).trim().slice(0,240)).filter(Boolean)}catch{return[]}
  },
  jrnBegin(a,view){
    const gi=this.groupOf(a.id),def=this.encDef(a.id)||{};
    const sub=AF_SUBS.find(r=>r[1]===gi.k);
    let noi=view?.noi;if(noi&&typeof noi==='object')noi=noi.ten||noi.name||null;
    this.jr.cur={
      n:++this.jr.seq,id:a.id,ten:T(String(def.ten||view?.ten||'')).slice(0,80),kind:def.kind||view?.kind||null,
      nhom:gi.g,sub:gi.k,subLabel:sub?sub[2]:null,tags:def.tags?.tinh_chat||null,cg:def.tags?.canh_gioi||null,
      t:new Date().toISOString(),nam:nowYear(),slot:a.slot||run().viTri||null,noi:noi?String(noi).slice(0,60):null,
      start:this.jrnSnap(),text:this.stripText(view?.text||'').trim().slice(0,600),steps:[]
    };
    return this.jr.cur;
  },
  jrnEnd(reason){
    const cur=this.jr.cur;if(!cur)return;this.jr.cur=null;
    cur.end=this.jrnSnap();cur.d=this.jrnDelta(cur.start,cur.end);cur.te=new Date().toISOString();cur.why=reason||null;
    this.jr.list.push(cur);
    if(this.jr.list.length>400)this.jr.list.shift();
    this.jrnSave();this.refreshJournal();
  },
  /* Gọi mỗi nhịp: encounter đổi / đóng → chốt bản ghi; còn mở → cập nhật kết quả cuối */
  jrnSync(){
    const cur=this.jr.cur;if(!cur)return;
    const a=run().active;
    if(a&&a.id===cur.id){
      if(a.ketQua)cur.ket=String(a.ketQua);
      cur.done=!!a.done;if(run().tran)cur.combat=true;
      cur.tail=this.jrnTail(a);
      return;
    }
    this.jrnEnd(a?'đổi sang '+a.id:'đã đóng');
  },
  jrnStep(view,choices,pick,tag){
    try{
      this.jrnLoad();
      const a=run().active;if(!a)return null;
      if(this.jr.cur&&this.jr.cur.id!==a.id)this.jrnEnd('đổi sang '+a.id);
      const cur=this.jr.cur||this.jrnBegin(a,view);
      const D=this._dec||{drops:[],scores:[],notes:[]};this._dec=null;
      const why={};D.drops.forEach(d=>{(why[d.i]=why[d.i]||[]).push(d.w)});
      const sc={};D.scores.forEach(x=>{sc[x.i]=x});
      const strip=t=>this.stripText(t).trim();
      const opts=A(choices).map(c=>{
        let hz=null,sp=null;
        try{const h=this.choiceHazard(c);hz={};if(h.injury)hz.inj=h.injury;if(h.tamMa)hz.tm=+h.tamMa.toFixed(2);if(h.karma)hz.oan=1;if(h.lose)hz.mat=1;if(h.join)hz.mon=1;if(h.kill)hz.giet=1;if(!Object.keys(hz).length)hz=null}catch{}
        try{const q=this.choiceSpendsResource(c);if(q.spends)sp={lt:q.linhThach||0,ch:q.congHien||0,tho:q.thoNguyen||0,txt:q.textHint?1:0}}catch{}
        const o={i:c.index,tx:strip(c.text).slice(0,110),av:c.available!==false};
        if(c.lockedReason)o.lock=strip(c.lockedReason).slice(0,80);
        const rk=String(c?.risk?.level||c?.risk||'');if(rk)o.rk=rk;
        if(c.chance!=null)o.ch=c.chance;
        if(c.thoat)o.th=1;if(c.phucHet)o.het=1;
        if(hz)o.hz=hz;if(sp)o.sp=sp;
        const x=sc[c.index];if(x){o.sc=x.s;if(x.ev!=null)o.ev=x.ev}
        if(why[c.index])o.why=why[c.index];
        return o;
      });
      const step={
        k:cur.steps.length+1,scene:a.scene||null,tag:tag||null,
        text:cur.steps.length?this.stripText(view?.text||'').trim().slice(0,400):undefined,
        opts,pick:pick?pick.index:null,notes:D.notes.slice(0,8),
        pol:{...this.P()},before:this.jrnSnap(),trLen:A(a.transcript).length
      };
      cur.steps.push(step);
      return step;
    }catch(e){try{console.warn('[AutoFarm] jrnStep',e)}catch{};return null}
  },
  jrnAfter(step){
    if(!step)return;
    try{
      const a=run().active;
      step.out=A(a?.transcript).slice(step.trLen).map(x=>this.stripText(typeof x==='string'?x:(x.text||x.msg||JSON.stringify(x))).trim().slice(0,260)).filter(Boolean).slice(0,10);
      step.d=this.jrnDelta(step.before,this.jrnSnap());
      step.sceneAfter=a?.scene||null;step.waitAfter=a?.waiting?.kind||null;
      if(run().tran)step.combat=true;
      delete step.trLen;
    }catch{}
  },
  jrnSummary(r){
    const last=A(r.steps).slice().reverse().find(x=>x.pick!=null);
    const o=last?A(last.opts).find(x=>x.i===last.pick):null;
    return{pick:o?o.tx:(last?'(không chọn)':'(không có bước)')};
  },
  jrnPayload(){
    this.jrnLoad();
    const all=this.jr.list.slice();if(this.jr.cur)all.push({...this.jr.cur,dangMo:true});
    return{
      build:BUILD,at:new Date().toISOString(),
      note:'Nhật ký sự kiện AutoFarm. Mỗi bản ghi = 1 sự kiện: steps[] có opts (mọi lựa chọn: tx text, rk risk, ch cơ hội, hz nguy cơ theo effects, sp tốn tài nguyên, ev giá trị kỳ vọng, sc điểm, why lý do bị loại), pick là index đã chọn, out là dòng kết quả, d là thay đổi (lt linh thạch, tv tu vi, th thương thế, chiSo…).',
      opts:{...this.opts,grpOff:[...(this.opts.grpOff||[])]},
      pol:this.P(),
      state:this.jrnSnap(),
      count:all.length,entries:all
    };
  },
  jrnText(){
    const P=this.jrnPayload(),L=[];
    L.push('# Nhật ký AutoFarm · '+P.at+' · build '+P.build);
    L.push('Chính sách: '+Object.entries(P.pol).map(([k,v])=>k+'='+(v?1:0)).join(' ')+' · nhóm tắt: '+(P.opts.grpOff.join(', ')||'(không)'));
    for(const r of P.entries){
      L.push('');
      L.push(`## #${r.n} · năm ${r.nam} · ${r.nhom}/${r.sub} · ${r.id} "${r.ten}"${r.slot?' · ô '+r.slot:''}${r.noi?' · '+r.noi:''}${r.dangMo?' · (đang mở)':''}`);
      if(r.text)L.push('> '+r.text.replace(/\s+/g,' ').slice(0,300));
      for(const st of A(r.steps)){
        L.push(`  Bước ${st.k}${st.scene?' [cảnh '+st.scene+']':''}${st.tag?' ('+st.tag+')':''}`);
        if(st.text)L.push('  > '+st.text.replace(/\s+/g,' ').slice(0,200));
        for(const o of A(st.opts)){
          const f=[];if(o.rk)f.push(o.rk);if(o.ch!=null)f.push(String(o.ch));if(o.ev!=null)f.push('ev '+o.ev);if(o.sc!=null)f.push('đ '+o.sc);
          if(o.hz)f.push('nguy:'+Object.entries(o.hz).map(([k,v])=>k+(v===1?'':v)).join('/'));
          if(o.sp)f.push('tốn:'+(o.sp.lt||o.sp.ch||o.sp.tho||'có'));
          if(!o.av)f.push('KHÓA'+(o.lock?': '+o.lock:''));
          L.push(`   ${o.i===st.pick?'▶':' '} [${o.i+1}] ${o.tx}${f.length?'  ('+f.join(' · ')+')':''}${o.why?'  ✗ loại: '+o.why.join('; '):''}`);
        }
        if(st.notes?.length)L.push('   ghi chú: '+st.notes.join(' | '));
        if(st.out?.length)L.push('   → '+st.out.join(' / '));
        if(st.d&&Object.keys(st.d).length)L.push('   Δ '+Object.entries(st.d).map(([k,v])=>k+(v>0?' +':' ')+v).join(', '));
      }
      if(r.ket)L.push('  Kết quả: '+r.ket);
      if(r.combat)L.push('  (có giao chiến)'+(r.tail?.length?' '+r.tail.slice(-4).join(' / '):''));
      if(r.d&&Object.keys(r.d).length)L.push('  Tổng Δ: '+Object.entries(r.d).map(([k,v])=>k+(v>0?' +':' ')+v).join(', '));
    }
    return L.join('\n');
  },
  exportJournal(){
    const text=JSON.stringify(this.jrnPayload(),null,1);
    try{const blob=new Blob([text],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`autofarm-nhat-ky-${Date.now()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20_000)}catch{}
    toast('Đã tải nhật ký sự kiện ('+this.jr.list.length+' bản ghi)','ok',3000);
  },
  copyJournalText(){
    const t=this.jrnText();
    try{navigator.clipboard?.writeText?.(t);toast('Đã copy bản đọc nhanh ('+t.length+' ký tự)','ok',3000)}catch{toast('Không copy được — dùng Tải JSON','err',3000)}
  },
  clearJournal(){this.jr.list=[];this.jr.cur=null;try{store.set('afJrn',[])}catch{}this.refreshJournal();toast('Đã xóa nhật ký sự kiện','ok',2000)},
  refreshJournal(){
    if(!ui.isOpen||ui.tab!=='auto')return;
    const el=$(body,'#af-jrn');if(!el)return;
    const now=Date.now();if(this._jrnT&&now-this._jrnT<600)return;this._jrnT=now;
    el.innerHTML=this.jrnListHtml();
    const nEl=$(body,'#af-jrn-n');if(nEl)nEl.textContent=this.jr.list.length+' bản ghi';
  },
  jrnListHtml(){
    this.jrnLoad();
    const rows=this.jr.list.slice(-25).reverse();
    const cur=this.jr.cur;
    const one=r=>{
      const sm=this.jrnSummary(r),d=r.d||{};
      const dd=Object.entries(d).filter(([k])=>k!=='nam').slice(0,5).map(([k,v])=>`${k} ${v>0?'+':''}${v}`).join(' · ');
      return `<details class="jrn"><summary>#${r.n} <b>${E(r.ten||r.id)}</b> <small>${E(r.sub||'')}</small> → ${E(sm.pick.slice(0,40))}${dd?` <small class="g">${E(dd)}</small>`:''}</summary>
        <div class="sub">${E(r.id)} · năm ${E(r.nam)}${r.ket?' · '+E(r.ket):''}</div>
        ${A(r.steps).map(st=>`<div class="sub"><b>Bước ${st.k}</b>${st.scene?' ['+E(st.scene)+']':''}${A(st.opts).map(o=>`<div style="margin-left:8px">${o.i===st.pick?'▶ ':'· '}${E(o.tx)} <small>${E([o.rk,o.ch!=null?o.ch:'',o.ev!=null?'ev '+o.ev:'',o.hz?'nguy '+Object.keys(o.hz).join('/'):'',o.why?'✗ '+o.why.join('; '):''].filter(Boolean).join(' · '))}</small></div>`).join('')}${A(st.out).length?`<div style="margin-left:8px" class="g">→ ${E(st.out.join(' / ').slice(0,300))}</div>`:''}</div>`).join('')}
      </details>`;
    };
    return (cur?`<div class="sub"><b>Đang mở:</b> ${E(cur.ten||cur.id)} (${A(cur.steps).length} bước)</div>`:'')+(rows.map(one).join('')||'<div class="sub">Chưa có bản ghi. Chạy Auto, mỗi sự kiện gặp sẽ được ghi lại ở đây.</div>');
  },
  /* ── Nhóm sự kiện + chính sách lựa chọn (người dùng tự chọn theo lối tu: chính đạo / ma tu / liều…) ── */
  POL_DEF:{tamMa:false,oan:false,thuongNang:false,tonLT:false,tonNho:true,matVat:false,thoNguyen:false,giaNhap:false,giet:false},
  POL_INFO:[
    ['tamMa','Tâm ma tăng','Cho phép lựa chọn làm tăng tâm ma (hợp ma tu / tà đạo)'],
    ['oan','Gieo oán · đắc tội người','Gieo oán hận (plant_seed), quan hệ NPC xấu đi'],
    ['thuongNang','Có thể trọng thương','Lựa chọn có thể gây thương thế từ cấp 2 trở lên'],
    ['tonLT','Tốn linh thạch / công hiến','Mua, nộp phí, đổi vật, hối lộ, chuộc người…'],
    ['tonNho','Tốn nhỏ khi lời rõ','Chấp nhận trả ≤3% linh thạch (tối đa 60), hoặc đưa đi một món lẻ, khi giá trị nhận lại cao hơn hẳn. Bật mặc định'],
    ['matVat','Mất vật phẩm','Giao nộp, bị lấy mất đồ hoặc đặc sản trong túi'],
    ['thoNguyen','Hao thọ nguyên','Đổi thọ nguyên lấy lợi ích'],
    ['giaNhap','Gia nhập / rời môn phái · thế lực','Đổi tông môn, lập / diệt thế lực, nhập gia, tông chủ, quốc sư, khách khanh, gửi con vào tông…'],
    ['giet','Sát nhân · diệt khẩu','Giết NPC trong lựa chọn']],
  POL_PRESET:{
    chinh:{tonNho:true,tamMa:false,oan:false,thuongNang:false,tonLT:false,matVat:false,thoNguyen:false,giaNhap:false,giet:false},
    ma:{tonNho:true,tamMa:true,oan:true,thuongNang:false,tonLT:false,matVat:false,thoNguyen:false,giaNhap:false,giet:true},
    lieu:{tonNho:true,tamMa:true,oan:true,thuongNang:false,tonLT:true,matVat:false,thoNguyen:false,giaNhap:true,giet:true}},
  GRP_DEF_OFF:['tongmon/dac_biet'],
  _grpIdx:null,
  loadCfg(){try{const f=store.get('afFlags',null);if(f&&typeof f==='object')for(const k of AF_FLAGS)if(typeof f[k]==='boolean')this.opts[k]=f[k]}catch{}

    try{const o=store.get('afGrpOff',null);this.opts.grpOff=new Set(Array.isArray(o)?o:this.GRP_DEF_OFF)}catch{this.opts.grpOff=new Set(this.GRP_DEF_OFF)}
    try{const q=store.get('afSell',null);if(q&&typeof q==='object')this.opts.sell={...this.opts.sell,...q,kinds:A(q.kinds),grades:A(q.grades)}}catch{}
    try{const b=store.get('afBq',null);if(b&&typeof b==='object'){if(typeof b.on==='boolean')this.opts.bqHeal=b.on;if(N(b.lv))this.opts.bqMinLevel=b.lv}}catch{}
    try{const q=store.get('afPol',null);this.opts.pol={...this.POL_DEF,...(q&&typeof q==='object'?q:{})}}catch{this.opts.pol={...this.POL_DEF}}
  },
  P(){if(!this.opts.pol)this.loadCfg();return this.opts.pol},
  saveCfg(){try{store.set('afGrpOff',[...this.opts.grpOff]);store.set('afPol',this.opts.pol);store.set('afSell',this.opts.sell);store.set('afBq',{on:this.opts.bqHeal,lv:this.opts.bqMinLevel});const f={};for(const k of AF_FLAGS)f[k]=this.opts[k];store.set('afFlags',f)}catch{}},
  grpIndex(){
    if(this._grpIdx)return this._grpIdx;
    const m=new Map();
    for(const r of AF_SUBS){if(!r[5])continue;for(const id of r[5].split(' '))m.set(id,{g:r[0],k:r[1]})}
    return this._grpIdx=m;
  },
  groupOf(id){
    const s=String(id||'');
    let sect=false;try{sect=this.isSectExcluded(s)}catch{}
    if(sect)return{g:'tongmon',k:'tongmon/dac_biet'};
    return this.grpIndex().get(s)||{g:'khac',k:'khac'};
  },
  subOn(k){if(!(this.opts.grpOff instanceof Set))this.loadCfg();return !this.opts.grpOff.has(k)},
  grpBlocked(id){return !this.subOn(this.groupOf(id).k)},
  /* Farm theo content source (kind/tags/nhom/choices) — mọi loại sự kiện, không chỉ săn yêu */
  isFarmEncounter(id){
    const s=String(id||'');
    if(!s)return false;
    if(this.grpBlocked(s))return false;
    if(s==='ev.san_yeu')return true;
    if(this.opts.onlySanYeu)return false;
    if(this.isNonFarmEnc(s))return false;
    // Tông môn tuyển đồ — không tham gia
    if(/tuyen_do|tuyen_do_de|tuyen_de|nhap_mon|nhan_do_de/i.test(s)&&!this.subOn('tongmon/dac_biet'))return false;
    const def=this.encDef(s);
    if(def){
      const kind=String(def.kind||'');
      const tags=def.tags||{};
      const tc=Array.isArray(tags.tinh_chat)?tags.tinh_chat.join(' '):String(tags.tinh_chat||'');
      const nhom=String(def.nhom||'');
      const ten=String(def.ten||'');
      const blob=(tc+' '+nhom+' '+s+' '+ten).toLowerCase();
      // Cửa hàng / tu luyện / đột phá / tông môn nội bộ — không farm ngoài
      if(kind==='cua_hang'||kind==='tu_luyen'||kind==='dot_pha')return false;
      if(/song_bac|dau_gia|cho_vay|vay_no/.test(blob))return false;
      // Phế tích chỉ để lập động phủ
      if(/phe_tich|lap_dong_phu|khai_phu/.test(blob))return false;
      // Tuyển đồ / nhận đệ tử tông môn
      if(/tuyển đồ|tuyen do|nhận đệ|nhap mon|nhập môn/.test(blob)&&!this.subOn('tongmon/dac_biet'))return false;
      // Chiến đấu / bí cảnh — luôn farm
      if(kind==='chien_dau'||kind==='bi_canh')return true;
      // Sự kiện thành/thôn/hoang dã: nhận, trừ các loại đã loại ở trên
      if(kind==='su_kien'){
        const chs=A(def.choices);
        // Chỉ còn Rời đi + lập phủ → bỏ
        const meaningful=chs.filter(c=>A(c&&c.effects).length>0);
        if(meaningful.length&&meaningful.every(c=>A(c.effects).some(e=>e&&e.lap_dong_phu)))return false;
        return true;
      }
      // Loại khác có choices/effects → thử
      if(A(def.choices).length)return true;
      return false;
    }
    // Không có def: heuristic an toàn — săn/đối đầu/trừ/treo thưởng/di tích…
    return /san_yeu|doi_dau|tru_|cuop|tan_tu|treo|di_tich|di_bao|than_thu|bao_|oan_|hd_|bc_|dc_|tt_|tham_hiem|su_kien/i.test(s)
      && !/tuyen_do|cua_hang|cho_|dau_gia|song_bac|lap_dong/i.test(s);
  },
  SKIP_PLACE_ACTS:new Set([
    'ev.khai_phu','ev.tiem_tap_hoa','ev.bang_treo_thuong','ev.tra_lau_nghe_tin','ev.khach_diem',
    'ev.tham_ban_cu','ev.public_teleport','ev.hoc_duong_tang_thu','ev.dau_gia_hanh','ev.bc_ung_van_phong',
    'ev.bc_ung_kiem_phoi','ev.lr_lo_ren','ev.co_tu_thien_duong','ev.bc_ung_te_khi','ev.mieu_tho_thap_huong',
    'ev.bc_thu_mua_hang_xa','ev.tinh_that_thue','ev.tram_dich_quay','ev.the_gia_phu_de','ev.hop_hoan_lau_huong_phong',
    'ev.van_bao_phan_hoi_ngoai','ev.phuong_thi_cho_tu_si','ev.kl_sap_tho_khoi','ev.kl_lau_co_quan',
    'ev.dau_gia_hoi','ev.dau_gia_lau','ev.song_bac_chieu_bac','ev.cd_an_tuc_phuong','ev.cd_hac_thi',
    'ev.cung_duong_dao_quan','ev.cung_duong_cao_tang'
  ]),
  /* Không farm: đấu giá, sòng bạc, cúng dường, tiện ích xã hội — không tăng tu vi/tài nguyên farm */
  /* Loại trừ theo yêu cầu: Tông môn tuyển đồ, Tông môn đại bỉ, Công phá sơn môn (chỉ theo id/tên) */
  isSectExcluded(id){
    const s=String(id||'');
    if(/tuyen_do|tuyen_de|nhap_mon|nhan_do_de|dai_bi|dai_hoi_lien_tong|dai_hoi_nhan_thuong|cong_pha|pha_son_mon|cong_son_mon|son_mon_dai/i.test(s))return true;
    try{
      const ten=String(C.encounters?.get?.(s)?.ten||'');
      if(/tuyển đồ|tuyển đệ|nhận đệ tử|nhập môn|đại bỉ|công phá|phá sơn môn|công sơn môn/i.test(ten))return true;
    }catch{}
    return false;
  },
  /* Không farm: cửa hàng/tiện ích mua bán, đấu giá, sòng bạc, cúng dường, vay nợ + 3 loại sự kiện tông môn.
     Mọi sự kiện khác (Chuyện lớn / Thời thế / Trước mắt) đều làm — pickChoice tự né lựa chọn tốn tài nguyên. */
  isNonFarmEnc(id){
    const s=String(id||'');
    if(!s)return false;
    if(this.grpBlocked(s))return true;
    if(this.SKIP_PLACE_ACTS.has(s))return true;
    try{if(this.groupOf(s).k==='vuot_bien')return true}catch{}
    try{
      const k=String(C.encounters?.get?.(s)?.kind||'');
      if(k==='cua_hang'||k==='tu_luyen'||k==='dot_pha')return true;
    }catch{}
    return /dau_gia|song_bac|cung_duong|thap_huong|teleport|khach_diem|tra_lau|tinh_that|hoc_duong|an_tuc|hac_thi|lau_co_quan|tiem_tap|bang_treo|khai_phu|lo_ren|cho_vay|vay_no|tin_dung|thue_do|thinh_cang|thu_mua|thuong_hoi|van_bao_phan_hoi/i.test(s);
  },
  isFarmPlaceAct(act){
    if(!act||act.lockedReason)return false;
    const id=String(act.id||'');
    if(!id||this.isNonFarmEnc(id))return false;
    if(this.isActBanned(run().viTri,id))return false;
    // Phế tích / khai động phủ — không phải farm tài nguyên
    if(/phe_tich|lap_dong_phu|khai_phu/i.test(id))return false;
    if(this.opts.onlySanYeu)return id==='ev.san_yeu';
    const loai=String(act.loai||'');
    if(id==='ev.san_yeu'){
      if(this.sanYeuLeft(run().viTri)<=0)return false;
      const b=this.huntBlockedHere();
      if(b&&/săn cạn|hoang dã|lần theo dấu/i.test(String(b)))return false;
      return this.placeActs().some(a=>a&&a.id==='ev.san_yeu'&&!a.lockedReason);
    }
    if(/hai_thuoc|thuoc_dai/i.test(id)&&!this.opts.includeHaiThuoc)return false;
    if(this.isDuocVienEnc(id)&&!this.opts.includeDuocVien)return false;
    // su_kien / overlay / the_cuc / chien_dau / tien_ich tại chỗ → theo content
    // Chuyện lớn (overlay) / Thời thế (the_cuc) / Trước mắt (su_kien): làm tất cả trừ tông môn tuyển đồ/đại bỉ/công phá & vay nợ/đấu giá…
    if(loai==='su_kien'||loai==='the_cuc'||loai==='overlay'){
      return !this.isNonFarmEnc(id);
    }
    // Tiện ích: chỉ việc nghỉ chân/hoạt động (hd_*); cửa hàng, trà lâu, đấu giá… bỏ
    if(loai==='tien_ich')return /^ev\.hd_/i.test(id);
    return this.isFarmEncounter(id);
  },
  placeFarmActs(){
    // Pattern farm tay: sự kiện/overlay tại chỗ trước → săn yêu đến hết lượt → tiện ích khác
    const acts=this.placeActs().filter(a=>this.isFarmPlaceAct(a));
    const rank=a=>{
      const id=String(a.id||''), l=String(a.loai||'');
      if(l==='overlay'||l==='su_kien')return 0;
      if(l==='the_cuc')return 1;
      if(id==='ev.san_yeu')return 2;
      if(l==='tien_ich'&&(/hai_thuoc|thuoc_dai/i.test(id)||this.isDuocVienEnc(id)))return 9;
      if(l==='tien_ich')return 4;
      return 5;
    };
    return acts.sort((a,b)=>rank(a)-rank(b)||String(a.id).localeCompare(String(b.id)));
  },
  /* Việc dược viên của sản nghiệp (ev.hd_hai_duoc_vien, ev.hd_cho_mua_thuoc…): chờ mùa thuốc mỗi lần mất vài năm */
  isDuocVienEnc(id){return /^ev\.hd_(hai_duoc_vien|cho_mua_thuoc|duoc_vien)/i.test(String(id||''))},
  goEnter(slot){
    if(!slot)return false;
    try{
      // Không enter chỗ khác khi còn encounter/trận
      if(run().active||run().tran){
        this.push('Chưa enter — đang bận encounter/trận','dbg');
        return false;
      }
      if(typeof g.enterNode!=='function')throw new Error('Không có enterNode');
      g.enterNode(slot);
      this._doneHere=false;this._stayKey=null;this._stayN=0;this._visitActs=Object.create(null);
      this.push('enterNode('+slot+')','ok');
      return true;
    }catch(e){
      this.push('enterNode fail: '+(e.message||e),'err');
      return false;
    }
  },

  nodeEncounterSample(limit=15){
    const r=run(),out=[];
    for(const [key,node] of Object.entries(r.nodes||{})){
      if(!node?.encounter||node.viec)continue;
      out.push({key,slot:node.slot||key,enc:node.encounter});
      if(out.length>=limit)break;
    }
    return out;
  },
  // Việc treo thưởng / nhiệm vụ ngắn hạn trên map (biến mất ~5 năm)
  urgentJobTargets(maxY){
    const r=run(),out=[];
    const pushJob=(slot,enc,title,hetHan,mode,basePri)=>{
      if(!slot||!hasSlot(slot)||this.isSlotBanned(slot)||travelBlock(slot,true))return;
      const left=N(hetHan)?+hetHan-nowYear():null;
      if(left!==null&&left<0)return; // đã hết hạn
      if(left!==null&&left>8)return; // còn lâu — không ưu tiên gấp
      const travel=travelTo(slot);
      if(N(travel)&&travel>maxY&&slot!==r.viTri)return;
      const dg=danger(slot);
      if(this.opts.skipTuDia&&dg.rank>=3&&slot!==r.viTri)return;
      // Ưu tiên: sắp hết hạn (≤2 năm) rất cao
      let pri=basePri;
      if(left!==null){
        if(left<=0.5)pri=120;
        else if(left<=2)pri=90-left*8;
        else if(left<=5)pri=55-left*3;
        else pri=35;
      }
      out.push({
        slot,enc:enc||'job',title:T(title||enc||'Việc bản đồ'),
        travel,miles:milesTo(slot),danger:dg,
        left,mode:mode||(enc?'node':'enter'),priority:pri,hetHanNam:hetHan??null
      });
    };
    // Việc nhận (treo thưởng / nhiệm vụ)
    for(const v of A(r.viecNhan)){
      if(!v||!v.slot)continue;
      pushJob(v.slot, v.enc||null, v.ten||C.encounters?.get?.(v.enc)?.ten||'Việc treo thưởng', v.hetHanNam, v.enc?'node':'enter', 50);
    }
    // Node bản đồ có hạn (hetHanNam) — sự kiện thành/thôn/hoang dã sắp hết
    for(const [key,node] of Object.entries(r.nodes||{})){
      if(!node?.encounter||node.viec)continue;
      const slot=node.slot||key;
      const enc=node.encounter;
      if(!this.isFarmEncounter(enc))continue;
      if(this.isNodeBanned(slot,enc))continue;
      const het=node.hetHanNam;
      if(!N(het))continue; // chỉ việc có hạn mới vào nhóm gấp
      const def=C.encounters?.get?.(enc);
      pushJob(slot, enc, def?.ten||enc, het, 'node', 45);
    }
    return out;
  },
  targets(){
    const r=run(),out=[],seen=new Set();
    const boost=Math.min(3,Math.floor((this.emptyScans||0)/3));
    let maxY=(N(this.opts.radiusYears)?+this.opts.radiusYears:0.18)*(1+boost*0.55);
    {const lf=this.lifeLeft();if(lf!=null)maxY=Math.max(0,Math.min(maxY,lf-this.minLife()))}
    const near=this.nearSlots();
    const isBanned=s=>this.isSlotBanned(s);

    // 1) Việc sắp hết hạn — ưu tiên cao
    if(!this.opts.onlySanYeu){
      for(const t of this.urgentJobTargets(maxY)){
        const key=t.slot+'|job|'+(t.enc||'');
        if(seen.has(key))continue;
        seen.add(key);
        out.push(t);
      }
    }

    for(const s of near){
      const slot=s?.id||s;if(!slot||!hasSlot(slot))continue;
      if(isBanned(slot))continue;
      const travel=travelTo(slot);
      if(N(travel)&&travel>maxY&&slot!==r.viTri)continue;
      const node=r.nodes?.[slot];
      const dg=danger(slot);
      if(this.opts.skipTuDia&&dg.rank>=3&&slot!==r.viTri)continue;

      // 2) Node combat/săn trên map
      if(this.opts.includeMapNodes!==false&&node?.encounter&&!node.viec){
        const enc=node.encounter,id=String(enc);
        if(this.isFarmEncounter(id)){
          const isSan=id==='ev.san_yeu';
          if(!(isSan&&this.sanYeuLeft(slot)<=0)){
            const key=slot+'|'+id;
            if(!seen.has(key)){
              seen.add(key);
              const encDef=C.encounters?.get?.(enc);
              if(this.isNodeBanned(slot,id))continue;
              {
                const het=node.hetHanNam;
                const yearsLeft=N(het)?+het-nowYear():null;
                let pri=isSan?28:32;
                if(yearsLeft!==null){
                  if(yearsLeft<=0.5)pri=110;
                  else if(yearsLeft<=2)pri=70;
                  else if(yearsLeft<=5)pri=45;
                }
                out.push({slot,enc,title:T(encDef?.ten||enc),travel,miles:milesTo(slot),danger:dg,left:isSan?this.sanYeuLeft(slot):yearsLeft,mode:'node',priority:pri,hetHanNam:het??null});
              }
            }
          }
        }
      }

      // 3) Hoang dã: săn yêu còn lượt — chỉ ô đã khám hoặc rất gần
      if(this.opts.includeWildSan!==false){
        if(!this.isNoiChon(slot)){
          const left=this.sanYeuLeft(slot);
          const mi=milesTo(slot);
          const known=explored(slot)||slot===r.viTri||(N(mi)&&mi<=18);
          if(left>0&&known){
            const key=slot+'|ev.san_yeu';
            if(!seen.has(key)){
              seen.add(key);
              out.push({slot,enc:'ev.san_yeu',title:'Săn yêu (hoang dã)',travel,miles:mi,danger:dg,left,mode:'doAction',priority:28});
            }
          }
        }
      }

      // 4) Săn thú tại chỗ đang đứng — chỉ khi còn lượt & không bị block
      if(!this.opts.onlySanYeu&&this.opts.includePlaceActs&&slot===r.viTri){
        const block=this.huntBlockedHere();
        if(!block){
          for(const b of this.listHuntBeasts()){
            const id=b.id;
            if(this.isBeastBanned(slot,id))continue;
            if(this.avoidList().some(n=>String(T(b.ten||id)).toLowerCase().includes(n)))continue;
            const key=slot+'|hunt|'+id;
            if(seen.has(key))continue;
            seen.add(key);
            // Ưu tiên thấp hơn việc gấp / node map; cao hơn một chút so với hoang dã xa
            out.push({slot,enc:String(id),title:T(b.ten||id),travel:0,miles:0,danger:dg,left:this.sanYeuLeft(slot),mode:'hunt',priority:28,beast:b});
          }
        }
      }
    }

    // 5) Mọi node encounter trên run.nodes trong bán kính năm (không chỉ nearSlots)
    if(this.opts.includeMapNodes!==false){
      for(const [key,node] of Object.entries(r.nodes||{})){
        if(!node?.encounter||node.viec)continue;
        const slot=node.slot||key;
        if(!hasSlot(slot))continue;
        if(isBanned(slot))continue;
        const enc=node.encounter,id=String(enc);
        if(!this.isFarmEncounter(id))continue;
        const travel=travelTo(slot);
        if(N(travel)&&travel>maxY&&slot!==r.viTri)continue;
        const dg=danger(slot);
        if(this.opts.skipTuDia&&dg.rank>=3&&slot!==r.viTri)continue;
        const isSan=id==='ev.san_yeu';
        if(isSan&&this.sanYeuLeft(slot)<=0)continue;
        if(this.isNodeBanned(slot,id))continue;
        const k=slot+'|'+id;
        if(seen.has(k))continue;
        seen.add(k);
        const encDef=C.encounters?.get?.(enc);
        // Node "Chuyện lớn" (overlay) ưu tiên thấp hơn săn hoang dã — tránh kẹt menu nơi
        {
                const het=node.hetHanNam;
                const yearsLeft=N(het)?+het-nowYear():null;
                let pri=isSan?28:32;
                if(yearsLeft!==null){
                  if(yearsLeft<=0.5)pri=110;
                  else if(yearsLeft<=2)pri=70;
                  else if(yearsLeft<=5)pri=45;
                }
                out.push({slot,enc,title:T(encDef?.ten||enc),travel,miles:milesTo(slot),danger:dg,left:isSan?this.sanYeuLeft(slot):yearsLeft,mode:'node',priority:pri,hetHanNam:het??null});
              }
      }
    }

    // 6) Nơi chốn gần (thôn/trấn/di tích…) — vào check hoạt động, không chỉ săn hoang dã
    if(!this.opts.onlySanYeu&&this.opts.includeNearPlaces!==false){
      for(const s of near){
        const slot=s?.id||s;if(!slot||!hasSlot(slot)||slot===r.viTri)continue;
        if(isBanned(slot))continue;
        if(!this.isNoiChon(slot)&&!placeDef(slot))continue;
        const travel=travelTo(slot);
        if(N(travel)&&travel>maxY)continue;
        const dg=danger(slot);
        if(this.opts.skipTuDia&&dg.rank>=3)continue;
        const key=slot+'|visit';
        if(seen.has(key))continue;
        seen.add(key);
        const title=T(info(slot)?.diaDanh?.ten||slotLabel(slot)||slot);
        const leftHere=this.sanYeuLeft(slot);
        const hasNode=!!(r.nodes?.[slot]?.encounter);
        // Ghé thôn/trấn/thành/di tích — cạnh tranh được với săn khi gần hơn
        // Visit trống (không node farm) — ưu tiên thấp, chỉ để quét su_kien gần
        let pri=8;
        if(hasNode)pri=26;
        else if(this.isNoiChon(slot)||placeDef(slot))pri=12;
        out.push({slot,enc:hasNode?r.nodes[slot].encounter:'visit',title:'Ghé '+title,travel,miles:milesTo(slot),danger:dg,left:null,mode:'visit',priority:pri});
      }
    }

    const here=r.viTri;
    const hereLeft=this.sanYeuLeft(here);
    const hereBlocked=!!this.huntBlockedHere();
    const preferNear=this.opts.preferNear!==false;
    const score=t=>{
      const pri=Number(t.priority||0);
      const mi=N(t.miles)?t.miles:(N(t.travel)?t.travel*8000:1e6);
      let modeBoost=0;
      if(t.mode==='doAction'||t.mode==='hunt')modeBoost=40;
      else if(t.mode==='node'||t.mode==='enter')modeBoost=28;
      else if(t.mode==='visit')modeBoost=8; // ghé thành/thôn gần — có thể có nhiệm vụ
      // Đang đứng chỗ còn lượt săn → ưu tiên tuyệt đối ở lại làm hết
      if(t.slot===here&&(t.mode==='doAction'||t.mode==='hunt')&&(t.left>0||hereLeft>0))modeBoost+=80;
      // preferNear: gần trước, nhưng việc farm (săn) vẫn thắng visit trống cùng khoảng cách
      if(preferNear)return -mi*50 + (pri+modeBoost)*3;
      return (pri+modeBoost)*1000 - mi;
    };
    // Luồng: nơi gần nhất → làm hết → blacklist → nơi gần nhất tiếp
    return out.sort((a,b)=>{
      if(a.slot===here&&a.mode==='hunt'&&hereBlocked)return 1;
      if(b.slot===here&&b.mode==='hunt'&&hereBlocked)return -1;
      // Đang đứng còn việc → xong tại chỗ trước khi đi nơi khác
      const aHere=a.slot===here&&(hereLeft>0||a.mode==='node'||a.mode==='doAction'||a.mode==='hunt')?0:1;
      const bHere=b.slot===here&&(hereLeft>0||b.mode==='node'||b.mode==='doAction'||b.mode==='hunt')?0:1;
      if(aHere!==bHere)return aHere-bHere;
      // Tầng ưu tiên: việc gấp (sắp hết hạn) > việc thật (săn/node) > ghé nơi trống
      const tier=t=>(Number(t.priority)>=70)?0:(t.mode==='visit'&&t.enc==='visit')?2:1;
      if(tier(a)!==tier(b))return tier(a)-tier(b);
      // Khoảng cách là chính (gần nhất trước)
      const ma=N(a.miles)?a.miles:(N(a.travel)?a.travel*8000:1e6);
      const mb=N(b.miles)?b.miles:(N(b.travel)?b.travel*8000:1e6);
      if(Math.abs(ma-mb)>0.5)return ma-mb;
      // Cùng khoảng cách: có săn/node trước visit trống
      const rank=t=>(t.mode==='doAction'||t.mode==='hunt')?0:t.mode==='node'||t.mode==='enter'?1:2;
      if(rank(a)!==rank(b))return rank(a)-rank(b);
      // Còn lượt săn nhiều hơn trước
      const la=N(a.left)?a.left:0, lb=N(b.left)?b.left:0;
      if(la!==lb)return lb-la;
      return score(b)-score(a);
    });
  },

  /* ── Lịch luyện (đọc từ source game) ──
     Thắng trận cộng lịch luyện: thường +2, tinh anh +6, boss +10, thua +1, nhân hệ số theo đại cảnh giới [1,1,.9,.8,.7,.6]; trần theo cảnh giới [20,20,25,30,35,40].
     Bế quan tiêu lịch luyện để có tu vi đủ; cạn thì tu vi chỉ còn ~50% (đan chỉ còn 30%). Lịch luyện đầy thì săn thêm không còn cộng tu vi tiềm năng, chỉ còn đồ rơi. */
  LL_CAP:[20,20,25,30,35,40],LL_GAIN:{thuong:2,tinh_anh:6,boss:10,thua:1},LL_REALM:[1,1,.9,.8,.7,.6],LL_DEF:10,
  llInfo(nv){
    nv=nv||me()||{};
    gameTablesSync();const cg=Math.max(0,Math.min(cgTop(),Math.floor(Number(nv.canhGioi||0))));
    const cap=this.LL_CAP[Math.min(cg,this.LL_CAP.length-1)];
    const raw=nv.lichLuyen;
    const cur=(raw!=null&&Number.isFinite(Number(raw)))?Number(raw):this.LL_DEF;
    const k=this.LL_REALM[Math.min(cg,this.LL_REALM.length-1)];
    return{cur,cap,pct:Math.max(0,Math.min(1,cur/cap)),full:cur>=cap-0.01,gain:{thuong:this.LL_GAIN.thuong*k,tinh_anh:this.LL_GAIN.tinh_anh*k,boss:this.LL_GAIN.boss*k}};
  },
  /* ── Giá trị kỳ vọng của một lựa chọn, đọc từ effects trong content game ──
     Đơn vị "điểm" so sánh được giữa các lựa chọn của cùng một sự kiện. Rủi ro/an toàn vẫn do bộ lọc phía trên quyết định. */
  FOCUS_W:{
    balanced:{tuVi:12,ll:3,lt:1.2,item:7,stat:45,khiVan:60,daoTam:40,tamMa:-50,injury:-40,tho:-9,dv:4,ch:3,time:-25,linhNgo:25,nghe:2,heal:5,tuLuyen:14},
    tuvi:{tuVi:24,ll:7,lt:.8,item:5,stat:35,khiVan:50,daoTam:40,tamMa:-55,injury:-40,tho:-9,dv:2,ch:2,time:-25,linhNgo:25,nghe:2,heal:5,tuLuyen:28},
    taiNguyen:{tuVi:8,ll:2,lt:2.4,item:12,stat:30,khiVan:50,daoTam:30,tamMa:-45,injury:-40,tho:-9,dv:5,ch:5,time:-25,linhNgo:20,nghe:2,heal:5,tuLuyen:9},
    chiSo:{tuVi:8,ll:2,lt:1,item:6,stat:90,khiVan:110,daoTam:70,tamMa:-60,injury:-40,tho:-9,dv:3,ch:3,time:-25,linhNgo:30,nghe:3,heal:5,tuLuyen:9}
  },
  _evCache:Object.create(null),
  evCond(cond,pWin){
    if(cond==null)return 1;
    if(cond==='won')return pWin;
    if(cond==='lost')return 1-pWin;
    if(cond==='fled')return .08;
    if(typeof cond==='object'){
      if(cond.ngau_nhien!=null)return Math.max(0,Math.min(1,Number(cond.ngau_nhien)||0));
      if(Array.isArray(cond.all))return cond.all.reduce((p,x)=>p*this.evCond(x,pWin),1);
      if(Array.isArray(cond.any))return 1-cond.any.reduce((p,x)=>p*(1-this.evCond(x,pWin)),1);
      if(cond.not!=null)return 1-this.evCond(cond.not,pWin);
    }
    return .6; // điều kiện khác (cờ, cảnh giới…): chưa biết trước → trung bình
  },
  evList(list,pWin,W,out,weight,muc){
    for(const ef of A(list)){
      if(!ef||typeof ef!=='object')continue;
      const w=weight*this.evCond(ef.if,pWin);
      if(!w)continue;
      const add=(k,v)=>{out.pts+=v*w;out.parts[k]=(out.parts[k]||0)+v*w};
      const num=x=>{const n=typeof x==='number'?x:(x&&typeof x==='object'?(x.bac??x.so??x.nam??0):0);return Number(n)||0};
      if(ef.tu_vi!=null)add('tuVi',num(ef.tu_vi)*W.tuVi);
      if(ef.tu_luyen&&typeof ef.tu_luyen==='object')add('tuVi',Number(ef.tu_luyen.nam||0)*Number(ef.tu_luyen.he_so||1)*W.tuLuyen);
      if(ef.linh_thach!=null)add('lt',num(ef.linh_thach)*W.lt);
      if(ef.add_item!=null){const so=typeof ef.add_item==='object'?Number(ef.add_item.so||1):1;add('item',so*W.item)}
      if(ef.stat&&typeof ef.stat==='object')for(const v of Object.values(ef.stat))add('stat',(Number(v)||0)*W.stat);
      if(ef.khi_van!=null)add('khiVan',num(ef.khi_van)*W.khiVan);
      if(ef.dao_tam!=null)add('daoTam',num(ef.dao_tam)*W.daoTam);
      if(ef.tam_ma!=null){
        /* giảm tâm ma chỉ có giá trị đến mức tâm ma đang có (không có tâm ma thì cúng bái giải tâm ma vô ích) */
        let v=num(ef.tam_ma);if(v<0){const cur=Number(run()?.tamMa)||0;v=-Math.min(-v,cur)}
        add('tamMa',v*W.tamMa);
      }
      if(ef.plant_seed!=null&&/"?loai"?\s*:\s*"no_|^no_/.test(typeof ef.plant_seed==='string'?ef.plant_seed:JSON.stringify(ef.plant_seed)))add('no',-150);
      if(ef.injury!=null)add('injury',Math.max(1,num(ef.injury))*W.injury);
      if(ef.tho_nguyen!=null)add('tho',num(ef.tho_nguyen)*(W.tho<0?-W.tho:W.tho));
      if(ef.danh_vong!=null)add('dv',(typeof ef.danh_vong==='object'?Object.values(ef.danh_vong).reduce((t,v)=>t+(Number(v)||0),0):num(ef.danh_vong))*W.dv);
      if(ef.cong_hien!=null)add('ch',num(ef.cong_hien)*W.ch*0.1);
      if(ef.linh_ngo!=null)add('linhNgo',W.linhNgo);
      if(ef.vao_bi_canh!=null){/* vào bí cảnh: có hạn ngày, cơ duyên lớn; chỉ hợp khi lành lặn */
        if(this.opts.realm==='skip')add('khac',-500);
        else add('khac',this.injuryLevel()>=2?-120:(this.injuryLevel()===1?20:90))}
      if(ef.co_duyen_binh_canh!=null){/* cơ duyên phá bình cảnh: chỉ có tác dụng khi đã chạm bình cảnh (tu vi đầy tiểu cảnh) */
        const nv0=me()||{},cg0=Math.max(0,Math.min(cgTop(),Math.floor(Number(nv0.canhGioi||0))));gameTablesSync();
        const frac=(BC_L9T[Math.min(cg0,BC_L9T.length-1)]||0)*(Number(typeof ef.co_duyen_binh_canh==='object'?ef.co_duyen_binh_canh.phan:ef.co_duyen_binh_canh)||0);
        const gate=(Number(nv0.binhCanh)||0)>0||this._bcGate===true;
        add('binhCanh',gate?Math.min(400,frac*900):frac*25)}
      if(ef.kinh_nghiem_nghe&&typeof ef.kinh_nghiem_nghe==='object')add('nghe',Object.values(ef.kinh_nghiem_nghe).reduce((a,b)=>a+(Number(b)||0),0)*W.nghe);
      if(ef.heal!=null)add('heal',(this.injuryLevel()>0?num(ef.heal):0)*W.heal*3);
      if(ef.time!=null)add('time',num(ef.time)*W.time);
      if(ef.combat!=null){
        const m=ef.muc||muc||'thuong';
        const ll=this.llInfo(),g1=ll.gain[m==='boss'?'boss':m==='tinh_anh'?'tinh_anh':'thuong'];
        add('ll',ll.full?0:g1*W.ll);
        add('item',(m==='boss'?3:m==='tinh_anh'?1.6:1)*W.item*.6); // đồ rơi từ trận
      }
    }
  },
  /* Lựa chọn thô của game, đúng cảnh đang mở (scene) — cùng logic vm() của game */
  rawChoice(c){
    const a=run().active;const id=a?.id;const def=id?(C.encounters?.get?.(id)||this.encDef?.(id)):null;
    if(!def)return null;
    const list=(a.scene&&def.scenes?.[a.scene]?.choices)||def.choices;
    if(A(list).some(x=>x&&x.nguon))return null; // nguồn động: không ánh xạ được chỉ số
    return A(list)[c.index]||null;
  },
  /* Phân tích rủi ro từ effects thật (kể cả success/failure/partial và cảnh kế tiếp) */
  choiceHazard(c){
    const h={injury:0,tamMa:0,karma:false,lose:false,join:false,kill:false};
    try{
      const raw=this.rawChoice(c);if(!raw)return h;
      const a=run().active,def=C.encounters?.get?.(a.id)||this.encDef?.(a.id);
      const scan=(list,depth)=>{
        for(const ef of A(list)){
          if(!ef||typeof ef!=='object')continue;
          if(ef.injury!=null)h.injury=Math.max(h.injury,Math.max(1,Number(typeof ef.injury==='object'?(ef.injury.so??ef.injury.cap??1):ef.injury)||1));
          if(ef.tam_ma!=null&&Number(typeof ef.tam_ma==='object'?(ef.tam_ma.so??0):ef.tam_ma)>0)h.tamMa+=1;
          if((ef.plant_seed!=null&&/oan|han/.test(JSON.stringify(ef.plant_seed)))||(ef.npc_relation!=null&&/-\d/.test(JSON.stringify(ef.npc_relation))))h.karma=true;
          if(ef.remove_item!=null||ef.mat_dac_san!=null)h.lose=true;
          if(ef.gia_nhap_mon_phai!=null||ef.roi_mon_phai!=null)h.join=true;
          // 0.3.0: thế lực / gia tộc / tông chủ / triều đình / khách khanh — đổi thân phận lâu dài
          for(const k of AF_JOIN_KEYS){if(ef[k]!=null){h.join=true;break}}
          if(ef.cuop_nop!=null||ef.mat_kho!=null)h.lose=true;
          if(ef.npc_chet!=null)h.kill=true;
          if(ef.npc_truc_xuat!=null||ef.tu_thu!=null)h.karma=true;
          if(ef.npc_giet!=null)h.kill=true;
          if(ef.goto_scene&&depth<2&&def?.scenes?.[ef.goto_scene]){
            for(const ch of A(def.scenes[ef.goto_scene].choices))for(const sec of ['effects','failure'])scan(ch[sec],depth+1);
          }
        }
      };
      scan(raw.effects,0);scan(raw.failure,0);scan(raw.partial,0);
      // thành công không thương tích nhưng đòn đánh bại có thể: lấy cả success (tác dụng phụ)
      scan(raw.success,0);
    }catch{}
    return h;
  },
  choiceEV(c,chanceN,risk){
    try{
      const raw=this.rawChoice(c);if(!raw)return{pts:0,parts:{}};
      const W0=this.FOCUS_W[this.opts.focus]||this.FOCUS_W.balanced;
      const W=this.P().tamMa?{...W0,tamMa:0}:W0;
      const pWin=risk==='an_toan'?.92:risk==='ngang_suc'?.62:(chanceN!=null?chanceN:.75);
      const out={pts:0,parts:{}};
      this.evList(raw.effects,pWin,W,out,1);
      if(raw.check||A(raw.success).length||A(raw.failure).length){
        const p=chanceN!=null?chanceN:.5;
        this.evList(raw.success,pWin,W,out,p);
        this.evList(raw.partial,pWin,W,out,Math.max(0,(1-p))*.4);
        this.evList(raw.failure,pWin,W,out,1-p);
      }
      return out;
    }catch{return{pts:0,parts:{}}}
  },
  busy(){const r=run();return Boolean(r.active||r.tran||r.bienCo||r.thongBao||r.thongBaoDai)},
  chanceScore(ch){
    if(ch==null||ch==='')return 0.45;
    const s=String(ch);
    const m=s.match(/(\d+(?:[.,]\d+)?)\s*%/);
    if(m)return Math.min(1,Math.max(0,parseFloat(m[1].replace(',','.'))/100));
    if(/dễ|de\b/i.test(s))return 0.85;
    if(/vừa\s*sức|vua\s*suc/i.test(s))return 0.55;
    if(/khó|kho\b/i.test(s))return 0.25;
    if(/phó mặc|pho mac|vận may/i.test(s))return 0.4;
    return 0.45;
  },
  riskLevel(c){
    const lv=c?.risk?.level;
    return lv?String(lv):'';
  },
  stripText(t){return String(t||'').replace(/[\uE000-\uF8FF]/g,'').replace(/<[^>]+>/g,'')},
  choiceSpendsResource(c){
    /* effects content: linh_thach.bac < 0 = trừ LT (source ht "linh_thach") */
    const out={linhThach:0,congHien:0,textHint:false,spends:false};
    try{
      const raw=this.rawChoice(c);
      if(raw){
        for(const sec of ['effects','success','partial','failure']){
          for(const eff of A(raw[sec])){
            if(!eff||typeof eff!=='object')continue;
            const lt=eff.linh_thach;
            if(lt!=null){
              const bac=typeof lt==='number'?lt:(lt.bac??lt.so??0);
              if(Number(bac)<0)out.linhThach+=Number(bac);
            }
            if(eff.cong_hien!=null){
              const v=typeof eff.cong_hien==='number'?eff.cong_hien:(eff.cong_hien.bac??eff.cong_hien.so??0);
              if(Number(v)<0)out.congHien+=Number(v);
            }
            if(eff.mua!=null||eff.doi!=null)out.textHint=true;
            for(const k of ['tho_nguyen','thoNguyen','tho_nguyen_mat']){
              if(eff[k]!=null){const v=typeof eff[k]==='number'?eff[k]:(eff[k].nam??eff[k].so??0);if(Number(v)<0){out.thoNguyen=(out.thoNguyen||0)+Number(v);out.textHint=true}}
            }
          }
        }
      }
    }catch{}
    const t=this.stripText(c.text||'');
    if(/(nộp|nop|trả|tra|đưa|dua|thuê|thue|mãi lộ|mai lo|mua đường|cược|bồi thường|boi thuong).{0,28}(linh\s*thạch|lt\.)/i.test(t))out.textHint=true;
    if(/^(mua|trả|đặt cược|thuê)\b/i.test(t))out.textHint=true;
    if(/\{lt\./i.test(String(c.text||'')))out.textHint=true;
    if(/(hao|mất|đốt|hiến|trả giá|đổi).{0,14}(thọ nguyên|tuổi thọ|năm thọ)/i.test(t))out.textHint=true;
    out.spends=out.linhThach<0||out.congHien<0||out.textHint;
    return out;
  },
  pickChoice(choices){
    const D={drops:[],scores:[],notes:[]};
    this._dec=D;this._decOpen=true;
    let r=null;
    try{r=this._pickChoice(choices,D)}finally{this._decOpen=false}
    D.picked=r?r.index:null;
    return r;
  },
  _pickChoice(choices,D){
    /* Gợi ý game (encounterView): available, risk (zgt), chance (Imt), thoat, phucHet.
       Ưu tiên: an_toan / dễ / có phần thưởng; thoát khi hết việc hoặc không an toàn. */
    const list=A(choices).filter(c=>c&&c.available!==false&&c.index!=null);
    if(!list.length)return null;
    const strip=t=>this.stripText(t).trim();
    const lv=c=>String(c?.risk?.level||c?.risk||'').toLowerCase();
    const isThoat=c=>{
      if(c.thoat===true)return true;
      const t=strip(c.text);
      return /^(đi|thôi|hủy|đóng|bỏ qua|rời|đi tiếp|đi qua|rời đi|lui ra|cáo từ|không mua|không nhận|để sau)\s*$/i.test(t);
    };
    /* Lựa chọn "không làm gì" viết thành câu thường (vd. «Bỏ đi, mặc cát lấp»): effects rỗng hoặc chỉ có lời kể → coi là lối rút, giá trị 0 */
    const isNoop=c=>{
      try{
        const raw=this.rawChoice(c);if(!raw||raw.check)return false;
        const L=[...A(raw.effects),...A(raw.success),...A(raw.failure),...A(raw.partial)];
        return L.every(x=>x&&typeof x==='object'&&Object.keys(x).every(k=>k==='log'||k==='say'||k==='lore'||k==='if'));
      }catch{return false}
    };
    const chanceOf=c=>{
      const ch=c.chance;
      if(ch==null)return null;
      if(typeof ch==='number')return ch;
      const s=String(ch).toLowerCase();
      if(s==='dễ'||s==='de')return 0.9;
      if(s.includes('vừa'))return 0.55;
      if(s==='khó'||s==='kho')return 0.2;
      if(s.includes('phó mặc')||s.includes('van may'))return 0.4;
      const n=parseFloat(String(ch).replace('%','').replace(',','.'));
      if(Number.isFinite(n))return n>1?n/100:n;
      return null;
    };
    const activeId=run().active?.id||'';
    let encKind='';
    try{encKind=String(C.encounters?.get?.(activeId)?.kind||'')}catch{}
    const isShop=encKind==='cua_hang'||this.isNonFarmEnc(activeId)||(this.isDuocVienEnc(activeId)&&!this.opts.includeDuocVien);

    // Cửa hàng / non-farm: thoát ngay
    if(isShop){
      const esc=list.find(isThoat)||list.find(c=>c.thoat);
      if(esc){this.push('Rời chỗ không farm → '+strip(esc.text),'ok');return esc}
    }

    // Lọc bỏ tử địa / hiểm nếu còn lựa chọn khác
    let pool=list.slice();
    const narrow=(next,why)=>{if(next.length&&next.length<pool.length){pool.forEach(c=>{if(!next.includes(c))D.drops.push({i:c.index,w:why})});pool=next}};
    const pol=this.P();
    const notDead=pool.filter(c=>{
      const l=lv(c);
      if(this.opts.skipTuDia&&(l==='tu_dia'||l==='hiem'))return false;
      return true;
    });
    narrow(notDead,'tử địa / hiểm');

    /* Cửa «cược»: kiểm tra chỉ số, thất bại thì bị ép vào trận (nhất là thế yếu — uu_the:"dich"), có thể chết.
       Bỏ nếu còn cửa khác; cửa trả tiền mua đường vì thế cũng được xét lại ở spendBad. */
    const failCombat=c=>{
      try{
        const raw=this.rawChoice(c);if(!raw)return null;
        const f=A(raw.failure).find(e=>e&&typeof e==='object'&&e.combat!=null);
        return f?{dich:f.uu_the==='dich'}:null;
      }catch{return null}
    };
    const trapOf=c=>{
      const f=failCombat(c);if(!f)return false;
      const ch=chanceOf(c);
      return f.dich||ch==null||ch<0.5||this.injuryLevel()>0;
    };
    const dangerous=c=>{
      const l=lv(c);
      if(l==='hiem'||l==='tu_dia'||l==='unknown')return true;
      if(l==='ngang_suc'&&this.injuryLevel()>0)return true;
      return trapOf(c);
    };
    {
      const notTrap=pool.filter(c=>!trapOf(c));
      if(notTrap.length&&notTrap.length<pool.length)narrow(notTrap,'thất bại bị ép vào trận nguy');
    }

    // Có an_toan → chỉ chọn trong nhóm an_toan (gợi ý combat của game)
    const safe=pool.filter(c=>lv(c)==='an_toan');
    let preSafe=null;
    if(safe.length){preSafe=pool.slice();narrow(safe,'có cửa an_toan hơn')}
    else{
      // Không an_toan: bỏ ngang_suc nếu còn lựa chọn không combat
      const healthy=this.injuryLevel()===0;
      const soft=pool.filter(c=>!lv(c)||lv(c)==='ngang_suc');
      const noCombat=pool.filter(c=>!lv(c));
      const even=pool.filter(c=>lv(c)==='ngang_suc');
      // Chưa bị thương: ngang sức vẫn nhận (thưởng thường tốt hơn lui đi); đang bị thương: né
      if(healthy&&even.length)narrow(pool.filter(c=>!lv(c)||lv(c)==='ngang_suc'),'combat quá khó');
      else if(noCombat.length)narrow(noCombat,'tránh combat');
      else if(soft.length)narrow(soft,'combat quá khó');
      else{
        const esc=list.find(isThoat);
        if(esc){this.push('Không an toàn → thoát','dbg');return esc}
      }
    }

    // Bỏ phucHet nếu còn cửa khác (duyên đã hết)
    const notHet=pool.filter(c=>!c.phucHet);
    narrow(notHet,'đã hết duyên');

    // Chính sách tài nguyên: tốn LT/công hiến/thọ nguyên chỉ bị loại khi người dùng KHÔNG cho phép
    let _freeBest=null;
    const freeBest=()=>{
      if(_freeBest!=null)return _freeBest;
      let m=0;
      for(const x of list){try{const q=this.choiceSpendsResource(x);if(q.spends||q.thoNguyen)continue;const e=this.choiceEV(x,null,lv(x));if(e.pts>m)m=e.pts}catch{}}
      return _freeBest=m;
    };
    /* Tốn nhỏ/mất ít mà lời rõ (giá trị kỳ vọng đã trừ phí): cho qua nếu bật «Tốn nhỏ khi lời rõ».
       Lời từ 25 điểm, hoặc từ 8 điểm khi hơn hẳn (≥20) mọi cửa không tốn — tránh phải chọn cửa tệ như bỏ mặc người chết đói. */
    const smallOk=c=>{
      const ev=this.choiceEV(c,null,lv(c)).pts;
      return ev>=25||(ev>=8&&ev-freeBest()>=20);
    };
    const spendBad=c=>{
      const q=this.choiceSpendsResource(c);if(q.thoNguyen&&!pol.thoNguyen)return true;
      if(pol.tonLT||!q.spends||q.thoNguyen)return false;
      /* Mua đường bằng ít linh thạch khi mọi cửa còn lại đều nguy hiểm (đánh không rõ sức / cược thua là bị ép đánh): trả tiền để giữ mạng */
      if(pol.tonNho!==false&&!q.congHien&&q.linhThach<0&&-q.linhThach<=60&&!dangerous(c)&&
         !list.some(x=>x!==c&&!x.phucHet&&!dangerous(x)&&!this.choiceSpendsResource(x).spends))return false;
      if(pol.tonNho!==false&&!q.congHien&&q.linhThach<0){
        const cap=Math.min(60,Math.max(5,Number(me().linhThach||0)*.03));
        if(-q.linhThach<=cap&&smallOk(c))return false;
      }
      return true;
    };
    const free=pool.filter(c=>!spendBad(c));
    if(free.length)narrow(free,'tốn tài nguyên');
    else{
      const esc=list.find(isThoat);
      if(esc){this.push('Chỉ còn lựa chọn tốn tài nguyên → thoát','dbg');return esc}
    }

    // Chính sách rủi ro (người dùng chọn): trọng thương, tâm ma, oán nghiệp, mất vật, môn phái, sát nhân
    {
      const viol=c=>{
        const h=this.choiceHazard(c);c._hz=h;const v=[];
        if(h.injury>=2&&!pol.thuongNang)v.push('có thể trọng thương');
        if(h.tamMa>0&&!pol.tamMa)v.push('tăng tâm ma');
        if(h.karma&&!pol.oan)v.push('gieo oán / đắc tội');
        if(h.lose&&!pol.matVat&&!(pol.tonNho!==false&&this.choiceEV(c,null,lv(c)).pts>=40))v.push('mất vật phẩm');
        if(h.join&&!pol.giaNhap)v.push('đổi môn phái');
        if(h.kill&&!pol.giet)v.push('sát nhân');
        c._viol=v;return v;
      };
      pool.forEach(viol);
      let ok=pool.filter(c=>!c._viol.length);
      if(!ok.length&&preSafe){
        /* Mọi cửa an_toan đều trái chính sách (vd. đánh → tăng tâm ma / sát nhân): xét lại cửa không combat sạch vi phạm */
        const alt=preSafe.filter(c=>!pool.includes(c)&&!c.phucHet&&!spendBad(c)&&!viol(c).length);
        if(alt.length){
          pool.forEach(c=>D.drops.push({i:c.index,w:'chính sách: '+c._viol.join(', ')}));
          this.push('Cửa combat trái chính sách → chọn cửa không combat','dbg');
          pool=alt;ok=alt.slice();
        }
      }
      if(ok.length&&ok.length<pool.length){
        pool.forEach(c=>{if(c._viol.length)D.drops.push({i:c.index,w:'chính sách: '+c._viol.join(', ')})});
        pool=ok;
      }else if(!ok.length){
        const esc=list.find(isThoat);
        const escOk=esc&&!(viol(esc).length);
        if(escOk){this.push('Mọi cửa đều trái chính sách → thoát','dbg');return esc}
        // không thoát được: chọn cửa ít vi phạm nhất, ưu tiên không trọng thương
        this.push('Mọi cửa đều trái chính sách và không có lối thoát → chọn cửa ít vi phạm nhất','dbg');
        const min=Math.min(...pool.map(c=>c._viol.length+(c._hz.injury>=2?2:0)));
        narrow(pool.filter(c=>c._viol.length+(c._hz.injury>=2?2:0)===min),'ít vi phạm chính sách nhất');
      }
    }

    // Né quái (vd. Bạch Hạc Linh: đánh bị trừ Khí Vận). Xét cả tên quái trong gợi ý game: «Lùng con đầu đàn» không ghi tên trong chữ nút.
    {
      const av=this.avoidList();
      if(av.length){
        const nameOf=c=>String((c&&c.risk&&c.risk.enemy)||'');
        const hit=c=>{const t=(strip(c.text)+' '+nameOf(c)).toLowerCase();return av.some(n=>t.includes(n))};
        const banned=pool.filter(hit);
        if(banned.length){
          const rest=pool.filter(c=>!hit(c));
          if(rest.some(c=>!isThoat(c))){
            // Còn lựa chọn khác dùng được (vd. săn quái thường khi đầu đàn bị né) → chỉ bỏ lựa chọn bị né
            this.push('Né quái: '+banned.map(c=>(nameOf(c)||strip(c.text))).join(', ')+' → chọn lựa chọn khác','dbg');
            narrow(rest,'quái cần né');
          }else{
            // Chỉ còn quái cần né → Thôi (không tốn lượt săn), rời ô và nhớ để không quay lại
            const esc=list.find(isThoat)||list.find(c=>c.thoat);
            if(esc){this._avoidReroll=true;this.push('Có quái cần né ('+banned.map(c=>nameOf(c)||strip(c.text)).join(', ')+') → Thôi, rời ô','dbg');return esc}
            narrow(rest,'quái cần né');
          }
        }
      }
    }
    const scored=pool.map(c=>{
      let score=0;
      const l=lv(c);
      const ch=chanceOf(c);
      if(spendBad(c))score-=200;
      // Risk — nguồn zgt game
      if(l==='an_toan')score+=100;
      else if(l==='ngang_suc')score+=(this.injuryLevel()===0?70:30);
      else if(!l)score+=50; // không combat
      else score-=50;
      // Chance — nguồn Imt game (dễ / % )
      if(ch!=null){
        score+=Math.round((ch-0.5)*90); // 90% → +36, 50% → 0, 20% → −27
        if(ch<0.3&&l!=='an_toan')score-=30;
      }
      // Thoát: chỉ khi không còn việc
      if(isThoat(c)){
        /* Thoát phạt nặng khi còn việc; nhưng nếu mọi cửa khác đều lỗ rõ (≥4 điểm, thường tốn cả năm) thì thoát là lựa chọn đúng */
        if(this._thoatOk==null||this._thoatList!==list){
          this._thoatList=list;
          this._thoatOk=!list.some(x=>{if(isThoat(x))return false;try{return this.choiceEV(x,null,lv(x)).pts>-4}catch{return true}});
        }
        score-=this._thoatOk?5:80;
      }
      // Đang bị thương: tránh cửa có giao chiến
      if(this.injuryLevel()>=1&&l&&l!=='an_toan')score-=60;
      // Lui lấy phần thưởng đã có thì đáng giá hơn đánh tiếp
      if(/lấy (tiền|thưởng|lời)|nhận thưởng|thu hoạch/i.test(strip(c.text)))score+=45;
      else if(/rút lui/i.test(strip(c.text))&&(this.rec&&this.inFight?.()||run().tran))score+=45; // «Rút lui» chỉ được cộng khi đang giữa trận, không phải cửa đầu của nhiệm vụ
      // Lui đi/bỏ đi tay không: kém hơn làm việc
      if(/^(lặng lẽ lui|lui đi|bỏ đi|làm ngơ|mặc kệ|lờ đi)/i.test(strip(c.text)))score-=40;
      // Giá trị kỳ vọng từ effects thật của game (tu vi, linh thạch, đồ, chỉ số, khí vận, lịch luyện…), giới hạn ±70 để không đè luật an toàn
      const ev=this.choiceEV(c,ch,l);
      /* Giá trị kỳ vọng quyết định thật sự; lỗ nhỏ (≤4 điểm, thường chỉ là thời gian) bỏ qua để không bỏ chuyện dẫn truyện; có chuỗi/cờ thì cộng thêm giá trị tiềm năng.
         Lối rút tay không (effects rỗng) có giá trị 0 nên thắng mọi cửa lỗ thật (thương tích, mất tiền, tốn thời gian lớn). */
      {let p=ev.pts,pot=false;
       try{const raw=this.rawChoice(c);pot=!!(raw&&/start_chain|advance_chain|goto_encounter|goto_scene|"flag"|lore/.test(JSON.stringify(raw))&&!isNoop(c))}catch{}
       if(pot){if(p<0&&p>=-4)p=0;p+=4}
       score+=Math.max(-110,Math.min(110,p*.9))}
      c._ev=ev;
      if(A(c.vat).length)score+=4;
      if(c.phucHet)score-=60;
      // Mua/cược
      if(/^(mua|trả|đặt cược|thuê|cược)\b/i.test(strip(c.text)))score-=40;
      // Đầu đàn
      if(/đầu đàn|lùng con đầu đàn/i.test(strip(c.text))){
        if((this.opts.apex==='prefer'||this.opts.apex==='always')&&(l==='an_toan'||l==='ngang_suc'))score+=25;
        else if(this.opts.apex==='never')score-=60;
        else score-=30; // fallback: săn thường trước
      }
      // Thứ tự content (index nhỏ = lựa chọn chính thường đứng trước)
      score+=Math.max(0,8-Number(c.index||0));
      return{c,score};
    }).sort((a,b)=>b.score-a.score||a.c.index-b.c.index);

    D.scores=scored.map(x=>({i:x.c.index,s:Math.round(x.score),ev:x.c._ev?+x.c._ev.pts.toFixed(1):null}));
    const best=scored[0]?.c||null;
    if(best){
      const ch=chanceOf(best);
      this.push('pick → ['+(best.index+1)+'] '+strip(best.text).slice(0,42)+(best.risk&&best.risk.enemy&&!strip(best.text).includes(best.risk.enemy)?' ('+best.risk.enemy+')':'')+' risk='+(lv(best)||'none')+(ch!=null?(' ch='+ch):'')+' ev='+(best._ev?best._ev.pts.toFixed(1):'-')+' score='+scored[0].score.toFixed(1),'dbg',{scores:scored.slice(0,6).map(x=>({i:x.c.index,t:strip(x.c.text).slice(0,40),s:Math.round(x.score)})),poolSize:pool.length,listSize:list.length,enc:activeId,kind:encKind,
        /* chi tiết quyết định: mọi lựa chọn của sự kiện, vì sao bị loại, điểm, giá trị kỳ vọng và các thành phần */
        dec:(()=>{try{
          const drop=new Map((D.drops||[]).map(d=>[d.i,d.w]));
          return{ev:activeId,ten:T(this.encDef(activeId)?.ten||''),pick:best.index,
            choices:list.map(c=>{let ev=c._ev;try{if(!ev)ev=this.choiceEV(c,null,lv(c))}catch{}
              let sp=null;try{const q=this.choiceSpendsResource(c);if(q.spends)sp={lt:q.linhThach,ch:q.congHien,tho:q.thoNguyen||0}}catch{}
              const sc=scored.find(x=>x.c===c);
              return{i:c.index,t:strip(c.text).slice(0,70),risk:lv(c)||null,enemy:c.risk?.enemy||null,ev:ev?+ev.pts.toFixed(1):null,parts:ev?Object.fromEntries(Object.entries(ev.parts||{}).map(([k,v])=>[k,+Number(v).toFixed(1)])):null,
                hz:c._hz?Object.fromEntries(Object.entries(c._hz).filter(([,v])=>v)):null,viol:c._viol&&c._viol.length?c._viol:null,spend:sp,noop:isNoop(c)||undefined,drop:drop.get(c.index)||null,score:sc?Math.round(sc.score):null,chance:chanceOf(c)}})}
        }catch(e){return{err:String(e.message||e)}}})()});
      try{if(this._dec)this.outcomeCheck(true)}catch{} // lựa chọn trước trong cùng sự kiện: chốt kết quả trước khi ghi lựa chọn mới
      this._dec={t:Date.now(),ev:activeId,ten:T(this.encDef(activeId)?.ten||''),text:strip(best.text).slice(0,60),snap:this.outSnap()};
    }
    return best;
  },
  /* Blacklist theo NĂM GAME (source: HUNT_RECOVERY_YEARS qit=2, HUNTS_PER_SLOT Qp=3)
     Bp = count - (nam-stamp)/qit; còn lần = floor(Qp - Bp) */
  encounterCooldownYears(encId){
    try{
      const lim=C.encounters?.get?.(encId)?.limits;
      if(lim&&N(lim.hoi_chieu_nam))return Math.max(0.25,+lim.hoi_chieu_nam);
    }catch{}
    return null;
  },
  huntRecoveryYears(){
    try{
      const v=g?.balance?.HUNT_RECOVERY_YEARS??g?.__modPrivate?.HUNT_RECOVERY_YEARS;
      if(N(v)&&v>0)return +v;
    }catch{}
    return 2; // default source qit=2
  },
  huntsPerSlot(){
    try{
      const v=g?.balance?.HUNTS_PER_SLOT??g?.__modPrivate?.HUNTS_PER_SLOT;
      if(N(v)&&v>0)return +v;
    }catch{}
    return 3;
  },
  banSlot(slot,years){
    if(!slot)return;
    const y=N(years)?+years:this.huntRecoveryYears();
    // years game, không phải ms tường
    const until=nowYear()+Math.max(0.05,y);
    this.slotBanNam=this.slotBanNam||Object.create(null);
    this.slotBanNam[slot]=Math.max(this.slotBanNam[slot]||0, until);
    this.push('Tạm bỏ ô '+slot+' · đến năm '+until.toFixed(2)+' (còn ~'+y+' năm)','dbg');
  },
  isSlotBanned(slot){
    if(!slot)return false;
    const until=this.slotBanNam&&this.slotBanNam[slot];
    if(until!=null&&until>nowYear())return true;
    // legacy ms (phiên cũ) — bỏ qua nếu đã hết
    const ms=this.slotBan&&this.slotBan[slot];
    return !!(ms&&ms>Date.now());
  },
  banAct(slot,actId,years){
    if(!slot||!actId)return;
    const y=N(years)?+years:this.huntRecoveryYears();
    const until=nowYear()+Math.max(0.05,y);
    this.actBanNam=this.actBanNam||Object.create(null);
    this.actBanNam[slot+'|'+actId]=Math.max(this.actBanNam[slot+'|'+actId]||0, until);
  },
  isActBanned(slot,actId){
    if(!slot||!actId)return false;
    const until=this.actBanNam&&this.actBanNam[slot+'|'+actId];
    if(until!=null&&until>nowYear())return true;
    const ms=this.actBan&&this.actBan[slot+'|'+actId];
    return !!(ms&&ms>Date.now());
  },

  startSanYeuHere(enc){
    enc=enc||'ev.san_yeu';
    const slot=run().viTri;
    this.push('Tương tác lại ô đang đứng @ '+slot+' · '+enc,'dbg');
    try{
      if(typeof g.reopenPlace==='function'){g.reopenPlace();this.push('reopenPlace','dbg')}
    }catch(e){this.push('reopenPlace: '+(e.message||e),'dbg')}
    if(run().active){this.push('reopenPlace mở encounter','ok');return true}
    try{
      if(typeof g.enterNode==='function'){g.enterNode(slot);this.push('enterNode(self) '+slot,'dbg')}
    }catch(e){this.push('enterNode self: '+(e.message||e),'dbg')}
    if(run().active){this.push('enterNode(self) mở encounter','ok');return true}
    try{
      if(typeof g.chooseActivity==='function'){
        g.chooseActivity(enc);
        this.push('chooseActivity('+enc+')','ok');
        return true;
      }
    }catch(e){this.push('chooseActivity: '+(e.message||e),'dbg')}
    if(run().active)return true;
    try{
      g.doAction(enc);
      this.push('doAction('+enc+') @ '+slot,'ok');
      return true;
    }catch(e){
      this.push('doAction fail: '+(e.message||e),'err');
      throw e;
    }
  },
  startHuntHere(beastId){
    const slot=run().viTri;
    const block=this.huntBlockedHere();
    if(block){
      this.push('Không săn được tại chỗ: '+block,'dbg');
      this.banSlot(slot,0.5);
      this.markHuntFail(slot,beastId,block);
      return false;
    }
    try{
      if(typeof g.targetedHunt==='function'){
        g.targetedHunt(beastId,false);
        this.push('targetedHunt('+beastId+')','ok');
        // Đánh dấu đã thử — nếu tick sau không có active thì coi như cạn/thất bại
        this._pendingHunt={slot,beastId,at:Date.now(),nam:nowYear()};
        return true;
      }
    }catch(e){
      this.push('targetedHunt: '+(e.message||e),'dbg');
      this.markHuntFail(slot,beastId,e.message||e);
      return false;
    }
    return this.startSanYeuHere('ev.san_yeu');
  },
  markHuntFail(slot,beastId,reason){
    this.huntFail=this.huntFail||Object.create(null);
    const k=(slot||'')+'|'+(beastId||'*');
    const n=(this.huntFail[k]||0)+1;
    this.huntFail[k]=n;
    if(n>=2){
      this.banBeast=this.banBeast||Object.create(null);
      this.banBeast[k]=Date.now()+180000;
      this.push('Bỏ mục tiêu săn '+k+' (fail ×'+n+')','dbg',{reason:String(reason||'')});
    }
    // Nhiều fail tại cùng ô → tạm rời
    const slotFails=Object.entries(this.huntFail).filter(([key,v])=>key.startsWith((slot||'')+'|')&&v>0).reduce((a,[,v])=>a+v,0);
    if(slotFails>=3||this.sanYeuLeft(slot)<=0){
      this.banSlot(slot,0.35);
      this.needInteractHere=false;
    }
  },
  isBeastBanned(slot,beastId){
    const k=(slot||'')+'|'+(beastId||'*');
    return !!(this.banBeast&&this.banBeast[k]>Date.now());
  },
  clearPendingHuntIfStale(){
    const p=this._pendingHunt;
    if(!p)return;
    if(run().active||run().tran){this._pendingHunt=null;return}
    if(run().thongBao||run().thongBaoDai)return;
    if(Date.now()-p.at<600)return;
    this.markHuntFail(p.slot,p.beastId,'không vào được encounter');
    this._pendingHunt=null;
  },
  /* Đang trong UI nơi chốn (oNoi) — tab Chuyện lớn / Thời thế / Trước mắt */
  inPlace(){
    try{
      const r=run();
      return !!(r.oNoi&&r.oNoi===r.viTri);
    }catch{return false}
  },
  placeActs(){
    try{
      const v=typeof g.noiView==='function'?g.noiView():null;
      return A(v?.hoatDong);
    }catch{return []}
  },
  markNodeFail(slot,enc,reason){
    this.nodeFail=this.nodeFail||Object.create(null);
    const k=(slot||'')+'|'+(enc||'*');
    const n=(this.nodeFail[k]||0)+1;
    this.nodeFail[k]=n;
    this.push('Node fail ×'+n+': '+k+(reason?(' · '+reason):''),'dbg');
    if(n>=2){
      this.banBeast=this.banBeast||Object.create(null);
      this.banBeast[k]=Date.now()+300000; // 5 phút bỏ encounter này
      this.banSlot(slot,this.huntRecoveryYears());
      try{if(this.inPlace())g.leavePlace?.()}catch{}
      this.needInteractHere=false;
    }
  },
  isNodeBanned(slot,enc){
    const k=(slot||'')+'|'+(enc||'*');
    return !!(this.banBeast&&this.banBeast[k]>Date.now());
  },
  /* Vào encounter node / hoạt động nơi — không spam enterNode */
  startNodeHere(enc,slot){
    slot=slot||run().viTri;
    enc=enc||null;
    if(this.isNodeBanned(slot,enc))return false;
    // 1) Đang trong menu nơi → chooseActivity (Chuyện lớn = overlay → bz)
    if(this.inPlace()&&enc){
      try{
        if(typeof g.chooseActivity==='function'){
          g.chooseActivity(enc);
          this.push('chooseActivity('+enc+') trong nơi','ok');
          this._pendingNode={slot,enc,at:Date.now()};
          return true;
        }
      }catch(e){
        this.push('chooseActivity: '+(e.message||e),'dbg');
        this.markNodeFail(slot,enc,e.message||e);
        return false;
      }
    }
    // 2) Chưa vào nơi → enterNode / reopenPlace
    try{
      if(typeof g.enterNode==='function'){
        g.enterNode(slot);
        this.push('enterNode('+slot+')','dbg');
        this._pendingNode={slot,enc,at:Date.now()};
        return true;
      }
    }catch(e){this.push('enterNode: '+(e.message||e),'dbg')}
    try{
      if(typeof g.reopenPlace==='function'){
        g.reopenPlace();
        this.push('reopenPlace','dbg');
        this._pendingNode={slot,enc,at:Date.now()};
        return true;
      }
    }catch(e){this.push('reopenPlace: '+(e.message||e),'dbg')}
    // 3) doAction fallback
    if(enc){
      try{
        g.doAction(enc);
        this.push('doAction('+enc+')','ok');
        this._pendingNode={slot,enc,at:Date.now()};
        return true;
      }catch(e){
        this.push('doAction node: '+(e.message||e),'dbg');
        this.markNodeFail(slot,enc,e.message||e);
        return false;
      }
    }
    this.markNodeFail(slot,enc,'không mở được');
    return false;
  },
  clearPendingNodeIfStale(){
    const p=this._pendingNode;
    if(!p)return;
    // Đã vào encounter/trận → thành công, xóa pending (không báo fail)
    if(run().active||run().tran||run().bienCo){
      this._pendingNode=null;
      if(run().active&&this.nodeFail)this.nodeFail[(p.slot||'')+'|'+(p.enc||'*')]=0;
      return;
    }
    if(run().thongBao||run().thongBaoDai)return;
    if(Date.now()-p.at<900)return;
    // Hết lượt farm tại nơi (vd. san_yeu cạn sau 1 trận) → không phải fail node
    if(this.inPlace()){
      const left=this.placeFarmActs();
      if(!left.length){
        this._pendingNode=null;
        return;
      }
      // Còn săn/act cùng chỗ → tiếp tục tại chỗ, không đi nơi khác
      if(p.enc&&!this.isNonFarmEnc(p.enc)){
        const leftSy=this.sanYeuLeft(run().viTri||p.slot);
        const still=this.placeFarmActs().some(a=>a.id===p.enc)
          ||(p.enc==='ev.san_yeu'&&leftSy>0&&this.canHuntHere(run().viTri));
        if(still){
          p.at=Date.now();
          p.retries=(p.retries|0)+1;
          if(p.retries>8){
            this.push('retry quá nhiều '+p.enc+' → bỏ pending + tạm bỏ act','dbg');
            this.banAct(run().viTri||p.slot,p.enc,p.enc==='ev.san_yeu'?this.huntRecoveryYears():1);
            if(p.enc==='ev.san_yeu')this.banSlot(run().viTri||p.slot,this.huntRecoveryYears());
            this._pendingNode=null;
            return;
          }
          try{
            if(p.enc==='ev.san_yeu'&&leftSy>0){try{g.reopenPlace?.()}catch{}}
            g.chooseActivity?.(p.enc);
            this.push('tiếp tục '+p.enc+(p.enc==='ev.san_yeu'?(' · còn '+leftSy):''),'dbg');
            return;
          }catch(e){this.push('tiếp tục act: '+(e.message||e),'dbg')}
        }
      }
      this._pendingNode=null;
      return;
    }
    // Đã rời nơi mà vẫn pending → bỏ, không ban
    this._pendingNode=null;
  },
  dismissNotices(){
    let n=0;
    try{if(run().thongBao){g.dongThongBao?.();n++;this.push('Đóng thông báo thưởng','ok')}}catch(e){this.push('dongThongBao: '+(e.message||e),'err')}
    try{if(run().thongBaoDai){g.closeLongNotice?.();n++;this.push('Đóng thông báo dài','ok')}}catch(e){this.push('closeLongNotice: '+(e.message||e),'err')}
    return n;
  },
  handlePursuitPanel(){
    // API riêng: pursuitOptions + choosePursuit('chase'|'release')
    let opts=null;
    try{opts=typeof g.pursuitOptions==='function'?g.pursuitOptions():null}catch{}
    const list=A(opts);
    if(!list.length)return false;
    const injured=this.injuryLevel()>=1;
    const preferRelease=this.opts.pursuit==='release'||this.opts.pursuit==='auto'&&injured||this.injuryLevel()>=2;
    let id=preferRelease?'release':'chase';
    if(!list.some(x=>(x.id||x)===id))id=list[0].id||list[0];
    try{
      g.choosePursuit(id);
      this.push('Pursuit: '+id+(preferRelease?' (ưu tiên an toàn)':''),'ok');
      return true;
    }catch(e){
      this.push('choosePursuit: '+(e.message||e),'err');
      return false;
    }
  },
  combatNoProgress(why){
    this._noProg=(this._noProg||0)+1;
    this.push('Trận chưa tiến triển ('+why+') ×'+this._noProg,'dbg');
    if(this._noProg>=3){this._noProg=0;return 'stuck'}
    return 'combat-wait';
  },
  handleCombat(){
    const tran=run().tran;
    const waitingCombat=run().active?.waiting?.kind==='combat';
    if(waitingCombat&&!tran)this._combatStarted=null;
    if(tran?.ketThuc){
      this._combatStarted=null;this._turnSig=null;this._turnSame=0;this._noProg=0;
      try{g.xongTran();this.push('xongTran (kết trận'+(typeof tran.ketThuc==='string'?': '+tran.ketThuc:'')+')','ok');return 'combat-end'}
      catch(e){this.push('xongTran: '+(e.message||e),'err');return 'stuck'}
    }
    if(!tran)return 'combat-wait';
    /* Màn vào trận: run.tran đã có sẵn nhưng daGiaoChien=false. PHẢI Giao chiến (hoặc Tốc chiến) trước rồi mới ra chiêu được.
       Khớp bản ghi tay: giao_chien → chieu… → danh_thuong → ket_luot → … → xongTran. */
    const started=typeof tran.daGiaoChien==='boolean'?tran.daGiaoChien:!!this._combatStarted;
    if(started){
      /* Game có sẵn nút "Tự" (tự động đánh): đang bật thì để game tự đánh, tool không ra chiêu xen vào */
      if(gameAutoOn()){
        const sig=[tran.hiep,tran.luot,Math.round(Number(tran.ta?.khiHuyet)||0),A(tran.dich).map(d=>Math.round(Number(d?.khiHuyet)||0)).join(',')].join('|');
        if(sig===this._autoSig){if(++this._autoSame>=40){this._autoSame=0;this.push('Game tự đánh nhưng trận đứng yên — dừng để xử tay','err');return 'stuck'}}else{this._autoSig=sig;this._autoSame=0}
        return 'combat-wait';
      }
      const turn=this.playCombatTurn();
      return turn||'combat-wait';
    }
    this._turnSig=null;this._turnSame=0;
    let dk=null;
    try{dk=typeof g.duKienTran==='function'?g.duKienTran():null}catch{}
    const allowFast=this.opts.tocChien&&this.injuryLevel()<2&&dk?.duocTocChien!==false;
    if(allowFast){
      try{
        g.tocChienTran();
        this._combatStarted=true;
        this.push('Tốc chiến','ok');
        return 'combat-fast';
      }catch(e){this.push('Tốc chiến lỗi: '+(e.message||e)+' → giao chiến','dbg')}
    }else if(this.opts.tocChien&&dk&&dk.duocTocChien===false){
      this.push('Trận này không tốc chiến được → giao chiến','dbg');
    }
    try{
      if(typeof g.hanhDongTran!=='function')throw new Error('Không có hanhDongTran');
      g.hanhDongTran({loai:'giao_chien'});
      this._combatStarted=true;
      this.push('Giao chiến ('+(dk?(dk.thang?'dự kiến thắng':'dự kiến khó')+', hiệp~'+(dk.nHiep??'?'):'không có dự kiến')+')','ok');
    }catch(e){
      this.push('giao_chien: '+(e.message||e),'err');
      return this.combatNoProgress('giao_chien lỗi');
    }
    const t2=run().tran;
    if(t2&&!t2.ketThuc)return this.playCombatTurn()||'combat-manual';
    return 'combat-manual';
  },
  /* Một lượt của ta. Dữ liệu thật: run.tran.ta.chieu[] (id dạng "item.xxx#6", dang, phi, uy), ta.linhLuc, ta.hoi[id] = hiệp dùng lại được.
     (Bản cũ đọc tran.phe.ta.chieu — đường dẫn không tồn tại, nên danh sách chiêu luôn rỗng.) */
  playCombatTurn(){
    const tran=run().tran;
    if(!tran||tran.ketThuc||typeof g.hanhDongTran!=='function')return null;
    const ta0=tran.ta||{};
    const sig=[tran.hiep,tran.luot,Math.round(Number(ta0.khiHuyet)||0),Math.round(Number(ta0.linhLuc)||0),A(tran.dich).map(d=>Math.round(Number(d?.khiHuyet)||0)).join(',')].join('|');
    if(sig===this._turnSig){
      if(++this._turnSame>=4){this._turnSame=0;this.push('Trận không đổi sau 4 lượt thử — dừng để xử tay','err',{sig});return 'stuck'}
    }else{this._turnSig=sig;this._turnSame=0}
    if(tran.luot&&tran.luot!=='ta')return 'combat-wait';
    const ended=()=>{const t=run().tran;return !t||!!t.ketThuc};
    const act=a=>{
      if(a.loai==='thieu_dot'||a.loai==='bo_chay'){this.push('Chặn hành động tốn thọ nguyên/bỏ chạy: '+a.loai,'dbg');return false}
      try{g.hanhDongTran(a);return true}
      catch(e){this.push('Trận: '+a.loai+(a.id?' '+a.id:'')+' lỗi: '+String(e.message||e).slice(0,60),'dbg');return false}
    };
    const tried=new Set();
    const usable=()=>{
      const t=run().tran;if(!t||t.ketThuc)return [];
      const ta=t.ta||{},hiep=Number(t.hiep)||0,ll=Number(ta.linhLuc)||0;
      const hpR=(Number(ta.khiHuyet)||0)/Math.max(1,Number(ta.khiHuyetToiDa)||1);
      return A(ta.chieu).filter(c=>c&&c.id&&!tried.has(c.id)&&!c.bloodYears&&!/^Tế Huyết/.test(String(c.ten||''))&&(Number(c.phi)||0)<=ll&&(Number(ta.hoi?.[c.id])||0)<=hiep).map(c=>{
        const uy=Number(c.uy)||0;let w;
        if(c.dang==='hoi_phuc')w=hpR<0.5?900:-1;
        else if(c.dang==='thu')w=hpR<0.7?500:-1;
        else if(c.dang==='khong_che')w=200+uy;
        else w=300+uy*10;
        return{c,w};
      }).filter(x=>x.w>=0).sort((a,b)=>b.w-a.w).map(x=>x.c);
    };
    let n=0,cast=0;
    while(n++<10&&!ended()){
      const list=usable();if(!list.length)break;
      const c=list[0];tried.add(c.id);
      if(act({loai:'chieu',id:c.id})){cast++;this.push('Trận: chiêu '+(c.ten||c.id),'dbg')}
    }
    if(!ended()&&!run().tran?.ta?.daDanhThuong)act({loai:'danh_thuong'});
    if(!ended())act({loai:'ket_luot'});
    this._noProg=0;
    return ended()?'combat-end':'combat-turn';
  },
  _combatKey(tran){
    if(!tran)return 'x';
    try{return String(tran.id||tran.ten||'')+'|'+String(tran.nHiep??tran.hiep??'')+'|'+String(!!tran.ketThuc)}catch{return 'x'}
  },
  /* Gỡ kẹt có thứ tự thay vì dừng ngay: tiếp tục → đóng sự kiện → chọn cách an toàn. Chỉ tạm dừng khi cả chuỗi đều không đổi gì. */
  tryRecover(){
    const sig=[run().nam,run().viTri,run().active?.id,run().active?.waiting?.kind,run().tran?.hiep].join('|');
    if(this._recSig!==sig){this._recSig=sig;this._recN=0}
    const n=this._recN++;
    const w=run().active?.waiting?.kind;
    const steps=[
      ()=>g.resume?.(null),
      ()=>{if(w==='enemy_escape')g.resume('release');else if(w==='xu_tri')g.xuTri('tha');else throw new Error('-')},
      ()=>{if(run().active?.questMode)g.questModeAct({type:'quit'});else throw new Error('-')},
      ()=>{if(run().tran?.ketThuc)g.xongTran();else throw new Error('-')},
      ()=>g.closeEncounter?.()
    ];
    if(n>=steps.length)return false;
    try{steps[n]();this.push('Gỡ kẹt bước '+(n+1)+'/'+steps.length+(w?' ('+w+')':''),'dbg');return true}
    catch(e){return n+1<steps.length?this.tryRecover():false}
  },
  /* Mini game / lối chơi (truy tung, tiềm hành, tranh đoạt, điều tra, giải trận, phá cơ quan, sòng bạc, cờ vây, mancala, câu cá…):
     game có sẵn lệnh questModeAct({type}) — 'auto' (quest mode) / 'skip' / 'skip_session' (mini game) tính kết quả theo chỉ số, chỉ dùng được khi chưa ra tay; 'quit' là rút lui an toàn. */
  /* ───── Bí cảnh dạng chuyến đi (game 0.3.2+) ─────
     Dữ liệu 100% từ g.realmTripView(): zone hiện tại, actions[{action,disabled,days}], scene, zones[], paths[], day/limit/warn, injury.
     Chính sách: xử lý chuyện trước mắt an toàn → chữa thương → làm việc tại khu → đi khu kế (ưu tiên cơ duyên, né cấm chế/chỗ hiểm khi đang thương) → ra khi hết việc / sát hạn. */
  realmView(){try{return typeof g.realmTripView==='function'?g.realmTripView():null}catch{return null}},
  realmDo(act,why){
    try{g.realmAct(act);this.stats.ok++;this.push('Bí cảnh · '+act+(why?' ('+why+')':''),'ok');return true}
    catch(e){this.push('Bí cảnh · '+act+' lỗi: '+String(e.message||e).slice(0,100),'dbg');return false}
  },
  realmGoTo(id,why){
    try{g.realmGo(id);this.stats.ok++;this.push('Bí cảnh · đi tới '+id+(why?' ('+why+')':''),'ok');return true}
    catch(e){this.push('Bí cảnh · đi '+id+' lỗi: '+String(e.message||e).slice(0,100),'dbg');return false}
  },
  /* Dijkstra trên paths (bỏ đường khóa); trả về {id: {d, first}} theo số ngày từ khu hiện tại */
  realmDist(rv,from){
    const at=from||rv.zone?.id;const adj={};
    for(const p of A(rv.paths)){
      if(p.locked)continue;
      const d=Math.max(1,Number(p.days)||1);
      (adj[p.a]=adj[p.a]||[]).push([p.b,d]);(adj[p.b]=adj[p.b]||[]).push([p.a,d]);
    }
    const best={};best[at]={d:0,first:null};
    const todo=[at];const done=new Set();
    while(todo.length){
      todo.sort((x,y)=>best[x].d-best[y].d);
      const u=todo.shift();if(done.has(u))continue;done.add(u);
      for(const [v,d] of (adj[u]||[])){
        const nd=best[u].d+d;
        if(!best[v]||nd<best[v].d){best[v]={d:nd,first:u===at?v:best[u].first};todo.push(v)}
      }
    }
    return best;
  },
  realmStep(){
    const rv=this.realmView();
    if(!rv){return false}
    const o=this.opts;
    const R=this._realm||(this._realm={sig:'',same:0,tried:Object.create(null),pp:0,start:run().nam,seen:0});
    if(o.realm==='stop'){this.push('Đang trong bí cảnh — Auto dừng theo cài đặt để bạn tự chơi','err');toast('Auto dừng: đang trong bí cảnh','',4500);return 'pause'}
    const acts=A(rv.actions);
    const en=n=>acts.find(a=>a.action===n&&!a.disabled);
    if(R.gate===undefined){const ex=acts.find(a=>a.action==='exit');if(ex)R.gate=String(ex.disabled||'')}
    const hurt=Number(rv.injury?.level)||0;
    const left=(Number(rv.limit)||0)-(Number(rv.day)||0);
    if(!R.seen){R.seen=1;this.push('Vào bí cảnh «'+(rv.name||rv.template)+'» · hạn '+rv.limit+' ngày'+(rv.grand?' · đại bí cảnh':''),'ok')}

    /* chống kẹt: cùng một thế cục nhiều nhịp liền */
    const sig=[rv.day,rv.zone?.id,rv.scene?.kind,hurt,acts.map(a=>a.action+(a.disabled?'x':'')).join(',')].join('|');
    if(sig===R.sig){
      R.same++;
      if(R.same===8){
        this.push('Bí cảnh: đứng yên 8 nhịp — thử đường thoát','err');
        if(en('exit')&&this.realmDo('exit','kẹt'))return true;
      }
      if(R.same===14){
        this.push('Bí cảnh: vẫn kẹt — dùng lối thoát khẩn (escape)','err');
        if(this.realmDo('escape','kẹt'))return true;
      }
      if(R.same>=20){this.push('Bí cảnh: kẹt không gỡ được — tạm dừng, hãy tự xử lý','err');return 'pause'}
    }else{R.sig=sig;R.same=0}

    /* 1) Chuyện trước mắt */
    if(rv.scene){
      const k=rv.scene.kind;
      R.trap=R.trap||Object.create(null);const zk0=rv.zone?.id||'?';if(k==='trapped')R.trap[zk0]=(R.trap[zk0]||0)+1;R.trapN=R.trap[zk0]||0;
      const pref={
        meet:['avoid','ally','report','fight'],
        ambush:hurt>=2?['ambush_pay','ambush_back','ambush_fight']:['ambush_pay','ambush_fight','ambush_back'],
        trapped:(R.trapN>=2&&hurt<2)?['trap_force','trap_search','trap_event']:['trap_search','trap_event','trap_force'],   /* «tìm đường thoát» nhiều lần vẫn kẹt (vd Huyết lao) → phá bằng sức, mất 1 ngày + thương nhẹ */
        stuck:left>6?['stuck_wait','stuck_break']:['stuck_break','stuck_wait'],
        event:['scene_event'],
        opportunity:['opp_pay','opp_back']
      }[k]||[];
      const so=A(rv.scene.options).filter(x=>x&&!x.disabled);
      const pool=[...pref,...so.map(x=>x.action)];
      for(const n of pool){if(so.some(x=>x.action===n)&&this.realmDo(n,'chuyện «'+k+'»'))return true}
      this.push('Bí cảnh: chuyện «'+k+'» — không có lựa chọn dùng được','err',{scene:rv.scene});
      return true;
    }

    const here=rv.zone?.id;
    const tryOnce=(key,n=2)=>{const kk=here+'|'+key;R.tried[kk]=(R.tried[kk]||0)+1;return R.tried[kk]<=n};

    /* 1b) Tiểu giới đang sụp (sau khi hạ lõi…): bỏ việc, chạy ra cửa ngay. Khu mình đứng sắp sụp thì rời đi — kẹt lại sẽ bị hất văng, trọng thương, rơi đồ. */
    const evac=A(rv.alerts).some(a=>/sụp|đổ nát|vỡ/i.test(String(a)))||A(rv.zones).some(z=>z.collapsed);
    const fcHere=A(rv.forecast).some(f=>f&&f.zone===here);
    if(evac||fcHere){
      if(en('exit'))return this.realmDo('exit','tiểu giới đang sụp')||true;
      const ds=A(rv.zones).filter(z=>z.kind==='cua'&&!z.collapsed&&z.id!==here);
      let bestD=null,bestRt=Infinity;
      for(const d of ds){let rt=null;try{rt=g.realmRouteView(d.id)}catch{}if(!rt||rt.blocked||rt.overLimit)continue;const dd=Number(rt.days);if(Number.isFinite(dd)&&dd<bestRt){bestRt=dd;bestD=d}}
      if(bestD&&this.realmGoTo(bestD.id,'tiểu giới sụp — chạy ra cửa '+bestD.id+' · '+bestRt+'n'))return true;
      if(fcHere){/* không về được cửa: ít nhất rời khu sắp sụp sang khu gần nhất còn đứng */
        const dd2=this.realmDist(rv);const nb=Object.entries(dd2).filter(([id,v])=>v.first===id&&!A(rv.zones).find(z=>z.id===id)?.collapsed&&!A(rv.forecast).some(f=>f&&f.zone===id)).sort((x,y)=>x[1].d-y[1].d)[0];
        if(nb&&this.realmGoTo(nb[0],'rời khu sắp sụp'))return true}
    }

    /* 2) Sát hạn hoặc không còn gì làm → ra */
    const wantExit=o.realm==='skip'||rv.warn||left<=1;
    if(wantExit&&en('exit'))return this.realmDo('exit',o.realm==='skip'?'không vào bí cảnh':'sát hạn')||true;

    /* 3) Chữa thương trước khi dấn thân */
    if(hurt>=2){
      const rest=en('camp')||en('rest');
      if(rest&&left>3&&tryOnce(rest.action,3))return this.realmDo(rest.action,'thương thế '+hurt)||true;
    }

    /* quãng đường về cửa (tính từ cửa, đường đi hai chiều) — để không đi xa tới mức không kịp về */
    const doorZ=A(rv.zones).filter(z=>z.kind==='cua');
    const doorZ1=doorZ.find(z=>/hẹn/i.test(z.note||''))||doorZ[0];
    const back=doorZ1?this.realmDist(rv,doorZ1.id):null;
    const gm=String(R.gate||'');
    const isGoal=(/lõi|trận nhãn/i.test(gm)&&rv.zone?.kind==='loi')||(/chủ cũ/i.test(gm)&&rv.zone?.kind==='dan');
    const backHere=back&&back[here]?back[here].d:0;
    /* đường về cửa THẬT (game tính, có vòng qua chỗ cấm chế) — đối chiếu với đồ thị để hiệu chỉnh ước lượng; sát hạn thì về ngay, quá hạn bị đuổi ra và mất đồ */
    let realDoor=null;
    if(doorZ1&&doorZ1.id!==here){try{const rt0=g.realmRouteView(doorZ1.id);if(rt0&&!rt0.blocked&&Number.isFinite(Number(rt0.days)))realDoor=Number(rt0.days)}catch{}}
    const kf=(realDoor&&backHere>0)?Math.max(1,Math.min(3,realDoor/backHere)):1.3;
    if(realDoor!=null&&left-realDoor<=2&&!en('exit')&&!(isGoal&&en('main'))){
      if(this.realmGoTo(doorZ1.id,'sát hạn, về cửa '+doorZ1.id+' · '+realDoor+'n'))return true;
    }
    /* 4) Việc tại khu: ấn / cấm chế cơ duyên → việc chính → việc phụ → tìm kiếm */
    const dangerKind=['tinh_anh','thu','loi'].includes(rv.zone?.kind);
    /* khu cấm chế: «Giải cấm chế» là phép thử, hỏng thì mỗi lần mất 1–2 ngày mà khu vẫn chưa xong → thử một lần rồi cưỡng phá (thương +1) nếu thể trạng còn ổn */
    if(rv.zone?.kind==='cam'&&hurt<=1&&(R.tried[here+'|main']||0)>=1&&en('force')&&tryOnce('force',2))return this.realmDo('force','cưỡng phá cấm chế')||true;
    const order=['opp_open','opp_seal','main','extra','search','loot','open','nghi'];
    for(const n of order){
      const a=en(n);if(!a)continue;
      if(n==='main'&&!(isGoal&&hurt<=1)){
        if(/hiểm|tử|nguy/i.test(String(a.risk||''))&&(hurt>=1||!/ngang/i.test(String(a.risk||''))))continue;
        if(hurt>=2&&dangerKind)continue;
        if(hurt>=1&&['loi'].includes(rv.zone?.kind))continue;
      }
      const need=Number(a.daysMax)||Number(a.days)||1;
      if(n!=='opp_open'&&n!=='opp_seal'&&rv.zone?.kind!=='cua'&&!(isGoal&&n==='main'&&left>=need)&&left-need-backHere*kf<1)continue;   /* làm xong còn kịp về cửa */
      if(!tryOnce(n,n==='search'?2:3))continue;
      if(this.realmDo(n,rv.zone?.kindName||''))return true;
    }
    if(hurt>=1){const rest=en('camp')||en('rest');if(rest&&left>3&&tryOnce(rest.action,3))return this.realmDo(rest.action,'thương nhẹ')||true}

    /* 5) Đi khu kế tiếp */
    const dist=this.realmDist(rv);
    const KW={loi:2,dien:6,duoc:5,dan:5,unknown:3,tinh_anh:3,thu:2,tram:1,nghi:1,cam:0};
    /* cửa ra có thể bị khoá bởi điều kiện riêng của bí cảnh (ghi trong lý do của nút «Ra khỏi bí cảnh» lúc mới vào) */
    if(/lõi|trận nhãn/i.test(gm)&&!R.coreDone)KW.loi=30;
    if(/chủ cũ/i.test(gm))KW.dan=30;
    const cand=[];
    /* mục tiêu (lõi / chủ cũ) bị Kết giới chặn: game ghi rõ «Giải cấm chế ở <khu> trước» → khu đó phải làm trước */
    let unlockName='';
    {
      const goals=A(rv.zones).filter(z=>!z.done&&(
        (z.kind==='loi'&&/lõi|trận nhãn/i.test(gm))||(z.kind==='dan'&&/chủ cũ/i.test(gm))||(doorZ1&&z.id===doorZ1.id&&doorZ1.id!==here&&!en('exit'))));
      for(const z of goals){
        let rt0=null;try{rt0=g.realmRouteView(z.id)}catch{}
        const m=rt0&&rt0.blocked&&String(rt0.blocked).match(/ở\s+(.+?)\s+trước/i);
        if(m){unlockName=m[1].trim();break}
      }
    }
    const unlockUnknown=!!unlockName&&!A(rv.zones).some(z=>String(z.name||'').trim()===unlockName);   /* khu cấm chế chưa lộ tên → dò các khu «cấm» chưa tới */
    const isUnl=z=>!!unlockName&&!z.done&&(String(z.name||'').trim()===unlockName||(unlockUnknown&&z.kind==='cam'&&z.seen!=='visited'));
    for(const z of A(rv.zones)){
      if(z.id===here||!dist[z.id])continue;
      const unl0=isUnl(z);
      if(z.kind==='cua'||(z.kind==='cam'&&!unl0))continue;
      const hasKey=/chìa/i.test(String(z.note||''))&&!z.looted;   /* khu «Có chìa» — chìa mở cửa truyền tống */
      if((z.done||z.looted||z.seen==='visited')&&!hasKey&&!isUnl(z))continue;
      const isUnlock=isUnl(z);
      const w=isUnlock?40:(hasKey?Math.max(KW[z.kind]??2,25):(KW[z.kind]??2));
      if(w<=0)continue;
      if(hurt>=2&&['tinh_anh','thu','loi'].includes(z.kind))continue;
      if(hurt>=1&&z.kind==='loi'&&KW.loi<30)continue;
      const d=dist[z.id].d;
      const bd=back&&back[z.id]?back[z.id].d:0;
      if(left-d-bd*kf<=2)continue;    /* còn đủ ngày để làm việc rồi về cửa */
      cand.push({z,score:w/(0.5+d),d});
    }
    cand.sort((x,y)=>y.score-x.score);
    R.blk=R.blk||Object.create(null);
    let tried=0;
    for(const c of cand){
      if(tried>=6)break;
      if(R.blk[c.z.id]!=null&&(Number(rv.day)||0)-R.blk[c.z.id]<4)continue;
      tried++;
      let rt=null;try{rt=g.realmRouteView(c.z.id)}catch{}
      if(rt&&(rt.blocked||rt.overLimit)){R.blk[c.z.id]=Number(rv.day)||0;continue}
      const days=Number(rt?.days)||c.d;
      const bd2=back&&back[c.z.id]?back[c.z.id].d:0;
      if(left-days-bd2*kf<=2){R.blk[c.z.id]=Number(rv.day)||0;continue}
      if(this.realmGoTo(c.z.id,c.z.kindName+' '+c.z.id+' · '+days+'n'))return true;
      R.blk[c.z.id]=Number(rv.day)||0;
    }

    /* 6) Hết việc: ra nếu được; chưa mở cửa thì về điểm hẹn / chờ ngày */
    if(en('exit'))return this.realmDo('exit','hết việc')||true;
    const doors=A(rv.zones).filter(z=>z.kind==='cua'&&z.id!==here&&dist[z.id]);
    doors.sort((x,y)=>(/hẹn/i.test(y.note||'')?1:0)-(/hẹn/i.test(x.note||'')?1:0)||dist[x.id].d-dist[y.id].d);
    for(const d of doors){
      /* hỏi đường thật của game (có thể vòng qua chỗ cấm chế), không tự đoán bước đầu */
      let rt=null;try{rt=g.realmRouteView(d.id)}catch{}
      if(rt&&(rt.blocked||rt.overLimit))continue;
      if(this.realmGoTo(d.id,'về cửa '+d.id+(rt?.days?' · '+rt.days+'n':'')))return true;
    }
    /* đang ở cửa mà chưa mở: qua ngày bằng nghỉ/đi lại gần */
    const rest=en('rest')||en('camp');
    if(rest&&this.realmDo(rest.action,'chờ cửa mở'))return true;
    const nbs=Object.entries(dist).filter(([id,v])=>v.first===id).sort((x,y)=>x[1].d-y[1].d);
    for(const [nid] of nbs){
      let rt=null;try{rt=g.realmRouteView(nid)}catch{}
      if(rt&&(rt.blocked||rt.overLimit))continue;
      if(this.realmGoTo(nid,'chờ cửa mở (đi lại)'))return true;
    }
    this.push('Bí cảnh: không còn việc để làm, cửa chưa mở','dbg');
    return true;
  },
  handleMiniGame(){
    const mode=this.opts.mini||'auto';
    let v=null;try{v=typeof g.questModeView==='function'?g.questModeView():null}catch{}
    if(!v){this.push('Mini game: không đọc được trạng thái — dừng để làm tay','err');return 'stuck'}
    if(mode==='stop'){this.push('Mini game ('+(v.kind||'?')+') — theo cài đặt: dừng để làm tay','err');return 'stuck'}
    if(v.busy){return 'wait'}
    const key=String(run().active?.id||'')+'|'+String(v.kind||'');
    if(this._miniKey!==key){this._miniKey=key;this._miniTry=0}
    const kind=String(v.kind||'');
    const isMini=!['tracking','stealth','race','inquiry','formation','mechanism'].includes(kind);
    const sk=v.skip||{};
    const seq=[];
    if(mode==='quit')seq.push('quit');
    else{
      if(sk.allowed!==false){if(isMini){if(sk.session)seq.push('skip_session');seq.push('skip')}else seq.push('auto')}
      seq.push('quit');
    }
    const act=seq[Math.min(this._miniTry,seq.length-1)];
    this._miniTry++;
    if(this._miniTry>seq.length+2){this.push('Mini game '+kind+': đã thử '+seq.join('/')+' vẫn chưa xong — dừng','err');this._miniTry=0;return 'stuck'}
    try{
      g.questModeAct({type:act});
      const lv=sk.level?(' · '+this.stripText(String(sk.level))+(sk.p!=null?' '+Math.round(sk.p*100)+'%':'')):'';
      this.push('Mini game '+kind+': '+({auto:'tự giải theo chỉ số',skip:'bỏ qua (tính theo chỉ số)',skip_session:'bỏ qua cả buổi',quit:'rút lui'}[act]||act)+lv,'ok');
      this.needInteractHere=false;
      return 'choose';
    }catch(e){
      this.push('Mini game '+kind+' · '+act+': '+(e.message||e),'err');
      return this._miniTry>seq.length?'stuck':'wait';
    }
  },
  tryEncounter(){
    if(run().thongBao||run().thongBaoDai){this.dismissNotices();return 'notice'}
    const a=run().active;if(!a){try{this.jrnSync()}catch{}return 'idle'}
    try{this.jrnSync();if(!this.jr.cur){let v0=null;try{v0=g.encounterView?.()}catch{}this.jrnLoad();this.jrnBegin(a,v0)}}catch{}
    const w=a.waiting;
    // Đấu giá / không farm: chọn thoát ngay nếu có choice
    if(!w&&this.isNonFarmEnc(a.id)){
      let view=null;try{view=g.encounterView?.()}catch{}
      const ch=this.pickChoice(view?.choices||[]);
      if(ch){
        const _st0=this.jrnStep(view,view?.choices||[],ch,'không farm');
        try{g.choose(ch.index);this.jrnAfter(_st0);this.push('Thoát non-farm: '+a.id,'ok');return 'choose'}catch(e){this.push('choose non-farm: '+(e.message||e),'err')}
      }
      // Không chọn được → đóng / resume
      try{if(a.done)g.closeEncounter?.();else g.resume?.(null)}catch{}
    }

    // Panel đuổi theo / buông tha (API riêng)
    if(w?.kind==='pursuit'||/pursuit|truy/i.test(String(w?.kind||''))){
      if(this.handlePursuitPanel())return 'pursuit';
    }
    // Thử pursuitOptions ngay cả khi kind khác (một số bản gắn vào choice)
    try{
      const po=typeof g.pursuitOptions==='function'?g.pursuitOptions():null;
      if(A(po).length&&this.handlePursuitPanel())return 'pursuit';
    }catch{}

    if(w?.kind==='combat'||run().tran){
      return this.handleCombat();
    }
    if(w?.kind==='xu_tri'){
      let id=this.opts.xuTri||'tha';
      try{
        const opts=typeof g.cachXuTri==='function'?g.cachXuTri():null;
        const ids=A(opts).map(x=>x.id||x);
        if(id==='auto'){
          // Kết liễu để lấy đồ rơi khi game không cảnh báo hậu quả (thù oán, thế lực…); nếu có cảnh báo thì tha
          const kl=A(opts).find(x=>x&&x.id==='ket_lieu');
          id=(kl&&!kl.canhBao)?'ket_lieu':'tha';
          this.push('Tù binh (tự động): '+id+(kl&&kl.canhBao?' — game cảnh báo: '+this.stripText(typeof kl.canhBao==='string'?kl.canhBao:(kl.canhBao.text||kl.canhBao.moTa||'hậu quả')).slice(0,60):''),'dbg');
        }
        if(ids.length&&!ids.includes(id))id=ids.includes('tha')?'tha':ids[0];
      }catch{}
      try{
        if(typeof g.xuTri!=='function')throw new Error('Không có xuTri');
        g.xuTri(id);
        this.push('Xử tù binh: '+id,'ok');
        this.needInteractHere=false;
        return 'xu_tri';
      }catch(e){
        this.push('xuTri lỗi: '+(e.message||e),'err');
        return 'stuck';
      }
    }
    if(w?.kind==='enemy_escape'){
      // Thường chuyển sang đuổi/tha — thử pursuit trước
      if(this.handlePursuitPanel())return 'pursuit';
      try{
        const inj=this.injuryLevel()>=1,rel=this.opts.pursuit==='release'||(this.opts.pursuit==='auto'&&inj)||this.injuryLevel()>=2;
        g.resume(rel?'release':'chase');this.push('Địch tháo chạy: '+(rel?'buông tha':'đuổi theo'),'ok');return 'pursuit';
      }catch(e){this.push('Địch tháo chạy — không xử được: '+(e.message||e),'err');return 'stuck'}
    }
    if(!run().active?.questMode)this._miniKey=null;
    if(w&&(w.kind==='loi_choi'||run().active?.questMode)){return this.handleMiniGame()}
    if(w){
      try{g.resume?.(null)}catch{}
      if(run().active?.waiting){this.push('Chờ UI: '+w.kind+' — dừng','err');return 'stuck'}
      return 'wait';
    }
    if(run().tran)return this.handleCombat();
    if(a.done){
      try{
        if(typeof g.closeEncounter==='function')g.closeEncounter();
        else g.resume?.(null);
        this.push('Đóng encounter (Tiếp tục)','ok');
      }catch(e){
        try{g.resume?.(null)}catch{}
        this.push('closeEncounter: '+(e.message||e),'err');
      }
      // Bản ghi: closeEncounter xong vẫn ở trong nơi → tick sau chooseActivity tiếp (san_yeu còn lượt / sự kiện khác)
      this.needInteractHere=false;
      this.ensureHealthy(false);
      return run().active?'wait':'idle';
    }
    let view=null;
    try{view=typeof g.encounterView==='function'?g.encounterView():null}catch(e){this.push('encounterView: '+(e.message||e),'err');return 'stuck'}
    const choices=A(view?.choices);
    if(!choices.length){
      if(run().tran)return this.handleCombat();
      return 'wait';
    }
    if(!this.opts.autoChoose){this.push('Có lựa chọn — tắt auto chọn, dừng tay');return 'stuck'}
    const pick=this.pickChoice(choices);
    const _st=this.jrnStep(view,choices,pick,pick?'':'không chọn được');
    if(!pick){
      const strip=t=>this.stripText(t);
      const cancel=choices.find(c=>c&&(c.thoat||/^(thôi|hủy)/i.test(strip(c.text).trim())));
      try{
        if(cancel&&typeof g.choose==='function'){g.choose(cancel.index);if(_st){_st.pick=cancel.index;_st.tag='rời menu'}this.jrnAfter(_st);this.push('Chọn Thôi để rời menu','ok')}
        else if(typeof g.closeEncounter==='function')g.closeEncounter();
        else g.resume?.(null);
      }catch(e){this.push('Rời menu: '+(e.message||e),'err')}
      if(a?.id)this.banAct(run().viTri||a.slot,a.id,1);
      this.needInteractHere=false;
      this.push('Rời sự kiện '+(a?.id||'')+', làm việc tiếp theo','ok');
      return 'idle';
    }
    const label=T(this.stripText(pick.text)).slice(0,80);
    const ch=pick.chance!=null?` · ${pick.chance}`:'';
    const rk=this.riskLevel(pick);
    const rkShow=rk?` · risk:${rk}`:'';
    try{
      const txt=this.stripText(pick.text).trim();
      const isCancel=pick.thoat===true||/^(thôi|hủy|đóng|bỏ qua|đi|rời đi|rời|đi tiếp|cáo từ)\s*$/i.test(txt)||/^(xem rồi đi|lảng đi|không muốn|rời (đi|khỏi|chỗ))/i.test(txt);
      g.choose(pick.index);
      this.jrnAfter(_st);
      this.push(`Chọn [${pick.index+1}] ${label}${ch}${rkShow}`,'ok');
      if(this._avoidReroll){
        this._avoidReroll=false;
        const slot=run().viTri||a.slot;
        try{g.closeEncounter?.()}catch{}
        this.banSlot(slot,10); // 10 năm game: không quay lại ô có quái này
        this._pendingNode=null;
        try{g.leavePlace?.()}catch{}
        this.push('Rời ô '+slot+' (có quái cần né), ban 10 năm','ok');
        return 'idle';
      }
      if(isCancel){
        const slot=run().viTri||a.slot;
        const actId=a?.id||null;
        if(actId)this.banAct(slot,actId,1);
        this.needInteractHere=false;
        this._pendingNode=null;
        // Chỉ đóng sự kiện này (vd. lọt vào chợ mua bán); các sự kiện khác ở nơi vẫn làm tiếp, hết việc tick sau tự rời nơi
        try{g.closeEncounter?.()}catch{}
        if(actId==='ev.san_yeu'||actId==='ev.san_yeu_thu'){
          // Thôi không đổi con quái của ô → vào lại chỉ lặp lại y hệt: bỏ ô, rời nơi, tới nơi khác
          this.banSlot(slot,6);
          try{g.leavePlace?.()}catch{}
          this.push('Hết cửa săn an toàn ở '+slot+' → bỏ ô 6 năm, đi nơi khác','ok');
          return 'idle';
        }
        this.push('Đã Rời đi khỏi '+(actId||'sự kiện')+' — làm việc tiếp theo ở nơi','dbg');
        return 'idle';
      }
      return 'choice';
    }catch(e){
      this.push('choose lỗi: '+(e.message||e),'err');
      return 'stuck';
    }
  },
  tryCombat(){return this.tryEncounter()},
  /* Ảnh chụp chỉ số để so sánh trước/sau một sự kiện (ghi "kết quả" vào log) */
  outSnap(){
    try{const r=run(),nv=r.nhanVat||{};const bag={...(nv.tuiDo||{})};for(const [i,q] of Object.entries(this._soldBag||{}))bag[i]=(bag[i]||0)+q; // cộng lại món đã Bán nhanh để không lẫn vào kết quả sự kiện
      return{nam:Number(r.nam)||0,lt:Number(nv.linhThach||0)-(this._selfLt||0),tuVi:Number(nv.tuVi||0),thuong:Number(nv.thuongThe||0),tamMa:Number(r.tamMa||0),ll:Number(nv.lichLuyen||0),bag,slot:r.viTri}}catch{return null}
  },
  outcomeCheck(force){
    const d=this._dec;if(!d)return;
    const r=run(),act=r.active;
    if(!force){
      if(act&&act.id===d.ev&&Date.now()-d.t<20000)return;           // sự kiện vẫn đang chạy
      if(r.tran&&!r.tran.ketThuc&&Date.now()-d.t<60000)return;      // đang đánh
    }
    this._dec=null;
    const a=d.snap,b=this.outSnap();if(!a||!b)return;
    const items={};for(const id of new Set([...Object.keys(a.bag),...Object.keys(b.bag)])){const dq=(b.bag[id]||0)-(a.bag[id]||0);if(dq){let n=id;try{n=T(C.items.get(id)?.ten||id)}catch{}items[n]=dq}}
    const dl={nam:+(b.nam-a.nam).toFixed(3),lt:Math.round(b.lt-a.lt),tuVi:+(b.tuVi-a.tuVi).toFixed(2),thuong:b.thuong-a.thuong,tamMa:+(b.tamMa-a.tamMa).toFixed(1),ll:+(b.ll-a.ll).toFixed(1)};
    const parts=[];if(dl.lt)parts.push((dl.lt>0?'+':'')+dl.lt+' LT');if(dl.tuVi)parts.push((dl.tuVi>0?'+':'')+dl.tuVi+' tu vi');if(dl.thuong)parts.push('thương '+(dl.thuong>0?'+':'')+dl.thuong);if(dl.tamMa)parts.push('tâm ma '+(dl.tamMa>0?'+':'')+dl.tamMa);if(dl.nam)parts.push(dl.nam+' năm');
    const it=Object.entries(items);if(it.length)parts.push(it.slice(0,6).map(([n,q])=>(q>0?'+':'')+q+' '+n).join(', '));
    this.push('kết quả «'+(d.ten||d.ev)+'» ['+d.text+'] → '+(parts.join(' · ')||'không đổi'),'dbg',{ev:d.ev,pick:d.text,delta:dl,items,ms:Date.now()-d.t});
  },
  async tick(){
    if(!this.running)return;
    try{this.outcomeCheck()}catch{}
    this.stepN++;
    try{this.trackGains();this.syncGainsBar()}catch{}
    try{this.jrnSync()}catch{}
    if(this.paused){this.schedule();return}
    try{
      if(run().ketThuc){this.stop('kiếp đã kết thúc');return}

      /* Watchdog: cùng một thế cục quá lâu (không năm trôi, không đổi encounter/trận) → tạm dừng thay vì lặp vô hạn */
      {
        const t=run().tran,sig=[run().nam,run().viTri,run().oNoi,run().active?.id,run().active?.done,run().active?.waiting?.kind,t?.hiep,t?.daGiaoChien,t?.ketThuc,Math.round(Number(t?.ta?.khiHuyet)||0),Math.round(Number(t?.ta?.linhLuc)||0),!!run().thongBao].join('|');
        if(sig===this._wdSig){
          if(++this._wdN>=25){
            this._wdN=0;this.stats.err++;
            this.push('Watchdog: 25 nhịp liền không có gì đổi — tạm dừng','err');
            try{this.dumpState('watchdog')}catch{}
            this.paused=true;this.syncFab();toast('Auto tạm dừng (đứng yên 25 nhịp) — bấm Xuất log gửi lại','',4500);return;
          }
        }else{this._wdSig=sig;this._wdN=0}
      }

      // Lịch luyện đầy: săn thêm chỉ còn đồ rơi — tùy chọn dừng để đi bế quan
      if(this.opts.llFull==='dung'&&!this.busy()){
        const L=this.llInfo();
        if(L.full){this.stop('lịch luyện đầy ('+L.cur.toFixed(0)+'/'+L.cap+')');toast('Lịch luyện đã đầy — nên bế quan để đổi thành tu vi','ok',5000);return}
      }
      // Ưu tiên chữa thương khi rảnh
      if(!this.busy()&&this.injuryLevel()>=Math.max(1,Number(this.opts.healMinLevel||1))){
        const hs=this.ensureHealthy(false);
        if(hs==='no-item-pause'||hs==='critical'){this.schedule();return}
      }

      // Tự bán đồ (Bán nhanh của game) theo loại + phẩm đã tick
      if(!this.busy()){
        try{if(this.sellStep()){this.schedule();return}}catch(e){this.push('sellStep: '+(e.message||e),'err')}
      }

      // 0.3.0: đồ nhận mà túi đầy nằm ở "chờ cất" (choCat) — thử cất vào túi, không được thì chỉ ghi chú (không tự vứt)
      if(!this.busy()){
        try{
          const cc=me()?.choCat;const ids=cc?Object.keys(cc):[];
          if(ids.length&&typeof g.catDoCho==='function'){
            let moved=0;
            for(const id of ids){try{g.catDoCho(id);if(!(me()?.choCat?.[id]>0))moved++}catch{}}
            const left=Object.keys(me()?.choCat||{}).length;
            if(moved)this.push('Cất '+moved+' món chờ cất vào túi','dbg');
            if(left&&!this._bagWarn){this._bagWarn=true;this.push('Túi đầy: '+left+' món đang chờ cất (không tự vứt — bán/vứt bớt để nhận tiếp)','dbg')}
            if(!left)this._bagWarn=false;
          }
        }catch{}
      }

      // Đang bị truy đuổi trên world: có thể cần quay đầu
      if(run().truyDuoi&&!run().active&&!run().tran){
        try{
          const block=typeof g.turnBackBlock==='function'?g.turnBackBlock():null;
          if(!block&&typeof g.turnOnPursuer==='function'){
            // Chỉ chủ động quay đầu nếu user muốn đuổi / không prefer release
            if(this.opts.pursuit==='chase'){
              g.turnOnPursuer();
              this.push('Quay đầu đón kẻ truy đuổi','ok');
              this.schedule();return;
            }
          }
        }catch(e){this.push('truyDuoi: '+(e.message||e),'dbg')}
      }

      if(this.busy()){
        const waiting=run().active?.waiting?.kind;
        // combat-wait: giảm spam log
        if(waiting==='combat'||run().tran){
          const st=this.tryEncounter();
          if(st==='stuck'){if(this.tryRecover()){this.schedule();return}this.stats.err++;this.push('Kẹt encounter — đã thử gỡ kẹt, tạm dừng, xử tay rồi Tiếp tục','err');this.paused=true;this.syncFab();toast('Auto tạm dừng (kẹt encounter)','',3500);return}
          this.schedule();return;
        }
        this.push('Đang bận encounter/trận — xử lý…','dbg',{active:run().active?.id,waiting});
        const st=this.tryEncounter();
        if(st==='stuck'){if(this.tryRecover()){this.schedule();return}this.stats.err++;this.push('Kẹt encounter — đã thử gỡ kẹt, tạm dừng, xử tay rồi Tiếp tục','err');this.paused=true;this.syncFab();toast('Auto tạm dừng (kẹt encounter)','',3500);return}
        this.schedule();return;
      }

      /* Bí cảnh dạng chuyến đi (0.3.2+): run.realmTrip — tự khám phá / thoát */
      try{
        if(g.state?.realmSummary&&typeof g.dismissRealmSummary==='function')g.dismissRealmSummary();
        if(g.state?.realmOpportunityNotice&&typeof g.dismissRealmOpportunityNotice==='function')g.dismissRealmOpportunityNotice();
      }catch{}
      if(run().realmTrip){
        const rs=this.realmStep();
        if(rs==='pause'){this.paused=true;this.syncFab()}
        this.schedule();return;
      }
      this._realm=null;

      this.clearPendingHuntIfStale();
      this.clearPendingNodeIfStale();
      this.needInteractHere=false;
      // clearPending* có thể vừa mở encounter (retry) → không được leavePlace/enterNode trong tick này
      if(this.busy()){this.schedule();return}

      // Thọ nguyên cạn dần: dừng sớm để người chơi quyết định (cạn thọ = hết kiếp)
      {
        const lf=this.lifeLeft();
        if(lf!=null&&lf<=this.minLife()){
          this.push('Thọ nguyên còn '+fmtTime(Math.max(0,lf))+' ≤ ngưỡng '+this.minLife()+' năm — Auto dừng','err');
          this.paused=true;this.syncFab();toast('Auto dừng: sắp cạn thọ nguyên','',5000);
          this.schedule();return;
        }
      }

      const ban=this.slotBan||(this.slotBan=Object.create(null));
      const here=run().viTri;
      const now=Date.now();
      const isBanned=s=>this.isSlotBanned(s);

      /* 1) Đang trong nơi → làm việc farm; không có thì leavePlace và ĐI CHỖ KHÁC (không enter lại cùng ô) */
      if(this.inPlace()&&!run().active){
        let acts=this.placeFarmActs();
        const leftSy=this.sanYeuLeft(here);
        const block=this.huntBlockedHere();
        const rawSan=this.placeActs().find(a=>a&&a.id==='ev.san_yeu'&&!a.lockedReason);
        const blockedSan=!!(block&&/săn cạn|hoang dã|lần theo dấu/i.test(String(block)));
        // Chỉ săn khi có act thật + còn lượt + không bị chặn (thành thị/hoang dã)
        const canSan=!!rawSan&&leftSy>0&&!blockedSan&&!this.isActBanned(here,'ev.san_yeu');
        if(canSan&&!acts.some(a=>a.id==='ev.san_yeu'))acts=[...acts,rawSan];
        // Mỗi việc chỉ thử tối đa 2 lần/lượt ghé (săn yêu 6) — tránh lặp vô hạn một việc không biến mất
        acts=acts.filter(a=>(this._visitActs?.[here+'|'+a.id]||0)<(a.id==='ev.san_yeu'?6:2));
        if(acts.length){
          const act=acts[0];
          this.push('Tại nơi: chooseActivity('+act.id+' · '+(act.loai||'')+')'+(act.id==='ev.san_yeu'?' · còn '+leftSy:'') ,'ok');
          this._doneHere=true;
          this._visitActs=this._visitActs||Object.create(null);
          this._visitActs[here+'|'+act.id]=(this._visitActs[here+'|'+act.id]||0)+1;
          try{
            g.chooseActivity(act.id);
            const tb=run().thongBao||run().thongBaoDai;
            const tbText=String(tb?.text||tb||'');
            if(tbText&&/không còn|không thể|không làm/i.test(tbText)){
              this.push('Act hết ('+act.id+'): '+tbText.slice(0,40)+' → bỏ','dbg');
              this.markNodeFail(here,act.id,'không còn');
              try{g.dongThongBao?.()}catch{}
              this.schedule();return;
            }
            this._lastEncAtPlace=act.id;this._pendingNode={slot:here,enc:act.id,at:Date.now()};
            this.stats.ok++;
            this.schedule();return;
          }catch(e){
            this.push('chooseActivity: '+(e.message||e),'err');
            this.markNodeFail(here,act.id,e.message||e);
            this.schedule();return;
          }
        }
        // Hết việc thật sự — rời, ban
        const actIds=this.placeActs().map(a=>a.id).slice(0,8);
        let refreshY=null;
        try{const v=g.noiView?.();if(v&&N(v.suKienConNam))refreshY=+v.suKienConNam}catch{}
        // Còn lượt săn mà không thấy act → không leave (thử reopen)
        if(this.canHuntHere(here)&&this.tryStayHunt(here,leftSy)){
          this.schedule();return;
        }
        this.push('Nơi hết việc farm → leavePlace @ '+here,'dbg',{syLeft:leftSy,block:block||null,noiActs:actIds,thongBao:run().thongBao||run().thongBaoDai||null});
        try{g.leavePlace?.()}catch{}
        // Blacklist theo năm game: săn qit=2; sự kiện limits.hoi_chieu_nam; thành 0.5
        const leftAfter=this.sanYeuLeft(here);
        let banY;
        const lastEnc=this._lastEncAtPlace||null;
        const cd=lastEnc?this.encounterCooldownYears(lastEnc):null;
        if(cd!=null)banY=cd;
        else if(leftAfter<=0&&!(this.isNoiChon(here)||placeDef(here)))
          banY=this.huntRecoveryYears();
        else if(this.isNoiChon(here)||placeDef(here))
          banY=refreshY!=null?Math.min(3,Math.max(0.3,refreshY)):(this._doneHere?1.5:3); // thành/thôn: quay lại khi 'Trước mắt' đổi mới (suKienConNam), chống ping-pong
        else
          banY=0.5;
        this._doneHere=false;
        this.banSlot(here,banY);
        this._lastEncAtPlace=null;
        // Chọn nơi khác ngay trong tick này
        const listHere=this.targets().filter(t=>t.slot!==here&&!isBanned(t.slot)&&!(t.mode==='node'&&this.isNodeBanned(t.slot,t.enc)));
        // Farm thật trước, trong đó chọn cái GẦN nhất (tiết kiệm thọ nguyên)
        const farm=listHere.filter(t=>t.mode==='doAction'||t.mode==='hunt'||t.mode==='node'||t.mode==='visit');
        const byNear=(a,b)=>{
          const da=N(a.miles)?a.miles:(N(a.travel)?a.travel*8000:1e9);
          const db=N(b.miles)?b.miles:(N(b.travel)?b.travel*8000:1e9);
          return da-db||Number(b.priority||0)-Number(a.priority||0);
        };
        const nx=(farm.length?farm:listHere).slice().sort(byNear)[0];
        if(nx){
          if(!this.affordable(nx.travel)){
            this.push('Không đủ thọ nguyên để đi '+nx.slot+' ('+fmtTime(nx.travel)+') — dừng','err');
            this.paused=true;this.syncFab();toast('Auto dừng: không đủ thọ nguyên để di chuyển','',5000);
            this.schedule();return;
          }
          this.push('Đến nơi · '+nx.title+' · '+nx.slot+(N(nx.travel)?' · '+fmtTime(nx.travel):''),'ok');
          this.goEnter(nx.slot);
          this.stats.ok++;
          this.schedule();return;
        }
        // Không còn target — quét daKhamPha gần, bỏ ô đã ban
        try{
          const recent=this.recentSlots||(this.recentSlots=[]);
          const pool=A(run().daKhamPha).filter(s=>s&&s!==here&&hasSlot(s)&&!isBanned(s)&&!recent.includes(s)&&this.affordable(travelTo(s)))
            .sort((a,b)=>(milesTo(a)||9)-(milesTo(b)||9));
          if(pool[0]){
            recent.push(pool[0]);if(recent.length>10)recent.shift();
            this.push('Đổi chỗ → '+pool[0],'ok');
            this.goEnter(pool[0]);
            this.stats.ok++;
            this.schedule();return;
          }
        }catch(e){this.push('Đổi chỗ: '+(e.message||e),'dbg')}
        this.push('Không còn nơi khác trong tầm','dbg');
        this.schedule();return;
      }

      /* 2) Ngoài nơi: chỉ enter lại CHÍNH ô hiện tại khi còn node/sự kiện hoặc san_yeu thật sự có trong nơi */
      if(!this.inPlace()&&!run().active&&!isBanned(here)){
        const nodeEnc=run().nodes?.[here]?.encounter;
        if(nodeEnc&&!this.isNodeBanned(here,nodeEnc)){
          this.goEnter(here);
          this.stats.ok++;
          this.schedule();return;
        }
        // Không enter nơi chỉ vì sanYeuLeft>0 (thành thị hay báo left=3 nhưng không có act san_yeu)
        // Chỉ enter nếu đã biết nơi có farm (recent placeFarm hint) — bỏ nhánh tự enter "để săn"
      }

      /* 3) Đi tới target gần khác ô hiện tại */
      const list=this.targets().filter(t=>!isBanned(t.slot)&&t.slot!==here&&!(t.mode==='node'&&this.isNodeBanned(t.slot,t.enc))&&!(t.mode==='hunt'&&this.isBeastBanned(t.slot,t.enc)));
      const next=list[0]||null;
      if(next){
        // Đang còn việc tại chỗ hoặc đang encounter → không chuyển nơi
        if(run().active||run().tran){
          this.push('Hoãn đi — đang encounter/trận','dbg');
          this.schedule();return;
        }
        const leftHere=this.sanYeuLeft(run().viTri);
        if(this.canHuntHere(run().viTri)&&!this.isSlotBanned(here)&&this.tryStayHunt(here,leftHere)){
          this.schedule();return;
        }
        if(!this.affordable(next.travel)){
          this.push('Không đủ thọ nguyên để đi '+next.slot+' ('+fmtTime(next.travel)+') — dừng','err');
          this.paused=true;this.syncFab();toast('Auto dừng: không đủ thọ nguyên để di chuyển','',5000);
          this.schedule();return;
        }
        this.push('Đến nơi · '+next.title+' · '+next.slot+(N(next.travel)?' · '+fmtTime(next.travel):''),'ok');
        if(this.inPlace()){try{g.leavePlace?.()}catch{}}
        this.goEnter(next.slot);
        this.stats.ok++;
        this.schedule();return;
      }

      this.emptyScans=(this.emptyScans||0)+1;
      if(this.emptyScans===1||this.emptyScans%5===0)this.push('0 mục tiêu trong tầm — quét #'+this.emptyScans,'dbg');
      try{
        const recent=this.recentSlots||(this.recentSlots=[]);
        const pool=A(run().daKhamPha).filter(s=>s&&s!==here&&hasSlot(s)&&!isBanned(s)&&!recent.includes(s)&&this.affordable(travelTo(s)))
          .sort((a,b)=>(milesTo(a)||9)-(milesTo(b)||9));
        if(pool[0]){
          recent.push(pool[0]);if(recent.length>10)recent.shift();
          this.push('Đổi chỗ → '+pool[0],'ok');
          this.goEnter(pool[0]);
        }
      }catch(e){this.push('Đổi chỗ: '+(e.message||e),'dbg')}
      clearTimeout(this.timer);
      {const d=Math.max(1000,this.opts.delayMs);this._due=Date.now()+d;this.timer=setTimeout(()=>{this.timer=0;this.tick()},d)}
      return;
    }catch(e){
      this.stats.err++;this.push('tick exception: '+(e.message||e),'err');this.stop('exception');
    }
  },
  schedule(){
    clearTimeout(this.timer);
    if(!this.running)return;
    const d=Math.max(400,this.opts.delayMs|0);this._due=Date.now()+d;
    this.timer=setTimeout(()=>{this.timer=0;this.tick()},d);
  },
  /* Chrome siết timer của tab nền (1 lần/phút). Worker + Web Lock giữ nhịp để Auto chạy khi sang tab khác/hạ Chrome */
  keepAlive(on){
    try{
      if(!on){this._kaW?.terminate();this._kaW=null;try{this._kaRel?.()}catch{}this._kaRel=null;return}
      if(!this._kaW){
        try{
          const url=URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),1000)'],{type:'text/javascript'}));
          const w=new Worker(url);URL.revokeObjectURL(url);
          w.onmessage=()=>{try{
            if(!this.running||this.paused||!this.timer)return;
            if(Date.now()>this._due+300){clearTimeout(this.timer);this.timer=0;this.tick()}
          }catch{}};
          this._kaW=w;
        }catch(e){this._kaErr=String(e&&e.message||e)}
      }
      if(!this._kaRel&&navigator.locks?.request){
        navigator.locks.request('vkt-keepalive',{ifAvailable:true},()=>new Promise(res=>{this._kaRel=res})).catch(()=>{});
      }
      if(!this._kaW&&!this._kaNote){this._kaNote=1;this.push('Chạy nền: không tạo được Worker giữ nhịp ('+(this._kaErr||'?')+') — dùng Web Lock','dbg')}
    }catch{}
  },
  start(){
    if(this.running&&!this.paused)return;
    if(!g?.state?.run){toast('Chưa có kiếp.');return}
    this.running=true;this.paused=false;this.keepAlive(true);this.stepN=0;this.emptyScans=0;this.stats={ok:0,skip:0,err:0,heal:0};
    this.gainsBase=this.charSnapshot();
    this.gainsPrev=this.gainsBase;
    this.gainsAcc={
      linhThach:{plus:0,minus:0},tuVi:{plus:0,minus:0},lichLuyen:{plus:0,minus:0},canhGioi:{plus:0,minus:0},
      chiSo:Object.fromEntries(this.STAT_KEYS.map(k=>[k,{plus:0,minus:0}]))
    };
    this.gainsLog=[];
    try{
      const x=store.get('xuTri',null);if(x)this.opts.xuTri=x;
      const mi=store.get('afMini',null);if(mi)this.opts.mini=mi;
      const rl=store.get('afRealm',null);if(rl)this.opts.realm=rl;
      const fo=store.get('afFocus',null);if(fo&&this.FOCUS_W[fo])this.opts.focus=fo;
      this.opts.llFull='tiep';
      this.loadCfg();this.jrnLoad();
      const p=store.get('afPursuit',null);if(p)this.opts.pursuit=p;
      const ap=store.get('afApex',null);if(ap)this.opts.apex=ap;
      const av=store.get('afAvoid',null);if(typeof av==='string')this.opts.avoidBeasts=av;
      const ml=store.get('afMinLife',null);if(ml!==null&&ml!==undefined&&N(+ml))this.opts.minLifeYears=+ml;
      const h=store.get('afAutoHeal',null);if(h!==null&&h!==undefined)this.opts.autoHeal=!!h;
      const ht=store.get('afHaiThuoc',null);if(typeof ht==='boolean')this.opts.includeHaiThuoc=ht;
      const dv=store.get('afDuocVien',null);if(typeof dv==='boolean')this.opts.includeDuocVien=dv;
    }catch{}
    this.push('Bắt đầu Auto Farm','ok',{opts:{...this.opts},thuong:this.injuryName(this.injuryLevel())});
    this.dumpState('start');
    if(!this.targets().length)this.push('Cảnh báo: 0 mục tiêu lúc start','err');
    toast('Auto Farm chạy. Tạm dừng/Dừng cạnh icon tool.','ok',3000);
    this.syncFab();
    try{ui.isOpen=false;panel.classList.remove('open');fab.classList.remove('open');fab.style.display='';fab.style.visibility='visible'}catch{}
    this.schedule();
  },
  pause(){
    if(!this.running)return;
    this.paused=!this.paused;
    this.push(this.paused?'Tạm dừng':'Tiếp tục','ok');
    toast(this.paused?'Auto Farm tạm dừng':'Auto Farm tiếp tục',this.paused?'':'ok',2200);
    this.syncFab();
    if(!this.paused)this.schedule();
  },
  stop(reason){
    if(!this.running&&!this.timer)return;
    this.running=false;this.paused=false;clearTimeout(this.timer);this.timer=null;this.keepAlive(false);
    try{this.jrnEnd('auto dừng'+(reason?': '+reason:''))}catch{}
    this.push('Đã dừng'+(reason?': '+reason:''),'err');
    this.dumpState('stop');
    toast('Đã dừng Auto Farm'+(reason?': '+reason:''),'',3000);
    this.syncFab();
    if(ui.isOpen&&ui.tab==='auto')VIEWS.auto();
  },

  syncGainsBar(){
    let panel=document.getElementById(ID+'-afstats');
    if(!this.running){
      if(panel)panel.remove();
      document.getElementById(ID+'-afsum')?.remove();this.statsOpen=false;
      return;
    }
    let sum=document.getElementById(ID+'-afsum');
    if(!sum){
      sum=document.createElement('div');sum.id=ID+'-afsum';sum.title='Bấm để xem thống kê Auto';
      sum.addEventListener('click',e=>{e.stopPropagation();this.statsOpen=!this.statsOpen;this.syncGainsBar()});
      document.body.appendChild(sum);try{vkDock()}catch{}
    }
    if(!panel){
      panel=document.createElement('div');
      panel.id=ID+'-afstats';
      panel.innerHTML='<div class="af-drag" data-afdrag="1"><button type="button" class="af-tg" data-aftoggle="1" title="Thu gọn / mở rộng">▾</button><div class="af-h">Thống kê Auto</div></div><div class="af-body"></div>';
      panel.querySelector('[data-aftoggle]').addEventListener('click',e=>{
        e.stopPropagation();this.statsOpen=false;this.syncGainsBar();
      });
      panel.querySelector('[data-aftoggle]').addEventListener('pointerdown',e=>e.stopPropagation());
      document.body.appendChild(panel);
      // Kéo di chuyển
      const head=panel.querySelector('[data-afdrag]');
      let drag=null;
      const onDown=(e)=>{
        if(panel.classList.contains('docked'))return;
        if(e.button!=null&&e.button!==0)return;
        const r=panel.getBoundingClientRect();
        drag={x:e.clientX,y:e.clientY,l:r.left,t:r.top};
        panel.style.right='auto';panel.style.bottom='auto';
        panel.style.left=r.left+'px';panel.style.top=r.top+'px';
        e.preventDefault();
      };
      const onMove=(e)=>{
        if(!drag)return;
        const nx=drag.l+(e.clientX-drag.x);
        const ny=drag.t+(e.clientY-drag.y);
        panel.style.left=Math.max(4,Math.min(window.innerWidth-80,nx))+'px';
        panel.style.top=Math.max(4,Math.min(window.innerHeight-80,ny))+'px';
      };
      const onUp=()=>{drag=null};
      head.addEventListener('pointerdown',onDown);
      window.addEventListener('pointermove',onMove);
      window.addEventListener('pointerup',onUp);
      // restore position
      try{
        const pos=store.get('afStatsPos',null);
        if(pos&&N(pos.l)&&N(pos.t)){
          panel.style.left=pos.l+'px';panel.style.top=pos.t+'px';
          panel.style.right='auto';panel.style.bottom='auto';
        }
      }catch{}
      head.addEventListener('pointerup',()=>{
        if(panel.classList.contains('docked'))return;
        try{
          const r=panel.getBoundingClientRect();
          store.set('afStatsPos',{l:r.left,t:r.top});
        }catch{}
      });
    }
    panel.style.display=this.statsOpen?'':'none';
    const body=panel.querySelector('.af-body')||panel;
    // Snapshot lại mỗi lần vẽ — tránh miss delta giữa các tick
    try{this.trackGains()}catch{}
    const d=this.gainsDelta();
    if(!d){
      sum.innerHTML='Auto…';
      body.innerHTML='<div class="af-sub">Đang bắt đầu…</div>';
      return;
    }
    const pair=p=>{
      if(p&&typeof p==='object'&&('net' in p||'plus' in p))return p;
      const n=Number(p)||0;return{plus:Math.max(0,n),minus:Math.max(0,-n),net:n};
    };
    const sg=n=>{const x=Number(n)||0;return (x>0?'+':'')+F(x)};
    const line=(label,p)=>{
      const x=pair(p);
      return `<div class="af-row"><span class="af-k">${E(label)}</span><span><span class="pos">${sg(x.plus)}</span> <span class="neg">${x.minus?('−'+F(x.minus)):'−0'}</span> = <b class="net">${sg(x.net)}</b></span></div>`;
    };
    const short=p=>{const x=pair(p);return sg(x.net)};
    const collapsed=false;
    panel.classList.toggle('col',collapsed);
    const tg=panel.querySelector('[data-aftoggle]');if(tg)tg.textContent=collapsed?'▸':'▾';
    const hh=panel.querySelector('.af-h');
    if(hh)hh.textContent='Thống kê Auto';
    sum.innerHTML=`<span>Linh thạch: <b>${short(d.linhThach)}</b></span><span class="sep"> · </span><span>Tu vi: <b>${short(d.tuVi)}</b></span>`;try{vkDock()}catch{}
    if(collapsed){body.innerHTML='';return}
    const stats=this.STAT_KEYS.map(k=>[this.STAT_LABELS[k]||k,pair(d.chiSo?.[k])]).filter(([,x])=>x.plus||x.minus);
    const bag=[];
    for(let p=1;p<=8;p++){
      const v=Number((d.bagByPham&&(d.bagByPham[p]??d.bagByPham[String(p)]))||0);
      if(v)bag.push(`<div class="af-row"><span class="af-k">${E(this.PHAM_TEN[p]||('Phẩm '+p))}</span><b class="net">${sg(v)}</b></div>`);
    }
    body.innerHTML=`
      ${line('Tu vi',d.tuVi)}
      ${line('Linh thạch',d.linhThach)}
      ${line('Lịch luyện',d.lichLuyen)}
      ${N(d.canhGioi?.net)&&d.canhGioi.net?line('Cảnh giới',d.canhGioi):''}
      ${stats.map(([l,x])=>line(l,x)).join('')||'<div class="af-sub">Chỉ số: chưa đổi</div>'}
      ${bag.length?'<div class="af-sec">Vật phẩm trong túi</div>'+bag.join(''):''}
      <div class="af-sub">Năm ${F(d.base.nam)} → ${F(d.now.nam)} · bước ${this.stepN||0}${this.paused?' · tạm dừng':''} · (+ nhận, − mất, = thực)</div>`;
  },

  syncFab(){
    try{fab.style.display='';fab.style.visibility='visible'}catch{}
    const ICO_STOP=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>`,ICO_PAUSE=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`,ICO_PLAY=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
    let bar=document.getElementById(ID+'-afbar');
    if(!this.running){if(bar)bar.remove();document.getElementById(ID+'-afstats')?.remove();return}
    if(!bar){
      bar=document.createElement('div');
      bar.id=ID+'-afbar';
      bar.innerHTML=`<button type="button" data-a="stop" title="Dừng" aria-label="Dừng">${ICO_STOP}</button><button type="button" data-a="pause" title="Tạm dừng" aria-label="Tạm dừng">${ICO_PAUSE}</button>`;
      document.body.appendChild(bar);
      bar.addEventListener('click',e=>{
        const btn=e.target&&e.target.closest&&e.target.closest('[data-a]');
        const a=btn&&btn.getAttribute('data-a');
        if(a==='pause')this.pause();
        if(a==='stop')this.stop('tay');
      });
    }
    const pb=bar.querySelector('[data-a="pause"]');
    if(pb){
      pb.innerHTML=this.paused?ICO_PLAY:ICO_PAUSE;
      pb.title=this.paused?'Tiếp tục':'Tạm dừng';
      pb.setAttribute('aria-label',pb.title);
    }
    this.syncGainsBar();
    bar.dataset.paused=this.paused?'1':'0';
    try{vkDock()}catch{}
    if(!bar.classList.contains('incard'))try{
      const fr=fab.getBoundingClientRect();
      const w=40;
      bar.style.left=Math.max(4,fr.left+fr.width/2-w/2)+'px';
      bar.style.top='auto';
      bar.style.bottom=(window.innerHeight-fr.top+8)+'px';
    }catch{}
  }
};

/* ───────── Auto: nhóm sự kiện / chính sách lựa chọn / nhật ký ───────── */
const AF_UI={open:new Set(),sec:new Map()};
function afGrpHtml(){
  const A_=AutoFarm;A_.subOn('x');
  const off=A_.opts.grpOff;
  let totalOn=0,total=0;
  const body_=AF_GROUPS.map(([gk,gl])=>{
    const subs=AF_SUBS.filter(r=>r[0]===gk);
    if(!subs.length)return'';
    const n=subs.reduce((t,r)=>t+r[3],0),on=subs.filter(r=>!off.has(r[1])).reduce((t,r)=>t+r[3],0);
    totalOn+=on;total+=n;
    const open=AF_UI.open.has(gk);
    return `<div class="gg" data-g="${gk}"><div class="gh"><input type="checkbox" data-gcb="${gk}" aria-label="${E(gl)}"><button type="button" class="gt" data-gtog="${gk}"><span class="car">${open?'▾':'▸'}</span> <b>${E(gl)}</b> <small data-gcount="${gk}">${on}/${n}</small></button></div>
      <div class="gb" ${open?'':'hidden'}>${subs.map(r=>`<label class="sub"><input type="checkbox" data-sub="${E(r[1])}" ${off.has(r[1])?'':'checked'}><span>${E(r[2])} <small>${r[3]?r[3]+' sự kiện':''}${r[4]?` · <span class="r">⚠ ${r[4]} có cửa nguy</span>`:''}</small></span></label>`).join('')}</div></div>`;
  }).join('');
  return `<div class="grp" id="af-grp" data-total="${totalOn}/${total}">
    <div class="sub">Tích để cho phép, bỏ tích để Auto bỏ qua cả nhóm (gặp thì rời đi). Bấm tên nhóm để mở từng mục. Mặc định tắt: tuyển đồ · đại bỉ · công phá sơn môn.</div>
    <div class="bar"><button class="btn" data-gall="1">Chọn hết</button><button class="btn" data-gall="0">Bỏ hết</button><button class="btn" data-gdef="1">Mặc định</button></div>
    ${body_}</div>`;
}
function afSellHtml(){
  const o=AutoFarm.opts.sell,kinds=[...new Set([...C.items.values()].map(r=>r.loai).filter(Boolean))].sort((a,b)=>String(TYPE_NAMES[a]||a).localeCompare(TYPE_NAMES[b]||b,'vi'));
  const chip=(grp,val,label,on)=>`<label class="chip ${on?'on':''}" style="cursor:pointer"><input type="checkbox" data-sg="${grp}" value="${E(val)}" ${on?'checked':''} style="display:none">${E(label)}</label>`;
  const nk=A(o.kinds).length,ng=A(o.grades).length;
  return`<div id="af-sell" class="panel"><div class="sub">Dùng chính nút <b>Bán nhanh</b> (cạnh nút Dọn túi trong túi đồ): tới hạn thì tự bán những món thuộc loại + phẩm đã tick ngay trong túi, không cần đi tới thành thị hay tiệm. Món đã khóa, lệnh bài, Bảo vật Nghịch Thiên và món không có giá được bỏ qua.</div>
  <div class="bar" style="flex-wrap:wrap;gap:8px;margin-top:6px">
    <label class="sub"><input type="checkbox" id="sl-on" ${o.on?'checked':''}> <b>Bật tự bán đồ</b></label>
    <label class="sub">Bán khi túi có từ <input type="number" id="sl-stacks" min="1" max="999" value="${E(o.minStacks)}" style="width:64px"> loại vật phẩm (hoặc có đồ chờ cất)</label>
  </div>
  <div class="sub" style="margin:8px 0 3px"><b>Loại</b> (${nk}/${kinds.length}) <button class="btn" data-sa="kinds-all">Chọn tất cả</button> <button class="btn" data-sa="kinds-none">Bỏ chọn</button></div>
  <div class="hrow" style="flex-wrap:wrap">${kinds.map(k=>chip('kinds',k,TYPE_NAMES[k]||k,A(o.kinds).includes(k))).join('')}</div>
  <div class="sub" style="margin:8px 0 3px"><b>Phẩm</b> (${ng}/8) <button class="btn" data-sa="grades-all">Chọn tất cả</button> <button class="btn" data-sa="grades-none">Bỏ chọn</button></div>
  <div class="hrow" style="flex-wrap:wrap">${[1,2,3,4,5,6,7,8].map(x=>chip('grades',String(x),GRADE_NAMES[x],A(o.grades).map(Number).includes(x))).join('')}</div>
  <div class="bar" style="flex-wrap:wrap;gap:8px;margin-top:8px">
    <label class="sub"><input type="checkbox" id="sl-heal" ${o.keepHeal?'checked':''}> Không bán đan chữa thương</label>
  </div>
  
  <div class="sub" id="sl-msg" style="margin-top:6px">${E(AutoFarm._sellMsg||(o.on?"Đang chờ túi đủ số loại để tự bán.":""))}</div></div>`;
}
const SLM={sold:'Đã bán xong — xem nhật ký chạy để biết số món và linh thạch.',nothing:'Không có món nào khớp loại + phẩm đã tick.',nofilter:'Chưa tick loại hoặc phẩm nào.',err:'Có lỗi, xem nhật ký chạy.',busy:'Đang bận sự kiện/trận, thử lại sau.'};
function afSellWire(){
  const o=AutoFarm.opts.sell,box=$(body,'#af-sell');if(!box)return;
  const save=()=>AutoFarm.saveCfg();
  box.addEventListener('change',e=>{
    const t=e.target;
    if(t.dataset.sg){const grp=t.dataset.sg,set=new Set(A(o[grp]).map(String));t.checked?set.add(t.value):set.delete(t.value);o[grp]=grp==='grades'?[...set].map(Number).sort((a,b)=>a-b):[...set];save();t.closest('label').classList.toggle('on',t.checked);return}
    if(t.id==='sl-on'){o.on=t.checked;save();AutoFarm._sellAt=0;VIEWS.auto();return}
    if(t.id==='sl-stacks'){o.minStacks=Math.max(1,+t.value||60);save()}
    if(t.id==='sl-heal'){o.keepHeal=t.checked;save()}
  });
  box.addEventListener('click',e=>{
    const b=e.target.closest('[data-sa]');
    if(b){const [grp,mode]=b.dataset.sa.split('-');
      if(grp==='kinds')o.kinds=mode==='all'?[...new Set([...C.items.values()].map(r=>r.loai).filter(Boolean))]:[];
      else o.grades=mode==='all'?[1,2,3,4,5,6,7,8]:[];
      save();VIEWS.auto();return}
  });
}
function afSec(key,title,inner,open){
  const on=AF_UI.sec.has(key)?AF_UI.sec.get(key):open;
  return `<details class="sec" data-sec="${key}" ${on?'open':''}><summary>${title}</summary><div class="secb">${inner}</div></details>`;
}
function afPolHtml(){
  const P=AutoFarm.P();
  return `<div class="pol" id="af-pol">
    <div class="sub">Trong một sự kiện, Auto sẽ <b>không</b> chọn lựa chọn có hệ quả bị bỏ tích ở dưới (dựa trên effects thật của game, kể cả khi thất bại). Nếu mọi cửa đều trái chính sách thì bấm Thoát.</div>
    <div class="bar"><label class="sub grow">Mẫu nhanh
      <select id="af-polpre"><option value="">— chọn mẫu —</option><option value="chinh">Chính đạo · an toàn</option><option value="ma">Ma tu / tà đạo</option><option value="lieu">Liều lĩnh (trừ trọng thương)</option></select></label></div>
    ${AutoFarm.POL_INFO.map(([k,l,d])=>`<label class="sub"><input type="checkbox" data-pol="${k}" ${P[k]?'checked':''}><span><b>Cho phép: ${E(l)}</b><br><small>${E(d)}</small></span></label>`).join('')}</div>`;
}
function afJrnHtml(){
  AutoFarm.jrnLoad();
  return `<div class="jr">
    <div class="sub">Mỗi sự kiện gặp được ghi: nhóm, nội dung, mọi lựa chọn (rủi ro, cơ hội, giá trị, lý do bị loại), lựa chọn đã bấm, kết quả và thay đổi chỉ số. Xuất ra để gửi lại cho mình sửa lỗi.</div>
    <div class="bar"><button class="btn pri" id="af-jrn-json">Tải JSON</button><button class="btn" id="af-jrn-copy">Copy bản đọc</button><button class="btn" id="af-jrn-clear">Xóa</button></div>
    <div id="af-jrn" style="max-height:34vh;overflow:auto;font-size:12px">${AutoFarm.jrnListHtml()}</div></div>`;
}
function afGrpRefresh(root){
  const off=AutoFarm.opts.grpOff;let tOn=0,tAll=0;
  AF_GROUPS.forEach(([gk])=>{
    const subs=AF_SUBS.filter(r=>r[0]===gk);if(!subs.length)return;
    const n=subs.reduce((t,r)=>t+r[3],0),on=subs.filter(r=>!off.has(r[1])).reduce((t,r)=>t+r[3],0);
    tOn+=on;tAll+=n;
    const cb=$(root,`[data-gcb="${gk}"]`),ct=$(root,`[data-gcount="${gk}"]`);
    const nOn=subs.filter(r=>!off.has(r[1])).length;
    if(cb){cb.checked=nOn===subs.length;cb.indeterminate=nOn>0&&nOn<subs.length}
    if(ct)ct.textContent=on+'/'+n;
    subs.forEach(r=>{const x=$(root,`[data-sub="${r[1]}"]`);if(x)x.checked=!off.has(r[1])});
  });
  const t=$(body,'#af-grp-total');if(t)t.textContent=tOn+'/'+tAll;
}
function afWire(){
  body.querySelectorAll('details.sec').forEach(d=>d.addEventListener('toggle',()=>AF_UI.sec.set(d.dataset.sec,d.open)));
  const gp=$(body,'#af-grp');
  if(gp){
    afGrpRefresh(gp);
    gp.addEventListener('change',e=>{
      const t=e.target,off=AutoFarm.opts.grpOff;
      if(t.dataset.sub!==undefined){t.checked?off.delete(t.dataset.sub):off.add(t.dataset.sub)}
      else if(t.dataset.gcb){AF_SUBS.filter(r=>r[0]===t.dataset.gcb).forEach(r=>{t.checked?off.delete(r[1]):off.add(r[1])})}
      else return;
      AutoFarm.saveCfg();afGrpRefresh(gp);
    });
    gp.addEventListener('click',e=>{
      const tg=e.target.closest('[data-gtog]');
      if(tg){const k=tg.dataset.gtog,gb=tg.closest('.gg').querySelector('.gb');const open=gb.hasAttribute('hidden');open?(gb.removeAttribute('hidden'),AF_UI.open.add(k)):(gb.setAttribute('hidden',''),AF_UI.open.delete(k));tg.querySelector('.car').textContent=open?'▾':'▸';return}
      const all=e.target.closest('[data-gall]');
      if(all){const off=AutoFarm.opts.grpOff;AF_SUBS.forEach(r=>{all.dataset.gall==='1'?off.delete(r[1]):off.add(r[1])});AutoFarm.saveCfg();afGrpRefresh(gp);return}
      if(e.target.closest('[data-gdef]')){AutoFarm.opts.grpOff=new Set(AutoFarm.GRP_DEF_OFF);AutoFarm.saveCfg();afGrpRefresh(gp)}
    });
  }
  const pp=$(body,'#af-pol');
  if(pp){
    pp.addEventListener('change',e=>{
      const t=e.target;
      if(t.dataset.pol){AutoFarm.opts.pol[t.dataset.pol]=t.checked;AutoFarm.saveCfg();const sel=$(pp,'#af-polpre');if(sel)sel.value=''}
      else if(t.id==='af-polpre'&&t.value){
        AutoFarm.opts.pol={...AutoFarm.POL_DEF,...AutoFarm.POL_PRESET[t.value]};AutoFarm.saveCfg();
        pp.querySelectorAll('[data-pol]').forEach(x=>{x.checked=!!AutoFarm.opts.pol[x.dataset.pol]});
        toast('Đã áp mẫu: '+t.selectedOptions[0].textContent,'ok',2000);
      }
    });
  }
  const jj=$(body,'#af-jrn-json');if(jj)jj.onclick=()=>AutoFarm.exportJournal();
  const jc=$(body,'#af-jrn-copy');if(jc)jc.onclick=()=>AutoFarm.copyJournalText();
  const jx=$(body,'#af-jrn-clear');if(jx)jx.onclick=()=>{if(confirm('Xóa toàn bộ nhật ký sự kiện?'))AutoFarm.clearJournal()};
}
VIEWS.auto=()=>{
  try{const h=store.get('afHaiThuoc');if(typeof h==='boolean')AutoFarm.opts.includeHaiThuoc=h}catch{}
  try{const h=store.get('afDuocVien');if(typeof h==='boolean')AutoFarm.opts.includeDuocVien=h}catch{}
  const list=AutoFarm.targets().slice(0,40);
  const o=AutoFarm.opts;
  const inj=AutoFarm.injuryLevel();
  const heal=AutoFarm.pickHealItem();
  const injLine=inj>0
    ? `<div class="panel" style="border-color:var(--red,#c4472c)"><b class="r">Thương thế: ${E(AutoFarm.injuryName(inj))}</b><div class="sub">${heal?`Sẽ dùng: ${E(heal.ten)} (heal ${heal.heal})`:'Túi không có đan chữa — nên mua Hồi Xuân Đan / Kim Sang Dược / Sinh Cơ Đan'}</div></div>`
    : '';
  body.innerHTML=`<div class="panel"><b style="color:var(--gold)">Auto Farm</b>
    <div class="sub">Tự đi quanh vùng: săn yêu, làm việc trên bản đồ, ghé nơi gần có việc. Bấm Bắt đầu sẽ thu panel; tạm dừng/dừng ở nút cạnh icon tiên.</div></div>
  ${injLine}
  <div class="bar">
    <button class="btn pri" id="af-toggle">▶ Bắt đầu (thu panel)</button>
    <button class="btn" id="af-refresh">Quét lại</button>
    <button class="btn" id="af-export">Xuất log</button>
  </div>
  <div class="sum" id="af-stats">OK ${AutoFarm.stats.ok} · bỏ ${AutoFarm.stats.skip} · lỗi ${AutoFarm.stats.err} · chữa ${AutoFarm.stats.heal||0} · bế quan ${AutoFarm.stats.bq||0} · bán ${AutoFarm.stats.sell||0} món${AutoFarm.running?(AutoFarm.paused?' · TẠM DỪNG':' · ĐANG CHẠY'):''}</div>
  ${afSec('opt','Tùy chọn chạy',`<div class="bar" style="flex-wrap:wrap;gap:8px">
    <label class="sub"><input type="checkbox" id="af-san" ${o.onlySanYeu?'checked':''}> Chỉ săn yêu</label>
    <label class="sub"><input type="checkbox" id="af-near" ${o.preferNear!==false?'checked':''}> Ưu tiên nơi gần</label>
    <label class="sub"><input type="checkbox" id="af-places" ${o.includeNearPlaces!==false?'checked':''}> Ghé thành thị / trấn gần</label>
    <label class="sub"><input type="checkbox" id="af-nodes" ${o.includeMapNodes!==false?'checked':''}> Việc trên bản đồ</label>
    <label class="sub"><input type="checkbox" id="af-wild" ${o.includeWildSan!==false?'checked':''}> Săn yêu hoang dã</label>
    <label class="sub"><input type="checkbox" id="af-herb" ${o.includeHaiThuoc?'checked':''}> Hái thuốc dại</label>
    <label class="sub" title="Hái dược viên và Dựng lều chờ mùa thuốc ở nơi có sản nghiệp dược viên. Mỗi lần chờ mùa thuốc tốn vài năm tuổi thọ, nên mặc định tắt."><input type="checkbox" id="af-duoc" ${o.includeDuocVien?'checked':''}> Hái dược viên · chờ mùa thuốc (tốn thời gian)</label>
    <label class="sub"><input type="checkbox" id="af-toc" ${o.tocChien?'checked':''}> Tốc chiến (khi game cho phép)</label>
    <label class="sub"><input type="checkbox" id="af-tudia" ${o.skipTuDia?'checked':''}> Tránh tử địa / khó thắng</label>
    <label class="sub"><input type="checkbox" id="af-choose" ${o.autoChoose?'checked':''}> Tự chọn lựa chọn</label>
    <label class="sub"><input type="checkbox" id="af-heal" ${o.autoHeal?'checked':''}> Tự dùng thuốc chữa thương</label>
    <label class="sub" title="Hết thuốc chữa thương mà bị thương từ mức đã chọn: tự bế quan đúng số năm để thương thế lành hẳn (bế quan lành nhanh ×1,5 và còn được tu vi), khỏi phải ở chỗ săn yêu chờ lành."><input type="checkbox" id="af-bq" ${o.bqHeal?'checked':''}> Hết thuốc thì bế quan dưỡng thương, từ</label>
    <select id="af-bqlv"><option value="1" ${o.bqMinLevel==1?'selected':''}>Thương nhẹ</option><option value="2" ${o.bqMinLevel==2?'selected':''}>Thương nặng</option><option value="3" ${o.bqMinLevel==3?'selected':''}>Trọng thương</option></select>
    <label class="sub"><input type="checkbox" id="af-pauseheal" ${o.pauseIfNoHeal?'checked':''}> Dừng nếu hết thuốc (nặng+) khi không bế quan được</label>
    <label class="sub"><input type="checkbox" id="af-mapfollow" ${store.get('mapFollow',true)!==false?'checked':''}> Bản đồ tự dõi theo nhân vật</label>
  </div>
  <div class="bar">
    <label class="sub grow">Sau thắng (tù binh)
      <select id="af-xutri">
        <option value="tha" ${o.xuTri==='tha'?'selected':''}>Tha mạng</option>
        <option value="auto" ${o.xuTri==='auto'?'selected':''}>Tự động: kết liễu lấy đồ nếu game không cảnh báo</option>
        <option value="ket_lieu" ${o.xuTri==='ket_lieu'?'selected':''}>Kết liễu</option>
        <option value="phe" ${o.xuTri==='phe'?'selected':''}>Phế tu vi</option>
        <option value="suu_hon" ${o.xuTri==='suu_hon'?'selected':''}>Sưu hồn (nếu có)</option>
      </select>
    </label>
    <label class="sub grow">Mini game trên bản đồ (sòng bạc, cờ vây, truy tung, giải trận…)
      <select id="af-mini">
        <option value="auto" ${(o.mini||'auto')==='auto'?'selected':''}>Tự giải theo chỉ số (game tính kết quả, đi tiếp)</option>
        <option value="quit" ${o.mini==='quit'?'selected':''}>Rút lui an toàn (không thưởng, không rủi ro)</option>
        <option value="stop" ${o.mini==='stop'?'selected':''}>Dừng để tự chơi</option>
      </select>
    </label>
    <label class="sub grow">Bí cảnh dạng chuyến đi (bản 0.3.2+: có hạn ngày, khu, cơ duyên)
      <select id="af-realm">
        <option value="auto" ${(o.realm||'auto')==='auto'?'selected':''}>Tự vào & khám phá (nhặt cơ duyên, tránh chỗ hiểm, ra đúng hạn)</option>
        <option value="skip" ${o.realm==='skip'?'selected':''}>Không vào bí cảnh (đứng ngoài)</option>
        <option value="stop" ${o.realm==='stop'?'selected':''}>Dừng khi đang trong bí cảnh để tự chơi</option>
      </select>
    </label>
    <label class="sub grow">Ưu tiên khi chọn lựa chọn sự kiện
      <select id="af-focus">
        <option value="balanced" ${(o.focus||'balanced')==='balanced'?'selected':''}>Cân bằng</option>
        <option value="tuvi" ${o.focus==='tuvi'?'selected':''}>Tu vi / lịch luyện</option>
        <option value="taiNguyen" ${o.focus==='taiNguyen'?'selected':''}>Tài nguyên (linh thạch, đồ)</option>
        <option value="chiSo" ${o.focus==='chiSo'?'selected':''}>Chỉ số (thần thức, khí vận, đạo tâm…)</option>
      </select>
    </label>
    <label class="sub grow">Lùng con đầu đàn (săn yêu)
      <select id="af-apex">
        <option value="fallback" ${o.apex==='fallback'?'selected':''}>Săn thường trước (khi hiểm mới lùng đầu đàn)</option>
        <option value="never" ${o.apex==='never'?'selected':''}>Không bao giờ</option>
        <option value="prefer" ${(o.apex==='prefer'||o.apex==='always')?'selected':''}>Ưu tiên lùng đầu đàn</option>
      </select>
    </label>
    <label class="sub grow">Né săn quái (tên, cách nhau dấu phẩy)
      <input id="af-avoid" type="text" value="${E(o.avoidBeasts||'')}">
    </label>
    <label class="sub grow">Dừng khi thọ nguyên còn ≤ (năm)
      <input id="af-minlife" type="number" min="0" step="1" value="${o.minLifeYears??3}">
    </label>
    <label class="sub grow">Đuổi theo / buông tha
      <select id="af-pursuit">
        <option value="release" ${o.pursuit==='release'?'selected':''}>Buông tha (an toàn)</option>
        <option value="chase" ${o.pursuit==='chase'?'selected':''}>Đuổi theo</option>
        <option value="auto" ${o.pursuit==='auto'?'selected':''}>Tự động (tha nếu đang thương)</option>
      </select>
    </label>
  </div>
  </div>`,true)}
  ${afSec('sell','Tự bán đồ (Bán nhanh của game)'+(o.sell.on?' · <small>đang bật</small>':''),afSellHtml(),!!o.sell.on)}
  ${afSec('pol','Chính sách lựa chọn',afPolHtml(),false)}
  ${afSec('grp','Nhóm sự kiện Auto sẽ làm <small id="af-grp-total"></small>',afGrpHtml(),false)}
  ${afSec('jrn','Nhật ký sự kiện <small id="af-jrn-n">'+AutoFarm.jr.list.length+' bản ghi</small>',afJrnHtml(),false)}
  ${afSec('log','Nhật ký chạy (hệ thống)',`<div class="panel" style="max-height:32vh;overflow:auto;font-size:12px" id="af-log">${AutoFarm.log.slice().reverse().map(x=>`<div class="sub${x.kind==='err'?' r':x.kind==='ok'?' g':''}">[${E(x.tShow||x.t||'')}] ${E(x.msg)}</div>`).join('')||'<div class="sub">Chưa có nhật ký. Bấm Bắt đầu rồi gửi file log nếu lỗi.</div>'}</div>`,false)}
  ${afSec('tgt','Mục tiêu gần → xa ('+list.length+')',`${list.map(t=>`<article class="card ${t.danger.rank>=2?'d'+t.danger.rank:''}" data-slot="${E(t.slot)}" data-title="${E(t.title)}">
    <div class="ico nd">${sealIco('劍',34)}</div>
    <div><b>${E(t.title)}</b><small>${E(t.enc)} · ${E(t.slot)} · ${E(t.mode||'')}</small></div>
    <div class="side">${N(t.travel)?fmtTime(t.travel):'—'}<small>${N(t.miles)?fmtMiles(t.miles):''}</small></div>
    <div class="tags"><span class="tag">${E(t.danger.label)}</span>${t.left!=null?`<span class="tag g">Còn ${t.left}/3 lần săn</span>`:''}${t.priority>=40?`<span class="tag o">Việc gấp</span>`:''}</div>
    <div class="acts"><button class="btn" data-act="view">Xem</button><button class="btn pri" data-act="go">Đường</button></div>
  </article>`).join('')||'<div class="empty">Không có mục tiêu phù hợp trên map hiện tại.<br>Hãy đi khám phá thêm rồi quét lại. Tắt «Chỉ ev.san_yeu» để cày rộng hơn.</div>'}`,false)}`;
  afWire();
  $(body,'#af-toggle').onclick=()=>AutoFarm.start();
  $(body,'#af-refresh').onclick=()=>VIEWS.auto();
  $(body,'#af-export').onclick=()=>AutoFarm.exportLog();
  $(body,'#af-san').onchange=e=>{o.onlySanYeu=e.target.checked;AutoFarm.saveCfg();VIEWS.auto()};
  $(body,'#af-near').onchange=e=>{o.preferNear=e.target.checked;AutoFarm.saveCfg();VIEWS.auto()};
  $(body,'#af-places').onchange=e=>{o.includeNearPlaces=e.target.checked;AutoFarm.saveCfg();VIEWS.auto()};
  $(body,'#af-nodes').onchange=e=>{o.includeMapNodes=e.target.checked;AutoFarm.saveCfg();VIEWS.auto()};
  $(body,'#af-wild').onchange=e=>{o.includeWildSan=e.target.checked;AutoFarm.saveCfg();VIEWS.auto()};
  $(body,'#af-herb').onchange=e=>{o.includeHaiThuoc=e.target.checked;store.set('afHaiThuoc',o.includeHaiThuoc);VIEWS.auto()};
  $(body,'#af-herb').onchange=e=>{o.includeHaiThuoc=e.target.checked;store.set('afHaiThuoc',o.includeHaiThuoc);VIEWS.auto()};
  $(body,'#af-duoc').onchange=e=>{o.includeDuocVien=e.target.checked;store.set('afDuocVien',o.includeDuocVien);VIEWS.auto()};
  $(body,'#af-toc').onchange=e=>{o.tocChien=e.target.checked;AutoFarm.saveCfg()};
  $(body,'#af-tudia').onchange=e=>{o.skipTuDia=e.target.checked;AutoFarm.saveCfg();VIEWS.auto()};
  $(body,'#af-choose').onchange=e=>{o.autoChoose=e.target.checked;AutoFarm.saveCfg()};
  $(body,'#af-heal').onchange=e=>{o.autoHeal=e.target.checked;store.set('afAutoHeal',o.autoHeal)};
  $(body,'#af-pauseheal').onchange=e=>{o.pauseIfNoHeal=e.target.checked;AutoFarm.saveCfg()};
  $(body,'#af-bq').onchange=e=>{o.bqHeal=e.target.checked;AutoFarm.saveCfg()};
  $(body,'#af-bqlv').onchange=e=>{o.bqMinLevel=+e.target.value||2;AutoFarm.saveCfg()};
  afSellWire();
  $(body,'#af-mapfollow').onchange=e=>{try{store.set('mapFollow',e.target.checked)}catch{}};
  $(body,'#af-realm')&&($(body,'#af-realm').onchange=e=>{o.realm=e.target.value;store.set('afRealm',o.realm);toast('Đã nhớ: bí cảnh = '+o.realm,'ok',2200)});
  $(body,'#af-mini')&&($(body,'#af-mini').onchange=e=>{o.mini=e.target.value;store.set('afMini',o.mini);toast('Đã nhớ: mini game = '+o.mini,'ok',2200)});
  $(body,'#af-xutri').onchange=e=>{o.xuTri=e.target.value;store.set('xuTri',o.xuTri);toast('Đã nhớ: xử tù binh = '+o.xuTri,'ok',2200)};
  $(body,'#af-avoid').onchange=e=>{o.avoidBeasts=String(e.target.value||'');store.set('afAvoid',o.avoidBeasts);toast('Né: '+(o.avoidBeasts||'(trống)'),'ok',2000)};
  $(body,'#af-minlife').onchange=e=>{o.minLifeYears=Math.max(0,+e.target.value||0);store.set('afMinLife',o.minLifeYears);toast('Dừng khi thọ ≤ '+o.minLifeYears+' năm','ok',2000)};
  $(body,'#af-focus').onchange=e=>{o.focus=e.target.value;store.set('afFocus',o.focus);toast('Ưu tiên lựa chọn: '+e.target.selectedOptions[0].textContent,'ok',2000)};
  $(body,'#af-apex').onchange=e=>{o.apex=e.target.value;store.set('afApex',o.apex);toast('Lùng đầu đàn = '+o.apex,'ok',2000)};
  $(body,'#af-pursuit').onchange=e=>{o.pursuit=e.target.value;store.set('afPursuit',o.pursuit);toast('Đuổi/tha = '+o.pursuit,'ok',2000)};
};

/* ───────── Tab: Treo thưởng (việc đã nhận) ───────── */
const strip=s=>T(String(s??'').replace(/[-]/g,''));
function jobRows(){
  const r=run(),list=A(r.viecNhan),out=[];
  for(const v of list){
    if(!v||typeof v!=='object')continue;
    const slot=v.slot,enc=v.enc?C.encounters.get(v.enc):null,title=strip(v.ten||enc?.ten||'Việc treo thưởng');
    if(!hasSlot(slot)){out.push({key:'job|'+v.id,slot:null,title,kind:'Treo thưởng',icon:'賞',place:'Chưa rõ nơi',ok:false,why:'Không rõ địa điểm',tags:[],travel:NaN,miles:NaN,slack:null,danger:{rank:0}});continue}
    const travel=travelTo(slot),left=N(v.hetHanNam)?+v.hetHanNam-nowYear():null,slack=left!==null?left-(N(travel)?travel:0):null;
    const row=makeRow({key:'job|'+(v.id||slot),slot,title,kind:'Treo thưởng',icon:'賞',enc:{__han:v.hetHanNam}});
    row.tags=[left!==null?`Hạn còn ${fmtTime(Math.max(0,left))}`:'Không giới hạn thời gian'];
    if(N(v.congHien))row.tags.push(`Công hiến ${F(v.congHien)}`);
    if(v.thuong&&typeof v.thuong==='string')row.tags.push('Thưởng: '+strip(v.thuong));
    row.hetHan=left;out.push(row);
  }
  return out;
}
const jobUi={sort:'urgent'};
VIEWS.bounty=()=>{
  const rows=jobRows().sort(SORTS[jobUi.sort].fn);
  body.innerHTML=`<div class="bar"><select id="j-sort" class="grow">${Object.entries(SORTS).map(([k,v])=>`<option value="${k}" ${k===jobUi.sort?'selected':''}>${v.name}</option>`).join('')}</select></div><div class="sum">${rows.length} việc đã nhận · nhận ở bảng treo thưởng thôn trấn, thành, kinh đô hoặc điện nhiệm vụ tông môn</div>${rows.map(r=>r.slot?cardHtml(r):`<article class="card late"><div class="ico nd">${sealIco('賞',34)}</div><div><b>${E(r.title)}</b><small>Chưa rõ nơi làm việc</small></div></article>`).join('')||'<div class="empty">Bạn chưa nhận việc treo thưởng nào.<br>Nhận việc ở bảng treo thưởng rồi quay lại đây.</div>'}`;
  $(body,'#j-sort').onchange=e=>{jobUi.sort=e.target.value;render()};
};

/* ───────── Tab: Nhân mạch ───────── */
const SEX={nam:'Nam',nu:'Nữ'};
const REL_NAME={quen_biet:'Quen biết',doi_thu:'Đối thủ',bang_huu:'Bằng hữu',hiem_khich:'Hiềm khích',ke_thu:'Kẻ thù',tu_thu:'Tử thù',tri_ky:'Tri kỷ',ket_nghia:'Huynh đệ kết nghĩa',dao_lu:'Đạo lữ',su_phu:'Sư phụ',phan_boi:'Kẻ phản bội'};
const relName=k=>REL_NAME[k]||String(k||'quen_biet').replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
const TRIP_NAME={lich_luyen:'Lịch luyện',viec:'Lo việc',ve_que:'Về quê',tham:'Tới thăm'};
let facSlotIdx=null;
const facSlot=dd=>{if(!facSlotIdx){facSlotIdx=new Map();for(const s of A(W.slots))if(s?.dia_danh)facSlotIdx.set(s.dia_danh,s.id)}return facSlotIdx.get(dd)||null};
/* Nơi ở gốc của NPC — theo hàm game: người giữ ghế/sư phụ ở thế lực của họ; đạo lữ theo động phủ/tông môn của người chơi */
function npcBase(npc){
  const r=run();
  if(npc.theLuc&&(npc.seat||npc.danhPhan==='su_phu')){const s=facSlot(npc.theLuc);if(s&&hasSlot(s))return{slot:s,note:'Ở thế lực của họ · '+slotLabel(s),src:'home'}}
  const mine=Object.keys(r.noiChon||{}).find(k=>r.noiChon[k]?.chuNhan==='nguoi_choi');
  if(npc.danhPhan==='dao_lu'){
    if(npc.home&&r.noiChon?.[npc.home]?.chuNhan==='nguoi_choi')return{slot:npc.home,note:'Ở động phủ của bạn',src:'home'};
    const y=mine||(typeof r.flags?.mon_phai==='string'?r.flags.mon_phai:null);if(y&&hasSlot(y))return{slot:y,note:'Ở chỗ bạn · '+slotLabel(y),src:'home'};
  }
  if(hasSlot(npc.home))return{slot:npc.home,note:r.noiChon?.[npc.home]?.chuNhan==='nguoi_choi'?'Ở động phủ của bạn':'Ở nhà · '+slotLabel(npc.home),src:'home'};
  if(hasSlot(npc.que))return{slot:npc.que,note:'Quê nhà · '+slotLabel(npc.que),src:'home'};
  return null;
}
function personLocation(id,npc){
  const r=run(),now=nowYear();
  for(const [key,node] of Object.entries(r.nodes||{})){if(!node||node.viec)continue;if(node.npc===id||Object.values(node.vars||{}).some(v=>String(v)===id)){const s=node.slot||key;if(hasSlot(s))return{slot:s,note:'Đang xuất hiện trên bản đồ',src:'now'}}}
  if((r.companions||(r.dongHanh?[r.dongHanh]:[])).some(c=>c.npc===id))return{slot:r.viTri,note:'Đang đồng hành cùng bạn',src:'with'};
  const base=npcBase(npc),tr=npc.trip&&N(npc.trip.until)&&+npc.trip.until>now?npc.trip:null;
  if(tr){
    if(N(tr.arrive)&&+tr.arrive>now&&hasSlot(tr.to)){const from=hasSlot(tr.from)?tr.from:base?.slot||null;return{slot:from,note:`Đang trên đường tới ${slotLabel(tr.to)} · tới sau ~${fmtTime(+tr.arrive-now)}`,src:'trip'}}
    if(hasSlot(tr.to))return{slot:tr.to,note:`${TRIP_NAME[tr.kind]||'Đang đi'} · ${slotLabel(tr.to)} · về sau ~${fmtTime(Math.max(.1,+tr.until-now))}`,src:'trip'};
  }
  if(base)return base;
  if(hasSlot(npc.noiGap))return{slot:npc.noiGap,note:'Nơi gặp gần nhất · '+slotLabel(npc.noiGap),src:'seen'};
  return{slot:null,note:'Chưa rõ tung tích',src:'none'};
}
function peopleRows(){
  const r=run(),out=[],yr=Math.floor(nowYear());
  for(const [id,npc] of Object.entries(r.npc||{})){
    if(!npc||npc.chuaGap)continue;
    const def=C.npc?.get?.(id.replace(/\.\d+$/,''))||C.npc?.get?.(npc.goc),alive=npc.song!==false,loc=alive?personLocation(id,npc):{slot:null,note:'Đã khuất',src:'none'},here=loc.slot&&loc.slot===r.viTri;
    const acts=[];
    if(alive){if(here){acts.push('Đang ở cùng nơi — có thể gặp');if(npc.lastGiftYear!==yr)acts.push('Có thể tặng quà');if(npc.lastAskYear!==yr)acts.push('Có thể hỏi chuyện');if(npc.danhPhan==='dao_lu')acts.push('Việc đạo lữ')}else if(loc.slot)acts.push('Có thể tìm đến')}
    out.push({id,name:strip(npc.ten||id),title:strip(def?.goi||''),sex:SEX[String(npc.gioiTinh||'').toLowerCase()]||'Chưa rõ',alive,realm:REALMS[npc.canhGioi]?`${REALMS[npc.canhGioi]}${N(npc.tieuCanhGioi)?' · '+STAGES[npc.tieuCanhGioi]:''}`:'',age:N(npc.namSinh)?Math.floor(nowYear()-npc.namSinh):null,rel:relName(npc.danhPhan),relKey:npc.danhPhan||'quen_biet',fav:N(npc.haoCam)?+npc.haoCam:0,debt:N(npc.no?.so)?+npc.no.so:0,romance:Boolean(npc.tinhY),hurt:alive&&N(npc.injuredUntil)&&+npc.injuredUntil>nowYear()?+npc.injuredUntil-nowYear():0,loc,here,acts,travel:loc.slot?travelTo(loc.slot):NaN,miles:loc.slot?milesTo(loc.slot):NaN,kind:def?.loai||''});
  }
  return out;
}
/* ───────── Nhân mạch: tương tác NPC (điều kiện lấy từ code game: npc_interact, npc_invite, dualCultivation, hunt) ───────── */
const NPC_FRIEND=['tri_ky','ket_nghia','dao_lu'];
const DRAIN_ML=0.1; /* hằng ML của game: tỉ lệ tu vi thu khi thải bổ */
const NPC_FILTERS=[['all','Mọi việc'],['gift','Có thể tặng quà ngay'],['hunt','Kẻ thù truy tìm được'],['invite','Mời tới được'],['drain','Thải bổ được'],['dual','Song tu được']];
const giftLevel=g=>g>=10?'rất vui':g>=4?'vui':'phải phép';
function npcFlags(id,npc,e,inv){
  const f={};
  if(!npc||npc.song===false||npc.chuaGap)return f;
  try{const hb=g.huntBase?.(id);if(hb!==undefined&&hb!==null){f.foe=true;f.huntSlot=hb;f.huntBlock=g.huntBlock?.(id)||''}}catch{}
  const iv=inv?.get(id);if(iv){f.invite=true;f.inviteYears=iv.years;f.inviteReason=iv.reason||''}
  try{const DB=coreFn('drainBlock'),SV=coreFn('drainerBlock');if(DB&&e){f.drainerReason=SV?(SV(e)||''):'';f.drainReason=DB(e,id)||'';f.drainOk=!f.drainReason}}catch{}
  if(npc.danhPhan==='dao_lu'){try{const DU=coreFn('dualBlock');if(DU&&e){f.dualReason=DU(e,id)||'';f.dualOk=!f.dualReason}}catch{}}
  return f;
}
function npcGifts(id,npc,e){
  const out=[];const GF=coreFn('giftable'),GA=coreFn('giftAffinity');
  if(!GF||!GA||!e)return{list:out,like:''};
  for(const [iid,cnt] of Object.entries(me().tuiDo||{})){
    try{if(!GF(e,iid))continue;const def=C.items.get(iid);if(!def)continue;out.push({id:iid,ten:T(def.ten),n:Number(cnt)||1,gain:Number(GA(e,id,npc,def))||0})}catch{}
  }
  out.sort((a,b)=>b.gain-a.gain||a.ten.localeCompare(b.ten,'vi'));
  let like='';try{like=String(g.relationInfo?.(id)?.like||'')}catch{}
  return{list:out,like};
}
/* ───────── Nhân mạch: luật thời gian & đạo lữ — đọc từ code game (banCoTheTham, ev.tham_ban_cu, ev.rung_dong/nhan_duyen) ───────── */
const waitTxt=y=>{y=Math.max(0,+y||0);const m=Math.ceil(y*12-1e-6);if(m<=0)return'chưa tới 1 tháng';const Y=Math.floor(m/12),M=m%12;return(Y?Y+' năm':'')+(Y&&M?' ':'')+(M?M+' tháng':'')};
const VISIT_GAP=5,FRIEND_REL=['bang_huu','tri_ky','ket_nghia','dao_lu'];
function visitInfo(id,npc,e){
  const r=run();
  if(npc.chuaGap)return{ok:false,why:'Chưa từng gặp mặt nên chưa thăm được'};
  if(!FRIEND_REL.includes(npc.danhPhan||''))return{ok:false,why:`Mới chỉ ${relName(npc.danhPhan||'quen_biet').toLowerCase()} — game chỉ cho "Thăm bạn cũ" với bằng hữu, tri kỷ, huynh đệ kết nghĩa hoặc đạo lữ`};
  const last=npc.namGapCuoi??npc.namGap,since=r.nam-last,remain=VISIT_GAP-since;
  if(remain>1e-9)return{ok:false,why:`Mới gặp cách đây ${waitTxt(since)} — game bắt cách nhau ${VISIT_GAP} năm, còn phải đợi ${waitTxt(remain)} nữa`,wait:remain};
  if(!npcInRange(e,npc))return{ok:false,why:'Ở xa quá tầm đi lại của ngươi — phải tới gần mới thăm được'};
  return{ok:true};
}
function evLimit(d){
  const r=run(),h=r.history?.[d.id],lq=limitsOf(d.limits),L={moi_run:lq.moi,hoi_chieu_nam:lq.cd};
  if(L.moi_run!==undefined&&(h?.lan??0)>=L.moi_run)return'Đã hết lượt trong kiếp này';
  if(L.hoi_chieu_nam!==undefined&&h&&Number.isFinite(h.namCuoi)){const w=L.hoi_chieu_nam-(r.nam-h.namCuoi);if(w>1e-9)return'Còn đợi '+waitTxt(w)}
  return'';
}
const LIFE_YOUNG=0.4;
function daoLuDiag(id,npc,e){
  const r=run(),mv=me(),out={rows:[],step:'',blockWhy:''};
  if(npc.danhPhan==='dao_lu'){out.done=true;return out}
  if(npc.chuaGap||!npc.song)return out;
  const mine=mv.gioiTinh??'nam',age=Math.floor(r.nam-npc.namSinh),life=Number(BASE_LIFE[npc.canhGioi])||0,lim=life*LIFE_YOUNG,fav=Number(npc.haoCam)||0;
  const second=!!npc.tinhY,need=second?75:55;
  const others=Object.entries(r.npc).filter(([k,n])=>k!==id&&n.song&&(n.tinhY||n.danhPhan==='dao_lu')).map(([,n])=>strip(n.ten||''));
  const dl=Object.values(r.npc).filter(n=>n.danhPhan==='dao_lu').length;
  const R=(ok,label,detail)=>out.rows.push({ok,label,detail});
  R(['bang_huu','tri_ky'].includes(npc.danhPhan),'Danh phận bằng hữu hoặc tri kỷ',`hiện là ${relName(npc.danhPhan||'quen_biet').toLowerCase()}`);
  R(fav>=need,`Hảo cảm ≥ ${need}`,`hiện ${F(fav)}`);
  R(npc.gioiTinh&&npc.gioiTinh!==mine,'Khác giới với ngươi',`họ ${SEX[String(npc.gioiTinh||'').toLowerCase()]||'?'}, ngươi ${SEX[mine]||mine}`);
  R(age<=lim,`Còn trẻ (tuổi ≤ ${Math.floor(lim)}, tức ${Math.round(LIFE_YOUNG*100)}% thọ nguyên cảnh giới hiện tại)`,`họ ${age} tuổi`);
  if(!second)R(!npc.tinhY&&!others.length,'Cả ngươi lẫn họ chưa để ý ai khác',others.length?`đang có tình ý/đạo lữ với: ${others.slice(0,3).join(', ')}`:'chưa có');
  else R(true,'Họ đã có tình ý với ngươi','đã nhận hoa');
  R(dl===0,'Ngươi chưa có đạo lữ',dl?`đã có ${dl} đạo lữ`:'chưa có');
  const bad=out.rows.filter(x=>!x.ok);
  out.step=bad.length?'':(second?'ngo':'hoa');
  out.pending=second?'ngo':'hoa';
  out.blockWhy='';
  return out;
}
function daoLuHtml(DL,npc){
  if(DL.done)return`<div class="sub" style="margin-top:8px">${grpIco('dao_lu',18)}Đã là đạo lữ của ngươi.</div>`;
  if(!DL.rows.length)return'';
  const ok=DL.rows.every(x=>x.ok);
  return`<details class="dl-box" ${ok?'open':''}><summary><b>Đường tới đạo lữ</b> <span class="sub">· bước ${DL.pending==='ngo'?'2/2 · ngỏ ý kết đạo lữ':'1/2 · tỏ lòng bằng nhành hoa'} ${ok?'· đủ điều kiện, bấm nút phía trên':'· chưa đủ'}</span></summary>${DL.rows.map(x=>`<div class="sub dl-r ${x.ok?'ok':'no'}">${x.ok?'✔':'✘'} ${E(x.label)} <i>— ${E(x.detail)}</i></div>`).join('')}<div class="sub" style="margin-top:4px">Cả hai bước nằm trong "Thăm bạn cũ" (lựa chọn ẩn, chỉ hiện khi đủ điều kiện). Tỏ lòng còn một lần thử khí vận: hỏng thì tụt 3 hảo cảm. Sau khi họ nhận hoa và hảo cảm ≥ 75 mới ngỏ ý kết đạo lữ được.</div></details>`;
}
function bondWhy(bl){
  const y=Math.ceil(Number(bl.years)||0);
  return ({gap:'Chênh cảnh giới quá xa',cold:'Giao tình còn lạnh',years:'Mới quen, còn chờ ~'+y+' năm',affinity:'Hảo cảm chưa đủ',full:'Danh sách bạn đã đầy',cooldown:'Vừa tỏ lòng, còn chờ ~'+y+' năm',heart:'Ngươi đã có tình ý với người khác',consort:'Ngươi đã có đạo lữ',law:bl.note?strip(bl.note):'Chưa hợp điều kiện',away:'Chưa cùng nơi với họ',busy:'Họ đang bận',wounded:'Ngươi đang trọng thương'})[bl.reason]||('Chưa đủ điều kiện ('+bl.reason+')');
}
function npcPanel(x,npc,e,inv,fl){
  const parts=[];
  const nm=E(x.name);
  /* 0. Gọi ra tương tác — mỗi nút đã kiểm tra đúng điều kiện của game; bấm là mở ngay trong game */
  if(x.alive){
    const busy=npcBusy(),VI=visitInfo(x.id,npc,e),DL=daoLuDiag(x.id,npc),yr=Math.floor(run().nam),giftWait=npc.lastGiftYear===yr?(yr+1-run().nam):0;
    const evs=npcEvents(x.id,npc,e);
    const notesM=new Map();
    const B=(k,a,t,why,pri)=>{const dis=busy||why;if(why&&!busy){const l=notesM.get(why)||[];l.push(t);notesM.set(why,l)}return`<button class="btn npcb ${pri?'pri':''}" data-npcgo="${k}" data-id="${E(x.id)}" ${a?`data-arg="${E(a)}"`:''} ${dis?'disabled':''} ${why?`title="${E(why)}"`:''}><span>${t}</span></button>`};
    const vWhy=VI.ok?'':VI.why;
    const btns=[
      B('visit','','Thăm bạn cũ',vWhy,1),
      B('visit','han','Hàn huyên',vWhy),
      B('visit','tu','Tu luyện cùng',vWhy),
      B('visit','tang','Tặng quà',vWhy||(giftWait>0?`Năm nay đã tặng rồi — đợi sang năm (còn ${waitTxt(giftWait)})`:'')),
      ...(()=>{
        /* 0.3.0: Kết giao / Tỏ lòng / Ngỏ ý là nút riêng của thẻ người (g.startBond); bản cũ vẫn đi qua "Thăm bạn cũ" */
        let bc=null,root=null;
        try{if(typeof g.startBond==='function'){bc=g.personCard?.({kind:'npc',id:x.id})?.bondCommand||null}}catch{}
        try{const RV=coreFn('npcRootView'),e1=g.readCtx?.();if(RV&&e1)root=RV(e1,x.id)||null}catch{}
        const out=[];
        // Nút của thẻ người (chỉ có khi đang gặp mặt cùng nơi) — luôn thêm đường "Thăm bạn cũ" để người ở xa vẫn tỏ lòng / ngỏ ý được
        if(bc){const LB={befriend:'Kết giao',confess:'Tỏ lòng',propose:'Ngỏ ý kết đạo lữ'}[bc.kind]||bc.kind;const bw=bc.blocked?bondWhy(bc.blocked):'';out.push(B('bond',bc.kind,LB,bw,!bw))}
        out.push(DL.step==='hoa'?B('visit','hoa','Tỏ lòng · tặng hoa (qua thăm)',vWhy||DL.blockWhy):'',DL.step==='ngo'?B('visit','ngo','Ngỏ ý kết đạo lữ (qua thăm)',vWhy||DL.blockWhy):'');
        if(root&&typeof g.revealNpcRoot==='function'&&!root.line)out.push(B('root','','Dò căn cốt',root.canProbe?'':(root.reason||'Chưa dò được')));
        return out;
      })(),
      npc.danhPhan==='dao_lu'?B('dual','','Song tu',''):'',
      fl.drainOk&&!fl.foe?B('drain','','Thải bổ',''):'',
      `<button class="btn npcb" data-npcpin="${E(x.id)}"><span>${npc.pinned?'Bỏ ghim':'Ghim'}</span></button>`,
      (run().companions||(run().dongHanh?[run().dongHanh]:[])).some(c=>c.npc===x.id)?'<button class="btn npcb" data-npcend="'+E(x.id)+'"><span>Từ biệt</span></button>':''
    ].filter(Boolean).join('');
    const notes=[...notesM].map(([w,l])=>`<b>${l.join(' · ')}</b>: ${E(w)}`);
    const evb=evs.map(v=>{const why=v.lock||(npcInRange(e,npc)?'':'Ở xa quá tầm đi lại');return`<button class="btn npcb" data-npcgo="ev" data-id="${E(x.id)}" data-arg="${E(v.id)}" ${busy||why?'disabled':''} title="${E((why?why+' — ':'')+(v.gap==='cho_ho'?'Sự kiện ở nơi họ':'Họ tìm tới'))}"><span>${E(v.ten)}${v.lock?`<small>${E(v.lock)}</small>`:EV_GROUP[v.kind]?`<small>${EV_GROUP[v.kind]}</small>`:''}</span></button>`}).join('');
    parts.push(`<div class="npc-sec"><b>${grpIco('%s',18)}Gọi ra · tương tác ngay</b> <span class="sub">· bấm là mở ngay trong game, bảng tool tự hạ xuống</span>${busy?`<div class="sub" style="color:var(--amber)">${E(busy)}</div>`:''}<div class="npc-grid">${btns}</div>${notes.length?`<div class="sub" style="margin-top:6px;line-height:1.55">${notes.map(n=>'• '+n).join('<br>')}</div>`:''}${evs.length?`<div class="sub" style="margin:8px 0 4px">Chuyện hợp với người này lúc này (${evs.length}) — đúng điều kiện của game:</div><div class="npc-grid">${evb}</div>`:'<div class="sub" style="margin-top:6px">Lúc này không có chuyện đặc biệt nào hợp với họ.</div>'}${daoLuHtml(DL,npc)}</div>`);
  }
  /* 1. Tặng quà */
  if(x.alive&&!fl.foe){
    const G=npcGifts(x.id,npc,e),yr=Math.floor(run().nam),given=npc.lastGiftYear===yr;
    const top=G.list.slice(0,5);
    parts.push(`<div class="npc-sec"><b>${grpIco('%s',18)}Tặng quà</b> <span class="sub">${given?'· năm nay đã tặng, đợi sang năm':x.here?'· đang cùng nơi, tặng được':'· cần ở cùng nơi với họ'}${G.like?` · họ ưa: ${E(G.like)}`:' · chưa biết sở thích (tặng một lần để biết)'}</span>${top.length?`<div class="sub" style="margin-top:3px">${top.map(t=>`${E(t.ten)} ×${t.n}: <b>+${t.gain}</b> hảo cảm (${giftLevel(t.gain)})`).join('<br>')}</div>`:'<div class="sub">Túi không có món tặng được.</div>'}</div>`);
  }
  /* 2. Truy tìm kẻ thù / báo thù */
  if(fl.foe){
    const sl=fl.huntSlot;
    parts.push(`<div class="npc-sec"><b>${grpIco('%s',18)}Truy tìm · báo thù</b> <span class="sub">· nơi xuất thân: ${E(sl?slotLabel(sl):'?')}</span><div class="sub">${fl.huntBlock?E(fl.huntBlock):'Có thể truy tìm ngay: nếu hắn đang ở đây sẽ giáp mặt, nếu không sẽ biết hắn ở chốn nào gần đó.'}</div><div class="acts">${sl?`<button class="btn" data-npcact="view" data-slot2="${E(sl)}" data-t2="${nm}">Xem nơi xuất thân</button><button class="btn" data-npcact="go" data-slot2="${E(sl)}" data-t2="${nm}">Đường đi an toàn</button>`:''}<button class="btn pri" data-npcact="hunt" data-id="${E(x.id)}" ${fl.huntBlock?'disabled':''}>Truy tìm</button></div></div>`);
  }
  /* 3. Mời tới */
  if(fl.invite&&fl.inviteReason!=='Đang ở ngay đây'){
    const items=Object.keys(me().tuiDo||{}).filter(i=>{const d=C.items.get(i);return d&&A(d.dung).some(u=>u&&'truyen_am' in u)});
    const sel=items.length?`<select data-invitesel="${E(x.id)}">${items.map(i=>`<option value="${E(i)}">${E(T(C.items.get(i).ten))} ×${me().tuiDo[i]}</option>`).join('')}</select>`:'';
    parts.push(`<div class="npc-sec"><b>${grpIco('%s',18)}Mời tới chỗ ta</b> <span class="sub">· ${fl.inviteReason?E(fl.inviteReason):`họ sẽ tới sau khoảng ${Math.max(1,Math.ceil(fl.inviteYears||0))} năm`}</span><div class="sub">${items.length?'Dùng vật truyền âm (hạc giấy…) trong túi; họ có thể mất vài năm mới tới và ở lại một lúc.':'Túi không có vật truyền âm để gửi lời mời.'}</div><div class="acts">${sel}<button class="btn pri" data-npcact="invite" data-npc="${E(x.id)}" ${fl.inviteReason||!items.length?'disabled':''}>Mời tới</button></div></div>`);
  }
  /* 4. Thải bổ / Song tu */
  if(fl.dualReason!==undefined&&x.alive){
    let gain='';try{const DG=coreFn('dualGain');gain=DG?` · được ~${F(Math.round(DG(e)))} tu vi`:''}catch{}
    parts.push(`<div class="npc-sec"><b>${grpIco('%s',18)}Song tu (đạo lữ)</b> <span class="sub">${fl.dualOk?'· làm được'+gain:'· '+E(fl.dualReason)}</span><div class="sub">Cách nhau tối thiểu 5 năm; làm ở mục hành động song tu (1 năm).</div></div>`);
  }
  if(fl.drainReason!==undefined&&x.alive&&!fl.drainerReason){
    let gain='';try{const DG=coreFn('drainGain');gain=DG&&fl.drainOk?` · được ~${F(Math.round(DG(e,npc.canhGioi,DRAIN_ML)))} tu vi`:''}catch{}
    parts.push(`<div class="npc-sec"><b>${grpIco('%s',18)}Thải bổ</b> <span class="sub">${fl.drainOk?'· làm được'+gain:'· '+E(fl.drainReason)}</span><div class="sub">Điều kiện game: tà tu có công pháp hợp hoan đang vận hành; hảo cảm ≥ 60; mỗi người 5 năm một lần, toàn thân 3 năm một lần. Làm ở mục hành động “Thải bổ” (1 năm).</div></div>`);
  }
  /* 5. Mốc hảo cảm */
  const fav=Number(npc.haoCam)||0,MOCS=[-100,-50,-20,20,60,100],nx=MOCS.find(m=>m>fav);
  parts.push(`<div class="npc-sec sub">Hảo cảm ${fav>0?'+':''}${F(fav)}${nx!==undefined?` · mốc kế ${nx>0?'+':''}${nx}`:' · đã tối đa'}. Hảo cảm ≥ 60 mới thải bổ được.</div>`);
  return parts.join('');
}

/* ───────── Nhân mạch: gọi NPC ra tương tác trực tiếp (mở encounter bằng core.startEncounter, lọc điều kiện bằng chuyenCua/trongTam/banCoTheTham của game) ───────── */
const EV_SKIP=new Set(['ev.tham_ban_cu','ev.song_tu','ev.thai_bo']);
const EV_GROUP={chien_dau:'Có giao chiến',tong_mon:'Sư môn',tu_luyen:'Tu luyện'};
const evName=(d,nm)=>strip(T(d.ten||d.id)).replace(/\{[^}]*\}/g,nm).trim();
function npcBusy(){const r=run();return r.active?'Đang có một sự kiện mở — xong việc đó đã.':r.bienCo?'Đang có biến cố chờ — xử lý trước.':''}
function npcEvents(id,npc,e){
  const out=[],CF=coreFn('chuyenCua'),DP=coreFn('dipCua');
  if(!CF||!DP||!e||!npc||npc.song===false)return out;
  let list=[];try{list=CF(e,id,DP(npc))||[]}catch{}
  const nm=strip(npc.ten||'');
  for(const d of list){if(EV_SKIP.has(d.id))continue;out.push({id:d.id,ten:evName(d,nm),kind:d.kind||'su_kien',gap:d.gap_o||'tim_toi',lock:evLimit(d)})}
  return out;
}
function npcInRange(e,npc){try{const f=coreFn('trongTam');return f?!!f(e,npc):true}catch{return true}}
function npcStart(evId,vars){
  const SE=coreFn('startEncounter');
  if(!SE||typeof g.dev!=='function')return 'Bản game này không cho tool mở sự kiện trực tiếp.';
  const b=npcBusy();if(b)return b;
  let err='';
  g.dev(ctx=>{try{if(!SE(ctx,evId,ctx.run.viTri,vars))err='Game không mở được sự kiện này.'}catch(x){err=String(x?.message||x)}});
  if(!err&&!run().active)err='Sự kiện không mở ra (có thể chưa đủ điều kiện).';
  return err;
}
function encPick(match){
  let v=null;try{v=g.encounterView?.()}catch{}
  const c=v?.choices?.find(x=>x.available&&match(x.text||''));
  if(!c)return false;g.choose(c.index);return true;
}
function npcLaunch(kind,id,arg){
  const npc=run().npc[id];if(!npc||npc.song===false)return 'Người này không còn để gặp.';
  const nm=strip(npc.ten||'');
  if(kind==='visit'){
    const e0=g.readCtx?.(),VI=visitInfo(id,npc,e0);if(!VI.ok)return VI.why;
    const BT=coreFn('banCoTheTham');let ok=true;
    if(BT){ok=false;g.dev(ctx=>{try{ok=!!BT(ctx,ctx.run.viTri)?.includes?.(id)}catch{}})}
    if(!ok)return 'Game chưa cho thăm '+nm+' lúc này (điều kiện thời gian/khoảng cách chưa đủ).';
    const err=npcStart('ev.tham_ban_cu',{ban:id});if(err)return err;
    if(arg){
      const M={han:t=>t.startsWith('Ghé thăm'),tu:t=>t.startsWith('Ở lại'),tang:t=>t.includes('một món đồ'),hoa:t=>t.includes('nhành hoa'),ngo:t=>t.startsWith('Ngỏ ý')}[arg];
      if(M&&!encPick(M))return 'Lựa chọn này chưa mở trong game — sự kiện "Thăm bạn cũ" đã mở, ngươi chọn trực tiếp trong game.';
    }
    return '';
  }
  if(kind==='bond'){
    if(typeof g.startBond!=='function')return 'Bản game này chưa có nút nối bạn.';
    const r=g.startBond({kind:'npc',id},arg);
    if(!r||!r.ok)return 'Game chưa cho '+({befriend:'kết giao',confess:'tỏ lòng',propose:'ngỏ ý'}[arg]||'làm')+(r&&r.reason?' ('+r.reason+')':'');
    return '';
  }
  if(kind==='dual'){
    const e=g.readCtx?.(),DU=coreFn('dualBlock'),why=DU&&e?DU(e,id):'';if(why)return why;
    return npcStart('ev.song_tu',{dl:id});
  }
  if(kind==='drain'){
    const e=g.readCtx?.(),DB=coreFn('drainBlock'),why=DB&&e?DB(e,id):'';if(why)return why;
    const err=npcStart('ev.thai_bo',{});if(err)return err;
    encPick(t=>t.includes(nm));return '';
  }
  if(kind==='ev'){
    const e=g.readCtx?.();if(!npcInRange(e,npc))return nm+' ở xa quá tầm đi lại của ngươi.';
    return npcStart(arg,{doi_tuong:id});
  }
  return 'Việc không rõ.';
}
function encLines(v){
  const L=A(v.transcript).slice(-14),r=run();
  return L.map(l=>{
    const nm=l.ai&&r.npc?.[l.ai]?strip(r.npc[l.ai].ten||''):(l.ai||'');
    const cls=l.kind==='choice'?'enc-ch':l.kind==='say'?'enc-say':l.kind==='result'||l.kind==='system'?'enc-sys':'enc-nar';
    const t=strip(String(l.text||''));
    return `<div class="${cls}">${l.kind==='say'&&nm?`<b>${E(nm)}:</b> `:''}${E(t)}</div>`;
  }).join('');
}
function encCard(){
  let v=null;try{v=g.encounterView?.()}catch{}
  const w=run().active?.waiting;
  if(!v&&!w)return '';
  let inner='';
  if(w?.kind==='npc_tang'){
    let gv=null;try{gv=g.giftView?.()}catch{}
    const items=A(gv?.options).map(o=>{const d=C.items.get(o.itemId);return `<div class="enc-gift"><span>${itemIco(o.itemId,28)}<b style="margin-left:6px">${E(T(d?.ten||o.itemId))}</b> ×${F(o.count)} <small>· ${E(({rat_vui:'rất vui',vui:'vui',phep:'phải phép'})[o.level]||'')}${o.use?' · '+E(strip(o.use)):''}</small></span><span class="acts">${o.stackable&&o.count>1?`<input type="number" min="1" max="${o.count}" value="1" class="enc-q" style="width:56px">`:''}<button class="btn pri" data-encgift="${E(o.itemId)}">Tặng</button></span></div>`}).join('');
    inner=`<div class="sub">Hộp tặng quà ${E(strip(gv?.name||''))} — mỗi năm chỉ nhận một món.</div>${items||'<div class="empty">Trong túi không có món nào tặng được.</div>'}<div class="acts"><button class="btn" data-encskip="1">Thôi</button></div>`;
  }else if(w){
    inner=`<div class="sub">Việc này đang chờ ở màn riêng của game (${E(w.kind)}). Thu nhỏ tool để xử lý trong game${w.kind==='do_hoi'?', hoặc bấm Xong để bỏ qua':''}.</div><div class="acts">${w.kind==='do_hoi'?'<button class="btn" data-encskip="1">Xong</button>':''}<button class="btn pri" data-encmin="1">Thu nhỏ tool</button></div>`;
  }else{
    const ch=A(v.choices).filter(c=>!c.thoat||true).map(c=>`<button class="btn ${c.thoat?'':'pri'}" data-encch="${c.index}" ${c.available?'':'disabled'} title="${E(c.lockedReason||'')}">${E(strip(c.text))}${c.chance?` <small>(${E(c.chance)})</small>`:''}${c.risk?` <small>${anEl('chien_dau',12)} ${E(c.risk.enemy||'')} · ${E(String(c.risk.level))}</small>`:''}</button>`).join('');
    inner=(v.transcript?.length?'':`<div class="enc-nar">${E(strip(v.text||''))}</div>`)+encLines(v)+(v.done?`<div class="acts"><button class="btn pri" data-encclose="1">Đóng</button></div>`:`<div class="acts enc-choices">${ch}</div>`);
  }
  return `<div class="card enc" style="display:block"><b>${E(strip(v?.ten||v?.id||'Sự kiện'))}</b> <small>${E(strip(v?.noi||''))}</small><div class="enc-log">${inner}</div></div>`;
}
const PSORT={act:{name:'Có thể gặp trước',fn:(a,b)=>(+b.here-+a.here)||(+b.alive-+a.alive)||(a.travel||1e9)-(b.travel||1e9)},near:{name:'Gần nhất',fn:(a,b)=>(+b.alive-+a.alive)||((N(a.travel)?a.travel:1e9)-(N(b.travel)?b.travel:1e9))},fav:{name:'Hảo cảm cao',fn:(a,b)=>b.fav-a.fav},name:{name:'Theo tên',fn:(a,b)=>a.name.localeCompare(b.name,'vi')}};
let pInv=new Map();const pUi={q:'',sort:'act',life:'alive',sex:'all',rel:'all',where:'all',act:'all',limit:40,open:{}};
VIEWS.people=()=>{
  try{pInv=new Map((g.inviteOptions?.()||[]).map(o=>[o.id,o]))}catch{pInv=new Map()}
  const e0=g.readCtx?.(),all=peopleRows(),rels=[...new Set(all.map(x=>x.rel))].sort((a,b)=>a.localeCompare(b,'vi')),q=norm(pUi.q);
  const needFl=pUi.act!=='all';for(const x of all)if(x.alive&&(needFl||pUi.open[x.id]||true))x.fl=npcFlags(x.id,run().npc[x.id],e0,pInv);
  const actOk=x=>{const fl=x.fl||{};switch(pUi.act){case'gift':return x.alive&&x.here&&run().npc[x.id].lastGiftYear!==Math.floor(run().nam);case'hunt':return !!fl.foe;case'invite':return !!fl.invite&&!fl.inviteReason;case'drain':return !!fl.drainOk;case'dual':return !!fl.dualOk;default:return true}};
  const rows=all.filter(x=>actOk(x)&&(!q||norm([x.name,x.title,x.rel,x.loc.note,x.realm].join(' ')).includes(q))&&(pUi.life==='all'||(pUi.life==='alive')===x.alive)&&(pUi.sex==='all'||x.sex===pUi.sex)&&(pUi.rel==='all'||x.rel===pUi.rel)&&(pUi.where==='all'||(pUi.where==='here'&&x.here)||(pUi.where==='known'&&x.loc.slot)||(pUi.where==='now'&&(x.loc.src==='now'||x.loc.src==='with'))||(pUi.where==='unknown'&&!x.loc.slot))).sort(PSORT[pUi.sort].fn),shown=rows.slice(0,pUi.limit);
  const sel=(id,arr,v)=>`<select id="${id}" class="grow">${arr.map(([k,n])=>`<option value="${E(k)}" ${k===v?'selected':''}>${E(n)}</option>`).join('')}</select>`;
  body.innerHTML=`<div class="bar"><input type="search" id="p-q" class="grow" placeholder="Tìm tên, quan hệ, nơi ở…" value="${E(pUi.q)}"></div><div class="bar">${sel('p-sort',Object.entries(PSORT).map(([k,v])=>[k,v.name]),pUi.sort)}${sel('p-life',[['all','Còn sống & đã khuất'],['alive','Còn sống'],['dead','Đã khuất']],pUi.life)}</div><div class="bar">${sel('p-sex',[['all','Mọi giới'],['Nam','Nam'],['Nữ','Nữ']],pUi.sex)}${sel('p-rel',[['all','Mọi quan hệ'],...rels.map(x=>[x,x])],pUi.rel)}${sel('p-where',[['all','Mọi vị trí'],['here','Ở cùng nơi'],['now','Đang xuất hiện'],['known','Biết nơi ở'],['unknown','Chưa rõ tung tích']],pUi.where)}</div><div class="bar">${sel('p-act',NPC_FILTERS,pUi.act)}</div><div class="sum">${rows.length}/${all.length} nhân mạch · ${all.filter(x=>x.fl?.foe).length} kẻ thù còn sống · ${all.filter(x=>x.fl?.invite&&!x.fl.inviteReason).length} có thể mời tới</div>
  ${shown.map(x=>`<article class="card ${x.alive?'':'late'}" ${x.loc.slot?`data-slot="${E(x.loc.slot)}" data-title="${E(x.name)}"`:''} style="grid-template-columns:40px 1fr auto">${x.alive?npcIco(x.id,40):`<div class="ico nd">${sealIco('墟',34)}</div>`}<div><b>${E(x.name)}</b><small>${E([x.title,x.realm,x.age!==null?x.age+' tuổi':''].filter(Boolean).join(' · '))}</small></div><div class="side">${N(x.travel)?fmtTime(x.travel):''}<small>${N(x.miles)?fmtMiles(x.miles):''}</small></div><div class="tags"><span class="tag">${E(x.rel)}</span><span class="tag ${x.fav>0?'g':x.fav<0?'r':''}">Hảo cảm ${x.fav>0?'+':''}${F(x.fav)}</span>${x.romance?'<span class="tag o">Có tình ý</span>':''}${x.hurt?`<span class="tag r">Đang trọng thương · ~${fmtTime(x.hurt)}</span>`:''}${x.debt?`<span class="tag r">Nợ ${F(x.debt)}</span>`:''}${x.alive?'':'<span class="tag r">Đã khuất</span>'}${x.fl?.foe?'<span class="tag r">Kẻ thù</span>':''}<span class="tag">${E(x.loc.note)}</span>${x.acts.map(a=>`<span class="tag g">${E(a)}</span>`).join('')}</div>${x.alive?`<div class="acts">${x.loc.slot?'<button class="btn" data-act="view">Xem bản đồ</button><button class="btn pri" data-act="go">Đường đi an toàn</button>':''}<button class="btn" data-npctoggle="${E(x.id)}">${pUi.open[x.id]?'Thu gọn':'Tương tác'}</button></div>`:''}${pUi.open[x.id]&&x.alive?`<div class="npc-panel" style="grid-column:1/-1">${npcPanel(x,run().npc[x.id],e0,pInv,x.fl||{})}</div>`:''}</article>`).join('')||'<div class="empty">Chưa có nhân mạch phù hợp.</div>'}${rows.length>shown.length?'<button class="btn" id="p-more" style="width:100%">Xem thêm</button>':''}`;
  $(body,'#p-more')?.addEventListener('click',()=>{pUi.limit+=40;render()});
  let t;$(body,'#p-q').oninput=e=>{pUi.q=e.target.value;pUi.limit=40;clearTimeout(t);t=setTimeout(()=>{VIEWS.people();const i=$(body,'#p-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)},220)};
  for(const [id,k] of [['p-sort','sort'],['p-life','life'],['p-sex','sex'],['p-rel','rel'],['p-where','where'],['p-act','act']])$(body,'#'+id).onchange=e=>{pUi[k]=e.target.value;pUi.limit=40;render()};
};

/* ───────── Tab: Tông môn ───────── */
const SECT_PHAI={kiem:'Kiếm tu',the:'Thể tu',khi:'Luyện bảo',ngu_thu:'Ngự thú',tran:'Trận pháp',dan:'Đan đạo',am:'Hệ Ám',phat:'Phật tu',phu:'Phù lục',khoi_loi:'Khôi lỗi',ma:'Ma tu',doc:'Độc cổ',thi:'Luyện thi',hop_hoan:'Hợp Hoan',quy:'Quỷ tu'};
const SECT_TANG={dai_tong_mon:'Đại tông môn',tong_mon:'Tông môn',mon_phai:'Môn phái'},TANG_RANK={dai_tong_mon:0,tong_mon:1,mon_phai:2};
const SECT_CM={chinh:'Chính đạo',trung_lap:'Trung lập',ta:'Tà đạo',ma:'Ma đạo'};
const SECT_REL={ho_quoc:'Hộ quốc',phu_thuoc:'Phụ thuộc quốc',trung_lap:'Trung lập',doi_dich:'Đối địch quốc'};
const RANKS=['Tạp dịch','Ngoại môn','Nội môn','Chân truyền','Trưởng lão'];
const stageText=n=>n&&N(n.canhGioi)?`${REALMS[n.canhGioi]||'Cảnh giới '+n.canhGioi}${N(n.tieuCanhGioi)&&n.canhGioi>0?' '+(STAGES[n.tieuCanhGioi]||''):''}`.trim():'';
function seatPerson(slot,seat){
  const id=run().factionSeats?.[slot]?.[seat];if(typeof id!=='string')return null;
  const n=run().npc?.[id];if(!n)return{name:'',realm:'',alive:true,known:false};
  return{name:strip(n.ten||id),realm:stageText(n),alive:n.song!==false,known:true,id};
}
function sectRows(){
  const r=run(),out=[],mine=r.tongMon?.slot,ev=A(r.theGioi?.dangDien).filter(e=>e?.id==='world.tong_mon_tuyen_do'&&e.daBiet);
  const dead=new Map();for(const d of A(r.destroyedSects))if(d&&d.slot)dead.set(d.slot,+d.year||0);
  for(const s of A(W.slots)){
    const i=info(s.id),d=i?.diaDanh;if(!d||d.loai!=='tong_mon')continue;
    const destroyed=dead.has(s.id);
    if(d.an&&!explored(s.id)&&mine!==s.id&&!destroyed)continue;
    const travel=travelTo(s.id),rec=ev.find(e=>e.slot===s.id&&+e.denNam>nowYear());
    out.push({slot:s.id,title:T(d.ten),han:d.ten_han||'',tang:d.tang||'mon_phai',phai:d.phai,he:A(d.he),cm:d.chinh_ma,rel:d.quan_he,country:countryOf(i),mine:mine===s.id,explored:explored(s.id),hidden:Boolean(d.an),recruit:rec?+rec.denNam-nowYear():null,thi:Boolean(rec&&N(rec.tuNam)&&r.sectAdmissionAttempts?.[s.id]===rec.tuNam),travel,miles:milesTo(s.id),danger:danger(s.id),ok:N(travel),
      destroyed,destroyedYear:destroyed?dead.get(s.id):null,leader:destroyed?null:seatPerson(s.id,'leader.0'),ancestor:destroyed?null:seatPerson(s.id,'ancestor.0'),vice:destroyed?null:seatPerson(s.id,'vice_leader.0')});
  }
  return out;
}
const deadLast=fn=>(a,b)=>(+a.destroyed-+b.destroyed)||(a.destroyed?b.destroyedYear-a.destroyedYear:fn(a,b));
const SSORT={near:{name:'Gần nhất',fn:deadLast((a,b)=>(+b.mine-+a.mine)||(a.travel-b.travel))},tier:{name:'Quy mô lớn trước',fn:deadLast((a,b)=>(TANG_RANK[a.tang]-TANG_RANK[b.tang])||(a.travel-b.travel))},recruit:{name:'Đang tuyển đồ trước',fn:deadLast((a,b)=>((b.recruit!==null)-(a.recruit!==null))||(a.travel-b.travel))},name:{name:'Theo tên',fn:deadLast((a,b)=>a.title.localeCompare(b.title,'vi'))}};
const sUi={q:'',sort:'near',phai:'all',cm:'all',tang:'all',he:'all',hideDead:false};
// Lối tu của sơn môn = trường phái `phai` (đọc từ dữ liệu game) → dùng đúng danh sách/nhãn của tab Kinh mạch (BUILDS); lối theo hệ lọc theo `he` của sơn môn
const sectBuild=k=>BUILDS.find(b=>b.k===k);
const sectLabel=ph=>(sectBuild(ph)&&!sectBuild(ph).elem?sectBuild(ph).ten:SECT_PHAI[ph])||ph||'';
const sectMatchBuild=(x,k)=>{const b=sectBuild(k);if(b&&b.elem)return b.elems.some(h=>x.he.includes(h));return x.phai===k};
const sectPathK=()=>{const w=bld.path?.w||0,k=bld.path?.k||'';return k&&w>0&&sectBuild(k)?k:''};
const personLine=(label,p)=>p?`<div class="sub" style="grid-column:2/4">${label}: ${p.known?`<b style="color:${p.alive?'var(--paper)':'#a3342b'}">${E(p.name)}</b>${p.realm?` · ${E(p.realm)}`:''}${p.alive?'':' · đã mất'}`:'<span>chưa rõ danh tính</span>'}</div>`:'';
/* Sơn môn của bạn: đọc thẳng từ các hàm của game (tongMonView, donateInfo, bongLoc, expeditionView…) */
function sectMineHtml(rk){
  const safe=f=>{try{return f()}catch{return undefined}},core=window.tuTien?.core||{},TM=core['progress/tong_mon']||{},BS=core['balance/sect']||{};
  const v=safe(()=>g.tongMonView());if(!v)return `<div class="panel"><b style="color:var(--gold)">Bạn đang ở ${E(slotLabel(rk.slot))}</b><div class="sub">Cấp bậc: ${E(RANKS[rk.capBac??0]||'—')}${N(me().congHien)?` · cống hiến ${F(me().congHien)}`:''}</div></div>`;
  if(!BuildEngine.core&&!sectMineHtml._w){sectMineHtml._w=1;BuildEngine.ensureCore().then(()=>{if(ui.tab==='sect')VIEWS.sect()}).catch(()=>{})}
  const X=BuildEngine.core?safe(()=>coreContext()):undefined,cap=rk.capBac??0,nv=me();
  const bl=X&&safe(()=>TM.bongLoc(X)),don=safe(()=>g.donateInfo()),pri=v.privilege||{},law=v.law||{},re=v.realm,ex=safe(()=>g.expeditionView());
  const hallDesc=safe(()=>core['progress/sect_privilege'].__modPrivate.HALL_DESC?.[pri.hall?.id]);
  const row=(a,b)=>`<div class="row"><span>${a}</span><b>${b}</b></div>`,sub=t=>`<div class="sub" style="margin:2px 0">${t}</div>`,hd=t=>`<div class="sub" style="margin:10px 0 4px"><b style="color:var(--gold)">${t}</b></div>`;
  const SEAT={yes:'Bạn có suất vào bí cảnh',no:'Bạn đã mất suất kỳ này',contest:'Đang phải tranh suất'};
  let h=`<div class="panel"><b style="color:var(--gold)">Bạn đang ở ${E(T(v.ten||slotLabel(rk.slot)))}</b>`;
  h+=`<div class="stats"><div>Cấp bậc<b>${E(T(v.capBac||RANKS[cap]||'—'))}</b></div><div>Công tích<b>${F(v.congTich??rk.congTich??0)}</b></div><div>Cống hiến<b>${F(nv.congHien||0)}</b></div></div>`;
  if(v.bacKe)h+=sub(`Bậc kế: <b>${E(T(v.bacKe))}</b>${A(v.thieu).length?` — còn thiếu ${A(v.thieu).map(x=>E(T(x))).join(', ')}`:''}.`);
  else h+=sub('Đã ở bậc cao nhất của tông (Trưởng lão).');
  const refuse=A(X&&safe(()=>TM.lyDoTuChoiTruongLao(X)));if(cap>=3&&cap<4&&refuse.length)h+=sub(`<span class="tag r">Chưa lên được Trưởng lão: ${refuse.map(x=>E(T(x))).join('; ')}</span>`);
  if(v.dacAn)h+=sub(`Đặc ân: ${E(T(v.dacAn))}`);if(A(v.chuTu).length)h+=sub(`Lối tu của tông: ${A(v.chuTu).map(x=>E(T(x))).join(' · ')}`);
  h+=hd('Bổng lộc & cống hiến');
  if(bl&&(bl.linhThach||bl.congHien))h+=row(`Bổng lộc đang chờ lĩnh (${F(bl.nam)} năm)`,`+${F(bl.linhThach)} linh thạch · +${F(bl.congHien)} cống hiến`)+sub('Về sơn môn để lĩnh (bổng lộc cộng dồn tối đa theo cấp bậc).');
  else h+=sub('Chưa có bổng lộc đang chờ.');
  const rf=BS.RANK_REDEEM_FACTOR?.[cap];if(rf!==undefined)h+=row('Giá đổi vật phẩm bằng cống hiến',rf<1?`rẻ hơn ${F(Math.round((1-rf)*100))}% nhờ cấp bậc`:'giá gốc');
  if(don)h+=row('Quyên linh thạch cho tông',`${F(don.rate)} linh thạch ≈ 1 cống hiến`)+sub(`Năm nay đã quyên ${F(don.donated||0)}. Quá ${F(don.block)} linh thạch mỗi năm thì mỗi đợt như vậy tỉ lệ đổi giảm còn 80%.`);
  const lm=X&&safe(()=>TM.giaLinhMachNam(X)),fee=X&&safe(()=>TM.phiXuongNui(X));
  if(N(lm))h+=row('Giá linh mạch của tông',`${F(Math.round(lm*10)/10)} cống hiến/năm · tốc độ ×${BS.LINH_MACH_SPEED_BY_RANK?.[cap]??1}`);
  if(N(fee))h+=row('Phí xuống núi',`${F(fee)} cống hiến`);
  if(BS.SECT_STORAGE_SLOTS?.[cap]!==undefined)h+=row('Kho tông (gửi đồ)',`${F(BS.SECT_STORAGE_SLOTS[cap])} ô`);
  h+=hd('Luật tông');
  h+=row('Tội danh đang mang',`${F(law.guilt||0)}${law.hiddenGuilt?` (+${F(law.hiddenGuilt)} chưa bị phát giác)`:''}`)+sub(`Tội đạt ${F(law.summonAt??10)} thì Hình đường triệu tập. Có thể nộp cống hiến để chuộc tội.`);
  if(law.trial)h+=sub(`<span class="tag r">Đang chịu xử: ${E(T(law.trial.name||''))}</span>`);
  if(law.duty)h+=sub(`<span class="tag o">Nhiệm vụ của tông đang chờ: ${E(T(typeof law.duty==='string'?law.duty:(law.duty.name||law.duty.text||JSON.stringify(law.duty))))}</span>`);
  if(law.letter)h+=sub(`<span class="tag o">Có thư tông${law.letter.years?` — hạn ${fmtTime(law.letter.years)}`:''}: ${E(T(law.letter.text||''))}</span>`);
  if(law.grantPending)h+=sub(`<span class="tag g">Có ${F(law.grantPending)} phần thưởng của tông đang chờ chọn</span>`);
  if(law.honored)h+=sub('Bạn đã được tông biểu dương.');
  h+=hd('Đặc quyền cấp bậc');
  const mx=pri.maxAttendants||0;h+=row('Hầu cận',mx?`${F(A(pri.attendants).length)} / ${F(mx)}`:'chưa có (từ Nội môn)');
  if(A(pri.attendants).length)h+=sub(A(pri.attendants).map(a=>`${E(T(a.name||''))}${a.realm?` · ${E(T(a.realm))}`:''}`).join(' · '));
  if(pri.peak)h+=row('Phong riêng',E(T(pri.peak)));
  if(pri.hall)h+=row('Điện đang theo',E(T(pri.hall.name)))+(hallDesc?sub(E(T(String(hallDesc)))):'');
  if(cap>=3)h+=row('Tiến cử đồng môn',`đã tiến cử ${F(pri.recommended||0)}${pri.recommendWait?` · còn chờ ${fmtTime(pri.recommendWait)}`:''}`);
  h+=hd('Bí cảnh của tông');
  if(re){h+=row(re.open?'Bí cảnh đang mở':'Bí cảnh chưa mở',re.open?`còn ${fmtTime(re.years)}`:`mở sau ${fmtTime(re.years)}`);
    if(re.open)h+=sub(`${E(SEAT[re.seat]||'Chưa rõ suất')}${re.type?` · ${E(T(re.type))}`:''}.${cap>=3?' Chân truyền trở lên được dẫn đồng môn đi cùng.':' Cấp thấp được ghép đồng môn đi cùng.'}`);
    if(re.away)h+=sub(`Đoàn thám hiểm đang đi: ${A(re.away.names).map(x=>E(T(x))).join(', ')}.`)}
  else h+=sub('Tông này không có bí cảnh.');
  if(ex&&A(ex.candidates).length)h+=hd('Đoàn thám hiểm')+sub(`Có thể cử tối đa ${F(ex.max)} đồng môn đi ${F(ex.years)} năm; hiện có ${F(ex.candidates.length)} người đủ điều kiện: ${ex.candidates.map(c=>`${E(T(c.name))} (${E(T(c.realmName||''))})`).join(', ')}.`);
  return h+'</div>';
}
VIEWS.sect=()=>{
  const all=sectRows(),q=norm(sUi.q),phais=[...new Set(all.map(x=>x.phai).filter(Boolean))].sort((a,b)=>{const ia=BUILDS.findIndex(x=>x.k===a),ib=BUILDS.findIndex(x=>x.k===b);return (ia<0?99:ia)-(ib<0?99:ib)||sectLabel(a).localeCompare(sectLabel(b),'vi')});
  const pK=sectPathK(),fk=sUi.phai==='path'?(pK||'all'):sUi.phai;
  const rows=all.filter(x=>(fk==='all'||sectMatchBuild(x,fk))&&(sUi.cm==='all'||x.cm===sUi.cm)&&(sUi.tang==='all'||x.tang===sUi.tang)&&(sUi.he==='all'||x.he.includes(sUi.he))&&!(sUi.hideDead&&x.destroyed)&&(!q||norm([x.title,x.han,SECT_TANG[x.tang],SECT_CM[x.cm],sectLabel(x.phai),x.country,x.leader?.name,x.he.map(h=>ELEMENT_NAMES[h]).join(' ')].join(' ')).includes(q))).sort(SSORT[sUi.sort].fn);
  const sel=(id,arr,v)=>`<select id="${id}" class="grow">${arr.map(([k,n])=>`<option value="${E(k)}" ${k===v?'selected':''}>${E(n)}</option>`).join('')}</select>`;
  const rk=run().tongMon,ndead=all.filter(x=>x.destroyed).length;
  body.innerHTML=`${rk?sectMineHtml(rk):''}<div class="bar"><input type="search" id="s-q" class="grow" placeholder="Tìm tông môn, chưởng môn, hệ…" value="${E(sUi.q)}"></div>
  <div class="chips"><button class="chip ${sUi.tang==='all'?'on':''}" data-tang="all">Mọi quy mô</button>${Object.entries(SECT_TANG).map(([k,n])=>`<button class="chip ${sUi.tang===k?'on':''}" data-tang="${k}">${E(n)}</button>`).join('')}${ndead?`<button class="chip ${sUi.hideDead?'on':''}" id="s-dead">Ẩn đã bị diệt (${ndead})</button>`:''}</div>
  <div class="bar">${sel('s-phai',[['all','Mọi lối tu'],...(pK?[['path','Lối đang theo ở Kinh mạch: '+sectBuild(pK).ten]]:[]),...phais.map(p=>[p,(sectBuild(p)&&!sectBuild(p).elem?'['+sectBuild(p).nhom+'] ':'')+sectLabel(p)])],sUi.phai==='path'&&!pK?'all':sUi.phai)}${sel('s-sort',Object.entries(SSORT).map(([k,v])=>[k,v.name]),sUi.sort)}${sel('s-cm',[['all','Chính / Ma'],...Object.entries(SECT_CM)],sUi.cm)}${sel('s-he',[['all','Mọi hệ'],...ELEMS],sUi.he)}</div><div class="sum">${rows.length}/${all.length} tông môn</div>
  ${rows.map(x=>`<article class="card ${x.destroyed?'late':x.mine?'':'d'+(x.danger.rank>=2?x.danger.rank:0)}" data-slot="${E(x.slot)}" data-title="${E(x.title)}"><div class="ico nd">${x.destroyed?sealIco('墟',34):sectSeal(x,34)}</div><div><b>${E(x.title)}${x.han?` <small>${E(x.han)}</small>`:''}</b><small>${E(SECT_TANG[x.tang]||'')} · ${E(sectLabel(x.phai))}${pK&&sectMatchBuild(x,pK)?' ✓ đúng lối đang theo':''} · ${E(x.he.map(h=>ELEMENT_NAMES[h]||h).join('/'))}</small></div><div class="side">${fmtTime(x.travel)}<small>${fmtMiles(x.miles)}</small></div>${personLine('Chưởng môn',x.leader)}${personLine('Phó chưởng môn',x.vice)}${personLine('Tổ sư',x.ancestor)}<div class="tags">${x.destroyed?`<span class="tag r">Đã bị diệt năm ${Math.floor(x.destroyedYear)}</span>`:''}${x.mine?'<span class="tag g">Tông môn của bạn</span>':''}${x.recruit!==null&&!x.destroyed?`<span class="tag o">Đang tuyển đồ · còn ${fmtTime(Math.max(0,x.recruit))}</span>`:''}${x.recruit!==null&&x.thi&&!x.destroyed?'<span class="tag">Bạn đã thi kỳ này</span>':''}<span class="tag ${x.cm==='chinh'?'g':x.cm==='trung_lap'?'':'r'}">${E(SECT_CM[x.cm]||'')}</span>${x.country?`<span class="tag">${E(x.country)} · ${E(SECT_REL[x.rel]||'')}</span>`:''}${x.hidden?'<span class="tag">Ẩn thế</span>':''}${x.explored?'':'<span class="tag">Chưa khám phá</span>'}${x.danger.rank>=1&&!x.destroyed?`<span class="tag ${x.danger.rank>=2?'r':''}">${x.danger.label}</span>`:''}</div><div class="acts"><button class="btn" data-act="view">Xem bản đồ</button>${x.destroyed?'':'<button class="btn pri" data-act="go">Đường đi an toàn</button>'}</div></article>`).join('')||'<div class="empty">Không có tông môn phù hợp.</div>'}`;
  let t;$(body,'#s-q').oninput=e=>{sUi.q=e.target.value;clearTimeout(t);t=setTimeout(()=>{VIEWS.sect();const i=$(body,'#s-q');i.focus();i.setSelectionRange(i.value.length,i.value.length)},220)};
  $$(body,'[data-tang]').forEach(b=>b.onclick=()=>{sUi.tang=b.dataset.tang;render()});
  $(body,'#s-dead')?.addEventListener('click',()=>{sUi.hideDead=!sUi.hideDead;render()});
  for(const [id,k] of [['s-phai','phai'],['s-sort','sort'],['s-cm','cm'],['s-he','he']])$(body,'#'+id).onchange=e=>{sUi[k]=e.target.value;render()};
};
/* ───────── Bán nhanh: tick chọn món trong túi rồi bán hết (không cần cửa hàng) ───────── */
const QS={on:false,sel:new Set(),K:null,price:{},bar:null,busy:false};
const qsHas=id=>Number(me().tuiDo?.[id]||0)>0;
const qsCtx=()=>({...g.env,run:run(),meta:g.state.meta,enc:undefined,noticeLines:[]});
function qsBlock(id){
  const nv=me(),it=C.items.get(id);if(!it)return'Không rõ vật phẩm';
  if(!qsHas(id))return'Không còn trong túi';
  if((nv.lockedItems||[]).includes(id))return'Đã khóa';
  if(it.loai==='lenh_bai'||it.tran_phai)return'Không bán được';
  if(!(it.gia>0))return'Không có giá';
  if(isNghichThien(it)||(it.tag||[]).includes?.('di_bao')||(it.tag||[]).includes?.('nghich_thien'))return'Bảo vật Nghịch Thiên';
  return null;
}
function qsQuote(id){
  const n=Number(me().tuiDo?.[id]||0);if(!n||!QS.K?.IP)return NaN;
  try{const ctx=qsCtx();let t=0;for(let a=0;a<n;a++){const p=Number(QS.K.IP(ctx,id,undefined,a));if(!Number.isFinite(p))return NaN;t+=p}return t}catch{return NaN}
}
function qsCellId(el){
  try{const k=Object.keys(el).find(x=>x.startsWith('__reactFiber$'));let f=k&&el[k];
    for(let d=0;f&&d<6;d++,f=f.child){const p=f.memoizedProps;if(p&&p.it&&p.it.id)return p.it.id;const c=p&&p.children;if(c&&c.props&&c.props.it&&c.props.it.id)return c.props.it.id}
  }catch{}return null;
}
const qsCells=()=>[...document.querySelectorAll('.bnv-tui [data-tui]:not(.trong)')];
function qsMarks(){
  if(!QS.on)return;
  for(const el of qsCells()){const id=qsCellId(el),on=!!id&&QS.sel.has(id);if(el.classList.contains('vkt-qs-sel')!==on)el.classList.toggle('vkt-qs-sel',on)}
}
function qsTotals(){let kinds=0,pcs=0,gold=0,bad=false;for(const id of [...QS.sel]){if(!qsHas(id)){QS.sel.delete(id);continue}kinds++;pcs+=Number(me().tuiDo[id]);const p=QS.price[id]??(QS.price[id]=qsQuote(id));if(Number.isFinite(p))gold+=p;else bad=true}return{kinds,pcs,gold,bad}}
function qsBar(){
  const t=QS.on?qsTotals():{kinds:0,pcs:0,gold:0,bad:false};
  document.querySelectorAll('.vkt-qs-btn').forEach(n=>{
    const lab=n.querySelector('.vkt-qs-lab');if(!lab)return;
    const txt=!QS.on?'Bán nhanh':t.kinds?`Bán ${F(t.kinds)} món · +${F(t.gold)}${t.bad?'+':''}`:'Thôi bán nhanh (Esc)';
    if(lab.textContent!==txt)lab.textContent=txt;
    n.title=!QS.on?'Bán nhanh: bấm các ô muốn bán rồi bấm lại nút này để bán hết, không cần vào cửa hàng (giá theo game).':t.kinds?`Bán ${F(t.pcs)} cái của ${F(t.kinds)} món, nhận khoảng ${F(t.gold)} linh thạch. Bấm ô lần nữa để bỏ chọn.`:'Bấm các ô muốn bán (bán trọn cả chồng).';
    if(n.classList.contains('dang-chon')!==QS.on)n.classList.toggle('dang-chon',QS.on);
    n.disabled=QS.busy;
  });
}
function qsAutoSell(o){
  if(!QS.K?.IP){if(!QS.loading){QS.loading=1;QS.loadErr=null;BuildEngine.ensureCore().then(k=>{QS.K=k;if(!k?.IP)QS.loadErr='không thấy hàm giá bán (IP) của game'}).catch(e=>{QS.loadErr=e.message||String(e)}).finally(()=>{QS.loading=0})}return QS.loadErr&&!QS.loading?{noprice:QS.loadErr}:null}
  const nv=me(),ks=new Set(o.kinds),gs=new Set(o.grades),skipped=[];let gold=0,pcs=0,kinds=0,match=0,held=0,total=0;const sold={};
  try{
    const ctx=qsCtx();
    for(const id of Object.keys(nv.tuiDo||{})){
      const it=C.items.get(id),n=Number(nv.tuiDo[id]||0);
      if(!it||n<=0)continue;total++;
      if(!ks.has(it.loai)||!gs.has(Number(it.pham_cap||1)))continue;
      match++;
      if(o.keepHeal&&o.isHeal&&o.isHeal(it)){held++;continue}
      if(qsBlock(id)){skipped.push(id);continue}
      const m=n-(o.keepEach||0);if(m<=0){held++;continue}
      let p=0;for(let a=0;a<m;a++){const x=Number(QS.K.IP(ctx,id,undefined,a));if(!Number.isFinite(x)){p=NaN;break}p+=x}
      if(!Number.isFinite(p)){skipped.push(id);continue}
      nv.tuiDo[id]=n-m;if(!(nv.tuiDo[id]>0))delete nv.tuiDo[id];
      nv.linhThach=Number(nv.linhThach||0)+p;gold+=p;pcs+=m;kinds++;sold[id]=m;
    }
    if(pcs)g.store.setState({run:{...run(),nhanVat:{...nv,tuiDo:{...nv.tuiDo}}}});
  }catch(e){return{err:e.message||String(e),kinds,pcs,gold,skipped,total,match,held,sold}}
  return{kinds,pcs,gold,skipped,total,match,held,sold};
}
function qsClick(){if(!QS.on)return qsStart();if(qsTotals().kinds)qsDoSell();else qsStop()}
async function qsStart(){
  if(QS.on){qsStop();return}
  if(run().tran){toast('Đang trong trận, chưa bán được','warn');return}
  QS.on=true;QS.sel.clear();QS.price={};document.documentElement.classList.add('vkt-qs-on');qsBar();qsMarks();
  try{QS.K=await BuildEngine.ensureCore()}catch{QS.K=null}
  if(!QS.K?.IP){toast('Không đọc được hàm giá bán của game, không bán nhanh được','err');qsStop();return}
  qsBar();
}
function qsStop(){QS.on=false;QS.sel.clear();document.documentElement.classList.remove('vkt-qs-on');document.querySelectorAll('.vkt-qs-sel').forEach(x=>x.classList.remove('vkt-qs-sel'));qsBar()}
function qsDoSell(){
  if(QS.busy||!QS.on)return;const nv=me(),t=qsTotals();if(!t.kinds)return;
  const ids=[...QS.sel],skipped=[];const ok=ids.filter(id=>{const b=qsBlock(id);if(b){skipped.push(`${T(C.items.get(id)?.ten||id)} (${b})`);return false}return true});
  if(!ok.length){toast('Không có món nào bán được: '+skipped.join(', '),'err',6000);return}
  const high=ok.filter(id=>Number(C.items.get(id)?.pham_cap)>=5).map(id=>T(C.items.get(id).ten));
  if(high.length&&!confirm('Có vật phẩm phẩm cao: '+high.join(', ')+'. Vẫn bán?'))return;
  QS.busy=true;let gold=0,pcs=0,kinds=0;
  try{
    const ctx=qsCtx();
    for(const id of ok){
      const n=Number(nv.tuiDo[id]||0);if(n<=0)continue;let p=0;
      for(let a=0;a<n;a++){const x=Number(QS.K.IP(ctx,id,undefined,a));if(!Number.isFinite(x)){p=NaN;break}p+=x}
      if(!Number.isFinite(p)){skipped.push(`${T(C.items.get(id)?.ten||id)} (không tính được giá)`);continue}
      nv.tuiDo[id]-=n;if(!(nv.tuiDo[id]>0))delete nv.tuiDo[id];
      nv.linhThach=Number(nv.linhThach||0)+p;gold+=p;pcs+=n;kinds++;
    }
    g.store.setState({run:{...run(),nhanVat:{...nv,tuiDo:{...nv.tuiDo}}}});
  }catch(e){toast('Lỗi khi bán: '+(e.message||e),'err',6000)}
  QS.busy=false;QS.sel.clear();QS.price={};
  toast(`Bán nhanh: ${F(kinds)} món (${F(pcs)} cái), +${F(gold)} linh thạch.`+(skipped.length?` Bỏ qua: ${skipped.join(', ')}`:''),'ok',6000);
  qsMarks();qsBar();
}
/* chặn game xử lý ô túi khi đang ở chế độ bán nhanh, rồi tick/bỏ tick món */
function qsPick(e){
  if(!QS.on)return;const el=e.target&&e.target.closest&&e.target.closest('.bnv-tui [data-tui]');if(!el||el.classList.contains('trong'))return;
  e.stopPropagation();e.preventDefault();if(e.type!=='click')return;
  const id=qsCellId(el);if(!id)return;const b=qsBlock(id);
  if(b){toast(`${T(C.items.get(id)?.ten||id)}: ${b}`,'warn',2500);return}
  QS.sel.has(id)?QS.sel.delete(id):QS.sel.add(id);qsMarks();qsBar();
}
const qsKey=e=>{if(QS.on&&e.key==='Escape'){e.stopPropagation();qsStop()}};
for(const ev of ['pointerdown','mousedown','click','dblclick','contextmenu'])document.addEventListener(ev,qsPick,true);
document.addEventListener('keydown',qsKey,true);
const qsCss=document.createElement('style');qsCss.id=ID+'-qs-style';
qsCss.textContent=`.vkt-qs-on .bnv-tui [data-tui]:not(.trong){cursor:pointer}.vkt-qs-sel{outline:2px solid #7a1f1a!important;outline-offset:-2px;box-shadow:0 0 0 2px rgba(122,31,26,.35) inset,0 0 8px rgba(122,31,26,.55)!important}
.vkt-qs-btn{margin-left:6px}.vkt-qs-btn .vkt-qs-ico{display:inline-block;vertical-align:-.15em}`;
document.head.appendChild(qsCss);
setInterval(()=>{try{AutoFarm.P();const o=AutoFarm.opts?.sell;if(o&&o.on&&!QS.busy&&AutoFarm.running&&!AutoFarm.paused)AutoFarm.sellStep() /* chỉ bán khi Auto đang chạy; tạm dừng/dừng hẳn thì không đụng vào túi */}catch(e){try{AutoFarm._sellMsg='Lỗi tự bán: '+(e.message||e);AutoFarm.noteOnce('sellerr',AutoFarm._sellMsg)}catch{}}},4000);
let qsRaf=0;
function qsInject(){qsRaf=0;try{document.querySelectorAll('.bnv-don-nut:not(.vkt-qs-btn)').forEach(b=>{const p=b.parentElement;if(!p)return;let n=p.querySelector(':scope > .vkt-qs-btn');if(!n){n=document.createElement('button');n.type='button';n.className='nut-phu bnv-don-nut vkt-qs-btn';const ic=b.firstElementChild;n.innerHTML=`<span class="${ic?E(ic.getAttribute('class')||''):''} vkt-qs-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/></svg></span> <span class="vkt-qs-lab">Bán nhanh</span>`;n.onclick=e=>{e.stopPropagation();qsClick()};b.after(n)}});qsBar();qsMarks();if(QS.on&&!document.querySelector('.bnv-tui'))qsStop()}catch{}}
const qsMo=new MutationObserver(()=>{if(!qsRaf)qsRaf=requestAnimationFrame(qsInject)});
try{qsMo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});qsInject()}catch{}

/* Dropdown thay <select> gốc, cùng kiểu với ô chọn của game */
const VK={pop:null,anchor:null,sel:null,idx:0,opts:[]};
function vkClose(){VK.pop?.remove();VK.pop=null;VK.anchor?.setAttribute('aria-expanded','false');VK.anchor=null;VK.sel=null;document.removeEventListener('mousedown',vkOut,true);document.removeEventListener('keydown',vkKey,true);window.removeEventListener('resize',vkClose);window.removeEventListener('scroll',vkScroll,true)}
function vkOut(e){if(VK.pop&&!VK.pop.contains(e.target)&&!(VK.anchor&&VK.anchor.contains(e.target)))vkClose()}
function vkScroll(e){if(VK.pop&&!VK.pop.contains(e.target))vkClose()}
function vkMark(){VK.pop?.querySelectorAll('.vk-opt').forEach((el,i)=>el.classList.toggle('active',i===VK.idx));VK.pop?.querySelectorAll('.vk-opt')[VK.idx]?.scrollIntoView({block:'nearest'})}
function vkPick(i){const o=VK.opts[i],sel=VK.sel,btn=VK.anchor;if(!o||o.disabled||!sel)return;vkClose();if(sel.value!==o.value){sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}))}vkLabel(sel,btn);btn?.focus?.()}
function vkKey(e){if(!VK.pop)return;const n=VK.opts.length;
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();vkClose()}
  else if(e.key==='ArrowDown'){e.preventDefault();VK.idx=(VK.idx+1)%n;vkMark()}
  else if(e.key==='ArrowUp'){e.preventDefault();VK.idx=(VK.idx+n-1)%n;vkMark()}
  else if(e.key==='Enter'){e.preventDefault();vkPick(VK.idx)}}
function vkLabel(sel,btn){const o=sel.options[sel.selectedIndex],t=o?o.textContent.trim():'';const l=btn.querySelector('.vk-lab');if(l&&l.textContent!==t)l.textContent=t||'—';btn.disabled=sel.disabled}
function vkOpen(sel,btn){
  if(VK.pop&&VK.anchor===btn){vkClose();return}
  vkClose();VK.sel=sel;VK.anchor=btn;VK.opts=[...sel.options];VK.idx=Math.max(0,sel.selectedIndex);
  const pop=document.createElement('div');pop.className='vk-pop';pop.setAttribute('role','listbox');
  pop.innerHTML=VK.opts.map((o,i)=>`<div class="vk-opt${i===sel.selectedIndex?' sel':''}${o.disabled?' dis':''}" role="option" data-i="${i}">${E(o.textContent.trim()||'—')}</div>`).join('');
  pop.addEventListener('mousedown',e=>{e.preventDefault();const el=e.target.closest('.vk-opt');if(el)vkPick(+el.dataset.i)});
  pop.addEventListener('mousemove',e=>{const el=e.target.closest('.vk-opt');if(el&&+el.dataset.i!==VK.idx){VK.idx=+el.dataset.i;VK.pop.querySelectorAll('.vk-opt').forEach((x,i)=>x.classList.toggle('active',i===VK.idx))}});
  document.body.appendChild(pop);VK.pop=pop;btn.setAttribute('aria-expanded','true');
  const r=btn.getBoundingClientRect(),vh=innerHeight,vw=innerWidth,below=vh-r.bottom-8,above=r.top-8,up=below<180&&above>below;
  pop.style.minWidth=Math.max(r.width,120)+'px';pop.style.maxWidth=Math.min(vw-16,420)+'px';pop.style.maxHeight=Math.max(120,Math.min(up?above:below,360))+'px';
  pop.style.left=Math.max(8,Math.min(r.left,vw-pop.offsetWidth-8))+'px';
  if(up)pop.style.bottom=(vh-r.top+2)+'px';else pop.style.top=(r.bottom+2)+'px';
  vkMark();document.addEventListener('mousedown',vkOut,true);document.addEventListener('keydown',vkKey,true);window.addEventListener('resize',vkClose);window.addEventListener('scroll',vkScroll,true);
}
function vkEnhance(){
  try{
    panel.querySelectorAll('select:not([data-vk])').forEach(sel=>{
      sel.dataset.vk='1';const b=document.createElement('button');b.type='button';b.className='vk-sel '+(sel.className||'');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');
      if(sel.id)b.dataset.for=sel.id;if(sel.title)b.title=sel.title;
      b.innerHTML='<span class="vk-lab"></span><span class="vk-arr" aria-hidden="true">▼</span>';
      b.onclick=e=>{e.preventDefault();e.stopPropagation();if(!sel.disabled)vkOpen(sel,b)};
      sel.classList.add('vk-hide');sel.after(b);vkLabel(sel,b);sel.addEventListener('change',()=>vkLabel(sel,b));
    });
    panel.querySelectorAll('select[data-vk]').forEach(sel=>{const b=sel.nextElementSibling;if(b&&b.classList.contains('vk-sel'))vkLabel(sel,b)});
    if(VK.anchor&&!VK.anchor.isConnected)vkClose();
  }catch{}
}
let vkRaf=0;const vkMo=new MutationObserver(()=>{if(!vkRaf)vkRaf=requestAnimationFrame(()=>{vkRaf=0;vkEnhance()})});
try{vkMo.observe(panel,{childList:true,subtree:true});vkEnhance()}catch{}

/* Icon tool + nút Tạm dừng/Dừng/Tiếp tục là nút nổi trên màn hình (dễ bấm). Chỉ khung thống kê Auto gắn vào thẻ nhân vật của game. */
function vkDock(){
  const card=document.querySelector('.hud-trang-thai');
  const bar=document.getElementById(ID+'-afbar'),sum=document.getElementById(ID+'-afsum');
  let undocked=false;
  if(fab.classList.contains('docked')||fab.parentElement!==document.body){document.body.appendChild(fab);fab.classList.remove('docked');fab.style.display=ui.isOpen?'none':'';undocked=true}
  if(bar&&(bar.classList.contains('incard')||bar.parentElement!==document.body)){document.body.appendChild(bar);bar.classList.remove('incard');bar.style.cssText='';undocked=true}
  if(card){
    if(sum&&sum.parentElement!==card){card.appendChild(sum);sum.classList.add('incard');sum.style.cssText=''}
    if(sum){
      try{
        const nm=card.querySelector('.hud-danh .ten'),cr=card.getBoundingClientRect();
        if(nm&&cr.width){
          const rg=document.createRange();rg.selectNodeContents(nm);const nr=rg.getBoundingClientRect(),left=nr.right-cr.left+12,limit=cr.width-108;
          sum.classList.add('one');const w1=sum.offsetWidth;
          if(left+w1<=limit){sum.style.left=left+'px';sum.style.top=(nr.top-cr.top+2)+'px';sum.style.right='auto'}
          else{sum.classList.remove('one');sum.style.left='auto';sum.style.right='6px';sum.style.top='30px'}
        }
      }catch{}
    }
  }else if(sum&&sum.classList.contains('incard')){document.body.appendChild(sum);sum.classList.remove('incard')}
  if(undocked){try{AutoFarm.running&&AutoFarm.syncFab()}catch{}}
  try{placeToasts()}catch{}
}
let dkRaf=0;const dkMo=new MutationObserver(()=>{if(!dkRaf)dkRaf=requestAnimationFrame(()=>{dkRaf=0;try{vkDock()}catch{}})});
try{dkMo.observe(document.body,{childList:true,subtree:true});vkDock()}catch{}
/* ───────── Khởi động ───────── */
let lastPos=run().viTri,timer=null,unsub=null,iv=null;
function tick(){clearTimeout(timer);timer=setTimeout(()=>{if(run().viTri!==lastPos){lastPos=run().viTri;if(Route.target)Route.redraw();try{if(store.get('mapFollow',true)!==false&&window.map?.focusPlayer)window.map.focusPlayer(false,true)}catch{}}Alerts.check();softRender()},450)}
try{unsub=g.store.subscribe?.(tick)}catch{}
iv=setInterval(tick,5000);
/* Không tự vẽ đường khi mở tool */
try{Route.clear()}catch{try{stopDrawing()}catch{}}
try{gameTablesSync()}catch{}
Alerts.check();ui.syncRouteChip();
window.__VKT2__={ORD,BuildEngine,AutoFarm,coreContext,sectRows,sellFind,sellOpen,sellView,SELL,destroy(){try{AutoFarm.stopRecord()}catch{}try{AutoFarm.stop()}catch{}try{document.getElementById(ID+'-afbar')?.remove();document.getElementById(ID+'-afstats')?.remove()}catch{}clearInterval(iv);clearTimeout(timer);try{dkMo.disconnect();document.getElementById(ID+'-afsum')?.remove()}catch{}try{vkMo.disconnect();vkClose()}catch{}try{qsMo.disconnect();qsStop();qsCss.remove();for(const ev of ['pointerdown','mousedown','click','dblclick','contextmenu'])document.removeEventListener(ev,qsPick,true);document.removeEventListener('keydown',qsKey,true);document.querySelectorAll('.vkt-qs-btn').forEach(x=>x.remove())}catch{}try{unsub?.()}catch{}stopDrawing();panel.remove();fab.remove();chip.remove();toasts.remove();styleEl.remove()},ui,Route,build:BUILD,VIEWS,BuildEngine,hooks:{realmRows,eventRows,treasureRows,jobRows,peopleRows,sectRows,checks,safePath,placeWindow,closedYears,openOnArrival,focusMap,startDrawing,stopDrawing,mapRoot,ORD,ORDER_CFG,coreContext,Alerts,AutoFarm}};

})();
;
      } catch (e) { console.error('[Vạn Kiếp Trợ Thủ]', e); }
    };
    if (ok()) { setTimeout(start, 300); return; }
    // Chưa vào kiếp (đang ở màn chính): đợi tới khi có kiếp rồi mới mở.
    const t = setInterval(() => { if (ok()) { clearInterval(t); setTimeout(start, 300); } }, 1500);
  }
});
