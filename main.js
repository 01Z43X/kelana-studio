const {app,BrowserWindow}=require('electron'),http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const TOKEN=crypto.randomBytes(16).toString('hex');
let ROOT,dir=null,place=null,klien=[];
const baca=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const riwayat=[];let terakhir=null;
const simpan=()=>{const kini=JSON.stringify(place);if(terakhir&&terakhir.d===dir&&terakhir.s!==kini){riwayat.push(terakhir);if(riwayat.length>50)riwayat.shift()}terakhir={d:dir,s:kini};fs.writeFileSync(path.join(dir,'place.json'),JSON.stringify(place,null,1));klien.forEach(r=>r.write('data: 1\n\n'))};
const perlu=()=>{if(!place)throw Error('Belum ada place yang dibuka')};
const cari=id=>{const p=place.parts.find(p=>p.id===id);if(!p)throw Error('Part tidak ada: '+id);return p};
const S={type:'string'},N={type:'number'},V={type:'array',items:N,minItems:3,maxItems:3};
const cmds={};
const daftar=(nama,ket,props,fn)=>cmds[nama]={ket,schema:{type:'object',properties:props},fn};
const B={type:'boolean'},prop={nama:S,pos:V,ukuran:V,rotY:N,warna:S,material:S,transparansi:N,terkunci:B,bayangan:B,pantulan:N};
const bersih=a=>Object.fromEntries(Object.keys(prop).filter(k=>a[k]!==undefined).map(k=>[k,a[k]]));
daftar('lihat_place','Lihat semua part dan script',{},()=>{perlu();return place});
daftar('buat_part','Buat part balok. pos=[x,y,z], ukuran=[p,t,l], rotY derajat, warna #rrggbb',prop,a=>{perlu();const p={id:crypto.randomUUID().slice(0,8),nama:'Part',pos:[0,1,0],ukuran:[2,2,2],rotY:0,warna:'#c8a070',...bersih(a)};place.parts.push(p);simpan();return p});
daftar('ubah_part','Ubah part berdasarkan id',{id:S,...prop},a=>{perlu();const p=Object.assign(cari(a.id),bersih(a));simpan();return p});
daftar('hapus_part','Hapus part',{id:S},a=>{perlu();cari(a.id);place.parts=place.parts.filter(p=>p.id!==a.id);simpan();return 'ok'});
daftar('tulis_script','Buat/timpa script JS. API: dunia.part(nama), dunia.tiapFrame(dt=>{}); ubah part.pos/rotY/warna',{nama:S,kode:S},a=>{perlu();place.scripts[a.nama]=a.kode;simpan();return 'ok'});
daftar('hapus_script','Hapus script',{nama:S},a=>{perlu();delete place.scripts[a.nama];simpan();return 'ok'});

// tambalan pada salinan yang disajikan; file asli tidak diubah
const TAMBAL=[
 ["const lengkap=l=>","const bungkus=f=>()=>{const n=solid.length,m=RUMAH.length,l=LIT.length;try{f()}finally{solid.length=n;RUMAH.length=m;LIT.length=l}};\nfor(const[k,t,f]of[['rumahBiru','Rumah Biru',()=>house(0,0,5,0x3f6f8f,1)],['rumahMerah','Rumah Merah',()=>house(0,0,5,0xa8433f,2)],['rumahUngu','Rumah Ungu',()=>house(0,0,6,0x7a5a92,0)],['menara','Menara',()=>tower(0,0)],['pohon','Pohon',()=>tree(0,0,1)],['semak','Semak',()=>bush(0,0)]])JENIS[k]=[t,bungkus(f),...({rumahBiru:[4.8,5,4],rumahMerah:[4.8,5,4],rumahUngu:[4.8,6,4],menara:[9,2.8,2.8],pohon:[3.5,2.6,2.6],semak:[.8,1.2,1.2]})[k]];\nconst lengkap=l=>"],
 ["ang=0,piv=[.5,0]){gl.uniform1f(spr.u('ang'),ang);","ang=0,piv=[.5,0]){y+=window.tinggiTanah?.(x,z)||0;gl.uniform1f(spr.u('ang'),ang);"],
 ["const{a,o,c,s,k}=u,x=(F[i]-a.x)*k[0],z=(F[i+2]-a.z)*k[2];","const{a,o,c,s,k}=u;let x=(F[i]-a.x)*k[0],z=(F[i+2]-a.z)*k[2];const t_=window.miring(o,x,F[i+1]*k[1],z);x=t_[0];z=t_[2];if(!G_.kartu&&!G_.div){const n_=window.miring(o,F[i+3],F[i+4],F[i+5],true);F[i+3]=n_[0];F[i+4]=n_[1];F[i+5]=n_[2]}"],
 ["F[i+1]=o.y+F[i+1]*k[1];","F[i+1]=o.y+t_[1];"],
 ["['x','y','z','r','w','h','d','hilang']","['x','y','z','r','w','h','d','hilang','rx','rz']"],
 ["const c=Math.cos(o.r),n=Math.sin(o.r);","if(o.rx||o.rz)for(let i=a;i<BV.length;i+=10){const t=window.miring(o,BV[i]*s[0],BV[i+1]*s[1],BV[i+2]*s[2]),q=window.miring(o,BV[i+3],BV[i+4],BV[i+5],true);for(let j=0;j<3;j++){BV[i+j]=t[j]/(s[j]||1);BV[i+3+j]=q[j]}}const c=Math.cos(o.r),n=Math.sin(o.r);"],
 ["return layar(o.x+x*C+z*S,o.y+h,o.z-x*S+z*C)","const t=window.miring(o,x,h,z);return layar(o.x+t[0]*C+t[2]*S,o.y+t[1],o.z-t[0]*S+t[2]*C)"],
 ["if(mode=='pan')return;if(mode=='putar'){","if(mode=='pan')return;if(mode=='putar'){window.cincin(g,c,panjang()*1.5,layar,pilih[0],tarik);return}if(0){"],
 ["if(mode=='putar'){if(Math.hypot","if(mode=='putar'){const ax=window.kenaCincin(p);if(ax){catat();tarik={p,ax,o:pilih.map(q=>({...q})),c,a}}return}if(0){if(Math.hypot"],
 ["if(mode=='putar'){let d=","if(mode=='putar'){window.seretCincin(p,tarik,pilih)}else if(0){let d="],
 ["const st_=pilih.some(q=>q.j=='desa')?1.5708:snap?.2618:0","const st_=0"],
 ["q=Math.round(o.r/1.5708);return{a,o,c:[1,0,-1,0][(q%4+4)%4],s:[0,1,0,-1][(q%4+4)%4],","q=0;return{a,o,c:Math.cos(o.r),s:Math.sin(o.r),"],
 ["if(s){const t=F[i+3]","if(Math.abs(s)>.707){const t=F[i+3]"],
 ["p=[[v[0],v[2]],[v[1],v[3]]].map(","p=[[v[0],v[2]],[v[1],v[3]],[v[0],v[3]],[v[1],v[2]]].map("],
 ["b.splice(0,4,Math.min(p[0][0],p[1][0]),Math.max(p[0][0],p[1][0]),Math.min(p[0][1],p[1][1]),Math.max(p[0][1],p[1][1]","b.splice(0,4,Math.min(...p.map(q=>q[0])),Math.max(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[1])"],
 ["const ubah=()=>{bangun();tulis(DRAF,{t:Date.now(),objek:data});segar()};","const ubah=()=>{bangun();tulis(DRAF,{t:Date.now(),objek:data});segar();window.studio?.onEditor?.(data)};window.__ed={main:l=>{data=lengkap(l);bangun();tabrakan(true)},data:()=>data,set:l=>{const ids=pilih.map(q=>String(q.id));data=lengkap(l);pilih=data.filter(q=>ids.includes(String(q.id)));bangun();segar()}};"]
 ,["if(mode=='pan')return;","if(mode=='pan')return;if(mode=='geser'){window.panah(g,panjang(),layar,pilih,tarik);return}"],
 ["if(mode=='putar'){const ax=window.kenaCincin(p);","if(mode=='geser'){const ax=window.kenaPanah(p);if(ax){catat();tarik={p,ax,o:pilih.map(q=>({...q})),c,a};return}}if(mode=='putar'){const ax=window.kenaCincin(p);"],
 ["if(mode=='putar'){window.seretCincin(p,tarik,pilih)}","if(tarik.ax?.panah){window.seretPanah(p,tarik,pilih,snap)}else if(mode=='putar'){window.seretCincin(p,tarik,pilih)}"]];
// game "Dunia Fantasy Kelana" (Edit Desa): ganti editor bawaannya dengan editor Studio
const desa=h=>{if(h.includes('const lengkap=l=>'))return null;const a=h.indexOf('/* ================= MODE EDIT DEKORASI'),b=h.indexOf('let daftar=[],pilih=null',a),c=h.indexOf('</script>',b);return a<0||b<0||c<0?null:kait(h.slice(0,b)+baca('editor-desa.js')+'\n})();\n'+h.slice(c))};
const KAIT=[
 ['const orb=orbit();let asliW=null;','const orb=orbit();let asliW=null;if(!(area>=2)&&window.__cahaya){asliW={...W_};window.__cahaya(W_,orb)}'],
 ['const jangkau=JARAK[jarakMode]+Math.max(0,C_.d-22);','const jangkau=window.__fx?.radius??JARAK[jarakMode]+Math.max(0,C_.d-22);'],
 ['uniform int sn;','uniform int sn;uniform float tanpaBayang;'],
 ['s/=float(sn);','s/=float(sn);s=mix(s,1.,tanpaBayang);'],
 ["gl.uniform1i(pr.u('sn'),G.sn);","gl.uniform1i(pr.u('sn'),G.sn);gl.uniform1f(pr.u('tanpaBayang'),window.__fx?.tanpaBayang?1:0);"],
 ['uniform vec3 bts;uniform float dk,csh;','uniform vec3 bts;uniform float dk,csh,bm,bth,df;'],
 ['b=f*f*px.y*-0.+f*.012;','b=f*.012*df;'],
 ['g+=max(k-.66,0.);','g+=max(k-bth,0.);'],
 ['c+=g*vec3(.55,.45,.31)','c+=g*bm*vec3(.55,.45,.31)'],
 ["gl.uniform1f(post.u('rb'),0);","gl.uniform1f(post.u('rb'),0);gl.uniform1f(post.u('bm'),window.__fx?.bm??1);gl.uniform1f(post.u('bth'),window.__fx?.bth??.66);gl.uniform1f(post.u('df'),window.__fx?.df??1);"],
 ["W_.sc.map(v=>v*Math.max(0,Math.min(1,(16-tod)/2))","W_.sc.map(v=>v*(window.__fx?.sinar??1)*Math.max(0,Math.min(1,(16-tod)/2))"]];
const kait=h=>KAIT.reduce((s,[a,b])=>{if(!s.includes(a))console.error('Kait tidak cocok:',a);return s.split(a).join(b)},h);
const tambal=h=>desa(h)??TAMBAL.reduce((s,[a,b])=>{if(s.includes('kelana_dekor_v1')&&!s.includes(a))console.error('Tambalan tidak cocok:',a);return s.replace(a,()=>b)},h);
const namaAman=n=>String(n||'').replace(/[^\w -]/g,'').trim()||'Place';
function buka(n){const d=path.join(ROOT,namaAman(n));place=JSON.parse(fs.readFileSync(path.join(d,'place.json')));dir=d;riwayat.length=0;terakhir={d,s:JSON.stringify(place)};return place}
function baru(n,html){const d=path.join(ROOT,namaAman(n));if(fs.existsSync(d))throw Error('Nama place sudah dipakai');fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(path.join(d,'game.html'),html||baca('blank.html'));dir=d;place={nama:namaAman(n),parts:[],scripts:{}};simpan();return place}
async function agen({pesan,key}){
 perlu();key=key||process.env.ANTHROPIC_API_KEY;if(!key)throw Error('Isi API key Anthropic');
 const messages=[{role:'user',content:pesan}],log=[];
 for(let i=0;i<12;i++){
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':key,'anthropic-version':'2023-06-01','content-type':'application/json'},
   body:JSON.stringify({model:'claude-sonnet-5-6',max_tokens:8000,system:'Kamu AI agent di Kelana Studio. Kerjakan permintaan dengan tools. Sumbu y ke atas. Jawab singkat dalam bahasa Indonesia.',messages,
   tools:Object.entries(cmds).map(([name,c])=>({name,description:c.ket,input_schema:c.schema}))})}),j=await r.json();
  if(!r.ok)throw Error(j.error?.message||r.status);
  messages.push({role:'assistant',content:j.content});
  j.content.forEach(c=>c.type==='text'&&log.push(c.text));
  if(j.stop_reason!=='tool_use')return log.join('\n');
  const hasil=[];
  for(const c of j.content.filter(c=>c.type==='tool_use')){
   let out,err=false;try{out=await cmds[c.name].fn(c.input)}catch(e){out=e.message;err=true}
   hasil.push({type:'tool_result',tool_use_id:c.id,content:JSON.stringify(out??'ok'),is_error:err})}
  messages.push({role:'user',content:hasil})}
 return log.join('\n')+'\n(berhenti: batas langkah)'}
const api={
 daftar_place:()=>fs.readdirSync(ROOT).filter(n=>fs.existsSync(path.join(ROOT,n,'place.json'))),
 baru:a=>baru(a.nama),buka:a=>buka(a.nama),impor:a=>baru(a.nama,a.html),
 undo:()=>{perlu();const h=riwayat.pop();if(h){place=JSON.parse(h.s);terakhir=null;simpan()}return 'ok'},
 ekspor:()=>{perlu();let h=tambal(fs.readFileSync(path.join(dir,'game.html'),'utf8'));if(place.editor){const k='<script id="kdata">window.KELANA_PUBLISH='+JSON.stringify({t:Date.now(),objek:place.editor}).replace(/</g,'\\u003c')+'</script>';h=h.includes('<!--KELANA_DATA-->')?h.replace('<!--KELANA_DATA-->',()=>'<!--KELANA_DATA-->'+k):h.replace('<script',()=>k+'<script')}const data=JSON.stringify(place).replace(/</g,'\\u003c'),isi='<script>studio.main('+data+')</script>';
  h=h.replace('<script',()=>'<script>'+baca('bridge.js')+'</script><script');const i=h.lastIndexOf('</body>'),f=path.join(dir,'ekspor.html');fs.writeFileSync(f,i<0?h+isi:h.slice(0,i)+isi+h.slice(i));return f},
 sinkron:({objek})=>{perlu();const r=v=>+v.toFixed(3),parts=objek.filter(o=>o.j==='block').map((o,i)=>({...place.parts.find(p=>p.id===String(o.id)),id:String(o.id??'b'+i),nama:o.n||'Part',pos:[r(o.x),r(o.y),r(o.z)],ukuran:[o.w,o.h,o.d],rotY:r(o.r*180/Math.PI),rx:o.rx||0,rz:o.rz||0,warna:o.c||'#a3a2a5'})),editor=objek.filter(o=>o.j!=='block');
  if(JSON.stringify([parts,editor])!==JSON.stringify([place.parts,place.editor])){place.parts=parts;place.editor=editor;simpan()}return 'ok'},
 layanan:({layanan})=>{perlu();place.layanan=layanan;simpan();return 'ok'},
 terrain:({data})=>{perlu();place.terrain=data;simpan();return 'ok'},
 alat:()=>Object.entries(cmds).map(([name,c])=>({name,description:c.ket,inputSchema:c.schema})),
 perintah:a=>{if(!cmds[a.name])throw Error('Perintah tidak ada');return cmds[a.name].fn(a.args||{})},agen};
app.disableHardwareAcceleration();
app.whenReady().then(()=>{
 if(app.isPackaged){try{require('electron-updater').autoUpdater.checkForUpdatesAndNotify().catch(()=>{})}catch{}}
 ROOT=(()=>{const d=path.join(app.getPath('documents'),'KelanaPlaces');try{fs.mkdirSync(d,{recursive:true});const t=path.join(d,'.uji');fs.writeFileSync(t,'1');fs.unlinkSync(t);return d}catch{const a=path.join(app.getPath('userData'),'KelanaPlaces');fs.mkdirSync(a,{recursive:true});return a}})();
 const pd=path.join(__dirname,'plugins');
 for(const f of fs.readdirSync(pd).filter(f=>f.endsWith('.js')))try{require(path.join(pd,f))({daftar,cmds,S,N,V})}catch(e){console.error('Plugin gagal:',f,e.message)}
 let port;
 const srv=http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://x'),kirim=(c,t,b)=>{res.writeHead(c,{'content-type':t+';charset=utf-8','cache-control':'no-store'});res.end(b)};
  if(req.headers.host!=='127.0.0.1:'+port)return kirim(403,'text/plain','ditolak');
  if(u.pathname==='/bridge.js')return kirim(200,'text/javascript',baca('bridge.js'));
  const gbr=/^\/thumbs\/(\w+)\.jpg$/.exec(u.pathname);if(gbr){const f=path.join(__dirname,'thumbs',gbr[1]+'.jpg');return fs.existsSync(f)?kirim(200,'image/jpeg',fs.readFileSync(f)):kirim(404,'text/plain','?')}
  if(u.pathname==='/explorer.js')return kirim(200,'text/javascript',baca('explorer.js'));
  const sah=u.searchParams.get('t')===TOKEN;
  if(!sah)return kirim(403,'text/plain','token salah');
  try{
   if(u.pathname==='/')return kirim(200,'text/html',baca('ui.html'));
   if(u.pathname==='/events'){res.writeHead(200,{'content-type':'text/event-stream'});res.write(':ok\n\n');klien.push(res);req.on('close',()=>klien=klien.filter(r=>r!==res));return}
   if(u.pathname==='/game'){perlu();const h=tambal(fs.readFileSync(path.join(dir,'game.html'),'utf8')),tag='<script src="/bridge.js"></script>';
    return kirim(200,'text/html',/<head(\s[^>]*)?>/i.test(h)?h.replace(/<head(\s[^>]*)?>/i,m=>m+tag):h.replace('<script',()=>tag+'<script'))}
   const bagian=[];for await(const c of req)bagian.push(c);
   const fn=api[u.pathname.slice(5)];if(!fn)return kirim(404,'text/plain','?');
   const out=await fn(JSON.parse(Buffer.concat(bagian).toString()||'{}'));
   kirim(200,'application/json',JSON.stringify(out??null))
  }catch(e){kirim(400,'application/json',JSON.stringify({error:e.message}))}});
 srv.once('error',()=>srv.listen(0,'127.0.0.1'));srv.on('listening',()=>{port=srv.address().port;
  try{const kf=path.join(ROOT,'.koneksi.json');if(process.platform==='win32')fs.writeFileSync(kf,JSON.stringify({port,token:TOKEN}));else fs.writeFileSync(kf,JSON.stringify({port,token:TOKEN}),{mode:0o600})}catch(e){console.error('Gagal menulis .koneksi.json:',e.message)}
  new BrowserWindow({width:1300,height:800,title:'Kelana Studio'}).loadURL(`http://127.0.0.1:${port}/?t=${TOKEN}`)});srv.listen(47615,'127.0.0.1')});
app.on('window-all-closed',()=>app.quit());
