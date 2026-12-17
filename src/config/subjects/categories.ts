import type { SubjectCategory } from '../../types';

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  { id: 'agama', order: 1, name: 'Pendidikan Agama dan Budi Pekerti', description: 'PAI serta mata pelajaran keagamaan Madrasah.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#0F766E' },
  { id: 'kewarganegaraan', order: 2, name: 'Kewarganegaraan dan Karakter', description: 'Pancasila, kewarganegaraan, projek karakter, dan konseling.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#B45309' },
  { id: 'bahasa', order: 3, name: 'Bahasa dan Sastra', description: 'Bahasa Indonesia, Inggris, asing, sastra, dan bahasa daerah.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#1D4ED8' },
  { id: 'matematika', order: 4, name: 'Matematika', description: 'Matematika umum/wajib dan tingkat lanjut/peminatan.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#C2410C' },
  { id: 'ipa', order: 5, name: 'Ilmu Pengetahuan Alam', description: 'IPAS, IPA Terpadu, Fisika, Kimia, dan Biologi.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#15803D' },
  { id: 'ips', order: 6, name: 'Ilmu Pengetahuan Sosial', description: 'IPS Terpadu, Sejarah, Geografi, Ekonomi, Sosiologi, dan Antropologi.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#9A3412' },
  { id: 'informatika', order: 7, name: 'Teknologi dan Informatika', description: 'TIK, Informatika, serta Koding dan Kecerdasan Artifisial.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#0369A1' },
  { id: 'seni-prakarya', order: 8, name: 'Seni, Budaya, dan Prakarya', description: 'SBdP, Seni Budaya, cabang seni, Prakarya, dan PKWU.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#A21CAF' },
  { id: 'pjok', order: 9, name: 'Olahraga dan Kesehatan', description: 'Pendidikan jasmani, kebugaran, dan kesehatan.', levels: ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'], color: '#BE123C' },
  { id: 'smk-umum', order: 10, name: 'Kejuruan SMK — Umum Kejuruan', description: 'Fondasi program keahlian, PKK, dan PKL.', levels: ['SMK'], color: '#475569' },
  { id: 'smk-konstruksi', order: 11, name: 'SMK — Teknologi Konstruksi dan Properti', description: 'Perawatan gedung, sipil, perumahan, BIM, dan furnitur.', levels: ['SMK'], color: '#92400E' },
  { id: 'smk-manufaktur', order: 12, name: 'SMK — Teknologi Manufaktur dan Rekayasa', description: 'Pemesinan, pengelasan, perkapalan, otomotif, elektronika, penerbangan, tekstil, dan kimia industri.', levels: ['SMK'], color: '#334155' },
  { id: 'smk-energi', order: 13, name: 'SMK — Energi dan Pertambangan', description: 'Ketenagalistrikan, HVAC, energi terbarukan, geologi, dan migas.', levels: ['SMK'], color: '#B45309' },
  { id: 'smk-ti', order: 14, name: 'SMK — Teknologi Informasi', description: 'RPL, gim, SIJA, TKJ, dan telekomunikasi.', levels: ['SMK'], color: '#0284C7' },
  { id: 'smk-kesehatan', order: 15, name: 'SMK — Kesehatan dan Pekerjaan Sosial', description: 'Keperawatan, dental, farmasi, laboratorium medik, dan pekerja sosial.', levels: ['SMK'], color: '#0D9488' },
  { id: 'smk-agribisnis', order: 16, name: 'SMK — Agribisnis dan Agriteknologi', description: 'Tanaman, peternakan, perikanan, pengolahan hasil, mekanisasi, dan kehutanan.', levels: ['SMK'], color: '#166534' },
  { id: 'smk-kemaritiman', order: 17, name: 'SMK — Kemaritiman', description: 'Nautika dan teknika kapal penangkap ikan serta kapal niaga.', levels: ['SMK'], color: '#1E40AF' },
  { id: 'smk-bisnis', order: 18, name: 'SMK — Bisnis dan Manajemen', description: 'Pemasaran, bisnis digital, perkantoran, logistik, akuntansi, dan perbankan.', levels: ['SMK'], color: '#6D28D9' },
  { id: 'smk-pariwisata', order: 19, name: 'SMK — Pariwisata', description: 'Wisata, ekowisata, perhotelan, kuliner, tata kecantikan, dan spa.', levels: ['SMK'], color: '#C026D3' },
  { id: 'smk-seni-ekraf', order: 20, name: 'SMK — Seni dan Ekonomi Kreatif', description: 'Seni rupa, DKV, fotografi/videografi, kriya, busana, seni pertunjukan, penyiaran, film, dan animasi.', levels: ['SMK'], color: '#9D174D' },
];
