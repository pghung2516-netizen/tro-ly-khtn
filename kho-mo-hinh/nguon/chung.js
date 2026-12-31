// Khung chung: tiêu đề, nền sáng/tối, che đáp án để hỏi lớp, toàn màn hình.
export const $=(s,c=document)=>c.querySelector(s);
export function tao(tag,thuoc={},...con){const e=document.createElement(tag);for(const[k,v]of Object.entries(thuoc)){if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;else e.setAttribute(k,v)}e.append(...con);return e}
export const mau=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
export function khung(tieuDe,khiDoiNen=()=>{}){
  document.title=tieuDe;
  const san=$('#san');
  const nen=tao('button',{onclick(){const t=document.documentElement;const toi=t.dataset.nen!=='toi';t.dataset.nen=toi?'toi':'sang';nen.textContent=toi?'Nền sáng':'Nền tối';khiDoiNen()}},'Nền tối');
  const che=tao('button',{'aria-pressed':'false',onclick(){const c=san.classList.toggle('che');che.textContent=c?'Hiện đáp án':'Che đáp án';che.setAttribute('aria-pressed',c)}},'Che đáp án');
  const to=tao('button',{onclick(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}},'Toàn màn hình');
  document.addEventListener('fullscreenchange',()=>{to.textContent=document.fullscreenElement?'Thu nhỏ':'Toàn màn hình'});
  // Nằm trong slide web: chuyển phím lật slide và bút bấm (PageUp, PageDown) ra ngoài, không thì slide bị kẹt.
  if(parent!==window)addEventListener('keydown',e=>{const keo=e.target.matches?.('input[type=range]');if(['PageUp','PageDown'].includes(e.key)||(!keo&&['ArrowLeft','ArrowRight'].includes(e.key))){e.preventDefault();parent.postMessage({phimSlide:e.key},'*')}},true);
  const canh=tao('section',{id:'canh'}),bang=tao('aside');
  san.append(tao('header',{},tao('h1',{},tieuDe),che,nen,to),canh,bang);
  return{san,canh,bang};
}
export function nhomNut(ten,ds,chon,khi){
  const o=tao('div',{class:'nut',role:'group','aria-label':ten});
  const ve=()=>[...o.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(chon)));
  ds.forEach(([v,chu])=>o.append(tao('button',{'data-v':v,html:chu,onclick(){chon=String(v);ve();khi(v)}})));ve();
  const e=tao('div',{},tao('h2',{},ten),o);e.dat=v=>{chon=String(v);ve()};return e;
}
export function congTac(chu,bat,khi){const b=tao('button',{'aria-pressed':bat,onclick(){bat=!bat;b.setAttribute('aria-pressed',bat);khi(bat)}},chu);return b}
export const ct=s=>s.replace(/(\D)(\d+)/g,'$1<sub>$2</sub>');
export const duLieu=()=>JSON.parse($('#du-lieu').textContent);
// mở sẵn một chất: "mo":"H2O" trong dữ liệu (file riêng) hoặc #mo=H2O (đặt trong slide)
export const moSan=ds=>{const c=new URLSearchParams(location.hash.slice(1)).get('mo')||duLieu().mo;return Math.max(0,ds.findIndex(m=>m.ct===c))};
