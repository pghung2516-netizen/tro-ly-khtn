// Chữ có định dạng dùng chung cho Word và slide: **đậm**, ~dưới~, ^trên^. Công thức hoá học tự có chỉ số dưới.
const KH=new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Cr Mn Fe Co Ni Cu Zn Br Ag Sn I Ba Pt Au Hg Pb'.split(' '));const HAI=new Set(['H2','O2','N2','F2','Cl2','Br2','I2','O3']);
const DUOI='₀₁₂₃₄₅₆₇₈₉',TREN={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9,'⁺':'+','⁻':'−'};
function congThuc(s){return s.replace(/(?<![\p{L}\d~^])(\d*)((?:\((?:[A-Z][a-z]?\d*)+\)\d*|[A-Z][a-z]?\d*)+)(?![\p{L}\d~])/gu,(m,he,c)=>{if(!/\d/.test(c))return m;const kt=c.match(/[A-Z][a-z]?/g);if(!kt.every(k=>KH.has(k)))return m;if(kt.length===1&&!HAI.has(c))return m;return he+c.replace(/\d+/g,'~$&~')})}
// số đi liền với đơn vị hoặc danh từ đứng sau, phép tính ngắn không gãy dòng
const dinh=s=>s.replace(/(?<![\d,.])\d{1,3}(?: \d{3})+(?!\d)/g,m=>m.replace(/ /g,'\u00a0')).replace(/(\d) (?=[\p{Ll}°%Ω]|(?:A|V|W|J|N|K|C|F|L|M|Pa|Hz|Wh|VA|MPa|MHz|GHz|MJ|MW|MΩ|Bq|T)(?![\p{L}\d]))/gu,'$1\u00a0').replace(/(?<=\d\u00a0[\p{L}°%Ω²³/]{1,6}) = (?=\d)/gu,' =\u00a0').replace(/(?<=[\p{L}′)]) = (?=\d)/gu,'\u00a0=\u00a0').replace(/(?<=\d) ([+=×:−-]) (?=\d)/g,'\u00a0$1\u00a0');
export function tach(s){
  s=String(s).replace(/[₀-₉]+/g,m=>'~'+[...m].map(c=>DUOI.indexOf(c)).join('')+'~').replace(/[⁰¹²³⁴-⁹⁺⁻]+/g,m=>'^'+[...m].map(c=>TREN[c]).join('')+'^');s=dinh(congThuc(s));
  const ra=[];let dam=false;for(const p of s.split(/(\*\*|~[^~\s]{1,12}~|\^[^^\s]{1,12}\^)/)){if(!p)continue;if(p==='**'){dam=!dam;continue}if(/^~.+~$/.test(p)&&p.length>2)ra.push({c:p.slice(1,-1),dam,duoi:true});else if(/^\^.+\^$/.test(p)&&p.length>2)ra.push({c:p.slice(1,-1),dam,tren:true});else ra.push({c:p,dam})}return ra}
export const tron=s=>tach(s).map(r=>r.c).join('');
export const thoat=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export const html=s=>tach(s).map(r=>{let c=thoat(r.c);if(r.duoi)c=`<sub>${c}</sub>`;if(r.tren)c=`<sup>${c}</sup>`;return r.dam?`<b>${c}</b>`:c}).join('');
export const soTu=s=>tron(s).split(/\s+/).filter(Boolean).length;
export function coAnh(b){if(b.readUInt32BE(0)===0x89504e47)return[b.readUInt32BE(16),b.readUInt32BE(20)];if(b[0]===0xff&&b[1]===0xd8){let i=2;while(i<b.length){const m=b[i+1],l=b.readUInt16BE(i+2);if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m))return[b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+l}}throw new Error('chỉ nhận ảnh PNG hoặc JPG')}
// File đích bị khoá (cô đang mở trong Word, PowerPoint): nói bằng lời dễ hiểu thay vì lỗi của máy
process.on('uncaughtException',e=>{if(['EBUSY','EPERM','EACCES'].includes(e?.code)){console.error(`KHÔNG GHI ĐƯỢC "${e.path||''}": file đang mở trong Word, PowerPoint, hoặc thư mục không cho ghi. Bảo cô đóng file đó rồi chạy lại, hoặc lưu thành "(bản 2)".`);process.exit(3)}console.error(e);process.exit(1)});
