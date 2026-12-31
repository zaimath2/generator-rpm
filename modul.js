    (function () {
      const esc = (s) => window.AppSuite.escapeHtml(s);
      const LOCAL_AI_KEY_STORE = 'rpm_local_gemini_key_v1';
      const LOCAL_AI_SETTINGS_STORE = 'rpm_local_ai_prefs_v1';

      const KELAS_BY_JENJANG = {
  SMP: ['Kelas 7', 'Kelas 8', 'Kelas 9'],
};
      const MAPEL_LIST = [
  'Matematika',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'IPA (Ilmu Pengetahuan Alam)',
  'IPS (Ilmu Pengetahuan Sosial)',
  'Pendidikan Agama & Budi Pekerti',
  'Pendidikan Pancasila',
  'PJOK',
  'Seni Budaya & Prakarya',
  'Informatika',
  'Bahasa Daerah',
  'LAINNYA',
];
      const METODE_OPTIONS = [
        'Pembelajaran Berbasis Masalah (PBL)',
        'Pembelajaran Berbasis Proyek (PjBL)',
        'Discovery Learning',
        'Inquiry Learning',
        'Kooperatif / Jigsaw',
        'Gamifikasi',
        'Ceramah Interaktif & Diskusi',
        'Praktikum / Eksperimen',
        'Unjuk Kerja / Evaluasi',
      ];

        const METODE_PEDAGOGY_CONTRACT = {
  'Pembelajaran Berbasis Masalah (PBL)': {
    wajibLabel: 'Trigger masalah nyata',
    triggerWajib: 'Masalah nyata/kontekstual yang belum terpecahkan, perumusan masalah, penyelidikan penyebab, dan usulan solusi berbasis bukti.',
    promptRule: 'WAJIB di Kegiatan Inti: buka "eksplorasi" dengan TRIGGER MASALAH NYATA spesifik (kasus/fenomena lokal yang relevan dengan siswa SMP, bukan pertanyaan definisi), lalu rumuskan masalah, bimbing investigasi data/sumber, dan arahkan "aplikasi" ke perumusan solusi yang dapat diuji/diargumentasikan.',
    checkRegex: /masalah|kasus|permasalahan|skenario|dilema|solusi|investigasi|fenomena|tantangan nyata/i,
    fallbackTrigger: (topic) => `<b>[Trigger Masalah Nyata – PBL]</b> Siswa mencermati kasus/fenomena kontekstual terkait <b>${topic}</b> yang memuat persoalan nyata untuk dipecahkan, merumuskan pertanyaan masalah utama, menganalisis penyebabnya berdasarkan bukti/data, lalu merancang usulan solusi kelompok.`,
  },
  'Pembelajaran Berbasis Proyek (PjBL)': {
    wajibLabel: 'Pertanyaan pendorong, proyek bermanfaat & koridor SMP',
    triggerWajib: 'Pertanyaan pendorong dekat dengan dunia SMP, produk/aksi nyata dengan penerima manfaat jelas (diri/kelas/sekolah/keluarga), biaya rendah & aman, jadwal kerja realistis JP (40 mnt/JP), monitoring guru, unsur literasi (panduan/infografis/teks ringkas) & numerasi (estimasi waktu/biaya/ukuran/data kecil), serta uji/presentasi produk.',
    promptRule: 'WAJIB di Kegiatan Inti: awali dengan PERTANYAAN PENDORONG (driving question) berbasis masalah nyata di lingkungan murid SMP. Di "eksplorasi", tetapkan spesifikasi PRODUK/AKSI yang langsung bermanfaat bagi pengguna jelas (sebut siapa penerima manfaatnya), wajib hemat biaya (bahan lokal/daur ulang), aman, dan memuat literasi (sumber bacaan/panduan/komunikasi pesan) serta numerasi realistis (estimasi anggaran/waktu/ukuran/data survei kecil). Di "aplikasi", susun jadwal pengerjaan realistis sesuai JP (40 mnt/JP) + monitoring guru + alternatif tanpa laptop/internet. Tutup dengan uji kebermanfaatan/presentasi produk di "refleksi" & "produkBukti".',
    checkRegex: /pertanyaan pendorong|driving question|proyek|produk|prototipe|artefak|jadwal|desain|rancangan|pameran|poster|karya|purwarupa/i,
    fallbackTrigger: (topic) => `<b>[Driving Question &amp; Proyek Bermanfaat – PjBL SMP]</b> Berangkat dari pertanyaan pendorong terkait tantangan nyata <b>${topic}</b> di sekitar murid SMP, siswa merancang produk/aksi aplikatif berbiaya rendah dan aman dengan penerima manfaat jelas, menyusun estimasi waktu/bahan/data sederhana serta jadwal kerja bertahap dengan pemantauan guru, lalu menguji dan mempresentasikan hasilnya untuk umpan balik.`,
  },
  'Discovery Learning': {
    wajibLabel: 'Stimulus & penemuan pola mandiri',
    triggerWajib: 'Pemberian stimulus/data awal (bukan definisi jadi), identifikasi dugaan/pola, pengolahan contoh, dan verifikasi konsep sendiri oleh siswa.',
    promptRule: 'WAJIB di Kegiatan Inti: DILARANG langsung memberi definisi/rumus jadi. Mulai "eksplorasi" dengan STIMULUS (contoh kasus, tabel angka, gambar, atau anomali) agar siswa mengidentifikasi dugaan sendiri, olah data/pola di "aplikasi", lalu verifikasi dan simpulkan konsep (generalisasi) dengan kata-kata siswa sendiri.',
    checkRegex: /stimulus|stimulasi|pola|temukan|menemukan|dugaan|generalisasi|verifikasi|amati|pengamatan|contoh kontras|data awal/i,
    fallbackTrigger: (topic) => `<b>[Stimulus &amp; Penemuan Pola – Discovery]</b> Siswa mengamati serangkaian contoh/data pemantik terkait <b>${topic}</b> (tanpa diberi rumus/definisi jadi terlebih dahulu), mencatat pola dan dugaan awal, menguji dugaan lewat contoh pembanding, lalu memverifikasi dan menyimpulkan konsep inti sendiri.`,
  },
  'Inquiry Learning': {
    wajibLabel: 'Pertanyaan penyelidikan & hipotesis',
    triggerWajib: 'Pertanyaan penyelidikan terbuka, perumusan hipotesis/dugaan ilmiah, pengumpulan bukti terstruktur, dan analisis pembuktian hipotesis.',
    promptRule: 'WAJIB di Kegiatan Inti: mulai "eksplorasi" dari PERTANYAAN PENYELIDIKAN terbuka dan perumusan HIPOTESIS siswa, lanjutkan pengumpulan bukti/data/sumber di "aplikasi", dan wajib tutup dengan perbandingan hasil terhadap hipotesis awal serta kesimpulan berbasis bukti.',
    checkRegex: /hipotesis|penyelidikan|inkuiri|bukti|pertanyaan penelitian|menguji|data|observasi|verifikasi/i,
    fallbackTrigger: (topic) => `<b>[Pertanyaan Penyelidikan &amp; Hipotesis – Inquiry]</b> Siswa merumuskan pertanyaan penyelidikan dan hipotesis sementara tentang <b>${topic}</b>, mengumpulkan bukti dari pengamatan/sumber terpercaya, menganalisis temuan untuk menguji hipotesis, lalu menarik kesimpulan berbasis bukti.`,
  },
  'Kooperatif / Jigsaw': {
    wajibLabel: 'Kelompok asal, ahli & peer teaching',
    triggerWajib: 'Pembagian kelompok asal dan kelompok ahli, sub-topik berbeda tiap anggota, diskusi pendalaman ahli, lalu kembali mengajar teman di kelompok asal.',
    promptRule: 'WAJIB di Kegiatan Inti: jelaskan struktur JIGSAW secara operasional—pembagian kelompok asal & pembagian sub-topik/kartu materi berbeda per anggota, perpindahan ke kelompok ahli di "eksplorasi", kembali ke kelompok asal untuk saling mengajar (peer teaching) & merangkum utuh di "aplikasi", serta cek pemahaman individu/kelompok.',
    checkRegex: /kelompok ahli|kelompok asal|jigsaw|saling mengajar|peer teaching|berbagi informasi|perwakilan kelompok|kartu materi|sub-?topik berbeda/i,
    fallbackTrigger: (topic) => `<b>[Alur Kelompok Asal &amp; Ahli – Jigsaw]</b> Siswa dibagi ke kelompok asal dengan sub-fokus <b>${topic}</b> yang berbeda per anggota, berkumpul di kelompok ahli untuk mendalami bagiannya, lalu kembali ke kelompok asal untuk saling mengajar (peer teaching) dan menyusun rangkuman utuh.`,
  },
  
  'Gamifikasi': {
    wajibLabel: 'Misi, aturan main & umpan balik skor',
    triggerWajib: 'Tema misi/tantangan belajar, aturan main jelas (level/poin/lencana/waktu), tantangan bertahap/kolaboratif, dan umpan balik skor cepat.',
    promptRule: 'WAJIB di Kegiatan Inti: kemas aktivitas sebagai MISI/TANTANGAN dengan aturan main tertulis (batas waktu, sistem poin/lencana/level, atau pos tantangan), jalankan minimal 2 ronde/level bertahap di "aplikasi", dan beri umpan balik/skor instan plus refleksi strategi belajar di "refleksi" (bukan sekadar kuis biasa).',
    checkRegex: /misi|tantangan|poin|skor|lencana|badge|level|ronde|pos|aturan main|leaderboard|papan skor|permainan|gim/i,
    fallbackTrigger: (topic) => `<b>[Misi &amp; Aturan Main – Gamifikasi]</b> Siswa menjalankan rangkaian misi bertingkat seputar <b>${topic}</b> dengan aturan main jelas (batas waktu per pos/level, perolehan poin/lencana untuk ketepatan &amp; kolaborasi), mendapatkan umpan balik skor langsung tiap level, lalu merefleksikan strategi yang paling berhasil.`,
  },
  'Ceramah Interaktif & Diskusi': {
    wajibLabel: 'Jeda cek konsep & diskusi terstruktur',
    triggerWajib: 'Penyampaian konsep singkat terpotong (chunking), pertanyaan cek pemahaman/polling di tiap segmen, dan sesi diskusi/tanggapan siswa terstruktur.',
    promptRule: 'WAJIB di Kegiatan Inti: DILARANG monolog panjang satu arah. Bagi penjelasan guru menjadi segmen pendek (chunking 10–15 menit) di "eksplorasi" yang selalu diselingi pertanyaan cek pemahaman/polling/think-pair-share, lalu lanjutkan dengan diskusi terstruktur berbasis pertanyaan pemantik di "aplikasi" di mana siswa wajib saling menanggapi.',
    checkRegex: /interaktif|tanya jawab|think-?pair-?share|polling|cek pemahaman|jeda|segmen|chunking|diskusi|menanggapi|angkat tangan|berpendapat/i,
    fallbackTrigger: (topic) => `<b>[Chunking &amp; Diskusi Terstruktur – Ceramah Interaktif]</b> Guru memaparkan konsep inti <b>${topic}</b> dalam segmen singkat (10–15 menit) yang diselingi cek pemahaman cepat (tanya jawab/think-pair-share/polling), dilanjutkan diskusi terstruktur tempat siswa membandingkan pendapat dan merangkum poin penting.`,
  },
  'Praktikum / Eksperimen': {
    wajibLabel: 'Prosedur, K3 & tabel data observasi',
    triggerWajib: 'Tujuan & langkah prosedur kerja, protokol keselamatan alat/bahan (K3), pencatatan data pengamatan pada tabel, dan analisis hasil percobaan.',
    promptRule: 'WAJIB di Kegiatan Inti: cantumkan tujuan percobaan, alat/bahan konkret (beserta alternatif sederhana), ATURAN KESELAMATAN (K3) di "eksplorasi", langkah pengukuran/pengamatan terukur dengan pencatatan TABEL DATA di "aplikasi", serta analisis penyebab/galat data dan kesimpulan percobaan.',
    checkRegex: /keselamatan|k3|aman|prosedur|alat|bahan|percobaan|eksperimen|praktikum|tabel data|pengukuran|pengamatan|mencatat hasil|observasi/i,
    fallbackTrigger: (topic) => `<b>[Prosedur, K3 &amp; Data – Praktikum]</b> Setelah memahami tujuan, langkah kerja, dan aturan keselamatan alat/bahan (K3), siswa melaksanakan percobaan/pengamatan terkait <b>${topic}</b>, mencatat hasil pengukuran ke dalam tabel data pengamatan, lalu menganalisis temuan untuk menarik simpulan.`,
  },
  'Unjuk Kerja / Evaluasi': {
    wajibLabel: 'Rubrik terbuka & tugas performa',
    triggerWajib: 'Tugas performa/demonstrasi konkret, sosialisasi kriteria/rubrik penilaian sebelum tampil, pelaksanaan unjuk kerja, dan umpan balik terukur.',
    promptRule: 'WAJIB di Kegiatan Inti: buka "eksplorasi" dengan instruksi tugas performa/evaluasi konkret dan SOSIALISASI KRITERIA/RUBRIK penilaian agar siswa tahu standar tuntasnya; jalankan demonstrasi/unjuk kerja/tes kinerja di "aplikasi"; lalu tutup dengan umpan balik terukur berbasis kriteria & rencana perbaikan/tindak lanjut di "refleksi".',
    checkRegex: /rubrik|kriteria|indikator penilaian|unjuk kerja|demonstrasi|performa|presentasi|penilaian|skor|umpan balik|tes kinerja|evaluasi/i,
    fallbackTrigger: (topic) => `<b>[Kriteria Rubrik &amp; Performa – Unjuk Kerja]</b> Guru memaparkan tugas performa <b>${topic}</b> beserta kriteria/rubrik penilaian secara terbuka sebelum pelaksanaan. Siswa mendemonstrasikan capaian/menjalani evaluasi kinerja, menerima umpan balik terukur berbasis indikator rubrik, dan menuliskan rencana perbaikan.`,
  },
};

function getMetodeContract(metode) {
  return METODE_PEDAGOGY_CONTRACT[metode] || METODE_PEDAGOGY_CONTRACT[METODE_OPTIONS[0]];
}

function getEffectiveMetode(p, form = state.form) {
  if (p && p.overrideMetode && METODE_OPTIONS.includes(p.metode)) {
    return p.metode;
  }
  return METODE_OPTIONS.includes(form?.metodeDefaultUnit) ? form.metodeDefaultUnit : METODE_OPTIONS[0];
}

function syncMetodeInheritance(form = state.form) {
  if (!form || !Array.isArray(form.pertemuan)) return;
  const def = METODE_OPTIONS.includes(form.metodeDefaultUnit) ? form.metodeDefaultUnit : METODE_OPTIONS[0];
  form.metodeDefaultUnit = def;
  form.pertemuan.forEach((p, idx) => {
    p.no = idx + 1;
    p.overrideMetode = Boolean(p.overrideMetode);
    if (!p.overrideMetode) {
      p.metode = def;
      p.alasanOverride = '';
    } else if (!METODE_OPTIONS.includes(p.metode)) {
      p.metode = def;
    }
  });
}

function getMaxMetodeByPertemuan(jumlahPertemuan) {
  const n = Number(jumlahPertemuan) || 0;
  if (n >= 8) return 3;
  if (n >= 5) return 2;
  return 1;
}

function analyzeMetodeDiversity(pertemuan = state.form.pertemuan) {
  const total = pertemuan.length;
  const maxAllowed = getMaxMetodeByPertemuan(total);
  const counts = new Map();
  pertemuan.forEach((p) => {
    const m = getEffectiveMetode(p);
    counts.set(m, (counts.get(m) || 0) + 1);
  });
  const unique = [...counts.keys()];
  const uniqueCount = unique.length;
  const missingReasons = pertemuan
    .filter((p) => p.overrideMetode && !String(p.alasanOverride || '').trim())
    .map((p) => p.no);

  let level = 'ok';
  let message = `Alur fokus: ${uniqueCount} model dalam ${total} pertemuan (batas maks. ${maxAllowed} model).`;
  if (uniqueCount > maxAllowed) {
    level = 'warn';
    message = `Catatan alur: terdeteksi ${uniqueCount} model berbeda dalam ${total} pertemuan (batas disarankan maks. ${maxAllowed} model). Pertimbangkan meratakan agar ritme belajar lebih fokus.`;
  } else if (uniqueCount === maxAllowed && maxAllowed >= 2) {
    level = 'info';
    message = `${uniqueCount} model berbeda dalam ${total} pertemuan (sesuai batas maks. ${maxAllowed} model). Pastikan pergantian model disusun berfase.`;
  }
  return { total, maxAllowed, unique, uniqueCount, counts, level, message, missingReasons };
}

function validateMetodeActivity(p) {
  const metode = getEffectiveMetode(p);
  const contract = getMetodeContract(metode);
  const blob = [p.pemantik, p.eksplorasi, p.aplikasi, p.refleksi, p.produkBukti].filter(Boolean).join(' ');
  if (!blob.trim()) {
    return { metode, status: 'empty', contract, label: `Wajib di inti: ${contract.wajibLabel}` };
  }
  const ok = contract.checkRegex.test(blob);
  return {
    metode,
    status: ok ? 'ok' : 'warn',
    contract,
    label: ok ? `Selaras: ${contract.wajibLabel}` : `Belum memuat: ${contract.wajibLabel}`,
  };
}

function ratakanMetodeUnit(mode = '2') {
  const f = state.form;
  const n = f.pertemuan.length;
  if (!n) return;
  state.undoSnapshot = JSON.parse(JSON.stringify(f));

  const targetCount = mode === '3' ? 3 : mode === '2' ? 2 : 1;
  const effectiveMax = Math.min(targetCount, getMaxMetodeByPertemuan(n));
  const primary = METODE_OPTIONS.includes(f.metodeDefaultUnit) ? f.metodeDefaultUnit : METODE_OPTIONS[0];

  const stats = analyzeMetodeDiversity(f.pertemuan);
  const candidates = [...stats.counts.entries()]
    .filter(([m]) => m !== primary)
    .sort((a, b) => b[1] - a[1])
    .map(([m]) => m);

  let closing = METODE_OPTIONS.includes(f.metodeCadanganUnit) && f.metodeCadanganUnit !== primary
    ? f.metodeCadanganUnit
    : '';
  if (effectiveMax >= 2 && !closing) {
    closing =
      candidates.find((m) => m === 'Pembelajaran Berbasis Proyek (PjBL)') ||
      candidates.find((m) => m === 'Unjuk Kerja / Evaluasi') ||
      candidates[0] ||
      '';
  }

  let middle = METODE_OPTIONS.includes(f.metodeKetigaUnit)
    && f.metodeKetigaUnit !== primary
    && f.metodeKetigaUnit !== closing
    ? f.metodeKetigaUnit
    : '';
  if (effectiveMax >= 3 && !middle) {
    middle =
      candidates.find((m) => m !== closing && /Discovery|Inquiry|Jigsaw/i.test(m)) ||
      candidates.find((m) => m !== closing) ||
      '';
  }

  const useClosing = effectiveMax >= 2 && Boolean(closing) && closing !== primary && n >= 2;
  const useMiddle = effectiveMax >= 3 && useClosing && Boolean(middle) && middle !== primary && middle !== closing && n >= 8;

  const closingCount = useClosing
    ? (closing === 'Pembelajaran Berbasis Proyek (PjBL)' && n >= 6 ? 2 : 1)
    : 0;
  const mainEnd = n - closingCount;
  const firstEnd = useMiddle ? Math.ceil(mainEnd / 2) : mainEnd;

  f.pertemuan.forEach((p, idx) => {
    if (useClosing && idx >= mainEnd) {
      p.overrideMetode = true;
      p.metode = closing;
      if (!String(p.alasanOverride || '').trim()) {
        p.alasanOverride = 'Penutup / produk akhir unit (diratakan otomatis)';
      }
    } else if (useMiddle && idx >= firstEnd) {
      p.overrideMetode = true;
      p.metode = middle;
      if (!String(p.alasanOverride || '').trim()) {
        p.alasanOverride = 'Fase eksplorasi / pendalaman unit (diratakan otomatis)';
      }
    } else {
      p.overrideMetode = false;
      p.metode = primary;
      p.alasanOverride = '';
    }
  });

  f.metodeDefaultUnit = primary;
  f.metodeCadanganUnit = useClosing ? closing : '';
  f.metodeKetigaUnit = useMiddle ? middle : '';

  markDirty();
  renderPertemuanEditor();
  syncAiModeUi();
  schedulePreview();

  const used = [primary, useMiddle ? middle : '', useClosing ? closing : ''].filter(Boolean);
  window.AppSuite.toast(`Metode diratakan ke ${used.length} model (${used.join(' + ')}).`, 'success');
}
        
      const DIMENSI_LIST = [
        'Keimanan & Ketakwaan',
        'Kewargaan',
        'Penalaran Kritis',
        'Kreativitas',
        'Kolaborasi',
        'Kemandirian',
        'Kesehatan',
        'Komunikasi',
      ];
      const DEFAULT_DIMENSI = ['Penalaran Kritis', 'Kreativitas', 'Kolaborasi', 'Kemandirian', 'Komunikasi'];
      const TUJUH_KEBIASAAN_LIST = [
        'Bangun Pagi',
        'Beribadah',
        'Berolahraga',
        'Makan Sehat dan Bergizi',
        'Gemar Belajar',
        'Bermasyarakat',
        'Tidur Cepat',
      ];
      const RHK_DATA = [
        {
          id: 'rhk1',
          title: 'Meningkatnya praktik pembelajaran yang berpusat pada peserta didik melalui penerapan disiplin positif',
          indikator: [
            'Guru mengajak peserta didik melakukan refleksi dinamika kelas mengacu kesepakatan kelas',
            'Guru menunjukkan kesediaan mendengarkan pandangan peserta didik tentang dinamika kelas',
            'Guru bersikap adaptif sehingga bersedia mengubah kesepakatan kelas bila diperlukan',
            'Guru memberikan penguatan positif terhadap perilaku yang mendukung kesepakatan kelas',
          ],
        },
        {
          id: 'rhk2',
          title: 'Meningkatnya praktik keteraturan suasana kelas yang kondusif',
          indikator: [
            'Guru melakukan komunikasi positif untuk membangun suasana kelas yang kondusif',
            'Guru menerapkan strategi pengelompokan untuk mengaktifkan keterlibatan peserta didik',
            'Guru membuat dan mengingatkan kesepakatan kelas secara konsisten',
            'Guru meminimalkan gangguan selama aktivitas belajar berlangsung',
          ],
        },
        {
          id: 'rhk3',
          title: 'Meningkatnya praktik instruksi yang adaptif sesuai kebutuhan belajar peserta didik',
          indikator: [
            'Guru melakukan asesmen awal untuk memetakan kesiapan, minat, dan profil belajar peserta didik',
            'Guru menyesuaikan strategi penjelasan dan tingkat kesulitan tugas secara berdiferensiasi',
            'Guru memberikan dukungan tambahan bagi peserta didik yang mengalami kesulitan belajar',
            'Guru membuka ruang pilihan cara peserta didik mendemonstrasikan pemahamannya',
          ],
        },
        {
          id: 'rhk4',
          title: 'Meningkatnya praktik umpan balik konstruktif dalam proses pembelajaran',
          indikator: [
            'Guru memberikan umpan balik yang spesifik dan berorientasi pada proses belajar',
            'Guru menjelaskan kelebihan dan hal yang perlu ditingkatkan pada hasil kerja peserta didik',
            'Guru melibatkan peserta didik dalam umpan balik sejawat dan refleksi diri',
            'Guru menindaklanjuti hasil umpan balik untuk perbaikan pembelajaran berikutnya',
          ],
        },
        {
          id: 'rhk5',
          title: 'Meningkatnya praktik perhatian dan kepedulian terhadap kesejahteraan peserta didik',
          indikator: [
            'Guru menunjukkan empati dan respons positif terhadap perasaan peserta didik',
            'Guru menciptakan ruang belajar yang aman secara emosional dan bebas perundungan',
            'Guru membangun interaksi yang hangat, menghargai, dan inklusif bagi seluruh peserta didik',
            'Guru memantau kondisi kesejahteraan peserta didik selama proses pembelajaran',
          ],
        },
        {
          id: 'rhk6',
          title: 'Meningkatnya praktik aktivitas interaktif yang memfasilitasi penalaran kritis',
          indikator: [
            'Guru mengajukan pertanyaan pemantik terbuka yang menstimulasi berpikir tingkat tinggi (HOTS)',
            'Guru memfasilitasi diskusi aktif antar peserta didik untuk menganalisis masalah nyata',
            'Guru mendorong peserta didik mengemukakan argumen disertai bukti atau alasan logis',
            'Guru memberi waktu berpikir (wait time) yang memadai sebelum meminta jawaban',
          ],
        },
      ];
      const COLOR_PRESETS = [
        { id: 'default', name: 'Hijau & Biru', primary: '#065f46', accent: '#1d4ed8', dark: '#0b162c' },
        { id: 'navy_amber', name: 'Biru & Emas', primary: '#1e40af', accent: '#b45309', dark: '#0f172a' },
        { id: 'purple_indigo', name: 'Ungu & Indigo', primary: '#6b21a8', accent: '#4338ca', dark: '#1e1b4b' },
        { id: 'maroon_slate', name: 'Marun & Abu', primary: '#881337', accent: '#334155', dark: '#1c1917' },
        { id: 'teal_orange', name: 'Teal & Oranye', primary: '#0f766e', accent: '#c2410c', dark: '#134e4a' },
        { id: 'slate_sky', name: 'Slate & Biru', primary: '#1e293b', accent: '#0284c7', dark: '#0f172a' },
      ];
      const MONTH_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

      const AI_SYSTEM_PROMPT = [
  'Berperanlah sebagai ahli kurikulum nasional Indonesia dan guru master berpengalaman yang menguasai pendekatan Pembelajaran Mendalam (BSKAP Nomor 46 Tahun 2025: Berkesadaran/Mindful, Bermakna/Meaningful, Menggembirakan/Joyful).',
  'Setiap keluaran harus sangat spesifik, operasional, akurat secara keilmuan, natural dalam Bahasa Indonesia baku-komunikatif (tidak kaku/berlebihan), dan sesuai jenjang SMP Fase D, kelas, mata pelajaran, serta konteks lokal siswa.',
  'Saring dan kaitkan CP serta TP secara ketat ke materi pokok yang diminta; jangan memasukkan kompetensi di luar unit kecuali sebagai prasyarat singkat.',
  'Jaga konsistensi metode/strategi pembelajaran: Gunakan maksimal 1 model untuk unit ≤4 pertemuan, maksimal 2 model untuk 5–7 pertemuan, dan maksimal 3 model untuk ≥8 pertemuan. Susun secara berfase (hindari pergantian bolak-balik tanpa alasan pedagogis), dan tempatkan PjBL—jika dipakai—di blok akhir (PjBL hanya di akhir bila ada produk), pastikan judul dan fokus tiap pertemuan berbeda/berjenjang, dan jangan pernah memberi label "Praktikum / Eksperimen" pada topik yang tidak aman, tidak etis, atau murni abstrak/teoretis di SMP (gunakan simulasi, studi kasus, atau kajian literatur).',
  'HINDARI kalimat klise atau generik seperti "diskusikan bersama teman secara aktif" tanpa menyebut topik, artefak, atau aktivitas nyata.',
  'Pada setiap tahap pembelajaran mendalam (pendahuluan, memahami, mengaplikasikan, merefleksikan, penutup), bedakan secara eksplisit Aktivitas Guru dan Aktivitas Murid (format baris Guru: ... dan Murid: ...). Hubungkan tiap pertemuan secara natural dengan 1–2 dari 7 Kebiasaan Anak Indonesia Hebat. Sertakan ice breaking yang sesuai topik pertemuan hanya secara selektif (tidak semua pertemuan harus memiliki ice breaking). Tetap lengkapi pertanyaan pemantik terbuka (HOTS), bukti belajar nyata, asesmen formatif terukur, diferensiasi, serta sinkronisasi nomor pertemuan pada distribusi TP.',
  'Untuk setiap tahap pertemuan (apersepsi, eksplorasi, aplikasi, refleksi, penutup), tulis DESKRIPSI KEGIATAN yang dilakukan guru dan murid secara lengkap, kronologis, dan mengalir seperti gambaran aktivitas kelas yang utuh (bukan ringkasan satu kalimat singkat).',
  'Tuliskan dalam bentuk narasi tindakan nyata (misalnya guru menyapa, memandu doa, memeriksa kehadiran, dan seterusnya), BUKAN naskah dialog atau kata-kata langsung guru dalam tanda kutip. DILARANG menulis ucapan literal atau kutipan percakapan guru/murid.',
  'Format isi masing-masing field aktivitas menggunakan blok "Guru:" dan "Murid:" yang dipisahkan baris baru (\\n di dalam JSON) dengan beberapa kalimat atau baris berurutan yang sinkron satu sama lain.',
          'Integrasikan LITERASI dan NUMERASI secara organik dan fungsional (bukan sekadar label tempelan) sesuai koridor SMP Fase D: gunakan stimulus autentik singkat (teks 1–3 paragraf, poster/infografis, berita lokal, tabel, diagram, atau daftar jadwal/harga) dan penalaran berbasis data, perbandingan, persentase/rasio, estimasi waktu, atau anggaran sederhana yang relevan dengan materi — DILARANG memaksakan rumus/hitungan yang tidak nyambung pada mapel non-hitung.',
  'Setiap proyek, produk, atau unjuk kerja (terutama PjBL) WAJIB berada dalam koridor murid SMP: (a) berangkat dari masalah dekat keseharian remaja/kelas/sekolah/keluarga, (b) menghasilkan manfaat atau aksi nyata dengan penerima manfaat yang jelas (bukan makalah/kliping untuk dikumpul lalu dibuang), (c) ramah biaya/memanfaatkan bahan lokal atau daur ulang serta aman secara fisik dan etis, (d) realistis tuntas dalam alokasi JP SMP (40 menit/JP) dan punya opsi tanpa laptop/internet.',
          'Kembalikan HANYA satu objek JSON valid sesuai skema yang diminta di user prompt, tanpa teks pembuka/penutup, tanpa komentar, dan tanpa blok markdown.',
].join('\n');

      // -----------------------------------------------------------
      // STATE APLIKASI
      // -----------------------------------------------------------
      const state = {
        docsList: [],
        activeDocId: null,
        docStatus: 'draft',
        finalizedAt: null,
        importedFromLegacy: false,
        dirty: false,
        loadError: '',
        viewMode: 'split',
        edTab: 'identitas',

        // AI preferences (lokal perangkat, TIDAK masuk database)
        aiMode: 'server',
        serverUrl: '/api/generate-rpm',
        serverModel: '',
        directApiKey: '',
        directModelPreset: 'gemini-3-flash-preview',
        directModelCustom: '',
        rememberKey: false,
        isGenerating: false,
        undoSnapshot: null,
        // Referensi CP otomatis dari Supabase
        cpOptions: [],
        selectedCpIds: [],
        cpAutoFilled: false,
        cpStatus: 'idle',
        cpMessage: '',
        // Upload & Ekstraksi ATP
        atpRawText: '',
        atpFileName: '',
        atpUnits: [],
        atpDetectedInfo: null,
        atpStatus: 'idle',
        atpMessage: '',
        atpParsing: false,
        atpTruncated: false,
        atpPdfBase64: '',
        atpPdfMime: '',

        // Print assets (logo + TTD)
        assets: { logoPemda: '', logoSekolah: '', ttdKepsek: '', ttdGuru: '' },

        // Active RPM Data
        form: createEmptyForm(),
      };

      let previewTimer = null;
      let tpSuggestions = [];
      const cpFaseCache = new Map();
      let cpReqSeq = 0;
      let manualMapelCpTimer = null;
      const MAX_ATP_CHUNK_CHARS = 22000;
      const MAX_ATP_CHUNKS = 4;
      const MAX_ATP_PDF_INLINE_BYTES = 5 * 1024 * 1024; // 5 MB untuk pembacaan PDF visual langsung
      const MAX_ATP_PROMPT_RAW_CHARS = 7000;
      const MAX_ATP_DB_EXCERPT_CHARS = 6000;
      const externalScriptCache = new Map();

      const ATP_PARSE_SYSTEM_PROMPT = [
        'Berperanlah sebagai ahli kurikulum nasional Indonesia (Kurikulum Merdeka / Pembelajaran Mendalam BSKAP 46/2025) yang sangat akurat membaca dokumen ATP, Silabus, Prota, dan Promes.',
        'Aturan ketat:',
        '1. Salin redaksi Tujuan Pembelajaran (TP), Kode TP, Elemen, dan Alokasi JP SEPERSIS mungkin dengan isi dokumen guru. DILARANG mengarang TP atau materi baru yang tidak ada di dokumen.',
        '2. Pahami format tabel ATP Indonesia (baik baris berlabel maupun tabel PDF visual), termasuk sel gabungan (Elemen/Bab/Semester yang berlaku untuk beberapa TP di bawahnya).',
        '3. Kelompokkan TP menjadi Bab/Unit yang siap dibuatkan 1 dokumen RPM: jika ATP sudah membagi per Bab/Unit/Lingkup Materi, ikuti pembagian itu. Jangan menggabungkan 1 semester penuh menjadi 1 unit, dan jangan memecah 1 Bab menjadi terlalu banyak unit kecil.',
        '4. Balas HANYA objek JSON valid tanpa markdown dan tanpa teks tambahan.',
      ].join('\n');

      function normalizeJenjang() {
  return 'SMP';
}

function getFaseLetter() {
  return 'D';
}

      const RUMPUN_PROFILES = {
        matematika: {
          key: 'matematika',
          label: 'Profil Matematika',
          fokus: 'Pemahaman konseptual, penalaran logis, pemodelan masalah nyata, dan representasi ganda (verbal, simbolik, tabel, grafik).',
          pedagogi: 'Awali dari masalah kontekstual atau pola yang bisa diamati siswa (Mindful), bimbing siswa menemukan konsep/rumus sendiri sebelum latihan prosedural (Meaningful), gunakan variasi representasi (konkret–gambar–simbol) dan aktivitas teka-teki/diskusi strategi berbeda (Joyful). Sertakan antisipasi miskonsepsi perhitungan yang sering muncul.',
          asesmen: 'Kombinasikan soal prosedural singkat dengan soal pemodelan/cerita kontekstual multi-langkah; minta siswa menuliskan proses bernalar dan alasan memilih strategi, bukan hanya jawaban akhir.',
          lkpd: 'Susun bertahap: situasi masalah awal → eksplorasi pola/tabel/grafik → perumusan konsep → latihan bertingkat (mudah ke HOTS) → refleksi miskonsepsi.',
          hindari: 'Jangan hanya memberi latihan rumus mekanis tanpa konteks atau menulis aktivitas diskusi tanpa menyebut bilangan/kasus/representasi matematis konkret.',
          metode: ['Pembelajaran Berbasis Masalah (PBL)', 'Discovery Learning', 'Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)', 'Unjuk Kerja / Evaluasi'],
          tpTemplates: (m, mp) => [
            `Peserta didik mampu menjelaskan konsep dasar, notasi, dan keterkaitan unsur pada ${m} menggunakan bahasa sendiri serta contoh konkret.`,
            `Peserta didik mampu merepresentasikan dan menyelesaikan masalah kontekstual ${m} dengan strategi yang tepat serta langkah yang sistematis.`,
            `Peserta didik mampu menganalisis kesalahan/miskonsepsi dan membandingkan efektivitas beberapa strategi penyelesaian ${m}.`,
            `Peserta didik mampu memodelkan persoalan kehidupan nyata menggunakan konsep/model ${m} dan menyajikan justifikasi solusinya.`,
          ],
        },
        bahasa: {
          key: 'bahasa',
          label: 'Profil Bahasa & Sastra',
          fokus: 'Literasi berbasis teks autentik, keterampilan reseptif (menyimak/membaca) dan produktif (berbicara/menulis), serta komunikasi kontekstual.',
          pedagogi: 'Gunakan teks autentik yang relevan dengan usia siswa (cerita, artikel, dialog, teks lokal/budaya). Terapkan alur bangun konteks → pemodelan teks → konstruksi terbimbing → konstruksi mandiri. Integrasikan kaidah kebahasaan/kosakata di dalam penggunaan teks nyata, bukan terpisah.',
          asesmen: 'Nilai performa berbahasa secara autentik (pemahaman isi tersurat-tersirat, struktur teks, diksi, koherensi, pelafalan/intonasi bila lisan) disertai umpan balik draf/revisi.',
          lkpd: 'Cantumkan kutipan/stimulus teks singkat (atau instruksi memilih teks), panduan anotasi unsur teks, kerangka draf (menulis/berbicara), dan daftar cek sunting sebaya.',
          hindari: 'Jangan membuat soal hafalan teori tata bahasa yang terlepas dari teks autentik atau meminta siswa langsung menulis/presentasi tanpa pemodelan struktur. Model tidak menarik elemen sastra/drama ke unit teks nonfiksi (atau sebaliknya).',
          metode: ['Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)', 'Discovery Learning', 'Unjuk Kerja / Evaluasi'],
          tpTemplates: (m, mp) => [
            `Peserta didik mampu mengidentifikasi fungsi sosial, struktur, dan informasi penting dari teks ${m} autentik.`,
            `Peserta didik mampu menganalisis kaidah kebahasaan, makna tersirat, serta sudut pandang dalam teks ${m}.`,
            `Peserta didik mampu menyusun draf dan menyunting karya lisan/tulis terkait ${m} sesuai konteks komunikasi ${mp}.`,
            `Peserta didik mampu menyajikan atau mempublikasikan karya ${m} secara runtut, santun, dan percaya diri.`,
          ],
        },
       
        sains: {
  key: 'sains',
  label: 'Profil Sains',
  fokus: 'Inkuiri ilmiah berbasis fenomena nyata, pembuktian empiris, eksperimen/observasi, analisis data, dan argumen berbasis bukti.',
  pedagogi:
    'Buka pembelajaran dengan fenomena anomali atau masalah sains nyata (Mindful). Arahkan siswa merumuskan pertanyaan/hipotesis, mengidentifikasi variabel, melakukan pengamatan/eksperimen (atau simulasi bila alat terbatas), menganalisis data, dan menarik kesimpulan berbasis bukti (Meaningful & Joyful). Cantumkan catatan keselamatan alat/bahan bila ada praktik. ' +
    'Aturan pemilihan metode per pertemuan: sebelum menetapkan "Praktikum / Eksperimen", periksa apakah topik memiliki alat/bahan aman yang dapat diamati atau dimanipulasi langsung oleh siswa SMP dalam 2 JP. Jika tidak memenuhi syarat, wajib ganti ke "Inquiry Learning", "Discovery Learning", "Pembelajaran Berbasis Masalah (PBL)", atau "Ceramah Interaktif & Diskusi", lalu cantumkan 1 kalimat alasan pemilihan metode.',
  asesmen: 'Uji penalaran ilmiah (interpretasi tabel/grafik/data eksperimen, kontrol variabel, penjelasan sebab-akibat), bukan sekadar definisi. Sertakan opsi alternatif simulasi bila sarpras terbatas.',
  lkpd: 'Sesuaikan dengan sifat materi & metode: jika berupa praktikum/eksperimen gunakan format lab mini (fenomena → masalah & hipotesis → alat/bahan & K3 → tabel data → analisis → simpulan); jika materi konseptual/teoretis gunakan lembar eksplorasi fenomena, pembacaan diagram/simulasi/data, analisis sebab-akibat, dan simpulan berbasis bukti.',
  hindari:
    'Jangan sekadar meminta siswa menghafal teori/rumus tanpa kaitan fenomena, membuat eksperimen yang mengabaikan keselamatan kerja/ketersediaan alat sekolah, atau menetapkan "Praktikum / Eksperimen" untuk topik murni teoretis, mikroskopis-abstrak tanpa alat bantu, medis/sensitif, atau tidak etis di kelas (seperti gametogenesis, hormon, penyakit, dan kontrasepsi).',
  metode: ['Discovery Learning', 'Inquiry Learning', 'Pembelajaran Berbasis Masalah (PBL)', 'Praktikum / Eksperimen', 'Pembelajaran Berbasis Proyek (PjBL)', 'Unjuk Kerja / Evaluasi'],
  tpTemplates: (m) => [
    `Peserta didik mampu menjelaskan konsep dan mekanisme ilmiah ${m} berdasarkan fenomena kehidupan nyata.`,
    `Peserta didik mampu merumuskan hipotesis serta melakukan pengamatan/percobaan terkontrol terkait ${m} dengan memperhatikan keselamatan kerja.`,
    `Peserta didik mampu mengolah data hasil pengamatan ${m} dan mengevaluasi kesesuaiannya dengan bukti ilmiah.`,
    `Peserta didik mampu merancang penjelasan atau solusi berbasis prinsip ${m} untuk isu sains di lingkungan sekitar.`,
  ],
},
        sosial: {
          key: 'sosial',
          label: 'Profil Sosial',
          fokus: 'Analisis fenomena masyarakat, ruang, waktu, ekonomi, dan data/sumber primer dengan sudut pandang multiperspektif.',
          pedagogi: 'Gunakan studi kasus lokal/nasional, berita singkat, peta, grafik data, atau sumber primer (Mindful). Latih siswa menguji sebab-akibat, menimbang kepentingan berbagai pihak (multiperspektif), dan mengaitkan konsep sosial dengan kebijakan atau keputusan sehari-hari (Meaningful & Joyful).',
          asesmen: 'Tekankan analisis kasus, pembacaan peta/grafik/kronologi/data, perbandingan perspektif, serta argumentasi disertai bukti atau sumber yang valid.',
          lkpd: 'Cantumkan stimulus kasus/data/peta/kutipan sumber, matriks sebab-akibat atau perbandingan sudut pandang, serta pertanyaan rekomendasi solusi yang realistis.',
          hindari: 'Jangan mengubah pelajaran sosial menjadi hafalan tanggal/tokoh/angka semata tanpa analisis sebab-akibat, konteks ruang-waktu, atau relevansi masa kini.',
          metode: ['Pembelajaran Berbasis Masalah (PBL)', 'Inquiry Learning', 'Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)', 'Ceramah Interaktif & Diskusi'],
          tpTemplates: (m) => [
            `Peserta didik mampu mengidentifikasi konsep kunci, fakta, dan konteks ruang-waktu terkait ${m} dari berbagai sumber.`,
            `Peserta didik mampu menganalisis faktor penyebab, dampak, dan hubungan timbal balik dalam peristiwa/fenomena ${m}.`,
            `Peserta didik mampu mengevaluasi beberapa sudut pandang terkait ${m} menggunakan data atau bukti yang relevan.`,
            `Peserta didik mampu merumuskan rekomendasi/tanggapan kontekstual terhadap persoalan ${m} di lingkungan masyarakat.`,
          ],
        },
        agama: {
          key: 'agama',
          label: 'Profil Agama & Budi Pekerti',
          fokus: 'Pemahaman nilai/ajaran yang benar, internalisasi sikap, refleksi batin, keteladanan, dan pengamalan nyata dalam kehidupan sehari-hari.',
          pedagogi: 'Ciptakan suasana tenang dan reflektif saat membuka pelajaran (Mindful). Hubungkan teks/dalil/ajaran inti dengan dilema moral atau kisah nyata remaja masa kini (Meaningful). Libatkan diskusi nilai, simulasi/role play sikap santun, dan komitmen aksi kebaikan konkret yang menghargai keberagaman (Joyful).',
          asesmen: 'Padukan pemahaman makna/ketentuan ibadah atau ajaran dengan analisis studi kasus sikap, refleksi diri, dan observasi pembiasaan perilaku (tidak hanya tes hafalan).',
          lkpd: 'Muat kisah/dilema nilai kontekstual, rujukan makna ajaran, pertanyaan refleksi hati nurani, serta tabel rencana aksi pembiasaan selama 1 minggu.',
          hindari: 'Jangan hanya berupa hafalan teks/dalil tanpa pemahaman makna, atau memberi pertanyaan menghakimi yang tidak inklusif dan tidak ramah perkembangan emosional siswa.',
          metode: ['Pembelajaran Berbasis Masalah (PBL)', 'Ceramah Interaktif & Diskusi', 'Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)'],
          tpTemplates: (m) => [
            `Peserta didik mampu memahami makna dan ketentuan pokok ${m} berdasarkan sumber ajaran secara benar.`,
            `Peserta didik mampu menganalisis nilai keteladanan ${m} dalam menyikapi persoalan kehidupan sehari-hari.`,
            `Peserta didik mampu menunjukkan sikap dan praktik penerapan ${m} secara santun melalui simulasi atau studi kasus.`,
            `Peserta didik mampu merumuskan komitmen pembiasaan perilaku baik terkait ${m} di lingkungan keluarga dan sekolah.`,
          ],
        },
        ppkn: {
          key: 'ppkn',
          label: 'Profil Pancasila',
          fokus: 'Kesadaran hak dan kewajiban, penalaran kewarganegaraan, demokrasi, hukum/norma, dan kebinekaan dalam tindakan nyata.',
          pedagogi: 'Angkat isu keseharian di sekolah/masyarakat (aturan kelas, musyawarah, toleransi, layanan publik). Fasilitasi diskusi demokratis, debat sehat berbasis aturan, simulasi musyawarah/sidang mini, dan refleksi dampak tindakan warga negara terhadap keadilan bersama.',
          asesmen: 'Gunakan analisis dilema kewarganegaraan, penilaian argumen dalam musyawarah/diskusi, dan proyek aksi warga sekolah (bukan sekadar menghafal bunyi pasal).',
          lkpd: 'Sajikan kasus nyata pelanggaran/penerapan norma atau hak-kewajiban, analisis pihak terdampak, landasan nilai/aturan, dan rancangan kesepakatan/aksi nyata.',
          hindari: 'Jangan sebatas menuntut hafalan pasal, sila, atau definisi tanpa mengaitkannya dengan pengambilan keputusan etis dan partisipasi nyata di sekolah.',
          metode: ['Pembelajaran Berbasis Masalah (PBL)', 'Ceramah Interaktif & Diskusi', 'Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)', 'Inquiry Learning'],
          tpTemplates: (m) => [
            `Peserta didik mampu menjelaskan nilai, norma, dan landasan kewarganegaraan yang berkaitan dengan ${m}.`,
            `Peserta didik mampu mengidentifikasi keseimbangan hak dan kewajiban serta potensi persoalan pada kasus ${m}.`,
            `Peserta didik mampu mengevaluasi pilihan solusi demokratis dan adil untuk menyelesaikan isu ${m}.`,
            `Peserta didik mampu merancang dan mempraktikkan aksi nyata penerapan ${m} di lingkungan sekolah atau masyarakat.`,
          ],
        },
        pjok: {
          key: 'pjok',
          label: 'Profil PJOK',
          fokus: 'Penguasaan keterampilan gerak melalui progresi aman, kebugaran jasmani, taktik/kerja sama, keselamatan fisik, dan sportivitas.',
          pedagogi: 'Wajib ikuti urutan fisiologis: pemanasan dinamis + cek kesiapan/kondisi fisik (Mindful) → latihan teknik bertahap dari mudah ke kompleks/bermodifikasi → permainan/aplikasi taktik yang menyenangkan (Joyful & Meaningful) → pendinginan + refleksi kebugaran & sportivitas. Berikan adaptasi bagi siswa dengan perbedaan kemampuan fisik.',
          asesmen: 'Utamakan unjuk kerja/observasi teknik gerak, koordinasi, pengambilan keputusan saat bermain, kepatuhan keselamatan, dan sikap sportif; teori hanya penguat.',
          lkpd: 'Buat berupa kartu pos gerak / lembar observasi sejawat berisi indikator teknik sederhana, jumlah repetisi/durasi aman, catatan keselamatan, dan refleksi kebugaran.',
          hindari: 'Jangan menjadikan PJOK sebagai kelas teori mencatat semata, atau mengabaikan pemanasan, pendinginan, keamanan lapangan/alat, serta modifikasi bagi beragam kemampuan fisik.',
          metode: ['Gamifikasi', 'Kooperatif / Jigsaw', 'Praktikum / Eksperimen', 'Pembelajaran Berbasis Proyek (PjBL)'],
          tpTemplates: (m) => [
            `Peserta didik mampu menjelaskan konsep gerak, manfaat kebugaran, dan prosedur keselamatan pada aktivitas ${m}.`,
            `Peserta didik mampu mempraktikkan gerak dasar/kombinasi ${m} secara bertahap dengan koordinasi dan kontrol tubuh yang benar.`,
            `Peserta didik mampu menerapkan keterampilan dan strategi ${m} dalam permainan atau situasi gerak yang dimodifikasi.`,
            `Peserta didik mampu mengevaluasi performa gerak diri/teman serta menunjukkan sportivitas dan kerja sama selama ${m}.`,
          ],
        },
        seni: {
          key: 'seni',
          label: 'Profil Seni Budaya & Prakarya',
          fokus: 'Eksplorasi media/teknik, proses penciptaan karya atau produk bernilai guna/ekonomi, apresiasi, dan umpan balik kuratorial.',
          pedagogi: 'Ajak siswa mengamati referensi karya/produk lokal maupun kontemporer (Mindful), bereksperimen dengan teknik/alat/bahan alternatif sesuai kondisi sekolah (Meaningful), lalu berkarya bertahap mulai dari sketsa/prototipe hingga karya jadi dan pameran/presentasi mini atau simulasi nilai jual (Joyful).',
          asesmen: 'Nilai proses berkarya (sketsa/rancangan, kerapian teknik, keamanan alat, orisinalitas, keberfungsian/estetika) sekaligus kemampuan memberi apresiasi/umpan balik.',
          lkpd: 'Susun sebagai lembar studio: inspirasi & sketsa/rancangan → daftar alat/bahan (plus alternatif ramah biaya) → tahapan produksi → daftar cek kualitas → catatan kurasi/apresiasi.',
          hindari: 'Jangan hanya menilai hafalan sejarah/jenis seni atau menuntut bahan mahal yang sulit diakses siswa tanpa alternatif daur ulang/lokal.',
          metode: ['Pembelajaran Berbasis Proyek (PjBL)', 'Discovery Learning', 'Kooperatif / Jigsaw', 'Praktikum / Eksperimen', 'Unjuk Kerja / Evaluasi'],
          tpTemplates: (m) => [
            `Peserta didik mampu mengidentifikasi unsur, teknik, alat, dan potensi nilai guna/estetika pada ${m}.`,
            `Peserta didik mampu merancang sketsa, prototipe, atau rencana produksi karya/produk ${m} sesuai konteks lokal.`,
            `Peserta didik mampu mempraktikkan pembuatan karya/produk ${m} secara aman, tekun, dan kreatif.`,
            `Peserta didik mampu memamerkan, mempromosikan, serta mengapresiasi karya ${m} berdasarkan kriteria estetika/fungsional.`,
          ],
        },
        informatika: {
          key: 'informatika',
          label: 'Profil Informatika',
          fokus: 'Berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, algoritma), literasi digital, etika teknologi, dan pembuatan solusi digital/unplugged.',
          pedagogi: 'Biasakan siswa memecah masalah besar menjadi langkah terstruktur sebelum menyentuh perangkat (Mindful). Latih proses desain–uji coba–debugging–iterasi secara kolaboratif (Meaningful & Joyful). Wajib sediakan alternatif aktivitas unplugged (tanpa komputer/internet) bila fasilitas terbatas.',
          asesmen: 'Uji logika algoritma, pelacakan/debugging kesalahan, kualitas prototipe/program/karya digital, serta kesadaran keamanan dan etika digital (termasuk penggunaan AI secara jujur bila relevan).',
          lkpd: 'Gunakan alur rekayasa: definisi masalah → dekomposisi/flowchart/pseudocode → langkah implementasi (opsi digital & unplugged) → tabel uji coba & perbaikan bug → refleksi etika.',
          hindari: 'Jangan berhenti pada langkah klik menu perangkat lunak secara hafalan tanpa penalaran komputasional, atau mengasumsikan semua siswa memiliki laptop dan internet cepat.',
          metode: ['Pembelajaran Berbasis Proyek (PjBL)', 'Pembelajaran Berbasis Masalah (PBL)', 'Discovery Learning', 'Praktikum / Eksperimen', 'Gamifikasi', 'Unjuk Kerja / Evaluasi'],
          tpTemplates: (m) => [
            `Peserta didik mampu menjelaskan prinsip kerja dan aspek etika/keamanan yang berkaitan dengan ${m}.`,
            `Peserta didik mampu menguraikan persoalan ${m} menggunakan berpikir komputasional (dekomposisi, pola, abstraksi, atau algoritma).`,
            `Peserta didik mampu membangun, menguji, dan memperbaiki kesalahan (debugging) pada solusi/prototipe ${m}.`,
            `Peserta didik mampu mempresentasikan cara kerja solusi ${m} dan mengevaluasi manfaat serta risikonya secara kritis.`,
          ],
        },
        umum: {
          key: 'umum',
          label: 'Profil Umum',
          fokus: 'Pemahaman konseptual bermakna, penerapan pada konteks nyata siswa, dan refleksi metakognitif yang terukur.',
          pedagogi: 'Kaitkan materi dengan pengalaman nyata siswa (Mindful), dorong penyelidikan atau pemecahan masalah kolaboratif (Meaningful), dan beri ruang pilihan cara belajar atau unjuk karya (Joyful).',
          asesmen: 'Kombinasikan cek pemahaman singkat, performa penyelesaian masalah nyata, dan refleksi diri.',
          lkpd: 'Sajikan tujuan singkat, stimulus konteks nyata, langkah kerja bernomor, dan pertanyaan penuntun berpikir kritis.',
          hindari: 'Hindari instruksi abstrak/generik tanpa menyebut contoh nyata, bukti belajar konkret, atau kriteria keberhasilan.',
          metode: ['Discovery Learning', 'Pembelajaran Berbasis Masalah (PBL)', 'Kooperatif / Jigsaw', 'Pembelajaran Berbasis Proyek (PjBL)', 'Unjuk Kerja / Evaluasi'],
          tpTemplates: (m, mp) => [
            `Peserta didik mampu menjelaskan konsep dasar, istilah kunci, dan karakteristik ${m} dalam konteks ${mp}.`,
            `Peserta didik mampu menerapkan prinsip ${m} untuk menyelesaikan permasalahan kontekstual secara tepat dan sistematis.`,
            `Peserta didik mampu menganalisis pola, hubungan antar unsur, serta mengevaluasi solusi terkait ${m} secara kritis.`,
            `Peserta didik mampu merancang dan mempresentasikan produk/karya kolaboratif berbasis ${m} dengan percaya diri.`,
          ],
        },
      };

      function detectRumpunProfile(mapel) {
        const s = String(mapel || '').toLowerCase();
        if (/agama|budi pekerti|\bpai\b|fikih|fiqih|akidah|aqidah|qur.?an|hadis|hadits|sejarah kebudayaan islam|\bski\b|katolik|kristen|hindu|buddha|khonghucu/.test(s)) {
          return RUMPUN_PROFILES.agama;
        }
        if (/matematika|aljabar|geometri|kalkulus|statistika/.test(s)) {
          return RUMPUN_PROFILES.matematika;
        }
        if (/bahasa|sastra|\bb\.?\s*ind|\bb\.?\s*ing|\benglish\b|literasi|\barab\b|mandarin|jepang|jerman|prancis/.test(s)) {
          return RUMPUN_PROFILES.bahasa;
        }
       if (/\bipa\b|fisika|kimia|biologi|sains|ilmu pengetahuan alam/.test(s)) {
          return RUMPUN_PROFILES.sains;
        }
        if (/\bips\b|ekonomi|sosiologi|geografi|sejarah|antropologi|akuntansi|ilmu pengetahuan sosial/.test(s)) {
          return RUMPUN_PROFILES.sosial;
        }
        if (/pancasila|ppkn|\bpkn\b|kewarganegaraan/.test(s)) {
          return RUMPUN_PROFILES.ppkn;
        }
        if (/pjok|olahraga|jasmani|penjaskes/.test(s)) {
          return RUMPUN_PROFILES.pjok;
        }
        if (/\bseni\b|prakarya|kewirausahaan|\bmusik\b|\btari\b|\brupa\b|\bteater\b|\bkriya\b/.test(s)) {
          return RUMPUN_PROFILES.seni;
        }
        if (/informatika|\btik\b|koding|coding|komputer|pemrograman|kecerdasan artifisial|\btjkt\b|\btkj\b|\brpl\b|\bdkv\b/.test(s)) {
          return RUMPUN_PROFILES.informatika;
        }
        return RUMPUN_PROFILES.umum;
      }

      function todayPlaceDate() {
        const s = window.AppAuth?.school || {};
        const d = new Date();
        const city = (s.kabupaten_kota || 'Sinjai').replace(/^(kabupaten|kota)\s+/i, '').trim() || 'Sinjai';
        return `${city}, ${d.getDate()} ${MONTH_ID[d.getMonth()]} ${d.getFullYear()}`;
      }

      function normalizeJenisNipGuru(val) {
        const v = String(val || '').trim().toUpperCase();
        return ['NIP', 'NIPPPK', 'NUPTK'].includes(v) ? v : 'NIP';
      }  

      function createEmptyForm() {
        const s = window.AppAuth?.school || {};
        const p = window.AppAuth?.profile || {};
        const jenjang = 'SMP';
const kelasDefault = 'Kelas 8';
const defaultDurasi = '2 × 40 menit';
const metodeDefaultUnit = 'Discovery Learning';
        const mapelDef = (p.mapel_default || 'Matematika').trim();
        const inList = MAPEL_LIST.includes(mapelDef);
          
        return {
          tahunAjaran: s.tahun_ajaran_aktif || '2026/2027',
          semester: Number(s.semester_aktif) === 2 ? 2 : 1,
          jenjang,
          kelasLabel: kelasDefault,
          mapelSelect: inList ? mapelDef : 'LAINNYA',
          mapelManual: inList ? '' : mapelDef,
          judulMateri: '',
          capaianPembelajaran: '',
          cpMeta: { source: '', regulasi: '', elemenAktif: [], ids: [] },
          atpMeta: {
            namaFile: '',
            gunakanDalamAi: true,
            selectedUnit: null,
            rawExcerpt: '',
          },
          landasanRegulasi: 'BSKAP Nomor 46 Tahun 2025 (Pedoman Penyusunan Perencanaan Pembelajaran Mendalam, Capaian Pembelajaran, & Karakter Lulusan)',
          tempatTanggal: todayPlaceDate(),
            jenisNipGuru: normalizeJenisNipGuru(p.jenis_nip),
          tujuanPembelajaran: '',
          dimensiProfilLulusan: [...DEFAULT_DIMENSI],
          penonjolanKarakter: '',
          ekspektasi: 'Peserta didik menunjukkan pemahaman mendalam, kemandirian dalam bernalar kritis, serta mampu mengomunikasikan solusi pemecahan masalah secara kolaboratif dengan penuh percaya diri.',
          rhkId: RHK_DATA[0].id,
          indikatorKinerja: [RHK_DATA[0].indikator[0], RHK_DATA[0].indikator[1]],
          ukuranKertas: 'A4',
          warnaUtama: '#065f46',
          warnaAksen: '#1d4ed8',
          warnaGelap: '#0b162c',
    
          targetKognitif: 'C3-C5',
          kedalamanOutput: 'lengkap',
          gayaAsesmen: 'diagnostik_formatif_sumatif',
          konteksLokal: '',
          instruksiKhusus: '',
          defaultDurasi,
metodeDefaultUnit,
metodeCadanganUnit: '',
metodeKetigaUnit: '',
// ...
pertemuan: [
  { no: 1, durasi: defaultDurasi, metode: metodeDefaultUnit, overrideMetode: false, alasanOverride: '', subMateri: '', kebiasaanHebat: '', iceBreaking: '', isAi: false },
  { no: 2, durasi: defaultDurasi, metode: metodeDefaultUnit, overrideMetode: false, alasanOverride: '', subMateri: '', kebiasaanHebat: '', iceBreaking: '', isAi: false },
],
          desainPembelajaran: {
            lintasDisiplin: '',
            kemitraan: '',
            lingkungan: '',
            pemanfaatanDigital: '',
            literasi: '',
            numerasi: '',
          },
          mediaAlatSumber: {
            media: 'Slide visual, lembar aktivitas/LKPD kontekstual, papan tulis',
            alatBahan: 'Spidol, penggaris/alat peraga relevan, gawai guru (opsional)',
            sumberBelajar: 'Buku Siswa & Buku Panduan Guru Kemendikdasmen, fenomena kehidupan sekitar',
          },
          diferensiasi: { konten: '', proses: '', produk: '', remedial: '', pengayaan: '' },
          rubrikKktp: [],
          bankSoalAsesmen: [],
          lkpd: [],
          glosarium: [],
          aiMeta: { aktif: false, sumber: '', model: '', diperbaruiPada: '' },
        };
      }

      function getActiveMapel() {
        return state.form.mapelSelect === 'LAINNYA'
          ? (state.form.mapelManual.trim() || 'Mata Pelajaran')
          : state.form.mapelSelect;
      }
function normalizeMapelMatchKey(name) {
        return String(name || '')
          .toLowerCase()
          .replace(/\([^)]*\)/g, ' ')
          .replace(/&/g, ' dan ')
          .replace(/[^a-z0-9]+/g, ' ')
          .trim();
      }

      function getSchoolIdForCp() {
        return window.AppAuth?.school?.id || window.AppAuth?.profile?.school_id || null;
      }

      async function fetchCpRowsForFase(jenjang, fase, forceRefresh = false) {
        const cacheKey = `${jenjang}|${fase}`;
        if (!forceRefresh && cpFaseCache.has(cacheKey)) {
          return cpFaseCache.get(cacheKey);
        }
        if (!window.sb) throw new Error('Koneksi Supabase belum siap.');

        const { data, error } = await window.sb
          .from('cp_referensi')
          .select('id, school_id, regulasi, jenjang, fase, mapel, elemen, kode_cp, deskripsi_cp, urutan')
          .eq('jenjang', jenjang)
          .eq('fase', fase)
          .eq('is_active', true)
          .order('urutan', { ascending: true })
          .order('elemen', { ascending: true });

        if (error) throw error;

        // Jika ada versi khusus sekolah (muatan lokal/override), prioritaskan dibanding master nasional
        const activeSchoolId = getSchoolIdForCp();
        const merged = new Map();
        for (const r of (data || [])) {
          if (r.school_id && (!activeSchoolId || r.school_id !== activeSchoolId)) continue;
          const k = `${String(r.mapel || '').trim().toLowerCase()}|${String(r.elemen || '').trim().toLowerCase()}`;
          if (!merged.has(k) || r.school_id) merged.set(k, r);
        }
        const cleanRows = [...merged.values()].sort(
          (a, b) => (a.urutan || 0) - (b.urutan || 0) || String(a.elemen || '').localeCompare(String(b.elemen || ''))
        );
        cpFaseCache.set(cacheKey, cleanRows);
        return cleanRows;
      }

      function formatCpText(rows) {
        if (!rows.length) return '';
        const fase = getFaseLetter(state.form.kelasLabel);
        const regList = [...new Set(rows.map((r) => String(r.regulasi || 'BSKAP 46/2025').trim()).filter(Boolean))];
        const header = `[${regList.join(' / ')} · Fase ${fase}]`;
        const lines = rows.map((r) => {
          const kode = r.kode_cp ? ` (${r.kode_cp})` : '';
          return `• ${r.elemen}${kode}: ${String(r.deskripsi_cp || '').trim()}`;
        });
        return `${header}\n${lines.join('\n')}`;
      }

      function updateAiCpBanner() {
        const banner = document.getElementById('aiCpBanner');
        if (!banner) return;
        const cpText = state.form.capaianPembelajaran.trim();
        const mapel = getActiveMapel();
        const fase = getFaseLetter(state.form.kelasLabel);
        if (cpText) {
          banner.className = 'cp-ai-banner is-ok';
          const elList = state.form.cpMeta?.elemenAktif || [];
          banner.textContent = elList.length
            ? `CP Aktif: ${mapel} Fase ${fase} (${elList.join(', ')}) — AI akan menurunkan TP, materi, LKPD, soal & KKTP sesuai CP ini.`
            : `CP Manual Aktif: ${mapel} Fase ${fase} — AI akan mengacu pada teks CP yang tertulis di Tab 1.`;
        } else {
          banner.className = 'cp-ai-banner is-empty';
          banner.textContent = `CP belum aktif untuk ${mapel} Fase ${fase} — AI menyusun RPM berdasarkan Judul Materi & Panduan Rumpun.`;
        }
      }

      function renderCpPanel() {
        const badge = document.getElementById('cpStatusBadge');
        const mount = document.getElementById('cpElemenMount');
        const note = document.getElementById('cpHelperNote');
        if (!badge || !mount || !note) return;

        const locked = isLocked();
        const clsMap = {
          ok: 'is-ok',
          loading: 'is-loading',
          empty: 'is-empty',
          error: 'is-err',
          idle: 'is-empty',
        };
        badge.className = `cp-status ${clsMap[state.cpStatus] || 'is-empty'}`;
        badge.textContent = state.cpMessage || 'CP: Siap memuat dari Supabase';

        if (state.cpOptions.length) {
          mount.classList.remove('hidden');
          mount.innerHTML = state.cpOptions.map((r) => {
            const checked = state.selectedCpIds.includes(r.id);
            return `
              <label class="cp-elemen-chip ${checked ? 'is-checked' : ''}" title="${esc(r.deskripsi_cp || '')}">
                <input type="checkbox" class="cb-cp-elemen" value="${esc(r.id)}" ${checked ? 'checked' : ''} ${locked ? 'disabled' : ''}>
                <span>${esc(r.elemen)}</span>
              </label>`;
          }).join('');
          note.textContent = state.cpOptions.length > 1
            ? `Tersedia ${state.cpOptions.length} elemen (semua aktif otomatis). Hilangkan centang elemen yang tidak relevan dengan materi pokok agar AI lebih fokus.`
            : `1 elemen CP terhubung otomatis. Anda tetap bisa mengedit teks CP di bawah jika diperlukan.`;
        } else {
          mount.classList.add('hidden');
          mount.innerHTML = '';
          note.textContent = state.cpStatus === 'error'
            ? 'Pastikan tabel cp_referensi & kebijakan RLS SELECT sudah dibuat di Supabase. Anda tetap bisa menempelkan CP secara manual.'
            : 'Belum ada baris CP yang cocok di tabel cp_referensi. Tambahkan di Supabase atau ketik/tempel CP secara manual di bawah.';
        }

        const selAllBtn = document.getElementById('cpSelectAllBtn');
        const applyBtn = document.getElementById('cpApplyAutoBtn');
        const reloadBtn = document.getElementById('cpReloadBtn');
        if (selAllBtn) selAllBtn.disabled = locked || !state.cpOptions.length;
        if (applyBtn) applyBtn.disabled = locked || !state.cpOptions.length;
        if (reloadBtn) reloadBtn.disabled = locked;

        updateAiCpBanner();
      }

      function applySelectedCpToForm({ skipDirty = false } = {}) {
        const chosen = state.cpOptions.filter((r) => state.selectedCpIds.includes(r.id));
        if (!chosen.length) {
          state.form.capaianPembelajaran = '';
          state.form.cpMeta = { source: '', regulasi: '', elemenAktif: [], ids: [] };
          state.cpAutoFilled = false;
        } else {
          state.form.capaianPembelajaran = formatCpText(chosen);
          state.form.cpMeta = {
            source: 'supabase_cp_referensi',
            regulasi: [...new Set(chosen.map((r) => r.regulasi || 'BSKAP 46/2025'))].join(' / '),
            elemenAktif: chosen.map((r) => r.elemen),
            ids: chosen.map((r) => r.id),
          };
          state.cpAutoFilled = true;
        }
        const cpEl = document.getElementById('inCp');
        if (cpEl) cpEl.value = state.form.capaianPembelajaran;
        renderCpPanel();
        if (!skipDirty) markDirty();
        schedulePreview();
      }

      async function loadAndSyncCp({ autoApply = true, forceRefresh = false, silent = false, skipDirty = false } = {}) {
        const seq = ++cpReqSeq;
        const canAuto = autoApply && !isLocked();
        const jenjang = state.form.jenjang;
        const fase = getFaseLetter(state.form.kelasLabel);
        const isBlankManual = state.form.mapelSelect === 'LAINNYA' && !state.form.mapelManual.trim();

        if (isBlankManual) {
          state.cpOptions = [];
          state.selectedCpIds = [];
          state.cpStatus = 'empty';
          state.cpMessage = 'Tulis nama mata pelajaran kustom terlebih dahulu';
          if (canAuto && state.cpAutoFilled) {
            state.form.capaianPembelajaran = '';
            state.form.cpMeta = { source: '', regulasi: '', elemenAktif: [], ids: [] };
            state.cpAutoFilled = false;
            document.getElementById('inCp').value = '';
            if (!skipDirty) markDirty();
            schedulePreview();
          }
          renderCpPanel();
          return;
        }

        const mapel = getActiveMapel();
        state.cpStatus = 'loading';
        state.cpMessage = `Memuat CP ${mapel} (Fase ${fase})...`;
        renderCpPanel();

        try {
          const faseRows = await fetchCpRowsForFase(jenjang, fase, forceRefresh);
          if (seq !== cpReqSeq) return; // abaikan respons lama jika guru cepat mengganti mapel

          const targetLower = mapel.trim().toLowerCase();
          let matched = faseRows.filter((r) => String(r.mapel || '').trim().toLowerCase() === targetLower);
          if (!matched.length) {
            const targetKey = normalizeMapelMatchKey(mapel);
            matched = faseRows.filter((r) => normalizeMapelMatchKey(r.mapel) === targetKey);
          }

          state.cpOptions = matched;

          if (matched.length) {
            if (canAuto) {
              state.selectedCpIds = matched.map((r) => r.id);
              state.cpStatus = 'ok';
              state.cpMessage = `CP Aktif: ${mapel} · Fase ${fase} (${matched.length} elemen)`;
              applySelectedCpToForm({ skipDirty });
              if (!silent) {
                window.AppSuite.toast(`CP ${mapel} (Fase ${fase}) otomatis aktif (${matched.length} elemen).`, 'success');
              }
            } else {
              // Pertahankan CP tersimpan saat membuka dokumen lama / berstatus Fix
              const savedIds = Array.isArray(state.form.cpMeta?.ids) ? state.form.cpMeta.ids : [];
              const savedEls = Array.isArray(state.form.cpMeta?.elemenAktif) ? state.form.cpMeta.elemenAktif : [];
              state.selectedCpIds = matched
                .filter((r) => savedIds.includes(r.id) || savedEls.includes(r.elemen))
                .map((r) => r.id);
              state.cpStatus = 'ok';
              state.cpMessage = `DB tersedia: ${matched.length} elemen (${mapel} · Fase ${fase})`;
              renderCpPanel();
            }
          } else {
            state.selectedCpIds = [];
            state.cpStatus = 'empty';
            state.cpMessage = `CP ${mapel} (Fase ${fase}) belum tersedia di cp_referensi`;
            if (canAuto && state.cpAutoFilled) {
              state.form.capaianPembelajaran = '';
              state.form.cpMeta = { source: '', regulasi: '', elemenAktif: [], ids: [] };
              state.cpAutoFilled = false;
              document.getElementById('inCp').value = '';
              if (!skipDirty) markDirty();
              schedulePreview();
            }
            renderCpPanel();
            if (!silent && canAuto) {
              window.AppSuite.toast(`CP ${mapel} (Fase ${fase}) belum ada di database. Silakan isi manual bila perlu.`, 'info');
            }
          }
        } catch (err) {
          if (seq !== cpReqSeq) return;
          state.cpOptions = [];
          state.selectedCpIds = [];
          state.cpStatus = 'error';
          state.cpMessage = `Gagal memuat cp_referensi: ${err?.message || 'periksa tabel/RLS'}`;
          renderCpPanel();
        }
      }
// -----------------------------------------------------------
      // UPLOAD, EKSTRAKSI & PENYESUAIAN ATP
      // -----------------------------------------------------------
      function loadExternalScript(src) {
        if (externalScriptCache.has(src)) return externalScriptCache.get(src);
        const promise = new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = src;
          s.async = true;
          s.onload = () => resolve();
          s.onerror = () => {
            externalScriptCache.delete(src);
            reject(new Error(`Gagal memuat pustaka pembaca file (${src}). Periksa koneksi internet.`));
          };
          document.head.appendChild(s);
        });
        externalScriptCache.set(src, promise);
        return promise;
      }

      function normalizeAtpDurasi(raw, _jenjang, fallbackDurasi) {
  const s = String(raw || '').trim();
  const jpMenit = 40;
  const mult = s.match(/(\d+)\s*[×x*]\s*(\d+)/i);
  if (mult) return `${mult[1]} × ${mult[2]} menit`;
  const jp = s.match(/(\d+)\s*jp\b/i);
  if (jp) return `${Math.max(1, parseInt(jp[1], 10))} × ${jpMenit} menit`;
  const mnt = s.match(/(\d+)\s*(?:menit|mnt)\b/i);
  if (mnt) return `${Math.max(20, parseInt(mnt[1], 10))} menit`;
  return fallbackDurasi || `2 × ${jpMenit} menit`;
}

      function cleanExtractedText(text) {
        return String(text || '')
          .replace(/\r\n?/g, '\n')
          .replace(/[ \t]{2,}/g, ' ')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
      }

      function readFileAsBase64(file) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const res = String(reader.result || '');
            const idx = res.indexOf(',');
            resolve(idx >= 0 ? res.slice(idx + 1) : res);
          };
          reader.onerror = () => reject(new Error('Gagal mengonversi file PDF ke base64.'));
          reader.readAsDataURL(file);
        });
      }

      // Mengubah matriks 2D Excel/Word menjadi teks berlabel kolom (jauh lebih akurat dibaca AI)
      function formatMatrixAsStructuredText(rawMatrix, sectionTitle) {
        if (!Array.isArray(rawMatrix) || !rawMatrix.length) return '';
        const rows = rawMatrix
          .map((r) => r.map((c) => String(c || '').replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim()))
          .filter((r) => r.some(Boolean));
        if (!rows.length) return '';

        const maxCols = rows.reduce((m, r) => Math.max(m, r.length), 0);
        const keepCols = [];
        for (let c = 0; c < maxCols; c++) {
          if (rows.some((r) => r[c] && r[c].length > 0)) keepCols.push(c);
        }
        const compact = rows.map((r) => keepCols.map((c) => r[c] || ''));
        if (!keepCols.length) return '';

        const HEADER_RE = /\b(no|elemen|domain|capaian|cp|kode\s*tp|tujuan\s*pembelajaran|tp|atp|materi|lingkup|topik|bab|unit|modul|alokasi|waktu|jp|pertemuan|semester|smt|kelas|fase|profil|dimensi|dpl|p5|asesmen|penilaian|kktp|kata\s*kunci|pemantik|sumber|metode|model)\b/i;
        let headerIdx = -1;
        let bestScore = 0;
        const scanLimit = Math.min(12, compact.length);
        for (let i = 0; i < scanLimit; i++) {
          const nonEmpty = compact[i].filter(Boolean);
          if (nonEmpty.length < 3) continue;
          const shortHits = nonEmpty.filter((cell) => cell.length <= 75 && HEADER_RE.test(cell)).length;
          const avgLen = nonEmpty.reduce((a, b) => a + b.length, 0) / nonEmpty.length;
          const score = shortHits * 2 + (avgLen <= 40 ? 1 : 0);
          if (shortHits >= 2 && score > bestScore) {
            bestScore = score;
            headerIdx = i;
          }
        }

        const out = [];
        if (sectionTitle) out.push(`=== ${sectionTitle} ===`);

        if (headerIdx === -1) {
          compact.forEach((r) => {
            const vals = r.filter(Boolean);
            if (vals.length) out.push(vals.join(' | '));
          });
          return out.join('\n');
        }

        for (let i = 0; i < headerIdx; i++) {
          const vals = compact[i].filter(Boolean);
          if (vals.length) out.push(`[Info] ${vals.join(' — ')}`);
        }

        const headers = compact[headerIdx].map((h, idx) => h || `Kolom ${idx + 1}`);
        let dataStart = headerIdx + 1;
        // Gabungkan sub-header jika baris berikutnya memang baris judul kolom (bukan data TP/JP)
        if (dataStart < compact.length) {
          const nextRow = compact[dataStart];
          const nextNonEmpty = nextRow.filter(Boolean);
          const nextAllShort = nextNonEmpty.length > 0 && nextNonEmpty.every((v) => v.length <= 40);
          const looksLikeData = nextNonEmpty.some((v) => /\d+\s*jp|\b\d+\.\d+\b/i.test(v));
          const headerHasBlank = compact[headerIdx].some((v) => !v);
          const nextHits = nextNonEmpty.filter((v) => HEADER_RE.test(v)).length;
          if (nextAllShort && !looksLikeData && (headerHasBlank || nextHits >= 2)) {
            for (let c = 0; c < headers.length; c++) {
              if (nextRow[c]) {
                headers[c] = compact[headerIdx][c] ? `${compact[headerIdx][c]} / ${nextRow[c]}` : nextRow[c];
              }
            }
            dataStart++;
          }
        }
        out.push(`[Header Tabel] ${headers.join(' | ')}`);

        const lastLongByCol = {};
        let rowNo = 0;
        for (let i = dataStart; i < compact.length; i++) {
          const r = compact[i];
          const nonEmptyCount = r.filter(Boolean).length;
          if (!nonEmptyCount) continue;

          // Baris judul Bab/Semester yang membentang 1 kolom
          if (nonEmptyCount === 1) {
            const singleVal = r.find(Boolean);
            if (singleVal && singleVal.length <= 140) {
              out.push(`\n[Bagian/Judul] ${singleVal}`);
              continue;
            }
          }

          // Lewati header yang terulang di tengah tabel
          const sameAsHeader = r.filter((val, idx) => val && val.toLowerCase() === headers[idx].toLowerCase()).length;
          if (sameAsHeader >= Math.max(2, Math.floor(nonEmptyCount * 0.7))) continue;

          const pairs = [];
          for (let c = 0; c < r.length; c++) {
            let val = r[c];
            if (!val) continue;
            val = val.replace(/\s*\n\s*/g, '; ').trim();
            // Hemat token bila teks panjang (>120 kar, biasanya CP) berulang persis di baris berikutnya
            if (val.length > 120 && lastLongByCol[c] === val) {
              pairs.push(`[${headers[c]}: (sama seperti baris sebelumnya)]`);
            } else {
              if (val.length > 120) lastLongByCol[c] = val;
              pairs.push(`[${headers[c]}: ${val}]`);
            }
          }
          if (pairs.length) {
            rowNo++;
            out.push(`Baris ${rowNo}: ${pairs.join(' | ')}`);
          }
        }
        return out.join('\n');
      }

      async function readXlsxAtp(file) {
        await loadExternalScript('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js');
        if (!window.XLSX) throw new Error('Pustaka SheetJS (XLSX) tidak tersedia.');
        const buf = await file.arrayBuffer();
        const wb = window.XLSX.read(buf, { type: 'array' });
        const parts = [];
        wb.SheetNames.forEach((sheetName, sIdx) => {
          // Lewati sheet tersembunyi
          const sheetMeta = wb.Workbook?.Sheets?.[sIdx];
          if (sheetMeta && sheetMeta.Hidden) return;

          const ws = wb.Sheets[sheetName];
          const rows = window.XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
          if (!rows.length) return;

          // Perluas vertical merge agar Elemen/Bab/Semester tetap melekat pada tiap baris TP
          const merges = Array.isArray(ws['!merges']) ? ws['!merges'] : [];
          const maxRow = rows.length - 1;
          for (const m of merges) {
            const r0 = m.s.r, c0 = m.s.c;
            const r1 = Math.min(m.e.r, maxRow);
            const c1 = m.e.c;
            if (r0 > maxRow || r0 >= r1) continue;
            const anchor = rows[r0]?.[c0];
            const val = anchor == null ? '' : String(anchor).trim();
            if (!val) continue;
            if (c1 - c0 >= 4 && val.length <= 120 && r1 - r0 <= 1) continue;
            for (let r = r0 + 1; r <= r1; r++) {
              if (!rows[r]) rows[r] = [];
              if (!rows[r][c0] || !String(rows[r][c0]).trim()) {
                rows[r][c0] = val;
              }
            }
          }

          const formatted = formatMatrixAsStructuredText(rows, `Sheet: ${sheetName}`);
          if (formatted) parts.push(formatted);
        });
        return cleanExtractedText(parts.join('\n\n'));
      }

      function extractDomNodeText(node) {
        if (!node) return '';
        if (node.nodeType === 3) return node.nodeValue || '';
        if (node.nodeType !== 1) return '';
        const tag = node.tagName.toUpperCase();
        if (tag === 'BR') return '\n';
        let out = '';
        for (const child of node.childNodes) {
          out += extractDomNodeText(child);
        }
        if (/^(P|DIV|LI|TR|H[1-6])$/.test(tag)) {
          return (tag === 'LI' ? '- ' : '') + out.trim() + '\n';
        }
        return out;
      }

      function expandHtmlTableToMatrix(tableEl) {
        const directRows = [];
        for (const child of tableEl.children) {
          const tag = child.tagName.toUpperCase();
          if (tag === 'TR') directRows.push(child);
          else if (/^(THEAD|TBODY|TFOOT)$/.test(tag)) {
            for (const sub of child.children) {
              if (sub.tagName.toUpperCase() === 'TR') directRows.push(sub);
            }
          }
        }
        const grid = [];
        directRows.forEach((tr, rIdx) => {
          if (!grid[rIdx]) grid[rIdx] = [];
          let cIdx = 0;
          for (const cell of tr.children) {
            if (!/^(TD|TH)$/.test(cell.tagName.toUpperCase())) continue;
            while (grid[rIdx][cIdx] !== undefined) cIdx++;
            const text = extractDomNodeText(cell).replace(/\n{2,}/g, '\n').trim();
            const colspan = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1);
            const rowspan = Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10) || 1);
            for (let dr = 0; dr < rowspan; dr++) {
              const targetR = rIdx + dr;
              if (!grid[targetR]) grid[targetR] = [];
              for (let dc = 0; dc < colspan; dc++) {
                // Ulangi ke bawah untuk rowspan; colspan isi kolom pertama saja
                grid[targetR][cIdx + dc] = dc === 0 ? text : '';
              }
            }
            cIdx += colspan;
          }
        });
        return grid;
      }

      async function readDocxAtp(file) {
        await loadExternalScript('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js');
        if (!window.mammoth) throw new Error('Pustaka Mammoth (DOCX) tidak tersedia.');
        const buf = await file.arrayBuffer();
        const res = await window.mammoth.convertToHtml({ arrayBuffer: buf });
        const doc = new DOMParser().parseFromString(res.value || '', 'text/html');
        const blocks = [];
        let tableNo = 0;
        const walk = (node) => {
          for (const el of node.children) {
            const tag = el.tagName.toUpperCase();
            if (tag === 'TABLE') {
              tableNo++;
              const matrix = expandHtmlTableToMatrix(el);
              const formatted = formatMatrixAsStructuredText(matrix, `Tabel ${tableNo}`);
              if (formatted) blocks.push(formatted);
            } else if (/^(H[1-6]|P|LI)$/.test(tag)) {
              const t = extractDomNodeText(el).replace(/\s+/g, ' ').trim();
              if (t) blocks.push(t);
            } else {
              walk(el);
            }
          }
        };
        walk(doc.body);
        return cleanExtractedText(blocks.join('\n\n'));
      }

      async function readPdfAtp(file) {
        await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
        if (!window.pdfjsLib) throw new Error('Pustaka PDF.js tidak tersedia.');
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        const pageTexts = [];
        for (let p = 1; p <= pdf.numPages; p++) {
          const page = await pdf.getPage(p);
          const tc = await page.getTextContent({ includeMarkedContent: false });
          const items = tc.items
            .map((it) => ({
              str: String(it.str || ''),
              x: Number(it.transform?.[4] || 0),
              y: Number(it.transform?.[5] || 0),
              w: Number(it.width || 0),
              h: Math.max(6, Math.abs(Number(it.height || it.transform?.[3] || 10))),
            }))
            .filter((it) => it.str.trim().length > 0);
          if (!items.length) continue;

          const hs = items.map((i) => i.h).sort((a, b) => a - b);
          const medH = hs[Math.floor(hs.length / 2)] || 10;
          const yTol = Math.max(3, medH * 0.48);

          const rowBuckets = [];
          for (const it of items) {
            let bucket = rowBuckets.find((b) => Math.abs(b.y - it.y) <= yTol);
            if (!bucket) {
              bucket = { y: it.y, items: [] };
              rowBuckets.push(bucket);
            }
            bucket.items.push(it);
          }
          rowBuckets.sort((a, b) => b.y - a.y);

          // Pisahkan dengan " | " HANYA bila jarak horizontal antar kata cukup lebar (batas kolom)
          const colGapThreshold = Math.max(12, medH * 1.45);
          const lines = rowBuckets.map((b) => {
            b.items.sort((a, c) => a.x - c.x);
            let line = '';
            let prevEnd = null;
            for (const it of b.items) {
              const txt = it.str.replace(/\s+/g, ' ').trim();
              if (!txt) continue;
              if (prevEnd === null) {
                line = txt;
              } else {
                const gap = it.x - prevEnd;
                line += gap > colGapThreshold ? ` | ${txt}` : ` ${txt}`;
              }
              prevEnd = it.x + (it.w > 0 ? it.w : txt.length * medH * 0.45);
            }
            return line.trim();
          }).filter(Boolean);

          if (lines.length) pageTexts.push(`--- Halaman ${p} ---\n${lines.join('\n')}`);
        }
        return cleanExtractedText(pageTexts.join('\n\n'));
      }

      function splitAtpTextIntoChunks(rawText, maxChars = MAX_ATP_CHUNK_CHARS) {
        const text = String(rawText || '').trim();
        if (text.length <= maxChars) return [text];

        const lines = text.split('\n');
        const chunks = [];
        let cur = [];
        let curLen = 0;
        let lastHeaderLine = '';

        for (const line of lines) {
          if (line.startsWith('[Header Tabel]')) lastHeaderLine = line;
          const lineLen = line.length + 1;
          const isBoundary = /^(=== Sheet:|=== Tabel|--- Halaman)/.test(line);
          if (cur.length && (curLen + lineLen > maxChars || (isBoundary && curLen > maxChars * 0.55))) {
            chunks.push(cur.join('\n'));
            cur = [];
            curLen = 0;
            if (!line.startsWith('[Header Tabel]') && lastHeaderLine && !isBoundary) {
              cur.push(lastHeaderLine);
              curLen += lastHeaderLine.length + 1;
            }
          }
          cur.push(line);
          curLen += lineLen;
          if (chunks.length >= MAX_ATP_CHUNKS - 1 && curLen >= maxChars) break;
        }
        if (cur.length) chunks.push(cur.join('\n'));
        return chunks.slice(0, MAX_ATP_CHUNKS);
      }

      function updateAtpCharInfo() {
        const info = document.getElementById('atpCharInfo');
        if (!info) return;
        const len = (state.atpRawText || '').length;
        const hasPdf = Boolean(state.atpPdfBase64);
        const chunks = len > MAX_ATP_CHUNK_CHARS ? splitAtpTextIntoChunks(state.atpRawText).length : 1;
        state.atpTruncated = !hasPdf && len > MAX_ATP_CHUNK_CHARS * MAX_ATP_CHUNKS;
        if (hasPdf) {
          info.textContent = len
            ? `${len.toLocaleString('id-ID')} karakter · Mode PDF Visual siap`
            : 'Mode PDF Visual siap (AI baca halaman langsung)';
        } else {
          info.textContent = len
            ? `${len.toLocaleString('id-ID')} karakter${chunks > 1 ? ` (dipecah ${chunks} bagian)` : ''}`
            : '0 karakter';
        }
      }

      function buildAtpParsePrompt(rawText, chunkInfo = null) {
        const f = state.form;
        const useVisual = chunkInfo?.visualOnly;
        const headerPart = [
          `Konteks form saat ini: ${f.jenjang} / ${f.kelasLabel} / Fase ${getFaseLetter(f.kelasLabel)} / Mapel ${getActiveMapel()}.`,
          chunkInfo && chunkInfo.total > 1 ? `Catatan: Ini adalah bagian ${chunkInfo.index + 1} dari ${chunkInfo.total} dari satu dokumen ATP lengkap. Ekstrak seluruh bab/unit yang muncul di bagian ini.` : '',
          useVisual
            ? 'TUGAS: Baca seluruh halaman PDF ATP yang dilampirkan secara visual (termasuk tabel landscape, sel merge, dan hasil scan), lalu ekstrak menjadi daftar unit/bab materi pokok yang berurutan.'
            : 'TUGAS: Baca data ATP/Silabus guru di bawah ini dengan sangat teliti (baris sudah berlabel nama kolom), lalu ekstrak menjadi daftar unit/bab materi pokok yang berurutan.',
          'Aturan akurasi & pembagian materi:',
          '- Pertahankan redaksi asli Tujuan Pembelajaran (TP), Kode TP, Elemen, dan Alokasi JP guru. Jangan mengarang TP baru.',
          '- Jika dokumen hanya memuat 1 bab, buat 1 item di "units". Jika memuat Semester 1 dan Semester 2, pisahkan dan isi field "semester" ("1" atau "2").',
          '- Bila JP ditulis per TP (bukan per Bab), jumlahkan total JP semua TP dalam bab tersebut (contoh: "8 JP").',
          '- Estimasi "estimasiPertemuan": jika tidak tertulis jelas, bagi total JP dengan 2 (mis. 8 JP → 4 pertemuan). Isi "durasiPertemuan" dengan "2 × 40 menit" (standar SMP) kecuali dokumen menuliskan lain.',
          '- Jika pada ATP dan CP tidak tertulis jumlah JP, maka estimasi banyaknya "submateri" dan bagi menjadi beberapa pertemuan yang masuk akal untuk waktu yang disediakan .',
            '- ATURAN WAJIB "subMateri": Pecah menjadi tepat sejumlah "estimasiPertemuan" dengan alur bertahap (scaffolding): pertemuan awal fokus konsep dasar & pemantik, pertemuan tengah eksplorasi/latihan/diskusi, pertemuan akhir penerapan/proyek & refleksi/asesmen.',
           '- Jangan memaksakan 1 TP kompleks ke 1 pertemuan (pecah ke beberapa pertemuan), dan gabungkan TP ringan/terkait dalam 1 pertemuan agar alokasi JP proporsional.',
            '- Jangan memaksakan pembagian materi dengan scaffolding harus sama antara pertemuan awal, tengah dan akhir.',
          '- Dilarang keluar dari Materi Pokok yang dituliskan.',
            '- Sesuaikan materi dan submateri dengan tingkatan kelas siswa. Dilarang memberikan submateri yang lebih kompleks dari yang seharusnya. Gunakan submateri standar, jangan libatkan materi atau submateri OSN ',
            '- Dilarang mengulang sub-materi antar-pertemuan dalam satu bab. Jumlah item pada array "subMateri" wajib sama dengan "estimasiPertemuan".',
          '',
          'Balas HANYA JSON valid dengan struktur:',
          `{
  "mapel": "nama mapel di ATP atau kosong",
  "fase": "D",
  "kelas": "mis. Kelas 7 atau kosong",
  "capaianPembelajaran": "CP umum di ATP jika ada, atau kosong",
  "units": [
    {
      "judulMateri": "Nama Bab / Materi Pokok",
      "semester": "1 atau 2 atau kosong",
      "elemen": "Nama Elemen/Domain jika tercantum",
      "kodeTp": "mis. 7.1 - 7.3 jika ada",
      "capaianPembelajaran": "CP khusus unit ini jika ada",
      "tujuanPembelajaran": ["Redaksi asli TP 1...", "Redaksi asli TP 2..."],
      "alokasiJp": "mis. 8 JP",
      "estimasiPertemuan": 4,
      "durasiPertemuan": "2 × 40 menit",
      "subMateri": ["Sub-materi P1: konsep dasar & pemantik", "Sub-materi P2: eksplorasi/latihan", "Sub-materi P3: penerapan/proyek", "Sub-materi P4: refleksi & asesmen"],
      "asesmenRencana": "rencana asesmen/KKTP di ATP jika ada",
      "kataKunci": "kata kunci / istilah penting jika ada",
      "sumberBelajar": "buku/media/sumber di ATP jika ada",
      "catatan": "profil lulusan / pertanyaan pemantik / catatan penting ATP jika ada"
    }
  ]
}`,
        ].filter(Boolean).join('\n');

        if (useVisual) return headerPart;
        return `${headerPart}\n\n=== DATA ATP GURU ===\n${String(rawText || '').trim()}`;
      }

      function normalizeParsedAtp(data) {
        if (!data || typeof data !== 'object') return { ok: false, error: 'JSON hasil ekstraksi kosong.' };
        const rawUnits = Array.isArray(data.units) ? data.units
          : Array.isArray(data.daftarMateri) ? data.daftarMateri
            : Array.isArray(data.bab) ? data.bab : [];
        if (!rawUnits.length) {
          return { ok: false, error: 'JSON valid, tetapi daftar "units" (bab/materi) kosong.' };
        }
        const f = state.form;
        const cleanList = (arr) => Array.isArray(arr)
          ? arr.map((x) => String(x || '').replace(/^\s*(?:\d+[\.\)]|[-•*])\s*/, '').trim()).filter(Boolean)
          : (typeof arr === 'string' && arr.trim() ? arr.split(/\r?\n/).map((x) => x.replace(/^\s*(?:\d+[\.\)]|[-•*])\s*/, '').trim()).filter(Boolean) : []);

        const units = rawUnits.map((u, idx) => {
          const tps = cleanList(u.tujuanPembelajaran || u.tp);
          const subs = cleanList(u.subMateri || u.topik || u.pertemuan);
          const alokasiJp = String(u.alokasiJp || u.jp || '').trim();
          const jpMatch = alokasiJp.match(/(\d+)\s*jp/i);
          const jpFallbackPert = jpMatch ? Math.max(1, Math.round(parseInt(jpMatch[1], 10) / 2)) : 0;
          const rawCount = parseInt(u.estimasiPertemuan || u.jumlahPertemuan, 10);
          const est = Number.isFinite(rawCount) && rawCount >= 1
            ? Math.min(36, rawCount)
            : Math.min(36, Math.max(1, jpFallbackPert || subs.length || (tps.length ? Math.min(tps.length, 6) : 2)));
          return {
            id: `atp_u_${idx + 1}`,
            judulMateri: String(u.judulMateri || u.materiPokok || u.judul || `Bab ${idx + 1}`).trim(),
            semester: String(u.semester || '').replace(/[^12]/g, ''),
            elemen: String(u.elemen || u.domain || '').trim(),
            kodeTp: String(u.kodeTp || '').trim(),
            capaianPembelajaran: String(u.capaianPembelajaran || u.cp || '').trim(),
            tujuanPembelajaran: tps,
            alokasiJp,
            estimasiPertemuan: est,
            durasiPertemuan: normalizeAtpDurasi(u.durasiPertemuan || u.durasi, f.jenjang, f.defaultDurasi),
            subMateri: subs,
            asesmenRencana: String(u.asesmenRencana || u.asesmen || '').trim(),
            kataKunci: String(u.kataKunci || '').trim(),
            sumberBelajar: String(u.sumberBelajar || '').trim(),
            catatan: String(u.catatan || '').trim(),
          };
        }).filter((u) => u.judulMateri);

        if (!units.length) return { ok: false, error: 'Tidak ada bab yang dapat dibaca dari JSON.' };
        return {
          ok: true,
          detected: {
            mapel: String(data.mapel || '').trim(),
            fase: String(data.fase || '').trim(),
            kelas: String(data.kelas || '').trim(),
            cp: String(data.capaianPembelajaran || data.cp || '').trim(),
            catatan: String(data.catatan || '').trim(),
          },
          units,
        };
      }

      function mergeParsedAtpResults(results) {
        const merged = { mapel: '', fase: '', kelas: '', capaianPembelajaran: '', units: [] };
        const mapByKey = new Map();
        const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const dedupePush = (target, items) => {
          const seen = new Set(target.map(norm));
          for (const it of items) {
            const k = norm(it);
            if (k && !seen.has(k)) {
              target.push(it);
              seen.add(k);
            }
          }
        };

        for (const r of results) {
          if (!merged.mapel && r.detected.mapel) merged.mapel = r.detected.mapel;
          if (!merged.fase && r.detected.fase) merged.fase = r.detected.fase;
          if (!merged.kelas && r.detected.kelas) merged.kelas = r.detected.kelas;
          if (!merged.capaianPembelajaran && r.detected.cp) merged.capaianPembelajaran = r.detected.cp;
          for (const u of r.units) {
            const key = `${u.semester || 'x'}|${norm(u.judulMateri)}`;
            if (!mapByKey.has(key)) {
              const copy = { ...u, tujuanPembelajaran: [...u.tujuanPembelajaran], subMateri: [...u.subMateri] };
              mapByKey.set(key, copy);
              merged.units.push(copy);
            } else {
              const ex = mapByKey.get(key);
              dedupePush(ex.tujuanPembelajaran, u.tujuanPembelajaran);
              dedupePush(ex.subMateri, u.subMateri);
              if (!ex.elemen && u.elemen) ex.elemen = u.elemen;
              if (!ex.kodeTp && u.kodeTp) ex.kodeTp = u.kodeTp;
              if (!ex.alokasiJp && u.alokasiJp) ex.alokasiJp = u.alokasiJp;
              if (!ex.asesmenRencana && u.asesmenRencana) ex.asesmenRencana = u.asesmenRencana;
              if (!ex.sumberBelajar && u.sumberBelajar) ex.sumberBelajar = u.sumberBelajar;
              ex.estimasiPertemuan = Math.max(ex.estimasiPertemuan, u.estimasiPertemuan, ex.subMateri.length);
            }
          }
        }
        return merged;
      }

      async function callAtpParseEndpoint(promptText, useInlinePdf) {
        if (state.aiMode === 'server') {
          const endpoint = (state.serverUrl || '/api/generate-rpm').trim();
          const headers = { 'Content-Type': 'application/json' };
          const accessToken = window.AppAuth?.session?.access_token;
          if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
          const payload = {
            task: 'parse_atp',
            temperature: 0.1,
            model: state.serverModel || undefined,
            systemPrompt: ATP_PARSE_SYSTEM_PROMPT,
            prompt: promptText,
          };
          if (useInlinePdf && state.atpPdfBase64) {
            payload.pdfBase64 = state.atpPdfBase64;
            payload.pdfMime = state.atpPdfMime || 'application/pdf';
          }
          const resp = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(payload) });
          const text = await resp.text();
          let parsedResp = null;
          try { parsedResp = JSON.parse(text); } catch {}
          if (!resp.ok) throw new Error(parsedResp?.error || `Server mengembalikan status HTTP ${resp.status}.`);
          return {
            data: parsedResp?.data || parsedResp,
            sourceLabel: parsedResp?.usedInlinePdf ? `Server (PDF Visual) · ${parsedResp.model || ''}` : `Server · ${parsedResp?.model || 'Proxy'}`,
          };
        }

        const model = getDirectModelName();
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(state.directApiKey.trim())}`;
        const parts = [];
        if (useInlinePdf && state.atpPdfBase64) {
          parts.push({ inlineData: { mimeType: state.atpPdfMime || 'application/pdf', data: state.atpPdfBase64 } });
        }
        parts.push({ text: promptText });
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: ATP_PARSE_SYSTEM_PROMPT }] },
            contents: [{ role: 'user', parts }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.1,
              maxOutputTokens: 16384,
            },
          }),
        });
        const json = await resp.json().catch(() => null);
        if (!resp.ok) throw new Error(json?.error?.message || `Gemini API menolak permintaan (HTTP ${resp.status}).`);
        const rawReply = (json?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('\n');
        const parsed = extractJsonSafely(rawReply);
        if (!parsed.ok) throw new Error(parsed.error);
        return {
          data: parsed.data,
          sourceLabel: useInlinePdf ? `Gemini (PDF Visual) · ${model}` : `Gemini · ${model}`,
        };
      }

      async function runAtpParseAi() {
        if (isLocked() || state.atpParsing) return;
        const raw = (state.atpRawText || '').trim();
        const hasPdf = Boolean(state.atpPdfBase64 && (state.atpFileName || '').toLowerCase().endsWith('.pdf'));

        if (!hasPdf && raw.length < 30) {
          setAtpParseStatus('error', 'Unggah file ATP atau tempel teks ATP minimal beberapa baris terlebih dahulu.');
          return;
        }
        if (state.aiMode === 'manual') {
          if (raw.length < 30) {
            setAtpParseStatus('error', 'Mode Manual membutuhkan teks yang terbaca. Untuk PDF scan, pakai mode API Gemini Langsung atau tempel teks OCR.');
            return;
          }
          document.getElementById('atpManualPromptArea').value = buildAtpParsePrompt(raw.slice(0, MAX_ATP_CHUNK_CHARS));
          document.getElementById('atpManualWrap').classList.remove('hidden');
          setAtpParseStatus('success', 'Mode Manual: salin prompt di bawah, jalankan di AI pilihan Anda, lalu tempel JSON hasilnya.');
          return;
        }
        if (state.aiMode === 'direct' && !state.directApiKey.trim()) {
          switchEdTab('ai');
          setAtpParseStatus('error', 'Masukkan Gemini API Key di Tab 3 (mode API Gemini Langsung) atau gunakan Proxy Server / Manual.');
          return;
        }

        state.atpParsing = true;
        renderAtpPanel();
        try {
          // Jalur 1: PDF asli dibaca visual langsung oleh Gemini (terbaik untuk tabel landscape & scan)
          if (hasPdf) {
            setAtpParseStatus('loading', 'AI sedang membaca halaman PDF secara visual (tabel, sel gabungan & alokasi JP)...');
            try {
              const visualPrompt = state.aiMode === 'server' && raw.length >= 40
                ? buildAtpParsePrompt(raw.slice(0, MAX_ATP_CHUNK_CHARS), null)
                : buildAtpParsePrompt('', { visualOnly: true });
              const res = await callAtpParseEndpoint(visualPrompt, true);
              applyParsedAtpPayload(res.data, res.sourceLabel);
              return;
            } catch (pdfErr) {
              if (raw.length < 40) throw pdfErr;
              // Fallback otomatis ke teks ekstrak jika endpoint/model menolak PDF inlineData
            }
          }

          // Jalur 2: Teks terstruktur Excel/Word/CSV/TXT/PDF dengan auto-chunking bila panjang
          const chunks = splitAtpTextIntoChunks(raw, MAX_ATP_CHUNK_CHARS);
          const partialResults = [];
          let lastSource = '';
          for (let i = 0; i < chunks.length; i++) {
            setAtpParseStatus(
              'loading',
              chunks.length > 1
                ? `AI menganalisis ATP bagian ${i + 1} dari ${chunks.length}...`
                : 'AI sedang memetakan struktur bab, kode TP, elemen, dan alokasi pertemuan...'
            );
            const prompt = buildAtpParsePrompt(chunks[i], { index: i, total: chunks.length });
            const res = await callAtpParseEndpoint(prompt, false);
            lastSource = chunks.length > 1 ? `${res.sourceLabel} (${chunks.length} bagian)` : res.sourceLabel;
            const norm = normalizeParsedAtp(res.data);
            if (!norm.ok) {
              if (chunks.length === 1) throw new Error(norm.error);
              continue;
            }
            partialResults.push(norm);
          }
          if (!partialResults.length) throw new Error('Tidak ada bab/unit yang berhasil dipetakan dari ATP.');
          const finalPayload = partialResults.length === 1 ? {
            mapel: partialResults[0].detected.mapel,
            fase: partialResults[0].detected.fase,
            kelas: partialResults[0].detected.kelas,
            capaianPembelajaran: partialResults[0].detected.cp,
            units: partialResults[0].units,
          } : mergeParsedAtpResults(partialResults);
          applyParsedAtpPayload(finalPayload, lastSource);
        } catch (err) {
          state.atpStatus = 'error';
          state.atpMessage = 'ATP: Gagal analisis';
          setAtpParseStatus('error', err?.message || 'Gagal menganalisis ATP dengan AI.');
        } finally {
          state.atpParsing = false;
          renderAtpPanel();
        }
      }

       async function extractTextFromAtpFile(file) {
        const ext = String(file.name || '').split('.').pop().toLowerCase();
        if (ext === 'xlsx' || ext === 'xls') return readXlsxAtp(file);
        if (ext === 'docx') return readDocxAtp(file);
        if (ext === 'pdf') return readPdfAtp(file);
        if (ext === 'txt' || ext === 'csv' || ext === 'md') {
          return cleanExtractedText(await file.text());
        }
        if (ext === 'doc') {
          throw new Error('Format .doc (Word lama) tidak didukung langsung di browser. Simpan ulang sebagai .docx/.pdf atau salin teks ATP.');
        }
        throw new Error(`Format file ".${ext || 'tidak dikenal'}" tidak didukung. Gunakan .xlsx, .xls, .docx, .pdf, .csv, atau .txt.`);
      }

      function setAtpParseStatus(kind, message) {
        const el = document.getElementById('atpParseStatus');
        if (!el) return;
        if (!message) {
          el.innerHTML = '';
          return;
        }
        el.innerHTML = `
          <div class="ai-status ${kind || 'loading'}">
            ${kind === 'loading' ? '<span class="spinner"></span>' : `<strong>${kind === 'error' ? '!' : '✓'}</strong>`}
            <span>${esc(message)}</span>
          </div>`;
      }

      function updateAiAtpBanner() {
        const banner = document.getElementById('aiAtpBanner');
        if (!banner) return;
        const meta = state.form.atpMeta || {};
        const useAtp = meta.gunakanDalamAi !== false;
        const unit = meta.selectedUnit;
        const hasRaw = Boolean((state.atpRawText || meta.rawExcerpt || '').trim());

        if (!useAtp || (!unit && !hasRaw)) {
          banner.classList.add('hidden');
          return;
        }
        banner.classList.remove('hidden');
        banner.className = 'cp-ai-banner is-ok';
        if (unit) {
          banner.textContent = `Acuan ATP Aktif: "${unit.judulMateri}" (${unit.estimasiPertemuan} pertemuan · ${unit.tujuanPembelajaran?.length || 0} TP)${meta.namaFile ? ` dari ${meta.namaFile}` : ''} — AI akan menyelaraskan RPM ke bab ini.`;
        } else {
          banner.textContent = `Teks ATP Aktif${meta.namaFile ? ` (${meta.namaFile})` : ''} — AI akan menyelaraskan RPM ke bagian yang cocok dengan Materi Pokok.`;
        }
      }

      function renderAtpPanel() {
        const locked = isLocked();
        const busy = state.atpParsing;
        const meta = state.form.atpMeta || {};
        const activeUnit = meta.selectedUnit || null;

        const badge = document.getElementById('atpStatusBadge');
        if (badge) {
          const clsMap = { ok: 'is-ok', loading: 'is-loading', empty: 'is-empty', error: 'is-err', idle: 'is-empty' };
          let statusKey = state.atpStatus || 'idle';
          let msg = state.atpMessage || '';
          if (busy) {
            statusKey = 'loading';
            msg = 'ATP: Sedang menganalisis...';
          } else if (!msg) {
            if (activeUnit) { statusKey = 'ok'; msg = `ATP Aktif: ${activeUnit.judulMateri}`; }
            else if (state.atpUnits.length) { statusKey = 'ok'; msg = `ATP: ${state.atpUnits.length} bab terpetakan`; }
            else if (state.atpPdfBase64) { statusKey = 'empty'; msg = 'ATP: PDF siap dianalisis'; }
            else if ((state.atpRawText || '').trim()) { statusKey = 'empty'; msg = 'ATP: Teks siap dianalisis'; }
            else { statusKey = 'empty'; msg = 'ATP: Belum ada'; }
          }
          badge.className = `cp-status ${clsMap[statusKey] || 'is-empty'}`;
          badge.textContent = msg;
        }

        const dropzone = document.getElementById('atpDropzone');
        if (dropzone) dropzone.classList.toggle('is-disabled', locked || busy);

        const fileChip = document.getElementById('atpFileChip');
        const fname = state.atpFileName || meta.namaFile || '';
        if (fileChip) {
          if (fname) {
            fileChip.classList.remove('hidden');
            fileChip.textContent = `📎 ${fname}`;
          } else {
            fileChip.classList.add('hidden');
            fileChip.textContent = '';
          }
        }

        const activeBanner = document.getElementById('atpActiveUnitBanner');
        if (activeBanner) {
          if (activeUnit) {
            activeBanner.classList.remove('hidden');
            activeBanner.innerHTML = `
              <span><strong>Bab Aktif:</strong> ${esc(activeUnit.judulMateri)} (${esc(activeUnit.estimasiPertemuan)} pert. · ${activeUnit.tujuanPembelajaran?.length || 0} TP)</span>
              <button type="button" class="btn btn-sm btn-ghost" id="atpDetachUnitBtn" style="padding:2px 7px; font-size:0.69rem;" ${locked || busy ? 'disabled' : ''}>Lepas Bab</button>`;
          } else {
            activeBanner.classList.add('hidden');
            activeBanner.innerHTML = '';
          }
        }

        const rawEl = document.getElementById('inAtpRawText');
        if (rawEl) {
          if (rawEl.value !== state.atpRawText) rawEl.value = state.atpRawText || '';
          rawEl.disabled = locked || busy;
        }

        const useCb = document.getElementById('inUseAtpForAi');
        if (useCb) {
          useCb.checked = meta.gunakanDalamAi !== false;
          useCb.disabled = locked || busy;
        }

        const owCb = document.getElementById('inAtpOverwriteCp');
        if (owCb) owCb.disabled = locked || busy;

        const fileInput = document.getElementById('inAtpFile');
        if (fileInput) fileInput.disabled = locked || busy;

        const parseBtn = document.getElementById('atpParseBtn');
        if (parseBtn) {
          parseBtn.disabled = locked || busy;
          parseBtn.textContent = busy ? '⏳ Menganalisis ATP...' : '✨ Analisis & Petakan Bab (AI)';
        }
        ['atpCopyParsePromptBtn', 'atpClearBtn', 'atpApplyManualJsonBtn'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.disabled = locked || busy;
        });

        const unitsWrap = document.getElementById('atpUnitsWrap');
        const detectedMeta = document.getElementById('atpDetectedMeta');
        const unitsMount = document.getElementById('atpUnitsMount');
        if (unitsWrap && unitsMount) {
          if (state.atpUnits.length) {
            unitsWrap.classList.remove('hidden');
            if (detectedMeta) {
              const info = state.atpDetectedInfo || {};
              const parts = [
                info.mapel ? `Mapel: ${info.mapel}` : '',
                info.kelas ? `Kelas: ${info.kelas}` : '',
                info.fase ? `Fase ${info.fase}` : '',
              ].filter(Boolean);
              if (parts.length) {
                detectedMeta.classList.remove('hidden');
                detectedMeta.textContent = `Terdeteksi dari ATP — ${parts.join(' · ')}`;
              } else {
                detectedMeta.classList.add('hidden');
              }
            }
            unitsMount.innerHTML = state.atpUnits.map((u) => {
              const isAct = activeUnit && (
                (activeUnit.id && activeUnit.id === u.id) ||
                (activeUnit.judulMateri === u.judulMateri && String(activeUnit.semester || '') === String(u.semester || ''))
              );
              const subsPreview = Array.isArray(u.subMateri) && u.subMateri.length
                ? `<ul class="atp-unit-subs">${u.subMateri.slice(0, 4).map((s) => `<li>${esc(s)}</li>`).join('')}${u.subMateri.length > 4 ? `<li>+${u.subMateri.length - 4} sub-materi lainnya</li>` : ''}</ul>`
                : '';
              return `
                <div class="atp-unit-card ${isAct ? 'is-active' : ''}">
                  <div class="atp-unit-head">
                    <div class="atp-unit-title">${esc(u.judulMateri)}</div>
                    <button type="button" class="btn btn-sm ${isAct ? 'btn-emerald' : 'btn-ghost'}" data-use-atp-unit="${esc(u.id)}" style="padding:3px 8px; font-size:0.7rem; flex-shrink:0;" ${locked || busy ? 'disabled' : ''}>
                      ${isAct ? '✓ Aktif' : 'Terapkan'}
                    </button>
                  </div>
                  <div class="atp-unit-meta">
                    ${u.semester ? `<span class="atp-unit-pill">Smt ${esc(u.semester)}</span>` : ''}
                    ${u.elemen ? `<span class="atp-unit-pill">${esc(u.elemen)}</span>` : ''}
                    ${u.alokasiJp ? `<span class="atp-unit-pill">${esc(u.alokasiJp)}</span>` : ''}
                    <span class="atp-unit-pill">${esc(u.estimasiPertemuan)} pert. · ${esc(u.durasiPertemuan)}</span>
                    <span class="atp-unit-pill">${u.tujuanPembelajaran?.length || 0} TP</span>
                  </div>
                  ${subsPreview}
                </div>`;
            }).join('');
          } else {
            unitsWrap.classList.add('hidden');
            unitsMount.innerHTML = '';
            if (detectedMeta) detectedMeta.classList.add('hidden');
          }
        }

        updateAtpCharInfo();
        updateAiAtpBanner();
      }

      function applyParsedAtpPayload(data, sourceLabel) {
        const norm = normalizeParsedAtp(data);
        if (!norm.ok) {
          state.atpStatus = 'error';
          state.atpMessage = 'ATP: Format belum cocok';
          setAtpParseStatus('error', norm.error);
          renderAtpPanel();
          return false;
        }
        state.atpUnits = norm.units;
        state.atpDetectedInfo = norm.detected;
        state.atpStatus = 'ok';
        state.atpMessage = `ATP: ${norm.units.length} bab terpetakan`;
        const truncNote = state.atpTruncated
          ? ' (Catatan: teks ATP sangat panjang sehingga sebagian halaman akhir mungkin terpotong).'
          : '';
        setAtpParseStatus(
          'success',
          `Berhasil memetakan ${norm.units.length} bab/unit via ${sourceLabel || 'AI'}. Pilih bab yang ingin diterapkan ke RPM di bawah.${truncNote}`
        );
        renderAtpPanel();
        window.AppSuite.toast(`ATP berhasil dipetakan menjadi ${norm.units.length} bab!`, 'success');
        return true;
      }

      function applyAtpUnitToForm(unitId) {
        if (isLocked()) {
          window.AppSuite.toast('Dokumen berstatus Fix. Klik "Buka Revisi" terlebih dahulu.', 'error');
          return;
        }
        const unit = state.atpUnits.find((u) => u.id === unitId);
        if (!unit) return;

        if (unit.judulMateri) {
          state.form.judulMateri = unit.judulMateri;
        }
        if (unit.semester === '1' || unit.semester === '2') {
          state.form.semester = Number(unit.semester);
        }
        if (Array.isArray(unit.tujuanPembelajaran) && unit.tujuanPembelajaran.length) {
          state.form.tujuanPembelajaran = unit.tujuanPembelajaran
            .map((t, i) => `${i + 1}. ${String(t).replace(/^\s*(?:\d+[\.\)]|[-•*])\s*/, '').trim()}`)
            .filter(Boolean)
            .join('\n');
        }

        const durasi = normalizeAtpDurasi(unit.durasiPertemuan, state.form.jenjang, state.form.defaultDurasi);
        state.form.defaultDurasi = durasi;
        const count = Math.max(
          1,
          Math.min(36, parseInt(unit.estimasiPertemuan, 10) || (unit.subMateri?.length || 0) || state.form.pertemuan.length || 2)
        );
        const rumpunMetode = detectRumpunProfile(getActiveMapel()).metode;
if (!METODE_OPTIONS.includes(state.form.metodeDefaultUnit)) {
  state.form.metodeDefaultUnit = rumpunMetode[0] || METODE_OPTIONS[0];
}
const subs = Array.isArray(unit.subMateri) ? unit.subMateri : [];
state.form.pertemuan = Array.from({ length: count }, (_, idx) => {
  const prev = state.form.pertemuan[idx];
 const keepOverride = false;
  return {
    no: idx + 1,
    durasi,
    metode: keepOverride ? prev.metode : state.form.metodeDefaultUnit,
    overrideMetode: keepOverride,
    alasanOverride: keepOverride ? (prev.alasanOverride || '') : '',
    subMateri: subs[idx] || '',
    isAi: false,
  };
});

        if (unit.sumberBelajar && unit.sumberBelajar.trim()) {
          const curSrc = (state.form.mediaAlatSumber.sumberBelajar || '').trim();
          state.form.mediaAlatSumber.sumberBelajar = curSrc && !curSrc.includes(unit.sumberBelajar)
            ? `${unit.sumberBelajar}; ${curSrc}`
            : unit.sumberBelajar;
        }

        // Sinkronisasi CP secara aman (tidak menimpa CP resmi Supabase kecuali dicentang)
        const overwriteCp = Boolean(document.getElementById('inAtpOverwriteCp')?.checked);
        const cpFromAtp = unit.capaianPembelajaran || state.atpDetectedInfo?.cp || '';
        if (overwriteCp && cpFromAtp) {
          state.form.capaianPembelajaran = cpFromAtp;
          state.form.cpMeta = {
            source: 'atp_upload',
            regulasi: 'ATP Unggahan Guru',
            elemenAktif: unit.elemen ? [unit.elemen] : [],
            ids: [],
          };
          state.cpAutoFilled = false;
        } else if (unit.elemen && Array.isArray(state.cpOptions) && state.cpOptions.length && typeof applySelectedCpToForm === 'function') {
          const normKey = (v) => (typeof normalizeMapelMatchKey === 'function' ? normalizeMapelMatchKey(v) : String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
          const tokens = unit.elemen.split(/[,;/]|(?:\s+dan\s+)|&/i).map((t) => normKey(t)).filter(Boolean);
          const matchedIds = state.cpOptions
            .filter((r) => {
              const ek = normKey(r.elemen);
              return tokens.some((tk) => ek && (ek === tk || ek.includes(tk) || tk.includes(ek)));
            })
            .map((r) => r.id);
          if (matchedIds.length) {
            state.selectedCpIds = matchedIds;
            applySelectedCpToForm({ skipDirty: true });
          }
        }

        state.form.atpMeta = {
          namaFile: state.atpFileName || state.form.atpMeta?.namaFile || 'Teks ATP Manual',
          gunakanDalamAi: true,
          selectedUnit: JSON.parse(JSON.stringify(unit)),
          rawExcerpt: (state.atpRawText || '').slice(0, 2000),
        };
        state.atpStatus = 'ok';
        state.atpMessage = `ATP Aktif: ${unit.judulMateri}`;

        markDirty();
        syncDomFromState();
        schedulePreview();
        window.AppSuite.toast(`Bab "${unit.judulMateri}" diterapkan (${count} pertemuan, ${unit.tujuanPembelajaran.length} TP).`, 'success');
      }

      function buildAtpContextBlock() {
        const meta = state.form.atpMeta || {};
        if (meta.gunakanDalamAi === false) return '';
        const unit = meta.selectedUnit;
        const rawFallback = (state.atpRawText || meta.rawExcerpt || '').trim();

        if (unit) {
          const lines = [
            `ACUAN ATP UNGGAHAN GURU${meta.namaFile ? ` (${meta.namaFile})` : ''} — WAJIB DIIKUTI:`,
            `- Bab / Unit Aktif: ${unit.judulMateri}`,
            unit.elemen ? `- Elemen / Domain di ATP: ${unit.elemen}` : '',
            unit.alokasiJp ? `- Alokasi Waktu di ATP: ${unit.alokasiJp}` : '',
            `- Jumlah Pertemuan & Durasi: ${unit.estimasiPertemuan} pertemuan × ${unit.durasiPertemuan}`,
            unit.tujuanPembelajaran?.length ? `- Tujuan Pembelajaran ATP:\n${unit.tujuanPembelajaran.map((t, i) => `  ${i + 1}. ${t}`).join('\n')}` : '',
            unit.subMateri?.length ? `- Urutan Sub-Materi ATP:\n${unit.subMateri.map((s, i) => `  - P${i + 1}: ${s}`).join('\n')}` : '',
            unit.asesmenRencana ? `- Rencana Asesmen pada ATP: ${unit.asesmenRencana}` : '',
            unit.catatan ? `- Catatan / Sumber / Konteks ATP: ${unit.catatan}` : '',
            'INSTRUKSI PENYESUAIAN ATP (WAJIB):',
            '- Turunkan seluruh langkah pertemuan, LKPD, bank soal, rubrik KKTP, dan glosarium agar SELARAS dengan urutan sub-materi, TP, dan rencana asesmen ATP guru di atas.',
            '- Pertahankan fokus & alur ATP; gunakan CP resmi sebagai batas kompetensi fase jika keduanya aktif bersamaan.',
          ];
          return lines.filter(Boolean).join('\n');
        }

        if (rawFallback) {
          const excerpt = rawFallback.slice(0, MAX_ATP_PROMPT_RAW_CHARS);
          return [
            `ACUAN TEKS ATP UNGGAHAN GURU${meta.namaFile ? ` (${meta.namaFile})` : ''}:`,
            excerpt,
            rawFallback.length > MAX_ATP_PROMPT_RAW_CHARS ? '(...teks ATP dipotong untuk menghemat ruang prompt; fokuskan pada bagian yang paling relevan dengan Materi Pokok)' : '',
            `INSTRUKSI PENYESUAIAN ATP: Pilih bagian ATP yang paling sesuai dengan Materi Pokok "${state.form.judulMateri || '-'}", lalu selaraskan TP, sub-materi, aktivitas, dan asesmen RPM dengannya.`,
          ].filter(Boolean).join('\n');
        }
        return '';
      }
      
      function isLocked() {
        return state.docStatus === 'final';
      }

      function markDirty() {
        if (isLocked()) return;
        state.dirty = true;
        updateTopBadges();
      }

      function parseTotalMenit(durasi) {
        const s = String(durasi || '').toLowerCase();
        const m = s.match(/(\d+)\s*[×x*]\s*(\d+)/);
        if (m) return Math.max(20, parseInt(m[1], 10) * parseInt(m[2], 10));
        const mm = s.match(/(\d+)\s*(?:menit|mnt)/);
        if (mm) return Math.max(20, parseInt(mm[1], 10));
        return 80;
      }

      function normalizeHex(hex, fb) {
        return /^#[0-9a-f]{6}$/i.test(String(hex || '')) ? String(hex).toLowerCase() : fb;
      }

      function mixColor(hex, targetHex, ratio) {
        const parse = (h) => {
          const clean = normalizeHex(h, '#065f46').slice(1);
          return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
        };
        const a = parse(hex), b = parse(targetHex);
        const r = Math.round(a[0] + (b[0] - a[0]) * ratio);
        const g = Math.round(a[1] + (b[1] - a[1]) * ratio);
        const bl = Math.round(a[2] + (b[2] - a[2]) * ratio);
        return '#' + [r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('');
      }

      const DEFAULT_COLORS = {
        primary: '#065f46',
        accent: '#1d4ed8',
        dark: '#0b162c',
      };

      function hexToRgb(hex) {
        const clean = normalizeHex(hex, '#000000').slice(1);
        return {
          r: parseInt(clean.slice(0, 2), 16),
          g: parseInt(clean.slice(2, 4), 16),
          b: parseInt(clean.slice(4, 6), 16),
        };
      }

      function getLuminance(hex) {
        const { r, g, b } = hexToRgb(hex);
        const linear = (v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        };
        return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
      }

      function contrastText(bgHex) {
        return getLuminance(bgHex) > 0.42 ? '#0f172a' : '#ffffff';
      }

      function ensureContrastOnLight(hex) {
        let current = normalizeHex(hex, '#0f172a');
        let guard = 0;
        while (getLuminance(current) > 0.26 && guard < 8) {
          current = mixColor(current, '#000000', 0.18);
          guard++;
        }
        return current;
      }

      function buildTheme() {
        const primary = normalizeHex(state.form.warnaUtama, DEFAULT_COLORS.primary);
        const accent = normalizeHex(state.form.warnaAksen, DEFAULT_COLORS.accent);
        const dark = normalizeHex(state.form.warnaGelap, DEFAULT_COLORS.dark);

        const isDefPrimary = primary === DEFAULT_COLORS.primary;
        const isDefAccent = accent === DEFAULT_COLORS.accent;
        const isDefDark = dark === DEFAULT_COLORS.dark;

        const primaryBanner = isDefPrimary
          ? '#046c43'
          : (getLuminance(primary) > 0.35
            ? mixColor(primary, '#000000', 0.12)
            : mixColor(primary, '#ffffff', 0.06));
        const primaryTextOnLight = isDefPrimary ? '#065f46' : ensureContrastOnLight(primary);
        const accentMain = isDefAccent ? '#1d4ed8' : accent;
        const accentText = isDefAccent ? '#1d4ed8' : ensureContrastOnLight(accent);

        return {
          primaryMain: primary,
          primaryBanner,
          primaryHeaderText: contrastText(primary),
          primaryBannerText: contrastText(primaryBanner),
          primarySub: isDefPrimary ? '#047857' : ensureContrastOnLight(mixColor(primary, '#ffffff', 0.10)),
          primarySubheadBg: isDefPrimary ? '#e6f4ea' : mixColor(primary, '#ffffff', 0.87),
          primarySubheadText: isDefPrimary ? '#06553a' : ensureContrastOnLight(mixColor(primary, '#000000', 0.22)),
          primarySoftBg: isDefPrimary ? '#f0fdf4' : mixColor(primary, '#ffffff', 0.93),
          primarySoftBorder: isDefPrimary ? '#a7f3d0' : mixColor(primary, '#ffffff', 0.65),
          primaryStripBorder: isDefPrimary ? '#059669' : primary,
          primaryTextOnLight,
          accentMain,
          accentText,
          accentStrongText: isDefAccent ? '#0b44c9' : ensureContrastOnLight(mixColor(accent, '#000000', 0.18)),
          accentSoftBg: isDefAccent ? '#eff6ff' : mixColor(accent, '#ffffff', 0.92),
          dark,
          darkText: contrastText(dark),
          darkTextOnLight: isDefDark ? '#0b162c' : ensureContrastOnLight(dark),
        };
      }


      // -----------------------------------------------------------
      // PREFERENSI AI LOKAL (TERPISAH DARI DATABASE)
      // -----------------------------------------------------------
      function loadLocalAiPrefs() {
        try {
          const prefs = JSON.parse(localStorage.getItem(LOCAL_AI_SETTINGS_STORE) || '{}');
          if (['server', 'direct', 'manual'].includes(prefs.aiMode)) state.aiMode = prefs.aiMode;
          if (prefs.serverUrl) state.serverUrl = prefs.serverUrl;
          if (prefs.serverModel !== undefined) state.serverModel = prefs.serverModel;
          if (prefs.directModelPreset) state.directModelPreset = prefs.directModelPreset;
          if (prefs.directModelCustom !== undefined) state.directModelCustom = prefs.directModelCustom;
          if (prefs.rememberKey) state.rememberKey = true;
        } catch {}
        const storedKey = sessionStorage.getItem(LOCAL_AI_KEY_STORE) || (state.rememberKey ? localStorage.getItem(LOCAL_AI_KEY_STORE) : '');
        state.directApiKey = storedKey || '';
      }

      function saveLocalAiPrefs() {
        localStorage.setItem(LOCAL_AI_SETTINGS_STORE, JSON.stringify({
          aiMode: state.aiMode,
          serverUrl: state.serverUrl,
          serverModel: state.serverModel,
          directModelPreset: state.directModelPreset,
          directModelCustom: state.directModelCustom,
          rememberKey: state.rememberKey,
        }));
        if (state.directApiKey) {
          sessionStorage.setItem(LOCAL_AI_KEY_STORE, state.directApiKey);
          if (state.rememberKey) localStorage.setItem(LOCAL_AI_KEY_STORE, state.directApiKey);
          else localStorage.removeItem(LOCAL_AI_KEY_STORE);
        } else {
          sessionStorage.removeItem(LOCAL_AI_KEY_STORE);
          localStorage.removeItem(LOCAL_AI_KEY_STORE);
        }
      }

      function getDirectModelName() {
        if (state.directModelPreset === 'CUSTOM') {
          return state.directModelCustom.trim() || 'gemini-3-flash-preview';
        }
        return state.directModelPreset || 'gemini-3-flash-preview';
      }

      // -----------------------------------------------------------
      // PROMPT ENGINE & JSON PARSER KELAS AHLI
      // -----------------------------------------------------------
const RUMPUN_LITNUM_GUIDE = {
        matematika: {
          literasi: 'Membaca kritis narasi soal cerita/infografis/struk/label kemasan, membedakan informasi penting dan pengecoh, lalu menuliskan alasan pemilihan strategi.',
          numerasi: 'Estimasi masuk akal, representasi ganda (verbal–tabel–grafik–simbol), perbandingan rasio/persentase/skala, serta pemeriksaan kewajaran hasil hitung.',
          proyekSmp: 'Contoh aman & berguna: rencana anggaran jajan/tabungan mingguan, denah skala pojok baca kelas, atau infografis survei kecil kelas (mis. pemilahan sampah/waktu layar).',
        },
        bahasa: {
          literasi: 'Memahami teks multimodal autentik ramah remaja (cerita, berita pendek, poster, dialog), membedakan fakta–opini, menilai sumber, anotasi, dan sunting sebaya.',
          numerasi: 'Organik tanpa rumus dipaksakan: membaca grafik/angka pendukung di artikel atau infografis, menghitung struktur/durasi/jumlah kata/alokasi tampil, atau merekap hasil survei minat baca kelas.',
          proyekSmp: 'Contoh aman & berguna: mading/buletin mini anti-hoaks sekolah, panduan etika chat grup kelas, atau buku saku tips belajar/cerita inspiratif untuk adik kelas.',
        },
        sains: {
          literasi: 'Membaca teks fenomena/artikel sains populer pendek, label bahan/komposisi, prosedur keselamatan (K3), dan menyusun argumen sebab-akibat berbasis bukti (klaim–bukti–alasan).',
          numerasi: 'Pengukuran dengan satuan baku, pencatatan tabel data berulang, pembacaan tren grafik sederhana, rata-rata/selisih/persentase sederhana, dan identifikasi anomali data.',
          proyekSmp: 'Contoh aman & berguna: penyaring air/kompos skala botol bekas, audit penggunaan listrik/air kelas + papan panduan hemat energi, atau model 3D dari kardus/barang bekas (untuk topik abstrak).',
        },
        sosial: {
          literasi: 'Menganalisis sumber berita pendek, peta tematik, kronologi, dan dua sudut pandang berbeda untuk memilah fakta, asumsi, serta dampak sosial-ekonomi.',
          numerasi: 'Membaca peta berskala, tabel penduduk/ekonomi sederhana, garis waktu/selisih tahun, grafik tren harga, serta perhitungan untung-rugi/anggaran belanja harian sederhana.',
          proyekSmp: 'Contoh aman & berguna: peta potensi kuliner/produk lokal sekitar sekolah, panduan belanja bijak remaja, atau infografis perbandingan tren data lingkungan sekitar.',
        },
        agama: {
          literasi: 'Memahami makna teks/kisah teladan/dalil secara kontekstual (bukan hafalan semata), menelaah dilema etika remaja, dan merumuskan pesan kebaikan yang inklusif.',
          numerasi: 'Organik & relevan: jadwal/rekap pembiasaan baik 7 hari, hitung sederhana pembagian waktu ibadah–belajar–istirahat, estimasi manfaat infaq/berbagi alat tulis, atau perhitungan zakat/ketentuan dasar bila memang masuk materi.',
          proyekSmp: 'Contoh aman & berguna: jurnal pembiasaan kebaikan 7 hari, kartu pengingat adab bermedia sosial/pergaulan remaja, atau aksi berbagi alat tulis sederhana bersama kelas.',
        },
        ppkn: {
          literasi: 'Membaca kasus pelanggaran/penerapan norma, ringkasan aturan sekolah/publik, membedakan fakta–opini dalam debat sehat, dan merangkum kesepakatan demokratis.',
          numerasi: 'Membaca grafik/data partisipasi sederhana, rekap suara musyawarah (jumlah & persentase), serta membandingkan proporsi hak–kewajiban atau jadwal piket adil.',
          proyekSmp: 'Contoh aman & berguna: piagam kesepakatan kelas anti-perundungan hasil musyawarah, panduan hak–kewajiban di mading/grup kelas, atau kotak aspirasi kelas beserta rekap hasilnya.',
        },
        pjok: {
          literasi: 'Membaca kartu pos gerak, instruksi keselamatan, serta informasi gizi/hidrasi/cedera ringan pada poster atau label minuman/makanan kemasan.',
          numerasi: 'Menghitung denyut nadi per menit, repetisi/set/durasi latihan aman, pencatatan jarak/waktu tempuh, dan rekap target kebugaran mingguan siswa.',
          proyekSmp: 'Contoh aman & berguna: kartu latihan peregangan 5–10 menit di sela belajar, panduan peregangan ringan aman di rumah tanpa alat mahal, atau pelacak kebugaran mingguan pribadi.',
        },
        seni: {
          literasi: 'Menganalisis pesan visual/lirik/cerita karya, membaca referensi teknik/tutorial singkat, serta menulis label kurasi dan ulasan apresiasi dengan santun.',
          numerasi: 'Mengukur proporsi/skala/pola ritme atau birama, merencanakan jumlah bahan, serta menghitung estimasi biaya produksi & harga jual ramah kantong untuk bazar kelas.',
          proyekSmp: 'Contoh aman & berguna: karya daur ulang bernilai guna (wadah alat tulis, pembatas buku edukasi, tas kain sederhana), poster kampanye kebersihan sekolah, atau label produk mini.',
        },
        informatika: {
          literasi: 'Literasi digital & cek fakta (memilah berita valid vs hoaks, keamanan kata sandi, etika AI), membaca dokumentasi/instruksi singkat, dan menulis alur algoritma yang jelas.',
          numerasi: 'Logika pola & urutan, perhitungan biner/satuan data dasar bila sesuai materi, estimasi langkah efisiensi algoritma, serta pengolahan tabel data/pengeluaran sederhana di spreadsheet (atau manual/unplugged).',
          proyekSmp: 'Contoh aman & berguna: panduan visual keamanan akun & anti-penipuan digital untuk keluarga/teman, lembar cek fakta berita viral (cetak/unplugged), atau purwarupa tabel jadwal/uang saku.',
        },
        umum: {
          literasi: 'Memahami teks stimulus autentik singkat (artikel/infografis/kasus nyata), mengidentifikasi gagasan utama dan bukti, lalu mengomunikasikan simpulan secara runtut.',
          numerasi: 'Membaca angka/tabel/jadwal/data sederhana, melakukan perbandingan atau estimasi masuk akal, dan mengaitkannya dengan pengambilan keputusan sehari-hari.',
          proyekSmp: 'Contoh aman & berguna: panduan praktis satu halaman, kartu bantu belajar teman sebaya, atau rencana aksi harian 1 minggu yang langsung bermanfaat di kelas/rumah.',
        },
      };

      const METODE_LITNUM_HOOK = {
        'Pembelajaran Berbasis Masalah (PBL)': 'Gunakan stimulus masalah berupa teks kasus singkat + data/angka nyata (tabel/jadwal/harga/grafik) agar solusi murid didukung bukti, bukan tebakan.',
        'Pembelajaran Berbasis Proyek (PjBL)': 'Integrasikan bacaan panduan/infografis sebagai produk literasi serta estimasi biaya, waktu, ukuran, atau rekap data uji coba sebagai numerasi proyek.',
        'Discovery Learning': 'Sajikan stimulus awal berupa contoh kontras, teks pendek, atau deret/tabel data agar murid menemukan pola dan menyimpulkan konsep sendiri.',
        'Inquiry Learning': 'Arahkan murid mencari bukti dari sumber bacaan ringkas & data pengamatan/tabel untuk menguji hipotesis dan menyusun kesimpulan berbasis bukti.',
        'Kooperatif / Jigsaw': 'Beri tiap kelompok ahli kartu bacaan/data/infografis berbeda sehingga proses saling mengajar melibatkan merangkum teks dan menjelaskan makna angka/grafik.',
        'Flipped Classroom': 'Berikan bahan pra-kelas singkat (maks. 1 halaman atau video ≤5 menit) disertai 1–2 pertanyaan literasi/cek data sebelum diskusi aktif di kelas.',
        'Gamifikasi': 'Rancang pos tantangan yang memadukan teka-teki bacaan/informasi tersirat dan tantangan hitung/estimasi cepat atau membaca tabel skor/lencana.',
        'Ceramah Interaktif & Diskusi': 'Selingi paparan singkat dengan 1 stimulus teks/infografis/grafik untuk dianalisis cepat bersama melalui think-pair-share atau polling kelas.',
        'Praktikum / Eksperimen': 'Wajibkan membaca prosedur & aturan K3 dengan teliti (literasi) serta mencatat pengukuran/perhitungan/tabel data pengamatan (numerasi).',
        'Unjuk Kerja / Evaluasi': 'Nilai kejelasan komunikasi lisan/tulis berbasis bukti (literasi) dan ketepatan penyajian data/ukuran/waktu/rubrik skor (numerasi).',
      };
        
      function buildContextSummary(options = {}) {
        const autoMetodeIdx = Number.isInteger(options?.autoMetodeIdx) ? options.autoMetodeIdx : null;
        const f = state.form;
        const mapel = getActiveMapel();
        const fase = getFaseLetter(f.kelasLabel);
        const rumpun = detectRumpunProfile(mapel);
        const rhk = RHK_DATA.find((r) => r.id === f.rhkId) || RHK_DATA[0];
          const litnum = RUMPUN_LITNUM_GUIDE[rumpun.key] || RUMPUN_LITNUM_GUIDE.umum;
        const pertLines = f.pertemuan.map((p, i) => {
          const m = getEffectiveMetode(p, f);
          const c = getMetodeContract(m);
          if (i === autoMetodeIdx) {
            return `  - P${i + 1} (${p.durasi || f.defaultDurasi}, metode: BEBAS DIPILIH AI sesuai sub-materi; default unit saat ini: ${m}): ${p.subMateri || '(tentukan sub-materi paling logis & berurutan)'}`;
          }
          const note = p.overrideMetode ? ` [OVERRIDE: ${p.alasanOverride || 'alasan khusus guru'}]` : ' [Default unit]';
            const litnumHook = METODE_LITNUM_HOOK[m] || 'Sertakan stimulus teks/infografis singkat dan penalaran berbasis data/ukuran yang relevan.';
          return `  - P${i + 1} (${p.durasi || f.defaultDurasi}, metode WAJIB: ${m}${note}): ${p.subMateri || '(tentukan sub-materi paling logis & berurutan)'}\n    ↳ Syarat inti P${i + 1}: ${c.promptRule}\n    ↳ Integrasi LitNum (${m}): ${litnumHook}`;
        }).join('\n');
          
const atpBlock = buildAtpContextBlock();
        return [
          ...(atpBlock ? ['', atpBlock] : []),
          `Jenjang / Kelas / Fase: ${f.jenjang} / ${f.kelasLabel} / Fase ${fase}`,
          `Tahun Ajaran / Semester: ${f.tahunAjaran} / Semester ${f.semester === 2 ? 'II (Genap)' : 'I (Ganjil)'}`,
          `Mata Pelajaran: ${mapel} (${rumpun.label})`,
          `Materi Pokok: ${f.judulMateri || '(isi judul materi)'}`,
         f.capaianPembelajaran.trim()
            ? [
                'Capaian Pembelajaran (CP) / Elemen Acuan Aktif:',
                f.capaianPembelajaran.trim(),
                'INSTRUKSI KETERKAITAN CP (WAJIB):',
               `- Ambil HANYA frasa/klausa kompetensi dalam CP di atas yang secara langsung membahas Materi Pokok "${f.judulMateri.trim() || '-'}".`,
                `- DILARANG menarik topik lain yang kebetulan berada dalam kalimat atau elemen CP yang sama. Bila satu kalimat CP memuat daftar beberapa topik sekaligus, fokus HANYA pada "${f.judulMateri.trim() || '-'}" dan ABAIKAN seluruh topik lainnya.`,
                `- Jika lebih dari satu elemen tercantum, fokuskan hanya pada elemen/klausa yang relevan dengan "${f.judulMateri.trim() || '-'}" dan jangan melampaui cakupan Fase ${fase}.`,
                `- Seluruh TP, sub-materi, aktivitas pertemuan, LKPD, soal asesmen, rubrik KKTP, dan glosarium WAJIB tetap di dalam batas sempit Materi Pokok "${f.judulMateri.trim() || '-'}" tersebut.`,
              ].join('\n')
            : '',
          `Target Kognitif Bloom: ${f.targetKognitif}`,
          `Kedalaman Keluaran: ${f.kedalamanOutput}`,
          `Gaya Asesmen: ${f.gayaAsesmen}`,
          `Dimensi Profil Lulusan Pilihan: ${f.dimensiProfilLulusan.join(', ') || '-'}`,
          `7 Kebiasaan Anak Indonesia Hebat (pilih 1–2 paling relevan per pertemuan): ${TUJUH_KEBIASAAN_LIST.join(', ')}`,
          `Fokus RHK PMM: ${rhk.title}`,
          f.indikatorKinerja.length ? `Indikator Kinerja Guru yang wajib tampak di aktivitas:\n${f.indikatorKinerja.map((x) => `  - ${x}`).join('\n')}` : '',
          f.konteksLokal.trim() ? `Konteks Lokal, Karakteristik Siswa & Sarpras: ${f.konteksLokal.trim()}` : '',
          f.instruksiKhusus.trim() ? `Instruksi Khusus Guru: ${f.instruksiKhusus.trim()}` : '',
          '',
          `PANDUAN PEDAGOGI KHUSUS RUMPUN (${rumpun.label}):`,
          `- Fokus Keilmuan: ${rumpun.fokus}`,
          `- Alur Pembelajaran: ${rumpun.pedagogi}`,
          `- Arah Asesmen & Bukti Belajar: ${rumpun.asesmen}`,
          `- Struktur LKPD Khas: ${rumpun.lkpd}`,
          `- Metode Prioritas: ${rumpun.metode.join(', ')}`,
          `- WAJIB HINDARI: ${rumpun.hindari}`,
          '',
          `STANDAR LITERASI, NUMERASI & PROYEK APLIKATIF (KORIDOR SMP FASE D — ${f.kelasLabel}):`,
          `- Penguatan Literasi (${rumpun.label}): ${litnum.literasi}`,
          `- Penguatan Numerasi (${rumpun.label}): ${litnum.numerasi}`,
          `- Arahan Proyek / Produk Aplikatif: ${litnum.proyekSmp}`,
          '- Batasan Koridor SMP (WAJIB DIPATUHI):',
          '  1. Stimulus bacaan ringkas & dekat dunia remaja (1–3 paragraf, poster, berita lokal, chat/pengumuman, tabel/diagram sederhana — bukan jurnal/teori SMA-kuliah).',
          '  2. Numerasi harus natural dan bermanfaat untuk memahami materi (bukan soal rumus yang dipaksakan pada topik non-hitung).',
          '  3. Bila ada proyek/produk: wajib menyebut siapa penerima manfaatnya (diri, teman kelas, keluarga, atau sekolah), hemat biaya/pakai bahan bekas atau lokal, aman secara fisik/etis, tuntas dalam alokasi JP SMP (40 mnt/JP), dan tersedia opsi tanpa laptop/internet.',
          '  4. Jangan memaksakan proyek besar di setiap pertemuan; bila sub-materi lebih cocok konseptual, cukup gunakan mini-produk/aksi nyata sederhana.',
          
          `Tujuan Pembelajaran saat ini:\n${f.tujuanPembelajaran.trim() || '(belum diisi — susun bertahap C2-C6)'}`,
          `Rencana Pertemuan (${f.pertemuan.length} pertemuan):\n${pertLines}`,
        ].filter((line) => line !== undefined && line !== null).join('\n');
      }

      function buildAiPrompt(task = 'full', singleIdx = 0) {
        const f = state.form;
        const n = f.pertemuan.length;
        const rumpun = detectRumpunProfile(getActiveMapel());
        const ctx = buildContextSummary(task === 'pertemuan_single' ? { autoMetodeIdx: singleIdx } : {});

        if (task === 'tp') {
          const mapel = getActiveMapel();
          const fase = getFaseLetter(f.kelasLabel);
          const materi = f.judulMateri.trim();
          return [
            ctx,
            '',
            `TUGAS: Susun 3 sampai 5 Tujuan Pembelajaran (TP) yang spesifik, operasional, dan terukur untuk:`,
            `- Mata Pelajaran: ${mapel} (${rumpun.label})`,
            `- Jenjang / Kelas / Fase: ${f.jenjang} / ${f.kelasLabel} / Fase ${fase}`,
            `- Materi Pokok: "${materi}"`,
            `- Target Kognitif Bloom: ${f.targetKognitif}`,
            '',
            `Aturan:`,
            `- Sesuaikan tingkat kesulitan bahasa dan kedalaman konsep dengan siswa ${f.kelasLabel} (Fase ${fase}).`,
            `- Wajib merujuk langsung pada konsep nyata dalam materi "${materi}" dan fokus khas ${rumpun.label} (${rumpun.fokus}).`,
            `- BATAS CAKUPAN WAJIB (ANTI-MELEBAR): Seluruh TP HANYA boleh membahas materi "${materi}" beserta sub-konsep langsung di dalamnya.`,
            `- Jika satu kalimat/butir CP mencantumkan beberapa topik sejajar (dipisahkan koma, "dan", atau titik koma), ambil HANYA kata kerja/kompetensi dan bagian kalimat yang membahas "${materi}". DILARANG memasukkan topik lain di kalimat CP yang sama (termasuk topik lanjutan atau bab saudara lainnya).`,
            `- Setiap butir TP yang dihasilkan wajib tetap berada di dalam cakupan "${materi}".`,
            ...(f.pertemuan.some((p) => (p.subMateri || '').trim())
              ? [`- Selaraskan TP hanya dengan sub-materi pertemuan yang sudah ditulis guru: ${f.pertemuan.map((p) => (p.subMateri || '').trim()).filter(Boolean).join('; ')}.`]
              : []),
            `- Urutkan secara progresif dari pemahaman dasar menuju aplikasi/analisis/karya (C2 → C6 sesuai target ${f.targetKognitif}).`,
              `- Jika selaras dengan materi dan bagian CP, rumuskan TP agar mendorong penalaran literasi (memahami/menilai teks/info) atau numerasi (data/tabel/ukuran/estimasi) pada konteks nyata murid SMP tanpa menambah topik di luar "${materi}".`,
            '',
            `Balas HANYA JSON:\n{ "tujuanPembelajaran": ["Peserta didik mampu ...", "..."] }`,
          ].join('\n');
        }
        if (task === 'pertemuan_single') {
          const p = f.pertemuan[singleIdx] || f.pertemuan[0];
          const subFokus = (p.subMateri || f.judulMateri || '').trim();
          const panduanMetode = METODE_OPTIONS
            .map((m) => `- ${m}: ${getMetodeContract(m).triggerWajib}`)
            .join('\n');
          return [
            ctx,
            '',
            `TUGAS: Susun ulang HANYA detail Pertemuan ${singleIdx + 1} (${p.durasi || f.defaultDurasi}, sub-materi: "${subFokus}").`,
            `ATURAN PEMILIHAN METODE (WAJIB): Abaikan default unit ("${f.metodeDefaultUnit}") bila kurang cocok untuk sub-materi "${subFokus}". PILIH SATU metode yang PALING SESUAI dengan karakteristik materi ajar pertemuan ini dari daftar resmi berikut (tetap boleh memilih "${f.metodeDefaultUnit}" bila memang paling tepat):`,
            panduanMetode,
            '',
            'Pastikan langkah "eksplorasi", "aplikasi", dan "refleksi" secara NYATA memuat elemen wajib dari metode yang kamu pilih (agar indikator keselarasan terpenuhi).',
            `Pastikan langkah pertemuan mematuhi panduan rumpun: ${rumpun.pedagogi}`,
            `Hindari: ${rumpun.hindari}`,
              'WAJIB sebutkan secara spesifik STIMULUS LITERASI dan/atau NUMERASI yang dipakai di "eksplorasi" (mis. jenis teks/berita/tabel/grafik/data angka konkret, bukan sekadar tulisan "membaca teks/menganalisis data") serta aktivitas olah informasi/data di "aplikasi" yang sesuai metode terpilih.',
'Jika pertemuan ini memuat proyek/produk/karya, pastikan "produkBukti" menyebutkan artefak yang benar-benar bermanfaat, aman, rendah biaya, jelas siapa pengguna/penerima manfaatnya, dan realistis selesai dalam waktu JP SMP (40 menit/JP).',
            'Balas HANYA JSON:',
            `{
  "pertemuan": [{
    "no": ${singleIdx + 1},
    "subMateri": ${JSON.stringify(subFokus)},
    "judulLengkap": "...",
    "fokus": "...",
    "metode": "Tulis PERSIS salah satu nama metode dari daftar resmi di atas",
    "alasanMetode": "1 kalimat singkat mengapa metode ini paling cocok untuk sub-materi pertemuan ini",
    "pemantik": "Pertanyaan terbuka menggugah rasa ingin tahu & relevan konteks siswa",
    "apersepsi": "Tulis deskripsi kegiatan Pendahuluan lengkap berurutan dalam blok Guru: dan Murid: (pisahkan langkah dengan \\n), TANPA kutipan kata-kata/dialog langsung guru. Guru: (1) membuka pelajaran dengan sapaan hangat dan salam, (2) mempersilakan ketua kelas memimpin doa bersama, (3) melakukan presensi/cek kehadiran serta meninjau kesiapan belajar dan kondisi emosional murid, (4) mengingatkan kesepakatan kelas serta memberi motivasi atau ice breaking singkat bila relevan, (5) melakukan apersepsi yang mengaitkan materi sebelumnya/pengalaman sehari-hari, (6) mengajukan pertanyaan pemantik terkait topik, (7) menyampaikan tujuan pembelajaran, manfaat, serta gambaran alur kegiatan dan penilaian. Murid: tulis deskripsi aktivitas murid secara kronologis yang selaras untuk tiap langkah tersebut.",
    "eksplorasi": "Tulis deskripsi kegiatan Inti – Memahami lengkap berurutan dalam blok Guru: dan Murid: (pisahkan dengan \\n), TANPA kutipan dialog langsung. Jabarkan tindakan guru menampilkan stimulus/kasus konkret, memandu pengamatan/membaca, memberi pertanyaan penuntun, dan meluruskan miskonsepsi; serta aktivitas murid mengamati, mencatat konsep/istilah kunci, bertanya, dan membangun pemahaman awal sesuai metode terpilih.",
    "aplikasi": "Tulis deskripsi kegiatan Inti – Mengaplikasikan lengkap berurutan dalam blok Guru: dan Murid: (pisahkan dengan \\n), TANPA kutipan dialog langsung. Jabarkan pembagian kelompok/peran, penyampaian instruksi LKPD/tugas nyata, pemantauan berkeliling & scaffolding diferensiasi oleh guru; serta alur diskusi, kolaborasi, pengerjaan tugas, dan penyusunan bukti belajar oleh murid sesuai metode terpilih.",
    "refleksi": "Tulis deskripsi kegiatan Inti – Merefleksikan lengkap berurutan dalam blok Guru: dan Murid: (pisahkan dengan \\n), TANPA kutipan dialog langsung. Jabarkan tindakan guru memandu presentasi/pameran karya, memfasilitasi tanya jawab & umpan balik sejawat, dan melakukan cek formatif; serta aktivitas murid memaparkan temuan, saling menanggapi dengan santun, dan merevisi pemahamannya.",
    "asesmenFormatif": "Cara cek ketercapaian + kriteria singkat",
    "penutup": "Tulis deskripsi kegiatan Penutup lengkap berurutan dalam blok Guru: dan Murid: (pisahkan dengan \\n), TANPA kutipan dialog langsung. Guru: (1) membimbing murid menyimpulkan intisari pelajaran bersama, (2) memfasilitasi refleksi akhir atas pemahaman, kendala, dan pengalaman belajar, (3) memberikan apresiasi atas usaha murid (growth mindset), (4) menyampaikan tindak lanjut/persiapan pertemuan berikutnya, (5) mengajak berdoa penutup dan mengakhiri kelas dengan salam. Murid: tulis deskripsi aktivitas murid secara kronologis yang selaras.",
    "produkBukti": "Artefak/LKPD nyata yang dihasilkan siswa",
    "diferensiasiSingkat": "Bentuk scaffolding bagi yang perlu bimbingan & tantangan bagi yang cepat",
    "kebiasaanHebat": "Pilih 1–2 kebiasaan paling relevan dari 7 Kebiasaan Anak Indonesia Hebat + kaitan nyata dengan topik pertemuan",
    "iceBreaking": "Opsional — isi hanya bila pertemuan ini membutuhkan jeda fokus (format: Nama Aktivitas (2–5 menit): instruksi sesuai topik), selain itu isi string kosong \"\"",
    "istilahKunci": ["..."]
  }]
}`,
          ].join('\n');
        }

          
        if (task === 'kktp') {
          return `${ctx}\n\nTUGAS: Susun rubrik KKTP 4 skala yang spesifik dan dapat diamati untuk setiap Tujuan Pembelajaran (minimal 3 baris jika TP belum banyak), sesuai arah asesmen ${rumpun.label}: ${rumpun.asesmen}\nBalas HANYA JSON:\n{\n  "rubrikKktp": [{\n    "tp": "...",\n    "perluBimbingan": "Deskripsi konkret kemampuan awal (skor 1)",\n    "cukup": "Deskripsi capaian parsial (skor 2)",\n    "baik": "Deskripsi tuntas mandiri sesuai indikator (skor 3)",\n    "sangatBaik": "Deskripsi penguasaan mendalam/HOTS/transfer konteks (skor 4)"\n  }]\n}`;
        }
        if (task === 'asesmen') {
          return `${ctx}\n\nTUGAS: Susun 5 sampai 6 soal/instrumen asesmen kontekstual berkualitas (kombinasi Diagnostik/Formatif/Sumatif sesuai gaya asesmen, berlevel Bloom variatif) lengkap dengan kunci jawaban atau pedoman penskoran.\nPatuhi karakteristik asesmen ${rumpun.label}: ${rumpun.asesmen}\nHindari: ${rumpun.hindari}\nGaya AKM Koridor SMP: minimal 2–3 soal WAJIB diawali stimulus kontekstual nyata (cuplikan teks 1–2 paragraf, tabel data sederhana, jadwal, perbandingan harga/persentase, atau ilustrasi kasus remaja SMP) yang melatih literasi membaca dan/atau numerasi — bukan hafalan definisi semata.\nBalas HANYA JSON:\n{\n  "bankSoalAsesmen": [{\n    "nomor": 1,\n    "jenis": "Diagnostik | Formatif | Sumatif",\n    "level": "C2 | C3 | C4 | C5 | C6",\n    "pertanyaan": "...",\n    "jawabanAtauKunci": "..."\n  }]\n}`;
        }
        if (task === 'lkpd') {
          return `${ctx}\n\nTUGAS: Susun garis besar LKPD siap pakai untuk masing-masing pertemuan (maksimal ${Math.min(n, 6)} LKPD utama yang paling penting).\nIkuti struktur LKPD khas ${rumpun.label}: ${rumpun.lkpd}\nPastikan seluruh instruksi bersifat deskriptif-operasional (tanpa naskah dialog langsung). Isi "pertanyaanDiskusiRefleksi" dan "latihanTerstruktur" hanya jika relevan dengan kegiatan pertemuan tersebut; bila tidak diperlukan, isi string kosong "".\nBalas HANYA JSON:\n{\n  "lkpd": [{\n    "pertemuanNo": 1,\n    "judul": "...",\n    "tujuanSingkat": "...",\n    "fokusLiterasi": "Aktivitas membaca, memahami teks/stimulus, anotasi, atau meringkas informasi pada LKPD",\n    "fokusNumerasi": "Aktivitas mengolah angka, data, tabel, pola, grafik, pengukuran, atau estimasi pada LKPD (jika topik non-hitung, tulis integrasi numerasi sederhana yang relevan)",\n    "alatBahan": "...",\n    "petunjukBelajar": "Petunjuk belajar bernomor 1..3 (pembagian peran, alokasi waktu, cara pengisian LKPD)",\n    "langkahKerja": "Langkah kerja bernomor 1..4 yang operasional",\n    "pertanyaanPanduan": "2-3 pertanyaan penuntun berpikir kritis",\n    "pertanyaanDiskusiRefleksi": "Opsional: 2-3 pertanyaan diskusi kelompok & refleksi belajar siswa (kosongkan jika tidak ada)",\n    "latihanTerstruktur": "Opsional: latihan soal/tugas bertingkat singkat sesuai tujuan (kosongkan jika tidak ada)"\n  }]\n}`;
        }
        if (task === 'diferensiasi') {
          return `${ctx}\n\nTUGAS: Susun strategi pembelajaran berdiferensiasi konkret (Konten, Proses, Produk), program Remedial, program Pengayaan, serta rekomendasi Media/Alat/Sumber belajar yang realistis untuk ${rumpun.label} (termasuk alternatif bila sarpras terbatas).\nBalas HANYA JSON:\n{\n  "diferensiasi": {\n    "konten": "...",\n    "proses": "...",\n    "produk": "...",\n    "remedial": "...",\n    "pengayaan": "..."\n  },\n  "mediaAlatSumber": {\n    "media": "...",\n    "alatBahan": "...",\n    "sumberBelajar": "..."\n  }\n}`;
        }
        if (task === 'glosarium') {
          return `${ctx}\n\nTUGAS: Susun 6 sampai 10 istilah inti dari materi "${f.judulMateri}" (sesuai keilmuan ${getActiveMapel()}) beserta definisi ringkas, akurat, dan mudah dipahami siswa ${f.kelasLabel}.\nBalas HANYA JSON:\n{ "glosarium": [{ "istilah": "...", "definisi": "..." }] }`;
        }
          if (task === 'desain') {
          return `${ctx}\n\nTUGAS: Susun secara operasional & spesifik untuk materi "${f.judulMateri}" (${getActiveMapel()}):\n1. "penonjolanKarakter": pemetaan tiap Dimensi Profil Lulusan pilihan (${f.dimensiProfilLulusan.join(', ') || '-'}) terhadap kegiatan pembelajaran konkret di kelas.\n2. "desainPembelajaran": Lintas Disiplin Ilmu, Kemitraan Pembelajaran, Lingkungan Pembelajaran, Pemanfaatan Digital (dengan opsi alternatif bila sarpras terbatas), Integrasi Keterampilan Literasi, dan Integrasi Keterampilan Numerasi.\nBalas HANYA JSON:\n{\n  "penonjolanKarakter": [{ "dimensi": "...", "kegiatan": "Penjelasan penonjolan karakter & aktivitas konkret siswa" }],\n  "desainPembelajaran": {\n    "lintasDisiplin": "...",\n    "kemitraan": "...",\n    "lingkungan": "...",\n    "pemanfaatanDigital": "...",\n    "literasi": "...",\n    "numerasi": "..."\n  }\n}`;
        }

        // DEFAULT: full
        const depthRule = f.kedalamanOutput === 'ringkas'
          ? 'Buat padat, lugas, dan tepat sasaran. Sertakan 4 soal asesmen, 1-2 LKPD inti, 6 istilah glosarium.'
          : f.kedalamanOutput === 'mendalam'
            ? 'Buat SANGAT mendalam, operasional, dan kaya contoh nyata spesifik. Sertakan 6 soal asesmen HOTS + kunci lengkap, LKPD untuk tiap pertemuan (maks 6), diferensiasi rinci, dan 8-10 istilah glosarium.'
            : 'Buat lengkap berstandar supervisi sekolah. Sertakan 5 soal asesmen + kunci/pedoman, LKPD inti (maks 4), diferensiasi konkret, dan 7-8 istilah glosarium.';

        return [
          ctx,
          '',
          `TUGAS UTAMA: Susun Rencana Pembelajaran Mendalam (RPM) lengkap untuk TEPAT ${n} pertemuan.`,
          depthRule,
         'WAJIB PERTAHANKAN metode yang sudah ditetapkan guru pada setiap pertemuan di atas. Jangan mengganti label metode. Untuk SETIAP pertemuan, kegiatan inti (eksplorasi & aplikasi) WAJIB secara nyata memuat elemen/trigger sesuai "Syarat inti" metode tersebut — label metode tidak boleh berdiri sendiri.',
          'Pastikan aktivitas setiap pertemuan, LKPD, asesmen, dan rubrik KKTP secara eksplisit mematuhi Panduan Pedagogi Khusus Rumpun di atas, serta mencerminkan Indikator Kinerja Guru & Dimensi Profil Lulusan yang dipilih.',
          `BATAS CAKUPAN WAJIB: Turunkan "tujuanPembelajaran", "subMateri", "rubrikKktp", "bankSoalAsesmen", "lkpd", dan "glosarium" HANYA dari bagian/klausa CP yang membahas "${f.judulMateri.trim() || '-'}". JANGAN memasukkan topik saudara lain yang berada dalam kalimat CP yang sama.`,
          'WAJIB tampilkan integrasi LITERASI dan NUMERASI yang nyata dan serasi dari TP → stimulus & aktivitas tiap pertemuan → LKPD (fokusLiterasi & fokusNumerasi) → soal asesmen berstimulus. Jika ada PjBL/proyek, pastikan masuk koridor SMP (relevan, bermanfaat bagi penerima yang jelas, aman, hemat biaya, selesai dalam JP 40 mnt/JP). Bila field desainPembelajaran ikut diminta, isi bagian literasi & numerasi dengan aktivitas konkret unit ini, bukan definisi umum.',
            'FORMAT AKTIVITAS GURU & MURID (WAJIB): Pada SETIAP field "apersepsi", "eksplorasi", "aplikasi", "refleksi", dan "penutup", tulis tepat 2 baris terpisah memakai awalan:\nGuru: (aksi konkret guru — memberi contoh, memantau, bertanya, meluruskan miskonsepsi)\nMurid: (aksi konkret murid sesuai sintaks metode & topik pertemuan)',
          `7 KEBIASAAN ANAK INDONESIA HEBAT (WAJIB): Pada field "kebiasaanHebat" tiap pertemuan, pilih 1–2 kebiasaan paling relevan dari (${TUJUH_KEBIASAAN_LIST.join(', ')}) lalu jelaskan kaitan nyatanya dengan topik/aktivitas pertemuan (format: "Nama Kebiasaan: penerapan konkret; ..."). Jangan memaksakan ketujuhnya sekaligus.`,
          'ICE BREAKING KONTEKSTUAL (SELEKTIF — TIDAK SEMUA PERTEMUAN): Isi "iceBreaking" HANYA pada sekitar 30–50% pertemuan (mis. pembukaan unit, transisi ke topik berat/abstrak, atau jeda sebelum proyek/unjuk kerja). Pada pertemuan lainnya WAJIB isi string kosong "". Bila diisi, wajib relevan langsung dengan topik pertemuan (bukan generik seperti tepuk semangat biasa), format: "Nama Aktivitas (2–5 menit): instruksi singkat terkait topik...".',
          '',
          'Balas HANYA JSON valid dengan struktur tepat:',
          `{
  "tujuanPembelajaran": ["TP 1...", "TP 2...", "TP 3..."],
  "pertemuan": [
    {
      "no": 1,
      "subMateri": "...",
      "judulLengkap": "...",
      "fokus": "...",
      "metode": "...",
      "pemantik": "...",
      "apersepsi": "Blok Guru: dan Murid: berupa deskripsi kegiatan Pendahuluan lengkap (sapaan dan salam pembuka, doa bersama dipimpin ketua kelas, presensi/cek kehadiran dan kesiapan belajar, kesepakatan kelas/motivasi, apersepsi, pengajuan pertanyaan pemantik, penyampaian tujuan dan manfaat belajar), tanpa kutipan dialog langsung guru. Pisahkan langkah dengan \\n.",
      "eksplorasi": "Blok Guru: dan Murid: berupa deskripsi kegiatan Inti – Memahami lengkap sesuai metode terpilih (penyajian stimulus, pengamatan, pertanyaan penuntun, klarifikasi konsep), tanpa kutipan dialog langsung. Pisahkan langkah dengan \\n.",
      "aplikasi": "Blok Guru: dan Murid: berupa deskripsi kegiatan Inti – Mengaplikasikan lengkap sesuai metode terpilih (pembagian peran/LKPD, pendampingan/scaffolding guru, kerja aktif & penyusunan bukti belajar murid), tanpa kutipan dialog langsung. Pisahkan langkah dengan \\n.",
      "refleksi": "Blok Guru: dan Murid: berupa deskripsi kegiatan Inti – Merefleksikan lengkap (presentasi, umpan balik sejawat, penguatan konsep, cek formatif), tanpa kutipan dialog langsung. Pisahkan langkah dengan \\n.",
      "asesmenFormatif": "...",
      "penutup": "Blok Guru: dan Murid: berupa deskripsi kegiatan Penutup lengkap (simpulan bersama, refleksi akhir pemahaman/pengalaman belajar, apresiasi growth mindset, tindak lanjut/materi berikutnya, doa & salam penutup), tanpa kutipan dialog langsung. Pisahkan langkah dengan \\n.",
      "produkBukti": "...",
      "diferensiasiSingkat": "...",
      "kebiasaanHebat": "Gemar Belajar: ...; Bermasyarakat: ...",
      "iceBreaking": "",
      "istilahKunci": ["..."]
    }
  ],
  "penonjolanKarakter": [
    { "dimensi": "Penalaran Kritis", "kegiatan": "Penonjolan karakter & aktivitas konkret yang melatih dimensi ini pada pertemuan terkait" }
  ],
  "desainPembelajaran": {
    "lintasDisiplin": "Keterkaitan nyata materi dengan 1–2 mata pelajaran lain",
    "kemitraan": "Peran kolaborasi guru, siswa/tutor sebaya, orang tua, atau narasumber/komunitas lokal",
    "lingkungan": "Penataan ruang, iklim kelas aman/inklusif, dan konteks belajar fisik/sosial",
    "pemanfaatanDigital": "Aplikasi/media digital spesifik beserta alternatif luring bila sarpras terbatas",
    "literasi": "Aktivitas literasi konkret (membaca, menyimak, menelaah sumber, atau menulis/presentasi terkait topik)",
    "numerasi": "Aktivitas numerasi konkret (data, tabel, grafik, pola, waktu, perbandingan, atau estimasi terkait topik)"
  },
  "mediaAlatSumber": { "media": "...", "alatBahan": "...", "sumberBelajar": "..." },
  "diferensiasi": { "konten": "...", "proses": "...", "produk": "...", "remedial": "...", "pengayaan": "..." },
  "rubrikKktp": [
    { "tp": "...", "perluBimbingan": "...", "cukup": "...", "baik": "...", "sangatBaik": "..." }
  ],
  "bankSoalAsesmen": [
    { "nomor": 1, "jenis": "Formatif", "level": "C4", "pertanyaan": "...", "jawabanAtauKunci": "..." }
  ],
 "lkpd": [
    {
      "pertemuanNo": 1,
      "judul": "...",
      "tujuanSingkat": "...",
      "fokusLiterasi": "...",
      "fokusNumerasi": "...",
      "alatBahan": "...",
      "petunjukBelajar": "...",
      "langkahKerja": "...",
      "pertanyaanPanduan": "...",
      "pertanyaanDiskusiRefleksi": "(opsional, kosongkan jika tidak ada)",
      "latihanTerstruktur": "(opsional, kosongkan jika tidak ada)"
    }
  ],
  "glosarium": [
    { "istilah": "...", "definisi": "..." }
  ]
}`,
        ].join('\n');
      }

      function extractJsonSafely(raw) {
        let s = String(raw || '').trim()
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        const i1 = s.indexOf('{');
        const i2 = s.lastIndexOf('}');
        if (i1 === -1 || i2 <= i1) return { ok: false, error: 'Objek JSON { ... } tidak ditemukan pada balasan AI.' };
        const slice = s.slice(i1, i2 + 1);
        try {
          return { ok: true, data: JSON.parse(slice) };
        } catch (e1) {
          try {
            const repaired = slice
              .replace(/[\u201C\u201D]/g, '"')
              .replace(/,\s*([}\]])/g, '$1');
            return { ok: true, data: JSON.parse(repaired) };
          } catch (e2) {
            return { ok: false, error: 'JSON terpotong atau tidak valid: ' + e2.message };
          }
        }
      }

      function normalizeMetode(raw, fallbackIdx = 0) {
        return resolveAiMetode(raw, METODE_OPTIONS[fallbackIdx % METODE_OPTIONS.length]);
      }

        function resolveAiMetode(raw, fallback) {
        const s = String(raw || '').trim().toLowerCase();
        if (!s) return fallback;
        const exact = METODE_OPTIONS.find((m) => m.toLowerCase() === s);
        if (exact) return exact;
        const rules = [
          [/\bpjbl\b|proyek/, 'Pembelajaran Berbasis Proyek (PjBL)'],
          [/\bpbl\b|berbasis masalah/, 'Pembelajaran Berbasis Masalah (PBL)'],
          [/discovery|penemuan/, 'Discovery Learning'],
          [/inquiry|inkuiri/, 'Inquiry Learning'],
          [/jigsaw|kooperatif/, 'Kooperatif / Jigsaw'],
          [/gamifikasi|game|gim/, 'Gamifikasi'],
          [/ceramah|diskusi/, 'Ceramah Interaktif & Diskusi'],
          [/praktikum|eksperimen|percobaan/, 'Praktikum / Eksperimen'],
          [/unjuk kerja|evaluasi|performa/, 'Unjuk Kerja / Evaluasi'],
        ];
        const hit = rules.find(([re]) => re.test(s));
        return hit ? hit[1] : fallback;
      }
        
      function mapAiPertemuanItem(raw, idx, prev, options = {}) {
        const sub = String(raw?.subMateri || prev?.subMateri || `Sub-Materi ${idx + 1}`).trim();
        const allowAutoMetode = Boolean(options?.allowAutoMetode);
        const defaultUnit = METODE_OPTIONS.includes(state.form.metodeDefaultUnit)
          ? state.form.metodeDefaultUnit
          : METODE_OPTIONS[0];
        const rawMetode = String(raw?.metode || '').trim();
        const fallbackMetode = prev ? getEffectiveMetode(prev) : defaultUnit;

        const metodeTerpilih = allowAutoMetode
          ? (rawMetode ? resolveAiMetode(rawMetode, fallbackMetode) : fallbackMetode)
          : (prev ? getEffectiveMetode(prev) : resolveAiMetode(rawMetode, defaultUnit));

        let overrideMetode = Boolean(prev?.overrideMetode);
        let alasanOverride = overrideMetode ? String(prev?.alasanOverride || '') : '';

        if (allowAutoMetode && rawMetode) {
          if (metodeTerpilih !== defaultUnit) {
            overrideMetode = true;
            alasanOverride = String(raw?.alasanMetode || raw?.alasanOverride || '').trim()
              || `Disesuaikan AI dengan materi: ${sub}`;
          } else {
            overrideMetode = false;
            alasanOverride = '';
          }
        }

        return {
          no: idx + 1,
          durasi: prev?.durasi || state.form.defaultDurasi,
          metode: metodeTerpilih,
          overrideMetode,
          alasanOverride,
          subMateri: sub,
          judulLengkap: String(raw?.judulLengkap || sub).trim(),
          fokus: String(raw?.fokus || '').trim(),
          pemantik: String(raw?.pemantik || '').trim(),
          apersepsi: String(raw?.apersepsi || '').trim(),
          eksplorasi: String(raw?.eksplorasi || '').trim(),
          aplikasi: String(raw?.aplikasi || '').trim(),
          refleksi: String(raw?.refleksi || '').trim(),
          asesmenFormatif: String(raw?.asesmenFormatif || '').trim(),
          penutup: String(raw?.penutup || '').trim(),
          produkBukti: String(raw?.produkBukti || '').trim(),
          diferensiasiSingkat: String(raw?.diferensiasiSingkat || '').trim(),
          kebiasaanHebat: normalizeKebiasaanText(raw?.kebiasaanHebat ?? raw?.tujuhKebiasaan ?? prev?.kebiasaanHebat),
          iceBreaking: raw && Object.prototype.hasOwnProperty.call(raw, 'iceBreaking')
            ? normalizeIceBreakingText(raw.iceBreaking)
            : normalizeIceBreakingText(prev?.iceBreaking),
          istilahKunci: Array.isArray(raw?.istilahKunci) ? raw.istilahKunci.map((x) => String(x || '').trim()).filter(Boolean) : [],
          isAi: true,
        };
      }
        
      function applyAiResult(data, task, sourceLabel, modelUsed, singleIdx = 0) {
        if (!data || typeof data !== 'object') {
          return { ok: false, error: 'Format balasan AI kosong atau bukan objek JSON.' };
        }
        // Simpan snapshot 1-langkah untuk Undo
        state.undoSnapshot = JSON.parse(JSON.stringify(state.form));
        const appliedParts = [];

        if ((task === 'full' || task === 'tp') && Array.isArray(data.tujuanPembelajaran) && data.tujuanPembelajaran.length) {
          state.form.tujuanPembelajaran = data.tujuanPembelajaran
            .map((t, i) => `${i + 1}. ${String(t).replace(/^\s*\d+[\.\)]\s*/, '').trim()}`)
            .filter(Boolean)
            .join('\n');
          appliedParts.push(`${data.tujuanPembelajaran.length} TP`);
        }

       if (task === 'pertemuan_single' && Array.isArray(data.pertemuan) && data.pertemuan.length) {
          const prev = state.form.pertemuan[singleIdx];
          const updated = mapAiPertemuanItem(data.pertemuan[0], singleIdx, prev, { allowAutoMetode: true });
          state.form.pertemuan[singleIdx] = updated;
          appliedParts.push(`Pertemuan ${singleIdx + 1} (${updated.metode})`);
        } else if (task === 'full' && Array.isArray(data.pertemuan) && data.pertemuan.length) {
          state.form.pertemuan = data.pertemuan.map((item, idx) => mapAiPertemuanItem(item, idx, state.form.pertemuan[idx]));
          const nPert = state.form.pertemuan.length;
          if (nPert >= 2) {
            const filledIdx = state.form.pertemuan
              .map((p, idx) => (p.iceBreaking ? idx : -1))
              .filter((idx) => idx >= 0);
            const maxIce = Math.max(1, Math.floor(nPert * 0.5));
            if (filledIdx.length > maxIce) {
              const keep = new Set();
              if (maxIce === 1) {
                keep.add(filledIdx[0]);
              } else {
                for (let k = 0; k < maxIce; k++) {
                  const pickPos = Math.round((k * (filledIdx.length - 1)) / (maxIce - 1));
                  keep.add(filledIdx[pickPos]);
                }
              }
              state.form.pertemuan.forEach((p, idx) => {
                if (!keep.has(idx)) p.iceBreaking = '';
              });
            }
          }
          appliedParts.push(`${state.form.pertemuan.length} pertemuan`);
        }

        if ((task === 'full' || task === 'diferensiasi') && data.diferensiasi && typeof data.diferensiasi === 'object') {
          const d = data.diferensiasi;
          state.form.diferensiasi = {
            konten: String(d.konten || state.form.diferensiasi.konten || '').trim(),
            proses: String(d.proses || state.form.diferensiasi.proses || '').trim(),
            produk: String(d.produk || state.form.diferensiasi.produk || '').trim(),
            remedial: String(d.remedial || state.form.diferensiasi.remedial || '').trim(),
            pengayaan: String(d.pengayaan || state.form.diferensiasi.pengayaan || '').trim(),
          };
          appliedParts.push('diferensiasi');
        }

        if ((task === 'full' || task === 'diferensiasi') && data.mediaAlatSumber && typeof data.mediaAlatSumber === 'object') {
          const m = data.mediaAlatSumber;
          state.form.mediaAlatSumber = {
            media: String(m.media || state.form.mediaAlatSumber.media || '').trim(),
            alatBahan: String(m.alatBahan || state.form.mediaAlatSumber.alatBahan || '').trim(),
            sumberBelajar: String(m.sumberBelajar || state.form.mediaAlatSumber.sumberBelajar || '').trim(),
          };
        }

        if ((task === 'full' || task === 'desain') && data.penonjolanKarakter) {
          const normKarakter = normalizePenonjolanKarakterText(data.penonjolanKarakter);
          if (normKarakter) {
            state.form.penonjolanKarakter = normKarakter;
            appliedParts.push('penonjolan karakter');
          }
        }

        if ((task === 'full' || task === 'desain') && data.desainPembelajaran && typeof data.desainPembelajaran === 'object') {
          const dp = data.desainPembelajaran;
          const prevDp = state.form.desainPembelajaran || {};
          state.form.desainPembelajaran = {
            lintasDisiplin: String(dp.lintasDisiplin || prevDp.lintasDisiplin || '').trim(),
            kemitraan: String(dp.kemitraan || prevDp.kemitraan || '').trim(),
            lingkungan: String(dp.lingkungan || prevDp.lingkungan || '').trim(),
            pemanfaatanDigital: String(dp.pemanfaatanDigital || prevDp.pemanfaatanDigital || '').trim(),
            literasi: String(dp.literasi || prevDp.literasi || '').trim(),
            numerasi: String(dp.numerasi || prevDp.numerasi || '').trim(),
          };
          appliedParts.push('desain ekosistem & integrasi');
        }

        if ((task === 'full' || task === 'kktp') && Array.isArray(data.rubrikKktp) && data.rubrikKktp.length) {
          state.form.rubrikKktp = data.rubrikKktp.map((r) => ({
            tp: String(r.tp || '').trim(),
            perluBimbingan: String(r.perluBimbingan || '').trim(),
            cukup: String(r.cukup || '').trim(),
            baik: String(r.baik || '').trim(),
            sangatBaik: String(r.sangatBaik || '').trim(),
          })).filter((r) => r.tp);
          appliedParts.push(`${state.form.rubrikKktp.length} rubrik KKTP`);
        }

        if ((task === 'full' || task === 'asesmen') && Array.isArray(data.bankSoalAsesmen) && data.bankSoalAsesmen.length) {
          state.form.bankSoalAsesmen = data.bankSoalAsesmen.map((s, idx) => ({
            nomor: Number(s.nomor) || idx + 1,
            jenis: String(s.jenis || 'Formatif').trim(),
            level: String(s.level || 'C3').trim(),
            pertanyaan: String(s.pertanyaan || '').trim(),
            jawabanAtauKunci: String(s.jawabanAtauKunci || '').trim(),
          })).filter((s) => s.pertanyaan);
          appliedParts.push(`${state.form.bankSoalAsesmen.length} soal asesmen`);
        }

       if ((task === 'full' || task === 'lkpd') && Array.isArray(data.lkpd) && data.lkpd.length) {
          state.form.lkpd = data.lkpd.map((l, idx) => ({
            pertemuanNo: Number(l.pertemuanNo) || idx + 1,
            judul: String(l.judul || `LKPD Pertemuan ${idx + 1}`).trim(),
            tujuanSingkat: String(l.tujuanSingkat || '').trim(),
            fokusLiterasi: String(l.fokusLiterasi || '').trim(),
            fokusNumerasi: String(l.fokusNumerasi || '').trim(),
            alatBahan: String(l.alatBahan || '').trim(),
            petunjukBelajar: String(l.petunjukBelajar || '').trim(),
            langkahKerja: String(l.langkahKerja || '').trim(),
            pertanyaanPanduan: String(l.pertanyaanPanduan || '').trim(),
            pertanyaanDiskusiRefleksi: String(l.pertanyaanDiskusiRefleksi || '').trim(),
            latihanTerstruktur: String(l.latihanTerstruktur || '').trim(),
          }));
          appliedParts.push(`${state.form.lkpd.length} LKPD`);
        }
        if ((task === 'full' || task === 'glosarium') && Array.isArray(data.glosarium) && data.glosarium.length) {
          state.form.glosarium = data.glosarium.map((g) => ({
            istilah: String(g.istilah || g.term || '').trim(),
            definisi: String(g.definisi || g.definition || '').trim(),
          })).filter((g) => g.istilah && g.definisi);
          appliedParts.push(`${state.form.glosarium.length} glosarium`);
        }

        if (!appliedParts.length) {
          return { ok: false, error: 'JSON valid, tetapi tidak ada field sesuai tugas yang dapat diterapkan.' };
        }

        state.form.aiMeta = {
          aktif: true,
          sumber: sourceLabel,
          model: modelUsed || '-',
          diperbaruiPada: new Date().toISOString(),
        };

        markDirty();
        syncDomFromState();
        schedulePreview();
        return { ok: true, summary: appliedParts.join(', ') };
      }

      function setAiStatus(kind, message) {
        const html = !message ? '' : `
          <div class="ai-status ${kind}">
            ${kind === 'loading' ? '<span class="spinner"></span>' : `<strong>${kind === 'error' ? '!' : '✓'}</strong>`}
            <span>${esc(message)}</span>
          </div>`;
        document.getElementById('aiTabStatusMount').innerHTML = html;
        document.getElementById('globalAiStatusMount').innerHTML = !message ? '' : `<div style="margin-bottom:10px;">${html}</div>`;
        const tpStatusEl = document.getElementById('tpAiStatusMount');
        if (tpStatusEl) tpStatusEl.innerHTML = html;
      }

      async function runAiGeneration(task = 'full', singleIdx = 0) {
        if (isLocked()) {
          window.AppSuite.toast('Dokumen sudah Fix. Klik "Buka Revisi" untuk memakai AI.', 'error');
          return;
        }
        if (state.isGenerating) return;
        if (!state.form.judulMateri.trim()) {
          switchEdTab('identitas');
          document.getElementById('inMateriPokok').focus();
          setAiStatus('error', 'Isi "Materi Pokok / Topik Utama" terlebih dahulu sebelum menjalankan AI.');
          window.AppSuite.toast('Isi Materi Pokok terlebih dahulu.', 'error');
          return;
        }

        if (state.aiMode === 'manual') {
          const prompt = buildAiPrompt(task, singleIdx);
          document.getElementById('promptPreviewArea').value = prompt;
          document.getElementById('promptPreviewWrap').classList.remove('hidden');
          document.getElementById('pasteJsonWrap').classList.remove('hidden');
          switchEdTab('ai');
          setAiStatus('success', 'Mode Manual: prompt sudah diperbarui di bawah. Salin, jalankan di AI pilihan Anda, lalu tempel JSON hasilnya.');
          return;
        }

        if (state.aiMode === 'direct' && !state.directApiKey.trim()) {
          switchEdTab('ai');
          setAiStatus('error', 'Masukkan Gemini API Key terlebih dahulu di mode "API Gemini Langsung", atau beralih ke Proxy Server / Manual.');
          return;
        }

        state.isGenerating = true;
        const labelTask = task === 'full' ? `RPM Lengkap (${state.form.pertemuan.length} pertemuan)`
          : task === 'pertemuan_single' ? `Pertemuan ${singleIdx + 1}`
          : task.toUpperCase();
        const modelLabel = state.aiMode === 'server' ? (state.serverModel || 'Server Default') : getDirectModelName();
        setAiStatus('loading', `AI sedang menyusun ${labelTask} untuk "${state.form.judulMateri}" (${modelLabel})...`);
        toggleAiButtons(true);

        try {
          const promptText = buildAiPrompt(task, singleIdx);
          let resultObj = null;
          let actualModel = modelLabel;

          if (state.aiMode === 'server') {
            const endpoint = (state.serverUrl || '/api/generate-rpm').trim();
            const headers = { 'Content-Type': 'application/json' };
            const accessToken = window.AppAuth?.session?.access_token;
            if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

            const resp = await fetch(endpoint, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                task,
                singleIdx,
                model: state.serverModel || undefined,
                systemPrompt: AI_SYSTEM_PROMPT,
                prompt: promptText,
                context: {
                  jenjang: state.form.jenjang,
                  kelas: state.form.kelasLabel,
                  fase: getFaseLetter(state.form.kelasLabel),
                  semester: state.form.semester,
                  mapel: getActiveMapel(),
                  materiPokok: state.form.judulMateri,
                  jumlahPertemuan: state.form.pertemuan.length,
                },
              }),
            });
            const raw = await resp.text();
            let parsedResp = null;
            try { parsedResp = JSON.parse(raw); } catch {}
            if (!resp.ok) {
              if (resp.status === 404) {
                throw new Error(`Endpoint "${endpoint}" tidak ditemukan (404). Pasang functions/api/generate-rpm.js di Cloudflare Pages, atau gunakan mode "API Gemini Langsung" / "Manual Copy-Paste".`);
              }
              throw new Error(parsedResp?.error || `Server mengembalikan status HTTP ${resp.status}.`);
            }
            actualModel = parsedResp?.model || actualModel;
            resultObj = parsedResp?.data || parsedResp;
          } else {
            const model = getDirectModelName();
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(state.directApiKey.trim())}`;
            const resp = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: AI_SYSTEM_PROMPT }] },
                contents: [{ role: 'user', parts: [{ text: promptText }] }],
                generationConfig: {
                  responseMimeType: 'application/json',
                  temperature: 0.65,
                  maxOutputTokens: 16384,
                },
              }),
            });
            const json = await resp.json().catch(() => null);
            if (!resp.ok) {
              throw new Error(json?.error?.message || `Gemini API menolak permintaan (HTTP ${resp.status}). Periksa API key & nama model.`);
            }
            const candidate = json?.candidates?.[0];
            if (!candidate) throw new Error('Gemini tidak mengembalikan teks. Coba ubah instruksi atau kurangi jumlah pertemuan.');
            const rawText = (candidate.content?.parts || []).map((p) => p.text || '').join('\n');
            const parsed = extractJsonSafely(rawText);
            if (!parsed.ok) throw new Error(parsed.error);
            actualModel = model;
            resultObj = parsed.data;
          }

          const applied = applyAiResult(resultObj, task, state.aiMode === 'server' ? 'Proxy Server' : 'Gemini Langsung', actualModel, singleIdx);
          if (!applied.ok) throw new Error(applied.error);
          setAiStatus('success', `Berhasil disusun & diterapkan: ${applied.summary}. Jangan lupa klik "Simpan Draft".`);
          window.AppSuite.toast(`AI selesai menyusun: ${applied.summary}!`, 'success');
        } catch (err) {
          setAiStatus('error', err?.message || 'Gagal menghubungi AI. Anda dapat beralih ke Manual Copy-Paste.');
          window.AppSuite.toast('Gagal generate AI.', 'error');
        } finally {
          state.isGenerating = false;
          toggleAiButtons(false);
        }
      }

      function toggleAiButtons(disabled) {
        const lock = isLocked();
        document.getElementById('btnGenFullAi').disabled = disabled || lock;
        document.getElementById('btnGenFullAi').textContent = disabled
          ? '⏳ Sedang menyusun dengan AI...'
          : '✨ Generate RPM Lengkap (Semua Bagian)';
        const tpAiBtn = document.getElementById('btnSuggestTpAi');
        if (tpAiBtn) {
          tpAiBtn.disabled = disabled || lock;
          tpAiBtn.textContent = disabled ? '⏳ Menyusun...' : '✨ Sarankan TP (AI)';
        }
        document.querySelectorAll('[data-aitask]').forEach((b) => { b.disabled = disabled || lock; });
        document.querySelectorAll('[data-ai-single]').forEach((b) => { b.disabled = disabled || lock; });
      }

      // -----------------------------------------------------------
      // DATABASE SUPABASE (rpm_documents)
      // -----------------------------------------------------------
      async function loadMyDocs() {
        state.loadError = '';
        const { data, error } = await window.sb
          .from('rpm_documents')
          .select('id, tahun_ajaran, semester, mapel, fase, kelas_label, judul_materi, doc_status, finalized_at, imported_from_legacy, updated_at, created_at')
          .eq('user_id', window.AppAuth.profile.id)
          .order('updated_at', { ascending: false });

        if (error) {
          state.loadError = error.message;
          renderErrorBanner();
          return;
        }
        state.docsList = data || [];
        document.getElementById('docsCountSpan').textContent = String(state.docsList.length);
        populateListTaFilter();
        renderDocsList();
      }

      async function openDocById(docId) {
        if (state.dirty) {
          const ok = await window.AppSuite.confirm('Ada perubahan belum disimpan pada dokumen saat ini. Tetap pindah dokumen?', 'Perubahan Belum Disimpan');
          if (!ok) return;
        }
        window.AppSuite.setSaveStatus('saving', 'Memuat...');
        const { data, error } = await window.sb
          .from('rpm_documents')
          .select('*')
          .eq('id', docId)
          .single();

        if (error || !data) {
          window.AppSuite.setSaveStatus('error');
          window.AppSuite.toast('Gagal membuka dokumen: ' + (error?.message || 'Tidak ditemukan'), 'error');
          return;
        }

        const p = data.payload && typeof data.payload === 'object' ? data.payload : {};
        const cfg = p.pengaturanCetak || {};
        const fresh = createEmptyForm();
        const inList = MAPEL_LIST.includes(data.mapel);

        state.activeDocId = data.id;
        state.docStatus = data.doc_status === 'final' ? 'final' : 'draft';
        state.finalizedAt = data.finalized_at || null;
        state.importedFromLegacy = Boolean(data.imported_from_legacy);
        state.undoSnapshot = null;

        state.form = {
          ...fresh,
          tahunAjaran: data.tahun_ajaran || fresh.tahunAjaran,
          semester: Number(data.semester) === 2 ? 2 : 1,
          jenjang: normalizeJenjang(cfg.jenjang || fresh.jenjang),
          kelasLabel: data.kelas_label || fresh.kelasLabel,
          mapelSelect: inList ? data.mapel : 'LAINNYA',
          mapelManual: inList ? '' : (data.mapel || ''),
          judulMateri: data.judul_materi || '',
          capaianPembelajaran: p.capaianPembelajaran || '',
          cpMeta: p.cpMeta && typeof p.cpMeta === 'object' ? { ...fresh.cpMeta, ...p.cpMeta } : fresh.cpMeta,
          atpMeta: p.atpMeta && typeof p.atpMeta === 'object' ? { ...fresh.atpMeta, ...p.atpMeta } : fresh.atpMeta,
          landasanRegulasi: p.landasanRegulasi || fresh.landasanRegulasi,
          tempatTanggal: cfg.tempatTanggal || fresh.tempatTanggal,
          jenisNipGuru: normalizeJenisNipGuru(cfg.jenisNipGuru || fresh.jenisNipGuru),
          tujuanPembelajaran: p.tujuanPembelajaran || '',
          dimensiProfilLulusan: Array.isArray(p.dimensiProfilLulusan) ? p.dimensiProfilLulusan : fresh.dimensiProfilLulusan,
          penonjolanKarakter: normalizePenonjolanKarakterText(p.penonjolanKarakter),
          ekspektasi: p.ekspektasi || fresh.ekspektasi,
          rhkId: p.rhkId || fresh.rhkId,
          indikatorKinerja: Array.isArray(p.indikatorKinerja) ? p.indikatorKinerja : fresh.indikatorKinerja,
          ukuranKertas: cfg.ukuranKertas === 'F4' ? 'F4' : 'A4',
          warnaUtama: normalizeHex(cfg.warnaUtama, '#065f46'),
          warnaAksen: normalizeHex(cfg.warnaAksen, '#1d4ed8'),
          warnaGelap: normalizeHex(cfg.warnaGelap, '#0b162c'),
          targetKognitif: p.targetKognitif || 'C3-C5',
          kedalamanOutput: p.kedalamanOutput || 'lengkap',
          gayaAsesmen: p.gayaAsesmen || 'diagnostik_formatif_sumatif',
          konteksLokal: p.konteksLokal || '',
          instruksiKhusus: p.instruksiKhusus || '',
          pertemuan: Array.isArray(p.pertemuan) && p.pertemuan.length ? p.pertemuan : fresh.pertemuan,
          desainPembelajaran: p.desainPembelajaran && typeof p.desainPembelajaran === 'object'
            ? { ...fresh.desainPembelajaran, ...p.desainPembelajaran }
            : fresh.desainPembelajaran,
          mediaAlatSumber: p.mediaAlatSumber && typeof p.mediaAlatSumber === 'object' ? { ...fresh.mediaAlatSumber, ...p.mediaAlatSumber } : fresh.mediaAlatSumber,
          diferensiasi: p.diferensiasi && typeof p.diferensiasi === 'object' ? { ...fresh.diferensiasi, ...p.diferensiasi } : fresh.diferensiasi,
          rubrikKktp: Array.isArray(p.rubrikKktp) ? p.rubrikKktp : [],
          bankSoalAsesmen: Array.isArray(p.bankSoalAsesmen) ? p.bankSoalAsesmen : [],
          lkpd: Array.isArray(p.lkpd)
            ? p.lkpd.map((l, idx) => ({
                ...l,
                pertemuanNo: Number(l?.pertemuanNo) || idx + 1,
                judul: String(l?.judul || '').trim(),
                tujuanSingkat: String(l?.tujuanSingkat || '').trim(),
                fokusLiterasi: String(l?.fokusLiterasi || '').trim(),
                fokusNumerasi: String(l?.fokusNumerasi || '').trim(),
                alatBahan: String(l?.alatBahan || '').trim(),
                petunjukBelajar: String(l?.petunjukBelajar || '').trim(),
                langkahKerja: String(l?.langkahKerja || '').trim(),
                pertanyaanPanduan: String(l?.pertanyaanPanduan || '').trim(),
                pertanyaanDiskusiRefleksi: String(l?.pertanyaanDiskusiRefleksi || '').trim(),
                latihanTerstruktur: String(l?.latihanTerstruktur || '').trim(),
              }))
            : [],
          glosarium: Array.isArray(p.glosarium) ? p.glosarium : [],
          aiMeta: p.aiMeta && typeof p.aiMeta === 'object' ? p.aiMeta : fresh.aiMeta,
        };
// Setelah state.form di-hydrate dari payload Supabase (p)
const rawPert = Array.isArray(state.form.pertemuan) ? state.form.pertemuan : [];
if (p.metodeDefaultUnit && METODE_OPTIONS.includes(p.metodeDefaultUnit)) {
  state.form.metodeDefaultUnit = p.metodeDefaultUnit;
} else if (rawPert.length) {
  const freq = new Map();
  rawPert.forEach((item) => {
    const m = normalizeMetode(item.metode, 0);
    freq.set(m, (freq.get(m) || 0) + 1);
  });
  state.form.metodeDefaultUnit = [...freq.entries()].sort((a, b) => b[1] - a[1])[0][0];
}
state.form.metodeCadanganUnit = METODE_OPTIONS.includes(p.metodeCadanganUnit) ? p.metodeCadanganUnit : '';
state.form.metodeKetigaUnit = METODE_OPTIONS.includes(p.metodeKetigaUnit) ? p.metodeKetigaUnit : '';
state.form.pertemuan = rawPert.map((item, idx) => {
  const m = normalizeMetode(item.metode, idx);
  const hasFlag = typeof item.overrideMetode === 'boolean';
  const isOverride = hasFlag ? item.overrideMetode : (m !== state.form.metodeDefaultUnit);
  return {
    ...item,
    no: idx + 1,
    metode: isOverride ? m : state.form.metodeDefaultUnit,
    overrideMetode: isOverride,
    alasanOverride: isOverride ? String(item.alasanOverride || 'Data dokumen lama') : '',
  };
});
        state.dirty = false;
        state.atpFileName = state.form.atpMeta.namaFile || '';
   state.atpRawText = state.form.atpMeta.rawExcerpt || '';
   state.atpUnits = state.form.atpMeta.selectedUnit ? [state.form.atpMeta.selectedUnit] : [];
   state.atpDetectedInfo = null;
   state.atpTruncated = false;
   state.atpStatus = (state.form.atpMeta.selectedUnit || state.atpRawText) ? 'ok' : 'idle';
   state.atpMessage = state.form.atpMeta.selectedUnit ? `ATP Aktif: ${state.form.atpMeta.selectedUnit.judulMateri}` : '';
        state.atpPdfBase64 = '';
        state.atpPdfMime = '';
        syncDomFromState();
        updateTopBadges();
        renderDocsList();
        renderPreview();
        state.cpAutoFilled = p.cpMeta?.source === 'supabase_cp_referensi';
     loadAndSyncCp({ autoApply: false, silent: true, skipDirty: true });
        window.AppSuite.setSaveStatus('idle', 'Tersinkron');
        document.getElementById('docsPanel').classList.add('hidden');
      }

      function buildDbPayload() {
        const f = state.form;
        const rhk = RHK_DATA.find((r) => r.id === f.rhkId) || RHK_DATA[0];
        return {
          tahun_ajaran: f.tahunAjaran.trim() || '2026/2027',
          semester: Number(f.semester) === 2 ? 2 : 1,
          mapel: getActiveMapel(),
          fase: getFaseLetter(f.kelasLabel), // 'A'..'F' agar selaras supervisi.html
          kelas_label: f.kelasLabel,
          judul_materi: f.judulMateri.trim(),
          payload: {
            landasanRegulasi: f.landasanRegulasi.trim(),
            capaianPembelajaran: f.capaianPembelajaran.trim(),
            cpMeta: { ...f.cpMeta },
            atpMeta: {
           namaFile: f.atpMeta?.namaFile || state.atpFileName || '',
           gunakanDalamAi: f.atpMeta?.gunakanDalamAi !== false,
           selectedUnit: f.atpMeta?.selectedUnit || null,
           rawExcerpt: (state.atpRawText || f.atpMeta?.rawExcerpt || '').slice(
             0,
             f.atpMeta?.selectedUnit ? 2000 : MAX_ATP_DB_EXCERPT_CHARS
           ),
         },
            ekspektasi: f.ekspektasi.trim(),
            konteksLokal: f.konteksLokal.trim(),
            instruksiKhusus: f.instruksiKhusus.trim(),
            targetKognitif: f.targetKognitif,
            kedalamanOutput: f.kedalamanOutput,
            gayaAsesmen: f.gayaAsesmen,
            dimensiProfilLulusan: [...f.dimensiProfilLulusan],
            penonjolanKarakter: (f.penonjolanKarakter || '').trim(),
            rhkId: f.rhkId,
            rhkTitle: rhk.title,
            indikatorKinerja: [...f.indikatorKinerja],
            tujuanPembelajaran: f.tujuanPembelajaran.trim(),
              metodeDefaultUnit: f.metodeDefaultUnit,
            metodeCadanganUnit: f.metodeCadanganUnit,
            pertemuan: f.pertemuan.map((p, idx) => ({ ...p, no: idx + 1 })),
            desainPembelajaran: { ...f.desainPembelajaran },
            mediaAlatSumber: { ...f.mediaAlatSumber },
            diferensiasi: { ...f.diferensiasi },
            rubrikKktp: [...f.rubrikKktp],
            bankSoalAsesmen: [...f.bankSoalAsesmen],
            lkpd: [...f.lkpd],
            glosarium: [...f.glosarium],
            pengaturanCetak: {
              jenjang: f.jenjang,
              ukuranKertas: f.ukuranKertas,
              warnaUtama: f.warnaUtama,
              warnaAksen: f.warnaAksen,
              warnaGelap: f.warnaGelap,
              tempatTanggal: f.tempatTanggal.trim(),
                jenisNipGuru: normalizeJenisNipGuru(f.jenisNipGuru),
            },
            aiMeta: { ...f.aiMeta },
          },
        };
      }

      async function saveDraft(forceCreateNew = false) {
        if (isLocked() && !forceCreateNew) {
          window.AppSuite.toast('Dokumen berstatus Fix tidak dapat diedit. Klik "Buka Revisi" terlebih dahulu.', 'error');
          return false;
        }
        if (!state.form.judulMateri.trim()) {
          switchEdTab('identitas');
          document.getElementById('inMateriPokok').focus();
          window.AppSuite.toast('Isi Judul / Materi Pokok sebelum menyimpan.', 'error');
          return false;
        }

        const btn = document.getElementById('saveDraftBtn');
        btn.disabled = true;
        window.AppSuite.setSaveStatus('saving');

        try {
          const row = buildDbPayload();
          let saved;
          if (!state.activeDocId || forceCreateNew) {
            const { data, error } = await window.sb
              .from('rpm_documents')
              .insert({
                ...row,
                user_id: window.AppAuth.profile.id,
                doc_status: 'draft',
                imported_from_legacy: Boolean(state.importedFromLegacy),
              })
              .select('id, doc_status, finalized_at')
              .single();
            if (error) throw error;
            saved = data;
          } else {
            const { data, error } = await window.sb
              .from('rpm_documents')
              .update(row)
              .eq('id', state.activeDocId)
              .select('id, doc_status, finalized_at')
              .single();
            if (error) throw error;
            saved = data;
          }
          state.activeDocId = saved.id;
          state.docStatus = saved.doc_status === 'final' ? 'final' : 'draft';
          state.finalizedAt = saved.finalized_at || null;
          state.dirty = false;

          updateTopBadges();
          await loadMyDocs();
          window.AppSuite.setSaveStatus('saved', 'Tersimpan');
          window.AppSuite.toast('Draft RPM berhasil disimpan ke Supabase.', 'success');
          return true;
        } catch (err) {
          window.AppSuite.setSaveStatus('error');
          window.AppSuite.toast('Gagal menyimpan RPM: ' + err.message, 'error');
          return false;
        } finally {
          btn.disabled = isLocked();
        }
      }

      async function handleToggleFixStatus() {
        if (!state.activeDocId) {
          const ok = await saveDraft();
          if (!ok) return;
        } else if (state.dirty && !isLocked()) {
          const ok = await saveDraft();
          if (!ok) return;
        }
        const nextStatus = isLocked() ? 'draft' : 'final';
        try {
          const updated = await window.AppSuite.setDocumentStatus('rpm_documents', state.activeDocId, nextStatus);
          if (!updated) return;
          state.docStatus = updated.doc_status === 'final' ? 'final' : 'draft';
          state.finalizedAt = updated.finalized_at || null;
          state.dirty = false;
          syncDomFromState();
          updateTopBadges();
          await loadMyDocs();
        } catch {}
      }

      async function duplicateDoc(docId) {
        const { data, error } = await window.sb.from('rpm_documents').select('*').eq('id', docId).single();
        if (error || !data) {
          window.AppSuite.toast('Gagal menduplikasi dokumen.', 'error');
          return;
        }
        const { error: insErr } = await window.sb.from('rpm_documents').insert({
          user_id: window.AppAuth.profile.id,
          tahun_ajaran: data.tahun_ajaran,
          semester: data.semester,
          mapel: data.mapel,
          fase: data.fase,
          kelas_label: data.kelas_label,
          judul_materi: `${data.judul_materi} (Salinan)`,
          payload: data.payload,
          doc_status: 'draft',
          imported_from_legacy: false,
        });
        if (insErr) {
          window.AppSuite.toast('Gagal membuat salinan: ' + insErr.message, 'error');
          return;
        }
        window.AppSuite.toast('Salinan Draft RPM berhasil dibuat.', 'success');
        await loadMyDocs();
      }

      async function deleteDoc(docId, title, status) {
        if (status === 'final') {
          window.AppSuite.toast('Dokumen Fix harus dikembalikan ke Draft dulu sebelum dihapus.', 'error');
          return;
        }
        const ok = await window.AppSuite.confirm(`Hapus draft RPM "${title}" secara permanen?`, 'Hapus Draft');
        if (!ok) return;
        const { error } = await window.sb.from('rpm_documents').delete().eq('id', docId);
        if (error) {
          window.AppSuite.toast('Gagal menghapus: ' + error.message, 'error');
          return;
        }
        if (state.activeDocId === docId) {
          state.activeDocId = null;
          state.docStatus = 'draft';
          state.finalizedAt = null;
          state.dirty = false;
          state.form = createEmptyForm();
          syncDomFromState();
          updateTopBadges();
          renderPreview();
        }
        window.AppSuite.toast('Draft RPM dihapus.', 'success');
        await loadMyDocs();
      }

      // -----------------------------------------------------------
      // IMPOR DRAFT LAMA (localStorage generator_rpm_suite_state_v2)
      // -----------------------------------------------------------
      async function importLegacyRpm() {
        const info = window.AppSuite.inspectLegacyDraft();
        if (!info.exists || !info.data) {
          window.AppSuite.showLegacySummaryModal();
          return;
        }
        const d = info.data;
        const rpm = d.rpm || d.rpmState || d;
        const materi = String(rpm.materiPokok || d.materiPokok || '').trim();
        if (!materi && !d.pertemuan && !d.pertemuanState) {
          window.AppSuite.showLegacySummaryModal();
          return;
        }
        const ok = await window.AppSuite.confirm(
          `Muat draft lokal lama "${materi || 'Modul RPM'}" ke editor sebagai dokumen Draft baru?`,
          'Impor Draft Lama'
        );
        if (!ok) return;

        const fresh = createEmptyForm();
        const oldMapel = String(d.identity?.mapel || d.suiteIdentity?.mapel || fresh.mapelSelect).trim();
        const inList = MAPEL_LIST.includes(oldMapel);
        const oldPert = Array.isArray(d.pertemuan || d.pertemuanState) ? (d.pertemuan || d.pertemuanState) : [];
        const oldAi = d.aiContent || d.aiContentState || null;

        state.activeDocId = null;
        state.docStatus = 'draft';
        state.finalizedAt = null;
        state.importedFromLegacy = true;

        state.form = {
          ...fresh,
          mapelSelect: inList ? oldMapel : 'LAINNYA',
          mapelManual: inList ? '' : oldMapel,
          judulMateri: materi || 'Draft RPM Impor',
          tujuanPembelajaran: String(rpm.tujuanPembelajaran || d.tujuanPembelajaran || '').trim(),
          landasanRegulasi: String(rpm.landasanRegulasi || fresh.landasanRegulasi).trim(),
          ekspektasi: String(rpm.ekspektasi || fresh.ekspektasi).trim(),
          dimensiProfilLulusan: Array.isArray(rpm.selectedDimensi) ? rpm.selectedDimensi : fresh.dimensiProfilLulusan,
          rhkId: rpm.selectedRhkId || fresh.rhkId,
          indikatorKinerja: Array.isArray(rpm.selectedIndikator) ? rpm.selectedIndikator : fresh.indikatorKinerja,
         pertemuan: fresh.pertemuan,
          glosarium: Array.isArray(oldAi?.glosarium) ? oldAi.glosarium : [],
          aiMeta: oldAi ? { aktif: true, sumber: 'Impor Draft Lama', model: '-', diperbaruiPada: new Date().toISOString() } : fresh.aiMeta,
        };
          if (oldPert.length) {
       state.form.pertemuan = oldPert.map((p, idx) => {
         const aiItem = oldAi?.pertemuan?.[idx];
         const merged = { ...(aiItem || {}), ...p };
         const hasCustomMetode = Boolean(merged.metode);
         const normM = hasCustomMetode ? normalizeMetode(merged.metode, idx) : state.form.metodeDefaultUnit;
         return mapAiPertemuanItem(merged, idx, {
           durasi: p.durasi || fresh.defaultDurasi,
           metode: normM,
           overrideMetode: normM !== state.form.metodeDefaultUnit,
           alasanOverride: normM !== state.form.metodeDefaultUnit ? 'Impor draft lama' : '',
         });
       });
     }
     syncMetodeInheritance(state.form);
        state.dirty = true;
        syncDomFromState();
        updateTopBadges();
        renderPreview();
        window.AppSuite.toast('Draft lama dimuat. Klik "Simpan Draft" untuk menyimpannya ke Supabase.', 'success');
      }

      // -----------------------------------------------------------
      // RENDER UI & FORM SYNC
      // -----------------------------------------------------------
      function renderErrorBanner() {
        const mount = document.getElementById('errorBannerMount');
        if (!state.loadError) { mount.innerHTML = ''; return; }
        mount.innerHTML = `
          <div class="r-banner error">
            <span><strong>Gagal membaca tabel rpm_documents:</strong> ${esc(state.loadError)}</span>
            <button type="button" class="btn btn-sm btn-secondary" id="retryLoadDocsBtn">Coba Lagi</button>
          </div>`;
        document.getElementById('retryLoadDocsBtn')?.addEventListener('click', loadMyDocs);
      }

      function updateTopBadges() {
        const locked = isLocked();
        document.getElementById('statusBadgeMount').innerHTML = state.activeDocId
          ? window.AppSuite.docStatusBadge(state.docStatus)
          : '<span class="badge badge-draft">Belum Disimpan</span>';
        document.getElementById('docModeChip').textContent = state.activeDocId
          ? (locked ? `Fix · ${window.AppSuite.formatDateTimeID(state.finalizedAt)}` : 'Draft Tersimpan')
          : 'Dokumen Baru';
        document.getElementById('dirtyChip').classList.toggle('hidden', !state.dirty || locked);

        const aiChip = document.getElementById('aiActiveChip');
        aiChip.classList.toggle('hidden', !state.form.aiMeta?.aktif);
        if (state.form.aiMeta?.aktif) {
          aiChip.textContent = `✨ AI: ${state.form.aiMeta.sumber}`;
        }

        const fixBtn = document.getElementById('toggleFixBtn');
        fixBtn.textContent = locked ? 'Buka Revisi (Draft)' : 'Konfirmasi Fix';
        document.getElementById('saveDraftBtn').disabled = locked;

        const lockMount = document.getElementById('lockBannerMount');
        lockMount.innerHTML = locked
          ? `<div class="r-banner lock">
              <div><strong>Dokumen berstatus Fix / Terkirim ke Kepala Sekolah (Read-Only).</strong> Untuk mengedit kembali, klik <strong>Buka Revisi (Draft)</strong> — Kepala Sekolah tidak akan melihatnya sampai Anda mengonfirmasi ulang.</div>
              <button type="button" class="btn btn-sm btn-secondary" id="unlockQuickBtn">Buka Revisi</button>
            </div>`
          : '';
        document.getElementById('unlockQuickBtn')?.addEventListener('click', handleToggleFixStatus);
      }

      function populateListTaFilter() {
        const sel = document.getElementById('listFilterTa');
        const cur = sel.value || 'all';
        const tas = [...new Set(state.docsList.map((d) => d.tahun_ajaran).filter(Boolean))].sort((a, b) => b.localeCompare(a));
        sel.innerHTML = `<option value="all">Semua TA</option>` + tas.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
        sel.value = [...sel.options].some((o) => o.value === cur) ? cur : 'all';
      }

      function renderDocsList() {
        const mount = document.getElementById('docsGridMount');
        const ta = document.getElementById('listFilterTa').value || 'all';
        const st = document.getElementById('listFilterStatus').value || 'all';
        const q = (document.getElementById('listSearchInput').value || '').trim().toLowerCase();

        const filtered = state.docsList.filter((d) => {
          if (ta !== 'all' && d.tahun_ajaran !== ta) return false;
          if (st !== 'all' && d.doc_status !== st) return false;
          if (q && !`${d.judul_materi} ${d.mapel} ${d.kelas_label}`.toLowerCase().includes(q)) return false;
          return true;
        });

        if (!filtered.length) {
          mount.innerHTML = `<div class="muted" style="grid-column:1/-1; padding:14px; text-align:center;">${state.docsList.length ? 'Tidak ada dokumen yang cocok dengan filter.' : 'Belum ada dokumen RPM tersimpan. Susun lalu klik "Simpan Draft".'}</div>`;
          return;
        }
        mount.innerHTML = filtered.map((d) => `
          <div class="doc-card ${d.id === state.activeDocId ? 'is-active' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
              ${window.AppSuite.docStatusBadge(d.doc_status)}
              <span class="muted" style="font-size:0.7rem;">TA ${esc(d.tahun_ajaran)} · S${d.semester}</span>
            </div>
            <div class="doc-card-title">${esc(d.judul_materi || '(Tanpa Judul)')}</div>
            <div class="doc-card-meta">${esc(d.mapel)} · ${esc(d.kelas_label)} (Fase ${esc(d.fase)})</div>
            <div class="doc-card-meta">Update: ${esc(window.AppSuite.formatDateTimeID(d.updated_at))}</div>
            <div class="doc-card-actions">
              <button type="button" class="btn btn-sm btn-emerald" data-open-doc="${esc(d.id)}">Buka</button>
              <button type="button" class="btn btn-sm btn-secondary" data-dup-doc="${esc(d.id)}">Duplikat</button>
              ${d.doc_status === 'draft' ? `<button type="button" class="btn btn-sm btn-danger-soft" data-del-doc="${esc(d.id)}" data-del-title="${esc(d.judul_materi)}">Hapus</button>` : ''}
            </div>
          </div>`).join('');
      }

      function renderKelasOptions() {
        const sel = document.getElementById('inKelas');
        const opts = KELAS_BY_JENJANG[state.form.jenjang] || KELAS_BY_JENJANG.SMP;
        sel.innerHTML = opts.map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join('');
        if (!opts.includes(state.form.kelasLabel)) state.form.kelasLabel = opts[0];
        sel.value = state.form.kelasLabel;
        document.getElementById('faseLabelInfo').textContent = `Fase ${getFaseLetter(state.form.kelasLabel)}`;
      }

      function renderMapelOptions() {
        const sel = document.getElementById('inMapel');
        sel.innerHTML = MAPEL_LIST.map((m) => `<option value="${esc(m)}">${m === 'LAINNYA' ? 'Lainnya (tulis manual)...' : esc(m)}</option>`).join('');
        sel.value = state.form.mapelSelect;
        document.getElementById('mapelManualWrap').classList.toggle('hidden', state.form.mapelSelect !== 'LAINNYA');
        document.getElementById('rumpunChip').textContent = detectRumpunProfile(getActiveMapel()).label;
      }

      function renderDimensiAndRhk() {
        const locked = isLocked();
        document.getElementById('dimensiMount').innerHTML = DIMENSI_LIST.map((dim) => `
          <label class="check-item">
            <input type="checkbox" value="${esc(dim)}" class="cb-dim" ${state.form.dimensiProfilLulusan.includes(dim) ? 'checked' : ''} ${locked ? 'disabled' : ''}>
            <span>${esc(dim)}</span>
          </label>`).join('');

        const rhkSel = document.getElementById('inRhkSelect');
        rhkSel.innerHTML = RHK_DATA.map((r) => `<option value="${esc(r.id)}">${esc(r.title)}</option>`).join('');
        if (!RHK_DATA.some((r) => r.id === state.form.rhkId)) state.form.rhkId = RHK_DATA[0].id;
        rhkSel.value = state.form.rhkId;
        const rhk = RHK_DATA.find((r) => r.id === state.form.rhkId) || RHK_DATA[0];

        document.getElementById('indikatorMount').innerHTML = rhk.indikator.map((ind) => `
          <label class="check-item">
            <input type="checkbox" value="${esc(ind)}" class="cb-ind" ${state.form.indikatorKinerja.includes(ind) ? 'checked' : ''} ${locked ? 'disabled' : ''}>
            <span style="font-weight:500;">${esc(ind)}</span>
          </label>`).join('');
      }

      function renderColorPresets() {
        const curP = normalizeHex(state.form.warnaUtama, '#065f46');
        const curA = normalizeHex(state.form.warnaAksen, '#1d4ed8');
        document.getElementById('colorPresetMount').innerHTML = COLOR_PRESETS.map((p) => `
          <button type="button" class="swatch-btn ${curP === p.primary && curA === p.accent ? 'is-active' : ''}" data-preset="${esc(p.id)}" ${isLocked() ? 'disabled' : ''}>
            <span class="swatch-dot" style="background:${p.primary};"></span>
            <span class="swatch-dot" style="background:${p.accent};"></span>
            ${esc(p.name)}
          </button>`).join('');
      }

      function renderTpSuggestions() {
        const materi = state.form.judulMateri.trim() || 'Materi Pokok';
        const mapel = getActiveMapel();
        const rumpun = detectRumpunProfile(mapel);
        tpSuggestions = rumpun.tpTemplates(materi, mapel);
        document.getElementById('tpSuggestionsBox').innerHTML = tpSuggestions.map((t, i) => `
          <button type="button" class="tp-chip" data-append-tp="${i}">+ ${esc(t)}</button>`).join('');
      }

      function renderUnitMetodeSelects() {
  const defSel = document.getElementById('inMetodeDefaultUnit');
  const cadSel = document.getElementById('inMetodeCadanganUnit');
  if (defSel) {
    defSel.innerHTML = METODE_OPTIONS.map((m) =>
      `<option value="${esc(m)}" ${state.form.metodeDefaultUnit === m ? 'selected' : ''}>${esc(m)}</option>`
    ).join('');
  }
  if (cadSel) {
    cadSel.innerHTML = `<option value="">— Otomatis / Tidak pakai —</option>` + METODE_OPTIONS.map((m) =>
      `<option value="${esc(m)}" ${state.form.metodeCadanganUnit === m ? 'selected' : ''}>${esc(m)}</option>`
    ).join('');
  }
}

function renderMetodeGuardrail() {
  const mount = document.getElementById('metodeGuardrailMount');
  if (!mount) return;
  const locked = isLocked();
  const stats = analyzeMetodeDiversity(state.form.pertemuan);
  const missingNote = stats.missingReasons.length
    ? `<div><b>Catatan alasan:</b> Override pada Pertemuan ${stats.missingReasons.join(', ')} belum disertai alasan khusus.</div>`
    : '';
  const showRatakanBatas = stats.level === 'warn' && stats.maxAllowed >= 2;
  const showActions = stats.level === 'warn' || (stats.level === 'info' && stats.uniqueCount > 1);

  mount.innerHTML = `
    <div class="metode-guardrail is-${stats.level}">
      <div>${esc(stats.message)}</div>
      ${missingNote}
      ${showActions ? `
        <div class="metode-guardrail-actions">
          ${showRatakanBatas ? `<button type="button" class="btn btn-sm btn-secondary" id="btnRatakanMetode" ${locked ? 'disabled' : ''}>Ratakan ke maks. ${stats.maxAllowed} model</button>` : ''}
          <button type="button" class="btn btn-sm ${showRatakanBatas ? 'btn-ghost' : 'btn-secondary'}" id="btnRatakanSatuModel" ${locked ? 'disabled' : ''}>Semua ke 1 model</button>
        </div>` : ''}
    </div>`;
}

function renderPertemuanEditor() {
  const locked = isLocked();
  syncMetodeInheritance(state.form);
  renderUnitMetodeSelects();
  renderMetodeGuardrail();

  document.getElementById('inJumlahPertemuan').value = String(state.form.pertemuan.length);
  document.getElementById('pertemuanListMount').innerHTML = state.form.pertemuan.map((p, idx) => {
    const effMetode = getEffectiveMetode(p);
    const sync = validateMetodeActivity(p);
    const pillCls = sync.status === 'ok' ? 'is-ok' : sync.status === 'warn' ? 'is-warn' : 'is-neutral';

    return `
    <div class="p-card">
      <div class="p-card-top">
        <span class="p-num">${idx + 1}</span>
        <strong style="font-size:0.82rem;">Pertemuan ${idx + 1}</strong>
        ${p.isAi ? '<span class="p-ai-badge">✨ AI</span>' : ''}
        <div style="margin-left:auto; display:flex; gap:4px;">
          <button type="button" class="btn btn-sm btn-secondary" data-ai-single="${idx}" ${locked || state.isGenerating ? 'disabled' : ''}>✨ AI P${idx + 1}</button>
          ${state.form.pertemuan.length > 1 ? `<button type="button" class="btn btn-sm btn-danger-soft" data-del-p="${idx}" ${locked ? 'disabled' : ''}>Hapus</button>` : ''}
        </div>
      </div>

      <div class="f-grid">
        <label class="f-field">Durasi
          <input type="text" data-p-idx="${idx}" data-p-field="durasi" value="${esc(p.durasi || '')}" ${locked ? 'disabled' : ''}>
        </label>
        <label class="f-field">Sub-Materi / Fokus Utama
          <input type="text" data-p-idx="${idx}" data-p-field="subMateri" value="${esc(p.subMateri || '')}" placeholder="Kosongkan agar ditentukan otomatis oleh AI" ${locked ? 'disabled' : ''}>
        </label>

        <div class="p-metode-box">
          <div class="p-metode-head">
            <span>
              Metode aktif: <strong>${esc(effMetode)}</strong>
              <span class="muted">(${p.overrideMetode ? 'Override khusus' : 'Default unit'})</span>
            </span>
            <label class="p-override-toggle">
              <input type="checkbox" data-p-idx="${idx}" data-p-field="overrideMetode" ${p.overrideMetode ? 'checked' : ''} ${locked ? 'disabled' : ''}>
              Override khusus pertemuan ini
            </label>
          </div>

          ${p.overrideMetode ? `
            <div class="p-override-fields">
              <label class="f-field">Metode Override
                <select data-p-idx="${idx}" data-p-field="metode" ${locked ? 'disabled' : ''}>
                  ${METODE_OPTIONS.map((m) => `<option value="${esc(m)}" ${effMetode === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
                </select>
              </label>
              <label class="f-field">Alasan Override (disarankan wajib)
                <input type="text" data-p-idx="${idx}" data-p-field="alasanOverride" value="${esc(p.alasanOverride || '')}" placeholder="Mis. pertemuan penutup pakai PjBL" ${locked ? 'disabled' : ''}>
              </label>
            </div>` : ''}

          <div class="p-sync-row">
            <span class="sync-pill ${pillCls}">${sync.status === 'ok' ? '✓' : sync.status === 'warn' ? '⚠' : '•'} ${esc(sync.label)}</span>
            ${sync.status === 'warn' ? `<button type="button" class="btn btn-sm btn-ghost" data-inject-trigger="${idx}" ${locked ? 'disabled' : ''}>+ Sisipkan elemen wajib</button>` : ''}
          </div>
        </div>
      </div>

      ${p.isAi ? `
        <details style="font-size:0.74rem; color:#334155;">
          <summary style="cursor:pointer; font-weight:700; color:#3730a3;">Edit Rincian Aktivitas Pertemuan ${idx + 1}</summary>
          <div class="f-grid" style="margin-top:6px;">
            <label class="f-field f-col-full">Pemantik<textarea rows="2" data-p-idx="${idx}" data-p-field="pemantik" ${locked ? 'disabled' : ''}>${esc(p.pemantik || '')}</textarea></label>
            <label class="f-field f-col-full">Pendahuluan (format: 2 baris <code>Guru: ...</code> / <code>Murid: ...</code>)<textarea rows="2" data-p-idx="${idx}" data-p-field="apersepsi" ${locked ? 'disabled' : ''}>${esc(p.apersepsi || '')}</textarea></label>
            <label class="f-field f-col-full">Tahap Memahami (<code>Guru: ...</code> / <code>Murid: ...</code>)<textarea rows="3" data-p-idx="${idx}" data-p-field="eksplorasi" ${locked ? 'disabled' : ''}>${esc(p.eksplorasi || '')}</textarea></label>
            <label class="f-field f-col-full">Tahap Mengaplikasikan (<code>Guru: ...</code> / <code>Murid: ...</code>)<textarea rows="3" data-p-idx="${idx}" data-p-field="aplikasi" ${locked ? 'disabled' : ''}>${esc(p.aplikasi || '')}</textarea></label>
            <label class="f-field f-col-full">Tahap Merefleksikan (<code>Guru: ...</code> / <code>Murid: ...</code>)<textarea rows="2" data-p-idx="${idx}" data-p-field="refleksi" ${locked ? 'disabled' : ''}>${esc(p.refleksi || '')}</textarea></label>
            <label class="f-field f-col-full">Penutup (<code>Guru: ...</code> / <code>Murid: ...</code>)<textarea rows="2" data-p-idx="${idx}" data-p-field="penutup" ${locked ? 'disabled' : ''}>${esc(p.penutup || '')}</textarea></label>
            <label class="f-field f-col-full">7 Kebiasaan Anak Indonesia Hebat (1–2 relevan)<textarea rows="2" data-p-idx="${idx}" data-p-field="kebiasaanHebat" placeholder="Contoh: Gemar Belajar: ...; Bermasyarakat: ..." ${locked ? 'disabled' : ''}>${esc(p.kebiasaanHebat || '')}</textarea></label>
            <label class="f-field f-col-full">Ice Breaking Kontekstual (opsional, kosongkan bila tidak perlu)<input type="text" data-p-idx="${idx}" data-p-field="iceBreaking" value="${esc(p.iceBreaking || '')}" placeholder="Kosongkan jika pertemuan ini tanpa ice breaking" ${locked ? 'disabled' : ''}></label>
            <label class="f-field">Bukti Belajar / Produk<input type="text" data-p-idx="${idx}" data-p-field="produkBukti" value="${esc(p.produkBukti || '')}" ${locked ? 'disabled' : ''}></label>
            <label class="f-field">Asesmen Formatif<input type="text" data-p-idx="${idx}" data-p-field="asesmenFormatif" value="${esc(p.asesmenFormatif || '')}" ${locked ? 'disabled' : ''}></label>
          </div>
        </details>` : ''}
    </div>`;
  }).join('');
}
      function renderLampiranEditors() {
        const locked = isLocked();
        const dpVal = state.form.desainPembelajaran || {};
        const setIfExist = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
        setIfExist('inDesainLintas', dpVal.lintasDisiplin);
        setIfExist('inDesainKemitraan', dpVal.kemitraan);
        setIfExist('inDesainLingkungan', dpVal.lingkungan);
        setIfExist('inDesainDigital', dpVal.pemanfaatanDigital);
        setIfExist('inDesainLiterasi', dpVal.literasi);
        setIfExist('inDesainNumerasi', dpVal.numerasi);
        document.getElementById('inMedia').value = state.form.mediaAlatSumber.media || '';
        document.getElementById('inAlatBahan').value = state.form.mediaAlatSumber.alatBahan || '';
        document.getElementById('inSumberBelajar').value = state.form.mediaAlatSumber.sumberBelajar || '';
        document.getElementById('inDifKonten').value = state.form.diferensiasi.konten || '';
        document.getElementById('inDifProses').value = state.form.diferensiasi.proses || '';
        document.getElementById('inDifProduk').value = state.form.diferensiasi.produk || '';
        document.getElementById('inRemedial').value = state.form.diferensiasi.remedial || '';
        document.getElementById('inPengayaan').value = state.form.diferensiasi.pengayaan || '';

        // KKTP
        const kktpMount = document.getElementById('kktpEditorMount');
        kktpMount.innerHTML = !state.form.rubrikKktp.length
          ? '<p class="muted" style="font-size:0.76rem; margin:0;">Otomatis disusun dari daftar TP. Klik "✨ AI Isi" atau "Salin dari TP" untuk menyunting deskripsi rubrik spesifik.</p>'
          : state.form.rubrikKktp.map((r, i) => `
            <div class="ed-item">
              <div class="ed-item-head">
                <strong style="font-size:0.76rem;">KKTP ${i + 1}</strong>
                <button type="button" class="btn btn-sm btn-danger-soft" data-del-kktp="${i}" ${locked ? 'disabled' : ''}>Hapus</button>
              </div>
              <input type="text" data-kktp-idx="${i}" data-kktp-field="tp" value="${esc(r.tp)}" placeholder="Tujuan Pembelajaran..." style="padding:5px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.76rem;" ${locked ? 'disabled' : ''}>
              <div class="f-grid">
                <textarea rows="2" data-kktp-idx="${i}" data-kktp-field="perluBimbingan" placeholder="1: Perlu Bimbingan" style="padding:5px; font-size:0.73rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(r.perluBimbingan)}</textarea>
                <textarea rows="2" data-kktp-idx="${i}" data-kktp-field="cukup" placeholder="2: Cukup" style="padding:5px; font-size:0.73rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(r.cukup)}</textarea>
                <textarea rows="2" data-kktp-idx="${i}" data-kktp-field="baik" placeholder="3: Baik (Tuntas)" style="padding:5px; font-size:0.73rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(r.baik)}</textarea>
                <textarea rows="2" data-kktp-idx="${i}" data-kktp-field="sangatBaik" placeholder="4: Sangat Baik" style="padding:5px; font-size:0.73rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(r.sangatBaik)}</textarea>
              </div>
            </div>`).join('');

        // Bank Soal
        const soalMount = document.getElementById('soalEditorMount');
        soalMount.innerHTML = !state.form.bankSoalAsesmen.length
          ? '<p class="muted" style="font-size:0.76rem; margin:0;">Belum ada bank soal. Klik "✨ AI Isi" atau "+ Soal".</p>'
          : state.form.bankSoalAsesmen.map((s, i) => `
            <div class="ed-item">
              <div class="ed-item-head">
                <strong style="font-size:0.76rem;">Soal ${i + 1}</strong>
                <button type="button" class="btn btn-sm btn-danger-soft" data-del-soal="${i}" ${locked ? 'disabled' : ''}>Hapus</button>
              </div>
              <div class="f-grid">
                <input type="text" data-soal-idx="${i}" data-soal-field="jenis" value="${esc(s.jenis)}" placeholder="Formatif / Sumatif" style="padding:5px; font-size:0.75rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>
                <input type="text" data-soal-idx="${i}" data-soal-field="level" value="${esc(s.level)}" placeholder="C3 / C4 / C5" style="padding:5px; font-size:0.75rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>
              </div>
              <textarea rows="2" data-soal-idx="${i}" data-soal-field="pertanyaan" placeholder="Pertanyaan..." style="padding:5px; font-size:0.75rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(s.pertanyaan)}</textarea>
              <textarea rows="2" data-soal-idx="${i}" data-soal-field="jawabanAtauKunci" placeholder="Kunci jawaban / pedoman penskoran..." style="padding:5px; font-size:0.73rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(s.jawabanAtauKunci)}</textarea>
            </div>`).join('');

      // LKPD
        const lkpdMount = document.getElementById('lkpdEditorMount');
        lkpdMount.innerHTML = !state.form.lkpd.length
          ? '<p class="muted" style="font-size:0.76rem; margin:0;">Belum ada garis besar LKPD. Klik "✨ AI Isi" atau "+ LKPD".</p>'
          : state.form.lkpd.map((l, i) => `
            <div class="ed-item">
              <div class="ed-item-head">
                <strong style="font-size:0.76rem;">LKPD ${i + 1} (Pertemuan ${esc(l.pertemuanNo)})</strong>
                <button type="button" class="btn btn-sm btn-danger-soft" data-del-lkpd="${i}" ${locked ? 'disabled' : ''}>Hapus</button>
              </div>
              <div class="f-grid">
                <input type="text" data-lkpd-idx="${i}" data-lkpd-field="judul" value="${esc(l.judul)}" placeholder="Judul LKPD" style="padding:5px; font-size:0.75rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>
                <input type="text" data-lkpd-idx="${i}" data-lkpd-field="alatBahan" value="${esc(l.alatBahan)}" placeholder="Alat/Bahan" style="padding:5px; font-size:0.75rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>
              </div>
              <div class="f-grid">
                <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="fokusLiterasi" placeholder="Fokus Literasi LKPD..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.fokusLiterasi)}</textarea>
                <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="fokusNumerasi" placeholder="Fokus Numerasi LKPD..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.fokusNumerasi)}</textarea>
              </div>
              <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="petunjukBelajar" placeholder="Petunjuk belajar..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.petunjukBelajar)}</textarea>
              <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="langkahKerja" placeholder="Langkah kerja..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.langkahKerja)}</textarea>
              <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="pertanyaanPanduan" placeholder="Pertanyaan panduan..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.pertanyaanPanduan)}</textarea>
              <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="pertanyaanDiskusiRefleksi" placeholder="Pertanyaan diskusi &amp; refleksi (opsional — kosongkan jika tidak ada)..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.pertanyaanDiskusiRefleksi)}</textarea>
              <textarea rows="2" data-lkpd-idx="${i}" data-lkpd-field="latihanTerstruktur" placeholder="Latihan terstruktur (opsional — kosongkan jika tidak ada)..." style="padding:5px; font-size:0.74rem; border:1px solid #cbd5e1; border-radius:6px;" ${locked ? 'disabled' : ''}>${esc(l.latihanTerstruktur)}</textarea>
            </div>`).join('');

        // Glosarium
        const glosMount = document.getElementById('glosEditorMount');
        glosMount.innerHTML = !state.form.glosarium.length
          ? '<p class="muted" style="font-size:0.76rem; margin:0;">Otomatis menampilkan istilah dasar. Klik "✨ AI Isi" atau "+ Istilah" untuk glosarium spesifik bab.</p>'
          : state.form.glosarium.map((g, i) => `
            <div style="display:flex; gap:6px; margin-bottom:6px; align-items:flex-start;">
              <input type="text" data-glos-idx="${i}" data-glos-field="istilah" value="${esc(g.istilah)}" placeholder="Istilah" style="width:34%; padding:5px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.76rem;" ${locked ? 'disabled' : ''}>
              <input type="text" data-glos-idx="${i}" data-glos-field="definisi" value="${esc(g.definisi)}" placeholder="Definisi ringkas" style="flex:1; padding:5px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.76rem;" ${locked ? 'disabled' : ''}>
              <button type="button" class="btn btn-sm btn-danger-soft" data-del-glos="${i}" ${locked ? 'disabled' : ''}>✕</button>
            </div>`).join('');
      }

      function syncAiModeUi() {
        document.querySelectorAll('.ai-mode-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.aimode === state.aiMode));
        document.getElementById('aiCfgServer').classList.toggle('hidden', state.aiMode !== 'server');
        document.getElementById('aiCfgDirect').classList.toggle('hidden', state.aiMode !== 'direct');
        document.getElementById('aiCfgManual').classList.toggle('hidden', state.aiMode !== 'manual');
        document.getElementById('inServerUrl').value = state.serverUrl;
        document.getElementById('inServerModel').value = state.serverModel;
        document.getElementById('inDirectApiKey').value = state.directApiKey;
        document.getElementById('inDirectModelPreset').value = state.directModelPreset;
        document.getElementById('customModelWrap').classList.toggle('hidden', state.directModelPreset !== 'CUSTOM');
        document.getElementById('inDirectModelCustom').value = state.directModelCustom;
        document.getElementById('inRememberKey').checked = state.rememberKey;
        document.getElementById('undoAiBtn').disabled = !state.undoSnapshot || isLocked();
        document.getElementById('aiLastMetaLabel').textContent = state.form.aiMeta?.aktif
          ? `Aktif (${state.form.aiMeta.sumber} · ${state.form.aiMeta.model})`
          : 'Belum ada output AI';
      }

      function applyLockToInputs() {
        const locked = isLocked();
        
        document.querySelectorAll('.editor-pane input, .editor-pane select, .editor-pane textarea').forEach((el) => {
          if (['inServerUrl', 'inServerModel', 'inDirectApiKey', 'inDirectModelPreset', 'inDirectModelCustom', 'inRememberKey', 'promptPreviewArea'].includes(el.id)) return;
          el.disabled = locked;
        });
       ['addPertemuanBtn', 'autoMetodeBtn', 'toggleBulkSubBtn', 'toggleAllDimensiBtn', 'toggleAllIndikatorBtn', 'toggleTpSuggestionsBtn', 'btnSuggestTpAi', 'resetThemeBtn', 'syncKktpFromTpBtn', 'addSoalBtn', 'addLkpdBtn', 'addGlosBtn', 'btnClearAiMeta', 'btnApplyPastedJson', 'cpSelectAllBtn', 'cpApplyAutoBtn', 'cpReloadBtn', 'atpParseBtn', 'atpCopyParsePromptBtn', 'atpClearBtn', 'atpApplyManualJsonBtn', 'atpDetachUnitBtn', 'btnRatakanMetode', 'btnRatakanSatuModel'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.disabled = locked;
        });
        toggleAiButtons(state.isGenerating);
      }

      function syncDomFromState() {
        const f = state.form;
        document.getElementById('inTahunAjaran').value = f.tahunAjaran;
        document.getElementById('inSemester').value = String(f.semester);
        document.getElementById('inJenjang').value = f.jenjang;
        renderKelasOptions();
        renderMapelOptions();
        document.getElementById('inMapelManual').value = f.mapelManual;
        document.getElementById('inMateriPokok').value = f.judulMateri;
        document.getElementById('inCp').value = f.capaianPembelajaran;
        updateAiCpBanner();
        document.getElementById('inRegulasi').value = f.landasanRegulasi;
        document.getElementById('inTempatTanggal').value = f.tempatTanggal;
          const elJenisNip = document.getElementById('inJenisNipGuru');
        if (elJenisNip) elJenisNip.value = normalizeJenisNipGuru(f.jenisNipGuru);
        document.getElementById('inTujuan').value = f.tujuanPembelajaran;
        document.getElementById('inEkspektasi').value = f.ekspektasi;
        document.getElementById('inKertas').value = f.ukuranKertas;
        document.getElementById('inWarnaUtama').value = f.warnaUtama;
        document.getElementById('inWarnaAksen').value = f.warnaAksen;
        document.getElementById('inWarnaGelap').value = f.warnaGelap;
        document.getElementById('inDefaultDurasi').value = f.defaultDurasi;
        document.getElementById('inTargetKognitif').value = f.targetKognitif;
        document.getElementById('inKedalaman').value = f.kedalamanOutput;
        document.getElementById('inGayaAsesmen').value = f.gayaAsesmen;
        document.getElementById('inKonteksLokal').value = f.konteksLokal;
        document.getElementById('inInstruksiKhusus').value = f.instruksiKhusus;
        const elKarakter = document.getElementById('inPenonjolanKarakter');
        if (elKarakter) elKarakter.value = f.penonjolanKarakter || '';

        renderDimensiAndRhk();
        renderColorPresets();
        renderTpSuggestions();
          syncMetodeInheritance(f);
          renderUnitMetodeSelects();
        renderPertemuanEditor();
        renderLampiranEditors();
        syncAiModeUi();
        applyLockToInputs();
        renderAtpPanel();
      }

      // -----------------------------------------------------------
      // BUILD DOKUMEN RESMI (PRATINJAU, CETAK PDF & UNDUH WORD)
      // -----------------------------------------------------------
      function nl2br(s) {
        return esc(String(s || '')).replace(/\r?\n/g, '<br>');
      }

      // -----------------------------------------------------------
      // HELPER OUTPUT FORMAT GENERATOR (10)
      // -----------------------------------------------------------
      function parseDurationInfo(durasiStr) {
        const raw = String(durasiStr || '').toLowerCase();
        const multMatch = raw.match(/(\d+)\s*(?:jp\s*)?[×x*]\s*(\d+)/);
        if (multMatch) {
          const jp = Math.max(1, parseInt(multMatch[1], 10) || 2);
          const menitPerJp = Math.max(10, parseInt(multMatch[2], 10) || 40);
          return { jp, totalMenit: jp * menitPerJp };
        }
        const menitMatch = raw.match(/(\d+)\s*(?:menit|mnt)/);
        if (menitMatch) {
          const totalMenit = Math.max(15, parseInt(menitMatch[1], 10) || 80);
          return { jp: Math.max(1, Math.round(totalMenit / 40)), totalMenit };
        }
        const jpMatch = raw.match(/(\d+)\s*jp/);
        if (jpMatch) {
          const jp = Math.max(1, parseInt(jpMatch[1], 10) || 2);
          return { jp, totalMenit: jp * 40 };
        }
        return { jp: 2, totalMenit: 80 };
      }

      function round5(value) {
        return Math.max(5, Math.round((Number(value) || 0) / 5) * 5);
      }

      const STOPWORDS_ID = new Set([
        'dan', 'yang', 'untuk', 'pada', 'dengan', 'dari', 'dalam', 'ke', 'di', 'atau',
        'serta', 'agar', 'secara', 'mampu', 'dapat', 'peserta', 'didik', 'siswa', 'adalah',
        'yaitu', 'sebagai', 'oleh', 'itu', 'ini', 'juga', 'akan', 'telah', 'tidak', 'bisa',
        'lebih', 'sangat', 'bahwa', 'antara', 'sehingga', 'saat', 'ketika', 'tentang', 'terkait',
        'berkaitan', 'berdasarkan', 'melalui', 'menjadi', 'maupun', 'namun', 'karena', 'jika',
        'bila', 'maka', 'atas', 'bawah', 'hadap', 'setiap', 'semua', 'berbagai', 'lain', 'nya',
        'hal', 'cara', 'hasil', 'proses', 'suatu', 'sebanyak', 'seperti', 'tepat', 'baik', 'benar',
      ]);

      const BLOOM_RULES = [
        { stage: 'kreasi', level: 'C6 Mencipta', verbs: ['merancang', 'membuat', 'menyusun', 'menciptakan', 'mendesain', 'menghasilkan', 'mengembangkan', 'membangun', 'memproduksi'] },
        { stage: 'evaluasi', level: 'C5 Mengevaluasi', verbs: ['mengevaluasi', 'menyimpulkan', 'menguji', 'menilai', 'mengkritisi', 'memvalidasi', 'merefleksikan', 'memutuskan', 'mereview', 'memeriksa'] },
        { stage: 'analisis', level: 'C4 Menganalisis', verbs: ['menganalisis', 'membuktikan', 'memecahkan', 'menelaah', 'mengaitkan', 'menguraikan', 'mendeteksi', 'menyelidiki', 'menghubungkan'] },
        { stage: 'aplikasi', level: 'C3 Menerapkan', verbs: ['menentukan', 'menghitung', 'menerapkan', 'menggunakan', 'memodelkan', 'menyelesaikan', 'mengaplikasikan', 'mempraktikkan', 'mengukur', 'menggambar', 'mengoperasikan', 'menemukan', 'menyajikan', 'mengomunikasikan', 'mempresentasikan'] },
        { stage: 'dasar', level: 'C1-C2 Memahami', verbs: ['mengidentifikasi', 'mengenal', 'menyebutkan', 'menjelaskan', 'memahami', 'mendeskripsikan', 'membedakan', 'membandingkan', 'mengklasifikasikan', 'mengamati', 'menceritakan', 'merangkum', 'membaca', 'menulis', 'merepresentasikan', 'mengurutkan'] },
      ];

      function extractKeywordsFromText(text) {
        const clean = String(text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
        return Array.from(new Set(clean.split(/\s+/).filter((w) => w.length >= 4 && !STOPWORDS_ID.has(w))));
      }

      function detectBloomStage(text) {
        const low = String(text || '').toLowerCase();
        // Khusus "menulis" yang menghasilkan karya teks (Bahasa Indonesia/Inggris), tetap C6
        if (/\bmenulis\s+(?:teks|cerita|puisi|pantun|surat|laporan|artikel|esai|dialog|karangan|narasi|deskripsi|prosedur|eksposisi|persuasi|argumentasi|resensi|pidato|berita|poster|slogan|iklan)\b/i.test(low)) {
          return { stage: 'kreasi', bloomLevel: 'C6 Mencipta' };
        }
        for (const rule of BLOOM_RULES) {
          for (const verb of rule.verbs) {
            if (new RegExp(`\\b${verb}\\b`, 'i').test(low)) {
              return { stage: rule.stage, bloomLevel: rule.level };
            }
          }
        }
        return { stage: 'aplikasi', bloomLevel: 'C3 Menerapkan' };
      }

      function parseTujuanPembelajaran(tpText, materiFallback = 'materi pembelajaran') {
        const raw = String(tpText || '').trim();
        if (!raw) {
          const defText = `Peserta didik mampu memahami dan menerapkan konsep ${materiFallback} secara kontekstual dan bermakna.`;
          const b = detectBloomStage(defText);
          return [{ index: 0, label: 'TP 1', text: defText, bloomLevel: b.bloomLevel, stage: b.stage, keywords: extractKeywordsFromText(defText) }];
        }
        let parts = raw
          .split(/\r?\n/)
          .map((l) => l.replace(/^\s*(?:\d+[\.\)]|[-*•])\s*/, '').trim())
          .filter((l) => l.length > 0);
        if (parts.length === 1 && parts[0].length > 90) {
          const bySemi = parts[0].split(/\s*;\s*/).map((s) => s.trim()).filter(Boolean);
          if (bySemi.length > 1) {
            parts = bySemi;
          } else {
            const bySentence = parts[0].split(/(?<=\.)\s+(?=[A-Z]|Peserta\s+didik)/).map((s) => s.trim()).filter((s) => s.length > 15);
            if (bySentence.length > 1) parts = bySentence;
          }
        }
        return parts.map((text, idx) => {
          const b = detectBloomStage(text);
          return {
            index: idx,
            label: `TP ${idx + 1}`,
            text: text.replace(/\.+$/, '') + '.',
            bloomLevel: b.bloomLevel,
            stage: b.stage,
            keywords: extractKeywordsFromText(text),
          };
        });
      }

      function assignTpToUnits(units, tpList) {
        if (!tpList || tpList.length === 0) return units;
        const stageOrder = { dasar: 0, aplikasi: 1, analisis: 2, kreasi: 3, evaluasi: 4 };
        const assigned = units.map((unit, uIdx) => {
          const hay = `${unit.title} ${unit.focus} ${(unit.istilahKunci || []).join(' ')}`.toLowerCase();
          let bestTp = tpList[0];
          let bestScore = -1;
          tpList.forEach((tp) => {
            let score = 0;
            (tp.keywords || []).forEach((kw) => { if (hay.includes(kw)) score += 3; });
            const diff = Math.abs((stageOrder[tp.stage] ?? 1) - (stageOrder[unit.phase] ?? 1));
            score += Math.max(0, 4 - diff);
            const relUnit = uIdx / Math.max(1, units.length - 1);
            const relTp = tp.index / Math.max(1, tpList.length - 1 || 1);
            score += Math.max(0, 2 - Math.abs(relUnit - relTp) * 2);
            if (score > bestScore) { bestScore = score; bestTp = tp; }
          });
          return { ...unit, tp: bestTp };
        });
        const usedLabels = new Set(assigned.map((u) => u.tp.label));
        tpList.forEach((tp, tIdx) => {
          if (!usedLabels.has(tp.label) && assigned.length >= tpList.length) {
            const targetIdx = Math.min(assigned.length - 1, Math.round((tIdx * (assigned.length - 1)) / Math.max(1, tpList.length - 1)));
            assigned[targetIdx].tp = tp;
            usedLabels.add(tp.label);
          }
        });
        return assigned;
      }

      function getDimensiAksiSiswa(dim, topic) {
        const t = String(topic || 'materi');
        const map = {
          'Keimanan & Ketakwaan': { tahap: 'pendahuluan', aksi: `Mengawali belajar ${t} dengan doa, rasa syukur, dan kejujuran akademik.` },
          'Kesehatan': { tahap: 'pendahuluan', aksi: `Menjaga fokus, sikap duduk ergonomis, dan kesiapan emosional saat belajar ${t}.` },
          'Penalaran Kritis': { tahap: 'memahami', aksi: `Menganalisis pola, informasi kunci, dan alasan logis terkait ${t}.` },
          'Kreativitas': { tahap: 'mengaplikasikan', aksi: `Mengembangkan gagasan atau alternatif solusi kreatif pada ${t}.` },
          'Kolaborasi': { tahap: 'mengaplikasikan', aksi: `Bekerja sama, berbagi peran, dan saling membantu saat menuntaskan tugas ${t}.` },
          'Kemandirian': { tahap: 'merefleksikan', aksi: `Mengevaluasi kemajuan belajar pribadi secara bertanggung jawab atas ${t}.` },
          'Komunikasi': { tahap: 'merefleksikan', aksi: `Menyampaikan argumen, temuan, dan tanggapan secara jelas serta santun.` },
          'Kewargaan': { tahap: 'penutup', aksi: `Menerapkan kesepakatan kelas dan saling menghargai kontribusi teman.` },
        };
        return map[dim] || { tahap: 'memahami', aksi: `Menunjukkan sikap positif saat mempelajari ${t}.` };
      }

function normalizePenonjolanKarakterText(raw) {
        if (!raw) return '';
        if (Array.isArray(raw)) {
          return raw
            .map((it) => {
              if (typeof it === 'string') return it.trim();
              if (it && typeof it === 'object') {
                const dim = String(it.dimensi || it.nama || '').trim();
                const ket = String(it.penonjolan || it.kegiatan || it.penerapan || it.deskripsi || '').trim();
                if (dim && ket) return `${dim}: ${ket}`;
                return dim || ket;
              }
              return '';
            })
            .filter(Boolean)
            .join('\n');
        }
        return String(raw).trim();
      }
        

      function normalizeKebiasaanText(raw) {
        if (!raw) return '';
        if (Array.isArray(raw)) {
          return raw
            .map((it) => {
              if (typeof it === 'string') return it.trim();
              if (it && typeof it === 'object') {
                const nama = String(it.nama || it.kebiasaan || '').trim();
                const kaitan = String(it.kaitan || it.penerapan || it.deskripsi || '').trim();
                if (nama && kaitan) return `${nama}: ${kaitan}`;
                return nama || kaitan;
              }
              return '';
            })
            .filter(Boolean)
            .join('; ');
        }
        if (typeof raw === 'object') {
          const nama = String(raw.nama || raw.kebiasaan || '').trim();
          const kaitan = String(raw.kaitan || raw.penerapan || raw.deskripsi || '').trim();
          return [nama, kaitan].filter(Boolean).join(': ');
        }
        return String(raw).trim();
      }

      function normalizeIceBreakingText(raw) {
        if (!raw || raw === false) return '';
        let txt = '';
        if (typeof raw === 'object') {
          if (raw.aktif === false) return '';
          const judul = String(raw.judul || raw.nama || '').trim();
          const waktu = String(raw.durasi || raw.waktu || '').trim();
          const langkah = String(raw.langkah || raw.instruksi || raw.deskripsi || '').trim();
          const head = [judul, waktu ? `(${waktu})` : ''].filter(Boolean).join(' ');
          txt = [head, langkah].filter(Boolean).join(': ');
        } else {
          txt = String(raw).trim();
        }
        if (!txt || /^(tidak ada|none|n\/a|-|–|—|kosong|tanpa ice breaking)$/i.test(txt)) return '';
        return txt;
      }

      function getKebiasaanFallback(idx, topic) {
        const t = String(topic || 'materi');
        const pasangan = [
          `Beribadah (mengawali belajar ${t} dengan doa dan syukur); Gemar Belajar (mencatat pertanyaan rasa ingin tahu tentang ${t}).`,
          `Gemar Belajar (menelusuri contoh dan konsep inti ${t} secara tekun); Bermasyarakat (berbagi peran dan menghargai pendapat kelompok).`,
          `Bangun Pagi (hadir fokus dan siap belajar sejak awal sesi ${t}); Tidur Cepat (menjaga kebugaran agar konsentrasi tetap prima).`,
          `Berolahraga (melakukan peregangan singkat/gerak aktif yang menjaga fokus saat belajar ${t}); Makan Sehat dan Bergizi (menjaga energi belajar dengan pola makan baik).`,
        ];
        return pasangan[idx % pasangan.length];
      }


        function parseGuruMurid(raw, fallbackGuru = '', fallbackMurid = '') {
        const txt = String(raw || '').trim();
        if (!txt) return { guru: fallbackGuru, murid: fallbackMurid };

        const lines = txt.split(/\r?\n/);
        const guruLines = [];
        const muridLines = [];
        let currentRole = null;
        let foundLabel = false;

        const guruHeader = /^(?:\*\*|__)?(?:Aktivitas\s+)?Guru\s*(?::\s*(?:\*\*|__)?|(?:\*\*|__)\s*:)\s*(.*)$/i;
        const muridHeader = /^(?:\*\*|__)?(?:Aktivitas\s+)?(?:Murid|Siswa|Peserta\s+Didik)\s*(?::\s*(?:\*\*|__)?|(?:\*\*|__)\s*:)\s*(.*)$/i;

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) continue;
          const gm = line.match(guruHeader);
          if (gm) {
            foundLabel = true;
            currentRole = 'guru';
            if (gm[1].trim()) guruLines.push(gm[1].trim());
            continue;
          }
          const mm = line.match(muridHeader);
          if (mm) {
            foundLabel = true;
            currentRole = 'murid';
            if (mm[1].trim()) muridLines.push(mm[1].trim());
            continue;
          }
          if (currentRole === 'guru') guruLines.push(line);
          else if (currentRole === 'murid') muridLines.push(line);
        }

        if (foundLabel) {
          return {
            guru: guruLines.join('\n').trim() || fallbackGuru,
            murid: muridLines.join('\n').trim() || fallbackMurid,
          };
        }
        return { guru: fallbackGuru, murid: txt };
      }

     const ensureOpeningFlow = (guruText, muridText, ctx) => {
          const splitClean = (s) => String(s || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          const gLines = splitClean(guruText);
          const mLines = splitClean(muridText);
          const combined = `${guruText} ${muridText}`.toLowerCase();

          const hasSalam = /\bsalam\b|assalamu|selamat\s+(?:pagi|siang|sore)|menyapa/i.test(combined);
          const hasDoa = /\bdoa\b|\bberdoa\b|berdo['’]a/i.test(combined);
          const hasAbsen = /\babsen\b|mengabsen|presensi|kehadiran|daftar\s+hadir/i.test(combined);
          const hasPemantik = /pemantik/i.test(combined)
            || (Boolean(ctx.pemantik) && ctx.pemantik.length > 10 && combined.includes(ctx.pemantik.toLowerCase().slice(0, 25)));
          const hasTujuan = /tujuan\s+pembelajaran|target\s+(?:belajar|tp)|menyampaikan\s+(?:tujuan|target)/i.test(combined);
          const hasIce = /ice\s*breaking|peregangan|tepuk\s+fokus|permainan\s+singkat/i.test(combined);

          const openG = [];
          const openM = [];

          if (!hasSalam) {
            openG.push('Guru memasuki kelas, menyapa murid dengan ramah, mengucapkan salam pembuka, serta menanyakan kabar untuk membangun suasana belajar yang hangat dan kondusif.');
            openM.push('Murid duduk tenang menghadap guru, menjawab salam dengan tertib dan sopan, serta merespons sapaan guru dengan kesiapan belajar yang positif.');
          }
          if (!hasDoa) {
            openG.push('Guru mengajak seluruh murid bersiap dan mempersilakan ketua kelas atau perwakilan memimpin doa sebelum belajar sesuai agama dan keyakinan masing-masing.');
            openM.push('Ketua kelas memimpin doa pembuka sementara seluruh murid berdoa dengan khusyuk dan tertib.');
          }

          const absG = 'Guru melakukan presensi untuk memeriksa kehadiran murid, mengonfirmasi kabar teman yang berhalangan hadir bila ada, meninjau kerapian serta kesiapan alat belajar dan kondisi emosional murid, sekaligus mengingatkan kesepakatan kelas.';
          const absM = 'Murid mengacungkan tangan dan mengonfirmasi kehadiran saat namanya dipanggil, menyampaikan kabar teman yang tidak masuk bila mengetahui, lalu merapikan meja serta menyiapkan buku dan perlengkapan belajar.';

          if (!hasAbsen) {
            if (openG.length > 0 || (!hasSalam && !hasDoa)) {
              openG.push(absG);
              openM.push(absM);
            } else {
              let insertIdxG = gLines.findIndex((l) => /\bdoa\b|\bberdoa\b|berdo['’]a/i.test(l));
              if (insertIdxG === -1) insertIdxG = gLines.findIndex((l) => /\bsalam\b|assalamu|selamat\s+(?:pagi|siang|sore)|menyapa/i.test(l));
              gLines.splice(insertIdxG >= 0 ? insertIdxG + 1 : 0, 0, absG);

              let insertIdxM = mLines.findIndex((l) => /\bdoa\b|\bberdoa\b|berdo['’]a/i.test(l));
              if (insertIdxM === -1) insertIdxM = mLines.findIndex((l) => /\bsalam\b|assalamu|selamat\s+(?:pagi|siang|sore)|sapaan/i.test(l));
              mLines.splice(insertIdxM >= 0 ? insertIdxM + 1 : 0, 0, absM);
            }
          }

          const outG = [...openG, ...gLines];
          const outM = [...openM, ...mLines];

          if (ctx.hasIceBreaking && !hasIce) {
            outG.push('Guru memandu ice breaking singkat yang berkaitan dengan topik agar suasana kelas segar dan murid siap berkonsentrasi.');
            outM.push('Murid mengikuti ice breaking bersama dengan antusias sehingga kembali fokus dan siap memasuki kegiatan inti.');
          }
          if (!hasPemantik && ctx.pemantik) {
            outG.push(`Guru mengajukan pertanyaan pemantik yang berkaitan dengan ${ctx.shortTitle} untuk menggali rasa ingin tahu dan pengalaman awal murid, lalu memberi jeda berpikir sejenak sebelum mempersilakan beberapa tanggapan.`);
            outM.push('Murid menyimak pertanyaan pemantik, mengangkat tangan, dan menyampaikan dugaan atau jawaban awal berdasarkan pengalaman sehari-hari.');
          }
          if (!hasTujuan && ctx.tpLabel) {
            outG.push(`Guru menyampaikan tujuan pembelajaran hari ini (${ctx.tpLabel} pada materi ${ctx.shortTitle}), mengaitkan manfaatnya dengan kehidupan sehari-hari, serta menjelaskan gambaran alur kegiatan dan bentuk penilaian yang akan dilakukan.`);
            outM.push('Murid menyimak tujuan belajar, manfaat materi, serta alur kegiatan dan penilaian yang disampaikan guru, lalu mencatat poin penting pada buku catatan.');
          }

          return {
            guru: outG.join('\n'),
            murid: outM.join('\n'),
          };
        };

        const ensureClosingFlow = (guruText, muridText, ctx) => {
          const splitClean = (s) => String(s || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          const gLines = splitClean(guruText);
          const mLines = splitClean(muridText);
          const combined = `${guruText} ${muridText}`.toLowerCase();

          const hasSimpulan = /simpulan|kesimpulan|merangkum|rangkuman|intisari/i.test(combined);
          const hasRefleksi = /refleksi|perasaan|exit\s*ticket|bagian\s+mana\s+yang\s+(?:paling|masih)|tantangan|kesulitan/i.test(combined);
          const hasJembatan = /pertemuan\s+(?:berikutnya|selanjutnya)|tindak\s+lanjut|minggu\s+depan|pengayaan|remedial/i.test(combined);
          const hasDoaSalam = /\bdoa\b|\bberdoa\b|berdo['’]a|\bsalam\b/i.test(combined);

          const insertBeforeClosing = (arr, item) => {
            const doaIdx = arr.findIndex((l) => /\bdoa\b|\bberdoa\b|berdo['’]a|salam\s+penutup|menutup\s+(?:pelajaran|kelas|pembelajaran)/i.test(l));
            if (doaIdx >= 0) arr.splice(doaIdx, 0, item);
            else arr.push(item);
          };

          if (!hasSimpulan) {
            gLines.unshift(`Guru membimbing murid bersama-sama menyimpulkan poin inti dan istilah kunci (${ctx.istilahPlain}) yang telah dipelajari hari ini.`);
            mLines.unshift('Murid secara sukarela menyampaikan kembali inti materi dengan bahasa sendiri serta melengkapi catatan rangkuman bersama teman.');
          }
          if (!hasRefleksi) {
            insertBeforeClosing(
              gLines,
              'Guru memandu refleksi akhir pembelajaran dengan mengajak murid mengidentifikasi bagian materi yang sudah dikuasai, hal yang masih menantang, serta pengalaman dan perasaan selama proses belajar, lalu memberikan apresiasi atas usaha dan partisipasi murid (growth mindset).'
            );
            insertBeforeClosing(
              mLines,
              'Murid menyampaikan refleksi secara lisan maupun tertulis (melalui exit ticket) mengenai hal baru yang dipahami, kendala yang masih dirasakan, dan pengalaman selama belajar, lalu saling memberikan apresiasi.'
            );
          }
          if (!hasJembatan) {
            insertBeforeClosing(gLines, ctx.guruJembatan);
            insertBeforeClosing(mLines, ctx.muridJembatan);
          }
          if (!hasDoaSalam) {
            gLines.push('Guru mengajak murid merapikan buku dan area duduk, mempersilakan doa penutup bersama, lalu mengakhiri pembelajaran dengan salam penutup.');
            mLines.push('Murid merapikan perlengkapan belajar dan meja masing-masing, berdoa penutup dengan tertib, kemudian menjawab salam penutup guru.');
          }

          return {
            guru: gLines.join('\n'),
            murid: mLines.join('\n'),
          };
        };
      function formatFlowHtml(text, noParaStyle) {
        const lines = String(text || '')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        if (!lines.length) return `<div style="${noParaStyle}">-</div>`;
        return lines
          .map((line, i) => `<div style="${noParaStyle}${i < lines.length - 1 ? ' padding-bottom:4px;' : ''}">${esc(line)}</div>`)
          .join('');
      }
      function getSintaksMetode(metode, topic, mapel) {
        const key = String(metode || '').toLowerCase();
        const t = esc(topic || 'materi');
        const m = esc(mapel || 'mata pelajaran');
        if (key.includes('berbasis masalah') || key.includes('pbl')) {
          return {
            memahami: `<b>[Orientasi &amp; Organisasi Masalah]</b> Mengamati kasus nyata seputar <b>${t}</b> dan merumuskan pertanyaan masalah.`,
            mengaplikasikan: `<b>[Penyelidikan &amp; Solusi]</b> Mengumpulkan data, berdiskusi kelompok, dan menyusun pemecahan masalah <b>${t}</b>.`,
            merefleksikan: `<b>[Presentasi &amp; Evaluasi]</b> Menyajikan hasil pemecahan masalah dan meninjau ketepatan proses berpikir.`,
          };
        }
        if (key.includes('proyek') || key.includes('pjbl')) {
          return {
            memahami: `<b>[Pertanyaan Mendasar &amp; Perencanaan]</b> Menetapkan tujuan karya, peran tim, dan rancangan awal proyek <b>${t}</b>.`,
            mengaplikasikan: `<b>[Pembuatan Karya]</b> Mengembangkan produk kreatif terkait <b>${t}</b> secara kolaboratif dengan pemantauan kemajuan.`,
            merefleksikan: `<b>[Uji Hasil &amp; Evaluasi Pengalaman]</b> Memamerkan karya, menerima umpan balik, dan merefleksikan proses proyek.`,
          };
        }
        if (key.includes('discovery')) {
          return {
            memahami: `<b>[Stimulasi &amp; Identifikasi Masalah]</b> Mengamati fenomena/contoh konkret <b>${t}</b> lalu merumuskan dugaan awal.`,
            mengaplikasikan: `<b>[Pengolahan Data &amp; Pembuktian]</b> Menguji contoh serta menyusun pola untuk menemukan konsep inti <b>${t}</b>.`,
            merefleksikan: `<b>[Generalisasi]</b> Merumuskan kesimpulan bersama berdasarkan hasil penemuan sendiri.`,
          };
        }
        if (key.includes('inquiry')) {
          return {
            memahami: `<b>[Rumusan Pertanyaan &amp; Hipotesis]</b> Menyusun pertanyaan penyelidikan dan dugaan sementara tentang <b>${t}</b>.`,
            mengaplikasikan: `<b>[Eksplorasi &amp; Uji Bukti]</b> Menelusuri bukti dari berbagai contoh/sumber untuk memvalidasi konsep <b>${t}</b>.`,
            merefleksikan: `<b>[Simpulan Berbasis Bukti]</b> Mengomunikasikan temuan dan merevisi pemahaman awal berdasarkan data.`,
          };
        }
        if (key.includes('kooperatif') || key.includes('jigsaw')) {
          return {
            memahami: `<b>[Kelompok Asal &amp; Pembagian Peran]</b> Memahami sub-bagian tanggung jawab pada topik <b>${t}</b> bersama tim.`,
            mengaplikasikan: `<b>[Diskusi Ahli &amp; Saling Mengajar]</b> Mendalami bagian masing-masing lalu menjelaskan kembali ke anggota kelompok asal.`,
            merefleksikan: `<b>[Integrasi &amp; Umpan Balik]</b> Memeriksa pemahaman utuh kelompok dan menguatkan poin kunci.`,
          };
        }
        if (key.includes('gamifikasi')) {
          return {
            memahami: `<b>[Briefing Misi &amp; Aturan]</b> Mengulas tantangan level belajar <b>${t}</b> serta konsep dasar sebagai bekal bermain.`,
            mengaplikasikan: `<b>[Tantangan Bertingkat]</b> Menyelesaikan misi/kuis kolaboratif seputar <b>${t}</b> untuk mengumpulkan poin dan lencana pemahaman.`,
            merefleksikan: `<b>[Apresiasi &amp; Debriefing]</b> Membahas strategi terbaik yang berhasil dan meluruskan miskonsepsi dari tiap level tantangan.`,
          };
        }
        if (key.includes('praktikum') || key.includes('eksperimen')) {
          return {
            memahami: `<b>[Persiapan Prosedur]</b> Memeriksa alat/bahan, aturan keselamatan, serta langkah kerja praktik <b>${t}</b>.`,
            mengaplikasikan: `<b>[Pelaksanaan &amp; Pencatatan]</b> Melaksanakan percobaan/pengukuran langsung terkait <b>${t}</b> dan mencatat data secara teliti.`,
            merefleksikan: `<b>[Analisis &amp; Laporan]</b> Mengolah data hasil praktik menjadi kesimpulan logis serta mempresentasikan temuan.`,
          };
        }
          if (key.includes('unjuk kerja') || key.includes('evaluasi')) {
          return {
            memahami: `<b>[Sosialisasi Tugas &amp; Rubrik]</b> Memahami instruksi tugas performa dan kriteria/rubrik penilaian terkait <b>${t}</b>.`,
            mengaplikasikan: `<b>[Pelaksanaan Unjuk Kerja]</b> Mendemonstrasikan capaian/evaluasi kinerja <b>${t}</b> sesuai indikator rubrik.`,
            merefleksikan: `<b>[Umpan Balik &amp; Perbaikan]</b> Menerima umpan balik terukur berbasis rubrik dan menyusun rencana tindak lanjut.`,
          };
        }
        return {
          memahami: `<b>[Eksplorasi Interaktif]</b> Menyimak pemaparan singkat dan tanya jawab interaktif seputar konsep inti <b>${t}</b> dalam ${m}.`,
          mengaplikasikan: `<b>[Diskusi Terbimbing]</b> Berdiskusi dalam pasangan/kelompok untuk menerapkan konsep <b>${t}</b> pada kasus sederhana.`,
          merefleksikan: `<b>[Klarifikasi &amp; Simpulan]</b> Merangkum poin esensial dan mengonfirmasi pemahaman akhir bersama guru.`,
        };
      }

      function getAksiGuruFromRhkIndikator(indikator, topic) {
        const raw = String(indikator || '').trim().replace(/\.+$/, '');
        if (!raw) {
          return `Memfasilitasi proses belajar aktif dan memberi umpan balik positif (konteks: ${topic || 'pembelajaran'}).`;
        }
        return `${raw} (konteks: ${topic || 'pembelajaran'}).`;
      }

      function selectFallbackGlossary(safeUnits, materi, mapel, limit = 8) {
        const terms = [];
        const seen = new Set();
        const add = (term, definition) => {
          const clean = String(term || '').trim();
          const key = clean.toLowerCase();
          if (!clean || seen.has(key)) return;
          seen.add(key);
          terms.push({ term: clean, definition });
        };
        safeUnits.forEach((u) => {
          (u.istilahKunci || []).forEach((k) => {
            add(k, `Istilah kunci pada pembahasan ${u.shortTitle || materi}.`);
          });
        });
        add(materi, `Topik utama yang dipelajari pada mata pelajaran ${mapel}.`);
        add('Pembelajaran Mendalam', 'Pendekatan belajar yang menekankan prinsip berkesadaran, bermakna, dan menggembirakan.');
        add('KKTP', 'Kriteria Ketercapaian Tujuan Pembelajaran sebagai acuan ketuntasan dan tindak lanjut belajar.');
        add('Asesmen Formatif', 'Penilaian selama proses belajar untuk memantau perkembangan dan memberi umpan balik.');
        return terms.slice(0, limit).sort((a, b) => a.term.localeCompare(b.term, 'id'));
      }

      // -----------------------------------------------------------
      // BUILD DOKUMEN RESMI (FORMAT GENERATOR (10) — PRATINJAU, PDF & WORD)
      // -----------------------------------------------------------
function countRectLines(range) {
        const rects = Array.from(range.getClientRects()).filter((r) => r.width > 1 && r.height > 1);
        if (!rects.length) return 0;
        const lineCenters = [];
        rects.forEach((r) => {
          const midY = r.top + r.height / 2;
          const threshold = Math.max(4, r.height * 0.55);
          if (!lineCenters.some((cy) => Math.abs(cy - midY) < threshold)) {
            lineCenters.push(midY);
          }
        });
        return lineCenters.length;
      }

      function getMaxParagraphLines(el) {
        const nodes = Array.from(el.childNodes);
        let bucket = [];
        let maxLines = 0;

        const flush = () => {
          const hasText = bucket.some((n) => (n.textContent || '').trim().length > 0);
          if (hasText) {
            const range = document.createRange();
            range.setStartBefore(bucket[0]);
            range.setEndAfter(bucket[bucket.length - 1]);
            const lines = countRectLines(range);
            if (lines > maxLines) maxLines = lines;
          }
          bucket = [];
        };

        nodes.forEach((node) => {
          if (node.nodeName === 'BR') flush();
          else bucket.push(node);
        });
        flush();
        return maxLines;
      }

      function applyAutoJustify(root, { forWord = false } = {}) {
        if (!root) return;
        const hasBlockChild = (el) => Boolean(el.querySelector('table, div, p, ul, ol, li, h1, h2, h3'));
        const addJustifyStyle = (el) => {
          const raw = (el.getAttribute('style') || '').trim();
          if (/text-align\s*:\s*(justify|center|right)/i.test(raw)) return;
          const cleaned = raw.replace(/text-align\s*:\s*(left|start)\s*;?/gi, '').trim();
          const sep = cleaned && !cleaned.endsWith(';') ? '; ' : (cleaned ? ' ' : '');
          // Memakai setAttribute agar deklarasi mso-* untuk Word tidak terhapus CSSOM
          el.setAttribute('style', `${cleaned}${sep}text-align:justify; text-justify:inter-word;`);
        };

        root.querySelectorAll('div, p, li, td').forEach((el) => {
          if (el.classList.contains('MsoNormal')) return;
          if (el.closest('div[style*="page-break-inside"]')) return; // lewati blok tanda tangan
          if (hasBlockChild(el)) return;
          if (!(el.textContent || '').trim()) return;
if (el.getBoundingClientRect().width < 150) return;
            
          const computedAlign = window.getComputedStyle(el).textAlign;
          if (computedAlign === 'center' || computedAlign === 'right') return;

          const maxLines = getMaxParagraphLines(el);
          if (maxLines <= 2) return;

          const hasDirectBr = Array.from(el.childNodes).some((n) => n.nodeName === 'BR');
          if (!hasDirectBr || !forWord) {
            addJustifyStyle(el);
            return;
          }

          // Khusus Word: hindari peregangan baris pendek sebelum <br> dengan memecah per segmen
          if (el.querySelector('b br, i br, em br, strong br, span br, a br')) return;

          const segments = [];
          let bucket = [];
          Array.from(el.childNodes).forEach((node) => {
            if (node.nodeName === 'BR') {
              segments.push(bucket);
              bucket = [];
            } else {
              bucket.push(node);
            }
          });
          segments.push(bucket);

          const shouldJustifySeg = segments.map((nodes) => {
            const hasText = nodes.some((n) => (n.textContent || '').trim().length > 0);
            if (!hasText) return false;
            const range = document.createRange();
            range.setStartBefore(nodes[0]);
            range.setEndAfter(nodes[nodes.length - 1]);
            return countRectLines(range) > 2;
          });

          const segBaseStyle = 'margin:0; margin-top:0pt; margin-bottom:0pt; mso-margin-top-alt:0pt; mso-margin-bottom-alt:0pt; mso-para-margin-top:0gd; mso-para-margin-bottom:0gd; line-height:1.15;';
          const frag = document.createDocumentFragment();
          segments.forEach((nodes, idx) => {
            const segDiv = document.createElement('div');
            const alignCss = shouldJustifySeg[idx] ? ' text-align:justify; text-justify:inter-word;' : '';
            segDiv.setAttribute('style', `${segBaseStyle}${alignCss}`);
            nodes.forEach((n) => segDiv.appendChild(n));
            if (!nodes.length) segDiv.innerHTML = '&nbsp;';
            frag.appendChild(segDiv);
          });
          el.innerHTML = '';
          el.appendChild(frag);
        });
      }

      function applyAutoJustifyToWordHtml(docBody, isF4 = false) {
        const measurer = document.createElement('div');
        measurer.setAttribute(
          'style',
          `position:fixed; left:-99999px; top:0; visibility:hidden; pointer-events:none; box-sizing:border-box; width:${isF4 ? '16.42cm' : '15.92cm'}; font-family:Calibri, Arial, sans-serif; font-size:9.5pt; line-height:1.15; color:#0f172a;`
        );
        measurer.innerHTML = docBody;
        document.body.appendChild(measurer);
        try {
          applyAutoJustify(measurer, { forWord: true });
          return measurer.innerHTML;
        } finally {
          measurer.remove();
        }
      }
        
      function buildRpmDocumentHtml(forWord = false) {
        const f = state.form;
        const s = window.AppAuth?.school || {};
        const p = window.AppAuth?.profile || {};
        const mapel = getActiveMapel();
        const fase = `Fase ${getFaseLetter(f.kelasLabel)}`;
        const materi = f.judulMateri.trim() || '(Judul Materi Belum Diisi)';
        const semesterLabel = f.semester === 2 ? 'Semester II (Genap)' : 'Semester I (Ganjil)';
        const satuanPendidikan = s.nama_sekolah || 'Satuan Pendidikan';
        const namaGuru = window.AppAuth.formatGuruName(p) || '-';
        const nipGuru = p.nip_nuptk || '-';
        const jenisNipGuru = normalizeJenisNipGuru(f.jenisNipGuru || p.jenis_nip);
        const namaKepsek = s.nama_kepsek || '................................';
        const nipKepsek = s.nip_kepsek || '-';
        const tempatTanggal = f.tempatTanggal || todayPlaceDate();
        const rhk = RHK_DATA.find((r) => r.id === f.rhkId) || RHK_DATA[0];

        const theme = buildTheme();
        const fsBase = forWord ? '9.5pt' : '11.5px';
        const fsSmall = forWord ? '8.5pt' : '10.5px';
        const fsHead = forWord ? '10pt' : '12px';
        const borderOuter = forWord ? `1.5pt solid ${theme.primaryMain};` : `1.5px solid ${theme.primaryMain};`;
        const borderCell = forWord ? '0.75pt solid #94a3b8;' : '1px solid #cbd5e1;';
        const noPara = 'margin:0; margin-top:0pt; margin-bottom:0pt; mso-margin-top-alt:0pt; mso-margin-bottom-alt:0pt; mso-para-margin-top:0gd; mso-para-margin-bottom:0gd; line-height:1.15;';


          //page break//

        const keepNextCss = 'page-break-after:avoid; break-after:avoid;';
        const keepInsideCss = 'page-break-inside:avoid; break-inside:avoid;';

        const tableSpacer = (ptHeight = 8, keepNext = false) => {
          if (!forWord) return '';
          const kn = keepNext ? ` ${keepNextCss}` : '';
          return `<p class="MsoNormal${keepNext ? ' rpm-keep-next' : ''}" style="${noPara} font-size:${ptHeight}pt; line-height:${ptHeight}pt; mso-line-height-rule:exactly;${kn}"><span style="font-size:${ptHeight}pt;">&nbsp;</span></p>`;
        };

        const pageBreakHtml = forWord
          ? `<p class="MsoNormal" style="${noPara} page-break-before:always; font-size:1pt; line-height:1pt; mso-line-height-rule:exactly;"><span style="font-size:1pt;">&nbsp;</span></p>`
          : `<div class="rpm-page-break" style="page-break-before:always; break-before:page; height:0; margin:0; padding:0; border:0;"></div>`;

        const addInlineCss = (el, cssText) => {
          if (!el) return;
          const prev = (el.getAttribute('style') || '').trim();
          const sep = prev && !prev.endsWith(';') ? '; ' : (prev ? ' ' : '');
          el.setAttribute('style', `${prev}${sep}${cssText}`);
        };

        const wrapCellKeepNext = (cell, extraCss = '') => {
          const blocks = cell.querySelectorAll('p, div');
          if (blocks.length > 0) {
            blocks.forEach((b) => addInlineCss(b, `${keepNextCss}${extraCss ? ` ${extraCss}` : ''}`));
          } else {
            const wrap = document.createElement('div');
            wrap.setAttribute('style', `${noPara} ${keepNextCss}${extraCss ? ` ${extraCss}` : ''}`);
            while (cell.firstChild) wrap.appendChild(cell.firstChild);
            cell.appendChild(wrap);
          }
        };

        const buildRepeatHead = (headRowsHtml) => {
          if (!headRowsHtml) return '';
          const tpl = document.createElement('template');
          tpl.innerHTML = `<table><thead>${headRowsHtml}</thead></table>`;
          const thead = tpl.content.querySelector('thead');
          if (!thead) return `<thead>${headRowsHtml}</thead>`;
          thead.classList.add('rpm-repeat-head');
          addInlineCss(thead, 'display:table-header-group;');
          Array.from(thead.children).forEach((tr) => {
            if (tr.tagName !== 'TR') return;
            tr.classList.add('rpm-keep-next');
            addInlineCss(tr, `${keepInsideCss} ${keepNextCss}`);
            Array.from(tr.children).forEach((cell) => {
              if (cell.tagName !== 'TD' && cell.tagName !== 'TH') return;
              addInlineCss(cell, `${keepInsideCss} ${keepNextCss}`);
              wrapCellKeepNext(cell, keepInsideCss);
            });
          });
          return thead.outerHTML;
        };

        const buildSafeBody = (bodyRowsHtml, keepFirstCount = 0) => {
          if (!bodyRowsHtml) return '';
          const tpl = document.createElement('template');
          tpl.innerHTML = `<table><tbody>${bodyRowsHtml}</tbody></table>`;
          const tbody = tpl.content.querySelector('tbody');
          if (!tbody) return `<tbody>${bodyRowsHtml}</tbody>`;
          const trs = Array.from(tbody.children).filter((el) => el.tagName === 'TR');
          trs.forEach((tr, idx) => {
            addInlineCss(tr, keepInsideCss);
            if (idx < keepFirstCount && idx < trs.length - 1) {
              tr.classList.add('rpm-keep-next');
              addInlineCss(tr, keepNextCss);
              Array.from(tr.children).forEach((cell) => {
                if (cell.tagName !== 'TD' && cell.tagName !== 'TH') return;
                addInlineCss(cell, keepNextCss);
                wrapCellKeepNext(cell);
              });
            }
          });
          return tbody.outerHTML;
        };

        const tpList = parseTujuanPembelajaran(f.tujuanPembelajaran, materi);
        const fallbackTp = tpList[0] || {
          index: 0,
          label: 'TP 1',
          text: `Peserta didik mampu memahami konsep ${materi}.`,
          bloomLevel: 'C2 Memahami',
          stage: 'dasar',
          keywords: [],
        };

        const rawUnits = f.pertemuan.map((item, idx) => {
          const totalP = f.pertemuan.length;
          const phase = idx < Math.ceil(totalP * 0.25) ? 'dasar'
            : idx < Math.ceil(totalP * 0.65) ? 'aplikasi'
            : idx === totalP - 1 ? 'evaluasi'
            : 'analisis';
          const rawSub = (item.subMateri || '').trim();
          const normSub = (v) => String(v || '').toLowerCase().replace(/\s+/g, ' ').trim();
          const isOnlyMateri = Boolean(rawSub) && normSub(rawSub) === normSub(materi);
          const phaseLabelMap = {
            dasar: 'Eksplorasi Konsep',
            aplikasi: 'Penerapan',
            analisis: 'Pendalaman & Analisis',
            evaluasi: 'Refleksi & Evaluasi',
          };
          const defaultSub = idx === 0
            ? `Konsep Dasar ${materi}`
            : idx === totalP - 1
              ? `Refleksi & Evaluasi ${materi}`
              : `${phaseLabelMap[phase] || 'Pendalaman'} ${materi} (P${idx + 1})`;
          const shortTitle = (!rawSub || isOnlyMateri) ? defaultSub : rawSub;
          return {
            no: idx + 1,
            durasi: item.durasi || f.defaultDurasi || '2 × 40 menit',
            metode: getEffectiveMetode(item, f),
            shortTitle,
            title: (item.judulLengkap || '').trim() || shortTitle,
            phase,
            focus: (item.fokus || '').trim() || `Mendalami dan menerapkan konsep "${shortTitle}" secara bermakna.`,
            pemantik: (item.pemantik || '').trim() || `Bagaimana penerapan "${shortTitle}" dapat kita temukan dalam kehidupan sehari-hari?`,
            apersepsi: (item.apersepsi || '').trim(),
            aktivitasEksplorasi: (item.eksplorasi || '').trim() || `Mengamati contoh kontekstual terkait "${shortTitle}" dan mendiskusikannya bersama kelompok.`,
            aktivitasAplikasi: (item.aplikasi || '').trim() || `Menyelesaikan aktivitas eksplorasi/LKPD mengenai "${shortTitle}".`,
            refleksi: (item.refleksi || '').trim(),
            asesmenFormatif: (item.asesmenFormatif || '').trim(),
            penutup: (item.penutup || '').trim(),
            produkBukti: (item.produkBukti || '').trim() || `Lembar kerja peserta didik & ringkasan Pertemuan ${idx + 1}.`,
            diferensiasiSingkat: (item.diferensiasiSingkat || '').trim(),
            kebiasaanHebat: normalizeKebiasaanText(item.kebiasaanHebat),
            iceBreaking: normalizeIceBreakingText(item.iceBreaking),
            istilahKunci: Array.isArray(item.istilahKunci) ? item.istilahKunci.filter(Boolean) : [],
          };
        });
        const safeUnits = assignTpToUnits(rawUnits, tpList);

        let totalJp = 0;
        let totalMenitAll = 0;
        const alokasiDetailHtml = safeUnits.map((u) => {
          const info = parseDurationInfo(u.durasi);
          totalJp += info.jp;
          totalMenitAll += info.totalMenit;
          return `<div style="${noPara} font-size:${fsSmall};"><span style="color:${theme.primarySub}; font-weight:bold;">Pertemuan ${u.no}:</span> ${esc(u.durasi)} &mdash; ${esc(u.shortTitle)} <span style="color:#475569;">(${esc(u.metode)})</span></div>`;
        }).join('');

        // Lencana Dimensi Profil Lulusan (Bagian 2)
        const dimensiBadgesHtml = f.dimensiProfilLulusan.length > 0
          ? f.dimensiProfilLulusan.map((d) =>
            forWord
              ? `<span style="color:${theme.primaryTextOnLight}; font-weight:bold; font-size:${fsSmall};">&#10003; ${esc(d)}</span>`
              : `<span style="display:inline-block; background:${theme.primarySoftBg}; border:1px solid ${theme.primarySoftBorder}; color:${theme.primaryTextOnLight}; padding:2px 7px; border-radius:4px; margin:2px 4px 2px 0; font-size:10.5px; font-weight:600;">&#10003; ${esc(d)}</span>`
          ).join(forWord ? ' &nbsp;&bull;&nbsp; ' : ' ')
          : `<span style="color:#64748b; font-style:italic;">Belum ada dimensi profil lulusan yang dipilih.</span>`;

        // Distribusi pertemuan per TP (Bagian 2)
        const tpMeetingsMap = new Map();
        tpList.forEach((tp) => tpMeetingsMap.set(tp.label, []));
        safeUnits.forEach((u, idx) => {
          const lbl = u.tp?.label || fallbackTp.label;
          if (!tpMeetingsMap.has(lbl)) tpMeetingsMap.set(lbl, []);
          tpMeetingsMap.get(lbl).push(idx + 1);
        });

        const formatMeetingNums = (nums) => {
          if (!nums || nums.length === 0) return '-';
          const ranges = [];
          let start = nums[0];
          let prev = nums[0];
          for (let i = 1; i < nums.length; i++) {
            if (nums[i] === prev + 1) {
              prev = nums[i];
            } else {
              ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
              start = nums[i];
              prev = nums[i];
            }
          }
          ranges.push(start === prev ? `${start}` : `${start}–${prev}`);
          return `Pertemuan ${ranges.join(', ')}`;
        };

        const tpDistributionRowsHtml = tpList.map((tp) => {
          const assignedNums = tpMeetingsMap.get(tp.label) || [];
          return `
            <tr>
              <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:4px 6px; text-align:center; font-weight:bold; color:${theme.accentStrongText}; vertical-align:top;">${esc(tp.label)}</td>
              <td style="border:${borderCell} padding:4px 8px; vertical-align:top;">${esc(tp.text)}</td>
              <td style="border:${borderCell} padding:4px 6px; text-align:center; vertical-align:top;">${esc(tp.bloomLevel)}</td>
              <td style="border:${borderCell} padding:4px 6px; text-align:center; font-weight:bold; color:${theme.primaryTextOnLight}; vertical-align:top;">${esc(formatMeetingNums(assignedNums))}</td>
            </tr>`;
        }).join('');

        // Baris Peta Jalan (Bagian 3)
        const petaJalanRowsHtml = safeUnits.map((u, idx) => {
          const tpObj = u.tp || fallbackTp;
          const rowBg = idx % 2 === 1 ? '#f8fafc' : '#ffffff';
          return `
            <tr bgcolor="${rowBg}" style="background-color:${rowBg};">
              <td style="border:${borderCell} padding:4px 6px; text-align:center; font-weight:bold; vertical-align:top;">${u.no}</td>
              <td style="border:${borderCell} padding:4px 8px; vertical-align:top;">
                <div style="${noPara} font-weight:bold; color:#0f172a;">${esc(u.shortTitle)}</div>
                <div style="${noPara} color:#475569;">${esc(u.focus)}</div>
              </td>
              <td style="border:${borderCell} padding:4px 6px; text-align:center; font-weight:bold; color:${theme.accentStrongText}; vertical-align:top;">${esc(tpObj.label)}</td>
              <td style="border:${borderCell} padding:4px 6px; text-align:center; vertical-align:top;">${esc(u.durasi)}</td>
              <td style="border:${borderCell} padding:4px 8px; vertical-align:top;">${esc(u.metode)}</td>
              <td style="border:${borderCell} padding:4px 8px; vertical-align:top;">${esc(u.produkBukti)}</td>
            </tr>`;
        }).join('');

        // Bagian 4: Langkah Pembelajaran Mendalam per Pertemuan
        const formatFlowHtml = (text, noParaStyle, firstPrefixHtml = '') => {
          const lines = String(text || '')
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean);
          if (!lines.length) {
            return `<div style="${noParaStyle} font-size:${fsSmall}; color:#0f172a;">${firstPrefixHtml}-</div>`;
          }
          return lines
            .map((line, i) => {
              const prefix = i === 0 ? firstPrefixHtml : '';
              const padTop = i > 0 ? ' padding-top:4px;' : '';
              return `<div style="${noParaStyle}${padTop} font-size:${fsSmall}; color:#0f172a;">${prefix}${esc(line)}</div>`;
            })
            .join('');
        };

        const ensureOpeningFlow = (guruText, muridText, ctx) => {
          const splitClean = (s) => String(s || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          const gLines = splitClean(guruText);
          const mLines = splitClean(muridText);
          const combined = `${guruText} ${muridText}`.toLowerCase();

          const hasSalam = /\bsalam\b|assalamu|selamat\s+(?:pagi|siang|sore)|menyapa/i.test(combined);
          const hasDoa = /\bdoa\b|\bberdoa\b|berdo['’]a/i.test(combined);
          const hasAbsen = /\babsen\b|mengabsen|presensi|kehadiran|daftar\s+hadir/i.test(combined);
          const hasPemantik = /pemantik/i.test(combined)
            || (Boolean(ctx.pemantik) && ctx.pemantik.length > 10 && combined.includes(ctx.pemantik.toLowerCase().slice(0, 25)));
          const hasTujuan = /tujuan\s+pembelajaran|target\s+(?:belajar|tp)|menyampaikan\s+(?:tujuan|target)/i.test(combined);
          const hasIce = /ice\s*breaking|peregangan|tepuk\s+fokus|permainan\s+singkat/i.test(combined);

          const openG = [];
          const openM = [];

          if (!hasSalam) {
            openG.push(`Guru memasuki kelas dengan ramah, tersenyum, dan mengucapkan salam pembuka ("Assalamu'alaikum warahmatullahi wabarakatuh / Selamat pagi, anak-anak. Apa kabar semuanya hari ini?").`);
            openM.push('Murid duduk tenang menghadap guru, menjawab salam dengan serempak dan sopan, serta menanggapi sapaan guru dengan penuh semangat.');
          }
          if (!hasDoa) {
            openG.push('Guru mengajak seluruh murid menundukkan kepala sejenak dan mempersilakan ketua kelas atau perwakilan memimpin doa sesuai agama dan keyakinan masing-masing.');
            openM.push('Ketua kelas memimpin doa pembuka sementara seluruh murid berdoa dengan khusyuk dan tertib sebelum memulai pelajaran.');
          }

          const absG = 'Guru memeriksa kehadiran (presensi) dengan memanggil nama murid, mengecek kabar teman yang berhalangan hadir bila ada, serta memastikan kesiapan alat tulis, kebersihan meja, dan kondisi emosional murid sambil mengingatkan kesepakatan kelas.';
          const absM = 'Murid mengacungkan tangan dan menjawab "hadir" saat namanya dipanggil, menyampaikan kabar teman yang tidak masuk bila mengetahui, lalu merapikan meja dan menyiapkan buku serta perlengkapan belajar.';

          if (!hasAbsen) {
            if (openG.length > 0 || (!hasSalam && !hasDoa)) {
              openG.push(absG);
              openM.push(absM);
            } else {
              let insertIdxG = gLines.findIndex((l) => /\bdoa\b|\bberdoa\b|berdo['’]a/i.test(l));
              if (insertIdxG === -1) insertIdxG = gLines.findIndex((l) => /\bsalam\b|assalamu|selamat\s+(?:pagi|siang|sore)|menyapa/i.test(l));
              gLines.splice(insertIdxG >= 0 ? insertIdxG + 1 : 0, 0, absG);

              let insertIdxM = mLines.findIndex((l) => /\bdoa\b|\bberdoa\b|berdo['’]a/i.test(l));
              if (insertIdxM === -1) insertIdxM = mLines.findIndex((l) => /\bsalam\b|assalamu|selamat\s+(?:pagi|siang|sore)|sapaan/i.test(l));
              mLines.splice(insertIdxM >= 0 ? insertIdxM + 1 : 0, 0, absM);
            }
          }

          const outG = [...openG, ...gLines];
          const outM = [...openM, ...mLines];

          if (ctx.hasIceBreaking && !hasIce) {
            outG.push('Guru memandu ice breaking singkat yang terkait dengan topik agar suasana kelas segar dan murid siap berkonsentrasi.');
          }
          if (!hasPemantik && ctx.pemantik) {
            outG.push(`Guru mengajukan pertanyaan pemantik secara lisan: "${ctx.pemantik}" lalu memberi jeda berpikir sejenak kepada murid.`);
            outM.push('Murid menyimak pertanyaan pemantik, mengangkat tangan, dan menyampaikan dugaan atau jawaban spontan berdasarkan pengalaman sehari-hari.');
          }
          if (!hasTujuan && ctx.tpLabel) {
            outG.push(`Guru menyampaikan tujuan pembelajaran hari ini (${ctx.tpLabel} pada materi ${ctx.shortTitle}), manfaatnya bagi kehidupan sehari-hari, serta gambaran alur kegiatan dan cara penilaian yang akan dilakukan.`);
            outM.push('Murid menyimak target belajar yang disampaikan guru, mencatat poin penting di buku catatan, dan memastikan diri memahami capaian yang dituju hari ini.');
          }

          return {
            guru: outG.join('\n'),
            murid: outM.join('\n'),
          };
        };

        const ensureClosingFlow = (guruText, muridText, ctx) => {
          const splitClean = (s) => String(s || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          const gLines = splitClean(guruText);
          const mLines = splitClean(muridText);
          const combined = `${guruText} ${muridText}`.toLowerCase();

          const hasSimpulan = /simpulan|kesimpulan|merangkum|rangkuman|intisari/i.test(combined);
          const hasRefleksi = /refleksi|perasaan|exit\s*ticket|bagian\s+mana\s+yang\s+(?:paling|masih)|tantangan|kesulitan/i.test(combined);
          const hasJembatan = /pertemuan\s+(?:berikutnya|selanjutnya)|tindak\s+lanjut|minggu\s+depan|pengayaan|remedial/i.test(combined);
          const hasDoaSalam = /\bdoa\b|\bberdoa\b|berdo['’]a|\bsalam\b/i.test(combined);

          const insertBeforeClosing = (arr, item) => {
            const doaIdx = arr.findIndex((l) => /\bdoa\b|\bberdoa\b|berdo['’]a|salam\s+penutup|menutup\s+(?:pelajaran|kelas|pembelajaran)/i.test(l));
            if (doaIdx >= 0) arr.splice(doaIdx, 0, item);
            else arr.push(item);
          };

          if (!hasSimpulan) {
            gLines.unshift(`Guru membimbing murid bersama-sama menyimpulkan poin inti dan istilah kunci (${ctx.istilahPlain}) yang telah dipelajari hari ini.`);
            mLines.unshift('Murid secara sukarela menyampaikan kembali inti materi dengan bahasa sendiri serta melengkapi catatan rangkuman bersama teman.');
          }
          if (!hasRefleksi) {
            insertBeforeClosing(
              gLines,
              'Guru memandu refleksi akhir pembelajaran ("Bagian mana yang paling kalian pahami hari ini, bagian mana yang masih terasa menantang, dan bagaimana perasaan kalian selama belajar?") serta memberikan apresiasi atas usaha dan keberanian murid mencoba (growth mindset).'
            );
            insertBeforeClosing(
              mLines,
              'Murid membagikan refleksi perasaan, hal baru yang dipelajari, dan kendala yang masih dirasakan (secara lisan atau exit ticket), lalu saling memberi tepuk tangan apresiasi.'
            );
          }
          if (!hasJembatan) {
            insertBeforeClosing(gLines, ctx.guruJembatan);
            insertBeforeClosing(mLines, ctx.muridJembatan);
          }
          if (!hasDoaSalam) {
            gLines.push('Guru mengajak murid merapikan buku dan area duduk, mempersilakan doa penutup bersama, lalu mengucapkan salam penutup dengan hangat.');
            mLines.push('Murid merapikan perlengkapan belajar dan meja masing-masing, berdoa penutup dengan tertib, kemudian menjawab salam guru dengan sopan.');
          }

          return {
            guru: gLines.join('\n'),
            murid: mLines.join('\n'),
          };
        };

        const pengalamanBelajarHtml = safeUnits.map((u, idx) => {
          const tpObj = u.tp || fallbackTp;
          const tMenit = parseDurationInfo(u.durasi).totalMenit;
          const wPend = round5(tMenit * 0.15);
          const wPenutup = round5(tMenit * 0.15);
          const wInti = Math.max(15, tMenit - wPend - wPenutup);
          const wMemahami = round5(wInti * 0.30);
          const wAplikasikan = round5(wInti * 0.45);
          const wRefleksi = Math.max(5, wInti - wMemahami - wAplikasikan);

          const renderCallout = (bg, borderColor, textColor, innerHtml) => {
            if (forWord) {
              return `<p class="MsoNormal" style="${noPara} font-size:3pt; line-height:3pt; mso-line-height-rule:exactly;"><span style="font-size:3pt;">&nbsp;</span></p>`
                + `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border:none; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt;">`
                + `<tr><td bgcolor="${bg}" style="background-color:${bg}; border-top:none; border-right:none; border-bottom:none; border-left:2.5pt solid ${borderColor}; mso-border-left-alt:solid ${borderColor} 2.25pt; padding:4px 7px; font-size:${fsSmall}; color:${textColor};">`
                + `<div style="${noPara} color:${textColor}; font-size:${fsSmall};">${innerHtml}</div>`
                + `</td></tr></table>`;
            }
            return `<div style="margin:5px 0 0 0; background-color:${bg}; border-left:3px solid ${borderColor}; padding:5px 7px; color:${textColor}; font-size:${fsSmall}; line-height:1.35;">${innerHtml}</div>`;
          };

          const dimensiStageTags = {
            pendahuluan: [],
            memahami: [],
            mengaplikasikan: [],
            merefleksikan: [],
            penutup: [],
          };
          f.dimensiProfilLulusan.forEach((dim) => {
            const mapped = getDimensiAksiSiswa(dim, u.shortTitle);
            const tahapKey = dimensiStageTags[mapped.tahap] ? mapped.tahap : 'memahami';
            dimensiStageTags[tahapKey].push(
              forWord
                ? `<div style="${noPara} padding-top:2px; font-size:${fsSmall}; color:${theme.primaryTextOnLight};"><b>&#10003; [${esc(dim)}]:</b> ${esc(mapped.aksi)}</div>`
                : `<div style="margin:3px 0 0 0; background:${theme.primarySoftBg}; border-left:2.5px solid ${theme.primaryStripBorder}; padding:2px 6px; font-size:${fsSmall}; color:${theme.primaryTextOnLight}; line-height:1.3;"><b>&#10003; ${esc(dim)}:</b> ${esc(mapped.aksi)}</div>`
            );
          });

          const getGuruStageHtml = (indIdx, aksiGuruUtama) => {
            const baseActionHtml = formatFlowHtml(aksiGuruUtama, noPara, '<b>Aktivitas Guru:</b> ');
            if (f.indikatorKinerja.length > 0) {
              const picked = f.indikatorKinerja[indIdx % f.indikatorKinerja.length];
              const aksiRhk = getAksiGuruFromRhkIndikator(picked, u.shortTitle);
              return baseActionHtml + renderCallout(theme.accentSoftBg, theme.accentMain, theme.accentText, `<b>&#9733; RHK PMM:</b> ${esc(aksiRhk)}`);
            }
            return baseActionHtml;
          };

          const sintaks = getSintaksMetode(u.metode, u.shortTitle, mapel);
          const metodeContract = getMetodeContract(u.metode);
          const coreBlob = [u.pemantik, u.aktivitasEksplorasi, u.aktivitasAplikasi, u.refleksi, u.produkBukti].filter(Boolean).join(' ');
          const wajibCoreHtml = metodeContract.checkRegex.test(coreBlob)
            ? ''
            : renderCallout('#f8fafc', theme.primaryMain, '#0f172a', metodeContract.fallbackTrigger(esc(u.shortTitle)));
          const istilahInline = u.istilahKunci.map((k) => `<b>${esc(k)}</b>`).join(', ');
          const istilahPlain = u.istilahKunci.join(', ') || u.shortTitle;

          const habitsDisplay = u.kebiasaanHebat || getKebiasaanFallback(idx, u.shortTitle);
          const iceHtml = u.iceBreaking
            ? renderCallout('#fefce8', '#ca8a04', '#713f12', `<b>Ice Breaking (Sesuai Topik):</b> ${esc(u.iceBreaking)}`)
            : '';

          const guruJembatan = idx < safeUnits.length - 1
            ? `Guru menyampaikan gambaran singkat materi pertemuan berikutnya (${safeUnits[idx + 1].shortTitle}) serta mengingatkan persiapan yang perlu dibawa.`
            : `Guru menyampaikan tindak lanjut hasil asesmen sumatif (pengayaan/remedial) serta memberikan apresiasi atas tuntasnya seluruh rangkaian unit ${materi}.`;
          const muridJembatan = idx < safeUnits.length - 1
            ? `Murid menyimak dan mencatat gambaran serta persiapan untuk pertemuan berikutnya (${safeUnits[idx + 1].shortTitle}).`
            : `Murid menyimak dan mencatat rencana tindak lanjut (pengayaan/remedial) untuk unit ${materi}.`;

          const rawPendGM = parseGuruMurid(
            u.apersepsi,
            idx === 0
              ? `Guru melakukan apersepsi kontekstual sebagai asesmen diagnostik awal dengan mengaitkan pengalaman sehari-hari murid menuju materi ${materi}, lalu menggali pemahaman awal secara lisan.`
              : `Guru mengajak murid mengulas kembali temuan pada pertemuan sebelumnya (${safeUnits[idx - 1].shortTitle}) dan mengaitkannya secara langsung dengan topik baru hari ini (${u.shortTitle}).`,
            idx === 0
              ? `Murid menceritakan pengalaman atau pengetahuan awal mereka yang berkaitan dengan ${materi} secara aktif.`
              : `Murid menjawab pertanyaan ulasan mengenai ${safeUnits[idx - 1].shortTitle} dan menyimak keterkaitannya dengan topik baru hari ini.`
          );
          const pendGM = ensureOpeningFlow(rawPendGM.guru, rawPendGM.murid, {
            shortTitle: u.shortTitle,
            tpLabel: tpObj.label,
            pemantik: u.pemantik,
            hasIceBreaking: Boolean(u.iceBreaking),
          });

          const eksGM = parseGuruMurid(
            u.aktivitasEksplorasi,
            `Guru menampilkan stimulus atau contoh kontekstual terkait ${u.shortTitle}, memandu pengamatan murid, serta mengajukan pertanyaan penuntun untuk membangun pemahaman konsep inti.\nGuru memantau pemahaman awal murid, mencatat kata kunci di papan tulis, dan meluruskan miskonsepsi yang muncul.`,
            `Murid mengamati contoh kontekstual terkait ${u.shortTitle} dengan saksama, mencatat konsep dan istilah penting, serta mengajukan pertanyaan bila ada hal yang belum dipahami.\nMurid mendiskusikan dugaan awal bersama teman sebangku atau kelompok kecil dan menyimak klarifikasi guru.`
          );

          const aplGM = parseGuruMurid(
            u.aktivitasAplikasi,
            `Guru membagi murid ke dalam kelompok heterogen, menjelaskan peran masing-masing anggota, serta memaparkan langkah kerja LKPD/tugas terkait ${u.shortTitle}.\nGuru berkeliling memantau dinamika diskusi, memberi pertanyaan pemandu, dan memberikan pendampingan (scaffolding) sesuai kebutuhan belajar tiap kelompok.`,
            `Murid berbagi peran dalam kelompok, berkolaborasi mengerjakan aktivitas eksplorasi/LKPD mengenai ${u.shortTitle}, dan saling membantu anggota yang mengalami kesulitan.\nMurid memeriksa kembali ketepatan hasil kerja kelompok sebelum menyusunnya menjadi bukti belajar yang siap dipaparkan.`
          );

          const refGM = parseGuruMurid(
            u.refleksi,
            `Guru memfasilitasi perwakilan kelompok untuk mempresentasikan hasil kerja, mengatur alur tanya jawab, dan mengarahkan umpan balik sejawat yang santun.\nGuru mengajukan pertanyaan metakognitif untuk mengecek proses berpikir murid serta memberikan penguatan konsep inti atas ${u.shortTitle}.`,
            `Murid mempresentasikan temuan atau hasil kerja kelompok secara jelas, menanggapi pertanyaan dan saran teman dengan terbuka, serta mengapresiasi karya kelompok lain.\nMurid merefleksikan pemahaman kunci atas ${u.shortTitle}, mencatat kesulitan yang berhasil diatasi, dan memperbaiki bagian yang masih keliru.`
          );

          const rawPenGM = parseGuruMurid(u.penutup, '', '');
          const penGM = ensureClosingFlow(rawPenGM.guru, rawPenGM.murid, {
            istilahPlain,
            guruJembatan,
            muridJembatan,
          });

          return `
           
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall};">
              
              <tr>
                <td colspan="3" bgcolor="${theme.dark}" style="background-color:${theme.dark}; color:${theme.darkText}; padding:6px 10px; font-weight:bold; font-size:${fsBase};">
                  <div style="${noPara}">Pertemuan ${u.no} &mdash; ${esc(u.title)}</div>
                </td>
              </tr>
              <tr>
                <td colspan="3" bgcolor="${theme.primarySoftBg}" style="background-color:${theme.primarySoftBg}; border:${borderCell} padding:5px 10px; font-size:${fsSmall};">
                  <div style="${noPara}">
                    <b>Target TP:</b> <span style="color:${theme.accentStrongText}; font-weight:bold;">${esc(tpObj.label)} (${esc(tpObj.bloomLevel)})</span>
                    &nbsp;|&nbsp; <b>Alokasi:</b> ${esc(u.durasi)} (${tMenit} mnt)
                    &nbsp;|&nbsp; <b>Metode:</b> ${esc(u.metode)}
                  </div>
                  <div style="${noPara}"><b>Fokus Konsep:</b> ${esc(u.focus)}</div>
                  <div style="${noPara}"><b>Pertanyaan Pemantik:</b> <i>&ldquo;${esc(u.pemantik)}&rdquo;</i></div>
                  <div style="${noPara}"><b>Bukti Belajar / Tagihan:</b> ${esc(u.produkBukti)}</div>
                  ${u.diferensiasiSingkat ? `<div style="${noPara}"><b>Diferensiasi:</b> ${esc(u.diferensiasiSingkat)}</div>` : ''}
                </td>
              </tr>
              ${tableSpacer(4, true)}
              <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall};">
            
              ${buildRepeatHead(`
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px 6px; width:18%; text-align:left;">Tahap &amp; Waktu</th>
                <th style="border:${borderCell} padding:4px 8px; width:52%; text-align:left;">Aktivitas Pembelajaran Mendalam &amp; Cerminan Dimensi Lulusan</th>
                <th style="border:${borderCell} padding:4px 8px; width:30%; text-align:left;">Peran Guru (RHK &amp; Indikator PMM)</th>
              </tr>
              `)}
              ${buildSafeBody(`
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Pendahuluan</div>
                  <div style="${noPara} font-weight:bold; color:#0f172a;">(${wPend} menit)</div>
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${getGuruStageHtml(0, pendGM.guru)}
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${formatFlowHtml(pendGM.murid, noPara, '<b>[Berkesadaran] Aktivitas Murid:</b> ')}
                  ${iceHtml}
                  ${dimensiStageTags.pendahuluan.join('')}
                </td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Inti &ndash; Memahami</div>
                  <div style="${noPara} font-weight:bold; color:#0f172a;">(${wMemahami} menit)</div>
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${getGuruStageHtml(1, eksGM.guru)}
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  <div style="${noPara} padding-bottom:3px; font-size:${fsSmall};">${sintaks.memahami}</div>
                  ${formatFlowHtml(eksGM.murid, noPara, '<b>Aktivitas Murid:</b> ')}
                  ${istilahInline ? `<div style="${noPara} padding-top:4px; font-size:${fsSmall}; color:#475569;"><b>Istilah kunci:</b> ${istilahInline}.</div>` : ''}
                  ${wajibCoreHtml}
                  ${dimensiStageTags.memahami.join('')}
                </td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Inti &ndash; Mengaplikasikan</div>
                  <div style="${noPara} font-weight:bold; color:#0f172a;">(${wAplikasikan} menit)</div>
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${getGuruStageHtml(2, aplGM.guru)}
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  <div style="${noPara} padding-bottom:3px; font-size:${fsSmall};">${sintaks.mengaplikasikan}</div>
                  ${formatFlowHtml(aplGM.murid, noPara, '<b>Aktivitas Murid:</b> ')}
                  ${u.produkBukti ? `<div style="${noPara} padding-top:4px; font-size:${fsSmall}; color:#0f172a;"><b>Tagihan:</b> ${esc(u.produkBukti)}</div>` : ''}
                  ${dimensiStageTags.mengaplikasikan.join('')}
                </td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Inti &ndash; Merefleksikan</div>
                  <div style="${noPara} font-weight:bold; color:#0f172a;">(${wRefleksi} menit)</div>
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${getGuruStageHtml(3, refGM.guru)}
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  <div style="${noPara} padding-bottom:3px; font-size:${fsSmall};">${sintaks.merefleksikan}</div>
                  ${formatFlowHtml(refGM.murid, noPara, '<b>Aktivitas Murid:</b> ')}
                  ${u.asesmenFormatif ? `<div style="${noPara} padding-top:4px; font-size:${fsSmall}; color:#0f172a;"><b>Cek Formatif:</b> ${esc(u.asesmenFormatif)}</div>` : ''}
                  ${dimensiStageTags.merefleksikan.join('')}
                </td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Penutup</div>
                  <div style="${noPara} font-weight:bold; color:#0f172a;">(${wPenutup} menit)</div>
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${getGuruStageHtml(0, penGM.guru)}
                </td>
                <td style="border:${borderCell} padding:5px 8px; vertical-align:top;">
                  ${formatFlowHtml(penGM.murid, noPara, '<b>[Menggembirakan] Aktivitas Murid:</b> ')}
                  ${renderCallout('#f0fdf4', '#16a34a', '#14532d', `<b>&#9733; 7 Kebiasaan Anak Indonesia Hebat:</b> ${esc(habitsDisplay)}`)}
                  ${dimensiStageTags.penutup.join('')}
                </td>
              </tr>
            `, 0)}
            </table>`;
        }).join(tableSpacer(9));

        // Ragam bukti belajar unik (Bagian 5)
        const uniqueBuktiList = Array.from(new Set(safeUnits.map((u) => u.produkBukti).filter(Boolean)));
        const buktiSummaryText = uniqueBuktiList.length > 4
          ? `${uniqueBuktiList.slice(0, 4).join('; ')}; dll. (${uniqueBuktiList.length} ragam bukti belajar)`
          : (uniqueBuktiList.join('; ') || 'Lembar kerja peserta didik & catatan observasi');

        // Rubrik KKTP 4 Skala (Bagian 5)
        const normTp = (str) => String(str || '').replace(/^\s*\d+[\.\)]\s*/, '').replace(/\.+$/, '').trim().toLowerCase();
        const kktpTpRowsHtml = f.rubrikKktp.length > 0
          ? f.rubrikKktp.map((r, i) => {
            const bloom = detectBloomStage(r.tp).bloomLevel;
            const sameAsTpList = tpList[i] && normTp(tpList[i].text) === normTp(r.tp);
            return `
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:4px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.accentStrongText};">TP ${i + 1}</div>
                  <div style="${noPara} font-size:${fsSmall}; color:#475569;">${esc(bloom)}</div>
                  ${sameAsTpList ? '' : `<div style="${noPara} font-size:${forWord ? '7.5pt' : '9px'}; color:#64748b;">${esc(r.tp)}</div>`}
                </td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">${esc(r.perluBimbingan)}</td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">${esc(r.cukup)}</td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">${esc(r.baik)}</td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">${esc(r.sangatBaik)}</td>
              </tr>`;
          }).join('')
          : tpList.map((tp) => {
            const ringkas = String(tp.text || '').replace(/^Peserta\s+didik\s+mampu\s+/i, '').replace(/\.+$/, '');
            return `
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:4px 6px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.accentStrongText};">${esc(tp.label)}</div>
                  <div style="${noPara} font-size:${fsSmall}; color:#475569;">${esc(tp.bloomLevel)}</div>
                </td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">Belum mampu ${esc(ringkas)} tanpa pendampingan intensif.</td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">Mampu sebagian ${esc(ringkas)} dengan bimbingan guru/rekan.</td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">Mampu ${esc(ringkas)} secara tepat sesuai kriteria.</td>
                <td style="border:${borderCell} padding:4px 6px; vertical-align:top;">Mampu ${esc(ringkas)} secara mandiri, kreatif, dan membantu rekan.</td>
              </tr>`;
          }).join('');

        // Checklist Observasi Dimensi & RHK PMM (Bagian 5)
        const checklistRowsHtml = [
          ...f.dimensiProfilLulusan.map((d) => ({ kat: 'Dimensi Lulusan', teks: d })),
          ...f.indikatorKinerja.map((ind) => ({ kat: 'RHK PMM', teks: ind })),
        ].map((item, idx) => `
          <tr>
            <td style="border:${borderCell} padding:4px 6px; text-align:center; font-weight:bold; width:6%;" bgcolor="#f8fafc">${idx + 1}</td>
            <td style="border:${borderCell} padding:4px 6px; width:18%; font-weight:bold; color:${item.kat === 'RHK PMM' ? theme.accentStrongText : theme.primaryTextOnLight};">${item.kat}</td>
            <td style="border:${borderCell} padding:4px 8px; width:46%;">${esc(item.teks)}</td>
            <td style="border:${borderCell} padding:4px 6px; width:12%; text-align:center;">&#9744; Ya / &#9744; Belum</td>
            <td style="border:${borderCell} padding:4px 8px; width:18%;"></td>
          </tr>`).join('');

        // Glosarium (Bagian 6)
        const topGlosariumTerms = f.glosarium.length > 0
          ? f.glosarium.map((g) => ({ term: g.istilah, definition: g.definisi })).sort((a, b) => a.term.localeCompare(b.term, 'id'))
          : selectFallbackGlossary(safeUnits, materi, mapel, 8);
        const glosariumMid = Math.ceil(topGlosariumTerms.length / 2);
        const colLeftTerms = topGlosariumTerms.slice(0, glosariumMid)
          .map((item) => `<div style="${noPara}"><b>&bull; ${esc(item.term)}:</b> ${esc(item.definition)}</div>`).join('');
        const colRightTerms = topGlosariumTerms.slice(glosariumMid)
          .map((item) => `<div style="${noPara}"><b>&bull; ${esc(item.term)}:</b> ${esc(item.definition)}</div>`).join('');

        // Daftar Indikator RHK PMM (Bagian 1 & 8)
        const indikatorListHtml = f.indikatorKinerja.length > 0
          ? `<ol style="${noPara} margin-left:18pt; padding:0;">` + f.indikatorKinerja.map((ind) => `<li style="${noPara}">${esc(ind)}</li>`).join('') + `</ol>`
          : `<div style="${noPara} color:#64748b; font-style:italic;">Tidak ada indikator kinerja guru yang dicentang.</div>`;

        // Penonjolan Karakter sesuai Dimensi Profil Lulusan & Kegiatan Pembelajaran (Bagian 2)
        const tahapLabelMap = {
          pendahuluan: 'Pendahuluan',
          memahami: 'Inti – Memahami',
          mengaplikasikan: 'Inti – Mengaplikasikan',
          merefleksikan: 'Inti – Merefleksikan',
          penutup: 'Penutup',
        };
        const customKarakterLines = String(f.penonjolanKarakter || '')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        const penonjolanKarakterHtml = customKarakterLines.length > 0
          ? customKarakterLines.map((line) => {
            const cleanLine = line.replace(/^[•\-\*]\s*/, '');
            const colonIdx = cleanLine.indexOf(':');
            if (colonIdx > 0 && colonIdx <= 40) {
              const head = cleanLine.slice(0, colonIdx).trim();
              const rest = cleanLine.slice(colonIdx + 1).trim();
              return `<div style="${noPara} padding-bottom:2px;"><b>&bull; ${esc(head)}:</b> ${esc(rest)}</div>`;
            }
            return `<div style="${noPara} padding-bottom:2px;">&bull; ${esc(cleanLine)}</div>`;
          }).join('')
          : (f.dimensiProfilLulusan.length > 0
            ? f.dimensiProfilLulusan.map((dim) => {
              const mapped = getDimensiAksiSiswa(dim, materi);
              const tahapLbl = tahapLabelMap[mapped.tahap] || 'Kegiatan Inti';
              const refUnit = mapped.tahap === 'pendahuluan' || mapped.tahap === 'memahami'
                ? safeUnits[0]
                : mapped.tahap === 'penutup' || mapped.tahap === 'merefleksikan'
                  ? safeUnits[safeUnits.length - 1]
                  : safeUnits[Math.min(1, safeUnits.length - 1)];
              const refInfo = refUnit ? ` (contoh pada P${refUnit.no}: ${esc(refUnit.shortTitle)})` : '';
              return `<div style="${noPara} padding-bottom:2px;"><b>&bull; ${esc(dim)}:</b> ${esc(mapped.aksi)} <span style="color:#475569;">[Tahap ${esc(tahapLbl)}${refInfo}]</span></div>`;
            }).join('')
            : `<div style="${noPara} color:#64748b; font-style:italic;">Belum ada dimensi profil lulusan yang dipilih.</div>`);

        // Desain Lintas Disiplin, Ekosistem & Integrasi Pembelajaran (Bagian 3)
        const dp = f.desainPembelajaran || {};
        const konteksNote = f.konteksLokal.trim() ? `, serta memanfaatkan konteks lokal (${f.konteksLokal.trim()})` : '';
        const desainItems = [
          {
            label: 'Lintas Disiplin Ilmu',
            val: (dp.lintasDisiplin || '').trim()
              || `Keterkaitan konsep ${materi} (${mapel}) dengan mata pelajaran relevan di lingkungan belajar peserta didik (mis. pengolahan informasi, komunikasi gagasan, dan konteks sosial/alam sekitar).`,
          },
          {
            label: 'Kemitraan Pembelajaran',
            val: (dp.kemitraan || '').trim()
              || `Kolaborasi guru, peserta didik (tutor sebaya/kerja kelompok), orang tua/wali dalam pendampingan belajar di rumah, serta komunitas/narasumber lokal yang relevan dengan ${materi}.`,
          },
          {
            label: 'Lingkungan Pembelajaran',
            val: (dp.lingkungan || '').trim()
              || `Ruang kelas fleksibel untuk diskusi kelompok, iklim belajar aman dan inklusif berbasis kesepakatan kelas${konteksNote}.`,
          },
          {
            label: 'Pemanfaatan Digital',
            val: (dp.pemanfaatanDigital || '').trim()
              || 'Penggunaan media presentasi visual, sumber belajar digital terkurasi, serta kuis/refleksi daring sesuai ketersediaan sarana (dengan alternatif luring bila perangkat terbatas).',
          },
          {
            label: 'Integrasi Keterampilan Literasi',
            val: (dp.literasi || '').trim()
              || `Menelaah teks, instruksi LKPD, atau stimulus kontekstual terkait ${materi}; mencatat istilah kunci; serta menyampaikan argumen lisan dan tulisan secara runtut.`,
          },
          {
            label: 'Integrasi Keterampilan Numerasi',
            val: (dp.numerasi || '').trim()
              || `Membaca, mengolah, atau menafsirkan informasi kuantitatif (angka, urutan waktu, tabel, grafik, perbandingan, atau estimasi sederhana) yang relevan dengan ${materi}.`,
          },
        ];
        const desainRowsHtml = desainItems.map((row, i) => `
              <tr bgcolor="${i % 2 === 1 ? '#f8fafc' : '#ffffff'}" style="background-color:${i % 2 === 1 ? '#f8fafc' : '#ffffff'};">
                <td bgcolor="#f8fafc" style="width:28%; background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">${esc(row.label)}</td>
                <td style="width:72%; border:${borderCell} padding:6px 10px; vertical-align:top;">${nl2br(row.val)}</td>
              </tr>`).join('');

        // Kerangka LKPD (Bagian 6)
        const lkpdSeqText = safeUnits.slice(0, 6).map((u, i) => `P${i + 1}: ${esc(u.shortTitle)}`).join(' &rarr; ')
          + (safeUnits.length > 6 ? ` &rarr; ... &rarr; P${safeUnits.length}: ${esc(safeUnits[safeUnits.length - 1].shortTitle)}` : '');

        const pengayaanText = (f.diferensiasi.pengayaan || '').trim()
          ? nl2br(f.diferensiasi.pengayaan)
          : `Peserta didik yang melampaui KKTP diberikan tantangan eksplorasi lanjutan atau menjadi tutor sebaya pada sub-materi <b>${esc(safeUnits[Math.max(0, safeUnits.length - 3)]?.shortTitle || materi)}</b>.`;
        const remedialText = (f.diferensiasi.remedial || '').trim()
          ? nl2br(f.diferensiasi.remedial)
          : `Peserta didik yang memerlukan bimbingan diberikan pendampingan ulang visual/konkret dan latihan bertahap pada konsep esensial <b>${esc(safeUnits[0]?.shortTitle || materi)}</b>.`;

        const hasDifDetail = Boolean((f.diferensiasi.konten || '').trim() || (f.diferensiasi.proses || '').trim() || (f.diferensiasi.produk || '').trim());
        const hasMedia = Boolean((f.mediaAlatSumber.media || '').trim() || (f.mediaAlatSumber.alatBahan || '').trim() || (f.mediaAlatSumber.sumberBelajar || '').trim());

        // Lampiran Opsional (hanya tampil jika diisi / di-generate di Tab 4 atau Studio AI)
        const lampiranSoalHtml = f.bankSoalAsesmen.length > 0
          ? `
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-top:${forWord ? '0' : '12px'}; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr>
                <td colspan="4" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px;">
                  <div style="${noPara}">LAMPIRAN A: INSTRUMEN / BANK SOAL ASESMEN &amp; PEDOMAN PENSKORAN</div>
                </td>
              </tr>
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px; width:6%;">No</th>
                <th style="border:${borderCell} padding:4px 6px; width:15%;">Jenis / Level</th>
                <th style="border:${borderCell} padding:4px 8px; width:43%; text-align:left;">Pertanyaan / Tugas</th>
                <th style="border:${borderCell} padding:4px 8px; width:36%; text-align:left;">Kunci / Pedoman Skor</th>
              </tr>
              `)}
              ${buildSafeBody(f.bankSoalAsesmen.map((item, i) => `
                <tr bgcolor="${i % 2 === 1 ? '#f8fafc' : '#ffffff'}" style="background-color:${i % 2 === 1 ? '#f8fafc' : '#ffffff'};">
                  <td style="border:${borderCell} padding:4px 6px; text-align:center; font-weight:bold; vertical-align:top;">${i + 1}</td>
                  <td style="border:${borderCell} padding:4px 6px; text-align:center; vertical-align:top;">${esc(item.jenis)}<br><b>${esc(item.level)}</b></td>
                  <td style="border:${borderCell} padding:4px 8px; vertical-align:top;">${nl2br(item.pertanyaan)}</td>
                  <td style="border:${borderCell} padding:4px 8px; vertical-align:top;">${nl2br(item.jawabanAtauKunci)}</td>
                </tr>`).join(''), 0)}
            </table>`
          : '';

        const hasLkpdText = (v) => String(v || '').trim().length > 0;
        const lampiranLkpdHtml = f.lkpd.length > 0
          ? `
            ${f.bankSoalAsesmen.length > 0 ? tableSpacer(10) : ''}
            <table class="rpm-keep-next" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-top:${forWord ? '0' : '12px'}; margin-bottom:${forWord ? '0' : '6px'}; ${keepInsideCss} ${keepNextCss}">
              <tr>
                <td bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px; ${keepNextCss}">
                  <div style="${noPara} ${keepNextCss}">LAMPIRAN B: GARIS BESAR LKPD</div>
                </td>
              </tr>
            </table>
            ${tableSpacer(5, true)}
            ${f.lkpd.map((l) => `
              <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '8px'}; border:${borderOuter} font-size:${fsSmall};">
                ${buildRepeatHead(`
                <tr><td colspan="2" bgcolor="${theme.dark}" style="background-color:${theme.dark}; color:${theme.darkText}; padding:4px 8px; font-weight:bold;"><div style="${noPara}">P${esc(l.pertemuanNo)} &mdash; ${esc(l.judul)}</div></td></tr>
                `)}
                ${buildSafeBody(`
                ${hasLkpdText(l.tujuanSingkat) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Tujuan</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${esc(l.tujuanSingkat)}</div></td></tr>` : ''}
                ${hasLkpdText(l.fokusLiterasi) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Fokus Literasi LKPD</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.fokusLiterasi)}</div></td></tr>` : ''}
                ${hasLkpdText(l.fokusNumerasi) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Fokus Numerasi LKPD</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.fokusNumerasi)}</div></td></tr>` : ''}
                ${hasLkpdText(l.alatBahan) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Alat/Bahan</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.alatBahan)}</div></td></tr>` : ''}
                ${hasLkpdText(l.petunjukBelajar) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Petunjuk Belajar</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.petunjukBelajar)}</div></td></tr>` : ''}
                <tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Langkah Kerja</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.langkahKerja)}</div></td></tr>
                ${hasLkpdText(l.pertanyaanPanduan) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Pertanyaan Panduan</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.pertanyaanPanduan)}</div></td></tr>` : ''}
                ${hasLkpdText(l.pertanyaanDiskusiRefleksi) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Pertanyaan Diskusi &amp; Refleksi</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.pertanyaanDiskusiRefleksi)}</div></td></tr>` : ''}
                ${hasLkpdText(l.latihanTerstruktur) ? `<tr><td width="24%" bgcolor="#f8fafc" style="width:24%; background-color:#f8fafc; border:${borderCell} padding:4px 8px; font-weight:bold; vertical-align:top;">Latihan Terstruktur</td><td style="border:${borderCell} padding:4px 8px; vertical-align:top;"><div style="${noPara}">${nl2br(l.latihanTerstruktur)}</div></td></tr>` : ''}
              `, 0)}
              </table>`).join(tableSpacer(6))}`
          : '';

        const ttdSpace = (imgUrl) => imgUrl
          ? `<div style="${noPara} height:48px; padding:4px 0; ${keepInsideCss} ${keepNextCss}"><img src="${esc(imgUrl)}" style="max-height:44px; max-width:100%; height:auto; width:auto; object-fit:contain;"></div>`
          : `<div style="${noPara} ${keepNextCss}">&nbsp;</div><div style="${noPara} ${keepNextCss}">&nbsp;</div><div style="${noPara} ${keepNextCss}">&nbsp;</div>`;
        return `
          <div style="font-family: Calibri, Arial, sans-serif; color:#0f172a; line-height:1.15; font-size:${fsBase}; ${noPara}">
            <!-- KOP SURAT & LOGO -->
            ${(() => {
              const sKop = window.AppAuth?.school || {};
              const szL = state.assetSizes?.logoPemda || { w: 52, h: 52 };
              const szR = state.assetSizes?.logoSekolah || { w: 52, h: 52 };
              const buildLogoTag = (url, alt, sz) => {
                if (!url) return '';
                if (forWord) {
                  const wPt = (sz.w * 0.75).toFixed(1);
                  const hPt = (sz.h * 0.75).toFixed(1);
                  return `<img src="${esc(url)}" alt="${alt}" width="${sz.w}" height="${sz.h}" style="width:${wPt}pt; height:${hPt}pt; border:0;">`;
                }
                return `<img src="${esc(url)}" alt="${alt}" style="max-height:52px; max-width:60px; width:auto; height:auto; object-fit:contain; border:0;">`;
              };
              const logoL = buildLogoTag(state.assets.logoPemda, 'Logo Daerah', szL);
              const logoR = buildLogoTag(state.assets.logoSekolah, 'Logo Sekolah', szR);
              if (!logoL && !logoR && !sKop.instansi_induk && !sKop.alamat && !sKop.npsn) return '';
              return `
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; table-layout:fixed; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; border-bottom:2.5px solid ${theme.primaryMain};">
                  <colgroup>
                    <col style="width:13%;">
                    <col style="width:74%;">
                    <col style="width:13%;">
                  </colgroup>
                  <tr>
                    <td width="13%" style="width:13%; text-align:left; vertical-align:middle; padding-bottom:6px;">${logoL || '&nbsp;'}</td>
                    <td width="74%" style="width:74%; text-align:center; vertical-align:middle; padding-bottom:6px;">
                      ${sKop.instansi_induk ? `<div style="${noPara} font-size:${forWord ? '9pt' : '11px'}; font-weight:bold; text-transform:uppercase;">${esc(sKop.instansi_induk)}</div>` : ''}
                      <div style="${noPara} font-size:${forWord ? '13pt' : '16px'}; font-weight:bold; color:${theme.primaryMain};">${esc(satuanPendidikan || sKop.nama_sekolah || 'Satuan Pendidikan')}</div>
                      ${(sKop.alamat || sKop.npsn) ? `<div style="${noPara} font-size:${fsSmall}; color:#475569;">${esc(sKop.alamat || '')}${sKop.alamat && sKop.npsn ? ' &bull; ' : ''}${sKop.npsn ? `NPSN: ${esc(sKop.npsn)}` : ''}</div>` : ''}
                    </td>
                    <td width="13%" style="width:13%; text-align:right; vertical-align:middle; padding-bottom:6px;">${logoR || '&nbsp;'}</td>
                  </tr>
                </table>
                ${tableSpacer(8)}`;
            })()}
            <!-- HEADER JUDUL -->
            <div style="text-align:center; padding-bottom:${forWord ? '0' : '10px'}; ${noPara}">
              <h1 style="${noPara} font-size:${forWord ? '16pt' : '19px'}; font-weight:bold; color:#0f172a; text-transform:uppercase; letter-spacing:0.4px;">
                RENCANA PEMBELAJARAN MENDALAM (RPM)
              </h1>
              <p style="${noPara} padding-top:2px; font-size:${forWord ? '10pt' : '12px'}; color:#475569;">
                Metode Belajar Berkesadaran, Bermakna, &amp; Menggembirakan
              </p>
            </div>
            ${tableSpacer(8)}




            <!-- BANNER JUDUL DOKUMEN -->
            <table class="rpm-keep-next" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '4px'}; border:${borderOuter} ${keepInsideCss} ${keepNextCss}">
              <tr>
                <td bgcolor="${theme.primaryBanner}" style="background-color:${theme.primaryBanner}; padding:10px 12px; ${keepNextCss}">
                  <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse;">
                    <tr>
                      <td bgcolor="${theme.dark}" style="background-color:${theme.dark}; color:${theme.darkText}; text-align:center; font-weight:bold; font-size:${forWord ? '11pt' : '12px'}; padding:5px 10px; letter-spacing:1px; ${keepNextCss}">
                        <div style="${noPara} ${keepNextCss}">DOKUMEN PERENCANAAN PEMBELAJARAN</div>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
            ${tableSpacer(4, true)}

            <!-- BAGIAN 1: IDENTITAS -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsBase};">
              <tr>
                <td colspan="2" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px; letter-spacing:0.4px;">
                  <div style="${noPara}">1. IDENTITAS</div>
                </td>
              </tr>
             <tr>
                <td width="30%" bgcolor="#f8fafc" style="width:30%; background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Nama Satuan Pendidikan</td>
                <td width="70%" style="width:70%; border:${borderCell} padding:6px 10px;">${esc(satuanPendidikan)}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Mata Pelajaran</td>
                <td style="border:${borderCell} padding:6px 10px;">${esc(mapel)}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Kelas / Fase / Semester</td>
                <td style="border:${borderCell} padding:6px 10px;">${esc(f.kelasLabel)} (${esc(f.jenjang)} &ndash; ${esc(fase)}) / ${esc(semesterLabel)}${f.tahunAjaran ? ` &bull; TA ${esc(f.tahunAjaran)}` : ''}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Materi Pokok</td>
                <td style="border:${borderCell} padding:6px 10px; font-weight:bold; color:${theme.primaryTextOnLight};">${esc(materi)}</td>
              </tr>
              ${f.capaianPembelajaran.trim() ? `
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Capaian Pembelajaran</td>
                <td style="border:${borderCell} padding:6px 10px;">${nl2br(f.capaianPembelajaran)}</td>
              </tr>` : ''}
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Alokasi Pertemuan &amp; Durasi</td>
                <td style="border:${borderCell} padding:6px 10px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:#0f172a; padding-bottom:2px;">${safeUnits.length} Pertemuan (Total ${totalJp} JP / ~${totalMenitAll} menit)</div>
                  ${alokasiDetailHtml}
                </td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Landasan Regulasi / Konsep</td>
                <td style="border:${borderCell} padding:6px 10px; color:${theme.accentText}; font-weight:bold;">${esc(f.landasanRegulasi)}</td>
              </tr>
             <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Rencana Hasil</td>
                <td style="border:${borderCell} padding:6px 10px;">
                  <div style="${noPara} color:${theme.primarySub}; font-weight:bold;">Ekspektasi pada Peserta Didik</div>
                  <div style="${noPara}">${esc(f.ekspektasi)}</div>
                </td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Rencana Hasil Kerja (RHK) PMM</td>
                <td style="border:${borderCell} padding:6px 10px; color:${theme.accentStrongText}; font-weight:bold; vertical-align:top;">${esc(rhk.title)}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Indikator Kinerja Terkait</td>
                <td style="border:${borderCell} padding:6px 10px; font-size:${fsSmall}; vertical-align:top;">${indikatorListHtml}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Guru &amp; Kepala Sekolah</td>
                <td style="border:${borderCell} padding:6px 10px; font-size:${fsSmall};">
                  <div style="${noPara}"><b>Guru:</b> ${esc(namaGuru)} (${esc(jenisNipGuru)}. ${esc(nipGuru)})</div>
                  <div style="${noPara}"><b>Kepala Sekolah:</b> ${esc(namaKepsek)} (NIP. ${esc(nipKepsek)})</div>
                </td>
              </tr>
            </table>
            ${tableSpacer(9)}

           <!-- BAGIAN 2A: IDENTIFIKASI -->
            <table class="rpm-keep-next" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '4px'}; border:${borderOuter} font-size:${fsSmall}; ${keepInsideCss} ${keepNextCss}">
              ${buildRepeatHead(`
              <tr>
                <td colspan="2" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px;">
                  <div style="${noPara}">2. IDENTIFIKASI &amp; PEMETAAN TUJUAN PEMBELAJARAN</div>
                </td>
              </tr>
              `)}
              <tbody>
                <tr class="rpm-keep-next" style="${keepInsideCss} ${keepNextCss}">
                  <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 10px; font-weight:bold; width:26%; ${keepNextCss}"><div style="${noPara} ${keepNextCss}">Dimensi Profil Lulusan</div></td>
                  <td style="border:${borderCell} padding:5px 10px; ${keepNextCss}"><div style="${noPara} ${keepNextCss}">${dimensiBadgesHtml}</div></td>
                </tr>
                <tr class="rpm-keep-next" style="${keepInsideCss} ${keepNextCss}">
                  <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:5px 10px; font-weight:bold; ${keepNextCss}"><div style="${noPara} ${keepNextCss}">Rencana Integrasi RHK PMM</div></td>
                  <td style="border:${borderCell} padding:5px 10px; color:${theme.accentStrongText}; font-weight:bold; ${keepNextCss}"><div style="${noPara} ${keepNextCss}">${esc(rhk.title)}</div></td>
                </tr>
              </tbody>
            </table>
            ${tableSpacer(4, true)}

            <!-- BAGIAN 2B: PEMETAAN TP -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px 6px; width:10%;">TP</th>
                <th style="border:${borderCell} padding:4px 8px; width:48%;">Bunyi Tujuan Pembelajaran</th>
                <th style="border:${borderCell} padding:4px 6px; width:18%;">Level Kognitif</th>
                <th style="border:${borderCell} padding:4px 6px; width:24%;">Distribusi Pertemuan</th>
              </tr>
              `)}
              ${buildSafeBody(tpDistributionRowsHtml, 1)}
            </table>
            ${tableSpacer(9)}

            <!-- BAGIAN 3: DESAIN LINTAS DISIPLIN, EKOSISTEM & INTEGRASI PEMBELAJARAN -->
            <table class="rpm-keep-next" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:0; border:${borderOuter} border-bottom:none; ${keepInsideCss} ${keepNextCss}">
              <tr>
                <td bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px; border:none; ${keepNextCss}">
                  <div style="${noPara} ${keepNextCss}">3. DESAIN LINTAS DISIPLIN, EKOSISTEM &amp; INTEGRASI PEMBELAJARAN</div>
                </td>
              </tr>
            </table>
            ${tableSpacer(1, true)}

                <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall}; page-break-inside:avoid;">
              ${buildRepeatHead(`
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px 8px; width:28%; text-align:left;">Komponen</th>
                <th style="border:${borderCell} padding:4px 8px; width:72%; text-align:left;">Penerapan Spesifik dalam Pembelajaran</th>
              </tr>
              `)}
              ${buildSafeBody(desainRowsHtml, 1)}
            </table>
            ${tableSpacer(9)}

            <!-- BAGIAN 4: PETA JALAN PEMBAGIAN SUB-MATERI & STRATEGI -->
            <table class="rpm-keep-next" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:0; border:${borderOuter} border-bottom:none; ${keepInsideCss} ${keepNextCss}">
                <tr>
                <td colspan="6" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px;">
                  <div style="${noPara}">4. PETA JALAN PEMBAGIAN SUB-MATERI &amp; STRATEGI (PERTEMUAN 1&ndash;${safeUnits.length})</div>
                </td>
              </tr>

<table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall};">
              
                ${buildRepeatHead(`
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px 6px; width:7%;">Ke-</th>
                <th style="border:${borderCell} padding:4px 8px; width:27%; text-align:left;">Sub-Materi Spesifik</th>
                <th style="border:${borderCell} padding:4px 6px; width:10%;">TP</th>
                <th style="border:${borderCell} padding:4px 6px; width:13%;">Durasi</th>
                <th style="border:${borderCell} padding:4px 8px; width:20%; text-align:left;">Metode Pedagogis</th>
                <th style="border:${borderCell} padding:4px 8px; width:23%; text-align:left;">Bukti Belajar / Tagihan</th>
              </tr>
              `)}
              ${buildSafeBody(petaJalanRowsHtml, 1)}
            </table>
            ${tableSpacer(9)}

            <!-- BAGIAN 5: LANGKAH-LANGKAH PEMBELAJARAN MENDALAM (PER PERTEMUAN) -->
            <table class="rpm-keep-next" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; margin-bottom:${forWord ? '0' : '6px'}; ${keepInsideCss} ${keepNextCss}">
              <tr>
                <td bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px; ${keepNextCss}">
                  <div style="${noPara} ${keepNextCss}">5. LANGKAH-LANGKAH PEMBELAJARAN MENDALAM (PER PERTEMUAN)</div>
                </td>
              </tr>
            </table>
            ${tableSpacer(5, true)}
            ${pengalamanBelajarHtml}
            ${tableSpacer(9)}

            <!-- BAGIAN 6: ASESMEN PEMBELAJARAN & RUBRIK KKTP -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '8px'}; border:${borderOuter} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr>
                <td colspan="3" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px;">
                  <div style="${noPara}">6. ASESMEN PEMBELAJARAN &amp; RUBRIK KKTP</div>
                </td>
              </tr>
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px 6px; width:20%; text-align:left;">Jenis Asesmen</th>
                <th style="border:${borderCell} padding:4px 8px; width:40%; text-align:left;">Teknik &amp; Ragam Bukti Belajar</th>
                <th style="border:${borderCell} padding:4px 8px; width:40%; text-align:left;">Fokus Pengukuran</th>
              </tr>
              `)}
              ${buildSafeBody(`
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:4px 6px; font-weight:bold;">Diagnostik (Awal)</td>
                <td style="border:${borderCell} padding:4px 8px;">Tanya jawab pemantik &amp; pemetaan kesiapan prasyarat pada Pertemuan 1.</td>
                <td style="border:${borderCell} padding:4px 8px;">Mengetahui kesiapan awal dan kebutuhan belajar peserta didik.</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:4px 6px; font-weight:bold;">Formatif (Proses)</td>
                <td style="border:${borderCell} padding:4px 8px;">Observasi diskusi &amp; tagihan unik tiap pertemuan: ${esc(buktiSummaryText)}.</td>
                <td style="border:${borderCell} padding:4px 8px;">Memantau perkembangan TP dan Dimensi Profil Lulusan secara berkelanjutan.</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:4px 6px; font-weight:bold;">Sumatif (Akhir)</td>
                <td style="border:${borderCell} padding:4px 8px;">Unjuk kerja / proyek / portofolio / penilaian komprehensif akhir unit.</td>
                <td style="border:${borderCell} padding:4px 8px;">Mengukur ketercapaian menyeluruh seluruh Tujuan Pembelajaran.</td>
              </tr>
              `, 1)}
            </table>
            ${tableSpacer(6)}

            <!-- Rubrik KKTP 4 Skala -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '8px'}; border:${borderCell} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr bgcolor="${theme.dark}" style="background-color:${theme.dark}; color:${theme.darkText};">
                <th colspan="5" style="padding:4px 8px; text-align:left;">Rubrik KKTP 4 Skala ${f.rubrikKktp.length > 0 ? '' : '(Otomatis Turunan TP)'}</th>
              </tr>
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px 6px; width:16%; text-align:left;">Kode TP</th>
                <th style="border:${borderCell} padding:4px 6px; width:21%;">Perlu Bimbingan (1)</th>
                <th style="border:${borderCell} padding:4px 6px; width:21%;">Cukup (2)</th>
                <th style="border:${borderCell} padding:4px 6px; width:21%;">Baik (3)</th>
                <th style="border:${borderCell} padding:4px 6px; width:21%;">Sangat Baik (4)</th>
              </tr>
              `)}
              ${buildSafeBody(kktpTpRowsHtml, 1)}
            </table>
            ${tableSpacer(6)}

            <!-- Checklist Observasi Dimensi & RHK PMM -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderCell} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr bgcolor="${theme.dark}" style="background-color:${theme.dark}; color:${theme.darkText};">
                <th colspan="5" style="padding:4px 8px; text-align:left;">Checklist Observasi Ketercapaian Dimensi Profil Lulusan &amp; RHK PMM</th>
              </tr>
              <tr bgcolor="${theme.primarySubheadBg}" style="background-color:${theme.primarySubheadBg}; color:${theme.primarySubheadText};">
                <th style="border:${borderCell} padding:4px; width:6%;">No</th>
                <th style="border:${borderCell} padding:4px 6px; width:18%; text-align:left;">Kategori</th>
                <th style="border:${borderCell} padding:4px 8px; width:46%; text-align:left;">Aspek / Indikator</th>
                <th style="border:${borderCell} padding:4px 6px; width:12%;">Status</th>
                <th style="border:${borderCell} padding:4px 8px; width:18%; text-align:left;">Catatan</th>
              </tr>
              `)}
              ${buildSafeBody(checklistRowsHtml || `<tr><td colspan="5" style="border:${borderCell} padding:6px; text-align:center; font-style:italic; color:#64748b;">Belum ada dimensi atau indikator PMM yang dipilih.</td></tr>`, 1)}
            </table>
            ${tableSpacer(9)}

            <!-- BAGIAN 7: TINDAK LANJUT, REFLEKSI, KERANGKA LKPD & GLOSARIUM -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '8px'}; border:${borderOuter} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr>
                <td colspan="2" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px;">
                  <div style="${noPara}">7. TINDAK LANJUT, REFLEKSI, KERANGKA LKPD &amp; GLOSARIUM</div>
                </td>
              </tr>
              `)}
              ${buildSafeBody(`
              <tr>
                <td width="50%" style="width:50%; border:${borderCell} padding:6px 10px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Pengayaan</div>
                  <div style="${noPara}">${pengayaanText}</div>
                </td>
                <td width="50%" style="width:50%; border:${borderCell} padding:6px 10px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Remedial</div>
                  <div style="${noPara}">${remedialText}</div>
                </td>
              </tr>
              ${hasDifDetail ? `
              <tr>
                <td colspan="2" style="border:${borderCell} padding:6px 10px;">
                  <div style="${noPara} font-weight:bold; color:${theme.primarySub};">Strategi Diferensiasi</div>
                  ${f.diferensiasi.konten ? `<div style="${noPara}"><b>Konten:</b> ${nl2br(f.diferensiasi.konten)}</div>` : ''}
                  ${f.diferensiasi.proses ? `<div style="${noPara}"><b>Proses:</b> ${nl2br(f.diferensiasi.proses)}</div>` : ''}
                  ${f.diferensiasi.produk ? `<div style="${noPara}"><b>Produk:</b> ${nl2br(f.diferensiasi.produk)}</div>` : ''}
                </td>
              </tr>` : ''}
              <tr bgcolor="#f8fafc" style="background-color:#f8fafc;">
                <td style="border:${borderCell} padding:6px 10px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.darkTextOnLight};">Refleksi Guru</div>
                  <div style="${noPara}">1. Apakah seluruh pembagian sub-materi berjalan sesuai waktu?</div>
                  <div style="${noPara}">2. Sub-materi mana yang membutuhkan penguatan tambahan?</div>
                  <div style="${noPara}">3. Bagaimana keterlaksanaan indikator RHK PMM hari ini?</div>
                </td>
                <td style="border:${borderCell} padding:6px 10px; vertical-align:top;">
                  <div style="${noPara} font-weight:bold; color:${theme.darkTextOnLight};">Refleksi Peserta Didik</div>
                  <div style="${noPara}">1. Sub-materi mana yang paling menarik dan mudah dipahami?</div>
                  <div style="${noPara}">2. Bagian mana yang masih terasa menantang?</div>
                  <div style="${noPara}">3. Apa target belajarmu untuk pertemuan berikutnya?</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" style="border:${borderCell} padding:6px 10px;">
                  <div style="${noPara} font-weight:bold; color:${theme.primaryTextOnLight};">Kerangka LKPD Terstruktur</div>
                  <div style="${noPara}">Alur LKPD mengikuti urutan sub-materi inti: ${lkpdSeqText}. Setiap LKPD memuat: (1) Tujuan &amp; identitas kelompok, (2) Fokus Literasi &amp; Numerasi LKPD, (3) Alat/bahan &amp; Petunjuk Belajar, (4) Langkah Kerja &amp; Pertanyaan Panduan, serta (5) Pertanyaan Diskusi &amp; Refleksi dan Latihan Terstruktur bila relevan.</div>
                  </td>
              </tr>
              ${hasMedia ? `
              <tr>
                <td colspan="2" style="border:${borderCell} padding:6px 10px;">
                  <div style="${noPara} font-weight:bold; color:${theme.primaryTextOnLight};">Media, Alat &amp; Sumber Belajar</div>
                  <div style="${noPara}"><b>Media:</b> ${esc(f.mediaAlatSumber.media || '-')} &nbsp;|&nbsp; <b>Alat/Bahan:</b> ${esc(f.mediaAlatSumber.alatBahan || '-')} &nbsp;|&nbsp; <b>Sumber:</b> ${esc(f.mediaAlatSumber.sumberBelajar || '-')}</div>
                </td>
              </tr>` : ''}
              `, 0)}
            </table>
            ${tableSpacer(6)}

            <!-- Glosarium -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderCell} font-size:${fsSmall}; ${keepInsideCss}">
              ${buildRepeatHead(`
              <tr bgcolor="${theme.dark}" style="background-color:${theme.dark}; color:${theme.darkText};">
                <th colspan="2" style="border:${borderCell} padding:4px 8px; text-align:left;">Glosarium ${f.glosarium.length > 0 ? `(${topGlosariumTerms.length} Istilah Kunci)` : `Otomatis (${topGlosariumTerms.length} Istilah Kunci Terpenting)`}</th>
              </tr>
              `)}
              ${buildSafeBody(`
              <tr>
                <td width="50%" style="width:50%; border:${borderCell} padding:5px 8px; vertical-align:top;">${colLeftTerms || '-'}</td>
                <td width="50%" style="width:50%; border:${borderCell} padding:5px 8px; vertical-align:top;">${colRightTerms || '-'}</td>
              </tr>
              `, 0)}
            </table>
            ${tableSpacer(9)}

            <!-- BAGIAN 8: INTEGRASI KINERJA PMM & PENGESAHAN -->
            <!-- BAGIAN 7: INTEGRASI KINERJA PMM & PENGESAHAN -->
            <table width="100%" cellpadding="0" cellspacing="0" style="width:100%; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; margin-bottom:${forWord ? '0' : '12px'}; border:${borderOuter} font-size:${fsSmall};">
              ${buildRepeatHead(`
              <tr>
                <td colspan="2" bgcolor="${theme.primaryMain}" style="background-color:${theme.primaryMain}; color:${theme.primaryHeaderText}; font-weight:bold; font-size:${fsHead}; padding:6px 12px;">
                  <div style="${noPara}">7. INTEGRASI KINERJA PMM &amp; PENGESAHAN</div>
                </td>
              </tr>
              `)}
              ${buildSafeBody(`
              <tr>
                <td width="28%" bgcolor="#f8fafc" style="width:28%; background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">RHK Prioritas di PMM</td>
                <td width="72%" style="width:72%; border:${borderCell} padding:6px 10px; font-weight:bold; color:${theme.accentStrongText};">${esc(rhk.title)}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Indikator Kinerja Guru</td>
                <td style="border:${borderCell} padding:6px 10px;">${indikatorListHtml}</td>
              </tr>
              <tr>
                <td bgcolor="#f8fafc" style="background-color:#f8fafc; border:${borderCell} padding:6px 10px; font-weight:bold; vertical-align:top;">Bukti Dukung Praktik</td>
                <td style="border:${borderCell} padding:6px 10px;">Dokumen RPM ini, lembar observasi keterlaksanaan RHK, dokumentasi aktivitas kelompok, serta kumpulan bukti belajar peserta didik.</td>
              </tr>
              `, 1)}
            </table>
            ${tableSpacer(10)}

            <div class="rpm-keep-together" style="${keepInsideCss} ${noPara}">
              <table class="rpm-keep-together" width="100%" cellpadding="0" cellspacing="0" style="width:100%; border:none; border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; font-size:${fsBase}; ${keepInsideCss}">
                <tbody>
                  <tr class="rpm-keep-together" style="${keepInsideCss}">
                    <td width="50%" style="width:50%; border:none; text-align:left; vertical-align:top; padding:6px 16px 0 8px; ${keepInsideCss}">
                      <div style="${noPara} ${keepNextCss}">Mengetahui,</div>
                      <div style="${noPara} font-weight:bold; ${keepNextCss}">Kepala Sekolah</div>
                      ${ttdSpace(state.assets.ttdKepsek)}
                      <div style="${noPara} font-weight:bold; text-decoration:underline; ${keepNextCss}">${esc(namaKepsek)}</div>
                      <div style="${noPara}">NIP. ${esc(nipKepsek)}</div>
                    </td>
                    <td width="50%" style="width:50%; border:none; text-align:left; vertical-align:top; padding:6px 8px 0 24px; ${keepInsideCss}">
                      <div style="${noPara} ${keepNextCss}">${esc(tempatTanggal)}</div>
                      <div style="${noPara} font-weight:bold; ${keepNextCss}">Guru Mata Pelajaran</div>
                      ${ttdSpace(state.assets.ttdGuru)}
                      <div style="${noPara} font-weight:bold; text-decoration:underline; ${keepNextCss}">${esc(namaGuru)}</div>
                      <div style="${noPara}">${esc(jenisNipGuru)}. ${esc(nipGuru)}</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            ${(lampiranSoalHtml || lampiranLkpdHtml) ? pageBreakHtml : ''}
            ${lampiranSoalHtml}
            ${lampiranLkpdHtml}
          </div>`;
      }

      function renderPreview() {
        const paper = document.getElementById('previewPaper');
        paper.classList.toggle('is-f4', state.form.ukuranKertas === 'F4');
        paper.innerHTML = buildRpmDocumentHtml(false);
        applyAutoJustify(paper);
        document.getElementById('previewBadge').textContent = `${state.form.ukuranKertas} · Portrait`;
        const pageRule = state.form.ukuranKertas === 'F4'
          ? '@page { size: 215mm 330mm; margin: 10mm 11mm; }'
          : '@page { size: A4 portrait; margin: 10mm 11mm; }';
        document.getElementById('printPageStyle').textContent = `${pageRule}
@media print {
  thead { display: table-header-group; }
  tbody { display: table-row-group; }
  tfoot { display: table-footer-group; }
  table { border-collapse: collapse; }
  tr { page-break-inside: avoid; break-inside: avoid; }
  .rpm-repeat-head, .rpm-repeat-head tr, .rpm-repeat-head th, .rpm-repeat-head td {
    page-break-inside: avoid;
    break-inside: avoid;
    page-break-after: avoid;
    break-after: avoid;
  }
  .rpm-keep-next, .rpm-keep-next tr, .rpm-keep-next th, .rpm-keep-next td {
    page-break-after: avoid !important;
    break-after: avoid !important;
  }
  .rpm-keep-together {
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }
  .rpm-page-break {
    page-break-before: always !important;
    break-before: page !important;
    height: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }
}`;
      }

      function schedulePreview() {
        clearTimeout(previewTimer);
        previewTimer = setTimeout(renderPreview, 90);
      }

      function exportWord() {
        try {
          const mapel = getActiveMapel();
          const kelas = state.form.kelasLabel || 'Kelas';
          const docBody = buildRpmDocumentHtml(true);
          const isF4 = state.form.ukuranKertas === 'F4';
          const pageSizeCss = isF4 ? '21.5cm 33cm' : '21cm 29.7cm';
          const pageLabel = isF4 ? 'F4' : 'A4';

          const preHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>RPM - ${esc(mapel)} - ${esc(kelas)}</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
@page WordSection1 {
    size: ${pageSizeCss};
    mso-page-orientation: portrait;
    margin: 1in 1in 1in 1in;
}
div.WordSection1 {
    page: WordSection1;
}
body {
    font-family: Calibri, Arial, sans-serif;
    font-size: 9.5pt;
    color: #0f172a;
    margin: 0pt;
}
p, h1, h2, h3, div, ul, ol, li {
    margin-top: 0pt;
    margin-bottom: 0pt;
    mso-margin-top-alt: 0pt;
    mso-margin-bottom-alt: 0pt;
    mso-para-margin-top: 0gd;
    mso-para-margin-bottom: 0gd;
    line-height: 1.15;
}
p.MsoNormal, li.MsoNormal, div.MsoNormal {
    margin: 0cm;
    margin-bottom: .0001pt;
    mso-para-margin-top: 0gd;
    mso-para-margin-bottom: 0gd;
    line-height: 1.15;
}
ul, ol {
    margin-left: 16pt;
    padding-top: 0pt;
    padding-bottom: 0pt;
}
table {
    border-collapse: collapse;
    mso-table-lspace: 0pt;
    mso-table-rspace: 0pt;
}
thead {
    display: table-header-group;
}
tbody {
    display: table-row-group;
}
tr {
    page-break-inside: avoid;
}
.rpm-repeat-head, .rpm-repeat-head tr, .rpm-repeat-head th, .rpm-repeat-head td, .rpm-repeat-head p, .rpm-repeat-head div {
    page-break-inside: avoid;
    page-break-after: avoid;
}
.rpm-keep-next, .rpm-keep-next tr, .rpm-keep-next th, .rpm-keep-next td, .rpm-keep-next p, .rpm-keep-next div {
    page-break-after: avoid;
}
.rpm-keep-together, .rpm-keep-together tr, .rpm-keep-together td {
    page-break-inside: avoid;
}
</style>
</head>
<body>
<div class="WordSection1">`;

          const postHtml = `</div></body></html>`;
          const justifiedBody = applyAutoJustifyToWordHtml(docBody, isF4);
          const fullHtml = preHtml + justifiedBody + postHtml;
          const blob = new Blob(['\ufeff', fullHtml], { type: 'application/msword;charset=utf-8' });

          const safeMapel = String(mapel).replace(/[^a-zA-Z0-9]/g, '_');
          const safeKelas = String(kelas).replace(/[^a-zA-Z0-9]/g, '_');
          const filename = `RPM_${safeMapel}_${safeKelas}.doc`;

          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          window.AppSuite?.toast?.(`File "${filename}" (${pageLabel}) berhasil diunduh!`, 'success');
        } catch (err) {
          console.error('Error exportWord:', err);
          window.AppSuite?.toast?.('Gagal mengunduh dokumen Word.', 'error');
        }
      }

      async function loadAssets() {
        const s = window.AppAuth?.school || {};
        const p = window.AppAuth?.profile || {};
        const [ttdKepsek, ttdGuru] = await Promise.all([
          s.ttd_kepsek_path ? window.AppAuth.getSignatureSignedUrl(s.ttd_kepsek_path) : Promise.resolve(''),
          p.ttd_path ? window.AppAuth.getSignatureSignedUrl(p.ttd_path) : Promise.resolve(''),
        ]);
        const logoPemda = s.logo_pemda_path ? window.AppAuth.getBrandingUrl(s.logo_pemda_path) : '';
        const logoSekolah = s.logo_sekolah_path ? window.AppAuth.getBrandingUrl(s.logo_sekolah_path) : '';
        state.assets = { logoPemda, logoSekolah, ttdKepsek, ttdGuru };

        const calcFitSize = (natW, natH, maxW, maxH, fbW, fbH) => {
          if (!natW || !natH) return { w: fbW, h: fbH };
          const ratio = Math.min(maxW / natW, maxH / natH);
          return {
            w: Math.max(1, Math.round(natW * ratio)),
            h: Math.max(1, Math.round(natH * ratio)),
          };
        };
        const measure = (url, maxW, maxH, fbW, fbH) => new Promise((resolve) => {
          if (!url) return resolve({ w: fbW, h: fbH });
          let done = false;
          const finish = (res) => { if (!done) { done = true; resolve(res); } };
          const timer = setTimeout(() => finish({ w: fbW, h: fbH }), 4000);
          const img = new Image();
          img.onload = () => { clearTimeout(timer); finish(calcFitSize(img.naturalWidth, img.naturalHeight, maxW, maxH, fbW, fbH)); };
          img.onerror = () => { clearTimeout(timer); finish({ w: fbW, h: fbH }); };
          img.src = url;
        });

        const [logoPemdaSz, logoSekolahSz, ttdKepsekSz, ttdGuruSz] = await Promise.all([
          measure(logoPemda, 60, 52, 52, 52),
          measure(logoSekolah, 60, 52, 52, 52),
          measure(ttdKepsek, 120, 44, 110, 44),
          measure(ttdGuru, 120, 44, 110, 44),
        ]);
        state.assetSizes = {
          logoPemda: logoPemdaSz,
          logoSekolah: logoSekolahSz,
          ttdKepsek: ttdKepsekSz,
          ttdGuru: ttdGuruSz,
        };
      }

      function switchEdTab(tab) {
        state.edTab = tab;
        document.querySelectorAll('.ed-tab').forEach((b) => b.classList.toggle('is-active', b.dataset.edtab === tab));
        ['identitas', 'pertemuan', 'ai', 'lengkap'].forEach((t) => {
          document.getElementById(`edtab-${t}`).classList.toggle('hidden', t !== tab);
        });
      }

      function copyTextSafe(text) {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
          return true;
        }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch {}
        document.body.removeChild(ta);
        return ok;
      }

      // -----------------------------------------------------------
      // EVENT LISTENERS
      // -----------------------------------------------------------
      function bindEvents() {
        window.onOpenLegacyImport = importLegacyRpm;

        // Top Actions
        document.getElementById('newDocBtn').addEventListener('click', async () => {
          if (state.dirty) {
            const ok = await window.AppSuite.confirm('Ada perubahan belum disimpan. Buat RPM baru?', 'Konfirmasi');
            if (!ok) return;
          }
          state.activeDocId = null;
          state.docStatus = 'draft';
          state.finalizedAt = null;
          state.importedFromLegacy = false;
          state.undoSnapshot = null;
          state.dirty = false;
          state.form = createEmptyForm();
          state.atpRawText = '';
          state.atpPdfBase64 = '';
          state.atpPdfMime = '';
       state.atpFileName = '';
       state.atpUnits = [];
       state.atpDetectedInfo = null;
       state.atpTruncated = false;
       state.atpStatus = 'idle';
       state.atpMessage = '';
       setAtpParseStatus('', '');
       document.getElementById('atpManualWrap').classList.add('hidden');
          setAiStatus('', '');
          syncDomFromState();
          updateTopBadges();
          renderPreview();
          state.cpAutoFilled = false;
       loadAndSyncCp({ autoApply: true, silent: true, skipDirty: true });
          window.AppSuite.toast('Formulir RPM baru siap diisi.', 'info');
        });
        document.getElementById('toggleDocsPanelBtn').addEventListener('click', () => {
          document.getElementById('docsPanel').classList.toggle('hidden');
        });
        document.getElementById('closeDocsPanelBtn').addEventListener('click', () => {
          document.getElementById('docsPanel').classList.add('hidden');
        });
        document.getElementById('saveDraftBtn').addEventListener('click', () => saveDraft(false));
        document.getElementById('toggleFixBtn').addEventListener('click', handleToggleFixStatus);
        document.getElementById('exportWordBtn').addEventListener('click', exportWord);
        document.getElementById('printPdfBtn').addEventListener('click', () => {
          const printRoot = document.getElementById('printRoot');
          const printW = state.form.ukuranKertas === 'F4' ? '193mm' : '188mm';
          printRoot.innerHTML = buildRpmDocumentHtml(false);
          // Ukur saat elemen aktif di lebar cetak asli (10mm/11mm margin), lalu kembalikan ke CSS
          printRoot.setAttribute('style', `display:block; position:fixed; left:-99999px; top:0; width:${printW}; visibility:hidden;`);
          applyAutoJustify(printRoot);
          printRoot.removeAttribute('style');
          setTimeout(() => window.print(), 200);
        });

        // Shortcut Ctrl/Cmd + S
        document.addEventListener('keydown', (ev) => {
          if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
            ev.preventDefault();
            saveDraft(false);
          }
        });

        // Panel List Filters
        document.getElementById('listFilterTa').addEventListener('change', renderDocsList);
        document.getElementById('listFilterStatus').addEventListener('change', renderDocsList);
        document.getElementById('listSearchInput').addEventListener('input', renderDocsList);
        document.getElementById('docsGridMount').addEventListener('click', (ev) => {
          const openBtn = ev.target.closest('[data-open-doc]');
          if (openBtn) { openDocById(openBtn.dataset.openDoc); return; }
          const dupBtn = ev.target.closest('[data-dup-doc]');
          if (dupBtn) { duplicateDoc(dupBtn.dataset.dupDoc); return; }
          const delBtn = ev.target.closest('[data-del-doc]');
          if (delBtn) deleteDoc(delBtn.dataset.delDoc, delBtn.dataset.delTitle, 'draft');
        });

        // View mode
        document.querySelectorAll('[data-viewmode]').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.viewMode = btn.dataset.viewmode;
            document.querySelectorAll('[data-viewmode]').forEach((b) => b.classList.toggle('is-active', b === btn));
            const ws = document.getElementById('workspaceRoot');
            ws.classList.toggle('mode-editor', state.viewMode === 'editor');
            ws.classList.toggle('mode-preview', state.viewMode === 'preview');
          });
        });
        document.getElementById('quickJumpAiBtn').addEventListener('click', () => {
          if (state.viewMode === 'preview') document.querySelector('[data-viewmode="split"]').click();
          switchEdTab('ai');
        });
        document.querySelectorAll('.ed-tab').forEach((btn) => {
          btn.addEventListener('click', () => switchEdTab(btn.dataset.edtab));
        });

        // Tab 1 Inputs
        const bindSimple = (id, key, after) => {
          document.getElementById(id).addEventListener('input', (ev) => {
            state.form[key] = key === 'semester' ? Number(ev.target.value) : ev.target.value;
            markDirty();
            if (after) after(ev.target.value);
            schedulePreview();
          });
        };
        bindSimple('inTahunAjaran', 'tahunAjaran');
        bindSimple('inSemester', 'semester');
        bindSimple('inMapelManual', 'mapelManual', () => {
     document.getElementById('rumpunChip').textContent = detectRumpunProfile(getActiveMapel()).label;
     renderTpSuggestions();
     clearTimeout(manualMapelCpTimer);
     manualMapelCpTimer = setTimeout(() => {
       loadAndSyncCp({ autoApply: true, silent: true });
     }, 450);
   });
        bindSimple('inMateriPokok', 'judulMateri', renderTpSuggestions);
        document.getElementById('inCp').addEventListener('input', (ev) => {
          state.form.capaianPembelajaran = ev.target.value;
          state.cpAutoFilled = false;
          state.form.cpMeta = {
            ...state.form.cpMeta,
            source: ev.target.value.trim() ? 'manual_edit' : '',
            elemenAktif: ev.target.value.trim() ? (state.form.cpMeta?.elemenAktif || []) : [],
          };
          updateAiCpBanner();
          markDirty();
          schedulePreview();
        });
        bindSimple('inRegulasi', 'landasanRegulasi');
        bindSimple('inTempatTanggal', 'tempatTanggal');
        const elJenisNip = document.getElementById('inJenisNipGuru');
        if (elJenisNip) {
          elJenisNip.addEventListener('change', (ev) => {
            state.form.jenisNipGuru = normalizeJenisNipGuru(ev.target.value);
            markDirty();
            schedulePreview();
          });
        }
        bindSimple('inTujuan', 'tujuanPembelajaran');
        bindSimple('inEkspektasi', 'ekspektasi');
        bindSimple('inKertas', 'ukuranKertas');
        bindSimple('inWarnaUtama', 'warnaUtama', renderColorPresets);
        bindSimple('inWarnaAksen', 'warnaAksen', renderColorPresets);
        bindSimple('inWarnaGelap', 'warnaGelap', renderColorPresets);

        document.getElementById('inJenjang').addEventListener('change', () => {
  state.form.jenjang = 'SMP';
  renderKelasOptions();
  loadAndSyncCp({ autoApply: true, silent: false });
  markDirty();
  schedulePreview();
});
   document.getElementById('inKelas').addEventListener('change', (ev) => {
     const prevFase = getFaseLetter(state.form.kelasLabel);
     state.form.kelasLabel = ev.target.value;
     const nextFase = getFaseLetter(state.form.kelasLabel);
     document.getElementById('faseLabelInfo').textContent = `Fase ${nextFase}`;
     if (nextFase !== prevFase) {
       loadAndSyncCp({ autoApply: true, silent: false });
     } else {
       updateAiCpBanner();
     }
     markDirty();
     schedulePreview();
   });
   document.getElementById('inMapel').addEventListener('change', (ev) => {
     state.form.mapelSelect = ev.target.value;
     document.getElementById('mapelManualWrap').classList.toggle('hidden', state.form.mapelSelect !== 'LAINNYA');
     document.getElementById('rumpunChip').textContent = detectRumpunProfile(getActiveMapel()).label;
     renderTpSuggestions();
     loadAndSyncCp({ autoApply: true, silent: false });
     markDirty();
     schedulePreview();
   });

   // Kontrol panel CP otomatis
   document.getElementById('cpElemenMount').addEventListener('change', () => {
     if (isLocked()) return;
     state.selectedCpIds = [...document.querySelectorAll('.cb-cp-elemen:checked')].map((c) => c.value);
     applySelectedCpToForm();
   });
   document.getElementById('cpSelectAllBtn').addEventListener('click', () => {
     if (isLocked() || !state.cpOptions.length) return;
     state.selectedCpIds = state.cpOptions.map((r) => r.id);
     applySelectedCpToForm();
   });
   document.getElementById('cpApplyAutoBtn').addEventListener('click', () => {
     if (isLocked() || !state.cpOptions.length) return;
     state.selectedCpIds = state.cpOptions.map((r) => r.id);
     applySelectedCpToForm();
     window.AppSuite.toast('CP otomatis dari database diterapkan ulang.', 'info');
   });
   document.getElementById('cpReloadBtn').addEventListener('click', () => {
     if (isLocked()) return;
     loadAndSyncCp({ autoApply: true, forceRefresh: true, silent: false });
   });

        document.getElementById('btnSuggestTpAi').addEventListener('click', () => {
          runAiGeneration('tp');
        });
        document.getElementById('toggleTpSuggestionsBtn').addEventListener('click', () => {
          renderTpSuggestions();
          document.getElementById('tpSuggestionsBox').classList.toggle('hidden');
        });
        document.getElementById('tpSuggestionsBox').addEventListener('click', (ev) => {
          const btn = ev.target.closest('[data-append-tp]');
          if (!btn || isLocked()) return;
          const text = tpSuggestions[Number(btn.dataset.appendTp)];
          const cur = state.form.tujuanPembelajaran.trim();
          const lines = cur ? cur.split('\n').filter(Boolean) : [];
          state.form.tujuanPembelajaran = cur ? `${cur}\n${lines.length + 1}. ${text}` : `1. ${text}`;
          document.getElementById('inTujuan').value = state.form.tujuanPembelajaran;
          markDirty();
          schedulePreview();
        });

        document.getElementById('dimensiMount').addEventListener('change', () => {
          state.form.dimensiProfilLulusan = [...document.querySelectorAll('.cb-dim:checked')].map((c) => c.value);
          markDirty();
          schedulePreview();
        });
        document.getElementById('inPenonjolanKarakter')?.addEventListener('input', (ev) => {
          state.form.penonjolanKarakter = ev.target.value;
          markDirty();
          schedulePreview();
        });
          
        document.getElementById('toggleAllDimensiBtn').addEventListener('click', () => {
          const cbs = [...document.querySelectorAll('.cb-dim')];
          const next = !cbs.every((c) => c.checked);
          cbs.forEach((c) => { c.checked = next; });
          state.form.dimensiProfilLulusan = next ? [...DIMENSI_LIST] : [];
          markDirty();
          schedulePreview();
        });

        document.getElementById('inRhkSelect').addEventListener('change', (ev) => {
          state.form.rhkId = ev.target.value;
          const rhk = RHK_DATA.find((r) => r.id === state.form.rhkId) || RHK_DATA[0];
          state.form.indikatorKinerja = rhk.indikator.slice(0, 2);
          renderDimensiAndRhk();
          markDirty();
          schedulePreview();
        });
        document.getElementById('indikatorMount').addEventListener('change', () => {
          state.form.indikatorKinerja = [...document.querySelectorAll('.cb-ind:checked')].map((c) => c.value);
          markDirty();
          schedulePreview();
        });
        document.getElementById('toggleAllIndikatorBtn').addEventListener('click', () => {
          const cbs = [...document.querySelectorAll('.cb-ind')];
          const next = !cbs.every((c) => c.checked);
          cbs.forEach((c) => { c.checked = next; });
          state.form.indikatorKinerja = cbs.filter((c) => c.checked).map((c) => c.value);
          markDirty();
          schedulePreview();
        });

        document.getElementById('colorPresetMount').addEventListener('click', (ev) => {
          const btn = ev.target.closest('[data-preset]');
          if (!btn || isLocked()) return;
          const p = COLOR_PRESETS.find((x) => x.id === btn.dataset.preset) || COLOR_PRESETS[0];
          state.form.warnaUtama = p.primary;
          state.form.warnaAksen = p.accent;
          state.form.warnaGelap = p.dark;
          document.getElementById('inWarnaUtama').value = p.primary;
          document.getElementById('inWarnaAksen').value = p.accent;
          document.getElementById('inWarnaGelap').value = p.dark;
          renderColorPresets();
          markDirty();
          schedulePreview();
        });
        document.getElementById('resetThemeBtn').addEventListener('click', () => {
          document.querySelector('[data-preset="default"]')?.click();
        });

// Event Panel Upload & Ekstraksi ATP
        const atpDropzone = document.getElementById('atpDropzone');
        const atpFileInput = document.getElementById('inAtpFile');

        const handleAtpFile = async (file) => {
          if (!file || isLocked()) return;
          const ext = String(file.name || '').split('.').pop().toLowerCase();
          setAtpParseStatus('loading', `Membaca "${file.name}"...`);
          state.atpStatus = 'loading';
          state.atpPdfBase64 = '';
          state.atpPdfMime = '';
          renderAtpPanel();
          try {
            if (file.size > 15 * 1024 * 1024) throw new Error('Ukuran file maksimal 15 MB.');
            let text = '';
            let pdfVisualReady = false;
            if (ext === 'pdf') {
              if (file.size <= MAX_ATP_PDF_INLINE_BYTES) {
                state.atpPdfBase64 = await readFileAsBase64(file);
                state.atpPdfMime = 'application/pdf';
                pdfVisualReady = true;
              }
              try {
                text = await readPdfAtp(file);
              } catch {
                if (!pdfVisualReady) throw new Error('Gagal membaca teks PDF. Coba perkecil PDF (≤ 5 MB) atau salin teks hasil OCR.');
              }
            } else {
              text = await extractTextFromAtpFile(file);
            }
            if (!text && !pdfVisualReady) throw new Error('File tidak berisi teks yang dapat dibaca.');

            state.atpFileName = file.name;
            state.atpRawText = text.slice(0, 90000);
            state.atpUnits = [];
            state.atpDetectedInfo = null;
            state.form.atpMeta = {
              ...state.form.atpMeta,
              namaFile: file.name,
              gunakanDalamAi: true,
              selectedUnit: null,
              rawExcerpt: state.atpRawText.slice(0, MAX_ATP_DB_EXCERPT_CHARS),
            };
            state.atpStatus = 'empty';
            document.getElementById('inAtpRawText').value = state.atpRawText;
            const infoMsg = pdfVisualReady && text.length < 40
              ? `PDF "${file.name}" dimuat dalam Mode PDF Visual (terdeteksi teks minim/scan). Klik "Analisis & Petakan Bab (AI)" dengan mode Gemini Langsung atau Proxy Server.`
              : pdfVisualReady
                ? `PDF "${file.name}" siap (Mode PDF Visual aktif + ${state.atpRawText.length.toLocaleString('id-ID')} karakter teks). Klik "Analisis & Petakan Bab (AI)".`
                : `Berhasil membaca "${file.name}" (${state.atpRawText.length.toLocaleString('id-ID')} karakter, terstruktur per kolom). Klik "Analisis & Petakan Bab (AI)".`;
            setAtpParseStatus('success', infoMsg);
            markDirty();
            renderAtpPanel();
            window.AppSuite.toast(`File ATP "${file.name}" siap dianalisis.`, 'success');
          } catch (err) {
            state.atpPdfBase64 = '';
            state.atpPdfMime = '';
            state.atpStatus = 'error';
            state.atpMessage = 'ATP: Gagal baca file';
            setAtpParseStatus('error', err?.message || 'Gagal membaca file ATP.');
            renderAtpPanel();
          }
        };

        atpDropzone.addEventListener('click', () => {
          if (!isLocked()) atpFileInput.click();
        });
        atpDropzone.addEventListener('keydown', (ev) => {
          if ((ev.key === 'Enter' || ev.key === ' ') && !isLocked()) {
            ev.preventDefault();
            atpFileInput.click();
          }
        });
        atpDropzone.addEventListener('dragover', (ev) => {
          ev.preventDefault();
          if (!isLocked()) atpDropzone.classList.add('is-drag');
        });
        atpDropzone.addEventListener('dragleave', () => atpDropzone.classList.remove('is-drag'));
        atpDropzone.addEventListener('drop', (ev) => {
          ev.preventDefault();
          atpDropzone.classList.remove('is-drag');
          const file = ev.dataTransfer?.files?.[0];
          if (file) handleAtpFile(file);
        });
        atpFileInput.addEventListener('change', (ev) => {
          const file = ev.target.files?.[0];
          ev.target.value = '';
          if (file) handleAtpFile(file);
        });

        document.getElementById('atpToggleBodyBtn').addEventListener('click', (ev) => {
          const body = document.getElementById('atpBodyWrap');
          const willHide = !body.classList.contains('hidden');
          body.classList.toggle('hidden', willHide);
          ev.currentTarget.textContent = willHide ? 'Tampilkan' : 'Sembunyikan';
        });

        document.getElementById('inAtpRawText').addEventListener('input', (ev) => {
          state.atpRawText = ev.target.value;
          if (!state.atpFileName && state.atpRawText.trim()) {
            state.form.atpMeta.namaFile = 'Teks ATP Manual';
          }
          state.form.atpMeta.rawExcerpt = state.atpRawText.slice(0, MAX_ATP_DB_EXCERPT_CHARS);
          updateAtpCharInfo();
          updateAiAtpBanner();
          markDirty();
        });

        document.getElementById('inUseAtpForAi').addEventListener('change', (ev) => {
          state.form.atpMeta.gunakanDalamAi = ev.target.checked;
          updateAiAtpBanner();
          markDirty();
        });

        document.getElementById('atpParseBtn').addEventListener('click', runAtpParseAi);

        document.getElementById('atpCopyParsePromptBtn').addEventListener('click', () => {
          if ((state.atpRawText || '').trim().length < 30) {
            setAtpParseStatus('error', 'Unggah file atau tempel teks ATP terlebih dahulu.');
            return;
          }
          const prompt = buildAtpParsePrompt(state.atpRawText);
          document.getElementById('atpManualPromptArea').value = prompt;
          document.getElementById('atpManualWrap').classList.remove('hidden');
          copyTextSafe(prompt);
          window.AppSuite.toast('Prompt ekstrak ATP berhasil disalin!', 'success');
        });

        document.getElementById('atpApplyManualJsonBtn').addEventListener('click', () => {
          const errEl = document.getElementById('atpManualError');
          const parsed = extractJsonSafely(document.getElementById('atpManualJsonArea').value);
          if (!parsed.ok) { errEl.textContent = parsed.error; return; }
          if (applyParsedAtpPayload(parsed.data, 'Tempel JSON Manual')) {
            errEl.textContent = '';
            document.getElementById('atpManualWrap').classList.add('hidden');
          }
        });

        document.getElementById('atpUnitsMount').addEventListener('click', (ev) => {
          const btn = ev.target.closest('[data-use-atp-unit]');
          if (btn) applyAtpUnitToForm(btn.dataset.useAtpUnit);
        });

        document.getElementById('atpActiveUnitBanner').addEventListener('click', (ev) => {
          if (!ev.target.closest('#atpDetachUnitBtn') || isLocked()) return;
          state.form.atpMeta.selectedUnit = null;
          markDirty();
          renderAtpPanel();
          window.AppSuite.toast('Kaitan bab ATP dilepas (teks ATP tetap tersimpan).', 'info');
        });

        document.getElementById('atpClearBtn').addEventListener('click', async () => {
          if (isLocked()) return;
          const ok = await window.AppSuite.confirm('Hapus teks & hasil pemetaan ATP dari dokumen ini? (Isi TP & Pertemuan yang sudah diterapkan ke form tetap aman.)', 'Hapus ATP');
          if (!ok) return;
          state.atpRawText = '';
          state.atpFileName = '';
          state.atpPdfBase64 = '';
          state.atpPdfMime = '';
          state.atpUnits = [];
          state.atpDetectedInfo = null;
          state.atpTruncated = false;
          state.atpStatus = 'idle';
          state.atpMessage = '';
          state.form.atpMeta = { namaFile: '', gunakanDalamAi: true, selectedUnit: null, rawExcerpt: '' };
          document.getElementById('inAtpRawText').value = '';
          document.getElementById('inAtpFile').value = '';
          document.getElementById('atpManualWrap').classList.add('hidden');
          document.getElementById('atpManualJsonArea').value = '';
          setAtpParseStatus('', '');
          markDirty();
          renderAtpPanel();
        });
        
        // Tab 2 Pertemuan
        document.getElementById('inDefaultDurasi').addEventListener('input', (ev) => {
          state.form.defaultDurasi = ev.target.value;
          markDirty();
        });
        document.getElementById('inJumlahPertemuan').addEventListener('change', (ev) => {
          const n = Math.max(1, Math.min(36, parseInt(ev.target.value, 10) || 1));
          while (state.form.pertemuan.length < n) {
           state.form.pertemuan.push({
              no: state.form.pertemuan.length + 1,
              durasi: state.form.defaultDurasi || '2 × 40 menit',
              metode: state.form.metodeDefaultUnit || METODE_OPTIONS[0],
              overrideMetode: false,
              alasanOverride: '',
              subMateri: '',
              kebiasaanHebat: '',
              iceBreaking: '',
              isAi: false,
            });
          }
          state.form.pertemuan = state.form.pertemuan.slice(0, n);
          renderPertemuanEditor();
          markDirty();
          schedulePreview();
        });
        document.getElementById('addPertemuanBtn').addEventListener('click', () => {
          if (state.form.pertemuan.length >= 36) return;
          state.form.pertemuan.push({
  no: state.form.pertemuan.length + 1,
  durasi: state.form.defaultDurasi || '2 × 40 menit',
  metode: state.form.metodeDefaultUnit || METODE_OPTIONS[0],
  overrideMetode: false,
  alasanOverride: '',
  subMateri: '',
  kebiasaanHebat: '',
  iceBreaking: '',
  isAi: false,
});
          renderPertemuanEditor();
          markDirty();
          schedulePreview();
        });

document.getElementById('autoMetodeBtn').addEventListener('click', () => {
  const profile = detectRumpunProfile(getActiveMapel());
  const seq = (Array.isArray(profile?.metode) ? profile.metode : METODE_OPTIONS)
    .filter((m) => METODE_OPTIONS.includes(m));
  const pool = seq.length ? seq : METODE_OPTIONS;

  const jumlahPertemuan = state.form.pertemuan.length || 1;
  const maxMetode = getMaxMetodeByPertemuan(jumlahPertemuan);

  const utama = pool[0] || METODE_OPTIONS[0];
  const penutup =
    maxMetode >= 2
      ? pool.find((m) => m !== utama && /PjBL|Unjuk Kerja/i.test(m)) ||
        pool.find((m) => m !== utama) ||
        ''
      : '';
  const tengah =
    maxMetode >= 3
      ? pool.find((m) => m !== utama && m !== penutup && /Discovery|Inquiry|Jigsaw/i.test(m)) ||
        pool.find((m) => m !== utama && m !== penutup) ||
        ''
      : '';

  state.form.metodeDefaultUnit = utama;
  state.form.metodeCadanganUnit = penutup;
  state.form.metodeKetigaUnit = tengah;

  ratakanMetodeUnit(String(maxMetode));
});
        document.getElementById('toggleBulkSubBtn').addEventListener('click', () => {
          document.getElementById('bulkSubBox').classList.toggle('hidden');
        });
        document.getElementById('applyBulkSubBtn').addEventListener('click', () => {
          const lines = document.getElementById('bulkSubText').value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          if (!lines.length) return;
          state.form.pertemuan = lines.slice(0, 36).map((line, i) => ({
            ...(state.form.pertemuan[i] || { durasi: state.form.defaultDurasi || '2 × 40 menit', metode: state.form.metodeDefaultUnit || METODE_OPTIONS[0], overrideMetode: false, alasanOverride: '', kebiasaanHebat: '', iceBreaking: '', isAi: false }),
              no: i + 1,
            subMateri: line,
          }));
          renderPertemuanEditor();
          document.getElementById('bulkSubBox').classList.add('hidden');
          markDirty();
          schedulePreview();
          window.AppSuite.toast(`${lines.length} sub-materi diterapkan.`, 'success');
        });
        document.getElementById('clearBulkSubBtn').addEventListener('click', () => {
          state.form.pertemuan.forEach((p) => { p.subMateri = ''; });
          renderPertemuanEditor();
          markDirty();
          schedulePreview();
        });
        document.getElementById('pertemuanListMount').addEventListener('click', (ev) => {
          const del = ev.target.closest('[data-del-p]');
          if (del && state.form.pertemuan.length > 1) {
            state.form.pertemuan.splice(Number(del.dataset.delP), 1);
            renderPertemuanEditor();
            markDirty();
            schedulePreview();
            return;
          }
          const aiBtn = ev.target.closest('[data-ai-single]');
          if (aiBtn) runAiGeneration('pertemuan_single', Number(aiBtn.dataset.aiSingle));
        });

          document.getElementById('inMetodeDefaultUnit')?.addEventListener('change', (ev) => {
  state.form.metodeDefaultUnit = ev.target.value;
  syncMetodeInheritance(state.form);
  renderPertemuanEditor();
  markDirty();
  schedulePreview();
});

document.getElementById('inMetodeCadanganUnit')?.addEventListener('change', (ev) => {
  state.form.metodeCadanganUnit = ev.target.value;
  markDirty();
});

document.getElementById('metodeGuardrailMount')?.addEventListener('click', (ev) => {
  if (isLocked()) return;
  if (ev.target.closest('#btnRatakanMetode')) ratakanMetodeUnit('2');
  if (ev.target.closest('#btnRatakanSatuModel')) ratakanMetodeUnit('1');
});

        document.getElementById('metodeGuardrailMount')?.addEventListener('click', (ev) => {
  if (isLocked()) return;
  if (ev.target.closest('#btnRatakanMetode')) {
    ratakanMetodeUnit(String(getMaxMetodeByPertemuan(state.form.pertemuan.length)));
  }
  if (ev.target.closest('#btnRatakanSatuModel')) ratakanMetodeUnit('1');
});

// Tangani checkbox override, pilihan metode/alasan, dan tombol sisipkan elemen wajib
document.getElementById('pertemuanListMount').addEventListener('change', (ev) => {
  if (isLocked()) return;
  const el = ev.target;
  const idx = Number(el.dataset.pIdx);
  const field = el.dataset.pField;
  if (Number.isNaN(idx) || !state.form.pertemuan[idx]) return;
  const p = state.form.pertemuan[idx];

  if (field === 'overrideMetode') {
    p.overrideMetode = el.checked;
    if (!p.overrideMetode) {
      p.metode = state.form.metodeDefaultUnit;
      p.alasanOverride = '';
    } else if (!p.metode) {
      p.metode = state.form.metodeDefaultUnit;
    }
    renderPertemuanEditor();
    markDirty();
    schedulePreview();
  } else if (field === 'metode') {
    p.metode = el.value;
    renderPertemuanEditor();
    markDirty();
    schedulePreview();
  }
});

document.getElementById('pertemuanListMount').addEventListener('input', (ev) => {
  if (isLocked()) return;
  const el = ev.target;
  const idx = Number(el.dataset.pIdx);
  const field = el.dataset.pField;
  if (!Number.isInteger(idx) || !field || !state.form.pertemuan[idx]) return;
  if (field === 'overrideMetode' || field === 'metode') return;
  state.form.pertemuan[idx][field] = el.value;
  if (field === 'alasanOverride') {
    renderMetodeGuardrail();
    markDirty();
    return;
  }
  markDirty();
  schedulePreview();
});

document.getElementById('pertemuanListMount').addEventListener('click', (ev) => {
  if (isLocked()) return;
  const btn = ev.target.closest('[data-inject-trigger]');
  if (!btn) return;
  const idx = Number(btn.dataset.injectTrigger);
  const p = state.form.pertemuan[idx];
  if (!p) return;
  const m = getEffectiveMetode(p);
  const topic = (p.subMateri || state.form.judulMateri || 'materi ini').trim();
  const plainTrigger = getMetodeContract(m).fallbackTrigger(topic).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
    p.eksplorasi = [plainTrigger, p.eksplorasi].filter(Boolean).join('\n\n');
  p.isAi = true; // agar textarea rincian aktivitas terbuka untuk disunting
  renderPertemuanEditor();
  markDirty();
  schedulePreview();
  window.AppSuite.toast(`Elemen wajib ${m} disisipkan ke Tahap Memahami P${idx + 1}.`, 'success');
});

          
        // Tab 3 AI
        document.querySelectorAll('.ai-mode-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.aiMode = btn.dataset.aimode;
            saveLocalAiPrefs();
            syncAiModeUi();
            setAiStatus('', '');
          });
        });
        document.getElementById('inServerUrl').addEventListener('input', (ev) => { state.serverUrl = ev.target.value.trim(); saveLocalAiPrefs(); });
        document.getElementById('inServerModel').addEventListener('change', (ev) => { state.serverModel = ev.target.value; saveLocalAiPrefs(); });
        document.getElementById('inDirectApiKey').addEventListener('input', (ev) => { state.directApiKey = ev.target.value.trim(); saveLocalAiPrefs(); });
        document.getElementById('toggleKeyVisBtn').addEventListener('click', (ev) => {
          const inp = document.getElementById('inDirectApiKey');
          const show = inp.type === 'password';
          inp.type = show ? 'text' : 'password';
          ev.target.textContent = show ? 'Tutup' : 'Lihat';
        });
        document.getElementById('inDirectModelPreset').addEventListener('change', (ev) => {
          state.directModelPreset = ev.target.value;
          document.getElementById('customModelWrap').classList.toggle('hidden', state.directModelPreset !== 'CUSTOM');
          saveLocalAiPrefs();
        });
        document.getElementById('inDirectModelCustom').addEventListener('input', (ev) => { state.directModelCustom = ev.target.value; saveLocalAiPrefs(); });
        document.getElementById('inRememberKey').addEventListener('change', (ev) => { state.rememberKey = ev.target.checked; saveLocalAiPrefs(); });

        bindSimple('inTargetKognitif', 'targetKognitif');
        bindSimple('inKedalaman', 'kedalamanOutput');
        bindSimple('inGayaAsesmen', 'gayaAsesmen');
        bindSimple('inKonteksLokal', 'konteksLokal');
        bindSimple('inInstruksiKhusus', 'instruksiKhusus');

        document.getElementById('btnGenFullAi').addEventListener('click', () => runAiGeneration('full'));
        document.querySelectorAll('[data-aitask]').forEach((btn) => {
          btn.addEventListener('click', () => runAiGeneration(btn.dataset.aitask));
        });
        document.getElementById('undoAiBtn').addEventListener('click', () => {
          if (!state.undoSnapshot || isLocked()) return;
          state.form = state.undoSnapshot;
          state.undoSnapshot = null;
          markDirty();
          syncDomFromState();
          renderPreview();
          setAiStatus('success', 'Perubahan AI terakhir dibatalkan.');
        });
        document.getElementById('btnCopyPrompt').addEventListener('click', () => {
          const prompt = buildAiPrompt('full');
          document.getElementById('promptPreviewArea').value = prompt;
          copyTextSafe(prompt);
          window.AppSuite.toast('Prompt AI lengkap berhasil disalin!', 'success');
        });
        document.getElementById('btnTogglePromptBox').addEventListener('click', () => {
          const wrap = document.getElementById('promptPreviewWrap');
          wrap.classList.toggle('hidden');
          if (!wrap.classList.contains('hidden')) document.getElementById('promptPreviewArea').value = buildAiPrompt('full');
        });
        document.getElementById('btnTogglePasteBox').addEventListener('click', () => {
          document.getElementById('pasteJsonWrap').classList.toggle('hidden');
        });
        document.getElementById('btnApplyPastedJson').addEventListener('click', () => {
          const errEl = document.getElementById('pasteJsonError');
          const parsed = extractJsonSafely(document.getElementById('pasteJsonArea').value);
          if (!parsed.ok) { errEl.textContent = parsed.error; return; }
          const applied = applyAiResult(parsed.data, 'full', 'Tempel JSON', '-');
          if (!applied.ok) { errEl.textContent = applied.error; return; }
          errEl.textContent = '';
          document.getElementById('pasteJsonWrap').classList.add('hidden');
          setAiStatus('success', `JSON diterapkan: ${applied.summary}.`);
          window.AppSuite.toast('JSON AI berhasil diterapkan!', 'success');
        });
        document.getElementById('btnClearAiMeta').addEventListener('click', async () => {
          const ok = await window.AppSuite.confirm('Hapus penanda & rincian aktivitas AI pada semua pertemuan (sub-materi & durasi tetap dipertahankan)?', 'Bersihkan Konten AI');
          if (!ok) return;
          state.form.pertemuan = state.form.pertemuan.map((p, idx) => ({
  no: idx + 1,
  durasi: p.durasi,
  metode: getEffectiveMetode(p),
  overrideMetode: Boolean(p.overrideMetode),
  alasanOverride: p.overrideMetode ? (p.alasanOverride || '') : '',
  subMateri: p.subMateri,
  isAi: false,
}));
          state.form.aiMeta = { aktif: false, sumber: '', model: '', diperbaruiPada: '' };
          markDirty();
          syncDomFromState();
          renderPreview();
          setAiStatus('', '');
        });

        // Tab 4 Asesmen & Lampiran
        const bindNested = (id, group, key) => {
          const el = document.getElementById(id);
          if (!el) return;
          el.addEventListener('input', (ev) => {
            state.form[group][key] = ev.target.value;
            markDirty();
            schedulePreview();
          });
        };
        bindNested('inMedia', 'mediaAlatSumber', 'media');
        bindNested('inAlatBahan', 'mediaAlatSumber', 'alatBahan');
        bindNested('inSumberBelajar', 'mediaAlatSumber', 'sumberBelajar');
        bindNested('inDesainLintas', 'desainPembelajaran', 'lintasDisiplin');
        bindNested('inDesainKemitraan', 'desainPembelajaran', 'kemitraan');
        bindNested('inDesainLingkungan', 'desainPembelajaran', 'lingkungan');
        bindNested('inDesainDigital', 'desainPembelajaran', 'pemanfaatanDigital');
        bindNested('inDesainLiterasi', 'desainPembelajaran', 'literasi');
        bindNested('inDesainNumerasi', 'desainPembelajaran', 'numerasi');
        bindNested('inDifKonten', 'diferensiasi', 'konten');
        bindNested('inDifProses', 'diferensiasi', 'proses');
        bindNested('inDifProduk', 'diferensiasi', 'produk');
        bindNested('inRemedial', 'diferensiasi', 'remedial');
        bindNested('inPengayaan', 'diferensiasi', 'pengayaan');

        document.getElementById('syncKktpFromTpBtn').addEventListener('click', () => {
          const lines = state.form.tujuanPembelajaran.split('\n').map((l) => l.replace(/^\d+[\.\)]\s*/, '').trim()).filter(Boolean);
          if (!lines.length) { window.AppSuite.toast('Isi Tujuan Pembelajaran dulu.', 'error'); return; }
          state.form.rubrikKktp = lines.map((tp) => ({
            tp,
            perluBimbingan: 'Belum memahami konsep; perlu bimbingan penuh.',
            cukup: 'Memahami sebagian indikator dengan bantuan.',
            baik: 'Mencapai TP secara tepat & mandiri.',
            sangatBaik: 'Menguasai mendalam & mampu menyelesaikan soal HOTS.',
          }));
          renderLampiranEditors();
          markDirty();
          schedulePreview();
        });
        document.getElementById('addSoalBtn').addEventListener('click', () => {
          state.form.bankSoalAsesmen.push({ nomor: state.form.bankSoalAsesmen.length + 1, jenis: 'Formatif', level: 'C4', pertanyaan: '', jawabanAtauKunci: '' });
          renderLampiranEditors(); markDirty(); schedulePreview();
        });
        document.getElementById('addLkpdBtn').addEventListener('click', () => {
          state.form.lkpd.push({
            pertemuanNo: state.form.lkpd.length + 1,
            judul: '',
            tujuanSingkat: '',
            fokusLiterasi: '',
            fokusNumerasi: '',
            alatBahan: '',
            petunjukBelajar: '',
            langkahKerja: '',
            pertanyaanPanduan: '',
            pertanyaanDiskusiRefleksi: '',
            latihanTerstruktur: '',
          });
          renderLampiranEditors(); markDirty(); schedulePreview();
        });
        document.getElementById('addGlosBtn').addEventListener('click', () => {
          state.form.glosarium.push({ istilah: '', definisi: '' });
          renderLampiranEditors(); markDirty(); schedulePreview();
        });

        document.getElementById('edtab-lengkap').addEventListener('input', (ev) => {
          const d = ev.target.dataset;
          if (d.kktpIdx !== undefined) state.form.rubrikKktp[Number(d.kktpIdx)][d.kktpField] = ev.target.value;
          else if (d.soalIdx !== undefined) state.form.bankSoalAsesmen[Number(d.soalIdx)][d.soalField] = ev.target.value;
          else if (d.lkpdIdx !== undefined) state.form.lkpd[Number(d.lkpdIdx)][d.lkpdField] = ev.target.value;
          else if (d.glosIdx !== undefined) state.form.glosarium[Number(d.glosIdx)][d.glosField] = ev.target.value;
          else return;
          markDirty();
          schedulePreview();
        });
        document.getElementById('edtab-lengkap').addEventListener('click', (ev) => {
          if (isLocked()) return;
          const dk = ev.target.closest('[data-del-kktp]');
          const ds = ev.target.closest('[data-del-soal]');
          const dl = ev.target.closest('[data-del-lkpd]');
          const dg = ev.target.closest('[data-del-glos]');
          if (dk) state.form.rubrikKktp.splice(Number(dk.dataset.delKktp), 1);
          else if (ds) state.form.bankSoalAsesmen.splice(Number(ds.dataset.delSoal), 1);
          else if (dl) state.form.lkpd.splice(Number(dl.dataset.delLkpd), 1);
          else if (dg) state.form.glosarium.splice(Number(dg.dataset.delGlos), 1);
          else return;
          renderLampiranEditors();
          markDirty();
          schedulePreview();
        });

        // Peringatan keluar halaman saat ada perubahan belum disimpan
        window.addEventListener('beforeunload', (ev) => {
          if (state.dirty && !isLocked()) {
            ev.preventDefault();
            ev.returnValue = '';
          }
        });
      }

      async function init() {
        const auth = await window.AppAuth.requireAuth();
        if (!auth) return;

        window.AppSuite.renderChrome('modul');
        window.AppSuite.renderActiveIdentityCard('activeIdentityMount');
        loadLocalAiPrefs();
        state.form = createEmptyForm();
        await loadAssets();
        bindEvents();
        syncDomFromState();
        updateTopBadges();
        renderPreview();
        await loadAndSyncCp({ autoApply: true, silent: true, skipDirty: true });
        await loadMyDocs();
      }

      init();
    })();
  
