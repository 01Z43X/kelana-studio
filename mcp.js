// MCP server (stdio). Studio harus sedang terbuka.
const fs=require('fs'),path=require('path'),os=require('os');
const FILE=process.env.KELANA_KONEKSI||path.join(os.homedir(),'Documents','KelanaPlaces','.koneksi.json');
async function api(n,a){const{port,token}=JSON.parse(fs.readFileSync(FILE));const r=await fetch(`http://127.0.0.1:${port}/api/${n}?t=${token}`,{method:'POST',body:JSON.stringify(a||{})}),j=await r.json();if(!r.ok)throw Error(j.error);return j}
require('readline').createInterface({input:process.stdin}).on('line',async l=>{
 let m;try{m=JSON.parse(l)}catch{return}
 if(m.id===undefined)return;
 const out=o=>process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:m.id,...o})+'\n');
 try{
  if(m.method==='initialize')out({result:{protocolVersion:m.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'kelana-studio',version:'0.1.0'}}});
  else if(m.method==='ping')out({result:{}});
  else if(m.method==='tools/list')out({result:{tools:await api('alat')}});
  else if(m.method==='tools/call'){try{const r=await api('perintah',{name:m.params.name,args:m.params.arguments});out({result:{content:[{type:'text',text:JSON.stringify(r)}]}})}catch(e){out({result:{content:[{type:'text',text:e.message}],isError:true}})}}
  else out({error:{code:-32601,message:'Metode tidak dikenal'}})
 }catch(e){out({error:{code:-32603,message:e.message}})}});
