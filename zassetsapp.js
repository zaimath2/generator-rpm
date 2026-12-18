// =========================================================================
// 1. KONSTANTA, REFERENSI KURIKULUM, & HELPER UMUM
// =========================================================================

const SUITE_STORAGE_KEY = 'generator_rpm_suite_state_v2';
const AI_DIRECT_MODEL = 'gemini-3-flash-preview';
const AI_SYSTEM_INSTRUCTION = 'Berperanlah sebagai ahli kurikulum & guru profesional Indonesia yang menguasai Pembelajaran Mendalam (BSKAP Nomor 46 Tahun 2025: Berkesadaran/Mindful, Bermakna/Meaningful, Menggembirakan/Joyful). Susun konten rencana pembelajaran yang sangat spesifik, akurat, kontekstual, dan natural sesuai mata pelajaran, jenjang, serta kelas yang diminta (hindari kalimat generik). Pastikan Tujuan Pembelajaran bertahap mengikuti level Taksonomi Bloom (C2-C6), pertanyaan pemantik menggugah rasa ingin tahu, aktivitas konkret, dan glosarium memuat istilah inti bab yang ringkas serta jelas.';

const PAGE_ROUTES = {
  home: 'index.html',
  rpm: 'modul.html',
  prota: 'protames.html',
  alokasi: 'waktu.html',
  kaldik: 'kaldik.html',
  absen: 'administrasi-siswa.html#absen',
  nilai: 'administrasi-siswa.html#nilai',
  siswa: 'administrasi-siswa.html'
};

const kelasByJenjang = {
  SD: ['Kelas 1', 'Kelas 2', 'Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'],
  SMP: ['Kelas 7', 'Kelas 8', 'Kelas 9'],
  SMA: ['Kelas 10', 'Kelas 11', 'Kelas 12']
};

const metodeOptions = [
  'Pembelajaran Berbasis Masalah (PBL)',
  'Pembelajaran Berbasis Proyek (PjBL)',
  'Discovery Learning',
  'Inquiry Learning',
  'Kooperatif / Jigsaw',
  'Pembelajaran Berdiferensiasi',
  'Flipped Classroom',
  'Gamifikasi',
  'Ceramah Interaktif & Diskusi',
  'Praktikum / Eksperimen'
];

const dimensiList = [
  'Keimanan & Ketakwaan',
  'Kewargaan',
  'Penalaran Kritis',
  'Kreativitas',
  'Kolaborasi',
  'Kemandirian',
  'Kesehatan',
  'Komunikasi'
];

const rhkData = [
  {
    id: 'rhk1',
    title: 'Meningkatnya praktik pembelajaran yang berpusat pada peserta didik melalui penerapan disiplin positif',
    indikator: [
      'Guru mengajak peserta didik melakukan refleksi dinamika kelas mengacu kesepakatan kelas',
      'Guru menunjukkan kesediaan mendengarkan pandangan peserta didik tentang dinamika kelas',
      'Guru bersikap adaptif sehingga bersedia mengubah kesepakatan kelas bila diperlukan',
      'Guru memberikan penguatan positif terhadap perilaku yang mendukung kesepakatan kelas'
    ]
  },
  {
    id: 'rhk2',
    title: 'Meningkatnya praktik keteraturan suasana kelas yang kondusif',
    indikator: [
      'Guru melakukan komunikasi positif untuk membangun suasana kelas yang kondusif',
      'Guru menerapkan strategi pengelompokan untuk mengaktifkan keterlibatan peserta didik',
      'Guru membuat dan mengingatkan kesepakatan kelas secara konsisten',
      'Guru meminimalkan gangguan selama aktivitas belajar berlangsung'
    ]
  },
  {
    id: 'rhk3',
    title: 'Meningkatnya praktik instruksi yang adaptif sesuai kebutuhan belajar peserta didik',
    indikator: [
      'Guru melakukan asesmen awal untuk memetakan kesiapan, minat, dan profil belajar peserta didik',
      'Guru menyesuaikan strategi penjelasan dan tingkat kesulitan tugas secara berdiferensiasi',
      'Guru memberikan dukungan tambahan bagi peserta didik yang mengalami kesulitan belajar',
      'Guru membuka ruang pilihan cara peserta didik mendemonstrasikan pemahamannya'
    ]
  },
  {
    id: 'rhk4',
    title: 'Meningkatnya praktik umpan balik konstruktif dalam proses pembelajaran',
    indikator: [
      'Guru memberikan umpan balik yang spesifik dan berorientasi pada proses belajar',
      'Guru menjelaskan kelebihan dan hal yang perlu ditingkatkan pada hasil kerja peserta didik',
      'Guru melibatkan peserta didik dalam umpan balik sejawat dan refleksi diri',
      'Guru menindaklanjuti hasil umpan balik untuk perbaikan pembelajaran berikutnya'
    ]
  },
  {
    id: 'rhk5',
    title: 'Meningkatnya praktik perhatian dan kepedulian terhadap kesejahteraan peserta didik',
    indikator: [
      'Guru menunjukkan empati dan respons positif terhadap perasaan peserta didik',
      'Guru menciptakan ruang belajar yang aman secara emosional dan bebas perundungan',
      'Guru membangun interaksi yang hangat, menghargai, dan inklusif bagi seluruh peserta didik',
      'Guru memantau kondisi kesejahteraan peserta didik selama proses pembelajaran'
    ]
  },
  {
    id: 'rhk6',
    title: 'Meningkatnya praktik aktivitas interaktif yang memfasilitasi penalaran kritis',
    indikator: [
      'Guru mengajukan pertanyaan pemantik terbuka yang menstimulasi berpikir tingkat tinggi (HOTS)',
      'Guru memfasilitasi diskusi aktif antar peserta didik untuk menganalisis masalah nyata',
      'Guru mendorong peserta didik mengemukakan argumen disertai bukti atau alasan logis',
      'Guru memberi waktu berpikir (wait time) yang memadai sebelum meminta jawaban'
    ]
  }
];

const DEFAULT_COLORS = { primary: '#065f46', accent: '#1d4ed8', dark: '#0b162c' };
const COLOR_PRESETS = [
  { id: 'default', name: 'Hijau & Biru', primary: '#065f46', accent: '#1d4ed8', dark: '#0b162c' },
  { id: 'navy_amber', name: 'Biru & Emas', primary: '#1e40af', accent: '#b45309', dark: '#0f172a' },
  { id: 'purple_indigo', name: 'Ungu & Indigo', primary: '#6b21a8', accent: '#4338ca', dark: '#1e1b4b' },
  { id: 'maroon_slate', name: 'Marun & Abu', primary: '#881337', accent: '#334155', dark: '#1c1917' },
  { id: 'teal_orange', name: 'Teal & Oranye', primary: '#0f766e', accent: '#c2410c', dark: '#134e4a' },
  { id: 'slate_sky', name: 'Slate & Biru', primary: '#1e293b', accent: '#0284c7', dark: '#0f172a' }
];

const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const SEM1_MONTHS = [6, 7, 8, 9, 10, 11];
const SEM2_MONTHS = [0, 1, 2, 3, 4, 5];

const KALDIK_TYPES = [
  { id: 'efektif', label: 'Hapus (Efektif)', bg: '#ffffff', text: '#0f172a', border: '#cbd5e1', nonEff: false },
  { id: 'mpls', label: 'MPLS', bg: '#fde68a', text: '#78350f', border: '#f59e0b', nonEff: true },
  { id: 'libur_nas', label: 'Libur Nasional', bg: '#fecaca', text: '#991b1b', border: '#ef4444', nonEff: true },
  { id: 'libur_sem', label: 'Libur Semester', bg: '#fca5a5', text: '#7f1d1d', border: '#dc2626', nonEff: true },
  { id: 'sts', label: 'STS / PTS', bg: '#bfdbfe', text: '#1e3a8a', border: '#3b82f6', nonEff: true },
  { id: 'sas', label: 'SAS / SAT', bg: '#c7d2fe', text: '#312e81', border: '#6366f1', nonEff: true },
  { id: 'rapor', label: 'Bagi Rapor', bg: '#ddd6fe', text: '#4c1d95', border: '#8b5cf6', nonEff: true },
  { id: 'kegiatan', label: 'Kegiatan Sekolah', bg: '#a7f3d0', text: '#064e3b', border: '#10b981', nonEff: false }
];

function buildDefaultKaldikEvents(startYear) {
  const ev = {};
  const y1 = Number(startYear) || 2026;
  const y2 = y1 + 1;
  const pad = (n) => String(n).padStart(2, '0');
  const setRange = (y, m, d1, d2, type) => {
    for (let d = d1; d <= d2; d++) {
      ev[`${y}-${pad(m)}-${pad(d)}`] = type;
    }
  };

  setRange(y1, 7, 13, 15, 'mpls');
  setRange(y1, 9, 21, 25, 'sts');
  setRange(y1, 12, 7, 11, 'sas');
  ev[`${y1}-12-18`] = 'rapor';
  setRange(y1, 12, 21, 31, 'libur_sem');
  setRange(y2, 6, 7, 11, 'sas');
  ev[`${y2}-06-18`] = 'rapor';
  setRange(y2, 6, 21, 30, 'libur_sem');

  if (y1 === 2026) {
    ev['2026-08-17'] = 'libur_nas';
    ev['2026-08-25'] = 'libur_nas';
    ev['2026-12-24'] = 'libur_nas';
    ev['2026-12-25'] = 'libur_nas';
    ev['2027-01-01'] = 'libur_nas';
    ev['2027-01-05'] = 'libur_nas';
    ev['2027-02-05'] = 'libur_nas';
    ev['2027-02-06'] = 'libur_nas';
    ev['2027-03-08'] = 'libur_nas';
    setRange(2027, 3, 9, 12, 'libur_nas');
    ev['2027-03-15'] = 'libur_nas';
    ev['2027-03-25'] = 'libur_nas';
    ev['2027-03-26'] = 'libur_nas';
    ev['2027-03-28'] = 'libur_nas';
    ev['2027-05-01'] = 'libur_nas';
    ev['2027-05-06'] = 'libur_nas';
    setRange(2027, 5, 17, 20, 'libur_nas');
    ev['2027-06-01'] = 'libur_nas';
    ev['2027-06-06'] = 'libur_nas';
  } else {
    ev[`${y1}-08-17`] = 'libur_nas';
    ev[`${y1}-12-25`] = 'libur_nas';
    ev[`${y2}-01-01`] = 'libur_nas';
    ev[`${y2}-05-01`] = 'libur_nas';
    ev[`${y2}-06-01`] = 'libur_nas';
  }
  return ev;
}

const DEFAULT_STUDENTS = [
  { id: 's1', nisn: '0128401001', nama: 'Ahmad Fauzan Pratama', jk: 'L' },
  { id: 's2', nisn: '0128401002', nama: 'Aisyah Putri Ramadhani', jk: 'P' },
  { id: 's3', nisn: '0128401003', nama: 'Alif Hidayatullah', jk: 'L' },
  { id: 's4', nisn: '0128401004', nama: 'Andini Nur Safitri', jk: 'P' },
  { id: 's5', nisn: '0128401005', nama: 'Bima Sakti Nugroho', jk: 'L' },
  { id: 's6', nisn: '0128401006', nama: 'Citra Dewi Lestari', jk: 'P' },
  { id: 's7', nisn: '0128401007', nama: 'Daffa Arya Wijaya', jk: 'L' },
  { id: 's8', nisn: '0128401008', nama: 'Fathimah Az-Zahra', jk: 'P' },
  { id: 's9', nisn: '0128401009', nama: 'Galang Ramadhan', jk: 'L' },
  { id: 's10', nisn: '0128401010', nama: 'Khumaira Salsabila', jk: 'P' },
  { id: 's11', nisn: '0128401011', nama: 'Muhammad Rizky Fadillah', jk: 'L' },
  { id: 's12', nisn: '0128401012', nama: 'Nabila Zahra Oktaviani', jk: 'P' },
  { id: 's13', nisn: '0128401013', nama: 'Raka Pratama Putra', jk: 'L' },
  { id: 's14', nisn: '0128401014', nama: 'Siti Nurhaliza', jk: 'P' },
  { id: 's15', nisn: '0128401015', nama: 'Zaki Mubarak', jk: 'L' }
];

// State Aplikasi Terpusat (tersinkronisasi antar halaman lewat localStorage)
let identityState = {
  satuanPendidikan: 'UPTD SMP Negeri 3 Sinjai',
  namaGuru: 'Nurul Hidayah, S.Pd.',
  nipGuru: '19890412 201503 2 008',
  namaKepsek: 'Drs. H. Syamsuddin, M.Pd.',
  nipKepsek: '19720815 199802 1 003',
  jenjang: 'SMP',
  kelas: 'Kelas 8',
  semester: 'Semester I (Ganjil)',
  tahunAjaran: '2026/2027',
  tempatTanggal: 'Sinjai, 17 Desember 2026',
  ukuranKertas: 'A4',
  warnaUtama: '#065f46',
  warnaAksen: '#1d4ed8',
  warnaGelap: '#0b162c',
  mapel: 'Matematika',
  mapelRaw: 'Matematika',
  mapelManual: ''
};

let rpmMetaState = {
  landasanRegulasi: 'BSKAP Nomor 46 Tahun 2025 (Pedoman Penyusunan Perencanaan Pembelajaran Mendalam, Capaian Pembelajaran, & Karakter Lulusan)',
  materiPokok: 'Sistem Persamaan Linear Dua Variabel (SPLDV)',
  tujuanPembelajaran: '1. Peserta didik mampu memahami konsep, bentuk umum, serta memodelkan masalah kontekstual ke dalam Sistem Persamaan Linear Dua Variabel (SPLDV).\n2. Peserta didik mampu menyelesaikan SPLDV menggunakan metode grafik, substitusi, eliminasi, dan campuran secara tepat dan sistematis.\n3. Peserta didik mampu menganalisis dan mempresentasikan solusi pemecahan masalah nyata terkait SPLDV secara kolaboratif dan kreatif.',
  ekspektasi: 'Peserta didik menunjukkan pemahaman mendalam, kemandirian dalam bernalar kritis, serta mampu mengomunikasikan solusi pemecahan masalah secara kolaboratif dengan penuh rasa percaya diri.',
  selectedDimensi: ['Penalaran Kritis', 'Kreativitas', 'Kolaborasi', 'Kemandirian', 'Komunikasi'],
  selectedRhkId: 'rhk1',
  selectedIndikator: rhkData[0].indikator.slice(0, 2)
};

let activePage = 'home';
let activeProtaTab = 'prota';
let activeSiswaTab = 'absen';
let currentTpSuggestions = [];
let aiContentState = null;
let aiConnectionState = {
  mode: 'server',
  serverUrl: '/api/generate-rpm',
  accessToken: '',
  isLoading: false
};

let pertemuanState = [
  { durasi: '2 × 40 menit', metode: 'Discovery Learning', manualMetode: false, subTitle: '', subMateri: '' },
  { durasi: '3 × 40 menit', metode: 'Pembelajaran Berbasis Masalah (PBL)', manualMetode: false, subTitle: '', subMateri: '' },
  { durasi: '2 × 40 menit', metode: 'Kooperatif / Jigsaw', manualMetode: false, subTitle: '', subMateri: '' },
  { durasi: '3 × 40 menit', metode: 'Pembelajaran Berbasis Proyek (PjBL)', manualMetode: false, subTitle: '', subMateri: '' }
];

let protaUnits = [
  { id: 'u1', sem: 1, topik: 'Bilangan Berpangkat & Bentuk Akar', tp: 'Memahami sifat pangkat dan akar bilangan.', jp: 16 },
  { id: 'u2', sem: 1, topik: 'Teorema Pythagoras', tp: 'Membuktikan dan menerapkan Pythagoras pada masalah nyata.', jp: 16 },
  { id: 'u3', sem: 1, topik: 'Persamaan Linear & Pertidaksamaan Satu Variabel', tp: 'Menyelesaikan PLSV/PtLSV secara kontekstual.', jp: 16 },
  { id: 'u4', sem: 1, topik: 'Sistem Persamaan Linear Dua Variabel (SPLDV)', tp: 'Memodelkan dan menyelesaikan masalah SPLDV.', jp: 16 },
  { id: 'u5', sem: 2, topik: 'Relasi dan Fungsi Linear', tp: 'Menyajikan relasi, fungsi, dan grafik garis lurus.', jp: 18 },
  { id: 'u6', sem: 2, topik: 'Bangun Datar Segitiga & Segiempat', tp: 'Menganalisis sifat, keliling, dan luas bangun datar.', jp: 20 },
  { id: 'u7', sem: 2, topik: 'Statistika & Penyajian Data', tp: 'Mengolah mean, median, modus, dan interpretasi data.', jp: 16 },
  { id: 'u8', sem: 2, topik: 'Peluang Empirik & Teoretis', tp: 'Menghitung peluang kejadian sederhana kontekstual.', jp: 14 }
];

let promesWeekFlags = {
  1: { '6_1': 'MPLS', '8_3': 'STS', '11_1': 'SAS', '11_3': 'LIBUR', '11_4': 'LIBUR' },
  2: { '2_1': 'LIBUR', '5_1': 'SAS', '5_3': 'LIBUR', '5_4': 'LIBUR' }
};
let promesGrid = {};

let rmeState = {
  jpPerMinggu: 4,
  menitPerJp: 40,
  projekPersen: 20,
  cadanganJp: 4,
  sem1: [
    { month: 'Juli', total: 4, nonEff: 2, ket: 'Libur kenaikan kelas & MPLS' },
    { month: 'Agustus', total: 4, nonEff: 0, ket: 'Minggu efektif penuh' },
    { month: 'September', total: 5, nonEff: 1, ket: 'Sumatif Tengah Semester (STS)' },
    { month: 'Oktober', total: 4, nonEff: 0, ket: 'Minggu efektif penuh' },
    { month: 'November', total: 4, nonEff: 0, ket: 'Minggu efektif penuh' },
    { month: 'Desember', total: 5, nonEff: 3, ket: 'SAS, rapor & libur sem I' }
  ],
  sem2: [
    { month: 'Januari', total: 4, nonEff: 0, ket: 'Awal semester genap' },
    { month: 'Februari', total: 4, nonEff: 0, ket: 'Minggu efektif penuh' },
    { month: 'Maret', total: 5, nonEff: 2, ket: 'Libur Nyepi & Idulfitri 1448 H' },
    { month: 'April', total: 4, nonEff: 0, ket: 'Minggu efektif penuh' },
    { month: 'Mei', total: 4, nonEff: 1, ket: 'Libur hari besar keagamaan' },
    { month: 'Juni', total: 5, nonEff: 3, ket: 'SAT, rapor & libur akhir TA' }
  ]
};

let kaldikState = {
  startYear: 2026,
  daysMode: 5,
  activeBrush: 'kegiatan',
  events: buildDefaultKaldikEvents(2026)
};

let students = JSON.parse(JSON.stringify(DEFAULT_STUDENTS));
let absenRecords = {};
let nilaiState = {
  kktp: 75,
  columns: [
    { id: 'c1', label: 'Formatif 1', weight: 20 },
    { id: 'c2', label: 'Formatif 2', weight: 20 },
    { id: 'c3', label: 'Proyek / Tugas', weight: 20 },
    { id: 'c4', label: 'STS', weight: 20 },
    { id: 'c5', label: 'SAS / SAT', weight: 20 }
  ],
  scores: {}
};

function seedInitialScoresAndAbsen() {
  const sampleBase = [88, 92, 74, 84, 79, 95, 70, 86, 82, 90, 77, 89, 72, 91, 80];
  students.forEach((s, idx) => {
    if (!nilaiState.scores[s.id]) {
      const b = sampleBase[idx % sampleBase.length];
      nilaiState.scores[s.id] = {
        c1: Math.min(100, b),
        c2: Math.min(100, b + (idx % 3 === 0 ? 3 : -2)),
        c3: Math.min(100, b + 4),
        c4: Math.max(55, b - 4),
        c5: Math.min(100, b + 1)
      };
    }
  });
  const defaultMonthKey = `${kaldikState.startYear}-07`;
  if (!absenRecords[defaultMonthKey]) {
    absenRecords[defaultMonthKey] = {};
    students.forEach((s, idx) => {
      absenRecords[defaultMonthKey][s.id] = {};
      for (let c = 1; c <= 8; c++) {
        absenRecords[defaultMonthKey][s.id][c] = (idx === 2 && c === 4) ? 'S' : (idx === 6 && c === 6) ? 'I' : (idx === 12 && c === 7) ? 'A' : 'H';
      }
    });
  }
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeCreateIcons() {
  try {
    if (typeof lucide !== 'undefined' && lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  } catch (e) {
    console.warn('Lucide icons skip:', e);
  }
}

function setFlexVisible(el, visible) {
  if (!el) return;
  el.classList.toggle('hidden', !visible);
  el.classList.toggle('flex', visible);
}

function getFaseFromKelas(kelas) {
  const m = String(kelas || '').match(/(\d+)/);
  const n = m ? parseInt(m[1], 10) : 8;
  if (n <= 2) return 'Fase A';
  if (n <= 4) return 'Fase B';
  if (n <= 6) return 'Fase C';
  if (n <= 9) return 'Fase D';
  if (n === 10) return 'Fase E';
  return 'Fase F';
}

function normalizeHex(hex, fallback) {
  const raw = String(hex || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(raw)) return raw.toLowerCase();
  return fallback;
}

function hexToRgb(hex) {
  const c = normalizeHex(hex, '#000000').slice(1);
  return { r: parseInt(c.slice(0, 2), 16), g: parseInt(c.slice(2, 4), 16), b: parseInt(c.slice(4, 6), 16) };
}

function mixColor(hexA, hexB, w) {
  const a = hexToRgb(hexA), b = hexToRgb(hexB);
  const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${toHex(a.r + (b.r - a.r) * w)}${toHex(a.g + (b.g - a.g) * w)}${toHex(a.b + (b.b - a.b) * w)}`;
}

function getContrastText(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 155 ? '#0f172a' : '#ffffff';
}

function buildColorTheme(data) {
  const primary = normalizeHex(data.warnaUtama, DEFAULT_COLORS.primary);
  const accent = normalizeHex(data.warnaAksen, DEFAULT_COLORS.accent);
  const dark = normalizeHex(data.warnaGelap, DEFAULT_COLORS.dark);
  return {
    primaryMain: primary,
    primaryBanner: mixColor(primary, '#000000', 0.08),
    primaryText: getContrastText(primary),
    primarySoftBg: mixColor(primary, '#ffffff', 0.92),
    primarySubheadBg: mixColor(primary, '#ffffff', 0.85),
    accent,
    dark,
    darkText: getContrastText(dark)
  };
}

// Persistensi ke localStorage
function syncIdentityFromDom() {
  if (!document.getElementById('satuanPendidikan')) return;
  const val = (id, fallback) => {
    const el = document.getElementById(id);
    return el ? el.value : fallback;
  };
  const mapelRaw = val('mapel', identityState.mapelRaw || 'Matematika');
  const mapelManual = val('mapelManual', identityState.mapelManual || '');
  identityState = {
    satuanPendidikan: val('satuanPendidikan', identityState.satuanPendidikan).trim() || '-',
    namaGuru: val('namaGuru', identityState.namaGuru).trim() || '-',
    nipGuru: val('nipGuru', identityState.nipGuru).trim() || '-',
    namaKepsek: val('namaKepsek', identityState.namaKepsek).trim() || '-',
    nipKepsek: val('nipKepsek', identityState.nipKepsek).trim() || '-',
    jenjang: val('jenjang', identityState.jenjang) || 'SMP',
    kelas: val('kelas', identityState.kelas) || 'Kelas 8',
    semester: val('semester', identityState.semester) || 'Semester I (Ganjil)',
    tahunAjaran: val('tahunAjaran', identityState.tahunAjaran).trim() || '2026/2027',
    tempatTanggal: val('tempatTanggal', identityState.tempatTanggal).trim() || '-',
    ukuranKertas: val('ukuranKertas', identityState.ukuranKertas) || 'A4',
    warnaUtama: normalizeHex(val('warnaUtama', identityState.warnaUtama), DEFAULT_COLORS.primary),
    warnaAksen: normalizeHex(val('warnaAksen', identityState.warnaAksen), DEFAULT_COLORS.accent),
    warnaGelap: normalizeHex(val('warnaGelap', identityState.warnaGelap), DEFAULT_COLORS.dark),
    mapel: mapelRaw === 'LAINNYA' ? (mapelManual.trim() || 'Mata Pelajaran Lainnya') : mapelRaw,
    mapelRaw,
    mapelManual
  };
}

function syncRpmMetaFromDom() {
  if (!document.getElementById('materiPokok')) return;
  const el = (id) => document.getElementById(id);
  if (el('landasanRegulasi')) rpmMetaState.landasanRegulasi = el('landasanRegulasi').value;
  if (el('materiPokok')) rpmMetaState.materiPokok = el('materiPokok').value;
  if (el('tujuanPembelajaran')) rpmMetaState.tujuanPembelajaran = el('tujuanPembelajaran').value;
  if (el('ekspektasi')) rpmMetaState.ekspektasi = el('ekspektasi').value;
  if (document.querySelector('.dimensi-checkbox')) {
    rpmMetaState.selectedDimensi = Array.from(document.querySelectorAll('.dimensi-checkbox:checked')).map(c => c.value);
  }
  if (el('rhkSelect')) rpmMetaState.selectedRhkId = el('rhkSelect').value;
  if (document.querySelector('.indikator-checkbox')) {
    rpmMetaState.selectedIndikator = Array.from(document.querySelectorAll('.indikator-checkbox:checked')).map(c => c.value);
  }
}

function persistSuiteSnapshotNow() {
  try {
    syncIdentityFromDom();
    syncRpmMetaFromDom();
    const snapshot = {
      identity: identityState,
      rpmMeta: rpmMetaState,
      pertemuanState,
      aiContentState,
      protaUnits,
      promesWeekFlags,
      promesGrid,
      rmeState,
      kaldikState,
      students,
      absenRecords,
      nilaiState,
      aiMode: aiConnectionState.mode,
      aiServerUrl: aiConnectionState.serverUrl
    };
    localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(snapshot));
  } catch (e) {
    // Abaikan bila quota/storage dibatasi
  }
}

let saveTimer;
function saveSuiteState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(persistSuiteSnapshotNow, 250);
}

function loadSuiteState() {
  try {
    const raw = localStorage.getItem(SUITE_STORAGE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (s.identity) identityState = { ...identityState, ...s.identity };
    if (s.rpmMeta) rpmMetaState = { ...rpmMetaState, ...s.rpmMeta };
    if (Array.isArray(s.pertemuanState) && s.pertemuanState.length > 0) pertemuanState = s.pertemuanState;
    if (s.aiContentState && Array.isArray(s.aiContentState.pertemuan)) aiContentState = s.aiContentState;
    if (Array.isArray(s.protaUnits) && s.protaUnits.length > 0) protaUnits = s.protaUnits;
    if (s.promesWeekFlags) promesWeekFlags = s.promesWeekFlags;
    if (s.promesGrid) promesGrid = s.promesGrid;
    if (s.rmeState) rmeState = s.rmeState;
    if (s.kaldikState) kaldikState = s.kaldikState;
    if (Array.isArray(s.students) && s.students.length > 0) students = s.students;
    if (s.absenRecords) absenRecords = s.absenRecords;
    if (s.nilaiState && Array.isArray(s.nilaiState.columns)) nilaiState = s.nilaiState;
    if (s.aiMode === 'server' || s.aiMode === 'direct') aiConnectionState.mode = s.aiMode;
    if (typeof s.aiServerUrl === 'string' && s.aiServerUrl.trim()) aiConnectionState.serverUrl = s.aiServerUrl.trim();
  } catch (e) {
    console.warn('State awal dipakai:', e);
  }
}

function applyIdentityToDom() {
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined && v !== null) el.value = v;
  };
  setVal('satuanPendidikan', identityState.satuanPendidikan);
  setVal('namaGuru', identityState.namaGuru);
  setVal('nipGuru', identityState.nipGuru);
  setVal('namaKepsek', identityState.namaKepsek);
  setVal('nipKepsek', identityState.nipKepsek);
  setVal('jenjang', identityState.jenjang);
  handleJenjangChange(true);
  const kelasEl = document.getElementById('kelas');
  if (kelasEl) {
    const opts = Array.from(kelasEl.options).map(o => o.value);
    kelasEl.value = opts.includes(identityState.kelas) ? identityState.kelas : (opts[0] || '');
  }
  setVal('semester', identityState.semester);
  setVal('tahunAjaran', identityState.tahunAjaran);
  setVal('tempatTanggal', identityState.tempatTanggal);
  setVal('ukuranKertas', identityState.ukuranKertas);
  setVal('warnaUtama', identityState.warnaUtama);
  setVal('warnaAksen', identityState.warnaAksen);
  setVal('warnaGelap', identityState.warnaGelap);
  setVal('mapel', identityState.mapelRaw || 'Matematika');
  setVal('mapelManual', identityState.mapelManual || '');
}

function applyRpmMetaToDom() {
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined && v !== null) el.value = v;
  };
  setVal('landasanRegulasi', rpmMetaState.landasanRegulasi);
  setVal('materiPokok', rpmMetaState.materiPokok);
  setVal('tujuanPembelajaran', rpmMetaState.tujuanPembelajaran);
  setVal('ekspektasi', rpmMetaState.ekspektasi);
  setVal('jumlahPertemuan', String(pertemuanState.length));
}

// Modal Konfirmasi & Toast
let pendingConfirmCallback = null;
function showConfirmModal(title, message, onConfirm, okLabel = 'Ya, Lanjutkan') {
  const modal = document.getElementById('confirmModal');
  if (!modal) return;
  document.getElementById('confirmModalTitle').textContent = title;
  document.getElementById('confirmModalMessage').textContent = message;
  document.getElementById('confirmModalOkBtn').textContent = okLabel;
  pendingConfirmCallback = onConfirm;
  modal.classList.remove('hidden');
}

function closeConfirmModal(confirmed) {
  const modal = document.getElementById('confirmModal');
  if (modal) modal.classList.add('hidden');
  const cb = pendingConfirmCallback;
  pendingConfirmCallback = null;
  if (confirmed && typeof cb === 'function') cb();
}

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toastMessage');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('toast-enter');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.add('hidden'), 3200);
}

// =========================================================================
// 2. NAVIGASI MULTI-HALAMAN & SINKRONISASI BERANDA
// =========================================================================

function updateActiveNavHighlight(navKey) {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.classList.toggle('is-active', el.getAttribute('data-nav') === navKey);
  });
}

function navigateTo(view, subTab) {
  persistSuiteSnapshotNow();
  if (view === 'prota' && activePage === 'prota') {
    if (subTab) switchProtaTab(subTab, true);
    return;
  }
  if ((view === 'absen' || view === 'nilai') && activePage === 'siswa') {
    switchSiswaTab(view, true);
    return;
  }
  if (view === 'prota' && subTab) {
    window.location.href = `protames.html#${subTab}`;
    return;
  }
  window.location.href = PAGE_ROUTES[view] || 'index.html';
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileNavMenu');
  if (menu) menu.classList.toggle('hidden');
}

function getActiveMapel() {
  const sel = document.getElementById('mapel');
  if (!sel) return identityState.mapel || 'Matematika';
  if (sel.value === 'LAINNYA') {
    return (document.getElementById('mapelManual')?.value || '').trim() || 'Mata Pelajaran Lainnya';
  }
  return sel.value;
}

function collectIdentityData() {
  syncIdentityFromDom();
  return { ...identityState };
}

function onSharedIdentityChange() {
  syncIdentityFromDom();
  updateHomeSummary();
  scheduleRpmUpdate();
  saveSuiteState();
}

function updateHomeSummary() {
  if (!document.getElementById('homeSchoolName')) return;
  const d = collectIdentityData();
  const rmeTotals = calcRmeTotals();
  const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
  setTxt('homeSchoolName', d.satuanPendidikan);
  setTxt('homeTeacherMeta', `${d.namaGuru} • ${d.mapel} • ${d.kelas} (${d.jenjang})`);
  setTxt('homeTahunAjaran', `TA ${d.tahunAjaran} • ${d.semester}`);
  setTxt('homeRpmMeta', `${pertemuanState.length} Pertemuan`);
  setTxt('homeProtaMeta', `${protaUnits.length} Unit Materi`);
  setTxt('homeAlokasiMeta', `${rmeTotals.me1 + rmeTotals.me2} Minggu Efektif`);
  setTxt('homeKaldikMeta', `TA ${kaldikState.startYear}/${kaldikState.startYear + 1} (${kaldikState.daysMode} hr)`);
  setTxt('homeSiswaMeta1', `${students.length} Siswa`);
  setTxt('homeSiswaMeta2', `KKTP ${nilaiState.kktp}`);
}

// Helper ekspor Word (.doc), Excel (.xls) dan Cetak PDF
function triggerBlobDownload(content, mime, filename) {
  try {
    const blob = new Blob(['\ufeff', content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`File "${filename}" berhasil diunduh!`);
  } catch (e) {
    console.error(e);
    showToast('Gagal mengunduh file. Coba ulangi kembali.');
  }
}

function exportWordDoc(bodyHtml, title, orientation = 'portrait', paperSize = 'A4') {
  const dims = paperSize === 'F4'
    ? (orientation === 'landscape' ? '33.0cm 21.5cm' : '21.5cm 33.0cm')
    : (orientation === 'landscape' ? '29.7cm 21.0cm' : '21.0cm 29.7cm');
  const html = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${escapeHtml(title)}</title>
    <style>
      @page WordSection1 { size: ${dims}; mso-page-orientation: ${orientation}; margin: 1.3cm; }
      div.WordSection1 { page: WordSection1; }
      body { font-family: Calibri, Arial, sans-serif; font-size: 9.5pt; color: #0f172a; margin: 0; }
      table { border-collapse: collapse; width: 100%; mso-table-lspace:0pt; mso-table-rspace:0pt; }
      p { margin: 0; }
    </style></head>
    <body><div class="WordSection1">${bodyHtml}</div></body></html>`;
  const safeName = title.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);
  triggerBlobDownload(html, 'application/msword;charset=utf-8', `${safeName}_${paperSize}.doc`);
}

function exportExcelXls(tableHtml, title) {
  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="utf-8"><style>
      body { font-family: Calibri, Arial, sans-serif; font-size: 10pt; }
      table { border-collapse: collapse; }
      th, td { border: 1px solid #94a3b8; padding: 4px 6px; }
    </style></head><body>${tableHtml}</body></html>`;
  const safeName = title.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);
  triggerBlobDownload(html, 'application/vnd.ms-excel;charset=utf-8', `${safeName}.xls`);
}

function triggerPrintHtml(html, orientation = 'portrait', paperSize = 'A4') {
  const dims = paperSize === 'F4'
    ? (orientation === 'landscape' ? '33cm 21.5cm' : '21.5cm 33cm')
    : (orientation === 'landscape' ? '29.7cm 21cm' : '21cm 29.7cm');
  const dynStyle = document.getElementById('dynamicPrintPageSize');
  if (dynStyle) dynStyle.textContent = `@page { size: ${dims}; margin: 1cm; }`;
  const root = document.getElementById('printRoot');
  if (root) root.innerHTML = html;
  window.print();
}

function buildSignatureHtml(d, forWord = false) {
  const gap = forWord ? '44pt' : '48px';
  return `
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; margin-top:14px; font-size:${forWord ? '9.5pt' : '11px'};">
      <tr>
        <td style="width:50%; vertical-align:top; padding:4px 12px 0 4px;">
          <div>Mengetahui,</div>
          <div style="font-weight:bold;">Kepala Sekolah</div>
          <div style="height:${gap};"></div>
          <div style="font-weight:bold; text-decoration:underline;">${escapeHtml(d.namaKepsek)}</div>
          <div>NIP. ${escapeHtml(d.nipKepsek)}</div>
        </td>
        <td style="width:50%; vertical-align:top; padding:4px 4px 0 24px;">
          <div>${escapeHtml(d.tempatTanggal)}</div>
          <div style="font-weight:bold;">Guru Mata Pelajaran</div>
          <div style="height:${gap};"></div>
          <div style="font-weight:bold; text-decoration:underline;">${escapeHtml(d.namaGuru)}</div>
          <div>NIP. ${escapeHtml(d.nipGuru)}</div>
        </td>
      </tr>
    </table>`;
}

// =========================================================================
// 3. MODUL 1: GENERATOR RPM + PROFIL RUMPUN + AI CLOUDFLARE PROXY
// =========================================================================

function detectRumpunProfile(mapel) {
  const s = String(mapel || '').toLowerCase();
  if (/matematika|aljabar|geometri/.test(s)) return { key: 'matematika', label: 'Profil Matematika', defaultMetode: 'Pembelajaran Berbasis Masalah (PBL)' };
  if (/bahasa|sastra|indonesia|inggris/.test(s)) return { key: 'bahasa', label: 'Profil Bahasa & Sastra', defaultMetode: 'Discovery Learning' };
  if (/ipa|ipas|fisika|kimia|biologi|sains/.test(s)) return { key: 'sains', label: 'Profil Sains', defaultMetode: 'Inquiry Learning' };
  if (/ips|ekonomi|sosiologi|geografi|sejarah/.test(s)) return { key: 'sosial', label: 'Profil Sosial', defaultMetode: 'Kooperatif / Jigsaw' };
  if (/agama|budi pekerti/.test(s)) return { key: 'agama', label: 'Profil Agama & Budi Pekerti', defaultMetode: 'Discovery Learning' };
  if (/pancasila|ppkn/.test(s)) return { key: 'ppkn', label: 'Profil Pancasila', defaultMetode: 'Pembelajaran Berbasis Masalah (PBL)' };
  if (/pjok|olahraga/.test(s)) return { key: 'pjok', label: 'Profil PJOK', defaultMetode: 'Praktikum / Eksperimen' };
  if (/seni|prakarya/.test(s)) return { key: 'seni', label: 'Profil Seni & Prakarya', defaultMetode: 'Pembelajaran Berbasis Proyek (PjBL)' };
  if (/informatika|tik|koding/.test(s)) return { key: 'informatika', label: 'Profil Informatika', defaultMetode: 'Praktikum / Eksperimen' };
  return { key: 'umum', label: 'Profil Umum', defaultMetode: 'Discovery Learning' };
}

function handleJenjangChange(isInit = false) {
  const jEl = document.getElementById('jenjang');
  const kSel = document.getElementById('kelas');
  if (!jEl || !kSel) return;
  const opts = kelasByJenjang[jEl.value] || kelasByJenjang.SMP;
  kSel.innerHTML = opts.map(k => `<option value="${k}">${k}</option>`).join('');
  if (isInit && jEl.value === 'SMP') kSel.value = 'Kelas 8';
  if (!isInit) onSharedIdentityChange();
}

function handleMapelChange() {
  const mEl = document.getElementById('mapel');
  if (!mEl) return;
  const isManual = mEl.value === 'LAINNYA';
  const wrap = document.getElementById('mapelManualWrapper');
  if (wrap) wrap.classList.toggle('hidden', !isManual);
  handleMateriOrMapelChange();
  saveSuiteState();
}

function handleMateriOrMapelChange() {
  syncIdentityFromDom();
  syncRpmMetaFromDom();
  const profile = detectRumpunProfile(getActiveMapel());
  const lbl = document.getElementById('rumpunMapelLabel');
  if (lbl) lbl.textContent = profile.label;
  generateTpRecommendations();
  scheduleRpmUpdate();
  saveSuiteState();
}

function handleTpInputChange() {
  syncRpmMetaFromDom();
  scheduleRpmUpdate();
  saveSuiteState();
}

function renderColorPresets() {
  const c = document.getElementById('colorPresetsContainer');
  if (!c) return;
  const curP = normalizeHex(document.getElementById('warnaUtama')?.value, DEFAULT_COLORS.primary);
  const curA = normalizeHex(document.getElementById('warnaAksen')?.value, DEFAULT_COLORS.accent);
  c.innerHTML = COLOR_PRESETS.map(p => {
    const active = curP === p.primary && curA === p.accent;
    return `<button type="button" onclick="applyColorPreset('${p.id}')" class="px-2 py-1 rounded-lg border text-[10.5px] flex items-center gap-1.5 transition ${active ? 'bg-white border-slate-800 font-bold text-slate-900 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'}">
      <span class="inline-flex -space-x-1"><span class="w-2.5 h-2.5 rounded-full border border-white" style="background:${p.primary}"></span><span class="w-2.5 h-2.5 rounded-full border border-white" style="background:${p.accent}"></span></span>
      <span>${escapeHtml(p.name)}</span>
    </button>`;
  }).join('');
  const h1 = document.getElementById('hexWarnaUtama');
  const h2 = document.getElementById('hexWarnaAksen');
  const h3 = document.getElementById('hexWarnaGelap');
  if (h1) h1.textContent = curP.toUpperCase();
  if (h2) h2.textContent = curA.toUpperCase();
  if (h3) h3.textContent = normalizeHex(document.getElementById('warnaGelap')?.value, DEFAULT_COLORS.dark).toUpperCase();
}

function applyColorPreset(id) {
  const p = COLOR_PRESETS.find(x => x.id === id) || COLOR_PRESETS[0];
  const u = document.getElementById('warnaUtama');
  const a = document.getElementById('warnaAksen');
  const g = document.getElementById('warnaGelap');
  if (u) u.value = p.primary;
  if (a) a.value = p.accent;
  if (g) g.value = p.dark;
  renderColorPresets();
  onSharedIdentityChange();
}

function handleCustomColorChange() {
  renderColorPresets();
  onSharedIdentityChange();
}

function resetThemeColors() {
  applyColorPreset('default');
}

function generateTpRecommendations() {
  const box = document.getElementById('tpRecommendations');
  if (!box) return;
  const materi = (document.getElementById('materiPokok')?.value || '').trim() || 'Materi Pokok';
  const mapel = getActiveMapel();
  currentTpSuggestions = [
    `Peserta didik mampu memahami konsep dasar, istilah kunci, dan karakteristik ${materi} pada mata pelajaran ${mapel}.`,
    `Peserta didik mampu menerapkan prinsip ${materi} untuk menyelesaikan permasalahan kontekstual secara tepat dan sistematis.`,
    `Peserta didik mampu menganalisis hubungan antar unsur serta mengevaluasi solusi terkait ${materi} secara kritis.`,
    `Peserta didik mampu merancang dan mempresentasikan karya/proyek kolaboratif berbasis ${materi} dengan percaya diri.`
  ];
  box.innerHTML = currentTpSuggestions.map((t, i) => `
    <button type="button" onclick="appendTp(${i})" class="w-full text-left text-xs bg-white hover:bg-emerald-100/70 border border-emerald-200 rounded-lg px-3 py-2 text-slate-700 transition flex items-start gap-2">
      <span class="text-rpm-emerald font-bold shrink-0">+</span><span>${escapeHtml(t)}</span>
    </button>`).join('');
}

function appendTp(idx) {
  const ta = document.getElementById('tujuanPembelajaran');
  if (!ta || !currentTpSuggestions[idx]) return;
  const lines = ta.value.trim() ? ta.value.trim().split('\n').filter(Boolean) : [];
  ta.value = ta.value.trim() ? `${ta.value.trim()}\n${lines.length + 1}. ${currentTpSuggestions[idx]}` : `1. ${currentTpSuggestions[idx]}`;
  handleTpInputChange();
  showToast('Tujuan Pembelajaran ditambahkan!');
}

function renderDimensiCheckboxes() {
  const c = document.getElementById('dimensiContainer');
  if (!c) return;
  const selected = Array.isArray(rpmMetaState.selectedDimensi)
    ? rpmMetaState.selectedDimensi
    : ['Penalaran Kritis', 'Kreativitas', 'Kolaborasi', 'Kemandirian', 'Komunikasi'];
  c.innerHTML = dimensiList.map(dim => `
    <label class="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50/70 cursor-pointer text-xs">
      <input type="checkbox" value="${escapeHtml(dim)}" class="dimensi-checkbox w-4 h-4 rounded border-slate-300 text-rpm-emerald" ${selected.includes(dim) ? 'checked' : ''} onchange="syncRpmMetaFromDom(); scheduleRpmUpdate(); saveSuiteState();">
      <span class="font-medium text-slate-700">${escapeHtml(dim)}</span>
    </label>`).join('');
}

function toggleAllDimensi() {
  const cbs = Array.from(document.querySelectorAll('.dimensi-checkbox'));
  if (!cbs.length) return;
  const next = !cbs.every(cb => cb.checked);
  cbs.forEach(cb => cb.checked = next);
  syncRpmMetaFromDom();
  scheduleRpmUpdate();
  saveSuiteState();
}

function renderRhkOptions() {
  const sel = document.getElementById('rhkSelect');
  if (!sel) return;
  sel.innerHTML = rhkData.map(r => `<option value="${r.id}">${escapeHtml(r.title)}</option>`).join('');
  sel.value = rhkData.some(r => r.id === rpmMetaState.selectedRhkId) ? rpmMetaState.selectedRhkId : rhkData[0].id;
  handleRhkChange(true);
}

function handleRhkChange(isInit = false) {
  const sel = document.getElementById('rhkSelect');
  const box = document.getElementById('indikatorContainer');
  if (!sel || !box) return;
  const rhk = rhkData.find(r => r.id === sel.value) || rhkData[0];
  const savedInd = isInit && Array.isArray(rpmMetaState.selectedIndikator) ? rpmMetaState.selectedIndikator : null;
  box.innerHTML = rhk.indikator.map((ind, i) => {
    const checked = savedInd ? savedInd.includes(ind) : i < 2;
    return `
      <label class="flex items-start gap-2 p-2 rounded-lg bg-white border border-slate-200 cursor-pointer text-xs">
        <input type="checkbox" value="${escapeHtml(ind)}" class="indikator-checkbox mt-0.5 w-4 h-4 rounded border-slate-300 text-rpm-emerald shrink-0" ${checked ? 'checked' : ''} onchange="syncRpmMetaFromDom(); scheduleRpmUpdate(); saveSuiteState();">
        <span class="text-slate-700 leading-snug">${escapeHtml(ind)}</span>
      </label>`;
  }).join('');
  if (!isInit) {
    syncRpmMetaFromDom();
    saveSuiteState();
  }
  scheduleRpmUpdate();
}

function toggleAllIndikator() {
  const cbs = Array.from(document.querySelectorAll('.indikator-checkbox'));
  if (!cbs.length) return;
  const next = !cbs.every(cb => cb.checked);
  cbs.forEach(cb => cb.checked = next);
  syncRpmMetaFromDom();
  scheduleRpmUpdate();
  saveSuiteState();
}

function renderPertemuanInputs(count) {
  const container = document.getElementById('pertemuanContainer');
  if (!container) return;
  const total = Math.max(1, parseInt(count, 10) || 1);
  while (pertemuanState.length < total) {
    pertemuanState.push({ durasi: '2 × 40 menit', metode: metodeOptions[pertemuanState.length % 4], manualMetode: false, subTitle: '', subMateri: '' });
  }
  container.innerHTML = pertemuanState.slice(0, total).map((p, i) => {
    const opts = metodeOptions.map(m => `<option value="${escapeHtml(m)}" ${p.metode === m ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('');
    return `
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
          <div class="sm:col-span-3 flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-rpm-dark text-white text-[11px] font-bold flex items-center justify-center shrink-0">${i + 1}</span>
            <span class="text-xs font-bold text-slate-800">Pertemuan ${i + 1}</span>
          </div>
          <div class="sm:col-span-3">
            <input type="text" value="${escapeHtml(p.durasi)}" placeholder="2 × 40 menit" oninput="updatePertemuanField(${i}, 'durasi', this.value)" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
          </div>
          <div class="sm:col-span-6 flex items-center gap-1.5">
            <select onchange="updatePertemuanField(${i}, 'metode', this.value)" class="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs">${opts}</select>
            ${total > 1 ? `<button type="button" onclick="hapusPertemuan(${i})" title="Hapus" class="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>` : ''}
          </div>
        </div>
        <input type="text" value="${escapeHtml(p.subMateri || '')}" placeholder="Sub-materi / fokus P${i + 1} (opsional — kosong = otomatis)" oninput="updatePertemuanField(${i}, 'subMateri', this.value)" class="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11.5px]">
      </div>`;
  }).join('');
  safeCreateIcons();
}

function updatePertemuanField(idx, field, val) {
  if (!pertemuanState[idx]) return;
  pertemuanState[idx][field] = val;
  if (field === 'metode') pertemuanState[idx].manualMetode = true;
  scheduleRpmUpdate();
  saveSuiteState();
}

function handleJumlahPertemuanChange() {
  const el = document.getElementById('jumlahPertemuan');
  if (!el) return;
  const raw = parseInt(el.value, 10);
  if (!isNaN(raw) && raw >= 1 && raw <= 36) {
    renderPertemuanInputs(raw);
    scheduleRpmUpdate();
    saveSuiteState();
  }
}

function normalizeJumlahPertemuan() {
  const el = document.getElementById('jumlahPertemuan');
  if (!el) return;
  let v = parseInt(el.value, 10);
  if (isNaN(v) || v < 1) v = 1;
  if (v > 36) v = 36;
  el.value = String(v);
  pertemuanState = pertemuanState.slice(0, v);
  renderPertemuanInputs(v);
  scheduleRpmUpdate();
  saveSuiteState();
}

function tambahSatuPertemuan() {
  const el = document.getElementById('jumlahPertemuan');
  if (!el) return;
  const v = Math.min(36, (parseInt(el.value, 10) || 1) + 1);
  el.value = String(v);
  renderPertemuanInputs(v);
  scheduleRpmUpdate();
  saveSuiteState();
}

function hapusPertemuan(idx) {
  if (pertemuanState.length <= 1) return;
  pertemuanState.splice(idx, 1);
  const el = document.getElementById('jumlahPertemuan');
  if (el) el.value = String(pertemuanState.length);
  renderPertemuanInputs(pertemuanState.length);
  scheduleRpmUpdate();
  saveSuiteState();
}

function resetAllPertemuanMetode() {
  const seq = ['Discovery Learning', 'Pembelajaran Berbasis Masalah (PBL)', 'Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)', 'Pembelajaran Berdiferensiasi'];
  pertemuanState.forEach((p, idx) => {
    p.metode = seq[idx % seq.length];
    p.manualMetode = false;
  });
  renderPertemuanInputs(parseInt(document.getElementById('jumlahPertemuan')?.value, 10) || 1);
  scheduleRpmUpdate();
  saveSuiteState();
  showToast('Metode pedagogis disesuaikan otomatis!');
}

function toggleRpmToolBox(id) {
  ['aiServerConfigBox', 'subMateriImportBox', 'aiPromptPreviewBox', 'aiImportBox'].forEach(boxId => {
    const el = document.getElementById(boxId);
    if (!el) return;
    if (boxId === id) {
      el.classList.toggle('hidden');
      if (boxId === 'aiPromptPreviewBox' && !el.classList.contains('hidden')) refreshAiPromptPreview();
    } else {
      el.classList.add('hidden');
    }
  });
  safeCreateIcons();
}

function updateAiModeUi() {
  const btnS = document.getElementById('aiModeBtnServer');
  const btnD = document.getElementById('aiModeBtnDirect');
  if (!btnS || !btnD) return;
  const isServer = aiConnectionState.mode === 'server';
  const activeCls = 'px-3 py-2 rounded-lg border text-left transition bg-emerald-50 border-rpm-emerald text-rpm-dark ring-1 ring-rpm-emerald/30';
  const idleCls = 'px-3 py-2 rounded-lg border text-left transition bg-white border-slate-200 text-slate-600';
  btnS.className = isServer ? activeCls : idleCls;
  btnD.className = isServer ? idleCls : activeCls;
  const wrap = document.getElementById('aiServerFieldsWrapper');
  if (wrap) wrap.classList.toggle('hidden', !isServer);
  const urlEl = document.getElementById('aiServerUrl');
  if (urlEl) urlEl.value = aiConnectionState.serverUrl;
  const badge = document.getElementById('aiConnectionBadge');
  if (badge) {
    badge.textContent = isServer ? 'Server Cloudflare' : 'Gemini Preview';
    badge.className = isServer
      ? 'text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-200'
      : 'text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-rpm-dark border border-emerald-200';
  }
  const hint = document.getElementById('aiModeHint');
  if (hint) hint.textContent = aiContentState ? 'Konten AI Aktif' : (isServer ? 'Server Cloudflare Siap' : 'Gemini Preview Siap');
}

function handleAiModeChange(mode) {
  aiConnectionState.mode = mode === 'direct' ? 'direct' : 'server';
  updateAiModeUi();
  setAiOnlineStatus('', '');
  saveSuiteState();
}

function saveAiServerSettings() {
  const urlEl = document.getElementById('aiServerUrl');
  if (urlEl) aiConnectionState.serverUrl = urlEl.value.trim() || '/api/generate-rpm';
  saveSuiteState();
}

function handleServerTokenInput(val) {
  aiConnectionState.accessToken = String(val || '').trim();
}

function setAiOnlineStatus(kind, msg) {
  const el = document.getElementById('aiOnlineStatusMsg');
  if (!el) return;
  if (!msg) { setFlexVisible(el, false); return; }
  const style = kind === 'loading'
    ? 'bg-sky-50 border-sky-200 text-sky-900'
    : kind === 'error'
      ? 'bg-rose-50 border-rose-200 text-rose-800'
      : 'bg-emerald-50 border-emerald-200 text-rpm-dark';
  const prefix = kind === 'loading' ? '⏳' : kind === 'error' ? '!' : '✓';
  el.className = `rounded-lg px-3 py-2 text-[11px] font-medium border items-start gap-2 leading-snug ${style}`;
  el.innerHTML = `<span class="font-bold shrink-0">${prefix}</span><span>${escapeHtml(msg)}</span>`;
  setFlexVisible(el, true);
}

function setAiLoading(loading) {
  aiConnectionState.isLoading = loading;
  const btn = document.getElementById('btnGenerateAiOnline');
  const txt = document.getElementById('btnGenerateAiText');
  if (btn) btn.disabled = loading;
  if (txt) txt.textContent = loading ? 'Menyusun dengan AI...' : 'Generate AI Otomatis';
}

function updateAiStatusBar() {
  const bar = document.getElementById('aiActiveStatusBar');
  const txt = document.getElementById('aiActiveStatusText');
  if (!bar || !txt) return;
  if (!aiContentState) { setFlexVisible(bar, false); return; }
  txt.textContent = `Konten AI Aktif (${aiContentState.source}): ${aiContentState.pertemuan.length} pertemuan • ${aiContentState.glosarium.length} glosarium`;
  setFlexVisible(bar, true);
}

function buildAiPromptText() {
  const d = collectRpmFormData();
  const fase = getFaseFromKelas(d.kelas);
  const profile = detectRumpunProfile(d.mapel);
  const lines = d.pertemuanList.map(p => `- Pertemuan ${p.no} (${p.durasi}): ${p.subMateri || '(tentukan sub-materi ideal)'}`).join('\n');
  return [
    'Berperanlah sebagai ahli kurikulum & guru profesional Indonesia (Pembelajaran Mendalam BSKAP 46/2025).',
    `Jenjang/Kelas/Fase: ${d.jenjang} / ${d.kelas} / ${fase}`,
    `Semester: ${d.semester}`,
    `Mata Pelajaran: ${d.mapel} (${profile.label})`,
    `Materi Pokok: ${d.materiPokok}`,
    `Jumlah Pertemuan: ${d.jumlahPertemuan}`,
    lines,
    '',
    `Balas HANYA JSON valid dengan field: "tujuanPembelajaran" (3-4 string), "pertemuan" (tepat ${d.jumlahPertemuan} objek: subMateri, judulLengkap, fokus, metode, pemantik, eksplorasi, aplikasi, produkBukti, istilahKunci), "glosarium" (6-8 objek: istilah, definisi).`,
    `Pilihan metode wajib dari: ${metodeOptions.join(', ')}.`
  ].join('\n');
}

function refreshAiPromptPreview() {
  const ta = document.getElementById('aiPromptPreviewText');
  if (ta) ta.value = buildAiPromptText();
}

function copyTextSafe(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

function copyAiPrompt() {
  const t = buildAiPromptText();
  refreshAiPromptPreview();
  if (copyTextSafe(t)) showToast('Prompt AI berhasil disalin!');
  else {
    const box = document.getElementById('aiPromptPreviewBox');
    if (box) box.classList.remove('hidden');
    showToast('Tekan Ctrl+C pada kotak prompt yang terbuka.');
  }
}

function copyPromptFromPreview() {
  refreshAiPromptPreview();
  const val = document.getElementById('aiPromptPreviewText')?.value || '';
  showToast(copyTextSafe(val) ? 'Teks prompt disalin!' : 'Pilih teks lalu tekan Ctrl+C.');
}

function extractJsonSafely(raw) {
  let s = String(raw || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  const i1 = s.indexOf('{'), i2 = s.lastIndexOf('}');
  if (i1 === -1 || i2 <= i1) return { ok: false, error: 'Objek JSON { ... } tidak ditemukan.' };
  const slice = s.slice(i1, i2 + 1);
  try { return { ok: true, data: JSON.parse(slice) }; }
  catch (e1) {
    try { return { ok: true, data: JSON.parse(slice.replace(/[\u201C\u201D]/g, '"').replace(/,\s*([}\]])/g, '$1')) }; }
    catch (e2) { return { ok: false, error: 'JSON tidak valid atau terpotong: ' + e2.message }; }
  }
}

function applyAiObjectData(obj, sourceLabel) {
  if (!obj || !Array.isArray(obj.pertemuan) || obj.pertemuan.length === 0) {
    return { ok: false, error: 'Struktur AI tidak memuat array "pertemuan" yang valid.' };
  }
  const mapped = obj.pertemuan.map((p, idx) => {
    const sub = String(p.subMateri || `Sub-Materi ${idx + 1}`).trim();
    const met = metodeOptions.find(m => m.toLowerCase() === String(p.metode || '').toLowerCase()) || metodeOptions[idx % metodeOptions.length];
    return {
      isAi: true,
      subMateri: sub,
      judulLengkap: String(p.judulLengkap || sub).trim(),
      fokus: String(p.fokus || `Mendalami ${sub}.`).trim(),
      metode: met,
      pemantik: String(p.pemantik || `Apa pengalaman nyata terkait ${sub}?`).trim(),
      eksplorasi: String(p.eksplorasi || `Menelaah konsep dasar ${sub}.`).trim(),
      aplikasi: String(p.aplikasi || `Menyelesaikan aktivitas kolaboratif terkait ${sub}.`).trim(),
      produkBukti: String(p.produkBukti || `LKPD ${sub}.`).trim(),
      istilahKunci: Array.isArray(p.istilahKunci) ? p.istilahKunci : [sub]
    };
  });
  const glos = Array.isArray(obj.glosarium)
    ? obj.glosarium.map(g => ({ istilah: String(g.istilah || g.term || '').trim(), definisi: String(g.definisi || g.definition || '').trim() })).filter(g => g.istilah && g.definisi)
    : [];
  aiContentState = { source: sourceLabel, pertemuan: mapped, glosarium: glos };

  pertemuanState = mapped.map((m, idx) => ({
    durasi: pertemuanState[idx]?.durasi || '2 × 40 menit',
    metode: m.metode,
    manualMetode: false,
    subTitle: m.subMateri,
    subMateri: m.subMateri
  }));
  const jpEl = document.getElementById('jumlahPertemuan');
  if (jpEl) jpEl.value = String(mapped.length);
  if (Array.isArray(obj.tujuanPembelajaran) && obj.tujuanPembelajaran.length > 0) {
    const newTp = obj.tujuanPembelajaran
      .map((t, i) => `${i + 1}. ${String(t).replace(/^\s*\d+[\.\)]\s*/, '').trim()}`).join('\n');
    rpmMetaState.tujuanPembelajaran = newTp;
    const tpEl = document.getElementById('tujuanPembelajaran');
    if (tpEl) tpEl.value = newTp;
  }
  renderPertemuanInputs(mapped.length);
  updateAiModeUi();
  updateAiStatusBar();
  updateRpmPreview();
  saveSuiteState();
  return { ok: true, countPertemuan: mapped.length, countGlosarium: glos.length };
}

async function generateWithAiOnline() {
  if (aiConnectionState.isLoading) return;
  const d = collectRpmFormData();
  if (!d.materiPokok || d.materiPokok === '-') {
    setAiOnlineStatus('error', 'Isi Materi Pokok / Topik Pembelajaran terlebih dahulu.');
    return;
  }
  const fase = getFaseFromKelas(d.kelas);
  const profile = detectRumpunProfile(d.mapel);
  const isServer = aiConnectionState.mode === 'server';

  setAiLoading(true);
  setAiOnlineStatus('loading', `Menyusun ${d.jumlahPertemuan} pertemuan "${d.materiPokok}" via ${isServer ? 'Server Cloudflare' : 'Gemini Preview'}...`);
  try {
    let resultObj;
    if (isServer) {
      const endpoint = (document.getElementById('aiServerUrl')?.value || aiConnectionState.serverUrl || '/api/generate-rpm').trim();
      const headers = { 'Content-Type': 'application/json' };
      if (aiConnectionState.accessToken) headers['Authorization'] = `Bearer ${aiConnectionState.accessToken}`;
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          jenjang: d.jenjang, kelas: d.kelas, fase, semester: d.semester,
          mapel: d.mapel, profilRumpun: profile.label, materiPokok: d.materiPokok,
          jumlahPertemuan: d.jumlahPertemuan, pertemuanList: d.pertemuanList, metodeOptions
        })
      });
      const txt = await resp.text();
      let json = null;
      try { json = JSON.parse(txt); } catch (e) { json = null; }
      if (!resp.ok) {
        if (resp.status === 404) throw new Error(`Endpoint "${endpoint}" tidak ditemukan (404). Pastikan functions/api/generate-rpm.js aktif di Cloudflare Pages.`);
        throw new Error(json?.error || `Server mengembalikan status ${resp.status}.`);
      }
      resultObj = json?.data?.pertemuan ? json.data : json;
    } else {
      const apiKey = '';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${AI_DIRECT_MODEL}:generateContent?key=${apiKey}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: buildAiPromptText() }] }],
          systemInstruction: { parts: [{ text: AI_SYSTEM_INSTRUCTION }] },
          generationConfig: { responseMimeType: 'application/json' }
        })
      });
      const json = await resp.json().catch(() => null);
      if (!resp.ok) throw new Error(json?.error?.message || `Gagal memanggil Gemini API (${resp.status}).`);
      const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = extractJsonSafely(rawText);
      if (!parsed.ok) throw new Error(parsed.error);
      resultObj = parsed.data;
    }
    const applied = applyAiObjectData(resultObj, isServer ? 'Server AI' : 'Gemini AI');
    if (!applied.ok) throw new Error(applied.error);
    setAiOnlineStatus('success', `Berhasil! ${applied.countPertemuan} pertemuan & ${applied.countGlosarium} glosarium diperbarui otomatis.`);
    showToast('RPM AI Online berhasil disusun!');
  } catch (err) {
    setAiOnlineStatus('error', err?.message || 'Gagal menghubungi server AI. Gunakan tombol Salin Prompt / Tempel JSON sebagai alternatif.');
  } finally {
    setAiLoading(false);
  }
}

function applyBulkSubMateri() {
  const txtEl = document.getElementById('subMateriImportText');
  if (!txtEl) return;
  const lines = txtEl.value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) { showToast('Isi minimal 1 baris sub-materi.'); return; }
  while (pertemuanState.length < lines.length) {
    pertemuanState.push({ durasi: '2 × 40 menit', metode: metodeOptions[0], manualMetode: false, subTitle: '', subMateri: '' });
  }
  lines.forEach((line, i) => { pertemuanState[i].subMateri = line; });
  const jpEl = document.getElementById('jumlahPertemuan');
  if (jpEl) jpEl.value = String(lines.length);
  renderPertemuanInputs(lines.length);
  scheduleRpmUpdate();
  saveSuiteState();
  const box = document.getElementById('subMateriImportBox');
  if (box) box.classList.add('hidden');
  showToast(`${lines.length} sub-materi diterapkan!`);
}

function clearAllSubMateri() {
  pertemuanState.forEach(p => { p.subMateri = ''; });
  renderPertemuanInputs(parseInt(document.getElementById('jumlahPertemuan')?.value, 10) || 1);
  scheduleRpmUpdate();
  saveSuiteState();
  showToast('Sub-materi dikosongkan.');
}

function applyAiContent() {
  const errBox = document.getElementById('aiImportError');
  const txtEl = document.getElementById('aiImportText');
  if (!txtEl || !errBox) return;
  const parsed = extractJsonSafely(txtEl.value);
  if (!parsed.ok) { errBox.textContent = parsed.error; errBox.classList.remove('hidden'); return; }
  const applied = applyAiObjectData(parsed.data, 'Tempel JSON');
  if (!applied.ok) { errBox.textContent = applied.error; errBox.classList.remove('hidden'); return; }
  errBox.classList.add('hidden');
  document.getElementById('aiImportBox').classList.add('hidden');
  setAiOnlineStatus('success', `JSON diterapkan: ${applied.countPertemuan} pertemuan & ${applied.countGlosarium} glosarium.`);
  showToast('Hasil JSON AI berhasil diterapkan!');
}

function clearAiContent() {
  aiContentState = null;
  updateAiModeUi();
  updateAiStatusBar();
  setAiOnlineStatus('', '');
  scheduleRpmUpdate();
  saveSuiteState();
  showToast('Konten AI dihapus. Kembali ke mode otomatis.');
}

function collectRpmFormData() {
  const id = collectIdentityData();
  syncRpmMetaFromDom();
  const jpEl = document.getElementById('jumlahPertemuan');
  const count = jpEl ? Math.max(1, parseInt(jpEl.value, 10) || 1) : Math.max(1, pertemuanState.length);
  const pList = [];
  for (let i = 0; i < count; i++) {
    const p = pertemuanState[i] || { durasi: '2 × 40 menit', metode: metodeOptions[0], subMateri: '' };
    pList.push({ no: i + 1, durasi: p.durasi || '2 × 40 menit', metode: p.metode || metodeOptions[0], subMateri: (p.subMateri || '').trim() });
  }
  const rhkObj = rhkData.find(r => r.id === rpmMetaState.selectedRhkId) || rhkData[0];
  return {
    ...id,
    landasanRegulasi: (rpmMetaState.landasanRegulasi || '').trim() || '-',
    materiPokok: (rpmMetaState.materiPokok || '').trim() || '-',
    tujuanPembelajaran: (rpmMetaState.tujuanPembelajaran || '').trim() || '-',
    ekspektasi: (rpmMetaState.ekspektasi || '').trim() || '-',
    jumlahPertemuan: count,
    pertemuanList: pList,
    selectedDimensi: Array.isArray(rpmMetaState.selectedDimensi) ? rpmMetaState.selectedDimensi : [],
    selectedRhkTitle: rhkObj.title,
    selectedIndikator: Array.isArray(rpmMetaState.selectedIndikator) ? rpmMetaState.selectedIndikator : []
  };
}

function parseTotalMenit(durasi) {
  const s = String(durasi || '').toLowerCase();
  const m = s.match(/(\d+)\s*[×x*]\s*(\d+)/);
  if (m) return Math.max(20, parseInt(m[1], 10) * parseInt(m[2], 10));
  const mm = s.match(/(\d+)\s*(?:menit|mnt)/);
  if (mm) return Math.max(20, parseInt(mm[1], 10));
  return 80;
}

function buildRpmDocumentHtml(d, forWord = false) {
  const theme = buildColorTheme(d);
  const fase = getFaseFromKelas(d.kelas);
  const fs = forWord ? '9.5pt' : '11.5px';
  const fss = forWord ? '8.5pt' : '10px';
  const bCell = '1px solid #cbd5e1;';
  const tpLines = d.tujuanPembelajaran.split('\n').map(l => l.trim()).filter(Boolean);

  const unitList = d.pertemuanList.map((p, idx) => {
    const ai = aiContentState?.pertemuan?.[idx];
    const sub = p.subMateri || ai?.subMateri || (idx === 0 ? `Pengenalan Konsep Dasar ${d.materiPokok}` : idx === d.jumlahPertemuan - 1 ? `Proyek, Presentasi & Refleksi ${d.materiPokok}` : `Pendalaman & Aplikasi Tahap ${idx + 1} ${d.materiPokok}`);
    return {
      ...p,
      sub,
      judul: ai?.judulLengkap || sub,
      fokus: ai?.fokus || `Memahami dan menerapkan fokus "${sub}" dalam lingkup ${d.materiPokok}.`,
      pemantik: ai?.pemantik || `Pengalaman nyata apa yang berkaitan erat dengan "${sub}"?`,
      eksplorasi: ai?.eksplorasi || `Peserta didik mengamati stimulus visual/contoh nyata tentang ${sub} dan mendiskusikan prinsip kuncinya.`,
      aplikasi: ai?.aplikasi || `Peserta didik berkolaborasi menuntaskan LKPD atau studi kasus kontekstual terkait ${sub}.`,
      produkBukti: ai?.produkBukti || `LKPD / Ringkasan Temuan ${sub}.`
    };
  });

  const glossList = (aiContentState?.glosarium && aiContentState.glosarium.length > 0)
    ? aiContentState.glosarium.slice(0, 8)
    : [
      { istilah: 'Pembelajaran Mendalam', definisi: 'Pendekatan belajar yang menekankan prinsip berkesadaran, bermakna, dan menggembirakan.' },
      { istilah: d.materiPokok, definisi: `Konsep utama yang dipelajari pada mata pelajaran ${d.mapel} (${d.kelas}).` },
      { istilah: 'Pemodelan Kontekstual', definisi: 'Representasi masalah kehidupan sehari-hari ke dalam konsep pembelajaran terstruktur.' },
      { istilah: 'KKTP', definisi: 'Kriteria Ketercapaian Tujuan Pembelajaran sebagai acuan ketuntasan dan tindak lanjut.' }
    ];

  const dimensiRows = d.selectedDimensi.length
    ? d.selectedDimensi.map((dim, i) => `<tr><td style="border:${bCell} padding:4px 7px; width:28%; font-weight:bold; background:#f8fafc; color:${theme.primaryMain};">${i + 1}. ${escapeHtml(dim)}</td><td style="border:${bCell} padding:4px 7px;">Diterapkan secara konsisten melalui aktivitas diskusi, eksplorasi, dan refleksi materi ${escapeHtml(d.materiPokok)}.</td></tr>`).join('')
    : `<tr><td colspan="2" style="border:${bCell} padding:4px 7px; font-style:italic; color:#64748b;">Belum ada dimensi yang dipilih.</td></tr>`;

  const indikatorHtml = d.selectedIndikator.length
    ? `<ul style="margin:2px 0 0 16px; padding:0; font-size:${fss};">${d.selectedIndikator.map(ind => `<li>${escapeHtml(ind)}</li>`).join('')}</ul>`
    : `<span style="font-style:italic; color:#64748b; font-size:${fss};">Tidak ada indikator dipilih.</span>`;

  const roadmapRows = unitList.map((u, i) => `
    <tr style="background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};">
      <td style="border:${bCell} padding:4px 5px; text-align:center; font-weight:bold;">P${u.no}</td>
      <td style="border:${bCell} padding:4px 6px;"><b>${escapeHtml(u.sub)}</b><br><span style="color:#475569; font-size:${fss};">${escapeHtml(u.fokus)}</span></td>
      <td style="border:${bCell} padding:4px 6px;">${escapeHtml(u.metode)}</td>
      <td style="border:${bCell} padding:4px 5px; text-align:center;">${escapeHtml(u.durasi)}</td>
      <td style="border:${bCell} padding:4px 6px;">${escapeHtml(u.produkBukti)}</td>
    </tr>`).join('');

  const detailTables = unitList.map(u => {
    const total = parseTotalMenit(u.durasi);
    const mAwal = Math.max(10, Math.round(total * 0.15));
    const mAkhir = Math.max(10, Math.round(total * 0.15));
    const mInti = Math.max(20, total - mAwal - mAkhir);
    return `
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; margin-bottom:10px; border:1.25px solid ${theme.dark}; font-size:${fs};" class="rpm-no-break">
        <tr><td colspan="3" bgcolor="${theme.dark}" style="background:${theme.dark}; color:${theme.darkText}; padding:5px 9px; font-weight:bold;">
          PERTEMUAN ${u.no}: ${escapeHtml(u.judul)} <span style="font-weight:normal; font-size:${fss};">| ${escapeHtml(u.durasi)} (${total} mnt) | ${escapeHtml(u.metode)}</span>
        </td></tr>
        <tr bgcolor="${theme.primarySubheadBg}" style="background:${theme.primarySubheadBg}; font-size:${fss}; font-weight:bold;">
          <td style="border:${bCell} padding:4px 6px; width:21%;">Tahap &amp; Prinsip</td>
          <td style="border:${bCell} padding:4px 6px; width:68%;">Rincian Aktivitas Pembelajaran</td>
          <td style="border:${bCell} padding:4px 5px; width:11%; text-align:center;">Waktu</td>
        </tr>
        <tr>
          <td bgcolor="#f8fafc" style="border:${bCell} padding:5px 7px; vertical-align:top;"><b>a. Awal</b><br><i style="font-size:${fss}; color:#475569;">(Berkesadaran)</i></td>
          <td style="border:${bCell} padding:5px 7px;">Salam, doa, cek kesiapan belajar. <b>Pemantik:</b> <i>&ldquo;${escapeHtml(u.pemantik)}&rdquo;</i> Penyampaian tujuan belajar &amp; kesepakatan kelas positif.</td>
          <td style="border:${bCell} padding:5px; text-align:center; font-weight:bold;">${mAwal} mnt</td>
        </tr>
        <tr>
          <td bgcolor="#f8fafc" style="border:${bCell} padding:5px 7px; vertical-align:top;"><b>b. Inti</b><br><i style="font-size:${fss}; color:#475569;">(Bermakna &amp; Menggembirakan)</i></td>
          <td style="border:${bCell} padding:5px 7px;">
            <b>1) Memahami:</b> ${escapeHtml(u.eksplorasi)}<br>
            <b>2) Mengaplikasikan:</b> ${escapeHtml(u.aplikasi)}<br>
            <b>3) Merefleksikan:</b> Peserta didik memaparkan temuan &amp; umpan balik sejawat (${escapeHtml(u.produkBukti)}).
          </td>
          <td style="border:${bCell} padding:5px; text-align:center; font-weight:bold;">${mInti} mnt</td>
        </tr>
        <tr>
          <td bgcolor="#f8fafc" style="border:${bCell} padding:5px 7px; vertical-align:top;"><b>c. Penutup</b><br><i style="font-size:${fss}; color:#475569;">(Refleksi)</i></td>
          <td style="border:${bCell} padding:5px 7px;">Simpulan bersama, refleksi singkat peserta didik, apresiasi &amp; tindak lanjut pertemuan berikutnya, doa, dan salam.</td>
          <td style="border:${bCell} padding:5px; text-align:center; font-weight:bold;">${mAkhir} mnt</td>
        </tr>
      </table>`;
  }).join('');

  const kktpRows = tpLines.map((tp, i) => `
    <tr style="background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};">
      <td style="border:${bCell} padding:4px 6px;"><b>TP ${i + 1}:</b> ${escapeHtml(tp.replace(/^\d+[\.\)]\s*/, ''))}</td>
      <td style="border:${bCell} padding:4px 6px;">Belum memahami konsep; perlu bimbingan penuh.</td>
      <td style="border:${bCell} padding:4px 6px;">Memahami sebagian indikator dengan bantuan.</td>
      <td style="border:${bCell} padding:4px 6px;">Mencapai TP secara tepat &amp; mandiri.</td>
      <td style="border:${bCell} padding:4px 6px;">Menguasai mendalam &amp; menyelesaikan soal HOTS.</td>
    </tr>`).join('');

  const glossRows = glossList.map((g, i) => `<tr style="background:${i % 2 === 0 ? '#ffffff' : '#f8fafc'};"><td style="border:${bCell} padding:4px 7px; width:28%; font-weight:bold; color:${theme.primaryMain};">${escapeHtml(g.istilah)}</td><td style="border:${bCell} padding:4px 7px;">${escapeHtml(g.definisi)}</td></tr>`).join('');

  return `
    <div style="font-family:Calibri, Arial, sans-serif; color:#0f172a; line-height:1.35; font-size:${fs};">
      <div style="text-align:center; margin-bottom:10px;">
        <div style="font-size:${forWord ? '14pt' : '18px'}; font-weight:800; color:${theme.dark};">RENCANA PEMBELAJARAN MENDALAM (RPM)</div>
        <div style="font-size:${fss}; color:#475569; font-style:italic;">Berkesadaran, Bermakna, &amp; Menggembirakan • ${escapeHtml(d.mapel)} — ${escapeHtml(d.materiPokok)}</div>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; border:1.5px solid ${theme.primaryMain}; margin-bottom:10px;">
        <tr><td colspan="2" bgcolor="${theme.primaryMain}" style="background:${theme.primaryMain}; color:${theme.primaryText}; padding:6px 10px; font-weight:bold;">1. IDENTITAS DOKUMEN</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; width:30%; font-weight:bold;">Satuan Pendidikan</td><td style="border:${bCell} padding:5px 8px;">${escapeHtml(d.satuanPendidikan)}</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; font-weight:bold;">Mata Pelajaran / Materi</td><td style="border:${bCell} padding:5px 8px;"><b>${escapeHtml(d.mapel)}</b> — ${escapeHtml(d.materiPokok)}</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; font-weight:bold;">Kelas / Fase / Semester</td><td style="border:${bCell} padding:5px 8px;">${escapeHtml(d.kelas)} (${escapeHtml(d.jenjang)}) / <b>${escapeHtml(fase)}</b> / ${escapeHtml(d.semester)} • TA ${escapeHtml(d.tahunAjaran)}</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; font-weight:bold;">Landasan Regulasi</td><td style="border:${bCell} padding:5px 8px; color:${theme.accent}; font-weight:bold;">${escapeHtml(d.landasanRegulasi)}</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; font-weight:bold;">Rencana Hasil &amp; RHK</td><td style="border:${bCell} padding:5px 8px;">${escapeHtml(d.ekspektasi)}<div style="margin-top:4px; background:${theme.primarySoftBg}; border-left:3px solid ${theme.primaryMain}; padding:4px 7px; font-size:${fss};"><b>RHK PMM:</b> ${escapeHtml(d.selectedRhkTitle)}</div></td></tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; border:1.5px solid ${theme.primaryMain}; margin-bottom:10px;">
        <tr><td colspan="2" bgcolor="${theme.primaryMain}" style="background:${theme.primaryMain}; color:${theme.primaryText}; padding:6px 10px; font-weight:bold;">2. IDENTIFIKASI, PROFIL LULUSAN &amp; INDIKATOR KINERJA</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; width:30%; font-weight:bold; vertical-align:top;">Dimensi Profil Lulusan</td><td style="border:${bCell} padding:4px;"><table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; font-size:${fss};">${dimensiRows}</table></td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; font-weight:bold; vertical-align:top;">Indikator Kinerja Guru</td><td style="border:${bCell} padding:5px 8px;">${indikatorHtml}</td></tr>
        <tr><td bgcolor="#f8fafc" style="border:${bCell} padding:5px 8px; font-weight:bold; vertical-align:top;">Tujuan Pembelajaran</td><td style="border:${bCell} padding:5px 8px;">${tpLines.map(t => `<div style="margin-bottom:2px;">${escapeHtml(t)}</div>`).join('')}</td></tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; border:1.25px solid ${theme.dark}; margin-bottom:10px; font-size:${fss};">
        <tr><td colspan="5" bgcolor="${theme.dark}" style="background:${theme.dark}; color:${theme.darkText}; padding:5px 8px; font-weight:bold;">3. PETA JALAN PERTEMUAN (${d.jumlahPertemuan} PERTEMUAN)</td></tr>
        <tr bgcolor="${theme.primarySubheadBg}" style="background:${theme.primarySubheadBg}; font-weight:bold;">
          <td style="border:${bCell} padding:4px; width:7%; text-align:center;">Pert.</td>
          <td style="border:${bCell} padding:4px 6px; width:38%;">Sub-Materi &amp; Fokus</td>
          <td style="border:${bCell} padding:4px 6px; width:23%;">Metode Pedagogis</td>
          <td style="border:${bCell} padding:4px; width:12%; text-align:center;">Durasi</td>
          <td style="border:${bCell} padding:4px 6px; width:20%;">Bukti Belajar</td>
        </tr>
        ${roadmapRows}
      </table>

      <div style="background:${theme.primaryMain}; color:${theme.primaryText}; padding:5px 10px; font-weight:bold; margin-bottom:6px;">4. LANGKAH-LANGKAH PEMBELAJARAN</div>
      ${detailTables}

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; border:1.25px solid ${theme.dark}; margin-bottom:10px; font-size:${fss};" class="rpm-no-break">
        <tr><td colspan="5" bgcolor="${theme.dark}" style="background:${theme.dark}; color:${theme.darkText}; padding:5px 8px; font-weight:bold;">5. ASESMEN &amp; RUBRIK KKTP 4 SKALA</td></tr>
        <tr bgcolor="${theme.primarySubheadBg}" style="background:${theme.primarySubheadBg}; font-weight:bold;">
          <td style="border:${bCell} padding:4px 6px; width:28%;">Tujuan Pembelajaran</td>
          <td style="border:${bCell} padding:4px 6px; width:18%;">Perlu Bimbingan (1)</td>
          <td style="border:${bCell} padding:4px 6px; width:18%;">Cukup (2)</td>
          <td style="border:${bCell} padding:4px 6px; width:18%;">Baik (3 - Tuntas)</td>
          <td style="border:${bCell} padding:4px 6px; width:18%;">Sangat Baik (4)</td>
        </tr>
        ${kktpRows}
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse; border:1.25px solid ${theme.dark}; margin-bottom:10px; font-size:${fss};" class="rpm-no-break">
        <tr><td colspan="2" bgcolor="${theme.dark}" style="background:${theme.dark}; color:${theme.darkText}; padding:5px 8px; font-weight:bold;">6. GLOSARIUM ISTILAH KUNCI</td></tr>
        ${glossRows}
      </table>

      <div style="background:${theme.primaryMain}; color:${theme.primaryText}; padding:5px 10px; font-weight:bold;">7. PENGESAHAN</div>
      ${buildSignatureHtml(d, forWord)}
    </div>`;
}

let rpmUpdateTimer;
function scheduleRpmUpdate() {
  if (!document.getElementById('previewPaper')) return;
  clearTimeout(rpmUpdateTimer);
  rpmUpdateTimer = setTimeout(updateRpmPreview, 80);
}

function updateRpmPreview() {
  const paper = document.getElementById('previewPaper');
  if (!paper) return;
  const d = collectRpmFormData();
  paper.innerHTML = buildRpmDocumentHtml(d, false);
  const badge = document.getElementById('previewPaperBadge');
  if (badge) badge.textContent = `${d.ukuranKertas} • Siap Unduh`;
}

function printRpmDocument() {
  const d = collectRpmFormData();
  triggerPrintHtml(buildRpmDocumentHtml(d, false), 'portrait', d.ukuranKertas);
}

function downloadRpmWord() {
  const d = collectRpmFormData();
  exportWordDoc(buildRpmDocumentHtml(d, true), `RPM_${d.mapel}_${d.materiPokok}`, 'portrait', d.ukuranKertas);
}

function confirmResetRpm() {
  showConfirmModal('Reset Formulir RPM?', 'Isian materi, tujuan pembelajaran, dan konten AI pada modul RPM akan dikosongkan.', () => {
    const mEl = document.getElementById('materiPokok');
    const tpEl = document.getElementById('tujuanPembelajaran');
    if (mEl) mEl.value = '';
    if (tpEl) tpEl.value = '';
    rpmMetaState.materiPokok = '';
    rpmMetaState.tujuanPembelajaran = '';
    aiContentState = null;
    pertemuanState = [{ durasi: '2 × 40 menit', metode: metodeOptions[0], manualMetode: false, subTitle: '', subMateri: '' }];
    const jpEl = document.getElementById('jumlahPertemuan');
    if (jpEl) jpEl.value = '1';
    renderPertemuanInputs(1);
    updateAiModeUi();
    updateAiStatusBar();
    updateRpmPreview();
    saveSuiteState();
    showToast('Formulir RPM telah direset.');
  }, 'Ya, Reset');
}

// =========================================================================
// 4. MODUL 2 & 3: PROTA & PROMES (TERINTEGRASI TARGET JP RME)
// =========================================================================

function switchProtaTab(tab, updateHash = true) {
  const valid = ['prota', 'promes1', 'promes2'];
  activeProtaTab = valid.includes(tab) ? tab : 'prota';
  if (updateHash && activePage === 'prota' && window.location.hash !== `#${activeProtaTab}`) {
    history.replaceState(null, '', `#${activeProtaTab}`);
  }
  renderProtaPromes();
}

function importTopicFromRpmToProta() {
  const d = collectRpmFormData();
  if (!d.materiPokok || d.materiPokok === '-') { showToast('Isi Materi Pokok di halaman Modul RPM dulu.'); return; }
  const sem = d.semester.includes('II') ? 2 : 1;
  const totalJp = Math.max(4, d.pertemuanList.reduce((sum, p) => sum + Math.max(1, Math.round(parseTotalMenit(p.durasi) / (rmeState.menitPerJp || 40))), 0));
  protaUnits.push({
    id: 'u' + Date.now(),
    sem,
    topik: d.materiPokok,
    tp: d.tujuanPembelajaran.split('\n')[0]?.replace(/^\d+[\.\)]\s*/, '') || `Memahami ${d.materiPokok}.`,
    jp: totalJp
  });
  renderProtaPromes();
  saveSuiteState();
  showToast(`"${d.materiPokok}" (${totalJp} JP) diimpor ke Prota Sem ${sem}!`);
}

function addProtaUnit(sem) {
  protaUnits.push({ id: 'u' + Date.now(), sem, topik: 'Unit Materi Baru', tp: 'Tuliskan tujuan pembelajaran utama unit ini.', jp: 12 });
  renderProtaPromes();
  saveSuiteState();
}

function updateProtaUnit(id, field, val) {
  const u = protaUnits.find(x => x.id === id);
  if (!u) return;
  u[field] = field === 'jp' ? Math.max(0, parseInt(val, 10) || 0) : (field === 'sem' ? parseInt(val, 10) : val);
  renderProtaValidationBadges();
  saveSuiteState();
}

function deleteProtaUnit(id) {
  protaUnits = protaUnits.filter(x => x.id !== id);
  delete promesGrid[id];
  renderProtaPromes();
  saveSuiteState();
}

function togglePromesWeekFlag(sem, key) {
  const seq = ['', 'MPLS', 'STS', 'SAS', 'LIBUR'];
  if (!promesWeekFlags[sem]) promesWeekFlags[sem] = {};
  const cur = promesWeekFlags[sem][key] || '';
  promesWeekFlags[sem][key] = seq[(seq.indexOf(cur) + 1) % seq.length];
  renderProtaPromes();
  saveSuiteState();
}

function cyclePromesCell(unitId, key) {
  if (!promesGrid[unitId]) promesGrid[unitId] = {};
  const jp = rmeState.jpPerMinggu || 4;
  const cur = Number(promesGrid[unitId][key] || 0);
  promesGrid[unitId][key] = cur === 0 ? Math.min(2, jp) : cur < jp ? cur + 1 : 0;
  renderProtaPromes();
  saveSuiteState();
}

function autoDistributePromes() {
  [1, 2].forEach(sem => {
    const months = sem === 1 ? SEM1_MONTHS : SEM2_MONTHS;
    const openWeeks = [];
    months.forEach(mIdx => {
      for (let w = 1; w <= 4; w++) {
        const key = `${mIdx}_${w}`;
        if (!promesWeekFlags[sem]?.[key]) openWeeks.push({ key, cap: Number(rmeState.jpPerMinggu) || 4 });
      }
    });
    const units = protaUnits.filter(u => u.sem === sem);
    let wPtr = 0;
    units.forEach(u => {
      promesGrid[u.id] = {};
      let rem = Number(u.jp) || 0;
      while (rem > 0 && wPtr < openWeeks.length) {
        const wk = openWeeks[wPtr];
        const take = Math.min(rem, wk.cap);
        promesGrid[u.id][wk.key] = take;
        wk.cap -= take;
        rem -= take;
        if (wk.cap <= 0) wPtr++;
      }
    });
  });
  renderProtaPromes();
  saveSuiteState();
  showToast('JP berhasil didistribusikan otomatis ke minggu efektif!');
}

function renderProtaValidationBadges() {
  const box = document.getElementById('protaValidationBadges');
  if (!box) return;
  const rme = calcRmeTotals();
  const sum1 = protaUnits.filter(u => u.sem === 1).reduce((s, u) => s + (Number(u.jp) || 0), 0);
  const sum2 = protaUnits.filter(u => u.sem === 2).reduce((s, u) => s + (Number(u.jp) || 0), 0);
  const badge = (lbl, cur, tgt) => {
    const diff = cur - tgt;
    const cls = diff === 0 ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-amber-100 text-amber-800 border-amber-200';
    const note = diff === 0 ? 'Sesuai' : diff > 0 ? `Lebih ${diff} JP` : `Kurang ${Math.abs(diff)} JP`;
    return `<span class="px-2.5 py-1 rounded-full border font-bold text-[11px] ${cls}">${lbl}: ${cur}/${tgt} JP (${note})</span>`;
  };
  box.innerHTML = badge('Sem I', sum1, rme.intra1) + badge('Sem II', sum2, rme.intra2);
}

function renderProtaPromes() {
  const container = document.getElementById('protaTabContent');
  if (!container) return;
  document.querySelectorAll('.prota-tab-btn').forEach(btn => {
    const on = btn.getAttribute('data-prota-tab') === activeProtaTab;
    btn.className = `prota-tab-btn px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${on ? 'bg-sky-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`;
  });
  renderProtaValidationBadges();

  if (activeProtaTab === 'prota') {
    const rows = [1, 2].map(sem => {
      const list = protaUnits.filter(u => u.sem === sem);
      const total = list.reduce((s, u) => s + (Number(u.jp) || 0), 0);
      return `
        <tr class="bg-slate-100 font-bold text-slate-800">
          <td colspan="4" class="px-3 py-2 border border-slate-300">Semester ${sem === 1 ? 'I (Ganjil)' : 'II (Genap)'} — Subtotal: ${total} JP</td>
          <td class="px-2 py-2 border border-slate-300 text-center">
            <button type="button" onclick="addProtaUnit(${sem})" class="text-[11px] font-bold text-sky-700 hover:underline">+ Unit</button>
          </td>
        </tr>
        ${list.map((u, i) => `
          <tr class="hover:bg-slate-50">
            <td class="px-2 py-2 border border-slate-200 text-center font-bold text-xs">${i + 1}</td>
            <td class="px-2 py-2 border border-slate-200"><input type="text" value="${escapeHtml(u.topik)}" oninput="updateProtaUnit('${u.id}','topik',this.value)" class="w-full text-xs font-semibold border border-transparent hover:border-slate-300 focus:border-sky-500 rounded px-1.5 py-1 bg-transparent"></td>
            <td class="px-2 py-2 border border-slate-200"><input type="text" value="${escapeHtml(u.tp)}" oninput="updateProtaUnit('${u.id}','tp',this.value)" class="w-full text-xs border border-transparent hover:border-slate-300 focus:border-sky-500 rounded px-1.5 py-1 bg-transparent"></td>
            <td class="px-2 py-2 border border-slate-200 text-center"><input type="number" min="0" value="${u.jp}" oninput="updateProtaUnit('${u.id}','jp',this.value)" class="w-16 text-center text-xs font-bold border border-slate-200 rounded px-1 py-1"></td>
            <td class="px-2 py-2 border border-slate-200 text-center"><button type="button" onclick="deleteProtaUnit('${u.id}')" class="text-rose-500 hover:text-rose-700 text-xs font-bold">Hapus</button></td>
          </tr>`).join('')}`;
    }).join('');
    container.innerHTML = `<table class="w-full text-xs border-collapse min-w-[700px]">
      <thead><tr class="bg-slate-900 text-white"><th class="p-2 border border-slate-700 w-10">No</th><th class="p-2 border border-slate-700 text-left w-1/4">Lingkup Materi / Unit</th><th class="p-2 border border-slate-700 text-left">Tujuan Pembelajaran Utama</th><th class="p-2 border border-slate-700 w-24">JP</th><th class="p-2 border border-slate-700 w-20">Aksi</th></tr></thead>
      <tbody>${rows}</tbody></table>`;
    return;
  }

  const sem = activeProtaTab === 'promes1' ? 1 : 2;
  const months = sem === 1 ? SEM1_MONTHS : SEM2_MONTHS;
  const units = protaUnits.filter(u => u.sem === sem);
  const monthHeaders = months.map(m => `<th colspan="4" class="p-1.5 border border-slate-700 text-center">${MONTH_NAMES[m].slice(0, 3)}</th>`).join('');
  const weekHeaders = months.map(m => [1, 2, 3, 4].map(w => {
    const key = `${m}_${w}`;
    const flag = promesWeekFlags[sem]?.[key] || '';
    const fStyle = flag ? 'bg-rose-200 text-rose-900' : 'bg-slate-100 text-slate-600';
    return `<th class="p-0.5 border border-slate-300 text-center"><button type="button" onclick="togglePromesWeekFlag(${sem},'${key}')" title="Klik untuk tandai MPLS/STS/SAS/LIBUR" class="w-full rounded px-1 py-0.5 text-[9px] font-bold ${fStyle}">${flag ? flag.slice(0, 3) : 'M' + w}</button></th>`;
  }).join('')).join('');

  const bodyRows = units.map((u, idx) => {
    const cells = months.map(m => [1, 2, 3, 4].map(w => {
      const key = `${m}_${w}`;
      const flag = promesWeekFlags[sem]?.[key] || '';
      if (flag) return `<td class="border border-slate-200 bg-rose-50 text-center text-[9px] font-bold text-rose-600">—</td>`;
      const val = Number(promesGrid[u.id]?.[key] || 0);
      return `<td class="border border-slate-200 text-center p-0.5"><button type="button" onclick="cyclePromesCell('${u.id}','${key}')" class="promes-cell-btn w-full ${val > 0 ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}">${val > 0 ? val : '·'}</button></td>`;
    }).join('')).join('');
    const rowSum = Object.values(promesGrid[u.id] || {}).reduce((s, v) => s + (Number(v) || 0), 0);
    return `<tr><td class="px-2 py-1.5 border border-slate-200 text-center font-bold">${idx + 1}</td><td class="px-2 py-1.5 border border-slate-200 font-semibold">${escapeHtml(u.topik)}</td><td class="px-2 py-1.5 border border-slate-200 text-center font-bold ${rowSum === u.jp ? 'text-emerald-700' : 'text-amber-700'}">${rowSum}/${u.jp}</td>${cells}</tr>`;
  }).join('');

  container.innerHTML = `<div class="text-[11px] text-slate-500 mb-2">Klik header minggu (M1–M4) untuk menandai MPLS/STS/SAS/LIBUR. Klik sel untuk mengisi alokasi JP.</div>
    <table class="w-full text-[11px] border-collapse min-w-[920px]">
      <thead><tr class="bg-slate-900 text-white"><th rowspan="2" class="p-1.5 border border-slate-700 w-8">No</th><th rowspan="2" class="p-1.5 border border-slate-700 text-left min-w-[180px]">Materi / Unit</th><th rowspan="2" class="p-1.5 border border-slate-700 w-16">JP</th>${monthHeaders}</tr><tr>${weekHeaders}</tr></thead>
      <tbody>${bodyRows}</tbody></table>`;
}

function buildProtaExportHtml() {
  const d = collectIdentityData();
  const theme = buildColorTheme(d);
  const title = activeProtaTab === 'prota' ? 'PROGRAM TAHUNAN (PROTA)' : `PROGRAM SEMESTER ${activeProtaTab === 'promes1' ? 'I (GANJIL)' : 'II (GENAP)'}`;
  const content = document.getElementById('protaTabContent')?.innerHTML || '';
  return `<div style="font-family:Calibri,Arial,sans-serif; font-size:9pt;">
    <div style="text-align:center; font-weight:bold; font-size:13pt; color:${theme.dark};">${title}</div>
    <div style="text-align:center; font-size:9pt; margin-bottom:10px;">${escapeHtml(d.satuanPendidikan)} • ${escapeHtml(d.mapel)} • ${escapeHtml(d.kelas)} • TA ${escapeHtml(d.tahunAjaran)}</div>
    ${content}
    ${buildSignatureHtml(d, true)}
  </div>`;
}

function printProtaPromes() {
  const d = collectIdentityData();
  renderProtaPromes();
  triggerPrintHtml(buildProtaExportHtml(), activeProtaTab === 'prota' ? 'portrait' : 'landscape', d.ukuranKertas);
}

function downloadProtaPromesWord() {
  const d = collectIdentityData();
  renderProtaPromes();
  exportWordDoc(buildProtaExportHtml(), `${activeProtaTab.toUpperCase()}_${d.mapel}`, activeProtaTab === 'prota' ? 'portrait' : 'landscape', d.ukuranKertas);
}

// =========================================================================
// 5. MODUL 4: ANALISIS ALOKASI WAKTU / RME
// =========================================================================

function calcRmeTotals() {
  const sum = (arr, k) => arr.reduce((s, x) => s + (Number(x[k]) || 0), 0);
  const t1 = sum(rmeState.sem1, 'total'), ne1 = sum(rmeState.sem1, 'nonEff'), me1 = Math.max(0, t1 - ne1);
  const t2 = sum(rmeState.sem2, 'total'), ne2 = sum(rmeState.sem2, 'nonEff'), me2 = Math.max(0, t2 - ne2);
  const jp = Number(rmeState.jpPerMinggu) || 4;
  const totalJp1 = me1 * jp, totalJp2 = me2 * jp;
  const pct = Math.max(0, Math.min(50, Number(rmeState.projekPersen) || 20)) / 100;
  const cad = Number(rmeState.cadanganJp) || 0;
  const projek1 = Math.round(totalJp1 * pct), projek2 = Math.round(totalJp2 * pct);
  const intra1 = Math.max(0, totalJp1 - projek1 - cad);
  const intra2 = Math.max(0, totalJp2 - projek2 - cad);
  return { t1, ne1, me1, t2, ne2, me2, totalJp1, totalJp2, projek1, projek2, cad, intra1, intra2 };
}

function updateAlokasiParams() {
  rmeState.jpPerMinggu = Math.max(1, parseInt(document.getElementById('rmeJpPerMinggu')?.value, 10) || 4);
  rmeState.menitPerJp = Math.max(20, parseInt(document.getElementById('rmeMenitPerJp')?.value, 10) || 40);
  rmeState.projekPersen = Math.max(0, Math.min(50, parseInt(document.getElementById('rmeProjekPersen')?.value, 10) || 0));
  rmeState.cadanganJp = Math.max(0, parseInt(document.getElementById('rmeCadanganJp')?.value, 10) || 0);
  renderAlokasi();
  saveSuiteState();
}

function updateRmeRow(semKey, idx, field, val) {
  const arr = semKey === 1 ? rmeState.sem1 : rmeState.sem2;
  if (!arr[idx]) return;
  arr[idx][field] = field === 'ket' ? val : Math.max(0, parseInt(val, 10) || 0);
  renderAlokasi();
  saveSuiteState();
}

function renderAlokasi() {
  const sumEl = document.getElementById('alokasiSummaryCards');
  const tblEl = document.getElementById('alokasiTablesContainer');
  if (!sumEl || !tblEl) return;
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('rmeJpPerMinggu', rmeState.jpPerMinggu);
  setVal('rmeMenitPerJp', rmeState.menitPerJp);
  setVal('rmeProjekPersen', rmeState.projekPersen);
  setVal('rmeCadanganJp', rmeState.cadanganJp);

  const r = calcRmeTotals();
  sumEl.innerHTML = `
    <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"><div class="text-[11px] font-semibold text-slate-500">Minggu Efektif Sem I / II</div><div class="text-xl font-extrabold text-slate-900 mt-1">${r.me1} / ${r.me2} Mg</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"><div class="text-[11px] font-semibold text-slate-500">Total JP Efektif Setahun</div><div class="text-xl font-extrabold text-amber-600 mt-1">${r.totalJp1 + r.totalJp2} JP</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"><div class="text-[11px] font-semibold text-slate-500">Intrakurikuler Sem I / II</div><div class="text-xl font-extrabold text-rpm-dark mt-1">${r.intra1} / ${r.intra2} JP</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"><div class="text-[11px] font-semibold text-slate-500">Projek Kokurikuler Sem I / II</div><div class="text-xl font-extrabold text-sky-700 mt-1">${r.projek1} / ${r.projek2} JP</div></div>`;

  const buildTable = (semKey, title, rows, t, ne, me, intra, projek) => `
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div class="bg-slate-900 text-white px-4 py-2.5 text-xs font-bold flex justify-between"><span>${title}</span><span>Efektif: ${me} Minggu (${me * rmeState.jpPerMinggu} JP)</span></div>
      <div class="overflow-x-auto"><table class="w-full text-xs border-collapse min-w-[600px]">
        <thead><tr class="bg-slate-100 text-slate-700"><th class="p-2 border border-slate-200 text-left">Bulan</th><th class="p-2 border border-slate-200 w-24">Total Mg</th><th class="p-2 border border-slate-200 w-28">Tdk Efektif</th><th class="p-2 border border-slate-200 w-24">Efektif</th><th class="p-2 border border-slate-200 text-left">Keterangan</th></tr></thead>
        <tbody>
          ${rows.map((row, i) => `<tr>
            <td class="p-2 border border-slate-200 font-semibold">${escapeHtml(row.month)}</td>
            <td class="p-1.5 border border-slate-200 text-center"><input type="number" min="0" max="6" value="${row.total}" oninput="updateRmeRow(${semKey},${i},'total',this.value)" class="w-16 text-center border border-slate-200 rounded py-1 font-bold"></td>
            <td class="p-1.5 border border-slate-200 text-center"><input type="number" min="0" max="6" value="${row.nonEff}" oninput="updateRmeRow(${semKey},${i},'nonEff',this.value)" class="w-16 text-center border border-slate-200 rounded py-1 font-bold text-rose-700"></td>
            <td class="p-2 border border-slate-200 text-center font-extrabold text-rpm-dark">${Math.max(0, row.total - row.nonEff)}</td>
            <td class="p-1.5 border border-slate-200"><input type="text" value="${escapeHtml(row.ket)}" oninput="updateRmeRow(${semKey},${i},'ket',this.value)" class="w-full border border-transparent hover:border-slate-300 rounded px-2 py-1"></td>
          </tr>`).join('')}
          <tr class="bg-amber-50 font-bold"><td class="p-2 border border-slate-200">Jumlah</td><td class="p-2 border border-slate-200 text-center">${t}</td><td class="p-2 border border-slate-200 text-center text-rose-700">${ne}</td><td class="p-2 border border-slate-200 text-center text-rpm-dark">${me}</td><td class="p-2 border border-slate-200 text-[11px]">Intra: ${intra} JP • Projek: ${projek} JP • Cadangan: ${rmeState.cadanganJp} JP</td></tr>
        </tbody></table></div>
    </div>`;

  tblEl.innerHTML =
    buildTable(1, 'Semester I (Ganjil) — Juli s.d. Desember', rmeState.sem1, r.t1, r.ne1, r.me1, r.intra1, r.projek1) +
    buildTable(2, 'Semester II (Genap) — Januari s.d. Juni', rmeState.sem2, r.t2, r.ne2, r.me2, r.intra2, r.projek2);
}

function buildAlokasiExportHtml() {
  const d = collectIdentityData();
  return `<div style="font-family:Calibri,Arial,sans-serif; font-size:9.5pt;">
    <div style="text-align:center; font-weight:bold; font-size:13pt;">ANALISIS ALOKASI WAKTU / RINCIAN MINGGU EFEKTIF (RME)</div>
    <div style="text-align:center; font-size:9pt; margin-bottom:10px;">${escapeHtml(d.satuanPendidikan)} • ${escapeHtml(d.mapel)} • ${escapeHtml(d.kelas)} • TA ${escapeHtml(d.tahunAjaran)}</div>
    ${document.getElementById('alokasiTablesContainer')?.innerHTML || ''}
    ${buildSignatureHtml(d, true)}</div>`;
}
function printAlokasi() { renderAlokasi(); triggerPrintHtml(buildAlokasiExportHtml(), 'portrait', collectIdentityData().ukuranKertas); }
function downloadAlokasiWord() { renderAlokasi(); const d = collectIdentityData(); exportWordDoc(buildAlokasiExportHtml(), `RME_${d.mapel}`, 'portrait', d.ukuranKertas); }

// =========================================================================
// 6. MODUL 5: KALENDER PENDIDIKAN (TA 2026/2027 - SKB 3 MENTERI)
// =========================================================================

function handleKaldikConfigChange() {
  const newYear = parseInt(document.getElementById('kaldikStartYear')?.value, 10) || 2026;
  kaldikState.daysMode = parseInt(document.getElementById('kaldikDaysMode')?.value, 10) || 5;
  if (newYear !== kaldikState.startYear) {
    kaldikState.startYear = newYear;
    kaldikState.events = buildDefaultKaldikEvents(newYear);
  }
  renderKaldik();
  saveSuiteState();
}

function selectKaldikBrush(typeId) {
  kaldikState.activeBrush = typeId;
  renderKaldikBrushPalette();
}

function renderKaldikBrushPalette() {
  const el = document.getElementById('kaldikBrushPalette');
  if (!el) return;
  el.innerHTML = KALDIK_TYPES.map(t => {
    const active = kaldikState.activeBrush === t.id;
    return `<button type="button" onclick="selectKaldikBrush('${t.id}')" style="background:${t.bg}; color:${t.text}; border-color:${active ? '#0f172a' : t.border};" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${active ? 'ring-2 ring-slate-900/30 shadow-sm' : ''}">${escapeHtml(t.label)}</button>`;
  }).join('');
}

function toggleKaldikDay(dateStr) {
  if (kaldikState.activeBrush === 'efektif') delete kaldikState.events[dateStr];
  else kaldikState.events[dateStr] = kaldikState.activeBrush;
  renderKaldik();
  saveSuiteState();
}

function resetKaldikDefaults() {
  kaldikState.events = buildDefaultKaldikEvents(kaldikState.startYear);
  renderKaldik();
  saveSuiteState();
  showToast('Kalender dikembalikan ke default SKB 3 Menteri.');
}

function countKaldikStats() {
  const y1 = kaldikState.startYear, y2 = y1 + 1;
  const pad = (n) => String(n).padStart(2, '0');
  const nonEffTypes = new Set(KALDIK_TYPES.filter(t => t.nonEff).map(t => t.id));
  const analyzeMonth = (year, mIdx) => {
    const daysInMonth = new Date(year, mIdx + 1, 0).getDate();
    let effDays = 0, nonEffDays = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = new Date(year, mIdx, d).getDay();
      const isWeekend = dow === 0 || (kaldikState.daysMode === 5 && dow === 6);
      if (isWeekend) continue;
      const ev = kaldikState.events[`${year}-${pad(mIdx + 1)}-${pad(d)}`];
      if (ev && nonEffTypes.has(ev)) nonEffDays++; else effDays++;
    }
    const totalWeeks = Math.max(4, Math.ceil((daysInMonth + new Date(year, mIdx, 1).getDay()) / 7) - 1);
    const nonEffWeeks = Math.min(totalWeeks, Math.round(nonEffDays / kaldikState.daysMode));
    return { month: MONTH_NAMES[mIdx], total: totalWeeks, nonEff: nonEffWeeks, effDays, nonEffDays };
  };
  return {
    sem1: SEM1_MONTHS.map(m => analyzeMonth(y1, m)),
    sem2: SEM2_MONTHS.map(m => analyzeMonth(y2, m))
  };
}

function syncKaldikToAlokasi(goToAlokasi = false) {
  const st = countKaldikStats();
  rmeState.sem1 = st.sem1.map(m => ({ month: m.month, total: m.total, nonEff: m.nonEff, ket: `${m.effDays} hari efektif, ${m.nonEffDays} hr non-efektif` }));
  rmeState.sem2 = st.sem2.map(m => ({ month: m.month, total: m.total, nonEff: m.nonEff, ket: `${m.effDays} hari efektif, ${m.nonEffDays} hr non-efektif` }));
  persistSuiteSnapshotNow();
  showToast('Minggu efektif Kaldik berhasil disinkronkan ke RME!');
  if (goToAlokasi && activePage !== 'alokasi') {
    window.location.href = 'waktu.html';
  } else {
    renderAlokasi();
  }
}

function renderKaldik() {
  const grid = document.getElementById('kaldikGridContainer');
  if (!grid) return;
  const y1 = kaldikState.startYear, y2 = y1 + 1;
  const titleEl = document.getElementById('kaldikTitleTA');
  const yrEl = document.getElementById('kaldikStartYear');
  const dmEl = document.getElementById('kaldikDaysMode');
  if (titleEl) titleEl.textContent = `${y1}/${y2}`;
  if (yrEl) yrEl.value = String(y1);
  if (dmEl) dmEl.value = String(kaldikState.daysMode);
  renderKaldikBrushPalette();

  const st = countKaldikStats();
  const sumEff = [...st.sem1, ...st.sem2].reduce((s, m) => s + m.effDays, 0);
  const sumNon = [...st.sem1, ...st.sem2].reduce((s, m) => s + m.nonEffDays, 0);
  const chips = document.getElementById('kaldikSummaryChips');
  if (chips) {
    chips.innerHTML =
      `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">${sumEff} Hari Efektif</span>` +
      `<span class="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">${sumNon} Hari Libur/Asesmen</span>`;
  }

  const pad = (n) => String(n).padStart(2, '0');
  const typeMap = Object.fromEntries(KALDIK_TYPES.map(t => [t.id, t]));
  const buildMonthCard = (year, mIdx) => {
    const firstDow = new Date(year, mIdx, 1).getDay();
    const startCol = (firstDow + 6) % 7;
    const totalDays = new Date(year, mIdx + 1, 0).getDate();
    let cells = '';
    for (let b = 0; b < startCol; b++) cells += `<div></div>`;
    for (let d = 1; d <= totalDays; d++) {
      const key = `${year}-${pad(mIdx + 1)}-${pad(d)}`;
      const dow = new Date(year, mIdx, d).getDay();
      const isWeekend = dow === 0 || (kaldikState.daysMode === 5 && dow === 6);
      const ev = kaldikState.events[key];
      const t = ev ? typeMap[ev] : null;
      const bg = t ? t.bg : (isWeekend ? '#f1f5f9' : '#ffffff');
      const color = t ? t.text : (isWeekend ? '#94a3b8' : '#0f172a');
      const border = t ? t.border : '#e2e8f0';
      cells += `<button type="button" onclick="toggleKaldikDay('${key}')" title="${key}${t ? ' — ' + t.label : ''}" style="background:${bg}; color:${color}; border:1px solid ${border};" class="kaldik-day-btn">${d}</button>`;
    }
    return `<div class="bg-white rounded-xl border border-slate-200 p-3 shadow-sm rpm-no-break">
      <div class="text-xs font-extrabold text-slate-900 mb-2 flex justify-between"><span>${MONTH_NAMES[mIdx]} ${year}</span><span class="text-[10px] font-semibold text-slate-500">Sem ${mIdx >= 6 ? 'I' : 'II'}</span></div>
      <div class="grid grid-cols-7 gap-1 text-center text-[9.5px] font-bold text-slate-500 mb-1"><div>S</div><div>S</div><div>R</div><div>K</div><div>J</div><div>S</div><div class="text-rose-500">M</div></div>
      <div class="grid grid-cols-7 gap-1">${cells}</div>
    </div>`;
  };

  grid.innerHTML = `
    <div><div class="text-xs font-extrabold uppercase tracking-wider text-indigo-800 mb-2.5">Semester I (Ganjil) — Juli s.d. Desember ${y1}</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${SEM1_MONTHS.map(m => buildMonthCard(y1, m)).join('')}</div></div>
    <div><div class="text-xs font-extrabold uppercase tracking-wider text-indigo-800 mb-2.5">Semester II (Genap) — Januari s.d. Juni ${y2}</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${SEM2_MONTHS.map(m => buildMonthCard(y2, m)).join('')}</div></div>`;
}

function buildKaldikExportHtml() {
  const d = collectIdentityData();
  return `<div style="font-family:Calibri,Arial,sans-serif; font-size:8.5pt;">
    <div style="text-align:center; font-weight:bold; font-size:13pt;">KALENDER PENDIDIKAN TA ${kaldikState.startYear}/${kaldikState.startYear + 1}</div>
    <div style="text-align:center; margin-bottom:8px;">${escapeHtml(d.satuanPendidikan)} • Sistem ${kaldikState.daysMode} Hari Sekolah</div>
    ${document.getElementById('kaldikGridContainer')?.innerHTML || ''}
    ${buildSignatureHtml(d, true)}</div>`;
}
function printKaldik() { renderKaldik(); triggerPrintHtml(buildKaldikExportHtml(), 'landscape', collectIdentityData().ukuranKertas); }
function downloadKaldikWord() { renderKaldik(); exportWordDoc(buildKaldikExportHtml(), `KALDIK_${kaldikState.startYear}_${kaldikState.startYear + 1}`, 'landscape', collectIdentityData().ukuranKertas); }

// =========================================================================
// 7. MODUL 6 & 7: ADMINISTRASI SISWA (DAFTAR HADIR & DAFTAR NILAI)
// =========================================================================

function switchSiswaTab(tab, updateHash = true) {
  activeSiswaTab = tab === 'nilai' ? 'nilai' : 'absen';
  const pAbsen = document.getElementById('panel-absen');
  const pNilai = document.getElementById('panel-nilai');
  if (pAbsen) pAbsen.classList.toggle('hidden', activeSiswaTab !== 'absen');
  if (pNilai) pNilai.classList.toggle('hidden', activeSiswaTab !== 'nilai');

  document.querySelectorAll('.siswa-tab-btn').forEach(btn => {
    const t = btn.getAttribute('data-siswa-tab');
    const on = t === activeSiswaTab;
    const activeColor = t === 'nilai' ? 'bg-violet-700 text-white shadow-sm' : 'bg-teal-700 text-white shadow-sm';
    btn.className = `siswa-tab-btn px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${on ? activeColor : 'text-slate-600 hover:bg-slate-100'}`;
  });

  if (activePage === 'siswa') {
    updateActiveNavHighlight(activeSiswaTab);
    if (updateHash && window.location.hash !== `#${activeSiswaTab}`) {
      history.replaceState(null, '', `#${activeSiswaTab}`);
    }
  }

  if (activeSiswaTab === 'absen') renderAbsen();
  else renderNilai();
  safeCreateIcons();
}

function populateAbsenMonths() {
  const sel = document.getElementById('absenMonthSelect');
  if (!sel || sel.options.length > 0) return;
  const y1 = kaldikState.startYear, y2 = y1 + 1;
  const pad = (n) => String(n).padStart(2, '0');
  const items = [
    ...SEM1_MONTHS.map(m => ({ key: `${y1}-${pad(m + 1)}`, lbl: `${MONTH_NAMES[m]} ${y1} (Sem I)` })),
    ...SEM2_MONTHS.map(m => ({ key: `${y2}-${pad(m + 1)}`, lbl: `${MONTH_NAMES[m]} ${y2} (Sem II)` }))
  ];
  sel.innerHTML = items.map(it => `<option value="${it.key}">${it.lbl}</option>`).join('');
}

function toggleStudentImportBox(forceOpen) {
  const box = document.getElementById('studentImportBox');
  if (!box) return;
  if (typeof forceOpen === 'boolean') box.classList.toggle('hidden', !forceOpen);
  else box.classList.toggle('hidden');
}

function applyBulkStudents(replace) {
  const txtEl = document.getElementById('bulkStudentText');
  if (!txtEl) return;
  const lines = txtEl.value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) { showToast('Tempel minimal 1 nama siswa.'); return; }
  const parsed = lines.map((line, i) => {
    const parts = line.split(/[\t,;]/).map(x => x.trim()).filter(Boolean);
    if (parts.length >= 3) return { id: 's' + Date.now() + '_' + i, nisn: parts[0], nama: parts[1], jk: /^p/i.test(parts[2]) ? 'P' : 'L' };
    if (parts.length === 2) return { id: 's' + Date.now() + '_' + i, nisn: /^\d+$/.test(parts[0]) ? parts[0] : '', nama: /^\d+$/.test(parts[0]) ? parts[1] : parts[0], jk: /^p/i.test(parts[1]) ? 'P' : 'L' };
    return { id: 's' + Date.now() + '_' + i, nisn: '', nama: parts[0], jk: 'L' };
  });
  students = replace ? parsed : [...students, ...parsed];
  renderAbsen();
  renderNilai();
  saveSuiteState();
  showToast(`${parsed.length} siswa berhasil ${replace ? 'mengganti' : 'ditambahkan ke'} daftar!`);
}

function addSingleStudent() {
  const namaEl = document.getElementById('newStudentNama');
  const nisnEl = document.getElementById('newStudentNisn');
  const jkEl = document.getElementById('newStudentJk');
  if (!namaEl) return;
  const nama = namaEl.value.trim();
  if (!nama) { showToast('Nama siswa wajib diisi.'); return; }
  students.push({
    id: 's' + Date.now(),
    nisn: nisnEl ? nisnEl.value.trim() : '',
    nama,
    jk: jkEl ? jkEl.value : 'L'
  });
  if (nisnEl) nisnEl.value = '';
  namaEl.value = '';
  renderAbsen();
  renderNilai();
  saveSuiteState();
  showToast(`"${nama}" ditambahkan.`);
}

function deleteStudent(id) {
  showConfirmModal('Hapus Siswa?', 'Data presensi dan nilai siswa tersebut juga akan dihapus.', () => {
    students = students.filter(s => s.id !== id);
    delete nilaiState.scores[id];
    Object.values(absenRecords).forEach(m => { delete m[id]; });
    renderAbsen();
    renderNilai();
    saveSuiteState();
    showToast('Siswa dihapus dari daftar.');
  }, 'Hapus');
}

function cycleAbsenCell(monthKey, studentId, colIdx) {
  const seq = ['H', 'S', 'I', 'A', ''];
  if (!absenRecords[monthKey]) absenRecords[monthKey] = {};
  if (!absenRecords[monthKey][studentId]) absenRecords[monthKey][studentId] = {};
  const cur = absenRecords[monthKey][studentId][colIdx] || '';
  absenRecords[monthKey][studentId][colIdx] = seq[(seq.indexOf(cur) + 1) % seq.length];
  renderAbsen();
  saveSuiteState();
}

function markAllPresent() {
  const monthKey = document.getElementById('absenMonthSelect')?.value;
  if (!monthKey) return;
  const cols = Math.max(4, Math.min(31, parseInt(document.getElementById('absenColCount')?.value, 10) || 16));
  if (!absenRecords[monthKey]) absenRecords[monthKey] = {};
  students.forEach(s => {
    if (!absenRecords[monthKey][s.id]) absenRecords[monthKey][s.id] = {};
    for (let c = 1; c <= cols; c++) {
      if (!absenRecords[monthKey][s.id][c]) absenRecords[monthKey][s.id][c] = 'H';
    }
  });
  renderAbsen();
  saveSuiteState();
  showToast('Seluruh sel kosong diisi Hadir (H).');
}

function buildAbsenTableHtml(forExport = false) {
  populateAbsenMonths();
  const monthKey = document.getElementById('absenMonthSelect')?.value || `${kaldikState.startYear}-07`;
  const cols = Math.max(4, Math.min(31, parseInt(document.getElementById('absenColCount')?.value, 10) || 16));
  const statusStyle = {
    H: 'bg-emerald-100 text-emerald-800',
    S: 'bg-amber-100 text-amber-800',
    I: 'bg-sky-100 text-sky-800',
    A: 'bg-rose-100 text-rose-800'
  };
  const headCols = Array.from({ length: cols }, (_, i) => `<th style="border:1px solid #94a3b8; padding:3px; text-align:center;">${i + 1}</th>`).join('');
  const rows = students.map((s, idx) => {
    let h = 0, sk = 0, iz = 0, al = 0;
    const rec = absenRecords[monthKey]?.[s.id] || {};
    const cells = Array.from({ length: cols }, (_, i) => {
      const st = rec[i + 1] || '';
      if (st === 'H') h++; else if (st === 'S') sk++; else if (st === 'I') iz++; else if (st === 'A') al++;
      if (forExport) return `<td style="border:1px solid #cbd5e1; padding:3px; text-align:center; font-weight:bold;">${st || ''}</td>`;
      return `<td class="border border-slate-200 p-0.5 text-center"><button type="button" onclick="cycleAbsenCell('${monthKey}','${s.id}',${i + 1})" class="absen-cell-btn ${statusStyle[st] || 'bg-slate-50 text-slate-300'}">${st || '·'}</button></td>`;
    }).join('');
    const totFilled = h + sk + iz + al;
    const pct = totFilled > 0 ? Math.round((h / totFilled) * 100) : 0;
    return `<tr>
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center;">${idx + 1}</td>
      <td style="border:1px solid #cbd5e1; padding:4px 6px; font-weight:600; white-space:nowrap;">${escapeHtml(s.nama)}</td>
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center;">${escapeHtml(s.jk)}</td>
      ${cells}
      <td style="border:1px solid #cbd5e1; padding:3px; text-align:center; font-weight:bold;">${h}</td>
      <td style="border:1px solid #cbd5e1; padding:3px; text-align:center; font-weight:bold;">${sk}</td>
      <td style="border:1px solid #cbd5e1; padding:3px; text-align:center; font-weight:bold;">${iz}</td>
      <td style="border:1px solid #cbd5e1; padding:3px; text-align:center; font-weight:bold;">${al}</td>
      <td style="border:1px solid #cbd5e1; padding:3px; text-align:center; font-weight:bold;">${pct}%</td>
      ${forExport ? '' : `<td class="border border-slate-200 p-1 text-center"><button type="button" onclick="deleteStudent('${s.id}')" class="text-rose-500 text-[10px] font-bold">✕</button></td>`}
    </tr>`;
  }).join('');
  return `<table class="w-full text-[11px] border-collapse min-w-[820px]" style="border-collapse:collapse;">
    <thead><tr style="background:#0f172a; color:#ffffff;">
      <th rowspan="2" style="border:1px solid #334155; padding:4px;">No</th>
      <th rowspan="2" style="border:1px solid #334155; padding:4px 6px; text-align:left;">Nama Siswa</th>
      <th rowspan="2" style="border:1px solid #334155; padding:4px;">L/P</th>
      <th colspan="${cols}" style="border:1px solid #334155; padding:3px;">Pertemuan / Tanggal</th>
      <th colspan="4" style="border:1px solid #334155; padding:3px;">Jumlah</th>
      <th rowspan="2" style="border:1px solid #334155; padding:3px;">%</th>
      ${forExport ? '' : `<th rowspan="2" style="border:1px solid #334155; padding:3px;">Del</th>`}
    </tr><tr style="background:#e2e8f0; color:#0f172a;">${headCols}<th style="border:1px solid #94a3b8; padding:2px;">H</th><th style="border:1px solid #94a3b8; padding:2px;">S</th><th style="border:1px solid #94a3b8; padding:2px;">I</th><th style="border:1px solid #94a3b8; padding:2px;">A</th></tr></thead>
    <tbody>${rows}</tbody></table>`;
}

function renderAbsen() {
  const container = document.getElementById('absenTableContainer');
  if (!container) return;
  populateAbsenMonths();
  container.innerHTML = buildAbsenTableHtml(false);
}
function buildAbsenExportHtml() {
  const d = collectIdentityData();
  const mLbl = document.getElementById('absenMonthSelect')?.selectedOptions?.[0]?.text || '';
  return `<div style="font-family:Calibri,Arial,sans-serif; font-size:9pt;">
    <div style="text-align:center; font-weight:bold; font-size:13pt;">DAFTAR HADIR SISWA</div>
    <div style="text-align:center; margin-bottom:8px;">${escapeHtml(d.satuanPendidikan)} • ${escapeHtml(d.kelas)} • ${escapeHtml(d.mapel)} • ${escapeHtml(mLbl)}</div>
    ${buildAbsenTableHtml(true)}${buildSignatureHtml(d, true)}</div>`;
}
function downloadAbsenExcel() { const d = collectIdentityData(); exportExcelXls(buildAbsenExportHtml(), `Daftar_Hadir_${d.kelas}`); }
function downloadAbsenWord() { const d = collectIdentityData(); exportWordDoc(buildAbsenExportHtml(), `Daftar_Hadir_${d.kelas}`, 'landscape', d.ukuranKertas); }
function printAbsen() { triggerPrintHtml(buildAbsenExportHtml(), 'landscape', collectIdentityData().ukuranKertas); }

function updateNilaiKktp(val) {
  nilaiState.kktp = Math.max(0, Math.min(100, parseInt(val, 10) || 75));
  renderNilai();
  saveSuiteState();
}

function addNilaiColumn() {
  const nextNo = nilaiState.columns.length + 1;
  nilaiState.columns.push({ id: 'c' + Date.now(), label: `Tugas ${nextNo}`, weight: 10 });
  renderNilai();
  saveSuiteState();
}

function updateNilaiColMeta(colId, field, val) {
  const c = nilaiState.columns.find(x => x.id === colId);
  if (!c) return;
  c[field] = field === 'weight' ? Math.max(0, Math.min(100, parseInt(val, 10) || 0)) : val;
  renderNilaiSummaryOnly();
  saveSuiteState();
}

function deleteNilaiColumn(colId) {
  if (nilaiState.columns.length <= 1) { showToast('Minimal 1 kolom nilai harus ada.'); return; }
  nilaiState.columns = nilaiState.columns.filter(c => c.id !== colId);
  Object.values(nilaiState.scores).forEach(row => { delete row[colId]; });
  renderNilai();
  saveSuiteState();
}

function updateScore(studentId, colId, val) {
  if (!nilaiState.scores[studentId]) nilaiState.scores[studentId] = {};
  if (val === '') nilaiState.scores[studentId][colId] = '';
  else nilaiState.scores[studentId][colId] = Math.max(0, Math.min(100, Number(val)));
  renderNilaiSummaryOnly();
  saveSuiteState();
}

function computeStudentStats() {
  const kktp = nilaiState.kktp;
  const rows = students.map(s => {
    const sc = nilaiState.scores[s.id] || {};
    let weighted = 0, filledWeight = 0;
    nilaiState.columns.forEach(c => {
      const v = sc[c.id];
      if (v !== '' && v !== undefined && !isNaN(Number(v))) {
        weighted += Number(v) * (Number(c.weight) || 0);
        filledWeight += Number(c.weight) || 0;
      }
    });
    const na = filledWeight > 0 ? Math.round((weighted / filledWeight) * 10) / 10 : null;
    const predikat = na === null ? '-' : na >= 90 ? 'A' : na >= 80 ? 'B' : na >= kktp ? 'C' : 'D';
    const status = na === null ? '-' : na >= kktp ? 'Tuntas' : 'Remedial';
    return { student: s, na, predikat, status };
  });
  const ranked = rows.filter(r => r.na !== null).sort((a, b) => b.na - a.na);
  const rankMap = {};
  ranked.forEach((r, i) => { rankMap[r.student.id] = i + 1; });
  return { rows, rankMap, totalWeight: nilaiState.columns.reduce((s, c) => s + (Number(c.weight) || 0), 0) };
}

function renderNilaiSummaryOnly() {
  const cards = document.getElementById('nilaiStatsCards');
  if (!cards) return;
  const { rows, totalWeight } = computeStudentStats();
  const valid = rows.filter(r => r.na !== null).map(r => r.na);
  const avg = valid.length ? (valid.reduce((s, v) => s + v, 0) / valid.length).toFixed(1) : '0';
  const max = valid.length ? Math.max(...valid) : 0;
  const min = valid.length ? Math.min(...valid) : 0;
  const tuntas = rows.filter(r => r.status === 'Tuntas').length;
  const remedial = rows.filter(r => r.status === 'Remedial').length;
  const pct = valid.length ? Math.round((tuntas / valid.length) * 100) : 0;

  const wb = document.getElementById('nilaiWeightBadge');
  if (wb) {
    wb.textContent = `Total Bobot: ${totalWeight}%`;
    wb.className = `text-[11px] font-bold px-2.5 py-1 rounded-full ${totalWeight === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`;
  }
  cards.innerHTML = `
    <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm"><div class="text-[10.5px] text-slate-500 font-semibold">Rata-rata Kelas</div><div class="text-lg font-extrabold text-slate-900">${avg}</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm"><div class="text-[10.5px] text-slate-500 font-semibold">Tertinggi</div><div class="text-lg font-extrabold text-emerald-700">${max}</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm"><div class="text-[10.5px] text-slate-500 font-semibold">Terendah</div><div class="text-lg font-extrabold text-rose-700">${min}</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm"><div class="text-[10.5px] text-slate-500 font-semibold">Tuntas / Remedial</div><div class="text-lg font-extrabold text-violet-700">${tuntas} / ${remedial}</div></div>
    <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm"><div class="text-[10.5px] text-slate-500 font-semibold">Ketuntasan Klasikal</div><div class="text-lg font-extrabold text-rpm-dark">${pct}%</div></div>`;
}

function buildNilaiTableHtml(forExport = false) {
  const { rows, rankMap } = computeStudentStats();
  const colHeaders = nilaiState.columns.map(c => forExport
    ? `<th style="border:1px solid #94a3b8; padding:4px; text-align:center;">${escapeHtml(c.label)}<br>(${c.weight}%)</th>`
    : `<th class="p-1.5 border border-slate-700 text-center min-w-[96px]">
      <div class="flex items-center gap-1 justify-center">
        <input type="text" value="${escapeHtml(c.label)}" oninput="updateNilaiColMeta('${c.id}','label',this.value)" class="w-20 bg-slate-800 text-white text-[10.5px] font-bold text-center rounded px-1 py-0.5">
        <button type="button" onclick="deleteNilaiColumn('${c.id}')" class="text-rose-300 hover:text-rose-100 text-[10px]">✕</button>
      </div>
      <div class="text-[9.5px] text-emerald-300 mt-0.5">Bobot <input type="number" min="0" max="100" value="${c.weight}" oninput="updateNilaiColMeta('${c.id}','weight',this.value)" class="w-10 bg-slate-800 text-center rounded">%</div>
    </th>`).join('');

  const body = rows.map((r, i) => {
    const s = r.student;
    const sc = nilaiState.scores[s.id] || {};
    const scoreCells = nilaiState.columns.map(c => {
      const v = sc[c.id] !== undefined ? sc[c.id] : '';
      return forExport
        ? `<td style="border:1px solid #cbd5e1; padding:4px; text-align:center;">${v}</td>`
        : `<td class="border border-slate-200 p-0.5 text-center"><input type="number" min="0" max="100" value="${v}" oninput="updateScore('${s.id}','${c.id}',this.value)" class="w-14 text-center text-xs font-semibold rounded border border-transparent hover:border-slate-300 focus:border-violet-500 py-1"></td>`;
    }).join('');
    const stColor = r.status === 'Tuntas' ? 'color:#065f46; font-weight:bold;' : r.status === 'Remedial' ? 'color:#be123c; font-weight:bold;' : '';
    return `<tr>
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center;">${i + 1}</td>
      <td style="border:1px solid #cbd5e1; padding:4px 6px; font-weight:600; white-space:nowrap;">${escapeHtml(s.nama)}</td>
      ${scoreCells}
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center; font-weight:bold;">${r.na !== null ? r.na : '-'}</td>
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center; font-weight:bold;">${r.predikat}</td>
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center; ${stColor}">${r.status}</td>
      <td style="border:1px solid #cbd5e1; padding:4px; text-align:center;">${rankMap[s.id] || '-'}</td>
    </tr>`;
  }).join('');

  return `<table class="w-full text-xs border-collapse min-w-[780px]" style="border-collapse:collapse;">
    <thead><tr style="background:#0f172a; color:#ffffff;">
      <th style="border:1px solid #334155; padding:4px;">No</th>
      <th style="border:1px solid #334155; padding:4px 6px; text-align:left;">Nama Siswa</th>
      ${colHeaders}
      <th style="border:1px solid #334155; padding:4px;">NA</th>
      <th style="border:1px solid #334155; padding:4px;">Pred</th>
      <th style="border:1px solid #334155; padding:4px;">Status</th>
      <th style="border:1px solid #334155; padding:4px;">Rank</th>
    </tr></thead><tbody>${body}</tbody></table>`;
}

function renderNilai() {
  const tbl = document.getElementById('nilaiTableContainer');
  if (!tbl) return;
  const kktpEl = document.getElementById('nilaiKktpInput');
  if (kktpEl) kktpEl.value = nilaiState.kktp;
  renderNilaiSummaryOnly();
  tbl.innerHTML = buildNilaiTableHtml(false);
}

function buildNilaiExportHtml() {
  const d = collectIdentityData();
  return `<div style="font-family:Calibri,Arial,sans-serif; font-size:9pt;">
    <div style="text-align:center; font-weight:bold; font-size:13pt;">DAFTAR NILAI SISWA &amp; ANALISIS KKTP (${nilaiState.kktp})</div>
    <div style="text-align:center; margin-bottom:8px;">${escapeHtml(d.satuanPendidikan)} • ${escapeHtml(d.mapel)} • ${escapeHtml(d.kelas)} • ${escapeHtml(d.semester)} TA ${escapeHtml(d.tahunAjaran)}</div>
    ${buildNilaiTableHtml(true)}${buildSignatureHtml(d, true)}</div>`;
}
function downloadNilaiExcel() { const d = collectIdentityData(); exportExcelXls(buildNilaiExportHtml(), `Daftar_Nilai_${d.mapel}_${d.kelas}`); }
function downloadNilaiWord() { const d = collectIdentityData(); exportWordDoc(buildNilaiExportHtml(), `Daftar_Nilai_${d.mapel}_${d.kelas}`, 'landscape', d.ukuranKertas); }
function printNilai() { triggerPrintHtml(buildNilaiExportHtml(), 'landscape', collectIdentityData().ukuranKertas); }

// =========================================================================
// 8. INISIALISASI MULTI-HALAMAN
// =========================================================================

function initSuiteApp() {
  try {
    activePage = document.body.getAttribute('data-page') || 'home';
    loadSuiteState();
    seedInitialScoresAndAbsen();

    if (activePage === 'home') {
      updateActiveNavHighlight('home');
      updateHomeSummary();
    } else if (activePage === 'rpm') {
      updateActiveNavHighlight('rpm');
      applyIdentityToDom();
      applyRpmMetaToDom();
      renderColorPresets();
      renderDimensiCheckboxes();
      renderRhkOptions();
      handleMapelChange();
      renderPertemuanInputs(pertemuanState.length);
      updateAiModeUi();
      updateAiStatusBar();
      updateRpmPreview();
    } else if (activePage === 'prota') {
      updateActiveNavHighlight('prota');
      const h = window.location.hash.replace('#', '');
      activeProtaTab = ['prota', 'promes1', 'promes2'].includes(h) ? h : 'prota';
      renderProtaPromes();
    } else if (activePage === 'alokasi') {
      updateActiveNavHighlight('alokasi');
      renderAlokasi();
    } else if (activePage === 'kaldik') {
      updateActiveNavHighlight('kaldik');
      renderKaldik();
    } else if (activePage === 'siswa') {
      const h = window.location.hash.replace('#', '');
      switchSiswaTab(h === 'nilai' ? 'nilai' : 'absen', false);
    }

    safeCreateIcons();
  } catch (err) {
    console.error('Gagal menginisialisasi Suite RPM:', err);
  }
}

window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (activePage === 'prota' && ['prota', 'promes1', 'promes2'].includes(h)) {
    switchProtaTab(h, false);
  }
  if (activePage === 'siswa' && (h === 'absen' || h === 'nilai')) {
    switchSiswaTab(h, false);
  }
});

window.addEventListener('beforeunload', persistSuiteSnapshotNow);
window.addEventListener('pagehide', persistSuiteSnapshotNow);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSuiteApp);
} else {
  initSuiteApp();
}
