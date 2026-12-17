import type { GameDefinition } from '../../types';

export const GAME_REGISTRY: GameDefinition[] = [
  {
    game_id: 'quiz_classic',
    name: 'Quiz Klasik',
    shortDesc: 'Latihan terfokus tanpa batas waktu dengan pembahasan lengkap setiap soal.',
    rules: [
      'Pilihan ganda 4 opsi sesuai topik dan jenjang.',
      'Tidak ada batas waktu per soal — cocok untuk belajar santai.',
      'Jawaban benar beruntun memberi bonus poin streak.',
    ],
    mechanics: 'Akurasi + Bonus Streak',
    iconName: 'BookOpenCheck',
    accentColor: '#1D5CA8',
    defaultQuestionCount: 10,
    timePerQuestionSec: null,
    lives: null,
    supportsMixedSubjects: false,
  },
  {
    game_id: 'time_attack_classic',
    name: 'Time Attack Klasik',
    shortDesc: 'Uji kecepatan berpikir dengan hitung mundur 15 detik di setiap soal.',
    rules: [
      'Setiap soal memiliki batas waktu 15 detik.',
      'Semakin cepat menjawab benar, semakin besar bonus kecepatan.',
      'Waktu habis otomatis dihitung salah dan lanjut ke soal berikutnya.',
    ],
    mechanics: 'Timer 15 dtk + Bonus Kecepatan',
    iconName: 'Timer',
    accentColor: '#E9721B',
    defaultQuestionCount: 10,
    timePerQuestionSec: 15,
    lives: null,
    supportsMixedSubjects: false,
  },
  {
    game_id: 'time_attack_survival',
    name: 'Time Attack Survival',
    shortDesc: 'Bertahan selama mungkin dengan 3 nyawa dan batas waktu 12 detik per soal.',
    rules: [
      'Kamu mulai dengan 3 nyawa (hati).',
      'Salah menjawab atau waktu habis mengurangi 1 nyawa.',
      'Sesi berakhir ketika nyawa habis atau semua soal selesai.',
    ],
    mechanics: '3 Nyawa + Timer 12 dtk',
    iconName: 'Heart',
    accentColor: '#B42318',
    defaultQuestionCount: 15,
    timePerQuestionSec: 12,
    lives: 3,
    supportsMixedSubjects: false,
  },
  {
    game_id: 'time_attack_endless',
    name: 'Time Attack Endless',
    shortDesc: 'Tantangan tanpa henti 10 detik per soal. Sekali salah atau telat, sesi selesai.',
    rules: [
      'Batas waktu 10 detik per soal dengan ritme cepat.',
      'Soal baru otomatis dimuat per batch selama kamu terus benar.',
      'Sesi berhenti saat satu jawaban salah atau waktu habis.',
    ],
    mechanics: '1 Nyawa + Batch Tanpa Henti',
    iconName: 'Infinity',
    accentColor: '#7C3AED',
    defaultQuestionCount: 5,
    timePerQuestionSec: 10,
    lives: 1,
    supportsMixedSubjects: false,
  },
  {
    game_id: 'mixed_subject_quiz',
    name: 'Campuran Mapel',
    shortDesc: 'Latihan lintas mata pelajaran acak sesuai jenjang pilihanmu.',
    rules: [
      'Soal diambil secara dinamis dari beberapa mata pelajaran sekaligus.',
      'Cocok untuk mengasah pengetahuan umum dan kesiapan ujian.',
      'Skor dihitung dari akurasi dan konsistensi jawaban.',
    ],
    mechanics: 'Lintas Mapel Dinamis',
    iconName: 'Shuffle',
    accentColor: '#0F766E',
    defaultQuestionCount: 8,
    timePerQuestionSec: 20,
    lives: null,
    supportsMixedSubjects: true,
  },
  {
    game_id: 'true_false_blitz',
    name: 'Benar/Salah Blitz',
    shortDesc: 'Putuskan cepat apakah pernyataan yang muncul Benar atau Salah dalam 8 detik.',
    rules: [
      'Hanya 2 pilihan: Benar atau Salah.',
      'Batas waktu 8 detik per pernyataan.',
      'Menguji ketelitian konsep inti secara cepat.',
    ],
    mechanics: '2 Opsi + Timer 8 dtk',
    iconName: 'Zap',
    accentColor: '#CA8A04',
    defaultQuestionCount: 10,
    timePerQuestionSec: 8,
    lives: null,
    supportsMixedSubjects: false,
  },
];

const GAME_MAP = new Map<string, GameDefinition>(
  GAME_REGISTRY.map((g) => [g.game_id, g])
);

export function getGameById(gameId: string): GameDefinition | undefined {
  return GAME_MAP.get(gameId);
}
