import{khung,nhomNut,tao,ct,duLieu,moSan}from'./chung.js';import{Z,lopVo,KHI_HIEM}from'./tinh.js';
const D=duLieu(),{canh,bang}=khung(D.tieuDe);const NS='http://www.w3.org/2000/svg';
const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 1000 640');canh.append(svg);
const e=(t,a,chu)=>{const x=document.createElementNS(NS,t);for(const k in a)x.setAttribute(k,a[k]);if(chu!=null)x.textContent=chu;svg.append(x);return x};
const BK=[46,88,128],NGOAI=v=>v.length===1?70:BK[v.length-1],rad=g=>g*Math.PI/180,tron=t=>t*t*(3-2*t);
const KHUNG={ion:'110 90 780 480',cht:'165 55 670 540'};
const MAUE=['var(--xanh)','var(--do)'];
const DAU=moSan(D.chat);let chat=D.chat[DAU],t=0,chay=0;
const ten=tao('div',{id:'ten'}),dl=tao('dl'),ket=tao('div',{class:'ket'}),keo=tao('input',{type:'range',min:0,max:100,value:0,'aria-label':'Tiến trình tạo liên kết',oninput(){cancelAnimationFrame(chay);t=keo.value/100;ve()}});
const dien=(k,x,y,m)=>e('circle',{cx:x,cy:y,r:8.5,fill:MAUE[m],stroke:'var(--giay)','stroke-width':2});
function hat(kh,x,y,phu){e('circle',{cx:x,cy:y,r:23,fill:'var(--muc)'});const a=e('text',{x,y:y+1,'text-anchor':'middle','dominant-baseline':'middle','font-size':19,'font-weight':800,style:'fill:var(--giay)'},kh);if(phu){const a=e('text',{x,y:y+phu.dy,'text-anchor':'middle','font-size':phu.co||34,'font-weight':800},phu.chu);if(phu.mu){const s=document.createElementNS(NS,'tspan');s.setAttribute('dy',-13);s.setAttribute('font-size',(phu.co||34)*.74);s.textContent=phu.mu;a.append(s)}}}
const vong=(x,y,r,mo=1,net='')=>e('circle',{cx:x,cy:y,r,fill:'none',stroke:'var(--nhat)','stroke-width':2,opacity:mo,'stroke-dasharray':net});
function trong(x,y,cau,m,xoay=0,lech8=0){cau.forEach((n,l)=>{vong(x,y,BK[l]);for(let i=0;i<n;i++){const g=rad(i*360/n-90+xoay+(n===8?lech8:0));dien(l,x+BK[l]*Math.cos(g),y+BK[l]*Math.sin(g),m)}})}
const mu=n=>(Math.abs(n)>1?Math.abs(n):'')+(n>0?'+':'−');
const TINH=location.hash.includes('tinh'),CX=TINH?46:30; // ảnh cho slide: hai nguyên tử gần nhau, chữ to
function ion(){
  const{cho,nhan,n}=chat,A=lopVo(Z[cho]),B=lopVo(Z[nhan]),s=tron(t),GAN=TINH?48:0,xa=285+GAN+(55-GAN*.5)*s,xb=715-GAN-(25-GAN*.5)*s,y=330,ra=BK[A.length-1],rb=BK[B.length-1];
  trong(xa,y,A.slice(0,-1),0);vong(xa,y,ra,1-s*.8,'6 7');trong(xb,y,B.slice(0,-1),1);vong(xb,y,rb);
  // 8 chỗ ở lớp ngoài của nguyên tử nhận; n chỗ trống quay về phía nguyên tử cho
  const trongCho=n===1?[4]:[3,5];for(let i=0;i<8;i++)if(!trongCho.includes(i))dien(0,xb+rb*Math.cos(rad(i*45)),y+rb*Math.sin(rad(i*45)),1);
  trongCho.forEach((c,i)=>{const g0=rad(n===1?0:(i===0?35:-35)),x0=xa+ra*Math.cos(g0),y0=y+ra*Math.sin(g0),x1=xb+rb*Math.cos(rad(c*45)),y1=y+rb*Math.sin(rad(c*45));dien(0,x0+(x1-x0)*s,y0+(y1-y0)*s-(n===1?70:(i?80:-80))*Math.sin(Math.PI*s),0)});
  const xong=t>.98;hat(cho,xa,y,{dy:-148,co:TINH&&50,chu:cho,mu:xong&&mu(n)});hat(nhan,xb,y,{dy:-148,co:TINH&&50,chu:nhan,mu:xong&&mu(-n)});
  const a=xong?A.slice(0,-1):A,b=xong?[...B.slice(0,-1),B.at(-1)+n]:B,tg=v=>v.reduce((p,q)=>p+q,0);
  e('text',{x:xa,y:y+(TINH?186:172),'text-anchor':'middle','font-size':CX,'font-weight':TINH?700:400},a.join(', '));e('text',{x:xb,y:y+(TINH?186:172),'text-anchor':'middle','font-size':CX,'font-weight':TINH?700:400},b.join(', '));
  dl.innerHTML=`<dt>Lớp vỏ của ${cho}</dt><dd>${a.join(', ')}</dd><dt>Lớp vỏ của ${nhan}</dt><dd>${b.join(', ')}</dd><dt>Số electron chuyển sang</dt><dd>${xong?n:0}</dd>`;
  ket.textContent=xong?`${cho} cho ${n} electron, còn vỏ giống ${KHI_HIEM[tg(a)]}. ${nhan} nhận ${n} electron, có vỏ giống ${KHI_HIEM[tg(b)]}. Hai ion trái dấu hút nhau tạo liên kết ion.`:`${cho} có ${A.at(-1)} electron lớp ngoài cùng, ${nhan} có ${B.at(-1)}. Làm thế nào để cả hai có lớp vỏ bền như khí hiếm?`;
}
function chtri(){
  const s=tron(t),T=chat.tam,cx=chat.lech?chat.lech[0]:500,cy=chat.lech?.[1]??330,vT=lopVo(Z[T.e]),rT=NGOAI(vT);
  const dsN=chat.ngoai.map(o=>{const v=lopVo(Z[o.e]),r=NGOAI(v),gan=rT+r-(o.bac>1?52:46),kc=gan+(1-s)*95;return{...o,v,r,kc,x:cx+kc*Math.cos(rad(o.goc)),y:cy+kc*Math.sin(rad(o.goc))}});
  trong(cx,cy,vT.slice(0,-1),0,T.xoay,22.5);vong(cx,cy,rT);dsN.forEach(o=>{trong(o.x,o.y,o.v.slice(0,-1),1,0,22.5);vong(o.x,o.y,o.r)});
  const cap=(x,y,r,g,m)=>[-1,1].forEach(k=>dien(0,x+r*Math.cos(rad(g)+k*11/r),y+r*Math.sin(rad(g)+k*11/r),m));
  T.rieng.forEach(g=>cap(cx,cy,rT,g,0));
  dsN.forEach(o=>{o.rieng.forEach(g=>cap(o.x,o.y,o.r,o.goc+g,1));const u=[Math.cos(rad(o.goc)),Math.sin(rad(o.goc))],w=[-u[1],u[0]];
    for(let i=0;i<o.bac;i++){const l=(i-(o.bac-1)/2)*25,md=rT-(rT+o.r-o.kc)/2;
      const aT=Math.asin(l/rT),aN=Math.asin(l/o.r);
      const p0=[cx+rT*Math.cos(rad(o.goc)+aT),cy+rT*Math.sin(rad(o.goc)+aT)],q0=[o.x-o.r*(u[0]*Math.cos(aN)-w[0]*Math.sin(aN)),o.y-o.r*(u[1]*Math.cos(aN)-w[1]*Math.sin(aN))];
      const f=k=>[cx+md*u[0]+l*w[0]+k*9.5*u[0],cy+md*u[1]+l*w[1]+k*9.5*u[1]],p1=f(-1),q1=f(1);
      dien(0,p0[0]+(p1[0]-p0[0])*s,p0[1]+(p1[1]-p0[1])*s,0);dien(0,q0[0]+(q1[0]-q0[0])*s,q0[1]+(q1[1]-q0[1])*s,1)}});
  hat(T.e,cx,cy);dsN.forEach(o=>hat(o.e,o.x,o.y));
  const xong=t>.98,bacT=chat.ngoai.reduce((p,o)=>p+o.bac,0),ngT=T.rieng.length*2+bacT*(xong?2:1),o=dsN[0],ngN=o.rieng.length*2+o.bac*(xong?2:1),tong=(v,n)=>v.slice(0,-1).reduce((p,q)=>p+q,0)+n;
  const cung=T.e===o.e;
  dl.innerHTML=`<dt>Electron lớp ngoài của ${T.e}</dt><dd>${ngT}</dd>`+(cung?'':`<dt>Electron lớp ngoài của ${o.e}</dt><dd>${ngN}</dd>`)+`<dt>Số cặp electron dùng chung</dt><dd>${xong?bacT:0}</dd>`;
  ket.textContent=xong?`Mỗi electron dùng chung được tính cho cả hai nguyên tử. `+(cung?`Mỗi nguyên tử ${T.e} có vỏ giống ${KHI_HIEM[tong(vT,ngT)]}.`:`${T.e} có vỏ giống ${KHI_HIEM[tong(vT,ngT)]}, mỗi nguyên tử ${o.e} có vỏ giống ${KHI_HIEM[tong(o.v,ngN)]}.`):`Mỗi nguyên tử còn thiếu bao nhiêu electron để có lớp vỏ giống khí hiếm?`;
}
function ve(){svg.replaceChildren();svg.setAttribute('viewBox',KHUNG[chat.loai]);chat.loai==='ion'?ion():chtri();ten.innerHTML=ct(chat.ct)+`<small>${chat.ten} · ${chat.loai==='ion'?'liên kết ion':'liên kết cộng hoá trị'}</small>`}
function phat(){cancelAnimationFrame(chay);let t0;const b=n=>{t0??=n;t=Math.min(1,(n-t0)/2600);keo.value=t*100;ve();if(t<1)chay=requestAnimationFrame(b)};chay=requestAnimationFrame(b)}
const nut=l=>D.chat.map((c,i)=>[i,ct(c.ct),c]).filter(c=>c[2].loai===l).map(c=>[c[0],c[1]]);
const doi=v=>{cancelAnimationFrame(chay);chat=D.chat[+v];t=0;keo.value=0;n1.dat(v);n2.dat(v);ve()};
const n1=nhomNut('Liên kết ion',nut('ion'),DAU,doi),n2=nhomNut('Liên kết cộng hoá trị',nut('cht'),DAU,doi);
bang.append(n1,n2,ten,tao('div',{},tao('label',{class:'keo'},'Kéo để liên kết hình thành',keo),tao('div',{class:'nut'},tao('button',{onclick:phat},'Chạy từ đầu'))),dl,ket,tao('div',{class:'ghi'},D.ghiChu));ve();
window.__dat=(i,x)=>{doi(i);t=x;keo.value=x*100;ve()};
