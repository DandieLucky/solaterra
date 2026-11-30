import { Plant, PlantId } from '../types/solaterra';

export const PLANTS_CATALOG: Plant[] = [
  {
    plant_id: 'cabai',
    plant_name: 'Cabai',
    scientific_name: 'Capsicum spp.',
    category: 'Solanaceae • Buah Pedas',
    accent_color: '#D94B45',
    description:
      'Cabai merupakan komoditas hortikultura unggulan famili Solanaceae yang dibudidayakan secara luas di dataran rendah hingga tinggi. Kaya kapsaisin dan vitamin C, cabai memerlukan drainase tanah yang baik dan pencahayaan penuh.',
    characteristics: [
      'Perdu tegak dengan tinggi 60–120 cm tergantung varietas (rawit, keriting, atau besar).',
      'Sistem perakaran tunggang dangkal yang peka terhadap genangan air.',
      'Bunga berwarna putih kehijauan, penyerbukan umumnya berlangsung sendiri atau dibantu serangga.',
      'Buah memanjang berwarna hijau saat muda dan berubah merah/oranye saat matang fisiologis.',
    ],
    light_needs: 'Cahaya matahari penuh minimal 6–8 jam/hari untuk pembentukan bunga dan buah optimal.',
    water_needs: 'Penyiraman teratur 1–2 kali sehari pada fase vegetatif dan generatif; hindari genangan karena memicu busuk akar.',
    environment_conditions: {
      temp_min: 20,
      temp_max: 30,
      humidity_min: 60,
      humidity_max: 80,
      ph_min: 5.5,
      ph_max: 6.8,
      altitude: '0 – 1.400 mdpl',
      soil_texture: ['Lempung Berpasir', 'Lempung Subur', 'Gembur Kaya Organik'],
    },
    fertilization:
      'Pupuk dasar kompos/kandang matang 15–20 ton/ha + NPK seimbang (16-16-16) saat vegetatif, lalu tingkatkan Kalium (K) & Kalsium (Ca) saat pembungaan dan pembuahan.',
    care_information: [
      'Lakukan perempelan tunas air di bawah cabang Y (cabang utama) untuk memaksimalkan nutrisi ke tajuk produktif.',
      'Pasang mulsa plastik hitam perak atau mulsa jerami untuk menekan gulma dan menjaga kelembapan tanah.',
      'Pasang ajir/lanjaran setinggi 100–120 cm agar tanaman tidak rebah saat berbuah lebat.',
      'Pantau hama thrips, kutu daun, dan lalat buah secara rutin pada bagian bawah daun.',
    ],
    potential_disorders: [
      'Antraknosa / Patek (Colletotrichum spp.)',
      'Layu Bakteri (Ralstonia solanacearum) & Layu Fusarium',
      'Keriting Daun akibat Thrips / Kutu Daun / Virus Kuning (Gemini)',
      'Busuk Buah & Bercak Daun Cercospora',
    ],
    default_spacing: {
      between_rows_cm: 60,
      within_row_cm: 50,
    },
    harvest_days: '75–90 HST (Hari Setelah Tanam)',
  },
  {
    plant_id: 'tomat',
    plant_name: 'Tomat',
    scientific_name: 'Solanum lycopersicum',
    category: 'Solanaceae • Buah Sayur',
    accent_color: '#D94B45',
    description:
      'Tomat adalah tanaman semusim dari famili Solanaceae yang sangat populer baik di lahan terbuka maupun greenhouse. Responsif terhadap pemangkasan tunas dan membutuhkan pasokan kalsium cukup untuk mencegah busuk ujung buah.',
    characteristics: [
      'Batang lunak berbulu halus dengan tipe pertumbuhan determinate (pendek) atau indeterminate (merambat).',
      'Daun majemuk menyirip berwarna hijau segar dengan aroma khas kelenjar trikoma.',
      'Bunga berwarna kuning cerah tersusun dalam tandan.',
      'Buah bulat hingga lonjong kaya likopen, vitamin A, dan vitamin C.',
    ],
    light_needs: 'Sinar matahari langsung 6–8 jam/hari; intensitas cahaya cukup meningkatkan kadar gula dan warna buah.',
    water_needs: 'Kelembapan tanah konsisten (tidak terlalu kering lalu mendadak basah) untuk mencegah buah pecah (cracking).',
    environment_conditions: {
      temp_min: 18,
      temp_max: 27,
      humidity_min: 60,
      humidity_max: 75,
      ph_min: 6.0,
      ph_max: 6.8,
      altitude: '200 – 1.500 mdpl',
      soil_texture: ['Lempung Gembur', 'Lempung Berpasir', 'Humus Subur'],
    },
    fertilization:
      'Berikan pupuk organik dasar, susul dengan NPK 15-15-15 setiap 10–14 hari. Tambahkan Kalsium Nitrat untuk mencegah Blossom End Rot (busuk pantat buah).',
    care_information: [
      'Ikat batang utama pada ajir bambu atau tali rambat vertikal secara berkala.',
      'Pangkas tunas ketiak (sucker) pada tomat tipe indeterminate agar ukuran buah seragam dan besar.',
      'Kurangi daun tua di bagian bawah tajuk untuk meningkatkan sirkulasi udara dan menekan jamur.',
      'Hindari penyiraman langsung ke daun pada sore hari.',
    ],
    potential_disorders: [
      'Hawar Daun (Phytophthora infestans)',
      'Busuk Ujung Buah (Blossom End Rot - kekurangan Kalsium)',
      'Layu Fusarium & Layu Bakteri',
      'Kutu Kebul (Bemisia tabaci) & Ulat Buah (Helicoverpa)',
    ],
    default_spacing: {
      between_rows_cm: 70,
      within_row_cm: 50,
    },
    harvest_days: '65–85 HST',
  },
  {
    plant_id: 'terong',
    plant_name: 'Terong',
    scientific_name: 'Solanum melongena',
    category: 'Solanaceae • Buah Sayur',
    accent_color: '#80518D',
    description:
      'Terong adalah tanaman tropis famili Solanaceae yang relatif tahan suhu hangat dan memiliki umur produktif cukup panjang. Cocok untuk petani komersial maupun pekarangan rumah tangga.',
    characteristics: [
      'Tanaman perdu bercabang banyak dengan tinggi 70–130 cm dan batang agak berkayu.',
      'Daun lebar berbentuk oval dengan permukaan berbulu halus.',
      'Bunga berwarna ungu muda hingga ungu tua yang muncul tunggal atau berkelompok.',
      'Buah memanjang atau bulat dengan kulit mengilap berwarna ungu, hijau, atau putih.',
    ],
    light_needs: 'Cahaya matahari penuh minimal 6 jam/hari untuk pertumbuhan vigor dan pembentukan buah mengilap.',
    water_needs: 'Kebutuhan air sedang-tinggi saat pembesaran buah; tanah dijaga lembap tanpa tergenang.',
    environment_conditions: {
      temp_min: 22,
      temp_max: 32,
      humidity_min: 60,
      humidity_max: 80,
      ph_min: 5.5,
      ph_max: 6.8,
      altitude: '0 – 1.200 mdpl',
      soil_texture: ['Lempung Subur', 'Lempung Berliat Gembur', 'Lempung Berpasir'],
    },
    fertilization:
      'Gunakan pupuk kandang matang saat olah lahan, lanjutkan pemupukan susulan NPK tiap 2 minggu serta tambahan Kalium saat panen berulang.',
    care_information: [
      'Pasang ajir penopang terutama saat tanaman mulai berbuah lebat.',
      'Lakukan penyiangan gulma secara rutin di sekitar perakaran.',
      'Panen buah saat masih muda dan mengilap sebelum biji mengeras agar tanaman terus berbunga.',
      'Buang buah yang terserang penggerek buah (Leucinodes orbonalis) dan musnahkan.',
    ],
    potential_disorders: [
      'Penggerek Batang & Buah (Leucinodes orbonalis)',
      'Layu Bakteri & Layu Verticillium',
      'Kutu Daun & Tungau Merah (Spider Mites)',
      'Bercak Daun Alternaria',
    ],
    default_spacing: {
      between_rows_cm: 80,
      within_row_cm: 60,
    },
    harvest_days: '60–80 HST',
  },
  {
    plant_id: 'kentang',
    plant_name: 'Kentang',
    scientific_name: 'Solanum tuberosum',
    category: 'Solanaceae • Umbi Batang',
    accent_color: '#E6C77A',
    description:
      'Kentang merupakan tanaman penghasil umbi batang utama dari famili Solanaceae yang tumbuh optimal di dataran tinggi beriklim sejuk. Kualitas umbi sangat bergantung pada kegemburan tanah dan pembumbunan yang tepat.',
    characteristics: [
      'Tanaman herba semusim dengan batang bersegi dan stolon bawah tanah yang membentuk umbi.',
      'Daun majemuk berwarna hijau tua; bunga berwarna putih atau keunguan.',
      'Memerlukan tanah sangat gembur agar umbi dapat berkembang simetris tanpa hambatan.',
      'Umbi yang terpapar sinar matahari langsung akan berubah hijau (solanin) dan pahit.',
    ],
    light_needs: 'Cahaya matahari penuh 6–8 jam/hari disertai suhu sejuk untuk inisiasi umbi optimal.',
    water_needs: 'Kelembapan merata terutama saat fase inisiasi dan pembesaran umbi; hentikan penyiraman 1–2 minggu menjelang panen.',
    environment_conditions: {
      temp_min: 15,
      temp_max: 22,
      humidity_min: 65,
      humidity_max: 85,
      ph_min: 5.0,
      ph_max: 6.2,
      altitude: '800 – 2.000 mdpl',
      soil_texture: ['Andosol Gembur', 'Lempung Berpasir', 'Tanah Remah Kaya Humus'],
    },
    fertilization:
      'Kaya bahan organik (kompos 20 ton/ha), pupuk dasar Fosfor (P) & Kalium (K) tinggi untuk pembentukan umbi, serta Nitrogen terukur agar tidak hanya rimbun daun.',
    care_information: [
      'Gunakan umbi bibit bersertifikat yang sudah bertunas sehat (panjang tunas 1–2 cm).',
      'Lakukan pembumbunan (menutup pangkal batang dengan tanah) 2–3 kali agar stolon tertutup rapat dan umbi tidak menghijau.',
      'Jaga drainase bedengan agar air hujan cepat surut.',
      'Lakukan pengamatan dini gejala busuk daun (Phytophthora) terutama saat berkabut atau hujan.',
    ],
    potential_disorders: [
      'Busuk Daun / Late Blight (Phytophthora infestans)',
      'Layu Bakteri (Ralstonia solanacearum)',
      'Kudis Umbi (Streptomyces scabies)',
      'Hama Penggerek Umbi (Phthorimaea operculella) & Kutu Daun',
    ],
    default_spacing: {
      between_rows_cm: 75,
      within_row_cm: 35,
    },
    harvest_days: '90–110 HST',
  },
  {
    plant_id: 'paprika',
    plant_name: 'Paprika',
    scientific_name: 'Capsicum annuum',
    category: 'Solanaceae • Buah Manis',
    accent_color: '#79A95B',
    description:
      'Paprika adalah varietas Capsicum annuum berbuah besar, renyah, dan manis (tanpa rasa pedas). Umumnya dibudidayakan secara intensif di dataran menengah-tinggi atau dalam greenhouse untuk menjaga mutu buah.',
    characteristics: [
      'Batang tegak kokoh dengan percabangan dikotom/trikotom.',
      'Buah berbentuk lonceng besar berdaging tebal; warna hijau saat muda lalu merah, kuning, atau oranye saat matang.',
      'Lebih sensitif terhadap fluktuasi suhu ekstrem dan kekurangan kalsium dibanding cabai biasa.',
      'Bernilai ekonomi tinggi dengan kebutuhan manajemen tajuk (V-system / 2 cabang utama).',
    ],
    light_needs: 'Cahaya terang 6–8 jam/hari; pada intensitas terik disarankan naungan paranet/screen 25–30% agar buah tidak sunscald.',
    water_needs: 'Penyiraman teratur atau irigasi tetes untuk menjaga kelembapan media tetap stabil tanpa becek.',
    environment_conditions: {
      temp_min: 18,
      temp_max: 26,
      humidity_min: 60,
      humidity_max: 75,
      ph_min: 5.8,
      ph_max: 6.8,
      altitude: '600 – 1.500 mdpl (atau greenhouse)',
      soil_texture: ['Lempung Gembur', 'Cocopeat + Sekam Bakar (Greenhouse)', 'Lempung Berpasir'],
    },
    fertilization:
      'Nutrisi seimbang (NPK + unsur mikro) secara berkala, dengan penekanan pada Kalium dan Kalsium saat fase pembesaran dan pematangan warna buah.',
    care_information: [
      'Lakukan pemangkasan cabang (sisakan 2–3 cabang utama) dan buang bunga pertama pada ketiak cabang utama (crown flower) agar pertumbuhan vegetatif kuat.',
      'Pasang tali rambat/ajir untuk menopang bobot buah yang besar.',
      'Kendalikan kelembapan udara agar tidak memicu embun tepung dan bercak bakteri.',
      'Panen menggunakan gunting pangkas bersih untuk menghindari luka pada batang.',
    ],
    potential_disorders: [
      'Busuk Ujung Buah (Blossom End Rot) akibat defisiensi Kalsium',
      'Embun Tepung (Powdery Mildew) & Bercak Bakteri',
      'Thrips & Tungau Kuning',
      'Sunscald (buah terbakar sinar matahari langsung)',
    ],
    default_spacing: {
      between_rows_cm: 65,
      within_row_cm: 45,
    },
    harvest_days: '75–95 HST (hijau) / 95–115 HST (merah/kuning)',
  },
];

export const PLANTS_BY_ID: Record<PlantId, Plant> = PLANTS_CATALOG.reduce(
  (acc, plant) => {
    acc[plant.plant_id] = plant;
    return acc;
  },
  {} as Record<PlantId, Plant>
);
