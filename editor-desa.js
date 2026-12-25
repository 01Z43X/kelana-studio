/* Editor Studio untuk game "Dunia Fantasy Kelana" (mode Edit Desa).
   Disambung ke definisi JENIS milik game oleh main.js. */
const MODEL_BARU={
 rumahBiru:['Rumah Biru',()=>house(0,0,5,0x3f6f8f,1),6.8,5.6,4.4],
 rumahMerah:['Rumah Merah',()=>house(0,0,5,0xa8433f,2),6,5.6,4.4],
 rumahUngu:['Rumah Ungu',()=>house(0,0,6,0x7a5a9a,3),6.6,6.6,4.4],
 menara:['Menara',()=>tower(0,0),7.6,2.8,2.8],
 pohon:['Pohon',()=>tree(0,0,1),4.6,2.6,2.6],
 semak:['Semak',()=>semakAsli(0,0),.9,1.2,1.2]};
Object.assign(JENIS,MODEL_BARU);
let daftar=[],pilih=null,aktif=false,mode='geser',snap=true,mesh=null,daun=[],tarik=null,riwayat=[],panahAktif=[],urut=0;
const kam={x:2,z:2,d:30,p:.62};
const lengkap=l=>(Array.isArray(l)?l:[]).filter(o=>o&&(JENIS[o.j]||o.j==='block')&&[o.x,o.y,o.z,o.r].every(Number.isFinite)).map(o=>{const[, ,h,w,d]=JENIS[o.j]||[];return{...o,id:o.id??'d'+Date.now().toString(36)+urut++,n:o.n||JENIS[o.j]?.[0]||'Part',w:o.w||w||1,h:o.h||h||1,d:o.d||d||.3}});
const benih={rumahBiru:11,rumahMerah:12,rumahUngu:13,menara:14,pohon:15,semak:16};
/* semua objek tambahan digabung: satu mesh + kartu daun */
function bangun(){const V0=BV,I0=BI,S0=seed,n=[cards.length,solid.length,RUMAH.length,LIT.length,trunks.length,POHON.length];BV=[];BI=[];const K=[];
 for(const o of daftar){if(o.hilang)continue;const a=BV.length,c0=cards.length,t0=trunks.length;seed=1000+(benih[o.j]||1);
  if(o.j==='block'){if(!(o.tr>=1))soft(0,0,0,o.w,o.h,o.d,parseInt(String(o.c||'#a3a2a5').slice(1),16),{Wood:8,Slate:2,Cobblestone:40}[o.mat]||0,.03)}else{JENIS[o.j][1]();for(const t of trunks.splice(t0))pipe(t.path,t.r,t.col,t.code,t.S)}
  const c=Math.cos(o.r),s=Math.sin(o.r);
  for(let i=a;i<BV.length;i+=10){const x=BV[i],z=BV[i+2],nx=BV[i+3],nz=BV[i+5];BV[i]=o.x+x*c+z*s;BV[i+1]+=o.y;BV[i+2]=o.z-x*s+z*c;BV[i+3]=nx*c+nz*s;BV[i+5]=-nx*s+nz*c}
  for(const k=cards.splice(c0);k.length;){const q=k.splice(0,10),x=q[0],z=q[2];q[0]=o.x+x*c+z*s;q[1]+=o.y;q[2]=o.z-x*s+z*c;q[5]+=o.r;K.push(...q)}}
 /* model game mendaftarkan tabrakan dan lampu di titik asal: batalkan */
 cards.length=n[0];solid.length=n[1];RUMAH.length=n[2];LIT.length=n[3];trunks.length=n[4];POHON.length=n[5];seed=S0;
 const rata={12:130,2:120,6:122,8:124,4:126,80:128};for(let i=9;i<BV.length;i+=10)BV[i]=rata[BV[i]]??BV[i];
 if(mesh){village.m.splice(village.m.indexOf(mesh),1);gl.deleteVertexArray(mesh.va);gl.deleteBuffer(mesh.vb);gl.deleteBuffer(mesh.ib);mesh=null}
 if(BI.length){const va=mk(),vb=buf(BV,[[0,3,0],[1,3,3],[2,4,6]],10,0),ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(BI),gl.STATIC_DRAW);mesh={va,vb,ib,n:BI.length};village.m.push(mesh)}
 for(const k of daun){const i=village.l.indexOf(k);if(i>=0)village.l.splice(i,1);gl.deleteVertexArray(k.va)}
 gl.bindVertexArray(null);daun=K.length?instans(quad,[[0,3,0]],3,K,10,inst,rKartu):[];village.l.push(...daun);
 gl.bindVertexArray(null);BV=V0;BI=I0}
const catat=()=>{riwayat.push(JSON.stringify(daftar));if(riwayat.length>30)riwayat.shift()};
const kirim=()=>{bangun();window.studio?.onEditor?.(daftar)};
const cari=()=>daftar.find(o=>o.id===pilih);
const pilihObjek=id=>{pilih=id;window.studio?.onPilihObjek?.(id)};
const st=document.createElement('style');st.textContent='#edesa{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:900;touch-action:none}body>:not(#c):not(.ks){display:none!important}';
const lap=document.createElement('canvas');lap.id='edesa';lap.className='ks';const g=lap.getContext('2d');
const layar=(x,y,z)=>{const m=window.VPE;if(!m)return null;const h=[0,1,3].map(r=>m[r]*x+m[4+r]*y+m[8+r]*z+m[12+r]),b=cv.getBoundingClientRect();return h[2]>0?[b.left+(h[0]/h[2]*.5+.5)*b.width,b.top+(.5-h[1]/h[2]*.5)*b.height]:null};
const kotak=o=>{const C=Math.abs(Math.cos(o.r)),S=Math.abs(Math.sin(o.r)),x=(C*o.w+S*o.d)/2,z=(S*o.w+C*o.d)/2;return[[o.x-x,o.y,o.z-z],[o.x+x,o.y+o.h,o.z+z]]};
function garisKotak(o){const[a,b]=kotak(o),t=Array.from({length:8},(_,i)=>layar(i&1?b[0]:a[0],i&2?b[1]:a[1],i&4?b[2]:a[2]));g.strokeStyle='#29a3e0';g.lineWidth=2;g.beginPath();
 for(let i=0;i<8;i++)for(const k of[1,2,4])if(!(i&k)&&t[i]&&t[i|k]){g.moveTo(...t[i]);g.lineTo(...t[i|k])}g.stroke()}
function gambarPanah(o){panahAktif=[];const[lo,hi]=kotak(o),c=lo.map((v,i)=>(v+hi[i])/2),p0=layar(...c);if(!p0)return;g.lineCap='round';
 ['x','y','z'].forEach((k,i)=>{const satu=[...c];satu[i]+=1;const p1=layar(...satu);if(!p1)return;
  for(const s of[-1,1]){const pk=[...c],uj=[...c];pk[i]=s>0?hi[i]:lo[i];uj[i]=pk[i]+s*kam.d*.09;const a=layar(...pk),b=layar(...uj);if(!a||!b)continue;
   const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);if(!(n>4))continue;const ux=dx/n,uy=dy/n,kp=Math.min(22,n*.45),bx=b[0]-ux*kp,by=b[1]-uy*kp;
   g.strokeStyle=g.fillStyle=['#d40f0f','#0fb50f','#1a1ad0'][i];g.lineWidth=tarik?.k===k&&tarik.s===s?8:5;
   g.beginPath();g.moveTo(...a);g.lineTo(bx,by);g.stroke();g.beginPath();g.moveTo(...b);g.lineTo(bx-uy*kp*.45,by+ux*kp*.45);g.lineTo(bx+uy*kp*.45,by-ux*kp*.45);g.closePath();g.fill();
   panahAktif.push({k,s,a,b,vx:p1[0]-p0[0],vy:p1[1]-p0[1]})}})}
function cincinPutar(o){const y=o.y+o.h/2,R=Math.max(o.w,o.d)/2+.8;return Array.from({length:41},(_,i)=>{const t=i/40*6.2832;return layar(o.x+Math.cos(t)*R,y,o.z+Math.sin(t)*R)}).filter(Boolean)}
const jarak=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)};
lap.onpointerdown=e=>{const p=[e.clientX,e.clientY],o=cari();lap.setPointerCapture(e.pointerId);tarik=null;
 if(o&&!o.kunci&&e.button===0){
  if(mode==='geser'){let best=24;for(const q of panahAktif){const d=jarak(p,q.a,q.b);if(d<best){best=d;tarik={...q,p,o:{...o}}}}}
  else if(mode==='putar'||mode==='skala'){const r=cincinPutar(o);if(r.some((q,i)=>i&&jarak(p,r[i-1],q)<24))tarik={k:mode,p,o:{...o}}}
  if(tarik){catat();return}}
 tarik={k:'kamera',p,geser:e.button===2,awal:p,o:{...kam,ty:CAM.ty}}};
lap.onpointermove=e=>{if(!tarik)return;const{k,p,o}=tarik,dx=e.clientX-p[0],dy=e.clientY-p[1];
 if(k==='kamera'){if(tarik.geser){const s=kam.d*.0016,c=Math.cos(CAM.yaw),n=Math.sin(CAM.yaw);kam.x=o.x-(dx*c+dy*n)*s;kam.z=o.z-(-dx*n+dy*c)*s}
  else{CAM.ty=o.ty-dx*.006;kam.p=Math.max(.2,Math.min(1.3,o.p+dy*.005))}return}
 const q=cari();if(!q)return;
 if(k==='putar'){const r=o.r+dx*.012;q.r=snap?Math.round(r/(Math.PI/12))*(Math.PI/12):r}
 else if(k==='skala'){const f=Math.max(.3,1-dy*.008);if(q.j==='block')for(const a of['w','h','d'])q[a]=Math.max(.2,+(o[a]*f).toFixed(1))}
 else{let d=(dx*tarik.vx+dy*tarik.vy)/(tarik.vx**2+tarik.vy**2||1);if(snap)d=Math.round(d*4)/4;q[k]=k==='y'?Math.max(0,Math.min(12,o.y+d)):o[k]+d}
 bangun()};
lap.onpointerup=lap.onpointercancel=e=>{const t=tarik;tarik=null;if(!t)return;
 if(t.k!=='kamera'){kirim();return}
 if(t.geser||Math.hypot(e.clientX-t.awal[0],e.clientY-t.awal[1])>5)return;
 let best=60,hasil=null;for(const o of daftar){const q=layar(o.x,o.y+o.h/2,o.z);if(!q)continue;const d=Math.hypot(q[0]-e.clientX,q[1]-e.clientY);if(d<best){best=d;hasil=o.id}}pilihObjek(hasil)};
lap.oncontextmenu=e=>e.preventDefault();
lap.onwheel=e=>{e.preventDefault();kam.d=Math.max(8,Math.min(60,kam.d*(e.deltaY>0?1.1:.9)))};
(function gambar(){requestAnimationFrame(gambar);if(!aktif)return;window.SINE=kam;
 if(lap.width!==innerWidth||lap.height!==innerHeight){lap.width=innerWidth;lap.height=innerHeight}g.clearRect(0,0,lap.width,lap.height);
 const o=cari();if(!o){panahAktif=[];return}garisKotak(o);
 if(mode==='geser')gambarPanah(o);else{panahAktif=[];const r=cincinPutar(o);g.strokeStyle='#ffd83d';g.lineWidth=5;g.beginPath();r.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}})();
/* lewati layar judul lewat tombol Mulai miliknya (setelah selesai memuat), tanpa cerita dan musik;
   menghapus elemennya langsung membuat error dan menyisakan penahan keyboard */
function hapusJudul(){if(window.KELANA_PUBLISH)return;const o=document.querySelector('#intro');if(!o)return;o.style.display='none';
 (function tunggu(){const b=document.getElementById('mulai');if(!b)return;if(b.hidden)return setTimeout(tunggu,100);window.mulaiCerita=null;b.click();document.getElementById('bgm')?.pause();setTimeout(()=>{Object.assign(W_,target());W_.haze=W_.hor},900)})()}
/* kamera mundur bila model tinggi, supaya panah atas tetap terlihat */
const muatLayar=o=>{if(o.h>4)kam.d=Math.max(kam.d,44)};
function tabrakan(){for(const o of daftar){if(o.hilang||o.y>.5||!JENIS[o.j]?.[4]&&o.j!=='block'||o.h<.4)continue;const[a,b]=kotak(o);if(P.x>a[0]-.3&&P.x<b[0]+.3&&P.z>a[2]-.3&&P.z<b[2]+.3)continue;solid.push([a[0],b[0],a[2],b[2]])}}
window.__ed={tanpaPanel:true,kam,
 data:()=>daftar,
 set(l){daftar=lengkap(l);bangun()},
 edit(){hapusJudul();document.head.append(st);document.body.append(lap);aktif=true},
 main(l){aktif=false;window.SINE=null;lap.remove();st.remove();hapusJudul();daftar=lengkap(l);bangun();tabrakan()},
 alat(m){mode=m},
 pilih(id){pilihObjek(id);const o=cari();if(o){kam.x=o.x;kam.z=o.z;muatLayar(o)}},
 sisip(j){if(!JENIS[j])return false;catat();const o=lengkap([{j,x:Math.round(kam.x*4)/4,y:0,z:Math.round(kam.z*4)/4,r:0}])[0];
  /* geser ke kanan bila titik itu sudah terisi */
  for(let i=0;i<20&&daftar.some(q=>Math.abs(q.x-o.x)<(q.w+o.w)/2&&Math.abs(q.z-o.z)<(q.d+o.d)/2);i++)o.x+=Math.ceil(o.w+.5);daftar.push(o);kam.x=o.x;muatLayar(o);kirim();pilihObjek(o.id);return true},
 aksi(a){const o=cari();
  if(a==='hapus'&&o){catat();daftar.splice(daftar.indexOf(o),1);pilih=null}
  else if(a==='salin'&&o){catat();const b={...o,id:undefined,x:o.x+o.w+.5};const n=lengkap([b])[0];daftar.push(n);pilih=n.id}
  else if(a==='undo'&&riwayat.length){daftar=JSON.parse(riwayat.pop());pilih=null}
  else if(a==='snap'){snap=!snap;return}else if(a==='fokus'&&o){kam.x=o.x;kam.z=o.z;return}else return;
  kirim();pilihObjek(pilih)}};
if(window.KELANA_PUBLISH?.objek){daftar=lengkap(window.KELANA_PUBLISH.objek);bangun()}
