#!/usr/bin/env node
// Máy kiểm đúng sai. Chỉ cần Node, không cài thêm gì.
//   node cong-cu/kiem.mjs pt "Fe + O2 -> Fe3O4"      cân bằng phương trình
//   node cong-cu/kiem.mjs khoi-luong H2SO4            khối lượng phân tử, % nguyên tố
//   node cong-cu/kiem.mjs thau-kinh 10 30 8           f, d, chiều cao vật (cm); f âm là phân kì
//   node cong-cu/kiem.mjs file "bài.docx" "bài.pptx"  soi cả file thành phẩm
//   node cong-cu/kiem.mjs sua-tay "bài.pptx" "_nguồn/slide.json"  cô đã tự sửa chỗ nào trong file
import{readFileSync as doc,mkdtempSync,rmSync}from'node:fs';import{inflateRawSync}from'node:zlib';import{extname,join,basename}from'node:path';import{tmpdir}from'node:os';import{spawnSync}from'node:child_process';import{fileURLToPath}from'node:url';
import{NTK,anhThauKinh,so}from'../kho-mo-hinh/nguon/tinh.js';
const KH=new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce W Pt Au Hg Tl Pb Bi Rn Ra U'.split(' '));
export const phang=s=>s.replace(/[₀-₉]/g,c=>c.charCodeAt(0)-0x2080).replace(/[⁰⁴-⁹]/g,c=>c.charCodeAt(0)-0x2070).replace(/¹/g,'1').replace(/²/g,'2').replace(/³/g,'3').replace(/⁺/g,'+').replace(/[⁻−–]/g,'-');
export function chat(s){ // "2Ca(OH)2" -> {he:2, dem:{Ca:1,O:2,H:2}, dien}
  s=phang(s).replace(/[↑↓\s]/g,'').replace(/\((?:r|l|k|dd|s|g|aq)\)$/,'').replace(/[.·]/g,'*');const h=s.match(/^\d+/);let he=1;if(h){he=+h[0];s=s.slice(h[0].length)}
  if(/^e-?$/.test(s))return{he,dem:{},dien:-1,goc:'e'};
  let dien=0;const q=s.match(/(\d?)([+-])$/);if(q){dien=(+q[1]||1)*(q[2]==='+'?1:-1);s=s.slice(0,-q[0].length)}
  let i=0;const nhom=()=>{const d={};while(i<s.length&&s[i]!==')'){let p;if(s[i]==='('){i++;p=nhom();if(s[i]!==')')throw 0;i++}else if(s[i]==='*'){i++;const m=/^\d+/.exec(s.slice(i));const k=m?+m[0]:1;if(m)i+=m[0].length;const r=nhom();for(const e in r)d[e]=(d[e]||0)+r[e]*k;continue}else{const m=/^[A-Z][a-z]?/.exec(s.slice(i));if(!m)throw 0;let e=m[0];if(!KH.has(e)&&KH.has(e[0]))e=e[0];if(!KH.has(e))throw 0;i+=e.length;p={[e]:1}}
    const n=/^\d+/.exec(s.slice(i));if(n)i+=n[0].length;for(const e in p)d[e]=(d[e]||0)+p[e]*(n?+n[0]:1)}return d};
  const dem=nhom();if(i!==s.length||!Object.keys(dem).length)throw 0;return{he,dem,dien,goc:s};
}
const MUI=/\s*(?:⟶|→|⇌|--?>|=>)\s*/;
export function pt(s){const v=phang(s).split(MUI);if(v.length!==2)throw new Error('Phương trình cần đúng một mũi tên');return v.map(x=>x.trim().split(/\s+\+\s+|\+(?=\s*\d*[A-Z(])/).map(chat))}
export function lech(s){const[T,P]=pt(s),t={};const cong=(l,k)=>l.forEach(c=>{for(const e in c.dem)t[e]=(t[e]||0)+k*c.he*c.dem[e];t['điện tích']=(t['điện tích']||0)+k*c.he*c.dien});cong(T,1);cong(P,-1);return Object.entries(t).filter(x=>x[1])}
export function canBang(s){ // khử Gauss trên phân số
  const[T,P]=pt(s),C=[...T,...P],E=[...new Set(C.flatMap(c=>Object.keys(c.dem)))];const uc=(a,b)=>b?uc(b,a%b):Math.abs(a);const F=(a,b=1)=>{const g=uc(a,b)||1;return b<0?[-a/g,-b/g]:[a/g,b/g]},tru=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),nhan=(x,y)=>F(x[0]*y[0],x[1]*y[1]);
  const M=[...E.map(e=>C.map((c,j)=>F((c.dem[e]||0)*(j<T.length?1:-1)))),C.map((c,j)=>F(c.dien*(j<T.length?1:-1)))];const n=C.length,truc=[];let r=0;
  for(let c=0;c<n&&r<M.length;c++){const p=M.findIndex((h,i)=>i>=r&&h[c][0]);if(p<0)continue;[M[r],M[p]]=[M[p],M[r]];const v=M[r][c];M[r]=M[r].map(x=>nhan(x,[v[1],v[0]]));M.forEach((h,i)=>{if(i!==r&&h[c][0]){const k=h[c];M[i]=h.map((x,j)=>tru(x,nhan(k,M[r][j])))}});truc.push(c);r++}
  if(n-r!==1)return null;const td=[...Array(n).keys()].find(c=>!truc.includes(c)),x=Array(n);x[td]=[1,1];truc.forEach((c,i)=>x[c]=F(-M[i][td][0],M[i][td][1]));const b=x.reduce((a,q)=>a*q[1]/uc(a,q[1]),1);let k=x.map(q=>q[0]*b/q[1]);const g=k.reduce(uc);k=k.map(q=>q/g);if(k.some(q=>q<=0))return null;
  const viet=(l,o)=>l.map((c,i)=>(k[o+i]>1?k[o+i]:'')+c.goc+(c.goc!=='e'&&c.dien?(Math.abs(c.dien)>1?Math.abs(c.dien):'')+(c.dien>0?'+':'-'):'')).join(' + ');return viet(T,0)+' → '+viet(P,T.length)}
export function khoiLuong(s){const{dem}=chat(s);const thieu=Object.keys(dem).filter(e=>!NTK[e]);if(thieu.length)throw new Error('Chưa có nguyên tử khối của '+thieu);const M=Object.entries(dem).reduce((t,[e,n])=>t+n*NTK[e],0);return{M,pt:Object.entries(dem).map(([e,n])=>[e,n*NTK[e]/M*100])}}
// --- đọc file ---
export function zip(b){const f={};let i=b.length-22;while(i>=0&&b.readUInt32LE(i)!==0x06054b50)i--;let n=b.readUInt16LE(i+10),p=b.readUInt32LE(i+16);while(n--){const pp=b.readUInt16LE(p+10),cs=b.readUInt32LE(p+20),nl=b.readUInt16LE(p+28),xl=b.readUInt16LE(p+30),cl=b.readUInt16LE(p+32),o=b.readUInt32LE(p+42),t=b.toString('utf8',p+46,p+46+nl);const d=o+30+b.readUInt16LE(o+26)+b.readUInt16LE(o+28);f[t]=()=>{const x=b.subarray(d,d+cs);return(pp?inflateRawSync(x):x).toString('utf8')};p+=46+nl+xl+cl}return f}
const goXml=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(n)).replace(/&amp;/g,'&');
const doan=(x,p,t)=>[...x.matchAll(new RegExp(`<${p}[ >][\\s\\S]*?</${p}>`,'g'))].map(m=>goXml([...m[0].matchAll(new RegExp(`<${t}(?: [^>]*)?>([^<]*)</${t}>|<(?:w:tab|w:br|a:br)\\b[^>]*/>`,'g'))].map(k=>k[1]??' ').join(''))).filter(s=>s.trim());
export function noiDung(p){const d=extname(p).toLowerCase(),b=doc(p);
  if(d==='.docx'){const z=zip(b);return[{noi:'',dong:Object.keys(z).filter(k=>/^word\/(document|header\d*|footer\d*)\.xml$/.test(k)).flatMap(k=>doan(z[k](),'w:p','(?:w|m):t'))}]}
  if(d==='.pptx'){const z=zip(b);return Object.keys(z).filter(k=>/^ppt\/(slides\/slide|notesSlides\/notesSlide)\d+\.xml$/.test(k)).sort((a,c)=>a.match(/\d+/)-c.match(/\d+/)).map(k=>({noi:(k.includes('notes')?'ghi chú ':'slide ')+k.match(/\d+/)[0],xml:k.includes('notes')?'':z[k](),dong:doan(z[k](),'a:p','a:t')}))}
  let s=b.toString('utf8');if(d==='.html')s=goXml(s.replace(/<(script|style)[\s\S]*?<\/\1>/gi,'').replace(/<\/?(sub|sup|b|i|em|strong|span)\b[^>]*>/gi,'').replace(/<[^>]+>/g,'\n'));return[{noi:'',dong:s.split('\n').filter(x=>x.trim())}]}
const tu=(ds)=>new RegExp(`(?<![\\p{L}])(?:${ds})(?![\\p{L}])`,'iu');
const CU=[['đktc|22,4 ?l[ií]t|22,4 ?(?:l|L)(?:/mol)?','dùng điều kiện chuẩn (đkc): 24,79 L/mol ở 25 °C, 1 bar'],['axit','acid'],['bazơ','base'],['oxit','oxide'],['hiđroxit|hidroxit','hydroxide'],['hiđro|hidro','hydrogen'],['oxi','oxygen'],['cacbon','carbon'],['clo','chlorine'],['clorua','chloride'],['photpho','phosphorus'],['magie','magnesium'],['canxi','calcium'],['brom','bromine'],['iot','iodine'],['đvC','amu'],['sunfat','sulfate'],['cacbonat','carbonate'],['nitrat','nitrate']].map(([a,b])=>[tu(a),b]);
const NHAC=[[tu('natri|kali|nitơ'),'chỉ dùng tên tiếng Việt khi nói về đơn chất; trong hợp chất dùng sodium, potassium, nitrogen'],[/(\?\?\?|\bTODO\b|\[(?:điền|chèn)[^\]]*\]|lorem ipsum)/i,'còn chỗ trống chưa điền']];
const SP='\\d*\\s?(?:\\([A-Z][A-Za-z0-9]*\\)\\d*|[A-Z][a-z]?\\d*)+(?:\\d?[+-](?=\\s|$|[,.;]))?(?:\\((?:r|l|k|dd)\\))?[↑↓]?';
const SPE=`(?:${SP}|\\d*e(?![a-zà-ỹ]))`,RPT=new RegExp(`(${SPE}(?:\\s*\\+\\s*${SPE})*)\\s*(?:[-–—]*\\s*(?:t°|tº|to|xt|t°,\\s*xt|đpnc|đp)\\s*[-–—]*)?(?:⟶|→|⇌|--?>)\\s*(${SPE}(?:\\s*\\+\\s*${SPE})*)`,'g');
export function soi(p){const loi=[],nhac=[];let nPt=0;const nd=noiDung(p),tat=nd.flatMap(x=>x.dong).join('\n');
  if(!tat.trim())loi.push('File không có chữ nào');
  for(const{noi,dong,xml}of nd){const o=noi?noi+': ':'';
    for(const d of dong){const f=phang(d);
      for(const m of f.matchAll(RPT)){let l;try{l=lech(m[1]+' → '+m[2])}catch{continue}nPt++;if(l.length){const cau=`${o}phương trình chưa cân bằng "${m[0].trim()}" (lệch ${l.map(x=>x[0]).join(', ')})`;/chưa cân bằng|hoàn thành|cân bằng (?:các )?phương trình|điền hệ số|sơ đồ/i.test(d)?nhac.push(cau+', có vẻ là đề bài'):loi.push(cau+`. Đúng: ${(()=>{try{return canBang(m[1]+' → '+m[2])??'không cân bằng được, xem lại công thức'}catch{return'?'}})()}`)}}
      for(const[r,b]of CU){const m=d.match(r);if(m)loi.push(`${o}"${m[0]}" là cách gọi cũ, nay: ${b}`)}
      for(const[r,b]of NHAC){const m=d.match(r);if(m)nhac.push(`${o}"${m[0]}": ${b}`)}}
    if(xml){const co=[...xml.matchAll(/<a:r>[\s\S]*?<a:rPr[^>]* sz="(\d+)"[\s\S]*?<a:t>([^<]*)/g)].filter(m=>!/^\d*$/.test(m[2].trim())).map(m=>m[1]/100).filter(c=>c<20);if(co.length)nhac.push(`${o}có chữ cỡ ${Math.min(...co)}, ngồi cuối lớp nhìn tivi khó đọc (nên từ 24 trở lên, chú thích từ 20)`);const chu=dong.join(' ').split(/\s+/).length;if(chu>75)nhac.push(`${o}${chu} chữ, nên dưới 60, phần còn lại đưa vào ghi chú`)}}
  if(/\.docx$/i.test(p)&&/KẾ HOẠCH BÀI DẠY|Tiến trình dạy học/i.test(tat)){for(const[r,t]of[[/Mục tiêu/i,'I. Mục tiêu'],[/Kiến thức/i,'1. Kiến thức'],[/Năng lực/i,'2. Năng lực'],[/Phẩm chất/i,'3. Phẩm chất'],[/Thiết bị dạy học và học liệu/i,'II. Thiết bị dạy học và học liệu'],[/Tiến trình dạy học/i,'III. Tiến trình dạy học']])if(!r.test(tat))loi.push('Thiếu mục '+t);
    if((tat.match(/Họ và tên giáo viên/gi)||[]).length>1)loi.push('Phần Trường, Tổ, Họ và tên giáo viên bị lặp, giữ một lần ở đầu trang');
    const hd=tat.split(/(?=Hoạt động\s*\d+(?:\.\d+)?\s*[:.])/i).slice(1);if(hd.length<4)loi.push(`Mới có ${hd.length} hoạt động, khung cần đủ Mở đầu, Hình thành kiến thức, Luyện tập, Vận dụng`);
    for(const m of['Nội dung','Sản phẩm','Tổ chức thực hiện']){const n=(tat.match(new RegExp('[b-d]\\)\\s*'+m,'gi'))||[]).length;if(n<4)loi.push(`Mục "${m}" chỉ có ${n} lần, mỗi hoạt động phải có một`)}
    for(const b of['Chuyển giao nhiệm vụ','Thực hiện nhiệm vụ','Báo cáo, thảo luận','Kết luận, nhận định'])if(!new RegExp(b,'i').test(tat))loi.push('Thiếu bước '+b)}
  if(/\.docx$/i.test(p)){const dem={};nd.flatMap(x=>x.dong).forEach(d=>{const k=d.trim();if(k.length>14&&!/^[.…_\s]+$|^(?:[a-d]\)|Chuyển giao nhiệm vụ|Thực hiện nhiệm vụ|Báo cáo, thảo luận|Kết luận, nhận định|Hoạt động của|Sản phẩm dự kiến)/i.test(k))dem[k]=(dem[k]||0)+1});for(const k in dem)if(dem[k]>2)nhac.push(`câu "${k.slice(0,70)}" lặp ${dem[k]} lần, là câu đệm thì bỏ`);if(/Tiến trình dạy học/i.test(tat)&&(tat.match(/(?<!\p{L})(?:GV|Giáo viên|HS|Học sinh)(?!\p{L})/giu)||[]).length<12)nhac.push('phần tổ chức chưa ghi rõ việc nào của GV, việc nào của HS')}
  return{loi:[...new Set(loi)],nhac:[...new Set(nhac)],nPt}}
// Dựng lại bản gốc từ nội dung rồi so với file cô đang có: chỗ nào khác là cô đã tự sửa trong Word, PowerPoint
export function suaTay(p,goc){const t=mkdtempSync(join(tmpdir(),'sua-tay-'));try{const g=join(t,'goc'+extname(p).toLowerCase()),r=spawnSync(process.execPath,[fileURLToPath(new URL(/\.json$/i.test(goc)?'lam-slide.mjs':'lam-word.mjs',import.meta.url)),goc,g],{encoding:'utf8'});if(r.status)throw new Error('Không dựng lại được bản gốc: '+r.stderr);
  const gon=x=>x.replace(/\s+/g,' ').trim(),soTrang=x=>{const i=x.dong.lastIndexOf(x.noi.match(/\d+$/)?.[0]);if(i>=0)x.dong.splice(i,1);return x},doc2=f=>noiDung(f).map(x=>soTrang({noi:x.noi,dong:x.dong.map(gon).filter(Boolean),anh:(x.xml?.match(/<p:pic>/g)||[]).length})),A=doc2(g),B=doc2(p),ra=[];
  const du=(X,Y,viec)=>{const c={};Y.forEach(x=>x.dong.forEach(d=>c[d]=(c[d]||0)+1));X.forEach(x=>x.dong.forEach(d=>{if(c[d]>0)c[d]--;else ra.push(`${x.noi?x.noi+': ':''}${viec} "${d.slice(0,160)}"`)}))};du(A,B,'bỏ');du(B,A,'thêm');
  const cu=A.map(x=>({...x}));B.forEach(x=>{const i=cu.findIndex(y=>y.dong[0]===x.dong[0]),n=x.anh-(i<0?0:cu.splice(i,1)[0].anh);if(n>0)ra.push(`${x.noi}: thêm ${n} ảnh`);if(n<0)ra.push(`${x.noi}: bỏ ${-n} ảnh`)});return ra}finally{rmSync(t,{recursive:true,force:true})}}
// --- dòng lệnh ---
import{pathToFileURL}from'node:url';
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const[l,...a]=process.argv.slice(2);try{
  if(l==='pt'){const x=lech(a[0]);console.log(x.length?`CHƯA cân bằng (lệch ${x.map(([e,n])=>e+' '+n).join(', ')})\nĐúng: ${canBang(a[0])??'không cân bằng được, xem lại công thức'}`:'Đã cân bằng');process.exit(x.length?1:0)}
  else if(l==='khoi-luong'){const r=khoiLuong(a[0]);console.log(`${a[0]}: ${so(r.M,2)} amu\n`+r.pt.map(([e,x])=>`  %${e} = ${so(x,2)}%`).join('\n'))}
  else if(l==='thau-kinh'){const[f,d,h=1]=a.map(Number),r=anhThauKinh(f,d,h);console.log(r.voCuc?'Vật ở đúng tiêu điểm: ảnh ở rất xa':`Ảnh ${r.that?'thật':'ảo'}, ${r.cungChieu?'cùng':'ngược'} chiều, cách thấu kính ${so(Math.abs(r.dp),2)} cm, cao ${so(Math.abs(r.cao),2)} cm`)}
  else if(l==='file'&&a.length){let x=0;for(const p of a){const r=soi(p);x+=r.loi.length;console.log(`\n${r.loi.length?'❌':'✅'} ${p}\n   đã kiểm ${r.nPt} phương trình hoá học`);r.loi.forEach(t=>console.log('   LỖI: '+t));r.nhac.forEach(t=>console.log('   Xem lại: '+t))}process.exit(x?1:0)}
  else if(l==='sua-tay'&&a.length===2){const r=suaTay(...a);console.log(r.length?`Cô đã tự sửa ${r.length} chỗ trong "${basename(a[0])}":\n- ${r.join('\n- ')}\nĐưa các chỗ này vào nội dung gốc trước, rồi mới sửa tiếp và dựng bản mới.`:'Cô chưa tự sửa chữ hay ảnh nào trong file này.')}
  else{console.log(doc(new URL(import.meta.url),'utf8').split('\n').slice(1,7).join('\n').replace(/^\/\/ ?/gm,''));process.exit(2)}
}catch(e){console.error('Không đọc được: '+(e.message||a.join(' ')));process.exit(2)}}
