import { PlantId } from '../types/solaterra';

export interface DiseaseProfile {
  id: string;
  name: string;
  affected_plants: PlantId[];
  symptoms: string[];
  causes: string[];
  treatments: string[];
}

export const COMMON_SYMPTOMS: string[] = [
  'Daun menguning dari bawah atau seluruh tajuk',
  'Daun keriting, menggulung, atau kerdil',
  'Bercak cokelat/hitam pada daun atau buah',
  'Lapisan putih seperti tepung pada daun',
  'Tanaman layu mendadak meski tanah lembap',
  'Buah busuk berair atau cekung kehitaman di ujung buah',
  'Lubang bekas gigitan/gerekan pada buah atau batang',
  'Pertumbuhan terhambat dan daun pucat',
];

export const DISEASE_KNOWLEDGE_BASE: DiseaseProfile[] = [
  {
    id: 'antraknosa',
    name: 'Antraknosa / Patek (Colletotrichum spp.)',
    affected_plants: ['cabai', 'tomat', 'paprika', 'terong'],
    symptoms: [
      'Bercak cokelat/hitam pada daun atau buah',
      'Buah busuk berair atau cekung kehitaman di ujung buah',
    ],
    causes: [
      'Infeksi cendawan Colletotrichum spp. yang berkembang cepat pada kelembapan tinggi dan musim hujan.',
      'Jarak tanam terlalu rapat sehingga sirkulasi udara kurang baik.',
    ],
    treatments: [
      'Petik dan musnahkan buah yang terinfeksi agar spora tidak menyebar.',
      'Perbaiki drainase dan kurangi kelembapan sekitar tajuk dengan penjarangan daun bawah.',
      'Aplikasikan fungisida hayati (Trichoderma) atau fungisida sesuai anjuran label.',
    ],
  },
  {
    id: 'late-blight',
    name: 'Hawar Daun / Busuk Daun (Phytophthora infestans)',
    affected_plants: ['tomat', 'kentang', 'cabai', 'terong'],
    symptoms: [
      'Bercak cokelat/hitam pada daun atau buah',
      'Tanaman layu mendadak meski tanah lembap',
    ],
    causes: [
      'Infeksi oomycete Phytophthora infestans pada suhu sejuk dan kelembapan tinggi/berkabut.',
      'Percikan air hujan atau penyiraman sore hari pada daun.',
    ],
    treatments: [
      'Pangkas daun terinfeksi dan hindari penyiraman dari atas tajuk pada sore hari.',
      'Pastikan jarak tanam dan sirkulasi udara antarbaris memadai.',
      'Gunakan fungisida berbahan aktif sesuai rekomendasi pertanian setempat jika serangan meluas.',
    ],
  },
  {
    id: 'layu-bakteri',
    name: 'Layu Bakteri (Ralstonia solanacearum) / Layu Fusarium',
    affected_plants: ['cabai', 'tomat', 'terong', 'kentang', 'paprika'],
    symptoms: [
      'Tanaman layu mendadak meski tanah lembap',
      'Daun menguning dari bawah atau seluruh tajuk',
    ],
    causes: [
      'Bakteri Ralstonia solanacearum atau jamur Fusarium oxysporum yang menyerang pembuluh angkut dari tanah.',
      'Tanah terlalu asam, tergenang, atau bekas pertanaman Solanaceae terus-menerus.',
    ],
    treatments: [
      'Cabut dan musnahkan tanaman yang layu berat beserta tanah di sekitar perakaran.',
      'Perbaiki drainase dan naikkan pH tanah dengan dolomit jika terlalu asam.',
      'Terapkan rotasi tanaman dengan non-Solanaceae dan tambahkan agen hayati Trichoderma/Pseudomonas.',
    ],
  },
  {
    id: 'thrips-virus',
    name: 'Serangan Hama Pengisap (Thrips / Kutu Daun) & Indikasi Virus Keriting',
    affected_plants: ['cabai', 'tomat', 'paprika', 'terong', 'kentang'],
    symptoms: [
      'Daun keriting, menggulung, atau kerdil',
      'Daun menguning dari bawah atau seluruh tajuk',
      'Pertumbuhan terhambat dan daun pucat',
    ],
    causes: [
      'Hama thrips, kutu daun (aphids), atau kutu kebul (Bemisia tabaci) yang mengisap cairan daun.',
      'Serangga vektor dapat menularkan virus kuning/keriting (Gemini virus).',
    ],
    treatments: [
      'Pasang perangkap likat kuning (yellow sticky trap) di sekitar bedengan.',
      'Semprot pestisida nabati (ekstrak mimba/bawang putih) pada bagian bawah daun secara rutin.',
      'Cabut tanaman yang menunjukkan gejala virus berat agar tidak menjadi sumber penularan.',
    ],
  },
  {
    id: 'blossom-end-rot',
    name: 'Busuk Ujung Buah (Blossom End Rot) / Defisiensi Kalsium',
    affected_plants: ['tomat', 'paprika', 'cabai'],
    symptoms: [
      'Buah busuk berair atau cekung kehitaman di ujung buah',
      'Pertumbuhan terhambat dan daun pucat',
    ],
    causes: [
      'Kekurangan unsur Kalsium (Ca) yang terserap ke buah.',
      'Penyiraman tidak teratur (kering lalu sangat basah) yang menghambat transportasi kalsium.',
    ],
    treatments: [
      'Jaga jadwal penyiraman agar kelembapan tanah konsisten.',
      'Berikan pupuk susulan mengandung Kalsium (Kalsium Nitrat / dolomit).',
      'Buang buah yang sudah telanjur mengalami nekrosis ujung.',
    ],
  },
  {
    id: 'powdery-mildew',
    name: 'Embun Tepung (Powdery Mildew)',
    affected_plants: ['paprika', 'tomat', 'cabai', 'terong'],
    symptoms: [
      'Lapisan putih seperti tepung pada daun',
      'Daun menguning dari bawah atau seluruh tajuk',
    ],
    causes: [
      'Jamur ektoparasit (Leveillula taurica / Oidium) pada kondisi kering namun lembap di malam hari.',
      'Sirkulasi udara di dalam tajuk atau greenhouse kurang lancar.',
    ],
    treatments: [
      'Pangkas daun yang terinfeksi berat dan tingkatkan ventilasi udara.',
      'Aplikasikan sulfur/belerang pertanian atau fungisida nabati sesuai dosis anjuran.',
    ],
  },
  {
    id: 'penggerek',
    name: 'Hama Penggerek Buah / Batang',
    affected_plants: ['terong', 'tomat', 'cabai', 'kentang'],
    symptoms: [
      'Lubang bekas gigitan/gerekan pada buah atau batang',
    ],
    causes: [
      'Larva ngengat penggerek (seperti Leucinodes orbonalis pada terong atau Helicoverpa pada tomat).',
    ],
    treatments: [
      'Petik buah/pucuk berlubang dan musnahkan agar larva tidak menjadi pupa.',
      'Gunakan perangkap feromon atau insektisida hayati Bacillus thuringiensis (Bt).',
    ],
  },
];

export const WEATHER_CITIES: Array<{
  name: string;
  lat: number;
  lon: number;
  simTemp: number;
  simHumidity: number;
  simCondition: string;
}> = [
  { name: 'Bandung, Jawa Barat', lat: -6.9175, lon: 107.6191, simTemp: 23, simHumidity: 76, simCondition: 'Cerah Berawan' },
  { name: 'Bogor, Jawa Barat', lat: -6.5971, lon: 106.806, simTemp: 26, simHumidity: 82, simCondition: 'Berawan Lembap' },
  { name: 'Malang, Jawa Timur', lat: -7.9666, lon: 112.6326, simTemp: 24, simHumidity: 74, simCondition: 'Cerah Sejuk' },
  { name: 'Dieng / Wonosobo, Jateng', lat: -7.3612, lon: 109.9001, simTemp: 18, simHumidity: 80, simCondition: 'Sejuk Berkabut' },
  { name: 'Yogyakarta, DIY', lat: -7.7956, lon: 110.3695, simTemp: 29, simHumidity: 70, simCondition: 'Cerah' },
  { name: 'Medan, Sumatera Utara', lat: 3.5952, lon: 98.6722, simTemp: 30, simHumidity: 78, simCondition: 'Panas Berawan' },
  { name: 'Makassar, Sulawesi Selatan', lat: -5.1477, lon: 119.4327, simTemp: 31, simHumidity: 72, simCondition: 'Cerah Berangin' },
];
