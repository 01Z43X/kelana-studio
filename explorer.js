/* Explorer + Properties bergaya Roblox Studio. Memakai $, P, S, g, api, cmd dari ui.html. */
(()=>{
const LAYANAN=['Workspace','Players','Lighting','MaterialService','ReplicatedFirst','ReplicatedStorage','ServerScriptService','ServerStorage','StarterGui','StarterPack','StarterPlayer','Teams','SoundService'];
const IKON={Workspace:['🌐'],Players:['👥'],Lighting:['💡'],MaterialService:['🎨'],ReplicatedFirst:['🗂'],ReplicatedStorage:['📦'],ServerScriptService:['⚙'],ServerStorage:['🗄'],StarterGui:['🖼'],StarterPack:['🎒'],StarterPlayer:['🧍'],Teams:['🚩'],SoundService:['🔊'],Atmosphere:['🔵'],Sky:['✨'],Bloom:['◎'],DepthOfField:['⊕'],SunRays:['☀'],Camera:['📷'],Terrain:['⛰'],Part:['▣'],Model:['🏠'],Folder:['📁'],Script:['📜'],ScreenGui:['🖥'],Frame:['▭'],TextLabel:['🅰'],TextButton:['🔘']};
const EFEK=['Atmosphere','Sky','Bloom','DepthOfField','SunRays'];
/* [nama, jenis, bawaan, pilihan, berefek?] */
const e=(n,t,v,o,f=1)=>({n,t,v,o,f}),x=(n,t,v,o)=>e(n,t,v,o,0);
const SKEMA={
 Workspace:{Streaming:[x('EnableSLIMAvatars','enum','Default',['Default','Disabled','Enabled']),x('ModelStreamingBehavior','enum','Default',['Default','Legacy','Improved']),x('PredictiveStreamingMode','enum','Default',['Default','Disabled','Enabled']),
   e('StreamingEnabled','bool',true),x('StreamingIntegrityMode','enum','Default',['Default','Disabled','MinimumRadiusPause','PauseOutsideLoadedArea']),e('StreamingMinRadius','num',64),e('StreamingTargetRadius','num',1024),x('StreamOutBehavior','enum','Default',['Default','LowMemory','Opportunistic'])],
  Behavior:[x('Gravity','num',196.2),x('FallenPartsDestroyHeight','num',-500)]},
 Lighting:{Appearance:[e('Ambient','color','#464646'),e('Brightness','num',3),e('ColorShift_Bottom','color','#000000'),e('ColorShift_Top','color','#000000'),e('EnvironmentDiffuseScale','num',1),x('EnvironmentSpecularScale','num',1),e('GlobalShadows','bool',true),x('LightingStyle','enum','Soft',['Soft','Realistic']),e('OutdoorAmbient','color','#464646'),x('PrioritizeLightingQuality','bool',true)],
  Data:[e('ClockTime','num',10),e('GeographicLatitude','num',0),e('TimeOfDay','time',null)]},
 Atmosphere:{Appearance:[e('Density','num',0),e('Color','color','#c7d4e0'),e('Haze','num',0)]},
 Sky:{Appearance:[e('CloudCover','num',null),e('SkyTint','color','#ffffff')]},
 Bloom:{Data:[e('Enabled','bool',true),e('Intensity','num',1),e('Threshold','num',.66)]},
 DepthOfField:{Data:[e('Enabled','bool',true),e('FarIntensity','num',1)]},
 SunRays:{Data:[e('Enabled','bool',true),e('Intensity','num',1)]},
 Frame:{Appearance:[e('BackgroundColor3','color','#1b1d22'),e('BackgroundTransparency','num',.2),e('Visible','bool',true)],Data:[e('PositionX','num',2),e('PositionY','num',2),e('Width','num',200),e('Height','num',60)]},
};
SKEMA.TextLabel={Appearance:[...SKEMA.Frame.Appearance,e('TextColor3','color','#ffffff'),e('TextSize','num',18)],Data:[e('Text','str','Label'),...SKEMA.Frame.Data]};
SKEMA.TextButton=SKEMA.TextLabel;SKEMA.ScreenGui={Data:[e('Enabled','bool',true)]};
const CATATAN={ClockTime:'Jam mulai (0–24)',StreamingTargetRadius:'Di bawah 1024: membatasi jarak pandang',StreamingMinRadius:'Radius minimum yang tetap dimuat',CloudCover:'0–1, kosong = ikut cuaca game',Density:'0–1, tebal kabut',PositionX:'Persen lebar layar',PositionY:'Persen tinggi layar'};
let pilihan={k:'layanan',id:'Workspace'},cari='',saring='';
const buka=new Set(['Workspace','Lighting']),tutupBagian=new Set();
const L=()=>({props:{},gui:[],...(P.layanan||{})});
const simpan=async l=>{P.layanan=l;S()?.layanan?.(l);await api('layanan',{layanan:l})};
const ED=()=>{const E=g.contentWindow.__ed;return E?.tanpaPanel?E:null};
const DOM=(t,a={},...c)=>{const n=document.createElement(t);for(const[k,v]of Object.entries(a))k in n&&k!=='list'?n[k]=v:n.setAttribute(k,v);n.append(...c.filter(v=>v!=null));return n};
const BAWAAN=[['Penginapan',1,-5],['Rumah Biru',14,-7],['Rumah Merah',-4,10],['Rumah Ungu',24.5,-6],['Menara',32,-3.6],['Kincir',39,-1.8],['Gereja',-3,24]];
const jam=t=>{const s=Math.round(t*3600)%86400;return[s/3600|0,(s/60|0)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')};
function simpul(){
 const l=L(),E=ED(),anak={Workspace:[{k:'tetap',id:'Camera',cls:'Camera'},{k:'tetap',id:'Terrain',cls:'Terrain'},
   ...(E?[{k:'folder',id:'Desa',nama:'Desa (bawaan game)',cls:'Folder',anak:BAWAAN.map(([n,x,z])=>({k:'bawaan',id:n,nama:n,cls:'Model',pos:[x,z]}))},...E.data().filter(o=>o.j!=='block').map(o=>({k:'objek',id:o.id,nama:o.n,cls:'Model'}))]:[]),
   ...P.parts.map(q=>({k:'part',id:q.id,nama:q.nama,cls:'Part'}))],
  Lighting:EFEK.map(n=>({k:'efek',id:n,cls:n})),
  ServerScriptService:Object.keys(P.scripts).map(n=>({k:'script',id:n,nama:n,cls:'Script'})),
  StarterGui:l.gui.filter(q=>q.cls==='ScreenGui').map(q=>({k:'gui',id:q.id,nama:q.nama,cls:q.cls,anak:l.gui.filter(c=>c.induk===q.id).map(c=>({k:'gui',id:c.id,nama:c.nama,cls:c.cls}))}))};
 return LAYANAN.map(n=>({k:'layanan',id:n,cls:n,anak:anak[n]||[]}))}
const TAMBAH={Workspace:['Part'],ServerScriptService:['Script'],StarterGui:['ScreenGui'],ScreenGui:['Frame','TextLabel','TextButton']};
async function tambah(cls,induk){
 if(cls==='Part'){const q=await cmd('buat_part',{pos:S()?.titik()});buka.add('Workspace');pilihan={k:'part',id:q.id};sel=q.id;return segar()}
 if(cls==='Script'){let i=1,n='Script';while(P.scripts[n])n='Script'+ ++i;await cmd('tulis_script',{nama:n,kode:"// dunia.part('Part'), dunia.gui('TextLabel'), dunia.tiapFrame(dt=>{})\n"});buka.add('ServerScriptService');await segar();return pilih({k:'script',id:n})}
 const l=L(),id='u'+Date.now().toString(36),sama=l.gui.filter(q=>q.cls===cls).length;l.gui=[...l.gui,{id,cls,nama:cls+(sama?sama+1:''),induk,p:{}}];buka.add('StarterGui');if(induk)buka.add(induk);pilihan={k:'gui',id};await simpan(l);tampil()}
function pilih(n){pilihan={k:n.k,id:n.id};const E=ED();sel=n.k==='part'?n.id:null;selObj=n.k==='objek'?n.id:null;
 if(n.k==='part'){const q=P.parts.find(q=>q.id===n.id);S()?.fokus(q);E?.pilih(n.id)}
 if(n.k==='objek')E?.pilih(n.id);
 if(n.k==='bawaan'&&E?.kam){E.kam.x=n.pos[0];E.kam.z=n.pos[1];E.kam.d=40}
 if(n.k==='script'){document.body.classList.add('kode');$('sn').value=n.id;$('sk').value=P.scripts[n.id]}
 tampil()}
function pohon(){
 const hasil=[],q=cari.toLowerCase();
 const jalan=(n,d)=>{const nama=n.nama||n.id,ada=n.anak?.length,cocok=nama.toLowerCase().includes(q),bawah=[];
  const terbuka=q?true:buka.has(n.id);
  const baris=DOM('div',{className:'br'+(pilihan.k===n.k&&pilihan.id===n.id?' on':''),onclick:()=>pilih(n)},
   DOM('span',{className:'pn',textContent:ada?(terbuka?'▾':'▸'):'',onclick:ev=>{ev.stopPropagation();buka.has(n.id)?buka.delete(n.id):buka.add(n.id);tampil()}}),
   DOM('span',{className:'ik',textContent:IKON[n.cls]?.[0]||'•'}),DOM('span',{textContent:nama}));
  baris.style.paddingLeft=4+d*16+'px';
  const t=TAMBAH[n.cls];if(t)baris.append(...t.map(c=>DOM('button',{className:'tb',textContent:t.length>1?'+'+IKON[c][0]:'+',title:'Tambah '+c,onclick:ev=>{ev.stopPropagation();tambah(c,n.k==='gui'?n.id:undefined)}})));
  if(ada&&terbuka)for(const c of n.anak)bawah.push(...jalan(c,d+1));
  return!q||cocok||bawah.length?[baris,...bawah]:[]};
 for(const n of simpul())hasil.push(...jalan(n,0));
 $('ex').replaceChildren(...hasil)}
function baris(nama,isi,opsi={}){const r=DOM('div',{className:'pr'+(opsi.redup?' redup':''),title:nama+(opsi.ket||CATATAN[nama]?' — '+(opsi.ket||CATATAN[nama]):'')},DOM('span',{textContent:nama+(opsi.simpanSaja?' *':'')}),isi);return r}
function masukan(t,v,o,ubah){
 if(t==='bool')return DOM('span',{},DOM('input',{type:'checkbox',checked:!!v,onchange:ev=>ubah(ev.target.checked)}));
 if(t==='enum'){const s=DOM('select',{onchange:ev=>ubah(ev.target.value)},...o.map(n=>DOM('option',{textContent:n})));s.value=v;return DOM('span',{},s)}
 if(t==='color'){const h=v||'#000000',rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(', ');return DOM('span',{},DOM('input',{type:'color',value:h,onchange:ev=>ubah(ev.target.value)}),DOM('em',{textContent:'['+rgb+']'}))}
 if(t==='tetap')return DOM('span',{},DOM('em',{className:'mati',textContent:String(v)}));
 return DOM('span',{},DOM('input',{value:v??'',onchange:ev=>{const s=ev.target.value.trim();if(t!=='num')return ubah(s);if(s==='')return ubah(undefined);const n=+s.replace(',','.');Number.isFinite(n)?ubah(n):tampil()}}))}
function bagianSkema(cls,key){
 const l=L(),p=l.props[key]||{},out={};
 for(const[bag,daftar]of Object.entries(SKEMA[cls]||{}))out[bag]=daftar.map(d=>{
  let v=p[d.n]??d.v,t=d.t;if(d.n==='TimeOfDay'){v=jam(p.ClockTime??10);t='str'}
  return baris(d.n,masukan(t,v,d.o,n=>{const baru={...p};
    if(d.n==='TimeOfDay'){const m=/^(\d{1,2}):(\d\d)(?::(\d\d))?$/.exec(n);if(!m)return tampil();baru.ClockTime=Math.min(23.999,+m[1]+m[2]/60+(m[3]||0)/3600)}else if(n===undefined)delete baru[d.n];else baru[d.n]=d.n==='ClockTime'?((n%24)+24)%24:n;
    l.props={...l.props,[key]:baru};simpan(l).then(tampil)}),{simpanSaja:!d.f})});
 return out}
function properti(){
 const{k,id}=pilihan,l=L(),E=ED();let cls,nama=id,bag={},hapus=null;
 const data=(induk,extra=[])=>[baris('Archivable',masukan('bool',true,0,()=>tampil())),baris('ClassName',masukan('tetap',cls)),...extra,baris('Parent',masukan('tetap',induk))];
 if(k==='layanan'||k==='efek'){cls=id==='Bloom'?'BloomEffect':id==='DepthOfField'?'DepthOfFieldEffect':id==='SunRays'?'SunRaysEffect':id;bag=bagianSkema(id,id);bag.Data=[...data(k==='efek'?'Lighting':'game',[baris('Name',masukan('tetap',id))]),...(bag.Data||[])]}
 else if(k==='tetap'){cls=id;bag.Data=data('Workspace',[baris('Name',masukan('tetap',id))])}
 else if(k==='folder'){cls='Folder';nama='Desa';bag.Data=data('Workspace')}
 else if(k==='bawaan'){cls='Model';bag.Data=data('Desa',[baris('Name',masukan('tetap',id)),baris('Locked',masukan('tetap','true (bawaan game)'))])}
 else if(k==='part'){const q=P.parts.find(q=>q.id===id);if(q){cls='Part';nama=q.nama;const u=a=>cmd('ubah_part',{id,...a}),v3=(n,arr,key)=>['X','Y','Z'].map((s,i)=>baris(n+' '+s,masukan('num',+arr[i].toFixed(2),0,v=>{const a=[...arr];a[i]=v??a[i];u({[key]:a})})));
   bag={Appearance:[baris('CastShadow',masukan('bool',q.bayangan??true,0,v=>u({bayangan:v})),{simpanSaja:1}),baris('Color',masukan('color',q.warna,0,v=>u({warna:v}))),baris('Material',masukan('enum',q.material||'Plastic',['Plastic','Wood','Slate','Cobblestone'],v=>u({material:v}))),baris('Reflectance',masukan('num',q.pantulan??0,0,v=>u({pantulan:v??0})),{simpanSaja:1}),baris('Transparency',masukan('num',q.transparansi??0,0,v=>u({transparansi:v??0})),{ket:'1 = tidak terlihat. Nilai di antaranya hanya disimpan.'})],
    Data:data('Workspace',[baris('Locked',masukan('bool',!!q.terkunci,0,v=>u({terkunci:v}))),baris('Name',masukan('str',q.nama,0,v=>v&&u({nama:v})))]),
    Transform:[...v3('Position',q.pos,'pos'),...v3('Size',q.ukuran,'ukuran'),baris('Orientation Y',masukan('num',q.rotY,0,v=>u({rotY:v??0})))]};hapus=()=>cmd('hapus_part',{id})}}
 else if(k==='objek'){const o=E?.data().find(o=>o.id===id);if(o){cls='Model';nama=o.n;const ubah=()=>{E.set([...E.data()]);S().onEditor(E.data());tampil()};
   bag={Data:data('Workspace',[baris('Name',masukan('str',o.n,0,v=>{if(v){o.n=v;ubah()}}))]),Transform:[...['x','y','z'].map(a=>baris('Position '+a.toUpperCase(),masukan('num',+o[a].toFixed(2),0,v=>{o[a]=v??o[a];ubah()}))),baris('Orientation Y',masukan('num',+(o.r*180/Math.PI).toFixed(1),0,v=>{o.r=(v??0)*Math.PI/180;ubah()}))]};hapus=()=>S().aksi('hapus')}}
 else if(k==='script'){if(id in P.scripts){cls='Script';bag.Data=data('ServerScriptService',[baris('Name',masukan('tetap',id))]);hapus=()=>cmd('hapus_script',{nama:id})}}
 else if(k==='gui'){const q=l.gui.find(q=>q.id===id);if(q){cls=q.cls;nama=q.nama;bag=bagianSkema(cls,id);
   const nm=baris('Name',masukan('str',q.nama,0,v=>{if(v){l.gui=l.gui.map(c=>c.id===id?{...c,nama:v}:c);simpan(l).then(tampil)}}));
   bag.Data=[...data(l.gui.find(c=>c.id===q.induk)?.nama||'StarterGui',[nm]),...(bag.Data||[])];hapus=()=>{l.gui=l.gui.filter(c=>c.id!==id&&c.induk!==id);simpan(l).then(tampil)}}}
 if(!cls){$('pj').textContent='Properties';$('pr').replaceChildren();return}
 $('pj').textContent=`Properties - ${cls} "${nama}"`;const q=saring.toLowerCase(),isi=[];
 for(const[judul,rows]of Object.entries(bag)){const cocok=rows.filter(r=>r.firstChild.textContent.toLowerCase().includes(q));if(!cocok.length)continue;const t=tutupBagian.has(judul);
  isi.push(DOM('div',{className:'bg',textContent:(t?'▸ ':'▾ ')+judul,onclick:()=>{t?tutupBagian.delete(judul):tutupBagian.add(judul);tampil()}}),...(t?[]:cocok))}
 if(isi.some(r=>r.textContent.includes(' *')))isi.push(DOM('p',{textContent:'* disimpan di proyek, belum berpengaruh pada game ini'}));
 if(hapus)isi.push(DOM('button',{className:'hp',textContent:'Hapus',onclick:hapus}));
 $('pr').replaceChildren(...isi)}
function tampil(){if(!P)return;const s=$('pr').scrollTop;pohon();properti();$('pr').scrollTop=s}
$('exq').oninput=ev=>{cari=ev.target.value;tampil()};$('prq').oninput=ev=>{saring=ev.target.value;tampil()};
window.Exp={tampil,dipilih(id){pilihan=id==null?{k:'layanan',id:'Workspace'}:{k:P?.parts.some(q=>q.id===id)?'part':'objek',id};if(id!=null)buka.add('Workspace');tampil()}};
})();
