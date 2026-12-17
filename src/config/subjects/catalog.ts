import type { EducationLevel, SubjectItem } from '../../types';

const ALL_LEVELS: EducationLevel[] = ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'];
const SMP_UP: EducationLevel[] = ['SMP', 'SMA', 'SMK', 'Madrasah'];
const SMA_SMK: EducationLevel[] = ['SMA', 'SMK', 'Madrasah'];
const SMA_MA: EducationLevel[] = ['SMA', 'Madrasah'];
const SMK_ONLY: EducationLevel[] = ['SMK'];
const MADRASAH_ONLY: EducationLevel[] = ['Madrasah'];

function s(
  id: string,
  name: string,
  categoryId: string,
  levels: EducationLevel[],
  color: string,
  iconName: string,
  keywords: string[] = [],
  extra: Partial<Pick<SubjectItem, 'contextNote' | 'hasRegionalDropdown' | 'isPopular'>> = {}
): SubjectItem {
  return { id, name, categoryId, levels, color, iconName, keywords, ...extra };
}

export const SUBJECT_CATALOG: SubjectItem[] = [
  // 1. Pendidikan Agama dan Budi Pekerti
  s('pai', 'Pendidikan Agama Islam dan Budi Pekerti', 'agama', ALL_LEVELS, '#0F766E', 'MoonStar', ['pai', 'islam', 'agama', 'budi pekerti'], { isPopular: true }),
  s('alquran-hadis', 'Al-Quran Hadis (Madrasah)', 'agama', MADRASAH_ONLY, '#0D9488', 'BookOpenText', ['quran', 'hadis', 'madrasah', 'tafsir'], { contextNote: 'Kurikulum Madrasah (MI/MTs/MA).' }),
  s('akidah-akhlak', 'Akidah Akhlak (Madrasah)', 'agama', MADRASAH_ONLY, '#115E59', 'HeartHandshake', ['akidah', 'akhlak', 'madrasah'], { contextNote: 'Kurikulum Madrasah (MI/MTs/MA).' }),
  s('fikih', 'Fikih (Madrasah)', 'agama', MADRASAH_ONLY, '#047857', 'Scale', ['fikih', 'fiqih', 'ibadah', 'madrasah'], { contextNote: 'Kurikulum Madrasah (MI/MTs/MA).' }),
  s('ski', 'Sejarah Kebudayaan Islam (Madrasah)', 'agama', MADRASAH_ONLY, '#065F46', 'Landmark', ['ski', 'sejarah islam', 'madrasah'], { contextNote: 'Kurikulum Madrasah (MI/MTs/MA).' }),

  // 2. Kewarganegaraan dan Karakter
  s('pendidikan-pancasila', 'Pendidikan Pancasila', 'kewarganegaraan', ALL_LEVELS, '#B45309', 'ShieldCheck', ['pancasila', 'karakter', 'kurikulum merdeka'], { contextNote: 'Penamaan Kurikulum Merdeka.' }),
  s('ppkn', 'Pendidikan Pancasila dan Kewarganegaraan (PPKn)', 'kewarganegaraan', ALL_LEVELS, '#92400E', 'Flag', ['ppkn', 'pkn', 'kewarganegaraan', 'uud'], { contextNote: 'Penamaan Kurikulum 2013 / KTSP.', isPopular: true }),
  s('p5', 'Projek Penguatan Profil Pelajar Pancasila (P5)', 'kewarganegaraan', ALL_LEVELS, '#D97706', 'UsersRound', ['p5', 'projek', 'profil pelajar pancasila']),
  s('bk', 'Bimbingan dan Konseling (BK)', 'kewarganegaraan', SMP_UP, '#CA8A04', 'MessageCircleHeart', ['bk', 'konseling', 'karier', 'karakter']),

  // 3. Bahasa dan Sastra
  s('bahasa-indonesia', 'Bahasa Indonesia', 'bahasa', ALL_LEVELS, '#1D4ED8', 'BookType', ['bindo', 'indonesia', 'bahasa'], { isPopular: true }),
  s('bahasa-indonesia-lanjut', 'Bahasa Indonesia Tingkat Lanjut', 'bahasa', SMA_MA, '#1E40AF', 'BookMarked', ['bindo lanjut', 'bahasa indonesia tingkat lanjut'], { contextNote: 'Mata pelajaran pilihan/peminatan SMA/MA.' }),
  s('bahasa-inggris', 'Bahasa Inggris', 'bahasa', ALL_LEVELS, '#2563EB', 'Languages', ['bing', 'english', 'inggris'], { isPopular: true }),
  s('bahasa-inggris-lanjut', 'Bahasa Inggris Tingkat Lanjut', 'bahasa', SMA_MA, '#1E3A8A', 'Globe2', ['english advanced', 'inggris lanjut'], { contextNote: 'Mata pelajaran pilihan/peminatan SMA/MA.' }),
  s('sastra-indonesia', 'Bahasa dan Sastra Indonesia', 'bahasa', SMA_MA, '#3B82F6', 'Feather', ['sastra indonesia', 'puisi', 'prosa']),
  s('sastra-inggris', 'Bahasa dan Sastra Inggris', 'bahasa', SMA_MA, '#0284C7', 'BookA', ['sastra inggris', 'literature']),
  s('sastra-arab', 'Bahasa dan Sastra Arab', 'bahasa', SMA_SMK, '#0F766E', 'ScrollText', ['arab', 'bahasa arab', 'sastra arab']),
  s('sastra-jepang', 'Bahasa dan Sastra Jepang', 'bahasa', SMA_SMK, '#DC2626', 'Sunrise', ['jepang', 'nihongo', 'hiragana', 'kanji']),
  s('sastra-mandarin', 'Bahasa dan Sastra Mandarin', 'bahasa', SMA_SMK, '#B91C1C', 'Stamp', ['mandarin', 'tiongkok', 'hanzi']),
  s('sastra-korea', 'Bahasa dan Sastra Korea', 'bahasa', SMA_SMK, '#4F46E5', 'MessageSquareText', ['korea', 'hangul', 'bahasa korea']),
  s('sastra-jerman', 'Bahasa dan Sastra Jerman', 'bahasa', SMA_SMK, '#4338CA', 'Compass', ['jerman', 'deutsch']),
  s('sastra-prancis', 'Bahasa dan Sastra Prancis', 'bahasa', SMA_SMK, '#7C3AED', 'Sparkles', ['prancis', 'francais', 'french']),
  s('bahasa-daerah', 'Bahasa Daerah', 'bahasa', ALL_LEVELS, '#0E7490', 'MapPin', ['bahasa daerah', 'muatan lokal', 'jawa', 'sunda', 'bali', 'madura', 'bugis', 'makassar', 'batak', 'minangkabau'], { hasRegionalDropdown: true, contextNote: 'Pilih bahasa daerah spesifik melalui dropdown.' }),

  // 4. Matematika
  s('matematika-umum', 'Matematika (Umum / Wajib)', 'matematika', ALL_LEVELS, '#C2410C', 'Calculator', ['mtk', 'matematika', 'wajib', 'umum', 'hitung'], { isPopular: true }),
  s('matematika-lanjut', 'Matematika Tingkat Lanjut (Peminatan)', 'matematika', SMA_MA, '#9A3412', 'Sigma', ['mtk lanjut', 'peminatan', 'kalkulus', 'vektor'], { contextNote: 'Mata pelajaran peminatan/pilihan SMA/MA.' }),

  // 5. Ilmu Pengetahuan Alam
  s('ipas', 'Ilmu Pengetahuan Alam dan Sosial (IPAS)', 'ipa', ['SD', 'SMK'], '#15803D', 'Sprout', ['ipas', 'sd', 'kurikulum merdeka'], { contextNote: 'Mapel integrasi IPA & IPS pada SD (dan Proyek IPAS SMK).' }),
  s('ipa-terpadu', 'Ilmu Pengetahuan Alam (IPA Terpadu)', 'ipa', ['SMP', 'Madrasah'], '#16A34A', 'FlaskConical', ['ipa', 'sains', 'smp'], { isPopular: true }),
  s('fisika', 'Fisika', 'ipa', SMA_SMK, '#0284C7', 'Atom', ['fisika', 'physics', 'mekanika', 'listrik'], { isPopular: true }),
  s('kimia', 'Kimia', 'ipa', SMA_SMK, '#0D9488', 'TestTube2', ['kimia', 'chemistry', 'unsur', 'reaksi']),
  s('biologi', 'Biologi', 'ipa', SMA_SMK, '#166534', 'Dna', ['biologi', 'biology', 'sel', 'ekosistem']),

  // 6. Ilmu Pengetahuan Sosial
  s('ips-terpadu', 'Ilmu Pengetahuan Sosial (IPS Terpadu)', 'ips', ['SMP', 'Madrasah'], '#9A3412', 'Globe', ['ips', 'sosial', 'smp'], { isPopular: true }),
  s('sejarah', 'Sejarah', 'ips', SMA_SMK, '#7C2D12', 'History', ['sejarah', 'history', 'kurikulum merdeka']),
  s('sejarah-indonesia', 'Sejarah Indonesia', 'ips', SMA_SMK, '#92400E', 'Landmark', ['sejarah indonesia', 'nusantara', 'kemerdekaan']),
  s('sejarah-dunia', 'Sejarah Dunia / Peminatan', 'ips', SMA_MA, '#78350F', 'Map', ['sejarah dunia', 'peminatan']),
  s('geografi', 'Geografi', 'ips', SMA_MA, '#047857', 'Mountain', ['geografi', 'peta', 'bumi']),
  s('ekonomi', 'Ekonomi', 'ips', SMA_SMK, '#B45309', 'TrendingUp', ['ekonomi', 'akuntansi', 'pasar']),
  s('sosiologi', 'Sosiologi', 'ips', SMA_MA, '#6D28D9', 'Users', ['sosiologi', 'masyarakat']),
  s('antropologi', 'Antropologi', 'ips', SMA_MA, '#7E22CE', 'TentTree', ['antropologi', 'budaya']),

  // 7. Teknologi dan Informatika
  s('tik', 'Teknologi Informasi dan Komunikasi (TIK)', 'informatika', SMP_UP, '#0369A1', 'Monitor', ['tik', 'komputer', 'teknologi']),
  s('informatika', 'Informatika', 'informatika', SMP_UP, '#0284C7', 'Cpu', ['informatika', 'algoritma', 'jaringan'], { isPopular: true }),
  s('koding-ka', 'Koding dan Kecerdasan Artifisial', 'informatika', ALL_LEVELS, '#2563EB', 'BrainCircuit', ['koding', 'ai', 'kecerdasan artifisial', 'pemrograman']),

  // 8. Seni, Budaya, dan Prakarya
  s('sbdp', 'Seni Budaya dan Prakarya (SBdP)', 'seni-prakarya', ['SD', 'Madrasah'], '#A21CAF', 'Palette', ['sbdp', 'sd', 'seni']),
  s('seni-budaya', 'Seni Budaya', 'seni-prakarya', SMP_UP, '#9333EA', 'Brush', ['seni budaya', 'kesenian']),
  s('seni-musik-umum', 'Seni Musik', 'seni-prakarya', ALL_LEVELS, '#C026D3', 'Music', ['musik', 'umum'], { contextNote: 'Mata pelajaran umum/pilihan (berbeda dengan kejuruan SMK).' }),
  s('seni-rupa-umum', 'Seni Rupa', 'seni-prakarya', ALL_LEVELS, '#DB2777', 'Paintbrush', ['rupa', 'gambar', 'lukis']),
  s('seni-tari-umum', 'Seni Tari', 'seni-prakarya', ALL_LEVELS, '#E11D48', 'Sparkle', ['tari', 'umum'], { contextNote: 'Mata pelajaran umum/pilihan (berbeda dengan kejuruan SMK).' }),
  s('seni-teater-umum', 'Seni Teater', 'seni-prakarya', ALL_LEVELS, '#BE185D', 'Drama', ['teater', 'umum'], { contextNote: 'Mata pelajaran umum/pilihan (berbeda dengan kejuruan SMK).' }),
  s('prakarya', 'Prakarya', 'seni-prakarya', SMP_UP, '#B45309', 'Scissors', ['prakarya', 'kerajinan']),
  s('pkwu-budidaya', 'Prakarya dan Kewirausahaan (PKWU) - Budidaya', 'seni-prakarya', SMA_SMK, '#15803D', 'Leaf', ['pkwu', 'budidaya']),
  s('pkwu-kerajinan', 'Prakarya dan Kewirausahaan (PKWU) - Kerajinan', 'seni-prakarya', SMA_SMK, '#A16207', 'Hammer', ['pkwu', 'kerajinan']),
  s('pkwu-rekayasa', 'Prakarya dan Kewirausahaan (PKWU) - Rekayasa', 'seni-prakarya', SMA_SMK, '#475569', 'Wrench', ['pkwu', 'rekayasa']),
  s('pkwu-pengolahan', 'Prakarya dan Kewirausahaan (PKWU) - Pengolahan', 'seni-prakarya', SMA_SMK, '#C2410C', 'ChefHat', ['pkwu', 'pengolahan']),

  // 9. Olahraga dan Kesehatan
  s('pjok', 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)', 'pjok', ALL_LEVELS, '#BE123C', 'Activity', ['pjok', 'olahraga', 'penjas', 'kesehatan'], { isPopular: true }),

  // 10. Kejuruan SMK — Umum Kejuruan
  s('dasar-program-keahlian', 'Dasar-Dasar Program Keahlian', 'smk-umum', SMK_ONLY, '#334155', 'Layers', ['dpk', 'dasar kejuruan', 'smk']),
  s('pkk', 'Projek Kreatif dan Kewirausahaan (PKK)', 'smk-umum', SMK_ONLY, '#475569', 'Lightbulb', ['pkk', 'wirausaha', 'smk']),
  s('pkl', 'Praktik Kerja Lapangan (PKL)', 'smk-umum', SMK_ONLY, '#64748B', 'Briefcase', ['pkl', 'magang', 'prakerin', 'smk']),

  // 11. SMK — Teknologi Konstruksi dan Properti
  s('smk-perawatan-gedung', 'Teknik Perawatan Gedung', 'smk-konstruksi', SMK_ONLY, '#92400E', 'Building2', ['gedung', 'konstruksi']),
  s('smk-bangunan-sipil', 'Konstruksi dan Perawatan Bangunan Sipil', 'smk-konstruksi', SMK_ONLY, '#78350F', 'Construction', ['sipil', 'jembatan', 'jalan']),
  s('smk-konstruksi-perumahan', 'Teknik Konstruksi dan Perumahan', 'smk-konstruksi', SMK_ONLY, '#B45309', 'Home', ['perumahan', 'bangunan']),
  s('smk-dpib', 'Desain Pemodelan dan Informasi Bangunan', 'smk-konstruksi', SMK_ONLY, '#A16207', 'DraftingCompass', ['dpib', 'bim', 'cad', 'arsitektur']),
  s('smk-furnitur', 'Teknik Furnitur', 'smk-konstruksi', SMK_ONLY, '#854D0E', 'Armchair', ['furnitur', 'kayu', 'mebel']),

  // 12. SMK — Teknologi Manufaktur dan Rekayasa
  s('smk-pemesinan', 'Teknik Pemesinan', 'smk-manufaktur', SMK_ONLY, '#334155', 'Cog', ['mesin', 'bubut', 'cnc']),
  s('smk-mekanik-industri', 'Teknik Mekanik Industri', 'smk-manufaktur', SMK_ONLY, '#475569', 'Settings', ['mekanik', 'industri']),
  s('smk-pengecoran-logam', 'Teknik Pengecoran Logam', 'smk-manufaktur', SMK_ONLY, '#52525B', 'Flame', ['pengecoran', 'logam']),
  s('smk-gambar-mesin', 'Teknik Desain Gambar Mesin', 'smk-manufaktur', SMK_ONLY, '#3F3F46', 'Ruler', ['gambar mesin', 'cad']),
  s('smk-pengelasan', 'Teknik Pengelasan', 'smk-manufaktur', SMK_ONLY, '#B45309', 'Sparkles', ['las', 'welding']),
  s('smk-pengelasan-kapal', 'Teknik Pengelasan Kapal', 'smk-manufaktur', SMK_ONLY, '#0E7490', 'Ship', ['las kapal']),
  s('smk-kapal-baja', 'Teknik Konstruksi Kapal Baja', 'smk-manufaktur', SMK_ONLY, '#155E75', 'Anchor', ['kapal baja']),
  s('smk-kapal-non-baja', 'Teknik Konstruksi Kapal Non Baja', 'smk-manufaktur', SMK_ONLY, '#0891B2', 'Sailboat', ['kapal fiberglass', 'non baja']),
  s('smk-instalasi-mesin-kapal', 'Teknik Instalasi Pemesinan Kapal', 'smk-manufaktur', SMK_ONLY, '#0369A1', 'Gauge', ['mesin kapal']),
  s('smk-las-fabrikasi', 'Teknik Pengelasan dan Fabrikasi Logam', 'smk-manufaktur', SMK_ONLY, '#92400E', 'Anvil', ['fabrikasi', 'logam']),
  s('smk-teknik-logistik', 'Teknik Logistik', 'smk-manufaktur', SMK_ONLY, '#4F46E5', 'Package', ['logistik', 'gudang']),
  s('smk-pengendalian-produksi', 'Teknik Pengendalian Produksi', 'smk-manufaktur', SMK_ONLY, '#4338CA', 'ClipboardCheck', ['ppic', 'produksi']),
  s('smk-tata-kelola-logistik', 'Teknik Tata Kelola Logistik', 'smk-manufaktur', SMK_ONLY, '#3730A3', 'Truck', ['rantai pasok', 'logistik']),
  s('smk-mekanik-otomotif', 'Teknik Mekanik Otomotif', 'smk-manufaktur', SMK_ONLY, '#B91C1C', 'Wrench', ['otomotif', 'mekanik']),
  s('smk-tkr', 'Teknik Kendaraan Ringan', 'smk-manufaktur', SMK_ONLY, '#DC2626', 'Car', ['tkr', 'mobil', 'otomotif']),
  s('smk-tsm', 'Teknik Sepeda Motor', 'smk-manufaktur', SMK_ONLY, '#E11D48', 'Bike', ['tsm', 'motor', 'bengkel']),
  s('smk-alat-berat', 'Teknik Alat Berat', 'smk-manufaktur', SMK_ONLY, '#CA8A04', 'Forklift', ['alat berat', 'excavator']),
  s('smk-ototronik', 'Teknik Ototronik', 'smk-manufaktur', SMK_ONLY, '#BE123C', 'CircuitBoard', ['ototronik', 'ecu']),
  s('smk-bodi-kendaraan', 'Teknik Bodi Kendaraan Ringan', 'smk-manufaktur', SMK_ONLY, '#9F1239', 'SprayCan', ['bodi', 'cat mobil']),
  s('smk-elektronika-industri', 'Teknik Elektronika Industri', 'smk-manufaktur', SMK_ONLY, '#0284C7', 'Cpu', ['elektronika', 'industri']),
  s('smk-otomasi-industri', 'Teknik Otomasi Industri', 'smk-manufaktur', SMK_ONLY, '#0369A1', 'Bot', ['plc', 'otomasi']),
  s('smk-mekatronika', 'Teknik Mekatronika', 'smk-manufaktur', SMK_ONLY, '#1D4ED8', 'Microchip', ['mekatronika', 'robotika']),
  s('smk-audio-video', 'Teknik Audio Video', 'smk-manufaktur', SMK_ONLY, '#4F46E5', 'AudioLines', ['tav', 'audio', 'video']),
  s('smk-instrumentasi-medik', 'Instrumentasi Medik', 'smk-manufaktur', SMK_ONLY, '#0D9488', 'Stethoscope', ['alat medis', 'instrumentasi']),
  s('smk-airframe-powerplant', 'Airframe Powerplant', 'smk-manufaktur', SMK_ONLY, '#1E40AF', 'Plane', ['pesawat', 'airframe', 'powerplant']),
  s('smk-electrical-avionics', 'Electrical Avionics', 'smk-manufaktur', SMK_ONLY, '#1E3A8A', 'Radar', ['avionics', 'pesawat']),
  s('smk-perawatan-mesin-pesawat', 'Teknik Perawatan dan Perbaikan Mesin Pesawat Udara', 'smk-manufaktur', SMK_ONLY, '#312E81', 'PlaneTakeoff', ['mesin pesawat']),
  s('smk-rangka-pesawat', 'Teknik Konstruksi Rangka Pesawat Udara', 'smk-manufaktur', SMK_ONLY, '#3730A3', 'PlaneLanding', ['rangka pesawat']),
  s('smk-kelistrikan-pesawat', 'Teknik Kelistrikan Pesawat Udara', 'smk-manufaktur', SMK_ONLY, '#4338CA', 'Zap', ['listrik pesawat']),
  s('smk-elektronika-pesawat', 'Elektronika Pesawat Udara', 'smk-manufaktur', SMK_ONLY, '#4F46E5', 'Radio', ['elektronika pesawat']),
  s('smk-pemeliharaan-mekanik', 'Teknik Pemeliharaan Mekanik Industri', 'smk-manufaktur', SMK_ONLY, '#475569', 'Hammer', ['maintenance', 'mekanik']),
  s('smk-serat-filamen', 'Teknik Pembuatan Serat Filamen', 'smk-manufaktur', SMK_ONLY, '#7C3AED', 'Waves', ['tekstil', 'filamen']),
  s('smk-pembuatan-benang', 'Teknik Pembuatan Benang', 'smk-manufaktur', SMK_ONLY, '#6D28D9', 'Cylinder', ['tekstil', 'benang']),
  s('smk-pembuatan-kain', 'Teknik Pembuatan Kain', 'smk-manufaktur', SMK_ONLY, '#5B21B6', 'Grid3x3', ['tekstil', 'kain', 'tenun']),
  s('smk-penyempurnaan-tekstil', 'Teknik Penyempurnaan Tekstil', 'smk-manufaktur', SMK_ONLY, '#7E22CE', 'Droplets', ['tekstil', 'pencelupan']),
  s('smk-kimia-analisis', 'Kimia Analisis', 'smk-manufaktur', SMK_ONLY, '#0F766E', 'FlaskRound', ['kimia analisis', 'titrasi']),
  s('smk-apl', 'Analisis Pengujian Laboratorium', 'smk-manufaktur', SMK_ONLY, '#0D9488', 'Microscope', ['apl', 'lab']),
  s('smk-kimia-industri', 'Kimia Industri', 'smk-manufaktur', SMK_ONLY, '#115E59', 'Factory', ['kimia industri', 'proses']),
  s('smk-kimia-tekstil', 'Kimia Tekstil', 'smk-manufaktur', SMK_ONLY, '#155E75', 'Beaker', ['kimia tekstil']),

  // 13. SMK — Energi dan Pertambangan
  s('smk-titl', 'Teknik Instalasi Tenaga Listrik', 'smk-energi', SMK_ONLY, '#D97706', 'PlugZap', ['titl', 'listrik']),
  s('smk-pembangkit-listrik', 'Teknik Pembangkit Tenaga Listrik', 'smk-energi', SMK_ONLY, '#B45309', 'Zap', ['pembangkit', 'pln']),
  s('smk-jaringan-listrik', 'Teknik Jaringan Tenaga Listrik', 'smk-energi', SMK_ONLY, '#92400E', 'Cable', ['jaringan listrik', 'transmisi']),
  s('smk-hvac', 'Teknik Pemanasan, Tata Udara, dan Pendinginan (HVAC)', 'smk-energi', SMK_ONLY, '#0284C7', 'Wind', ['hvac', 'ac', 'pendingin']),
  s('smk-energi-surya-hidro-angin', 'Teknik Energi Surya, Hidro, dan Angin', 'smk-energi', SMK_ONLY, '#16A34A', 'SunMedium', ['ebt', 'surya', 'hidro', 'angin']),
  s('smk-energi-biomassa', 'Teknik Energi Biomassa', 'smk-energi', SMK_ONLY, '#15803D', 'FlameKindling', ['biomassa', 'bioenergi']),
  s('smk-geologi-pertambangan', 'Geologi Pertambangan', 'smk-energi', SMK_ONLY, '#78350F', 'Pickaxe', ['geologi', 'tambang']),
  s('smk-produksi-migas', 'Teknik Produksi Minyak dan Gas', 'smk-energi', SMK_ONLY, '#334155', 'Fuel', ['migas', 'produksi']),
  s('smk-pemboran-migas', 'Teknik Pemboran Minyak dan Gas', 'smk-energi', SMK_ONLY, '#475569', 'Drill', ['pemboran', 'drilling']),
  s('smk-pengolahan-migas', 'Teknik Pengolahan Minyak, Gas dan Petrokimia', 'smk-energi', SMK_ONLY, '#1E293B', 'Pipette', ['petrokimia', 'kilang']),

  // 14. SMK — Teknologi Informasi
  s('smk-rpl', 'Rekayasa Perangkat Lunak', 'smk-ti', SMK_ONLY, '#0284C7', 'Code2', ['rpl', 'pplg', 'coding', 'software'], { isPopular: true }),
  s('smk-pengembangan-gim', 'Pengembangan Gim', 'smk-ti', SMK_ONLY, '#7C3AED', 'Gamepad2', ['game dev', 'gim', 'unity']),
  s('smk-sija', 'Sistem Informasi, Jaringan, dan Aplikasi', 'smk-ti', SMK_ONLY, '#0369A1', 'Server', ['sija', 'cloud', 'jaringan']),
  s('smk-tkj', 'Teknik Komputer dan Jaringan', 'smk-ti', SMK_ONLY, '#1D4ED8', 'Network', ['tkj', 'tjkt', 'router', 'lan'], { isPopular: true }),
  s('smk-jaringan-akses', 'Teknik Jaringan Akses Telekomunikasi', 'smk-ti', SMK_ONLY, '#2563EB', 'Router', ['fiber optik', 'telkom']),
  s('smk-transmisi-telkom', 'Teknik Transmisi Telekomunikasi', 'smk-ti', SMK_ONLY, '#4F46E5', 'Wifi', ['transmisi', 'telekomunikasi']),

  // 15. SMK — Kesehatan dan Pekerjaan Sosial
  s('smk-keperawatan', 'Asisten Keperawatan dan Caregiver', 'smk-kesehatan', SMK_ONLY, '#0D9488', 'HeartPulse', ['keperawatan', 'caregiver']),
  s('smk-asisten-dental', 'Asisten Dental', 'smk-kesehatan', SMK_ONLY, '#0891B2', 'Smile', ['dental', 'gigi']),
  s('smk-farmasi-klinis', 'Layanan Penunjang Kefarmasian Klinis dan Komunitas', 'smk-kesehatan', SMK_ONLY, '#0F766E', 'Pill', ['farmasi', 'apotek']),
  s('smk-farmasi-industri', 'Farmasi Industri', 'smk-kesehatan', SMK_ONLY, '#115E59', 'FlaskConical', ['farmasi industri', 'obat']),
  s('smk-tlm', 'Teknologi Laboratorium Medik', 'smk-kesehatan', SMK_ONLY, '#047857', 'Syringe', ['tlm', 'analis kesehatan']),
  s('smk-pekerjaan-sosial', 'Pekerjaan Sosial', 'smk-kesehatan', SMK_ONLY, '#0E7490', 'HandHeart', ['peksos', 'sosial']),

  // 16. SMK — Agribisnis dan Agriteknologi
  s('smk-tanaman-perkebunan', 'Agribisnis Tanaman Perkebunan', 'smk-agribisnis', SMK_ONLY, '#166534', 'Trees', ['perkebunan', 'sawit', 'kopi']),
  s('smk-tanaman-pangan', 'Agribisnis Tanaman Pangan dan Hortikultura', 'smk-agribisnis', SMK_ONLY, '#15803D', 'Wheat', ['pangan', 'hortikultura']),
  s('smk-perbenihan', 'Agribisnis Perbenihan Tanaman', 'smk-agribisnis', SMK_ONLY, '#16A34A', 'Sprout', ['benih', 'bibit']),
  s('smk-lanskap', 'Lanskap dan Pertamanan', 'smk-agribisnis', SMK_ONLY, '#22C55E', 'Flower2', ['lanskap', 'taman']),
  s('smk-ternak-ruminansia', 'Agribisnis Ternak Ruminansia', 'smk-agribisnis', SMK_ONLY, '#854D0E', 'Beef', ['sapi', 'kambing', 'ruminansia']),
  s('smk-ternak-unggas', 'Agribisnis Ternak Unggas', 'smk-agribisnis', SMK_ONLY, '#A16207', 'Bird', ['ayam', 'unggas']),
  s('smk-kesehatan-hewan', 'Kesehatan Hewan', 'smk-agribisnis', SMK_ONLY, '#0F766E', 'PawPrint', ['veteriner', 'hewan']),
  s('smk-ikan-payau', 'Agribisnis Ikan Payau dan Laut', 'smk-agribisnis', SMK_ONLY, '#0369A1', 'Fish', ['tambak', 'ikan laut']),
  s('smk-ikan-tawar', 'Agribisnis Ikan Tawar', 'smk-agribisnis', SMK_ONLY, '#0284C7', 'Waves', ['ikan tawar', 'lele']),
  s('smk-ikan-hias', 'Agribisnis Ikan Hias', 'smk-agribisnis', SMK_ONLY, '#0891B2', 'Shell', ['ikan hias', 'akuarium']),
  s('smk-rumput-laut', 'Agribisnis Rumput Laut', 'smk-agribisnis', SMK_ONLY, '#0D9488', 'Leaf', ['rumput laut']),
  s('smk-pengolahan-pertanian', 'Agribisnis Pengolahan Hasil Pertanian', 'smk-agribisnis', SMK_ONLY, '#B45309', 'UtensilsCrossed', ['aphp', 'pangan']),
  s('smk-pengolahan-perikanan', 'Agribisnis Pengolahan Hasil Perikanan', 'smk-agribisnis', SMK_ONLY, '#0E7490', 'CookingPot', ['perikanan', 'pengolahan']),
  s('smk-mutu-pertanian', 'Pengawasan Mutu Hasil Pertanian', 'smk-agribisnis', SMK_ONLY, '#4D7C0F', 'ShieldCheck', ['pmhp', 'qc pangan']),
  s('smk-mekanisasi-pertanian', 'Mekanisasi Pertanian', 'smk-agribisnis', SMK_ONLY, '#3F6212', 'Tractor', ['traktor', 'alsintan']),
  s('smk-kehutanan', 'Teknik Kehutanan', 'smk-agribisnis', SMK_ONLY, '#14532D', 'TreePine', ['hutan', 'kehutanan']),

  // 17. SMK — Kemaritiman
  s('smk-nautika-ikan', 'Nautika Kapal Penangkap Ikan', 'smk-kemaritiman', SMK_ONLY, '#1E40AF', 'Compass', ['nkpi', 'nautika']),
  s('smk-teknika-ikan', 'Teknika Kapal Penangkap Ikan', 'smk-kemaritiman', SMK_ONLY, '#1D4ED8', 'Settings2', ['tkpi', 'teknika']),
  s('smk-nautika-niaga', 'Nautika Kapal Niaga', 'smk-kemaritiman', SMK_ONLY, '#1E3A8A', 'Anchor', ['nkn', 'pelayaran']),
  s('smk-teknika-niaga', 'Teknika Kapal Niaga', 'smk-kemaritiman', SMK_ONLY, '#312E81', 'Ship', ['tkn', 'kapal niaga']),

  // 18. SMK — Bisnis dan Manajemen
  s('smk-pemasaran', 'Pemasaran', 'smk-bisnis', SMK_ONLY, '#6D28D9', 'Megaphone', ['marketing', 'pemasaran']),
  s('smk-bisnis-digital', 'Bisnis Digital', 'smk-bisnis', SMK_ONLY, '#7C3AED', 'Smartphone', ['bdp', 'e-commerce', 'digital']),
  s('smk-bisnis-retail', 'Bisnis Retail', 'smk-bisnis', SMK_ONLY, '#5B21B6', 'ShoppingBag', ['retail', 'toko']),
  s('smk-perkantoran', 'Manajemen Perkantoran', 'smk-bisnis', SMK_ONLY, '#4338CA', 'Building', ['mplb', 'otkp', 'arsip']),
  s('smk-manajemen-logistik', 'Manajemen Logistik', 'smk-bisnis', SMK_ONLY, '#4F46E5', 'Boxes', ['logistik', 'ekspedisi']),
  s('smk-akuntansi', 'Akuntansi', 'smk-bisnis', SMK_ONLY, '#047857', 'FileSpreadsheet', ['akl', 'akuntansi', 'keuangan'], { isPopular: true }),
  s('smk-perbankan', 'Layanan Perbankan', 'smk-bisnis', SMK_ONLY, '#0369A1', 'Landmark', ['bank', 'perbankan']),
  s('smk-perbankan-syariah', 'Layanan Perbankan Syariah', 'smk-bisnis', SMK_ONLY, '#0F766E', 'BadgeDollarSign', ['syariah', 'bank syariah']),

  // 19. SMK — Pariwisata
  s('smk-layanan-wisata', 'Usaha Layanan Wisata', 'smk-pariwisata', SMK_ONLY, '#C026D3', 'Plane', ['ulw', 'tour', 'travel']),
  s('smk-ekowisata', 'Ekowisata', 'smk-pariwisata', SMK_ONLY, '#15803D', 'MountainSnow', ['ekowisata', 'alam']),
  s('smk-perhotelan', 'Perhotelan', 'smk-pariwisata', SMK_ONLY, '#A21CAF', 'BedDouble', ['hotel', 'hospitality']),
  s('smk-kuliner', 'Kuliner', 'smk-pariwisata', SMK_ONLY, '#C2410C', 'Utensils', ['boga', 'kuliner', 'masak']),
  s('smk-tata-kecantikan', 'Tata Kecantikan Kulit dan Rambut', 'smk-pariwisata', SMK_ONLY, '#DB2777', 'Scissors', ['kecantikan', 'salon']),
  s('smk-spa', 'Spa dan Terapi Kecantikan', 'smk-pariwisata', SMK_ONLY, '#BE185D', 'Sparkles', ['spa', 'terapi']),

  // 20. SMK — Seni dan Ekonomi Kreatif
  s('smk-seni-lukis', 'Seni Lukis', 'smk-seni-ekraf', SMK_ONLY, '#9D174D', 'Paintbrush2', ['lukis', 'kanvas']),
  s('smk-seni-patung', 'Seni Patung', 'smk-seni-ekraf', SMK_ONLY, '#831843', 'Box', ['patung', 'pahat']),
  s('smk-dkv', 'Desain Komunikasi Visual', 'smk-seni-ekraf', SMK_ONLY, '#DB2777', 'PenTool', ['dkv', 'desain grafis'], { isPopular: true }),
  s('smk-fotografi-videografi', 'Fotografi dan Videografi', 'smk-seni-ekraf', SMK_ONLY, '#0284C7', 'Camera', ['foto', 'video', 'kamera']),
  s('smk-teknik-grafika', 'Teknik Grafika', 'smk-seni-ekraf', SMK_ONLY, '#475569', 'Printer', ['grafika', 'cetak']),
  s('smk-desain-interior', 'Desain Interior dan Teknik Furnitur', 'smk-seni-ekraf', SMK_ONLY, '#92400E', 'Sofa', ['interior', 'furnitur']),
  s('smk-kriya', 'Desain dan Produksi Kriya', 'smk-seni-ekraf', SMK_ONLY, '#B45309', 'Gem', ['kriya', 'kerajinan']),
  s('smk-busana', 'Desain dan Produksi Busana', 'smk-seni-ekraf', SMK_ONLY, '#C026D3', 'Shirt', ['busana', 'fashion', 'jahit']),
  s('smk-seni-musik', 'Seni Musik', 'smk-seni-ekraf', SMK_ONLY, '#A21CAF', 'Music2', ['musik', 'smk'], { contextNote: 'Kompetensi keahlian kejuruan SMK.' }),
  s('smk-seni-tari', 'Seni Tari', 'smk-seni-ekraf', SMK_ONLY, '#E11D48', 'Sparkle', ['tari', 'smk'], { contextNote: 'Kompetensi keahlian kejuruan SMK.' }),
  s('smk-seni-karawitan', 'Seni Karawitan', 'smk-seni-ekraf', SMK_ONLY, '#B45309', 'Disc3', ['karawitan', 'gamelan']),
  s('smk-seni-pedalangan', 'Seni Pedalangan', 'smk-seni-ekraf', SMK_ONLY, '#78350F', 'Crown', ['pedalangan', 'wayang']),
  s('smk-seni-teater', 'Seni Teater', 'smk-seni-ekraf', SMK_ONLY, '#BE123C', 'Clapperboard', ['teater', 'smk'], { contextNote: 'Kompetensi keahlian kejuruan SMK.' }),
  s('smk-tata-artistik-teater', 'Tata Artistik Teater', 'smk-seni-ekraf', SMK_ONLY, '#9F1239', 'LampDesk', ['artistik', 'panggung']),
  s('smk-siaran-radio', 'Produksi dan Siaran Program Radio', 'smk-seni-ekraf', SMK_ONLY, '#4F46E5', 'Mic', ['radio', 'broadcast']),
  s('smk-siaran-tv', 'Produksi dan Siaran Program Televisi', 'smk-seni-ekraf', SMK_ONLY, '#3730A3', 'Tv', ['tv', 'televisi', 'broadcast']),
  s('smk-produksi-film', 'Produksi Film', 'smk-seni-ekraf', SMK_ONLY, '#1E293B', 'Film', ['film', 'sinematografi']),
  s('smk-animasi', 'Animasi 2d&3d', 'smk-seni-ekraf', SMK_ONLY, '#7C3AED', 'Sparkles', ['animasi', '2d', '3d', 'blender']),
];
