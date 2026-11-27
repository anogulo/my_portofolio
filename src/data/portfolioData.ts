export type SkillCategory =
  | 'Semua'
  | 'Embedded & Mikrokontroler'
  | 'Otomasi & Kontrol'
  | 'Hardware & Konektivitas';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'Semua'>;
  summary: string;
  focusAreas: string[];
  relatedProjectIds: string[];
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  shortCategory: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  skillIds: string[];
  architecture: {
    label: string;
    detail: string;
  }[];
  components: string[];
  outcomes: string[];
}

export const PROFILE = {
  name: 'Anotona Gulo',
  major: 'Teknik Elektro',
  majorEnglish: 'Electrical Engineering',
  location: 'Bengkalis, Riau',
  email: 'guloanotona67@gmail.com',
  githubUrl: 'https://github.com/anotonagulo',
  linkedinUrl: 'https://linkedin.com/in/anotona-gulo',
  heroImage: '/src/assets/images/hero_hardware_workbench_1795795886249.jpg',
  heroImageAlt:
    'Meja kerja elektronika dengan prototipe PCB kustom, mikrokontroler, dan probe osiloskop',
  headlineRoles: [
    'Embedded Systems & Mikrokontroler',
    'Otomasi Industri & Pemrograman PLC',
    'Internet of Things (IoT) & Desain PCB',
    'Pengembangan Firmware C / C++',
  ],
  summary:
    'Mahasiswa Teknik Elektro yang berfokus pada sistem embedded, otomasi industri (PLC), Internet of Things (IoT), desain PCB, dan pemrograman C/C++ serta mikrokontroler.',
};

export const ABOUT_PILLARS = [
  {
    number: '01.',
    title: 'Perancangan Hardware & PCB',
    description:
      'Merancang skematik rangkaian elektronika analog maupun digital, tata letak PCB presisi, regulasi daya terproteksi, serta pengujian sinyal menggunakan instrumen laboratorium.',
  },
  {
    number: '02.',
    title: 'Sistem Embedded & Firmware C/C++',
    description:
      'Mengembangkan firmware deterministik berbasis C dan C++ untuk mikrokontroler serta ekosistem Arduino, meliputi pembacaan sensor real-time, interupsi hardware, dan antarmuka aktuator.',
  },
  {
    number: '03.',
    title: 'Otomasi PLC & Integrasi IoT',
    description:
      'Membangun logika kontrol sekuensial dan interlock berbasis Programmable Logic Controller (PLC) yang andal serta menghubungkan perangkat lapangan ke arsitektur monitoring IoT.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Embedded & Mikrokontroler',
    summary:
      'Pemrograman low-level terstruktur untuk kontrol register mikrokontroler, manajemen memori efisien, dan rutinitas interupsi.',
    focusAreas: ['Register I/O', 'Timer & Interrupt', 'Serial UART / SPI / I2C'],
    relatedProjectIds: ['power-supply', 'vision-reader'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Embedded & Mikrokontroler',
    summary:
      'Arsitektur firmware modular berorientasi objek untuk abstraksi driver sensor, state machine, dan pemrosesan logika real-time.',
    focusAreas: ['Driver Modular', 'Finite State Machine', 'Optimasi Eksekusi'],
    relatedProjectIds: ['vision-reader'],
  },
  {
    id: 'arduino',
    name: 'Arduino',
    category: 'Embedded & Mikrokontroler',
    summary:
      'Prototyping cepat sistem kendali berbasis mikrokontroler dengan integrasi sensor optik, modul audio, PWM, dan aktuator.',
    focusAreas: ['Prototyping Cepat', 'Akuisisi Sensor', 'Kontrol Aktuator'],
    relatedProjectIds: ['vision-reader', 'power-supply'],
  },
  {
    id: 'plc',
    name: 'PLC (Programmable Logic Controller)',
    category: 'Otomasi & Kontrol',
    summary:
      'Perancangan diagram tangga (Ladder Logic), sistem interlock pengaman, timer sekuensial, dan integrasi aktuator industri.',
    focusAreas: ['Ladder Diagram', 'Safety Interlock', 'Kontrol Motor & Sensor'],
    relatedProjectIds: ['plc-barrier'],
  },
  {
    id: 'iot',
    name: 'IoT Engineer',
    category: 'Hardware & Konektivitas',
    summary:
      'Integrasi node sensor nirkabel, telemetri perangkat lapangan, dan protokol komunikasi data untuk pemantauan sistem jarak jauh.',
    focusAreas: ['Telemetri Sensor', 'Konektivitas Nirkabel', 'Monitoring Real-Time'],
    relatedProjectIds: ['vision-reader', 'plc-barrier'],
  },
  {
    id: 'pcb',
    name: 'Design PCB',
    category: 'Hardware & Konektivitas',
    summary:
      'Pembuatan skematik rangkaian, routing jalur tembaga (trace width & clearance daya), manajemen ground plane, hingga fabrikasi board.',
    focusAreas: ['Skematik & Routing', 'Thermal & Power Trace', 'Assembly & Testing'],
    relatedProjectIds: ['power-supply'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vision-reader',
    indexLabel: 'Proyek 01',
    title: 'Alat Bantu Baca Tunanetra Berbasis Computer Vision',
    shortCategory: 'Computer Vision · Embedded Audio',
    summary:
      'Sistem pembaca visual otomatis menggunakan pengolahan citra dan pemrosesan suara/audio untuk membantu tunanetra membaca teks cetak secara mandiri.',
    description:
      'Perangkat asistif ini menangkap citra halaman buku atau dokumen melalui modul kamera terkalibrasi, menjalankan pra-pemrosesan gambar untuk meningkatkan kontras teks, mengekstrak karakter melalui Optical Character Recognition (OCR), lalu mengonversinya menjadi keluaran suara berbahasa natural secara real-time.',
    image: '/src/assets/images/project_vision_reader_1795795885947.jpg',
    imageAlt:
      'Prototipe alat bantu baca tunanetra berbasis computer vision dengan kamera terarah ke buku dan modul audio',
    tags: ['Computer Vision', 'C++', 'Arduino', 'Audio Output'],
    skillIds: ['c', 'cpp', 'arduino', 'iot'],
    architecture: [
      {
        label: 'Akuisisi Citra',
        detail:
          'Modul kamera resolusi tinggi dengan pencahayaan terarah meminimalkan bayangan pada permukaan kertas.',
      },
      {
        label: 'Pengolahan Citra & OCR',
        detail:
          'Pipeline grayscale, adaptive thresholding, dan segmentasi baris sebelum pengenalan karakter.',
      },
      {
        label: 'Sintesis Audio',
        detail:
          'Konversi teks ke suara (Text-to-Speech) berlatensi rendah melalui DAC dan penguat audio terintegrasi.',
      },
    ],
    components: [
      'Unit Pemroses Embedded & Kamera Optik',
      'Tombol Taktil Kontrol Pemindaian',
      'Penguat Audio & Transduser Suara',
      'Firmware Kontrol C/C++ & Antarmuka Serial',
    ],
    outcomes: [
      'Pembacaan teks cetak otomatis dalam hitungan detik setelah tombol pindai ditekan.',
      'Desain dudukan kamera ergonomis dengan sudut fokus tetap untuk stabilitas OCR.',
      'Umpan balik suara interaktif untuk memandu posisi dokumen bagi pengguna.',
    ],
  },
  {
    id: 'plc-barrier',
    indexLabel: 'Proyek 02',
    title: 'PLC Palang Pintu Otomatis',
    shortCategory: 'Otomasi Industri · Ladder Logic',
    summary:
      'Otomasi palang pintu berbasis sistem PLC dengan logika kontrol interlock, sensor deteksi kendaraan, dan aktuasi motor presisi.',
    description:
      'Sistem kendali gerbang otomatis berstandar industri yang dirancang menggunakan Programmable Logic Controller (PLC). Logika kontrol menggabungkan sensor fotoelektrik untuk mendeteksi kedatangan dan lintasan kendaraan, limit switch batas atas-bawah, serta interlock pengaman agar palang tidak menutup saat objek masih berada di zona lintasan.',
    image: '/src/assets/images/project_plc_barrier_1795795886115.jpg',
    imageAlt:
      'Panel kontrol otomasi PLC dengan kabel DIN-rail, modul relay, dan mekanisme palang pintu otomatis',
    tags: ['PLC', 'Ladder Logic', 'Sensor Optik', 'Motor Control'],
    skillIds: ['plc', 'iot'],
    architecture: [
      {
        label: 'Input & Sensor Lapangan',
        detail:
          'Sensor fotoelektrik deteksi masuk/keluar, tombol manual darurat, serta limit switch batas buka dan tutup.',
      },
      {
        label: 'Logika Interlock PLC',
        detail:
          'Program Ladder Logic dengan timer tunda, latching state, dan proteksi anti-tabrak selama kendaraan melintas.',
      },
      {
        label: 'Aktuator & Panel Relay',
        detail:
          'Modul relay 24V DC mengendalikan arah putar motor DC/AC beserta indikator lampu status operasi.',
      },
    ],
    components: [
      'Programmable Logic Controller (PLC) Industrial Unit',
      'Sensor Fotoelektrik & Limit Switch Mekanis',
      'Relay Penggerak Motor & Kontaktor Panel',
      'Lampu Indikator & Push Button Start/Stop/Emergency',
    ],
    outcomes: [
      'Siklus buka-tutup otomatis berjalan konsisten dengan proteksi interlock aktif.',
      'Pengkabelan panel kontrol rapi berbasis DIN-rail memudahkan inspeksi dan pemeliharaan.',
      'Mendukung mode otomatis berbasis sensor maupun kendali manual operator.',
    ],
  },
  {
    id: 'power-supply',
    indexLabel: 'Proyek 03',
    title: 'Perancangan & Pembuatan Power Supply',
    shortCategory: 'Power Electronics · Design PCB',
    summary:
      'Modul catu daya terstabilisasi dengan proteksi beban dan arus yang presisi untuk kebutuhan pengujian serta perangkat elektronik.',
    description:
      'Perancangan lengkap catu daya DC teregulasi mulai dari penyearahan gelombang penuh, filtrasi kapasitor berkapasitas tinggi untuk menekan ripple tegangan, regulasi linier/switching dengan pendinginan heatsink optimal, hingga tata letak PCB kustom dengan jalur arus tebal dan pembacaan digital tegangan serta arus keluaran.',
    image: '/src/assets/images/project_power_supply_1795795886640.jpg',
    imageAlt:
      'Prototipe modul power supply DC teregulasi pada PCB kustom dengan trafo toroidal, heatsink, dan layar digital',
    tags: ['Design PCB', 'Power Electronics', 'Proteksi Arus', 'Testing'],
    skillIds: ['pcb', 'c', 'arduino'],
    architecture: [
      {
        label: 'Penyearahan & Filtrasi',
        detail:
          'Transformator step-down, dioda bridge arus tinggi, dan bank kapasitor elektrolit rendah ESR.',
      },
      {
        label: 'Regulasi & Proteksi Beban',
        detail:
          'Regulator tegangan presisi dengan pembatas arus (current limiting) dan proteksi hubung singkat.',
      },
      {
        label: 'Layout PCB & Termal',
        detail:
          'Perancangan lebar jalur PCB sesuai kapasitas arus serta pemasangan heatsink aluminium untuk disipasi panas.',
      },
    ],
    components: [
      'Transformator Step-Down & Bridge Rectifier',
      'Bank Kapasitor Filter & Induktor Peredam Ripple',
      'IC Regulator Tegangan & Heatsink Aluminium',
      'Custom PCB & Panel Display Volt-Ampere Digital',
    ],
    outcomes: [
      'Keluaran tegangan DC stabil dengan riak tegangan (ripple) minimal saat dibebani.',
      'Proteksi beban berlebih mencegah kerusakan rangkaian uji saat terjadi hubung singkat.',
      'Tata letak PCB kustom siap pakai untuk kebutuhan meja uji laboratorium elektronika.',
    ],
  },
];
