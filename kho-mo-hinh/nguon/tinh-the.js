import{khung,nhomNut,congTac,tao,duLieu}from'./chung.js';import{sanKhau,T,MAU}from'./ba-chieu.js';import{so}from'./tinh.js';
const D=duLieu(),{canh,bang}=khung(D.tieuDe);const S=sanKhau(canh);let n=3,kieu='que',lang=false;const d=D.khoangCach;
const dl=tao('dl'),ket=tao('div',{class:'ket'});
function ve(giu){S.xoa();const c=(n-1)/2,ds=[];
  for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)ds.push({v:new T.Vector3(x-c,y-c,z-c).multiplyScalar(d),am:(x+y+z)%2===(n===3?0:1)});
  const tam=ds.reduce((a,b)=>b.v.length()<a.v.length()?b:a),lg=ds.filter(a=>Math.abs(a.v.distanceTo(tam.v)-d)<.01);
  // n=3: ion ở chính giữa là Na+ nên cả 6 láng giềng đều nằm trong khối
  for(const a of ds){const nb=a===tam||lg.includes(a);S.qua((a.am?D.am.r:D.duong.r)*(kieu==='dac'?1:.42),MAU[a.am?D.am.e:D.duong.e],a.v,lang&&!nb?.13:1);if(lang&&nb){const e=S.nhan(a.v,a.am?D.am.nhan:D.duong.nhan);e.style.color='#fff';e.style.fontSize='1.25rem'}}
  if(kieu==='que')ds.forEach((a,i)=>ds.slice(i+1).forEach(b=>{if(Math.abs(a.v.distanceTo(b.v)-d)<.01&&(!lang||a===tam||b===tam))S.que(a.v,b.v,.07,0x9a96ab)}));
  if(!giu)S.nhin(c*d*1.732+1.6,[.55,.42,1]);
  const am=ds.filter(a=>a.am).length;dl.innerHTML=`<dt>Số ion ${D.duong.nhan} đang vẽ</dt><dd>${ds.length-am}</dd><dt>Số ion ${D.am.nhan} đang vẽ</dt><dd>${am}</dd><dt>Tâm hai ion cạnh nhau</dt><dd>${(d/10).toFixed(3).replace('.',',')} nm</dd>`;
  ket.innerHTML=lang?`Mỗi ion ${D.duong.nhan} có ${lg.length} ion ${D.am.nhan} bao quanh gần nhất, và ngược lại.`:D.ket}
const nutLang=congTac('Xem các ion bao quanh',false,b=>{lang=b;if(b&&n!==3){n=3;co.dat(3)}ve(true)});
const co=nhomNut('Kích thước khối',[[2,'2×2×2'],[3,'3×3×3'],[5,'5×5×5']],3,v=>{n=+v;if(n!==3&&lang)nutLang.click();ve()});
bang.append(tao('div',{id:'ten',html:D.ten}),dl,ket,nhomNut('Cách xem',[['que','Quả cầu và que'],['dac','Khối cầu đặc']],'que',v=>{kieu=v;ve(true)}),co,tao('div',{class:'nut'},nutLang),tao('div',{class:'ghi'},D.ghiChu));
canh.append(tao('div',{id:'goi'},'Kéo để xoay, lăn chuột để phóng to'));ve();
