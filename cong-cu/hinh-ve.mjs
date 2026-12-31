// Dụng cụ thí nghiệm vẽ sẵn và màu thang pH, dùng cho slide (cong-cu/lam-slide.mjs).
// Mỗi hàm trả về {w, h, dung, ve}: cỡ theo đơn vị riêng, đứng được trên bàn hay không, và các nét vẽ.
// Nét: {d:"M..L..C..Z"} đường khép hoặc hở, {tron:[x,y,r]}, {chu,x,y,co}. Thuộc tính: nen, vien, manh (nét mảnh).
const V={vien:'chu'},NHE={vien:'nhat',manh:true},hcn=(x,y,w,h,o)=>({d:`M${x} ${y} L${x+w} ${y} L${x+w} ${y+h} L${x} ${y+h} Z`,...o}),vach=(x1,x2,ys)=>ys.map(y=>({d:`M${x1} ${y} L${x2} ${y}`,...NHE}));
const L=o=>Math.min(1,Math.max(0,o.luong??.6)),M=o=>o.mau||'A9D3F0',khong=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const giay=(goc,tip)=>({w:26,h:104,ve:[hcn(2,2,22,62,{nen:goc}),hcn(2,62,22,40,{nen:tip||goc}),hcn(2,2,22,100,V)]});
export const DUNG_CU={
 'coc':o=>{const y=110-L(o)*92;return{w:104,h:116,dung:true,ve:[...(L(o)?[{d:`M10 ${y} L94 ${y} L94 102 C94 108 90 112 84 112 L20 112 C14 112 10 108 10 102 Z`,nen:M(o)},{d:`M10 ${y} L94 ${y}`,...NHE}]:[]),...vach(74,87,[34,53,72,91]),{d:'M2 3 L10 13 L10 102 C10 108 14 112 20 112 L84 112 C90 112 94 108 94 102 L94 9 C94 5 97 3 101 3',...V}]}},
 'binh-tam-giac':o=>{const y=134-L(o)*84,a=y>120?7:38-(y-44)*31/76;return{w:104,h:138,dung:true,ve:[...(L(o)?[{d:`M${a} ${y} L${104-a} ${y} L97 120 C100 128 96 134 88 134 L16 134 C8 134 4 128 7 120 Z`,nen:M(o)},{d:`M${a} ${y} L${104-a} ${y}`,...NHE}]:[]),{d:'M32 4 C36 4 38 6 38 10 L38 44 L7 120 C4 128 8 134 16 134 L88 134 C96 134 100 128 97 120 L66 44 L66 10 C66 6 68 4 72 4',...V}]}},
 'ong-nghiem':o=>{const y=Math.min(131,146-L(o)*122);return{w:36,h:150,ve:[...(L(o)?[{d:`M7 ${y} L29 ${y} L29 132 C29 140 24 146 18 146 C12 146 7 140 7 132 Z`,nen:M(o)},{d:`M7 ${y} L29 ${y}`,...NHE}]:[]),{d:'M1 3 C5 3 7 5 7 9 L7 132 C7 140 12 146 18 146 C24 146 29 140 29 132 L29 9 C29 5 31 3 35 3',...V}]}},
 'ong-dong':o=>{const y=176-L(o)*150;return{w:64,h:194,dung:true,ve:[...(L(o)?[hcn(18,y,28,176-y,{nen:M(o)}),{d:`M18 ${y} L46 ${y}`,...NHE}]:[]),...khong(10,i=>({d:`M46 ${161-i*15} L${i%5===4?31:37} ${161-i*15}`,...NHE})),{d:'M11 3 L18 11 L18 177 L46 177 L46 8 C46 5 48 3 51 3',...V},{d:'M12 177 L52 177 L60 190 L4 190 Z',nen:'trang',...V}]}},
 'den-con':o=>({w:100,h:138,dung:true,ve:[...(o.chay===false?[]:[{d:'M50 3 C62 22 68 32 68 43 C68 54 60 60 50 60 C40 60 32 54 32 43 C32 32 38 22 50 3 Z',nen:'F28C28'},{d:'M50 26 C56 36 59 41 59 47 C59 54 55 58 50 58 C45 58 41 54 41 47 C41 41 44 36 50 26 Z',nen:'FFD84D'}]),hcn(46,54,8,20,{nen:'trang',...V}),{d:'M9 110 L91 110 C92 124 86 134 78 134 L22 134 C14 134 8 124 9 110 Z',nen:o.mau||'D6E6F5'},{d:'M38 82 C20 86 8 98 8 112 C8 125 14 134 22 134 L78 134 C86 134 92 125 92 112 C92 98 80 86 62 82 Z',...V},hcn(37,72,26,11,{nen:'nhat',...V})]}),
 'nhiet-ke':o=>({w:28,h:210,ve:[{d:'M7 12 C7 6 10 3 14 3 C18 3 21 6 21 12 L21 183 C25 186 27 190 27 195 C27 202 21 208 14 208 C7 208 1 202 1 195 C1 190 3 186 7 183 Z',nen:'trang',...V},...khong(10,i=>({d:`M21 ${172-i*16} L${i%5===4?15.5:17.5} ${172-i*16}`,...NHE})),hcn(11.5,178-L(o)*158,5,14+L(o)*158,{nen:'do'}),{tron:[14,195,8],nen:'do'}]}),
 'giay-quy':o=>giay('B9A3D6',o.mau),
 'giay-chi-thi':o=>giay('F2D66B',o.mau),
 'nam-cham':()=>({w:180,h:48,ve:[hcn(2,2,88,44,{nen:'do'}),hcn(90,2,88,44,{nen:'xanh'}),hcn(2,2,176,44,V),{chu:'N',x:46,y:24,co:30},{chu:'S',x:134,y:24,co:30}]}),
 'luc-ke':o=>{const p=52+L(o)*104;return{w:52,h:222,ve:[{tron:[26,10,7],...V},hcn(16,17,20,9,{nen:'nhat',...V}),hcn(9,26,34,146,{nen:'trang',...V}),...khong(9,i=>({d:`M43 ${52+i*13} L${i%4?36:32} ${52+i*13}`,...NHE})),{d:'M26 26 '+khong(9,i=>`L${i===8?26:i%2?20:32} ${30+(p-34)*(i+1)/9}`).join(' '),vien:'nhat'},{d:`M26 ${p} L26 192 L26 200 C26 212 40 212 40 201`,...V},{d:`M13 ${p} L39 ${p}`,vien:'do'}]}},
 'bong-den':o=>({w:80,h:122,ve:[{d:'M25 86 C25 74 5 66 5 41 C5 19 21 4 40 4 C59 4 75 19 75 41 C75 66 55 74 55 86 Z',nen:o.sang?'FFDC5E':'trang',...V},{d:'M32 86 L32 54 L36 46 L40 54 L44 46 L48 54 L48 86',vien:o.sang?'do':'nhat'},hcn(25,86,30,20,{nen:'C9CDD6',...V}),{d:'M25 96 L55 96',...NHE},{d:'M33 106 L47 106 L43 116 L37 116 Z',nen:'chu'}]}),
 'pin':()=>({w:150,h:58,ve:[hcn(4,4,92,50,{nen:'chu'}),hcn(96,4,40,50,{nen:'vang'}),hcn(136,19,10,20,{nen:'nhat'}),{chu:'−',x:24,y:29,co:34},{chu:'+',x:116,y:29,co:34}]})
};
// Màu gần giống giấy chỉ thị vạn năng; mỗi hãng in lệch nhau một ít.
export const MAU_PH=['D4202A','E23B2C','EC5A28','F27C22','F79F1F','F9C81E','C9D42F','5DB645','2FA36B','1E9290','2378B0','2F5DA8','3F4699','4B3488','4A2272'];
export const net=d=>d.match(/[MLCZ][^MLCZ]*/g).map(s=>[s[0],...(s.slice(1).trim()?s.slice(1).trim().split(/[\s,]+/).map(Number):[])]);
