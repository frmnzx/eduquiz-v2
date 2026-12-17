export interface RegionalLanguageOption {
  id: string;
  name: string;
  regionHint: string;
}

export const REGIONAL_LANGUAGES: RegionalLanguageOption[] = [
  { id: 'jawa', name: 'Bahasa Jawa', regionHint: 'Jawa Tengah, DIY, Jawa Timur' },
  { id: 'sunda', name: 'Bahasa Sunda', regionHint: 'Jawa Barat, Banten' },
  { id: 'bali', name: 'Bahasa Bali', regionHint: 'Bali' },
  { id: 'madura', name: 'Bahasa Madura', regionHint: 'Madura, Jawa Timur' },
  { id: 'bugis', name: 'Bahasa Bugis', regionHint: 'Sulawesi Selatan' },
  { id: 'makassar', name: 'Bahasa Makassar', regionHint: 'Sulawesi Selatan' },
  { id: 'batak', name: 'Bahasa Batak', regionHint: 'Sumatera Utara' },
  { id: 'minangkabau', name: 'Bahasa Minangkabau', regionHint: 'Sumatera Barat' },
  { id: 'muatan-lokal-lainnya', name: 'Muatan lokal daerah lainnya', regionHint: 'Sesuai daerah sekolah' },
];
