# Kelana Studio (aplikasi desktop)
Perlu Node.js 20+.

    npm install
    npm start

Place disimpan di Documents/KelanaPlaces/<nama>/ (game.html + place.json). File asli tidak diubah.

Kamera: seret = putar, scroll = zoom, WASD + Q/E = gerak (klik viewport dulu).

## MCP
Tambahkan ke konfigurasi klien MCP (Studio harus terbuka):

    {"mcpServers":{"kelana":{"command":"node","args":["/path/ke/kelana-studio/mcp.js"]}}}

Jika folder Documents Anda dipindah (mis. OneDrive), set env KELANA_KONEKSI ke lokasi .koneksi.json.

## Keamanan
Hanya buka game, script, dan plugin yang Anda percaya: semuanya berjalan dengan akses penuh ke Studio.

## Game "Dunia Fantasy Kelana"
Impor file HTML game, lalu: Toolbox untuk menyisipkan model, Move untuk panah 6 arah, Rotate untuk memutar.
Kamera: seret = putar, seret kanan = geser, scroll = zoom. Klik model untuk memilih.

## Explorer & Properties
- Workspace, Lighting (+ Atmosphere, Sky, Bloom, DepthOfField, SunRays), ServerScriptService, StarterGui, dll.
- Tombol + pada Workspace/ServerScriptService/StarterGui/ScreenGui menambah Part, Script, atau UI.
- Script dan StarterGui berjalan saat Play. Di script: dunia.part(nama), dunia.gui(nama), dunia.tiapFrame(fn).
- Properti bertanda * hanya disimpan di proyek dan belum berpengaruh.
