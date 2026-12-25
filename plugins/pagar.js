// Contoh plugin. Nama berawalan plugin_ muncul sebagai tombol, dan juga jadi tool MCP/AI.
module.exports=({daftar,cmds})=>daftar('plugin_pagar','Buat pagar 8 tiang',{},()=>{for(let i=0;i<8;i++)cmds.buat_part.fn({nama:'Tiang'+(i+1),pos:[i*1.5,.75,0],ukuran:[.3,1.5,.3],warna:'#7a5030'});return 'ok'});
