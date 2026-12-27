# Kingdom

Üç boyutlu şehir kurma ve savunma oyunu (Three.js + Electron).

## Tarayıcıda oyna (GitHub Pages)
1. Bu klasördeki dosyaları GitHub deposunun ana dizinine yükle.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch: `main`, klasör: `/ (root)` seç, kaydet.
3. Birkaç dakika sonra `https://KULLANICI-ADIN.github.io/DEPO-ADI/` adresinden oyun açılır (telefonda da çalışır).

## Uygulama olarak yükle (PWA)
GitHub Pages adresini telefonda Chrome ile aç → menü (⋮) → **Ana ekrana ekle / Uygulamayı yükle**. iPhone'da Safari → Paylaş → **Ana Ekrana Ekle**. Kingdom logosuyla ana ekrana eklenir, tam ekran ve yatay açılır, ilk açılıştan sonra internetsiz de çalışır.

## Online mod
Ana menü → Online → "Yeni oda" ile kod al, arkadaşın aynı kodla "Odaya katıl". İnternet gerekir (PeerJS/WebRTC, kendi sunucun gerekmez).

## Bilgisayarda oyna (Windows)
- `OYNA.bat` → Electron penceresinde açar (Node.js kurulu olmalı: https://nodejs.org).
- `EXE-YAP.bat` → `dist` klasörüne taşınabilir `.exe` oluşturur.

## Dosyalar
- `index.html`: oyun mantığı ve arayüz
- `gfx.js`: ışık, gökyüzü ve görüntü efektleri
- `kr4.js`: bina, karakter ve hayvan kütüphanesi
- `world4.js`: arazi, çimen, su, sis
- `game5.js`: üretim zincirleri, halk sınıfları, nehir, yeni birlik ve olaylar
- `assets4.js` … `assets7.js`: modeller ve dokular (~11 MB), `sounds.js`: ses efektleri
- `three.min.js`: Three.js r128

## Emeği geçenler
3B modeller, dokular ve animasyonlar bu oyun için yapıldı (Blender + Python). Ses efektleri: [Kenney.nl](https://kenney.nl) (CC0).
