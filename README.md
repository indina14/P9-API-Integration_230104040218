# Praktikum #9: Web Service Engineering (WSE) 20251
## Integrasi API Eksternal dengan Node.js (Struktur Modular)

Proyek ini adalah backend Node.js yang dibangun secara modular untuk mengintegrasikan dua layanan API eksternal: **REST Countries** (data negara) dan **OpenWeatherMap** (data cuaca).

### 👤 Identitas
- **Nama:** Indina Nor Azizah
- **NIM:** 230104040218
- **Dosen Pengampu:** Muhayat, M.IT

### 📂 Struktur Folder
Proyek ini menggunakan arsitektur modular untuk memisahkan logika bisnis:
- `src/routes/`: Definisi endpoint/rute API.
- `src/controllers/`: Menangani validasi request dan format response.
- `src/services/`: Logika pemanggilan API eksternal (Axios).
- `src/middleware/`: Penanganan error 404 dan global error.
- `src/utils/`: Utilitas pendukung seperti Caching (`node-cache`) dan HTTP Client.
- `src/docs/`: Dokumentasi API menggunakan Swagger UI.

### 🚀 Fitur Utama
1. **Data Negara:** Mengambil informasi negara (bendera, populasi, region) melalui REST Countries API.
2. **Data Cuaca:** Mengambil informasi cuaca kota secara real-time melalui OpenWeatherMap API.
3. **Caching:** Mengurangi latensi dan beban API eksternal menggunakan `node-cache` (TTL 60-300 detik).
4. **Logging:** Monitoring setiap request yang masuk menggunakan `morgan`.
5. **Swagger Documentation:** Dokumentasi interaktif yang dapat diakses langsung melalui browser.

### 🛠️ Cara Instalasi
1. Clone atau masuk ke direktori proyek.
2. Instal dependensi:
   ```bash
   npm install