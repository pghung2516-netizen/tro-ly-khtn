// MẪU cho mô hình tự viết. Đóng gói: node cong-cu/dong-goi.mjs rieng "mo-hinh.js" "Tên mô hình.html"
// Có sẵn, không import: khung, nhomNut, keo, congTac, vungVe, ketQua, tao, so (số kiểu Việt Nam).
const{canh,bang}=khung('Mạch điện: hiệu điện thế, điện trở và dòng điện');
let mach='1',U=6,R1=30,R2=20,hienDong=true;

// ---- Tính toán, tách riêng để thử bằng số tính tay ----
function tinh(mach,U,R1,R2){
  if(mach==='1')return{R:R1,I:U/R1,I1:U/R1,U1:U};
  if(mach==='nt'){const R=R1+R2,I=U/R;return{R,I,I1:I,I2:I,U1:I*R1,U2:I*R2}}
  return{R:R1*R2/(R1+R2),I:U/R1+U/R2,I1:U/R1,I2:U/R2,U1:U,U2:U};
}

// ---- Vẽ, toạ độ trong khung 1000 × 640 ----
const v=vungVe(canh,1000,640),A=x=>so(x,4)+' A',V=x=>so(x,3)+' V';
const day=d=>v.e('path',{d,fill:'none',stroke:'var(--chu)','stroke-width':5,'stroke-linejoin':'round'});
function dienTro(x,y,ten,gt){v.e('rect',{x:x-75,y:y-26,width:150,height:52,fill:'var(--mat)',stroke:'var(--chu)','stroke-width':5});v.chu(x,y,ten);v.chu(x,y+52,gt+' Ω',{co:28,mau:'var(--nhat)'})}
function dongHo(x,y,chu,gt,mau,nx=0,ny=58){v.e('circle',{cx:x,cy:y,r:34,fill:'var(--mat)',stroke:mau,'stroke-width':5});v.chu(x,y,chu,{mau});v.chu(x+nx,y+ny,gt,{mau,dapAn:true});v.e('text',{x:x+nx,y:y+ny,'text-anchor':'middle','dominant-baseline':'central','font-size':32,'font-weight':800,class:'hoi',style:`fill:${mau}`},'?')}
let duongDi=[];
function ve(){
  const k=tinh(mach,U,R1,R2),do_='var(--do)',xanh='var(--xanh)';v.xoa();
  day('M485 540H110V210'+(mach==='ss'?'H330':'H890V540H515'));
  if(mach==='ss'){day('M330 210V130H780V210H890V540H515');day('M330 210V310H780V210')}
  duongDi=mach==='ss'?[['M485 540H110V210H330',k.I],['M330 210V130H780V210',k.I1],['M330 210V310H780V210',k.I2],['M780 210H890V540H515',k.I]]:[['M485 540H110V210H890V540H515',k.I]];
  v.dong=v.nhom({},()=>{});
  // nguồn điện: vạch dài là cực dương, vạch ngắn đậm là cực âm
  v.e('path',{d:'M485 500V580',stroke:'var(--chu)','stroke-width':5});v.e('path',{d:'M515 520V560',stroke:'var(--chu)','stroke-width':13});
  v.chu(455,505,'+',{co:36});v.chu(548,505,'−',{co:36});v.chu(500,612,`Nguồn ${V(U)}`,{co:30});
  if(mach==='1'){day('M400 210V80H720V210');dongHo(560,80,'V',V(k.U1),xanh,110,-34);dienTro(560,210,'R',R1);dongHo(230,210,'A',A(k.I),do_)}
  if(mach==='nt'){day('M300 210V80H520V210');day('M600 210V80H820V210');dongHo(410,80,'V₁',V(k.U1),xanh,0,-56);dongHo(710,80,'V₂',V(k.U2),xanh,0,-56);dienTro(410,210,'R₁',R1);dienTro(710,210,'R₂',R2);dongHo(195,210,'A₁',A(k.I),do_);dongHo(890,390,'A₂',A(k.I),do_,-105,0)}
  if(mach==='ss'){dongHo(220,210,'A',A(k.I),do_);dongHo(420,130,'A₁',A(k.I1),do_,0,-54);dongHo(420,310,'A₂',A(k.I2),do_);dienTro(640,130,'R₁',R1);dienTro(640,310,'R₂',R2);[330,780].forEach(x=>v.e('circle',{cx:x,cy:210,r:8,fill:'var(--chu)'}))}
  kq.dat(mach==='1'?[['Hiệu điện thế U',V(U)],['Điện trở R',R1+' Ω'],['I = U : R',A(k.I)]]:mach==='nt'?[['Điện trở tương đương',k.R+' Ω'],['I tại mọi chỗ',A(k.I)],['U₁ + U₂',`${so(k.U1,3)} + ${so(k.U2,3)} = ${V(U)}`]]:[['Điện trở tương đương',so(k.R,2)+' Ω'],['I₁ + I₂',`${so(k.I1,4)} + ${so(k.I2,4)}`],['I mạch chính',A(k.I)]],
    mach==='1'?'U tăng bao nhiêu lần thì I tăng bấy nhiêu lần. R tăng bao nhiêu lần thì I giảm bấy nhiêu lần.':mach==='nt'?'Mắc nối tiếp: dòng điện ở mọi chỗ bằng nhau, hiệu điện thế chia cho hai điện trở.':'Mắc song song: dòng điện chia vào hai nhánh rồi gộp lại. Nhánh có điện trở nhỏ hơn thì dòng điện lớn hơn.');
  k2.style.display=mach==='1'?'none':'';k1.firstChild.textContent=mach==='1'?'Điện trở R ':'Điện trở R₁ ';
}

// ---- Bảng điều khiển ----
const kq=ketQua(),kU=keo('Nguồn điện (mỗi pin 1,5 V)',{tu:0,den:12,buoc:1.5,giaTri:U,donVi:'V'},x=>{U=x;ve()}),k1=keo('Điện trở R₁',{tu:10,den:60,buoc:10,giaTri:R1,donVi:'Ω'},x=>{R1=x;ve()}),k2=keo('Điện trở R₂',{tu:10,den:60,buoc:10,giaTri:R2,donVi:'Ω'},x=>{R2=x;ve()});
const nm=nhomNut('Cách mắc',[['1','Một điện trở'],['nt','Nối tiếp'],['ss','Song song']],mach,x=>{mach=x;ve()});
bang.append(nm,kU,k1,k2,kq.dl,kq.ket,congTac('Hiện chiều dòng điện',hienDong,x=>{hienDong=x}),
  tao('div',{class:'ghi'},'Mô hình lí tưởng: dây nối và đồng hồ không làm thay đổi mạch. Mũi tên chạy theo chiều quy ước, từ cực dương về cực âm, nhanh chậm tỉ lệ với cường độ dòng điện; không phải electron thật.'));
ve();
window.__dat=(m,u,r1,r2)=>{mach=m;U=u;R1=r1;R2=r2;nm.dat(m);kU.dat(u);k1.dat(r1);k2.dat(r2);ve()};

// ---- Mũi tên chuyển động: quãng cách đều nhau nên tốc độ tỉ lệ với I ----
let truoc=0,s=0;const tinhAnh=location.hash.includes('tinh')||matchMedia('(prefers-reduced-motion: reduce)').matches;
function chay(t){const dt=Math.min(.05,(t-truoc)/1000);truoc=t;s+=dt;v.dong.replaceChildren();if(hienDong)duongDi.forEach(([d,I])=>{if(!(I>0))return;const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const dai=p.getTotalLength(),n=Math.max(1,Math.round(dai/70)),buoc=dai/n,le=(tinhAnh?.5*buoc:(doi.get(d)||0)+dt*I*220)%buoc;doi.set(d,le);for(let i=0;i<n;i++){const q=p.getPointAtLength(le+i*buoc),z=p.getPointAtLength(Math.min(dai,le+i*buoc+2)),g=Math.atan2(z.y-q.y,z.x-q.x)*180/Math.PI,m=document.createElementNS('http://www.w3.org/2000/svg','path');m.setAttribute('d','M-10 -10L11 0L-10 10Z');m.setAttribute('fill','var(--do)');m.setAttribute('transform',`translate(${q.x} ${q.y}) rotate(${g})`);v.dong.append(m)}});if(!tinhAnh)requestAnimationFrame(chay)}
const doi=new Map;chay(0);if(tinhAnh)setInterval(()=>chay(0),200);
