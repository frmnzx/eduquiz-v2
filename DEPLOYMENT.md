# Panduan Setup & Deployment EduQuiz v2

## 1. Environment Variables
Salin `.env.example` menjadi `.env` untuk pengujian lokal (jangan di-commit ke Git):

```env
# Firebase Web App Config (Proyek Firebase BARU)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Backend Serverless AI (Google Gemini API - Free Tier)
# JANGAN gunakan prefix VITE_ agar tidak terekspos ke frontend
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
```

## 2. Setup Proyek Firebase Baru
1. Buat proyek baru di Firebase Console.
2. Aktifkan **Authentication** (Google Sign-In / metode yang diinginkan).
3. Aktifkan **Cloud Firestore** dalam mode produksi.
4. Salin konfigurasi Web App ke variabel `VITE_FIREBASE_*` di `.env` dan di dashboard Netlify.
5. Terapkan aturan keamanan dan indeks dari repositori:
   - `firestore.rules`
   - `firestore.indexes.json`
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```

## 3. Setup Google Gemini API (Free Tier)
1. Buat API key di Google AI Studio.
2. Masukkan key ke **Environment Variables** di dashboard Netlify dengan nama `GEMINI_API_KEY` (tanpa prefix `VITE_`).
3. `GEMINI_MODEL` bersifat opsional (default otomatis: `gemini-2.5-flash`).

## 4. Pengujian Lokal & Build Produksi
```bash
npm install
npm run typecheck
npm test
npm run build
```

Untuk menguji fungsi serverless `/api/generate-questions` secara lokal bersama frontend, jalankan menggunakan Netlify CLI (`netlify dev`).

## 5. Deploy ke Netlify
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: `netlify/functions`
- Seluruh konfigurasi redirect `/api/*` → `/.netlify/functions/:splat` dan SPA fallback sudah tersedia di `netlify.toml`.
