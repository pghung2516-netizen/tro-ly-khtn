import{khung,nhomNut,congTac,tao,ct,duLieu,moSan}from'./chung.js';import{sanKhau,T,MAU,VDW}from'./ba-chieu.js';import{NTK,so}from'./tinh.js';
const D=duLieu(),{canh,bang}=khung(D.tieuDe||'Mô hình phân tử');const S=sanKhau(canh);
let i=moSan(D.phanTu),kieu='que',hienSo=true,hienKH=true;
const ten=tao('div',{id:'ten'}),dl=tao('dl'),ket=tao('div',{class:'ket'});
const V=a=>new T.Vector3(...a);
function ve(giuGoc){
  const m=D.phanTu[i],tam=new T.Vector3();m.nguyenTu.forEach(a=>tam.add(V(a.v)));tam.divideScalar(m.nguyenTu.length);
  const P=m.nguyenTu.map(a=>V(a.v).sub(tam));S.xoa();
  const Rq=e=>kieu==='dac'?(VDW[e]||1.7):(e==='H'?.27:.4);
  m.nguyenTu.forEach((a,j)=>{S.qua(Rq(a.e),MAU[a.e]??0x999999,P[j]);if(hienKH){const n=S.nhan(P[j],a.e,'',true);n.style.color=['H','S','F'].includes(a.e)?'#231a45':'#fff';n.style.fontSize=a.e==='H'?'1.15rem':'1.5rem'}});
  // hướng lệch cho liên kết đôi, ba: vuông góc với liên kết
  if(kieu==='que')m.lienKet.forEach(([a,b,bac])=>{const u=P[b].clone().sub(P[a]).normalize();let n=new T.Vector3(0,1,0);if(Math.abs(u.dot(n))>.9)n.set(1,0,0);n.cross(u).normalize().cross(u).normalize();
    for(let k=0;k<bac;k++){const l=n.clone().multiplyScalar((k-(bac-1)/2)*.2);S.que(P[a].clone().add(l),P[b].clone().add(l),bac>1?.055:.085,0x9a96ab)}});
  if(hienSo&&kieu==='que'){
    const[a,b]=m.lienKet[0],L=P[a].distanceTo(P[b]),u=P[b].clone().sub(P[a]).normalize();let lech=new T.Vector3(0,-1,0);
    if(m.goc&&m.dang!=='Thẳng'){const k=m.goc[0]===b?m.goc[2]:m.goc[0];lech=P[k].clone().sub(P[a]).normalize().negate()}lech.addScaledVector(u,-lech.dot(u)).normalize();
    S.nhan(P[a].clone().add(P[b]).multiplyScalar(.5).addScaledVector(lech,.42),(L/10).toFixed(3).replace('.',',')+' nm','do');
    if(m.goc){const[x,o,y]=m.goc,g=T.MathUtils.radToDeg(P[x].clone().sub(P[o]).angleTo(P[y].clone().sub(P[o]))),pg=P[x].clone().sub(P[o]).normalize().add(P[y].clone().sub(P[o]).normalize());
      if(pg.length()<.05)pg.set(0,1,0);pg.normalize();const A0=P[x].clone().sub(P[o]).normalize(),B0=P[y].clone().sub(P[o]).normalize(),R=.62,cung=[];if(m.dang!=='Thẳng'){for(let k=0;k<=24;k++)cung.push(P[o].clone().addScaledVector(A0.clone().multiplyScalar(1-k/24).addScaledVector(B0,k/24).normalize(),R));
        S.nhom.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cung),32,.022,8),new T.MeshBasicMaterial({color:0xc8202f})))}
      S.nhan(P[o].clone().addScaledVector(pg,m.dang==='Thẳng'?.78:R+.2),so(g,1)+'°','do')}
  }
  if(!giuGoc)S.nhin(Math.max(...P.map((p,j)=>p.length()+Rq(m.nguyenTu[j].e)),1.15)*1.12,m.nhin||[.35,.3,1]);
  const dem={};m.nguyenTu.forEach(a=>dem[a.e]=(dem[a.e]||0)+1);const M=Object.entries(dem).reduce((t,[e,n])=>t+NTK[e]*n,0);
  ten.innerHTML=ct(m.ct)+`<small>${m.ten}</small>`;
  dl.innerHTML=`<dt>Khối lượng phân tử</dt><dd>${so(M,1)} amu</dd><dt>Số nguyên tử</dt><dd>${m.nguyenTu.length}</dd><dt>Số cặp electron dùng chung</dt><dd>${m.lienKet.reduce((t,l)=>t+l[2],0)}</dd><dt>Hình dạng</dt><dd>${m.dang}</dd>`;
  ket.textContent=m.ghi||'';ket.hidden=!m.ghi;
}
const chon=nhomNut('Chọn chất',D.phanTu.map((m,j)=>[j,ct(m.ct)]),i,v=>{i=+v;ve()});bang.append(chon,ten,dl,ket,nhomNut('Cách xem',[['que','Quả cầu và que'],['dac','Khối cầu đặc']],'que',v=>{kieu=v;ve()}),
  tao('div',{class:'nut'},congTac('Góc và độ dài',true,b=>{hienSo=b;ve(true)}),congTac('Kí hiệu',true,b=>{hienKH=b;ve(true)})),
  tao('div',{class:'ghi'},D.ghiChu||''));
canh.append(tao('div',{id:'goi'},'Kéo để xoay, lăn chuột để phóng to'));ve();window.__chon=v=>{i=v;chon.dat(v);ve()};
