import{khung,nhomNut,tao,duLieu}from'./chung.js';import{anhThauKinh,so}from'./tinh.js';
const D=duLieu(),{canh,bang}=khung(D.tieuDe);const NS='http://www.w3.org/2000/svg',PX=10,OX=500,OY=300,W=1000,H=600;
const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.overflow='visible';canh.append(svg);canh.classList.add('trang');
let g=svg;const e=(t,a,chu)=>{const x=document.createElementNS(NS,t);for(const k in a)x.setAttribute(k,a[k]);if(chu!=null)x.textContent=chu;g.append(x);return x};
let loai=1,f=10,d=30,s=15;const h=8,BK=16; // cm
const X=x=>OX+x*PX,Y=y=>OY-y*PX;
const dl=tao('dl'),ket=tao('div',{class:'ket'}),mn=tao('canvas',{width:520,height:250}),mc=tao('div');
const kf=tao('input',{type:'range',min:5,max:20,step:1,value:f,'aria-label':'Tiêu cự',oninput(){f=+kf.value;ve()}}),of=tao('output');
const tia=(x1,y1,x2,y2,mau,dut)=>e('line',{x1:X(x1),y1:Y(y1),x2:X(x2),y2:Y(y2),stroke:mau,'stroke-width':dut?2.5:3.5,'stroke-dasharray':dut?'9 8':''});
function mui(x1,y1,x2,y2,mau,p=.5){const x=X(x1+(x2-x1)*p),y=Y(y1+(y2-y1)*p),a=Math.atan2(Y(y2)-Y(y1),X(x2)-X(x1))*180/Math.PI;e('path',{d:'M-11,-8L9,0L-11,8Z',fill:mau,transform:`translate(${x} ${y}) rotate(${a})`})}
function nen(x,cao,mo=1,mau='var(--muc)'){const y0=Y(0),y1=Y(cao),k=Math.sign(cao),l=Math.abs(cao*PX),r=Math.min(l*.12,16);
  const o=e('g',{opacity:mo});const cu=g;g=o;e('rect',{x:X(x)-r,y:Math.min(y0,y0-k*l*.62),width:2*r,height:l*.62,fill:mau,rx:2});e('path',{d:`M${X(x)},${y1}Q${X(x)+r*1.5},${y0-k*l*.78} ${X(x)},${y0-k*l*.64}Q${X(x)-r*1.5},${y0-k*l*.78} ${X(x)},${y1}Z`,fill:'#e88a1a'});g=cu;return o}
const HE=location.hash.includes('tinh')?1.5:1; // ảnh cho slide: chữ to hơn
const tranh=(x,ds)=>ds.some(k=>Math.abs(x-k)<44*HE)?62*HE*.95:30*HE;
const chu=(x,y,t,c='',cx=26)=>e('text',{x,y,'font-size':cx*HE,'font-weight':800,'text-anchor':'middle',style:`paint-order:stroke;stroke:var(--giay);stroke-width:${6*HE}px;stroke-linejoin:round;`+(c?`fill:${c}`:'')},t);
function ve(){
  svg.replaceChildren();g=svg;const F=loai*f,A=anhThauKinh(F,d,h),xanh='var(--xanh)',do_='var(--do)',tim='var(--muc)';
  for(let i=-50;i<=50;i+=5)e('line',{x1:X(i),y1:-400,x2:X(i),y2:H+400,stroke:'var(--o2)','stroke-width':1});for(let j=-60;j<=60;j+=5)e('line',{x1:0,y1:Y(j),x2:W,y2:Y(j),stroke:'var(--o2)','stroke-width':1});
  e('line',{x1:0,y1:OY,x2:W,y2:OY,stroke:'var(--chu)','stroke-width':2});
  e('line',{x1:OX,y1:Y(BK),x2:OX,y2:Y(-BK),stroke:'var(--chu)','stroke-width':4});
  [1,-1].forEach(k=>{const q=loai>0?14:-14;e('path',{d:`M${OX-13},${Y(k*BK)+k*q}L${OX},${Y(k*BK)}L${OX+13},${Y(k*BK)+k*q}`,fill:'none',stroke:'var(--chu)','stroke-width':4})});
  [[-f,loai>0?'F':'F′'],[f,loai>0?'F′':'F']].forEach(([x,t])=>{e('circle',{cx:X(x),cy:OY,r:6,fill:do_});chu(X(x),OY+32*HE,t,do_)});chu(OX-18*HE,OY+30*HE,'O');
  // hai tia đặc biệt đi từ ngọn B
  const x2=50;tia(-d,h,0,h,xanh);mui(-d,h,0,h,xanh);const k1=-h/F;tia(0,h,x2,h+k1*x2,xanh);mui(0,h,x2,h+k1*x2,xanh,Math.min(.28,.8));
  const k2=-h/d;tia(-d,h,x2,k2*x2,do_);mui(-d,h,0,0,do_,.5);mui(0,0,x2,k2*x2,do_,.28);
  if(!A.voCuc&&!A.that){tia(0,h,A.dp,A.cao,xanh,1);if(A.cao>h)tia(-d,h,A.dp,A.cao,do_,1)}
  if(loai<0)tia(A.dp,A.cao,-f,0,xanh,1);
  nen(-d,h);chu(X(-d)-24*HE,Y(h)+8,'B');chu(X(-d),OY+tranh(X(-d),[X(-f)]),'A');
  const thay=!A.voCuc&&Math.abs(A.dp)<=50&&Math.abs(A.cao)<=29;
  if(thay){nen(A.dp,A.cao,A.that?1:.5);chu(X(A.dp)+26*HE,Y(A.cao)+(A.cao<0?10:4),'B′');chu(X(A.dp),OY+(A.cao<0?-12:tranh(X(A.dp),[X(-f),X(-d),OX])),'A′')}
  const m=e('g',{'data-k':'man',style:'cursor:ew-resize'});g=m;e('rect',{x:X(s)-22,y:Y(22),width:44,height:44*PX,fill:'transparent'});e('rect',{x:X(s)-4,y:Y(22),width:8,height:44*PX,fill:'var(--nhat)',opacity:.75});chu(X(s),Y(22)-10,'Màn','var(--nhat)',22);g=svg;
  const v=e('rect',{'data-k':'vat',x:X(-d)-36,y:Y(h)-14,width:72,height:h*PX+36,fill:'transparent',style:'cursor:ew-resize'});
  // số liệu
  of.textContent=f+' cm';const ti=d/f;dat.dat(Math.abs(ti-2)<.01?2:Math.abs(ti-1)<.01?1:ti>2?3:ti>1?1.5:.5);const r=(a,b)=>`<dt>${a}</dt><dd>${b}</dd>`;
  dl.innerHTML=r('Vật cách thấu kính',so(d)+' cm')+r('Ảnh cách thấu kính',A.voCuc?'ở rất xa':so(Math.abs(A.dp))+' cm')+r('Ảnh cao so với vật',A.voCuc?'không xác định':so(Math.abs(A.k),2)+' lần');
  const cv=A.voCuc?0:Math.abs(Math.abs(A.k)-1)<.005?'bằng vật':Math.abs(A.k)>1?'lớn hơn vật':'nhỏ hơn vật';
  ket.textContent=A.voCuc?'Vật đặt đúng tiêu điểm: chùm tia ló song song, ảnh ở rất xa, không hứng được trên màn.':`${A.that?'Ảnh thật':'Ảnh ảo'}, ${A.cungChieu?'cùng chiều':'ngược chiều'}, ${cv}. ${A.that?'Hứng được trên màn đặt đúng chỗ của ảnh.':'Không hứng được trên màn.'}`+(!A.voCuc&&A.that&&!thay?' Ảnh nằm ngoài khung vẽ.':'');
  dua.disabled=A.voCuc||!A.that||A.dp>48;man(A);
}
function man(A){ // hình trên màn: mỗi điểm của vật thành một vệt tròn, đường kính tỉ lệ |s−d′|/d′
  const c=mn.getContext('2d');c.filter='none';c.fillStyle='#10131c';c.fillRect(0,0,520,250);
  const that=!A.voCuc&&A.that,net=that&&Math.abs(s-A.dp)<=.5,nhoe=A.voCuc?BK*.5:Math.abs(1-s/A.dp)*BK*.5; // cm trên màn, lấy phần thấu kính lọt sáng cao 8 cm
  const tl=14,cao=h*s/d*tl,px=nhoe*tl; // ngọn nến qua quang tâm: cao trên màn = h.s/d
  if(px>110){const s0=c.createRadialGradient(260,125,10,260,125,230);s0.addColorStop(0,'#5a4a2c');s0.addColorStop(1,'#10131c');c.fillStyle=s0;c.fillRect(0,0,520,250)}
  else{c.filter=net?'none':`blur(${Math.max(1.5,px/2)}px)`;c.globalAlpha=net?1:Math.max(.35,1-px/150);const y0=Math.max(20,125-cao/2),r=Math.max(2,cao*.12);c.fillStyle='#d9d2ee';c.fillRect(260-r,y0,2*r,cao*.62);c.fillStyle='#ffab2e';c.beginPath();c.ellipse(260,y0+cao*.81,r*.9,cao*.18,0,0,7);c.fill();c.globalAlpha=1;c.filter='none'}
  mc.textContent=`Trên màn, cách thấu kính ${so(s)} cm: `+(net?'ảnh rõ nét, ngược chiều':that?'hình bị nhoè':'chỉ có vệt sáng, không có ảnh');
}
let nam=null;const vt=ev=>{const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return(p.matrixTransform(svg.getScreenCTM().inverse()).x-OX)/PX};
svg.addEventListener('pointerdown',ev=>{nam=ev.target.closest('[data-k]')?.dataset.k;if(nam)svg.setPointerCapture(ev.pointerId)});
svg.addEventListener('pointermove',ev=>{if(!nam)return;const x=vt(ev);if(nam==='vat')d=Math.min(45,Math.max(3,Math.round(-x*2)/2));else s=Math.min(48,Math.max(3,Math.round(x*2)/2));ve()});
svg.addEventListener('pointerup',()=>nam=null);
const cv=x=>()=>{d=x();ve()};
const dat=nhomNut('Đặt vật ở',[['3','Xa hơn 2f'],['2','Đúng 2f'],['1.5','Giữa f và 2f'],['1','Đúng f'],['0.5','Gần hơn f']],'3',v=>{d=Math.min(45,f*+v);ve()});
const nl=nhomNut('Thấu kính',[[1,'Hội tụ'],[-1,'Phân kì']],1,v=>{loai=+v;ve()});
const dua=tao('button',{onclick(){const A=anhThauKinh(loai*f,d,h);if(!A.voCuc&&A.that)s=Math.min(48,Math.round(A.dp*2)/2);ve()}},'Đưa màn tới chỗ ảnh thật');
bang.append(nl,dat,tao('label',{class:'keo'},'Tiêu cự f ',of,kf),dl,ket,
  dua,tao('div',{class:'ghi'},D.ghiChu));
canh.append(tao('div',{id:'soi'},mn,mc));ve();window.__dat=(l,ff,dd,ss)=>{loai=l;nl.dat(l);f=ff;d=dd;s=ss;kf.value=f;ve()};
