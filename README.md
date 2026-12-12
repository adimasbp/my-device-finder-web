# My Device Finder (Web PWA)

Antarmuka web statis (PWA) bergaya iOS 27 Liquid Glass Light untuk memantau status baterai, jaringan, papan klip lintas perangkat, serta membunyikan perangkat Android & iOS secara langsung melalui Supabase Realtime dan Bark Critical Alert.

## Keamanan
Repository ini hanya berisi aset statis PWA (`index.html`, `manifest.json`, `sw.js`, `icons/`).
Tidak ada kredensial server (`.env`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `BRIDGE_SECRET`, `bark_key`, maupun sesi iCloud) yang disimpan di dalam repository ini. Semua kredensial hanya disimpan secara lokal di `localStorage` masing-masing browser/perangkat.

## Deploy ke GitHub Pages
1. Inisialisasi git di folder ini, commit seluruh file statis (`index.html`, `manifest.json`, `sw.js`, `icons/`, `.nojekyll`, `README.md`), lalu push ke branch `main` di repository GitHub Anda.
2. Buka **Settings -> Pages** di repository GitHub, pilih **Deploy from a branch** (`main` / `(root)`), lalu simpan.
3. Buka URL HTTPS GitHub Pages Anda di Safari (iPhone) atau Chrome (Android).

## Setup Cepat 1-Klik di HP / Browser
1. Buka server lokal My Device Finder di jaringan Wi-Fi toko (`http://<IP-Laptop>:8788`).
2. Ketuk ikon **Pengaturan** di kanan atas, lalu pilih **Salin Kode Setup untuk Versi Online**.
3. Buka versi HTTPS GitHub Pages di Safari iPhone / browser HP, ketuk ikon **Pengaturan**, tempel Kode Setup pada kolom **Tempel Kode Setup (JSON / Base64)**, lalu ketuk **Terapkan Kode Setup**.
4. Di Safari iOS, ketuk tombol **Share -> Add to Home Screen** agar tampil penuh seperti aplikasi native.
