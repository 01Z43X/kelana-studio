(()=>{
let mode='pilih',geser=null,parts=[],main=false,pilih=null,frame=[],R=new WeakMap();
const K={x:0,y:1,z:5,yaw:0,p:.7,j:28},tombol={};
function gambar(gl){
 
 const m=window.VPE;if(!m)return;
 let r=R.get(gl);
 const lamaP=gl.getParameter(gl.CURRENT_PROGRAM),lamaV=gl.getParameter(gl.VERTEX_ARRAY_BINDING),lamaB=gl.getParameter(gl.ARRAY_BUFFER_BINDING);
 if(!r){const p=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;'+s);gl.compileShader(o);gl.attachShader(p,o)};
  sh(gl.VERTEX_SHADER,'in vec3 a,n;uniform mat4 V;uniform vec3 P,S;uniform float Y;uniform mat3 T;out float l;void main(){mat3 R=mat3(cos(Y),0,-sin(Y),0,1,0,sin(Y),0,cos(Y));l=.55+.45*max(dot(R*T*n,normalize(vec3(.4,.8,.3))),0.);gl_Position=V*vec4(R*(T*(a*S))+P,1);}');
  sh(gl.FRAGMENT_SHADER,'uniform vec3 C;in float l;out vec4 o;void main(){o=vec4(C*l,1);}');
  gl.linkProgram(p);const v=[];
  for(let d=0;d<3;d++)for(const s of[-1,1])for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const q=[0,0,0],n=[0,0,0];q[d]=s*.5;q[(d+1)%3]=i*.5;q[(d+2)%3]=j*.5;n[d]=s;v.push(...q,...n)}
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  ['a','n'].forEach((n,i)=>{const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,24,i*12)});
  r={p,vao,u:n=>gl.getUniformLocation(p,n)};R.set(gl,r)}
 gl.useProgram(r.p);gl.bindVertexArray(r.vao);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
 gl.uniformMatrix4fv(r.u('V'),false,m);
 gambarTanah(gl,m);gl.useProgram(r.p);gl.bindVertexArray(r.vao);
 for(const q of(!main&&window.__ed?[]:parts)){if(q.transparansi>=1)continue;const c=parseInt(q.warna.slice(1),16),k=!main&&q.id===pilih?1.5:1;
  gl.uniform3f(r.u('P'),q.pos[0],q.pos[1]+q.ukuran[1]/2,q.pos[2]);gl.uniform3fv(r.u('S'),q.ukuran);const o_={h:0,rx:q.rx,rz:q.rz};gl.uniformMatrix3fv(r.u('T'),false,[[1,0,0],[0,1,0],[0,0,1]].flatMap(v=>miring(o_,...v,true)));gl.uniform1f(r.u('Y'),q.rotY*Math.PI/180);
  gl.uniform3f(r.u('C'),(c>>16)/255*k,(c>>8&255)/255*k,(c&255)/255*k);gl.drawArrays(gl.TRIANGLES,0,36)}
 gl.useProgram(lamaP);gl.bindVertexArray(lamaV);gl.bindBuffer(gl.ARRAY_BUFFER,lamaB);gl.disable(gl.DEPTH_TEST)}
// sisipkan part tepat sebelum game pindah ke pass post-processing
const asli=WebGL2RenderingContext.prototype.bindFramebuffer;
WebGL2RenderingContext.prototype.bindFramebuffer=function(t,f){
 if(t===this.FRAMEBUFFER&&f===null&&this.canvas.id==='c'&&this.getParameter(this.FRAMEBUFFER_BINDING))gambar(this);
 return asli.call(this,t,f)};
let lalu=performance.now();
function loop(t){const dt=Math.min((t-lalu)/1000,.05);lalu=t;
 if(!main&&!window.__ed){const g=20*dt,s=Math.sin(K.yaw),c=Math.cos(K.yaw),a=(x,y)=>(tombol[x]?1:0)-(tombol[y]?1:0),f=a('KeyW','KeyS'),k=a('KeyD','KeyA');
  K.x+=(-s*f+c*k)*g;K.z+=(-c*f-s*k)*g;K.y+=a('KeyE','KeyQ')*g;
  window.SX={tgt:[K.x,K.y,K.z],eye:[K.x+Math.sin(K.yaw)*Math.cos(K.p)*K.j,K.y+Math.sin(K.p)*K.j,K.z+Math.cos(K.yaw)*Math.cos(K.p)*K.j]}}
 else frame.forEach(fn=>{try{fn(dt)}catch(e){console.error(e)}});
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const edit=(n,f)=>addEventListener(n,e=>{if(!main&&!window.__ed){f(e);e.stopImmediatePropagation()}},true);
edit('keydown',e=>tombol[e.code]=true);edit('keyup',e=>tombol[e.code]=false);
function kena(x,y){const c=document.getElementById('c').getBoundingClientRect(),m=window.VPE;let best=null,dekat=1e9;
 for(const q of parts){let a=1e9,b=-1e9,d=1e9,e=-1e9,z=0;const t=q.rotY*Math.PI/180;
  for(let i=0;i<8;i++){const u=((i&1)-.5)*q.ukuran[0],v=((i>>1&1)-.5)*q.ukuran[1],w=((i>>2)-.5)*q.ukuran[2],p=[q.pos[0]+u*Math.cos(t)+w*Math.sin(t),q.pos[1]+v,q.pos[2]-u*Math.sin(t)+w*Math.cos(t)],h=[0,1,3].map(r=>m[r]*p[0]+m[4+r]*p[1]+m[8+r]*p[2]+m[12+r]);
   if(h[2]<=0){z=1e9;break}const X=c.left+(h[0]/h[2]+1)/2*c.width,Y=c.top+(1-h[1]/h[2])/2*c.height;a=Math.min(a,X);b=Math.max(b,X);d=Math.min(d,Y);e=Math.max(e,Y);z+=h[2]/8}
  if(x>=a&&x<=b&&y>=d&&y<=e&&z<dekat){dekat=z;best=q}}return best}
edit('pointerdown',e=>{geser=null;if(e.button)return;const q=kena(e.clientX,e.clientY);pilih=q?.id||null;window.studio.onPilih?.(pilih);if(q&&mode!=='pilih')geser={q,x:0,y:0,p:[...q.pos],s:[...q.ukuran],r:q.rotY}});
edit('pointerup',()=>{if(geser){const{q}=geser;geser=null;window.studio.onUbah?.({id:q.id,pos:q.pos,ukuran:q.ukuran,rotY:q.rotY})}});
edit('pointermove',e=>{if(geser){const g=geser,snap=v=>Math.round(v*2)/2;g.x+=e.movementX;g.y+=e.movementY;
  if(mode==='geser'){const k=K.j*.0018,c=Math.cos(K.yaw),s=Math.sin(K.yaw);g.q.pos=[snap(g.p[0]+(g.x*c+g.y*s)*k),g.p[1],snap(g.p[2]+(-g.x*s+g.y*c)*k)]}
  else if(mode==='skala'){const f=Math.max(.2,1-g.y*.01);g.q.ukuran=g.s.map(v=>Math.max(.5,snap(v*f)))}
  else g.q.rotY=Math.round((g.r+g.x*.5)/15)*15}
 else if(e.buttons){K.yaw-=e.movementX*.006;K.p=Math.max(.05,Math.min(1.5,K.p+e.movementY*.006))}});
edit('wheel',e=>K.j=Math.max(3,Math.min(200,K.j*(e.deltaY>0?1.1:.9))));
// putar 3 sumbu
function miring(o,x,y,z,normal){const h=normal?0:o.h/2,a=o.rz||0,e=o.rx||0,y0=y-h,x1=x*Math.cos(a)-y0*Math.sin(a),y1=x*Math.sin(a)+y0*Math.cos(a);return[x1,y1*Math.cos(e)-z*Math.sin(e)+h,y1*Math.sin(e)+z*Math.cos(e)]}
let ring=[];
function cincin(g,c,R,layar,o,tarik){ring=[];for(const[k,warna]of[['r','#4dff6a'],['rx','#ff4d4d'],['rz','#4da3ff']]){const titik=[];
  for(let i=0;i<=64;i++){const t=i/64*6.2832,s=Math.sin(t),C=Math.cos(t);let v=k==='r'?[s,0,C]:k==='rx'?[0,C,s]:[C,s,0];
   if(k==='rx')v=v;if(k==='rz')v=miring({rx:o.rx},...v,true);const Y=o.r,x=v[0]*Math.cos(Y)+v[2]*Math.sin(Y),z=-v[0]*Math.sin(Y)+v[2]*Math.cos(Y);titik.push(layar(c[0]+x*R,c[1]+v[1]*R,c[2]+z*R))}
  g.strokeStyle=warna;g.lineWidth=tarik?.ax.k===k?7:4;g.beginPath();titik.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();ring.push({k,titik})}}
function kenaCincin(p){let best=null,d=26;for(const{k,titik}of ring)for(let i=0;i<64;i++){const q=titik[i],j=Math.hypot(p[0]-q[0],p[1]-q[1]);if(j<d){d=j;const n=titik[i+1];best={k,tx:n[0]-q[0],ty:n[1]-q[1]}}}return best}
function seretCincin(p,t,pilih){const{k,tx,ty}=t.ax,d=((p[0]-t.p[0])*tx+(p[1]-t.p[1])*ty)/Math.max(1,tx*tx+ty*ty)*6.2832/64;pilih.forEach((q,i)=>q[k]=(t.o[i][k]||0)+d)}
// panah geser 6 arah: keluar dari tiap sisi kotak seleksi
let panahAktif=[];
function panah(g,L,layar,pilih,tarik){panahAktif=[];if(!pilih.length)return;
 const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(const o of pilih){const C=Math.abs(Math.cos(o.r||0)),S=Math.abs(Math.sin(o.r||0)),w=o.w||1,h=o.h||1,d=o.d||1,x=(C*w+S*d)/2,z=(S*w+C*d)/2;
  [[o.x-x,o.x+x],[o.y,o.y+h],[o.z-z,o.z+z]].forEach(([a,b],i)=>{lo[i]=Math.min(lo[i],a);hi[i]=Math.max(hi[i],b)})}
 const c=lo.map((v,i)=>(v+hi[i])/2),p0=layar(...c);g.save();g.lineCap='round';
 ['x','y','z'].forEach((k,i)=>{const satu=[...c];satu[i]+=1;const p1=layar(...satu);if(!p0||!p1)return;
  for(const s of[-1,1]){const pangkal=[...c],ujung=[...c];pangkal[i]=s>0?hi[i]:lo[i];ujung[i]=pangkal[i]+s*L;
   const a=layar(...pangkal),b=layar(...ujung);if(!a||!b)continue;
   const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);if(!(n>4))continue;
   const ux=dx/n,uy=dy/n,kp=Math.min(20,n*.45),bx=b[0]-ux*kp,by=b[1]-uy*kp,warna=['#d40f0f','#0fb50f','#1a1ad0'][i];
   g.strokeStyle=g.fillStyle=warna;g.lineWidth=tarik?.ax.k===k&&tarik.ax.s===s?7:4;
   g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(bx,by);g.stroke();
   g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(bx-uy*kp*.42,by+ux*kp*.42);g.lineTo(bx+uy*kp*.42,by-ux*kp*.42);g.closePath();g.fill();
   panahAktif.push({k,s,a,b,vx:p1[0]-p0[0],vy:p1[1]-p0[1]})}});g.restore()}
function kenaPanah(p){let best=null,d=22;for(const q of panahAktif){const dx=q.b[0]-q.a[0],dy=q.b[1]-q.a[1],t=Math.max(0,Math.min(1,((p[0]-q.a[0])*dx+(p[1]-q.a[1])*dy)/(dx*dx+dy*dy))),j=Math.hypot(p[0]-q.a[0]-dx*t,p[1]-q.a[1]-dy*t);
  if(j<d){d=j;best={panah:true,k:q.k,s:q.s,vx:q.vx,vy:q.vy}}}return best}
function seretPanah(p,t,pilih,snap){const{k,vx,vy}=t.ax;let d=((p[0]-t.p[0])*vx+(p[1]-t.p[1])*vy)/Math.max(1,vx*vx+vy*vy);
 if(snap)d=Math.round(d*2)/2;pilih.forEach((q,i)=>q[k]=t.o[i][k]+d)}
Object.assign(window,{miring,cincin,kenaCincin,seretCincin,panah,kenaPanah,seretPanah});
// terrain: titik grid {"x,z":[bahan,tinggi]}
let T={},kotor=true;const G=new WeakMap(),kuas={aktif:false,mode:'cat',bahan:1,r:3};
const BAHAN=[null,['Rumput',.3,.55,.2],['Jalan',.62,.47,.3],['Batu',.48,.48,.5],['Air',.18,.45,.75]];
function tinggiTanah(x,z){const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,h=(a,b)=>T[a+','+b]?.[1]||0,a=h(i,j),c=h(i+1,j+1);
 return u>v?a+(h(i+1,j)-a)*u+(c-h(i+1,j))*v:a+(c-h(i,j+1))*u+(h(i,j+1)-a)*v}
window.tinggiTanah=tinggiTanah;
function tanah(d){if(!kuas.turun){T={...(d||{})};kotor=true}}
function gambarTanah(gl,m){let r=G.get(gl);
 if(!r){const p=gl.createProgram(),sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;'+s);gl.compileShader(o);gl.attachShader(p,o)};
  sh(gl.VERTEX_SHADER,'layout(location=0)in vec3 a;layout(location=1)in vec4 w;layout(location=2)in float l;uniform mat4 V;out vec3 q;out vec4 k;out float t;void main(){q=a;k=w;t=l;gl_Position=V*vec4(a,1);}');
  sh(gl.FRAGMENT_SHADER,`in vec3 q;in vec4 k;in float t;uniform float W;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 p=floor(q.xz*16.)/16.;float r=h(p*16.),b=n(p*1.3);
 vec3 rumput=mix(vec3(.22,.42,.13),vec3(.45,.62,.2),b)*(.85+.3*h(floor(p*vec2(16,6))));
 vec3 jalan=mix(vec3(.55,.38,.22),vec3(.72,.55,.34),b)*(r>.93?1.3:r<.08?.7:1.);
 vec2 g=p*2.2,i=floor(g);float d=9.,e=9.,id=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 c=i+vec2(x,y);float m=distance(g,c+vec2(h(c),h(c+7.)));if(m<d){e=d;d=m;id=h(c+3.);}else e=min(e,m);}
 vec3 batu=vec3(.42,.42,.44)*(.8+.45*id)*(e-d<.1?.55:1.)*(.92+.16*r);
 float a=sin(p.x*3.+n(p*2.+W*.6)*5.+W)*sin(p.y*4.-W*.8+n(p)*4.);vec3 air=mix(vec3(.1,.33,.6),vec3(.2,.55,.78),b)+step(.72,a)*.22;
 o=vec4((rumput*k.x+jalan*k.y+batu*k.z+air*k.w)/max(dot(k,vec4(1)),.001)*t,1);}`);
  gl.linkProgram(p);
  r={p,vao:gl.createVertexArray(),buf:gl.createBuffer(),n:0,u:gl.getUniformLocation(p,'V'),w:gl.getUniformLocation(p,'W')};gl.bindVertexArray(r.vao);gl.bindBuffer(gl.ARRAY_BUFFER,r.buf);
  [[3,0],[4,12],[1,28]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)});G.set(gl,r);kotor=true}
 gl.useProgram(r.p);gl.bindVertexArray(r.vao);
 if(kotor){kotor=false;const v=[],sel=new Set();for(const key in T){const[x,z]=key.split(',').map(Number);for(const[i,j]of[[0,0],[-1,0],[0,-1],[-1,-1]])sel.add((x+i)+','+(z+j))}
  for(const s of sel){const[x,z]=s.split(',').map(Number),q=[[x,z],[x+1,z],[x+1,z+1],[x,z],[x+1,z+1],[x,z+1]],h=(a,b)=>T[a+','+b]?.[1]||0;
   const isi=q.map(([a,b])=>T[a+','+b]).filter(Boolean),bh=isi[0][0];
   for(const[a,b]of q){const bm=T[a+','+b]?.[0]||bh,l=Math.max(.6,Math.min(1.25,1+(h(a-1,b-1)-h(a+1,b+1))*.2));v.push(a,.04+h(a,b),b,+(bm===1),+(bm===2),+(bm===3),+(bm===4),l)}}
  gl.bindBuffer(gl.ARRAY_BUFFER,r.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);r.n=v.length/8}
 gl.uniformMatrix4fv(r.u,false,m);gl.uniform1f(r.w,performance.now()/1000%600);if(r.n)gl.drawArrays(gl.TRIANGLES,0,r.n)}
function sapu(e){const c=document.getElementById('c').getBoundingClientRect(),m=window.VPE,nx=(e.clientX-c.left)/c.width*2-1,ny=1-(e.clientY-c.top)/c.height*2;
 const a=m[0]-nx*m[3],b=m[8]-nx*m[11],d=m[1]-ny*m[3],f=m[9]-ny*m[11],u=nx*m[15]-m[12],w=ny*m[15]-m[13],det=a*f-b*d,X=(u*f-b*w)/det,Z=(a*w-u*d)/det;
 if(!Number.isFinite(X+Z))return;const R=kuas.r;
 for(let x=Math.ceil(X-R);x<=X+R;x++)for(let z=Math.ceil(Z-R);z<=Z+R;z++){const j=Math.hypot(x-X,z-Z)/R;if(j>1)continue;const key=x+','+z,t=T[key],md=kuas.mode;
  if(md==='hapus'){delete T[key];continue}
  let bh=t?.[0]||kuas.bahan,h=t?.[1]||0;const lengkung=Math.cos(j*Math.PI/2)**2;
  if(md==='cat')bh=kuas.bahan;if(md==='naik')h=Math.min(6,h+.25*lengkung);if(md==='turun')h=Math.max(0,h-.25*lengkung);
  if(md==='halus'){if(!t)continue;h=[[1,0],[-1,0],[0,1],[0,-1]].reduce((s,[i,k])=>s+(T[(x+i)+','+(z+k)]?.[1]||0),h)/5}
  T[key]=[bh,+h.toFixed(2)]}
 kotor=true}
function panel(){const st=document.createElement('style');st.textContent='#sxt{display:none!important}#sxs{top:0!important}#sxi{top:8px!important}.ks{visibility:visible!important}';
 const l=document.createElement('div');l.className='ks';l.id='kslapis';l.style.cssText='position:fixed;left:0;right:'+(window.__ed&&!window.__ed.tanpaPanel?'232px':'0')+';top:0;bottom:0;z-index:1001;display:none;cursor:crosshair;touch-action:none';
 l.onpointerdown=e=>{if(e.button)return;kuas.turun=true;l.setPointerCapture(e.pointerId);sapu(e)};
 l.onpointermove=e=>kuas.turun&&sapu(e);
 l.onpointerup=()=>{kuas.turun=false;window.studio.onTerrain?.(T)};
 document.head.append(st);document.body.append(l)}
/* Lighting, streaming, dan StarterGui */
let jamTerpasang,lapisGui=null;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function layanan(l){const p=l?.props||{},W=p.Workspace||{},Li=p.Lighting||{},A=p.Atmosphere||{},K=p.Sky||{},Bl=p.Bloom||{},D=p.DepthOfField||{},R=p.SunRays||{};
 const target_=W.StreamingTargetRadius??1024;
 window.__fx={radius:(W.StreamingEnabled??true)&&target_<1024?Math.max(8,W.StreamingMinRadius??64,target_):undefined,tanpaBayang:Li.GlobalShadows===false,
  bm:Bl.Enabled===false?0:Bl.Intensity??1,bth:Bl.Threshold??.66,df:D.Enabled===false?0:D.FarIntensity??1,sinar:R.Enabled===false?0:R.Intensity??1};
 const amb=hx(Li.Ambient||'#464646'),luar=hx(Li.OutdoorAmbient||'#464646'),atas=hx(Li.ColorShift_Top||'#000000'),bawah=hx(Li.ColorShift_Bottom||'#000000'),terang=Math.max(0,(Li.Brightness??3)/3),sebar=.6+.4*(Li.EnvironmentDiffuseScale??1),lintang=(Li.GeographicLatitude||0)/90;
 const kabut=hx(A.Color||'#c7d4e0'),langit=hx(K.SkyTint||'#ffffff'),dasar=70/255;
 window.__cahaya=(w,orb)=>{w.sc=w.sc.map((v,i)=>v*terang+atas[i]);w.am=w.am.map((v,i)=>Math.max(0,v*sebar+(amb[i]-dasar)+(luar[i]-dasar)+bawah[i]*.5));
  w.zen=w.zen.map((v,i)=>v*langit[i]);w.hor=w.hor.map((v,i)=>v*langit[i]);if(K.CloudCover!=null)w.cover=K.CloudCover;
  if(A.Density||A.Haze){w.fog+=(A.Density||0)*3+(A.Haze||0)*.3;const t=Math.min(1,(A.Density||0)+(A.Haze||0)*.2);w.haze=w.haze.map((v,i)=>v+(kabut[i]-v)*t)}else w.haze=w.hor;
  if(lintang&&!orb.asli){orb.asli=1;const v=[orb.light[0],orb.light[1],orb.light[2]+lintang],n=Math.hypot(...v);orb.light=v.map(c=>c/n)}};
 if(Li.ClockTime!=null&&Li.ClockTime!==jamTerpasang){const pasang=()=>{if(document.querySelector('#intro'))return setTimeout(pasang,200);
   try{tod=Li.ClockTime;Object.assign(W_,target());W_.haze=W_.hor}catch(e){}};jamTerpasang=Li.ClockTime;pasang()}}
function hud(l){lapisGui?.remove();lapisGui=null;const semua=l?.gui||[],peta={};if(!semua.length)return peta;
 lapisGui=document.createElement('div');lapisGui.className='ks';lapisGui.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:950';document.body.append(lapisGui);
 for(const s of semua.filter(q=>q.cls==='ScreenGui')){if(l.props?.[s.id]?.Enabled===false)continue;
  for(const c of semua.filter(q=>q.induk===s.id)){const p={...l.props?.[c.id]},n=document.createElement(c.cls==='TextButton'?'button':'div');const[r,gg,b]=hx(p.BackgroundColor3||'#1b1d22').map(v=>Math.round(v*255));
   n.style.cssText=`position:absolute;left:${p.PositionX??2}%;top:${p.PositionY??2}%;width:${p.Width??200}px;height:${p.Height??60}px;background:rgba(${r},${gg},${b},${1-(p.BackgroundTransparency??.2)});color:${p.TextColor3||'#ffffff'};font:${p.TextSize??18}px system-ui;border:0;border-radius:6px;display:${p.Visible===false?'none':'flex'};align-items:center;justify-content:center;pointer-events:${c.cls==='TextButton'?'auto':'none'}`;
   if(c.cls!=='Frame')n.textContent=p.Text??'Label';lapisGui.append(n);
   peta[c.nama]={set teks(t){n.textContent=t},get teks(){return n.textContent},set terlihat(v){n.style.display=v?'flex':'none'},diklik(f){n.addEventListener('click',f)}}}}
 return peta}
window.studio={panel,gambar,layanan,
 sisip(j){if(window.__ed?.sisip)return window.__ed.sisip(j);const s=document.querySelector('#sxn');if(!s)return false;if(![...s.options].some(o=>o.value===j))s.add(new Option(j,j));s.value=j;s.onchange({target:s});return true},
 kuas(o){Object.assign(kuas,o);const l=document.getElementById('kslapis');if(l)l.style.display=kuas.aktif?'block':'none'},
 aksi(a){if(window.__ed?.aksi)return window.__ed.aksi(a);document.querySelector('#sx [data-a="'+a+'"]')?.click()},
 muat(p,id){if(!main){parts=p.parts;tanah(p.terrain);pilih=id}},
 alatPakai(m){mode=m;window.__ed?.alat?.(m)},
 fokus(q){[K.x,K.y,K.z]=q.pos},
 titik:()=>(window.__ed?.kam?[window.__ed.kam.x,0,window.__ed.kam.z]:[K.x,K.y,K.z]).map(v=>+v.toFixed(1)),
 main(p){const d=window.__ed?.data();if(d){if(!window.__ed.tanpaPanel)window.studio.aksi('keluar');window.__ed.main(d.filter(o=>o.j!=='block'))}main=true;tanah(p.terrain);kuas.aktif=false;document.querySelectorAll('.ks').forEach(x=>x.remove());delete window.SX;parts=structuredClone(p.parts);frame=[];layanan(p.layanan);const gui_=hud(p.layanan);
  const dunia={part:n=>parts.find(q=>q.nama===n),gui:n=>gui_[n],tiapFrame:f=>frame.push(f)};
  for(const[n,k]of Object.entries(p.scripts))try{new Function('dunia',k)(dunia)}catch(e){alert('Script '+n+': '+e.message)}},
 edit(){panel();if(window.__ed){if(window.__ed.edit)window.__ed.edit();else document.getElementById('sxb')?.click();return}const s=document.createElement('style');s.textContent='body>:not(#c):not(.ks){display:none!important}';document.head.append(s)}};
})();
