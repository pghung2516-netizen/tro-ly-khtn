// Đồ nghề cho mô hình tự viết (dong-goi.mjs rieng). Mẫu dùng: mach-dien.js
import{$,tao,khung,nhomNut,congTac,mau}from'./chung.js';import{so}from'./tinh.js';
const NS='http://www.w3.org/2000/svg';
function keo(ten,o,khi){const ra=tao('output'),i=tao('input',{type:'range',min:o.tu,max:o.den,step:o.buoc,value:o.giaTri,'aria-label':ten,oninput(){hien();khi(+i.value)}}),hien=()=>{ra.textContent=so(+i.value,3)+(o.donVi?' '+o.donVi:'')};hien();const e=tao('label',{class:'keo'});e.append(ten+' ',ra,i);e.dat=v=>{i.value=v;hien()};return e}
function vungVe(canh,rong,cao){const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${rong} ${cao}`);canh.append(svg);let g=svg;const e=(t,a={},chu)=>{const x=document.createElementNS(NS,t);for(const k in a)x.setAttribute(k,a[k]);if(chu!=null)x.textContent=chu;g.append(x);return x};
  return{svg,e,xoa(){svg.replaceChildren();g=svg},nhom(a,ve){const cu=g,n=e('g',a);g=n;ve();g=cu;return n},
    chu:(x,y,t,o={})=>e('text',{x,y,'text-anchor':o.can||'middle','dominant-baseline':'central','font-size':o.co||30,'font-weight':800,class:o.dapAn?'dap-an':'',style:`fill:${o.mau||'var(--chu)'}`},t)}}
function ketQua(){const dl=tao('dl'),ket=tao('div',{class:'ket'});return{dl,ket,dat(hang,cau){dl.innerHTML=hang.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');ket.innerHTML=cau}}}
addEventListener('error',e=>{const p=tao('p',{style:'position:fixed;inset:auto 0 0 0;margin:0;padding:1rem;background:#c8202f;color:#fff;z-index:99'});p.textContent='Mô hình bị lỗi, cô chụp dòng này gửi lại cho Codex: '+e.message;document.body.append(p)});
Object.assign(window,{$,tao,khung,nhomNut,congTac,mau,so,keo,vungVe,ketQua});
