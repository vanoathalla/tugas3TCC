# Panduan Deployment - Tugas 3

**Skenario:** Backend (Express.js) → App Engine | Frontend (React) → Cloud Run

---

## Persiapan Awal

1. Install [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)
2. Login ke akun GCP:
   ```bash
   gcloud auth login
   ```
3. Set project GCP kamu:
   ```bash
   gcloud config set project g-43-491016
   ```
4. Enable API yang dibutuhkan:
   ```bash
   gcloud services enable appengine.googleapis.com run.googleapis.com cloudbuild.googleapis.com
   ```

---

## Langkah 1 — Buat Database di phpMyAdmin

1. Buka https://phpmyadmin.co/
2. Login dengan:
   - Username: `admin`
   - Password: `mypassword`
3. Klik **"New"** di sidebar kiri
4. Buat database dengan nama: `notes_123230150`
5. Screenshot halaman database untuk dokumentasi

---

## Langkah 2 — Deploy Backend ke App Engine

```bash
cd "tugas 3/backend"

# Install dependencies
npm install

# Set project dulu (wajib!)
gcloud config set project g-43-491016

# Deploy ke App Engine
gcloud app deploy app.yaml --quiet
```

Setelah selesai, URL backend kamu:
```
https://g-43-491016.et.r.appspot.com
```

Uji backend:
```
GET https://g-43-491016.et.r.appspot.com/notes
```

> **Catatan:** Format URL App Engine bisa berbeda tergantung region yang dipilih saat pertama kali setup App Engine. Cek URL yang muncul di output terminal setelah deploy selesai.

---

## Langkah 3 — Deploy Frontend ke Cloud Run

Gunakan Cloud Build (tanpa perlu Docker lokal):

```bash
cd "tugas 3/frontend"

# Submit build ke Cloud Build
gcloud builds submit \
  --tag gcr.io/g-43-491016/notes-frontend \
  --substitutions=_VITE_API_URL=https://g-43-491016.et.r.appspot.com

# Deploy ke Cloud Run
gcloud run deploy notes-frontend \
  --image gcr.io/g-43-491016/notes-frontend \
  --platform managed \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --port 8080
```

Setelah selesai, catat URL frontend yang muncul dari output terminal.

---

## Langkah 4 — Uji Aplikasi

### Uji Backend (Postman / REST Client)

| Method | Endpoint | Body |
|--------|----------|------|
| GET | `https://g-43-491016.et.r.appspot.com/notes` | - |
| POST | `https://g-43-491016.et.r.appspot.com/notes` | `{"judul":"Test","isi":"Isi catatan"}` |
| PUT | `https://g-43-491016.et.r.appspot.com/notes/1` | `{"judul":"Edit","isi":"Isi baru"}` |
| DELETE | `https://g-43-491016.et.r.appspot.com/notes/1` | - |

### Uji Frontend
Buka URL Cloud Run di browser, pastikan bisa:
- Tambah catatan baru
- Melihat daftar catatan
- Edit catatan
- Hapus catatan

---

## Development Lokal

### Backend
```bash
cd "tugas 3/backend"
npm install
node server.js
# Berjalan di http://localhost:8080
```

### Frontend
```bash
cd "tugas 3/frontend"
npm install
# Buat file .env
echo "VITE_API_URL=http://localhost:8080" > .env
npm run dev
# Berjalan di http://localhost:5173
```
