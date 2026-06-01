# Smart Security Face Recognition Website

Proyek sistem keamanan berbasis pengenalan wajah menggunakan Node.js, Express, dan MySQL dengan arsitektur MVC.

## Fitur
- **Dashboard Modern**: Statistik wajah terdaftar, aktivitas hari ini, dan wajah asing.
- **Manajemen Wajah**: CRUD (Create, Read, Update, Delete) data wajah beserta upload foto.
- **Monitoring**: Halaman monitoring kamera real-time (placeholder).
- **Riwayat Aktivitas**: Log setiap deteksi wajah yang terekam.
- **Autentikasi**: Login admin yang aman menggunakan bcrypt.

## Teknologi
- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS (Tailwind), JavaScript, EJS
- **Database**: MySQL
- **Library**: Multer (upload), Bcryptjs (hash), Express-Session

## Cara Instalasi

1. **Clone/Download Proyek**
   Pastikan Anda sudah berada di folder proyek.

2. **Install Dependensi**
   ```bash
   npm install
   ```

3. **Konfigurasi Database**
   - Buat database di MySQL bernama `smart_security_db`.
   - Sesuaikan konfigurasi di file `.env`.

4. **Seed Database**
   Jalankan perintah berikut untuk membuat table dan user admin default:
   ```bash
   npm run seed
   ```
   *Akun Default:*
   - Username: `admin`
   - Password: `admin123`

5. **Jalankan Aplikasi**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## Struktur Folder
- `config/`: Konfigurasi database.
- `controllers/`: Logika bisnis aplikasi.
- `models/`: Interaksi dengan database.
- `routes/`: Definisi endpoint URL.
- `views/`: Template tampilan (EJS).
- `public/`: File statis (CSS, JS, Images, Uploads).
- `middlewares/`: Middleware autentikasi dan upload.

## API untuk Perangkat (ESP32/Python)
- **Endpoint**: `POST /activities/api/log`
- **Body (Multipart Form-Data)**:
  - `face_id`: ID wajah (jika dikenal)
  - `status`: 'Recognized' atau 'Unknown'
  - `photo`: File foto hasil scan
