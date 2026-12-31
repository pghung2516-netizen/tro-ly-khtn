// Phần tính toán thuần, không đụng giao diện. cong-cu/kiem.mjs dùng lại để kiểm bằng cách thứ hai.
// Nguyên tử khối làm tròn theo cách dùng ở THCS.
export const NTK={H:1,He:4,Li:7,C:12,N:14,O:16,F:19,Ne:20,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,Ar:40,K:39,Ca:40,Mn:55,Fe:56,Cu:64,Zn:65,Br:80,Ag:108,I:127,Ba:137,Hg:201,Pb:207};
export const Z={H:1,He:2,Li:3,Be:4,B:5,C:6,N:7,O:8,F:9,Ne:10,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,Ar:18,K:19,Ca:20};
export function lopVo(z){const r=[];for(const m of [2,8,8,2]){if(z<=0)break;r.push(Math.min(m,z));z-=m}return r}
export const KHI_HIEM={2:'He',10:'Ne',18:'Ar'};
export const so=(x,n=1)=>Number(x.toFixed(n)).toString().replace('.',',').replace('-','−');
// Thấu kính mỏng. f>0 hội tụ, f<0 phân kì. dp>0 ảnh thật, dp<0 ảnh ảo.
export function anhThauKinh(f,d,h){
  if(Math.abs(d-f)<1e-9)return{voCuc:true};
  const dp=d*f/(d-f),k=-dp/d;
  return{dp,k,cao:h*k,that:dp>0,cungChieu:k>0};
}
