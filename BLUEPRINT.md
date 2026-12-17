# Blueprint Arsitektur — EduQuiz Remake (Tahap 2)

## 1. Tujuan Teknis
- Mobile-first dan ringan untuk perangkat RAM 3 GB (Android 11 / Samsung Galaxy A02).
- Tidak menggunakan `localStorage` sebagai database utama; penyimpanan utama menggunakan **Firebase Authentication** + **Cloud Firestore**.
- API key AI (**Google Gemini API**) hanya berada di server (**Netlify Functions**), tidak pernah di frontend.

## 2. Skema Koleksi Cloud Firestore
- `users/{uid}` — profil dasar (`displayName`, `photoURL`, `gradeLevel`, `totalXp`, `streak`, `createdAt`, `updatedAt`).
- `users/{uid}/history/{sessionId}` — riwayat permainan terpaginasi (`playedAt` desc, `gameId`, `subjectId`, `score`, `correct`, `total`, `durationSec`, `xpEarned`).
- `users/{uid}/stats_subjects/{subjectId}` — agregasi statistik nyata per mata pelajaran.
- `users/{uid}/stats_games/{gameId}` — agregasi statistik nyata per game engine.
- `users/{uid}/favorites/{subjectId}` — mata pelajaran favorit pengguna.
- `users/{uid}/seen_questions/{fingerprint}` — pencatatan hash soal yang pernah ditampilkan agar tidak berulang.
- `users/{uid}/achievements/{achievementId}` — pencapaian yang sudah terbuka.
- `leaderboard/{uid}_{periodKey}` — papan peringkat berbasis periode (`periodKey`: `all` | `YYYY-MM`).
- `questions/{questionId}` — soal tervalidasi dari backend AI (`subject_id`, `topic_id`, `grade_level`, `difficulty`, `question`, `options`, `correct_answer`, `explanation`, `content_fingerprint`, `created_at`).

## 3. Kontrak API Backend AI (`POST /api/generate-questions`)
- **Request**: `{ subjectId, subjectName, level, grade, topic, subtopic?, difficulty, gameType, count, regionalLanguage?, excludeFingerprints? }`
- **Response**: `{ questions: Question[], modelUsed: string, generatedAt: string }`
- **Proteksi**: Validasi input Zod, batas batch (`count <= 20`), timeout 20 detik, penanganan HTTP `429` (rate limit), deduplikasi `content_fingerprint` (SHA-256).

## 4. Registri Game Engine (`game_id` Unik)
1. `quiz_classic` — Kuis Klasik santai tanpa batas waktu ketat dengan pembahasan.
2. `time_attack_classic` — Jawab cepat 20 detik/soal dengan bonus kecepatan.
3. `time_attack_survival` — Bertahan dengan 3 nyawa; salah mengurangi nyawa.
4. `time_attack_endless` — Tanpa batas soal sampai nyawa habis / berhenti.
5. `mixed_subject_quiz` — Gabungan minimal 2 mata pelajaran pilihan.
6. `true_false_blitz` — Tebak Benar / Salah cepat.

## 5. Sistem Desain Minimalis
- Mode terang: latar `#F8F6F2`, permukaan `#FFFFFF`, teks utama `#182033`, aksen `#E9721B`.
- Mode gelap: latar `#14171F`, permukaan `#1D222E`, teks utama `#EEF1F7`, aksen `#FF9642`.
- Font sistem (`system-ui`, `Segoe UI`, `Roboto`, sans-serif) agar tidak membebani memori/jaringan.
- Mendukung `prefers-reduced-motion` dan pengaturan mode animasi (`full` | `min` | `opt`).
