import*as T from'three';import{OrbitControls}from'three/examples/jsm/controls/OrbitControls.js';
export{T};
export const MAU={H:0xf4f4f0,C:0x3b3b40,N:0x2f55d4,O:0xd8262c,Cl:0x2fa84a,Na:0x8f55d0,Mg:0x5f9a3a,S:0xe0b820,P:0xe07a1f,F:0x66c060,Ca:0x4d8f5a,K:0x7a45c0,Fe:0xc05a2a,Cu:0xb8703a,Br:0x8c2f22,I:0x6a2f9a};
export const VDW={H:1.2,C:1.7,N:1.55,O:1.52,F:1.47,Cl:1.75,S:1.8,P:1.8,Br:1.85,I:1.98};
export function sanKhau(canh){
  const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(Math.min(devicePixelRatio,2));canh.append(r.domElement);
  const s=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,500);
  s.add(new T.HemisphereLight(0xffffff,0xb8b4c8,2.1));const d=new T.DirectionalLight(0xffffff,2.2);d.position.set(4,7,8);cam.add(d);s.add(cam);
  const dk=new OrbitControls(cam,r.domElement);dk.enableDamping=true;dk.enablePan=false;dk.autoRotate=!matchMedia('(prefers-reduced-motion:reduce)').matches&&!location.hash.includes('tinh');dk.autoRotateSpeed=1.1;
  dk.addEventListener('start',()=>dk.autoRotate=false);
  const nhom=new T.Group();s.add(nhom);const lop=[],cau=[];
  const nhan=(v,chu,cls='',che=false)=>{const e=document.createElement('div');e.className='nhan '+cls;e.innerHTML=chu;canh.append(e);lop.push({v,e,che});return e};
  const xoa=()=>{nhom.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});nhom.clear();cau.length=0;lop.splice(0).forEach(l=>l.e.remove())};
  const co=()=>{const w=canh.clientWidth,h=canh.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(co).observe(canh);co();
  const p=new T.Vector3(),tia=new T.Vector3(),toi=new T.Vector3();
  // kí hiệu nằm sau quả cầu khác thì ẩn đi, không để hiện xuyên qua
  const biChe=v=>{tia.copy(v).sub(cam.position);const L=tia.length();tia.divideScalar(L);return cau.some(c=>{if(c.v.distanceTo(v)<1e-6)return false;toi.copy(c.v).sub(cam.position);const k=toi.dot(tia);return k>0&&k<L&&Math.sqrt(Math.max(0,toi.lengthSq()-k*k))<c.R*.97})};
  r.setAnimationLoop(()=>{dk.update();r.render(s,cam);const w=canh.clientWidth,h=canh.clientHeight;for(const l of lop){if(l.che)l.e.style.visibility=biChe(l.v)?'hidden':'';p.copy(l.v).project(cam);l.e.style.left=(p.x+1)/2*w+'px';l.e.style.top=(1-p.y)/2*h+'px'}});
  const qua=(R,mau,v,mo=1)=>{const m=new T.Mesh(new T.SphereGeometry(R,48,32),new T.MeshStandardMaterial({color:mau,roughness:.42,metalness:.02,transparent:mo<1,opacity:mo}));m.position.copy(v);nhom.add(m);if(mo===1)cau.push({v:m.position,R});return m};
  const que=(a,b,R,mau)=>{const v=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(R,R,v.length(),24),new T.MeshStandardMaterial({color:mau,roughness:.5}));m.position.copy(a).addScaledVector(v,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());nhom.add(m);return m};
  const nhin=(R,huong=[.35,.3,1])=>{const k=Math.min(1,cam.aspect);cam.position.set(...huong).normalize().multiplyScalar(R/Math.sin(T.MathUtils.degToRad(16))/k);dk.minDistance=R*1.4;dk.maxDistance=R*9;dk.target.set(0,0,0);dk.update()};
  return{T,r,s,cam,dk,nhom,nhan,xoa,qua,que,nhin};
}
