import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const ID_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: 'Zakat: Ambang Nisab dan Penyaluran',
    oneLine:
      'Zakat adalah kewajiban tahunan sebesar 2,5% atas tabungan dan aset niaga bersih yang melampaui ambang batas (nisab) selama satu tahun kamariah (hawl), lalu disalurkan kepada delapan golongan.',
    steps: {
      s1: {
        title: 'Kewajiban wajib, bukan sekadar sedekah sukarela',
        explain:
          '{{zakat}} merupakan kewajiban harta dalam Islam yang dirancang agar kekayaan menganggur terus beredar dan menopang pihak rentan daripada ditimbun.',
        ruleCard: {
          gloss: 'Kewajiban tahunan atas harta yang memenuhi syarat',
          ruling: 'Wajib sebesar 2,5% atas uang dan barang dagangan di atas nisab setelah satu tahun kamariah.',
        },
      },
      s2: {
        title: 'Langkah 1: Memeriksa ambang Nisab',
        explain:
          'Hanya harta bersih di atas {{nisab}} yang wajib dizakati. Secara klasik nilainya setara kurang lebih 85 g emas atau 595 g perak setelah dikurangi utang jangka pendek yang jatuh tempo.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? 'nisab emas' : 'nisab perak';
          return `Harta bersih wajib zakat: $${z.net.toLocaleString()} vs ${stdLabel} (~$${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Di atas nisab.' : 'Di bawah nisab — zakat terutang = 0.'}`;
        },
      },
      s3: {
        title: 'Langkah 2: Genap satu tahun kamariah (Hawl)',
        explain:
          'Aset harus bertahan di atas {{nisab}} selama satu tahun kamariah ({{hawl}}). Rumah tinggal utama, alat kerja, serta hasil panen atau ternak memiliki ketentuan terpisah.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return 'Hawl BELUM genap: zakat terutang = 0 sampai terpenuhi satu tahun kamariah di atas nisab.';
          return z.aboveNisab
            ? `Hawl genap dan ambang tercapai: zakat 2,5% terutang = $${z.due.toLocaleString()}.`
            : 'Hawl genap, namun harta bersih di bawah nisab: zakat terutang = 0.';
        },
      },
      s4: {
        title: 'Langkah 3: 2,5% mengalir ke delapan golongan',
        explain:
          'Saat wajib ditunaikan, porsi 2,5% mengalir ke delapan golongan yang ditetapkan nas: fakir, miskin, amil zakat, muallaf, pembebasan budak/tawanan, orang berutang, jalan kebaikan umum/agama, dan musafir kehabisan bekal.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `Menyalurkan $${z.due.toLocaleString()} ke delapan golongan (~$${Math.round(z.due / 8).toLocaleString()} per golongan sebagai ilustrasi merata).`
            : 'Belum ada zakat terutang pada angka ini — lampaui nisab dan aktifkan hawl untuk melihat penyalurannya.';
        },
      },
      s5: {
        title: 'Aset modern: saham, dana pensiun, dan perhiasan',
        explain:
          'Standar kontemporer menerapkan 2,5% atas saldo bank dan aset kripto, serta nilai pasar untuk saham dagang atau rasio aset lancar wajib zakat (~25–30% sebagai patokan) untuk saham investasi jangka panjang.',
      },
    },
    interaction: {
      cash: { label: 'Kas & tabungan' },
      goldSilver: { label: 'Emas / perak' },
      tradeStock: { label: 'Stok barang dagangan' },
      debts: { label: 'Utang jangka pendek' },
      hawl: { label: 'Genap 1 tahun kamariah (Hawl)' },
      nisabStd: {
        label: 'Patokan Nisab',
        options: { silver: 'Perak (~595 g)', gold: 'Emas (~85 g)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Patokan Nisab Emas vs Perak untuk simpanan tunai',
        positions: [
          { school: 'Hanafi & ulama berfokus jaring pengaman sosial', view: 'Menggunakan {{nisab}} perak yang lebih rendah (~595 g) agar cakupan bantuan bagi kaum miskin lebih luas.' },
          { school: 'Banyak dewan syariah modern', view: 'Memakai {{nisab}} emas (~85 g) sebagai ukuran kecukupan kekayaan modern yang lebih stabil.' },
        ],
      },
      {
        topic: 'Perhiasan emas dan perak pribadi yang rutin dipakai',
        positions: [
          { school: 'Maliki, Syafi‘i, Hanbali', view: 'Membebaskan perhiasan pribadi yang lumrah dipakai sebagai perhiasan sehari-hari dari zakat.' },
          { school: 'Hanafi', view: 'Memasukkan perhiasan emas dan perak yang melampaui {{nisab}} ke dalam penghitungan zakat tahunan.' },
        ],
      },
    ],
    classicalVsModern:
      'Secara historis zakat dikelola melalui Bayt al-Mal dan jaringan amal lokal. Kini segelintir negara memungutnya lewat undang-undang (Arab Saudi, Pakistan, Malaysia), sementara di kebanyakan negara individu menghitung dan menyalurkannya sendiri atau lewat lembaga zakat.',
    verify: {
      'nisab-values': 'Ketepatan konversi gram klasik (~85 g emas / ~595 g perak) serta padanan harga pasar terkini.',
      'debt-deduction': 'Perbedaan mazhab mengenai pengurangan utang jangka panjang dibanding cicilan jatuh tempo saat ini.',
      'quran-9-60': 'Redaksi tepat ayat Al-Qur’an (Surah al-Tawbah 9:60) yang merinci delapan golongan penerima.',
    },
    quiz: {
      q1: {
        prompt: 'Berapa tarif tahunan standar zakat atas uang tunai, emas/perak, dan stok barang niaga?',
        options: { a: '2,5%', b: '20%', c: '10% dari seluruh gaji pribadi' },
        explanation: 'Uang dan stok dagangan yang ditahan di atas nisab selama setahun dikenai 2,5% (pertanian dan ternak memiliki tarif tersendiri).',
      },
      q2: {
        prompt: 'Kapan seseorang tidak wajib membayar zakat meski memiliki uang tunai $4.000?',
        options: {
          a: 'Bila harta bersihnya di bawah ambang nisab yang dipilih atau belum dimiliki genap satu tahun kamariah (hawl)',
          b: 'Jika ia tinggal di perkotaan',
          c: 'Uang tunai tidak pernah dikenai zakat',
        },
        explanation: 'Kedua syarat — melampaui nisab dan bertahan satu tahun kamariah — harus sama-sama terpenuhi.',
      },
      q3: {
        prompt: 'Berapa golongan penerima yang ditetapkan untuk penyaluran dana zakat?',
        options: {
          a: 'Dua golongan',
          b: 'Delapan golongan (fakir, miskin, orang berutang, musafir terlantar, dll.)',
          c: 'Anggaran jalan raya umum tanpa batas',
        },
        explanation: 'Hukum klasik membatasi peruntukan dana zakat hanya pada delapan golongan tersebut.',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Waqf: Dana Abadi Publik Berkelanjutan',
    oneLine:
      'Waqf mengunci aset produktif dalam perwalian abadi sehingga pokok hartanya tetap terjaga sementara hasil tahunannya membiayai sekolah, rumah sakit, atau layanan publik lintas generasi.',
    steps: {
      s1: {
        title: 'Jaga pokoknya, belanjakan hanya hasilnya',
        explain:
          '{{waqf}} memisahkan modal pokok abadi dari hasil pendapatan berkala. Begitu diwakafkan, tanah, toko, atau kebun tidak dapat dijual, diwariskan, atau disita.',
        ruleCard: {
          gloss: 'Lembaga dana abadi amal berkelanjutan',
          ruling: 'Modal pokok tetap utuh dalam perwalian; hasil bersih mendanai tujuan yang ditetapkan wakif.',
        },
      },
      s2: {
        title: 'Bagaimana kota-kota klasik mendanai layanan publik',
        explain:
          'Di kota-kota Muslim klasik, pedagang dan penguasa mewakafkan pasar, lahan pertanian, dan pemandian untuk membiayai rumah sakit gratis, dapur umum, perpustakaan, serta universitas seperti al-Qarawiyyin dan al-Azhar.',
      },
      s3: {
        title: 'Sedekah sekali pakai vs Waqf selama 100 tahun',
        explain:
          'Donasi biasa langsung menghabiskan pokoknya sekali pakai. Sebaliknya, {{waqf}} menghasilkan pendapatan tahunan rutin (mis. 5% per tahun) dan melampaui dampak kumulatif donasi biasa setelah tahun ke-20.',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `Donasi biasa pada tahun ke-${yr}: $100.000 habis dibelanjakan sekali di Tahun 1; sisa pokok = $0, dampak kumulatif = $100.000.`;
          }
          return `Waqf pada tahun ke-${yr}: pokok $100.000 tetap utuh; dengan imbal hasil 5%/tahun, total dana tersalurkan mencapai $${waqfTotal.toLocaleString()}.`;
        },
      },
      s4: {
        title: 'Pengelola (Mutawalli) dan kekakuan ikrar wakaf',
        explain:
          'Seorang pengelola ({{mutawalli}}) mengelola aset dan mendahulukan biaya pemeliharaan sebelum menyalurkan surplus. Secara klasik akta wakaf nyaris tidak dapat diubah — melindungi dari perampasan, namun terkadang membekukan peruntukan.',
      },
      s5: {
        title: 'Waqf vs yayasan modern',
        explain:
          'Yayasan modern memiliki status badan hukum korporat dan bebas mengalokasikan ulang portofolionya. Undang-undang modern mengadaptasi {{waqf}} — lewat wakaf tunai dan Sukuk al-Waqf — untuk menghadirkan keluwesan serupa.',
      },
    },
    interaction: {
      years: { label: 'Rentang waktu' },
      model: {
        label: 'Model',
        options: { waqf: 'Waqf (pokok dijaga abadi)', donation: 'Donasi biasa (habis sekali)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Apakah wakaf langsung mengikat tak dapat ditarik kembali dan sahkah “wakaf uang”?',
        positions: [
          { school: 'Abu Hanifah vs dua murid utamanya & mayoritas', view: 'Abu Hanifah awalnya membolehkan penarikan sebelum wafat; Abu Yusuf, al-Shaybani, serta mayoritas Maliki/Syafi‘i/Hanbali menetapkannya mengikat abadi sejak diikrarkan.' },
          { school: 'Hanafi Utsmaniyah & dewan modern vs pembatasan awal', view: 'Sebagian ulama klasik membatasi wakaf pada aset tak bergerak, sedangkan pengadilan Utsmaniyah dan dewan modern membolehkan wakaf tunai selama pokoknya dijaga.' },
        ],
      },
    ],
    classicalVsModern:
      'Pada puncak kekhalifahan Utsmaniyah, wakaf menopang sebagian besar sekolah, rumah sakit, dan saluran air di luar anggaran pajak negara. Pada abad ke-19–20 banyak negara menasionalisasinya; kini dana wakaf tunai menghidupkan kembali filantropi sipil terdesentralisasi.',
    verify: {
      'hanafi-irrevocability': 'Rincian perdebatan awal Hanafi mengenai keabadian wakaf antara Abu Hanifah dan kedua murid utamanya.',
      'waqf-universities': 'Tahun berdirinya serta dokumen wakaf awal al-Qarawiyyin (859) dan al-Azhar (970).',
    },
    quiz: {
      q1: {
        prompt: 'Apa yang terjadi pada aset pokok awal (misalnya kebun atau gedung) dalam sebuah wakaf?',
        options: {
          a: 'Dijaga abadi dalam perwalian dan hanya hasil pendapatannya yang dibelanjakan',
          b: 'Dijual pada tahun pertama lalu langsung dihabiskan',
          c: 'Dibagikan setiap tahun kepada kerabat jauh',
        },
        explanation: 'Waqf mengunci modal pokok agar tidak diperjualbelikan dan menyalurkan imbal hasilnya secara berkelanjutan.',
      },
      q2: {
        prompt: 'Tukar-korban (trade-off) apa yang timbul dari sifat kaku akta wakaf klasik dari waktu ke waktu?',
        options: {
          a: 'Melindungi dana dari penyitaan penguasa, namun menyulitkan pengalihan ke kebutuhan perkotaan baru',
          b: 'Melarang pembangunan sekolah',
          c: 'Mewajibkan bunga atas pendiri wakaf',
        },
        explanation: 'Sifat tak tergugat menjaga harta dari perampasan sekaligus membatasi keluwesan penyesuaian ekonomi.',
      },
      q3: {
        prompt: 'Siapa yang mengelola aset wakaf dan membiayai perawatannya sebelum menyalurkan hasil?',
        options: { a: 'Mutawalli (pengurus/nazhir)', b: 'Pialang saham', c: 'Pembeli akad Murabahah' },
        explanation: 'Mutawalli mengelola wakaf, memastikan pemeliharaan aset, lalu membagikan surplus hasilnya.',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Mirath: Pembagian Waris Pasti (‘Ilm al-Fara’id)',
    oneLine:
      'Hukum waris Islam membatasi wasiat bebas bagi bukan ahli waris maksimal sepertiga harta bersih dan membagi sisanya menurut pecahan Al-Qur’an yang tetap bagi pasangan, orang tua, dan anak.',
    steps: {
      s1: {
        title: 'Utang dan wasiat didahulukan sebelum ahli waris',
        explain:
          'Sebelum harta waris ({{mirath}}) dibagi, biaya pemakaman dan utang pewaris dilunasi lebih dulu. Wasiat ({{wasiyyah}}) boleh diberikan kepada non-ahli waris maksimal sepertiga (1/3); selebihnya memerlukan izin ahli waris.',
        ruleCard: {
          gloss: 'Wasiat sukarela dibatasi maksimal sepertiga',
          ruling: 'Dibatasi 1/3 harta bersih untuk non-ahli waris; wasiat bagi ahli waris butuh persetujuan ahli waris lain.',
        },
      },
      s2: {
        title: 'Pasangan dan orang tua mendapat bagian pasti',
        explain:
          'Pasangan dan orang tua menerima bagian pecahan tetap ({{faraid}}) bergantung ada tidaknya anak: suami 1/2 (1/4 bila ada anak), istri 1/4 (1/8 bila ada anak), dan ibu 1/3 (1/6 bila ada anak atau beberapa saudara).',
      },
      s3: {
        title: 'Anak-anak dan rasio 2:1',
        explain:
          'Bila tidak ada anak laki-laki, anak perempuan tunggal mendapat 1/2 dan dua anak perempuan atau lebih berbagi 2/3. Bila ada anak laki-laki, putra dan putri berbagi sisa dengan rasio 2:1 — secara historis dikaitkan dengan kewajiban nafkah pria atas keluarga.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return '‘Awl diterapkan: jumlah bagian pasti melampaui 100%, sehingga semua pecahan diturunkan secara proporsional.';
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return 'Kasus ini memerlukan penelaahan ahli fikih waris (Radd, Umariyyatayn, saudara/kakek-nenek, atau pilihan belum lengkap).';
          }
          const labels: Record<string, string> = {
            husband: 'Suami',
            wife: 'Istri',
            mother: 'Ibu',
            father: 'Ayah',
            sons: 'Anak laki-laki',
            daughters: 'Anak perempuan',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label}: ${s.fractionLabel} ($${s.amount.toLocaleString()})`)
            .join(' | ');
        },
      },
      s4: {
        title: 'Ketika total bagian melampaui 100%: ‘Awl',
        explain:
          'Terkadang jumlah bagian tetap melebihi 1 — mis. suami (1/4), dua anak perempuan (2/3), ibu (1/6), dan ayah (1/6) berjumlah 15/12. Melalui {{awl}}, mayoritas ulama menurunkan tiap bagian secara proporsional.',
        ruleCard: {
          gloss: 'Penurunan proporsional bila bagian tetap melebihi 1',
          ruling: 'Konsensus mayoritas Sunni mengurangi semua bagian ahli waris tetap secara sebanding.',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '‘Awl aktif! Setiap pecahan tetap diturunkan sebanding agar jumlah total tepat 100%.';
          return 'Coba aktifkan Suami + Ibu + Ayah dengan Anak laki-laki = 0 dan Anak perempuan = 2 untuk memicu hitungan ‘Awl langsung!';
        },
      },
      s5: {
        title: 'Kasus kompleks ditandai untuk ulama spesialis',
        explain:
          'Sisa harta tanpa ahli waris asabah ({{radd}}), pasangan + kedua orang tua tanpa anak (Umariyyatayn), atau keberadaan saudara/kakek memerlukan aturan lanjutan; kalkulator ini menandai kasus tersebut tanpa menebak.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? 'Kasus ini ditandai agar dikonsultasikan kepada ahli hukum waris.'
            : 'Coba pilih Suami + 1 Anak perempuan saja untuk melihat kasus Radd ditandai otomatis.';
        },
      },
    },
    interaction: {
      estate: { label: 'Harta waris bersih' },
      wasiyyah: { label: 'Wasiat (≤ 1/3)' },
      husband: { label: 'Suami' },
      wife: { label: 'Istri' },
      mother: { label: 'Ibu' },
      father: { label: 'Ayah' },
      sons: { label: 'Anak laki-laki' },
      daughters: { label: 'Anak perempuan' },
      outOfScope: { label: 'Saudara / kakek-nenek / kasus khilafiyah' },
    },
    schoolsDiffer: [
      {
        topic: 'Penurunan proporsional (‘Awl) dan pengembalian sisa (Radd)',
        positions: [
          { school: 'Mayoritas Sunni', view: 'Menerapkan {{awl}} secara proporsional saat total melebihi 1, dan menerapkan {{radd}} saat tersisa lebihan untuk ahli waris tetap (umumnya kecuali pasangan atau dengan syarat).' },
          { school: 'Riwayat Ibn ‘Abbas & mazhab Ja‘fari', view: 'Fikih Ja‘fari menolak {{awl}} dan membebankan pengurangan pada ahli waris tertentu (anak perempuan, saudari) alih-alih pasangan atau orang tua.' },
        ],
      },
      {
        topic: 'Rasio 2:1 antara anak sederajat',
        positions: [
          { school: 'Alasan klasik', view: 'Mengaitkan porsi ganda putra dengan kewajiban hukum {{nafaqah}} (menafkahi keluarga), sedangkan harta putri sepenuhnya menjadi miliknya pribadi.' },
          { school: 'Diskusi modern', view: 'Para sarjana dan pembaru membahas perubahan peran ekonomi keluarga; banyak negara tetap mempertahankan porsi Al-Qur’an atau menggunakan hibah semasa hidup.' },
        ],
      },
    ],
    classicalVsModern:
      'Di kebanyakan negara berpenduduk mayoritas Muslim — termasuk yang memakai hukum dagang sekuler — pengadilan keluarga menerapkan kodifikasi bagian waris Al-Qur’an sehingga sedikitnya dua pertiga harta tetap diwariskan ke keluarga.',
    verify: {
      'wasiyyah-consent': 'Nuansa perbedaan mazhab kapan ahli waris dapat menyetujui wasiat di atas 1/3.',
      'umariyyatayn-scope': 'Dua kasus Umariyyatayn (pasangan + ayah + ibu tanpa keturunan) di mana ibu menerima 1/3 dari sisa.',
      'awl-ibn-abbas': 'Riwayat historis yang menyandarkan penolakan ‘awl kepada Sahabat Ibn ‘Abbas.',
    },
    quiz: {
      q1: {
        prompt: 'Berapa porsi maksimal harta bersih yang lazimnya dapat diwasiatkan kepada non-ahli waris tanpa persetujuan ahli waris?',
        options: { a: 'Hingga sepertiga (1/3)', b: '100% ke lembaga amal mana pun', c: '0% — wasiat dilarang sama sekali' },
        explanation: 'Wasiat dibatasi maksimal 1/3 setelah utang demi melindungi porsi warisan keluarga.',
      },
      q2: {
        prompt: 'Saat jumlah bagian pasti melampaui 100% (mis. suami + 2 anak perempuan + ibu dan ayah), mekanisme apa yang dipakai mayoritas Sunni?',
        options: {
          a: '‘Awl — menurunkan semua bagian tetap secara proporsional',
          b: 'Meminjam uang tunai dari bank',
          c: 'Memberikan semuanya kepada anak termuda',
        },
        explanation: '‘Awl menaikkan penyebut bersama agar seluruh pecahan tetap tepat berjumlah 100%.',
      },
      q3: {
        prompt: 'Apa yang terjadi jika hanya seorang istri dan satu anak laki-laki yang hidup (tanpa wasiat dan utang)?',
        options: {
          a: 'Istri menerima 1/8 dan anak laki-laki menerima sisa 7/8 sebagai asabah',
          b: 'Istri menerima 1/2 dan anak laki-laki 1/2',
          c: 'Negara menyita seluruh warisan',
        },
        explanation: 'Karena ada keturunan, istri mendapat 1/8 dan putra menerima seluruh sisa 7/8.',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Bayt al-Mal: Perbendaharaan Publik Klasik',
    oneLine:
      'Teori fiskal Islam klasik menata pendapatan negara dalam pos-pos terpisah — memisahkan zakat khusus kaum miskin dari pajak tanah, bea niaga, dan pendapatan umum.',
    steps: {
      s1: {
        title: 'Amanat publik, bukan kas pribadi penguasa',
        explain:
          '{{bayt-al-mal}} (“Rumah Harta”) berfungsi sebagai kas negara. Para ahli hukum menegaskan bahwa dananya adalah milik umat dan melarang penguasa memperlakukannya sebagai harta pribadi.',
        ruleCard: {
          gloss: 'Kas perbendaharaan publik klasik',
          ruling: 'Dikelola sebagai amanah publik dengan pos terpisah, bukan dompet pribadi raja.',
        },
      },
      s2: {
        title: 'Kas terpisah menurut sumber penerimaan',
        explain:
          'Alih-alih satu anggaran gabungan, ahli hukum memisahkan {{zakat}} (khusus delapan golongan) dari pendapatan umum seperti {{kharaj}}, {{fay}}, {{ushr}}, dan {{jizya}}.',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Pos Zakat: pungutan 2,5% atas Muslim berkecukupan, secara hukum dibatasi hanya untuk 8 golongan dan disimpan terpisah.',
            kharaj: 'Fay’ & Kharaj: pajak lahan pertanian dan tanah negara untuk menggaji hakim, prajurit, membangun irigasi, dan jalan.',
            ushr: '‘Ushr: pungutan hasil pertanian 5–10% (tergantung pengairan) atau bea cukai perdagangan.',
            jizya: 'Jizya: pajak per kepala bertingkat secara historis bagi pria non-Muslim dewasa yang mampu, terkait pembebasan wajib militer dan perlindungan (tarif bervariasi lintas zaman).',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: 'Buku besar pencatatan ganda (Jarida)',
        explain:
          'Para juru tulis fiskal era Abbasiyah mencatat pembukuan rinci yang menyandingkan pemasukan dan pengeluaran untuk mencegah penggelapan.',
      },
      s4: {
        title: 'Ke mana perginya pendapatan umum?',
        explain:
          'Sementara {{zakat}} tetap terikat untuk kaum miskin dan pengutang, kas umum membiayai gaji hakim ({{qadi}}), guru, tentara, karavanserai, sumur, serta jembatan.',
      },
      s5: {
        title: 'Teori klasik vs realitas fiskal pemerintahan',
        explain:
          'Dalam praktik sejarahnya, dinasti-dinasti belakangan terkadang melampaui batas tersebut dengan memungut pajak pasar di luar syariat ({{mukus}}) atau sistem borongan pajak saat perang.',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? 'Lensa anggaran modern: sebagian besar negara menyatukan pajak penghasilan dan PPN dalam satu kas negara umum, berbeda dari pos bersekat Bayt al-Mal.'
            : 'Lensa pos bersekat klasik: pemisahan kas mencegah dana zakat dialihkan untuk belanja istana atau militer.',
      },
    },
    interaction: {
      channel: {
        label: 'Periksa jalur pendapatan',
        options: {
          zakat: 'Zakat (pungutan 2,5%)',
          kharaj: 'Kharaj & Fay’ (pajak tanah)',
          ushr: '‘Ushr (pertanian / bea cukai)',
          jizya: 'Jizya (pajak perlindungan historis)',
        },
      },
      viewMode: {
        label: 'Sudut perbandingan',
        options: { classical: 'Pos klasik bersekat', modern: 'Anggaran negara modern terpadu' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Pemisahan ketat antara Zakat dan pendapatan umum Kharaj/Fay’',
        positions: [
          { school: 'Syafi‘i & Hanbali (mis. al-Mawardi)', view: 'Mensyaratkan sub-kas yang terpisah secara fisik agar {{zakat}} tidak pernah tercampur dengan dana administrasi umum.' },
          { school: 'Keluwesan administratif praktis (Siyasah)', view: 'Menoleransi peminjaman sementara antar-kas saat defisit mendesak dengan syarat dikembalikan — hal yang diperdebatkan.' },
        ],
      },
    ],
    classicalVsModern:
      'Bayt al-Mal menggabungkan jaminan sosial, pekerjaan umum, dan dana keagamaan berpos khusus. Negara modern memusatkan pajak serta utang negara di bawah kementerian keuangan terpadu, kadang disertai badan zakat paralel.',
    verify: {
      'jizya-variation': 'Variasi tarif dan pengecualian jizya di tiap wilayah pada era Umayyah, Abbasiyah, dan Utsmaniyah.',
    },
    quiz: {
      q1: {
        prompt: 'Mengapa para ahli hukum memisahkan Zakat dari Kharaj di dalam Bayt al-Mal?',
        options: {
          a: 'Karena Zakat dibatasi secara hukum untuk delapan golongan dan tidak boleh mendanai istana umum',
          b: 'Karena Zakat hanya dibayar dengan garam',
          c: 'Agar raja bebas membelanjakan Zakat untuk istana',
        },
        explanation: 'Pemisahan pos menjaga agar dana fakir miskin tidak teralihkan ke militer atau belanja istana.',
      },
      q2: {
        prompt: 'Apa yang dimaksud dengan Kharaj dalam sistem perpajakan historis?',
        options: {
          a: 'Pajak lahan yang dipungut atas tanah pertanian',
          b: 'Denda keterlambatan sewa mobil',
          c: 'Denda iklan menyesatkan',
        },
        explanation: 'Kharaj merupakan sumber pajak pertanian utama untuk membiayai layanan publik.',
      },
      q3: {
        prompt: 'Mengapa para ulama mengecam pungutan “mukus”?',
        options: {
          a: 'Sebagai pungutan pasar dan pajak sewenang-wenang di luar aturan syariat yang membebani pedagang dan rakyat miskin',
          b: 'Sebagai anak timbangan kuningan resmi',
          c: 'Sebagai penginapan gratis bagi musafir',
        },
        explanation: 'Para fakih mengecam mukus sebagai pungutan liar tanpa landasan hukum yang sah.',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: 'Sukuk vs Obligasi Konvensional',
    oneLine:
      'Pada prinsipnya sukuk mewakili kepemilikan proporsional atas aset nyata beserta arus kasnya, sedangkan obligasi konvensional adalah surat utang murni berbunga.',
    steps: {
      s1: {
        title: 'Mengapa obligasi menimbulkan persoalan riba',
        explain:
          'Obligasi konvensional merupakan janji utang yang dapat diperdagangkan: investor meminjamkan dana tunai dan menerima kupon bunga tetap atau mengambang hingga jatuh tempo, yang mayoritas ulama golongkan sebagai {{riba}}.',
        ruleCard: {
          gloss: 'Sertifikat kepemilikan aset proporsional',
          ruling: 'Sah apabila bertumpu pada kepemilikan atau hak guna aset nyata, bukan utang uang murni.',
        },
      },
      s2: {
        title: 'Bagian kepemilikan aset, bukan sekadar surat pengakuan utang',
        explain:
          '{{sukuk}} (tunggal: {{sakk}}) diterbitkan melalui entitas tujuan khusus (SPV) yang membeli atau menyewa aset berwujud. Setiap sertifikat mewakili kepemilikan bersama atas aset tersebut.',
      },
      s3: {
        title: 'Bagaimana imbal hasil mengalir kepada investor',
        explain:
          'Dalam {{sukuk}} al-{{ijara}}, penerbit menyewa kembali aset tersebut dan membayar uang sewa ke SPV—bukan bunga pinjaman—yang lalu disalurkan kepada pemegang sertifikat.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `Obligasi pada guncangan -${drop}%: penerbit tetap wajib membayar 100% kupon dan pokok apa pun kinerja asetnya.`;
          }
          if (inst === 'sukuk-based') {
            return `Sukuk berbasis kredit penerbit (asset-based, lazim di pasar) pada -${drop}%: janji beli kembali di nilai nominal membuat imbal hasil menyerupai utang kecuali gagal bayar.`;
          }
          return `Sukuk didukung penuh aset (asset-backed) sejati pada -${drop}%: pembayaran pemegang sukuk turun ke ${payout}% mengikuti aset nyata.`;
        },
      },
      s4: {
        title: 'Apa yang terjadi jika arus kas merosot?',
        explain:
          'Uji penggeser penurunan arus kas: pada {{sukuk}} asset-backed sejati, investor menanggung naik-turunnya kinerja bersama. Obligasi tetap mempertahankan tagihan utang tetap.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return 'Belum ada guncangan (0%). Geser penurunan arus kas untuk membandingkan penyerapan risiko.';
          return inst === 'bond'
            ? `Guncangan -${drop}%: pemegang obligasi menagih kupon tetap penuh; penerbit menanggung seluruh kerugian hingga bangkrut.`
            : inst === 'sukuk-based'
            ? `Guncangan -${drop}%: janji beli kembali berupaya melindungi investor di nilai pari — di sinilah letak perdebatan ulama.`
            : `Guncangan -${drop}%: pemegang sukuk asset-backed menanggung penurunan sebanding dan memiliki hak klaim langsung atas aset.`;
        },
      },
      s5: {
        title: 'Aturan perdagangan pasar sekunder',
        explain:
          'Menurut standar mayoritas, {{sukuk}} yang mewakili aset berwujud atau saham dapat diperdagangkan bebas di harga pasar. {{sukuk}} utang murni (piutang {{murabaha}}) umumnya tidak boleh diperdagangkan dengan diskon atau premi dari nilai nominal.',
      },
      s6: {
        title: 'Perdebatan “Asset-Backed” vs “Asset-Based”',
        explain:
          'Para pengkritik menyoroti banyak {{sukuk}} memakai janji beli kembali di nilai nominal sehingga menyerupai obligasi. Pada 2008, Taqi Usmani secara terbuka mengkritik penjaminan nilai pari tersebut.',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? 'Anda sedang melihat struktur asset-based: investor sejatinya bertumpu pada kelayakan kredit penerbit, bukan menyita aset fisik.'
            : 'Beralihlah ke “Sukuk Asset-Based” untuk melihat bagaimana janji beli kembali mengaburkan batas dengan obligasi.',
      },
    },
    interaction: {
      instrument: {
        label: 'Struktur instrumen',
        options: {
          'sukuk-backed': 'Sukuk Asset-Backed',
          'sukuk-based': 'Sukuk Asset-Based',
          bond: 'Obligasi Konvensional',
        },
      },
      cashFlowDrop: { label: 'Penurunan arus kas aset' },
    },
    schoolsDiffer: [
      {
        topic: 'Kebolehan janji beli kembali pada nilai nominal dalam Sukuk',
        positions: [
          { school: 'Panduan AAOIFI 2008 (setelah kritik Taqi Usmani)', view: 'Melarang pembelian kembali dengan jaminan nilai pari pada sukuk Mudarabah/Musharakah, dan mewajibkan nilai pasar atau nilai aset bersih saat keluar.' },
          { school: 'Praktik sebelumnya & sebagian dewan regional', view: 'Membolehkan komitmen pembelian tetap pada struktur {{ijara}} tertentu demi kepastian arus kas mirip obligasi.' },
        ],
      },
    ],
    classicalVsModern:
      'Pedagang klasik menggunakan sakk kertas untuk pemindahan dana; sukuk modern (sejak 1990-an–2000-an) mengadaptasi skema trust/SPV bagi pasar modal berdaulat, sebagaimana diuji dalam sengketa Nakheel dan Dana Gas.',
    verify: {
      'aaoifi-ss17': 'Penomoran tepat dan status revisi terkini Standar Syariah AAOIFI No. 17 tentang Sukuk Investasi.',
      'usmani-2008': 'Estimasi persentase Taqi Usmani pada 2008 atas sukuk pasar yang dinilai belum memenuhi berbagi risiko.',
      'sukuk-disputes': 'Rincian perkara pengadilan kasus Nakheel (2009), East Cameron, dan Dana Gas (2017–2018).',
    },
    quiz: {
      q1: {
        prompt: 'Apa yang diwakili oleh sertifikat sukuk klasik yang didukung penuh aset (asset-backed)?',
        options: {
          a: 'Kepemilikan bersama yang tak terbagi atau hak manfaat atas aset nyata',
          b: 'Pinjaman uang murni dengan bunga tetap',
          c: 'Kupon undian lelang surat utang negara',
        },
        explanation: 'Sukuk mengaitkan hak investor pada kepemilikan atau penyewaan aset nyata.',
      },
      q2: {
        prompt: 'Mengapa Taqi Usmani mengkritik banyak struktur sukuk pada tahun 2008?',
        options: {
          a: 'Karena janji beli kembali di nilai pari secara efektif menjamin pokok modal layaknya obligasi',
          b: 'Karena sukuk tidak pernah dipakai di properti',
          c: 'Karena mazhab Hanafi melarang sertifikat kertas',
        },
        explanation: 'Menjamin nilai nominal dalam sukuk kemitraan meniadakan substansi berbagi risiko.',
      },
      q3: {
        prompt: 'Sukuk mana yang tidak dapat diperdagangkan bebas di atas atau di bawah nilai nominal pada pasar sekunder?',
        options: {
          a: 'Sukuk yang hanya mewakili piutang uang murni (mis. piutang Murabahah murni)',
          b: 'Sukuk Ijara atas aset berwujud',
          c: 'Sukuk penyertaan ekuitas pabrik',
        },
        explanation: 'Memperjualbelikan surat piutang murni dengan diskon atau premi melanggar aturan pengalihan utang.',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Takaful: Berbagi Risiko Secara Saling Bantu',
    oneLine:
      'Takaful menggantikan jual beli risiko komersial dengan dana bersama yang dihimpun melalui hibah (tabarru’), sehingga surplusnya menjadi milik peserta dan bukan pemegang saham.',
    steps: {
      s1: {
        title: 'Mengapa para ulama mempersoalkan asuransi konvensional',
        explain:
          'Banyak ahli hukum menilai asuransi komersial mengandung {{gharar}} (santunan bergantung peristiwa tak pasti) dan {{maysir}} (perusahaan untung jika tidak terjadi klaim).',
        ruleCard: {
          gloss: 'Jaminan kooperatif tolong-menolong',
          ruling: 'Sah menurut dewan mayoritas melalui dana tabarru’ dan mandat pengelola yang transparan.',
        },
      },
      s2: {
        title: 'Kontribusi masuk sebagai tabarru’ (hibah saling bantu)',
        explain:
          'Dalam {{takaful}}, peserta menyetorkan kontribusi dengan niat {{tabarru}} ke dalam dana risiko bersama yang dimiliki secara kolektif oleh para pemegang polis.',
      },
      s3: {
        title: 'Pengelola mengurus dana dengan imbal jasa jelas (Wakala)',
        explain:
          'Operator terpisah mengelola kepesertaan dan klaim lewat akad perwakilan ({{wakala}}) dengan upah tetap — atau porsi {{mudarabah}} hasil investasi — tanpa memiliki dana klaim.',
      },
      s4: {
        title: 'Ke mana surplus pergi pada tahun dengan klaim rendah?',
        explain:
          'Turunkan tingkat klaim: pada {{takaful}}, surplus tetap berada di dana bersama atau kembali ke peserta; pada asuransi konvensional, surplus menjadi laba pemegang saham.',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `Klaim (${claims}%) melebihi premi bersih: perusahaan asuransi menambal dari cadangan pemegang saham.`
              : `Klaim (${claims}%) melebihi dana peserta: operator menyediakan pinjaman tanpa bunga (Qard Hasan) untuk menutup defisit ${deficit}%, dilunasi dari surplus mendatang.`;
          }
          return isConv
            ? `Model konvensional pada klaim ${claims}%: surplus ${surplus}% menjadi keuntungan komersial perusahaan asuransi.`
            : `Model Takaful pada klaim ${claims}%: biaya Wakala ${fee}%; surplus ${surplus}% bertahan di dana bersama / kembali ke peserta.`;
        },
      },
      s5: {
        title: 'Apa yang terjadi bila klaim melampaui dana bersama?',
        explain:
          'Naikkan klaim hingga 90%+: jika dana menipis, operator umumnya memberikan pinjaman tanpa bunga ({{qard}}) yang dilunasi dari surplus tahun-tahun berikutnya.',
      },
      s6: {
        title: 'Tidak semua ulama sepakat mengenai asuransi konvensional',
        explain:
          'Sementara OKI dan {{aaoifi}} memilih {{takaful}}, minoritas ulama — seperti Mustafa al-Zarqa — berpendapat bahwa asuransi modern yang teregulasi merupakan bentuk kerja sama sosial yang sah.',
      },
    },
    interaction: {
      model: {
        label: 'Model asuransi',
        options: { takaful: 'Takaful (Dana Bersama)', conventional: 'Asuransi Konvensional' },
      },
      claimRate: { label: 'Klaim tahunan ditarik' },
    },
    schoolsDiffer: [
      {
        topic: 'Status hukum asuransi komersial konvensional vs Takaful',
        positions: [
          { school: 'Akademi OKI & mayoritas AAOIFI', view: 'Menolak asuransi premi tetap karena {{gharar}}, {{maysir}}, dan cadangan berbunga; menganjurkan {{takaful}}.' },
          { school: 'Ulama minoritas (mis. Mustafa al-Zarqa)', view: 'Berargumen bahwa asuransi modern menyebar risiko nyata secara statistik dan menjalankan fungsi solidaritas sosial.' },
        ],
      },
    ],
    classicalVsModern:
      'Masyarakat pramodern mengenal solidaritas tanggung renteng (‘aqila) dan dana serikat dagang. Takaful modern dimulai di Sudan (1979) dan Malaysia (1984), kini dibakukan oleh AAOIFI dan IFSB.',
    verify: {
      'takaful-models': 'Sebaran model Wakala, Mudarabah, dan hibrida di Malaysia, kawasan Teluk, dan Sudan.',
      'conventional-minority': 'Pandangan ulama seperti Mustafa al-Zarqa dan Dar al-Ifta Mesir tentang asuransi komersial.',
    },
    quiz: {
      q1: {
        prompt: 'Dalam Takaful, atas dasar apa peserta membayarkan kontribusinya?',
        options: {
          a: 'Sebagai tabarru’ (hibah / komitmen saling bantu) ke dalam dana bersama peserta',
          b: 'Sebagai pinjaman berbunga tetap kepada perusahaan asuransi',
          c: 'Sebagai pembelian saham milik operator',
        },
        explanation: 'Menyusun kontribusi sebagai tabarru’ menyingkirkan pertukaran komersial atas ketidakpastian (gharar).',
      },
      q2: {
        prompt: 'Dalam model Wakala murni, siapakah pemilik surplus teknis setelah klaim dan biaya?',
        options: { a: 'Dana bersama / para peserta', b: 'Regulator secara pribadi', c: 'Hanya bank kustodian' },
        explanation: 'Surplus teknis menjadi hak peserta, bukan pemegang saham.',
      },
      q3: {
        prompt: 'Bagaimana operator Takaful menutup defisit sementara pada tahun dengan klaim berat?',
        options: {
          a: 'Memberikan pinjaman tanpa bunga (Qard Hasan) yang dilunasi dari surplus masa depan',
          b: 'Membebankan bunga majemuk kepada pemegang polis',
          c: 'Membatalkan semua klaim yang masuk',
        },
        explanation: 'Standar AAOIFI menetapkan fasilitas pinjaman tanpa bunga Qard Hasan.',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: 'Di Dalam Bank Syariah & Tata Kelola',
    oneLine:
      'Bank syariah memisahkan rekening giro bergaransi modal dari brankas investasi berbagi risiko, menyaring transaksi melalui Dewan Pengawas Syariah, dan menyalurkan pendapatan non-halal ke dana pemurnian amal.',
    steps: {
      s1: {
        title: 'Pengawasan berada di atas jajaran manajemen',
        explain:
          'Setiap bank syariah berizin menunjuk Dewan Pengawas Syariah (SSB) independen — umumnya 3 hingga 5 ulama — untuk menyetujui struktur akad serta mengaudit kepatuhan tahunan.',
        ruleCard: {
          gloss: 'Dewan audit syariah independen',
          ruling: 'Diwajibkan untuk mengesahkan produk sebelum diluncurkan dan mengaudit pelaksanaannya.',
        },
      },
      s2: {
        title: 'Dua penyaringan sebelum dana diinvestasikan',
        explain:
          'Dana melewati gerbang ganda: mengecualikan sektor terlarang (alkohol, judi, senjata, kredit berbunga) lalu memeriksa batas rasio utang pada saham perusahaan.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Lapisan Standar AAOIFI: utang berbunga wajib ≤ 30% dari kapitalisasi pasar, dan pendapatan non-halal kecil (< 5%) wajib disalurkan untuk amal.'
            : 'Aktifkan “Lapisan Standar AAOIFI” untuk melihat ambang kuantitatif yang dipakai indeks saham syariah utama.',
      },
      s3: {
        title: 'Dua brankas simpanan yang sangat berbeda',
        explain:
          'Rekening giro masuk ke brankas {{qard}} (modal dijamin 100%, imbal hasil 0%). Simpanan investasi masuk ke brankas {{mudarabah}}: keuntungan dibagi bersama dan modal menanggung risiko.',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'SSB memeriksa setiap alur akad sebelum diluncurkan dan menandatangani laporan kepatuhan tahunan independen.',
            screening: 'Gerbang penyaringan memblokir lini usaha terlarang dan emiten berutang tinggi sebelum dana dialirkan.',
            deposits: 'Giro = Qard (pokok dijamin, imbal hasil 0%). Rekening investasi = Mudarabah (bagi hasil, modal secara teori menanggung risiko).',
            audit: 'Jika cabang menukar urutan akad (menjual sebelum memiliki), laba tersebut mengalir lewat saluran pemurnian menuju lembaga amal.',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: 'Audit syariah tahunan & pemurnian pendapatan (tathir)',
        explain:
          'Saat audit pasca-transaksi, bila ada cabang salah urutan akad atau menerima bunga tak terduga, dana itu dialirkan ke kas amal pemurnian — tidak pernah ke pemegang saham.',
      },
      s5: {
        title: 'Standar tata kelola berbeda antar yurisdiksi',
        explain:
          '{{aaoifi}} (Bahrain) dan {{ifsb}} (Malaysia) menyusun standar global, namun tata kelolanya beragam: dari dewan pusat tunggal di Malaysia hingga dewan per bank di Teluk dan Inggris.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Standar tata kelola AAOIFI mensyaratkan SSB independen, audit syariah internal, dan pelaporan publik yang transparan.'
            : 'Para pengkritik menyoroti potensi benturan kepentingan saat bank menggaji SSB-nya sendiri — mendorong argumen bagi dewan otoritas pusat.',
      },
    },
    interaction: {
      department: {
        label: 'Periksa bagian',
        options: {
          ssb: 'Dewan Syariah (SSB)',
          screening: 'Gerbang Penyaringan',
          deposits: 'Dua Brankas Simpanan',
          audit: 'Saluran Pemurnian',
        },
      },
      aaoifiOverlay: {
        label: 'Lapisan standar AAOIFI',
        options: { off: 'Tampilan standar', on: 'Lapisan AAOIFI' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Penyaringan saham perusahaan campuran (ambang 30% utang / < 5% pendapatan)',
        positions: [
          { school: 'AAOIFI & indeks utama (S&P / Dow Jones / FTSE Sharia)', view: 'Mengizinkan investasi di bawah ~30–33% utang berbunga disertai pemurnian amal atas pendapatan non-halal kecil (< 5%).' },
          { school: 'Ulama berpendirian ketat', view: 'Berpandangan bahwa memiliki saham perusahaan mana pun yang membayar atau menerima bunga tetap tidak dibolehkan.' },
        ],
      },
    ],
    classicalVsModern:
      'Pedagang klasik tidak mengenal bank sentral atau perbankan cadangan fraksional. Bank syariah modern muncul pada 1960-an–1970-an (Mit Ghamr, Dubai Islamic Bank) di dalam kerangka perbankan nasional modern.',
    verify: {
      'ssb-mandate': 'Kewajiban hukum dan jumlah anggota SSB di Bahrain, UEA, Malaysia, dan Inggris.',
      'aaoifi-ratios': 'Rasio penyaringan persis AAOIFI (30% utang berbunga / < 5% pendapatan terlarang) serta variasi indeks.',
      'jurisdiction-variation': 'Perbandingan Dewan Penasihat Syariah terpusat di Malaysia vs dewan per bank.',
    },
    quiz: {
      q1: {
        prompt: 'Apa yang terjadi jika audit syariah menemukan laba berasal dari akad yang keliru urutannya?',
        options: {
          a: 'Laba tercemar disalurkan ke dana pemurnian amal dan tidak dibagikan kepada pemegang saham',
          b: 'Laba digandakan sebagai bonus',
          c: 'Nasabah dikenai denda berbunga majemuk',
        },
        explanation: 'Pemurnian mengeluarkan pendapatan non-patuh dari laba bank yang dapat dibagikan.',
      },
      q2: {
        prompt: 'Bagaimana rekening giro berbeda dari rekening investasi Mudarabah?',
        options: {
          a: 'Giro berupa Qard dengan pokok dijamin (imbal hasil 0%), sedangkan rekening Mudarabah berbagi hasil dan risiko',
          b: 'Giro membayar bunga majemuk tetap',
          c: 'Rekening investasi menjamin imbal hasil tetap menurut undang-undang',
        },
        explanation: 'Menjamin pokok sekaligus imbal hasil tetap mengubah simpanan menjadi pinjaman berbunga.',
      },
      q3: {
        prompt: 'Apa peran utama AAOIFI (didirikan tahun 1991 di Bahrain)?',
        options: {
          a: 'Menerbitkan standar syariah, akuntansi, dan tata kelola bagi keuangan Islam',
          b: 'Mencetak dinar emas untuk setiap negara',
          c: 'Berfungsi sebagai pengadilan pidana global',
        },
        explanation: 'AAOIFI mengharmonisasikan standar akuntansi, audit, dan akad lintas negara.',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: 'Umar II dan Reformasi Kas Negara (717–720)',
    oneLine:
      'Kronik sejarah melaporkan bahwa Khalifah Umayyah Umar ibn ‘Abd al-‘Aziz membatalkan perampasan aset oleh elit, menghapus pajak tidak adil atas mualaf, dan menyalurkan surplus zakat untuk utang, pernikahan, dan pembebasan tawanan.',
    steps: {
      s1: {
        title: '717: Pengembalian harta rampasan elit ke Kas Negara',
        explain:
          'Umar ibn ‘Abd al-‘Aziz (m. 717–720) mengawali pemerintahannya yang singkat dengan mencabut tunjangan dan konsesi tanah elit Umayyah, mengembalikan aset kepada pemilik sah atau ke {{bayt-al-mal}}.',
        ruleCard: {
          gloss: 'Memulihkan integritas kas publik',
          ruling: 'Sejarawan klasik menonjolkan Umar II sebagai contoh pengekangan pungutan sewenang-wenang.',
        },
      },
      s2: {
        title: '718: Penghapusan jizya bagi mualaf dan pungutan mukus',
        explain:
          'Riwayat menyebut Umar II menghentikan pemungutan {{jizya}} yang masih dibebankan kepada mualaf non-Arab, menghapus bea pasar {{mukus}}, dan melarang gubernur berdagang untuk kepentingan pribadi.',
      },
      s3: {
        title: '719: Surplus zakat dilaporkan di provinsi-provinsi',
        explain:
          'Sejarawan awal seperti Ibn ‘Abd al-Hakam dan Ibn Sa‘d mencatat laporan gubernur dari Afrika Utara dan Irak bahwa dana {{zakat}} melampaui kebutuhan darurat setempat.',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `Catatan kritis historiografi (${yr}): sejarawan mengingatkan laporan ini berasal dari narasi keteladanan dan bukan statistik sensus modern; penerusnya Yazid II memulihkan beberapa pajak pasca-720.`;
          }
          const byYear: Record<number, string> = {
            717: '717: Reformasi awal takhta — mengembalikan tanah elit ke kas negara; memangkas tajam belanja istana.',
            718: '718: Menghapus pungutan pasar mukus; membebaskan mualaf dari jizya; menghentikan ekspansi berbiaya tinggi.',
            719: '719: Kas Afrika Utara dan Irak melaporkan surplus zakat; dana dialihkan untuk pelunasan utang dan bantuan pernikahan.',
            720: '720: Dana dialokasikan untuk memerdekakan tawanan; tradisi belakangan mengisahkan gandum ditebar di puncak gunung bagi burung (anekdot).',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720: Pelunasan utang, pernikahan, dan pembebasan tawanan',
        explain:
          'Kronik meriwayatkan Umar II memerintahkan melunasi utang pengutang yang jujur, membantu pemuda membiayai {{nikah}}, serta menebus tawanan — semuanya termasuk kategori sah {{zakat}}.',
      },
      s5: {
        title: 'Kisah gandum di pegunungan bagi burung (anekdot)',
        explain:
          'Sebuah riwayat terkenal menuturkan Umar II menebar gandum di puncak gunung agar burung-burung tidak kelaparan. Sejarawan memandangnya sebagai kisah teladan moral, bukan laporan audit.',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? 'Lensa kritis: setelah wafatnya Umar II tahun 720 (~2,5 tahun memerintah), para penerus kerap menghidupkan kembali mukus dan menghadapi paceklik.'
            : 'Lensa kronik: geser linimasa (717–720) untuk menelusuri alur dari pembenahan fiskal menuju narasi pemerataan sosial.',
      },
    },
    interaction: {
      year: { label: 'Linimasa pemerintahan' },
      viewPerspective: {
        label: 'Lensa sejarah',
        options: { reforms: 'Reformasi dalam kronik', caveats: 'Catatan historiografi' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Dapatkah model pemerataan Umar II direplikasi apa adanya masa kini?',
        positions: [
          { school: 'Sejarawan ekonomi Islam klasik', view: 'Menekankan pemberantasan korupsi, penghapusan bea regresif ({{mukus}}), dan tata kelola {{zakat}} aktif sebagai prinsip yang dapat diterapkan.' },
          { school: 'Sejarawan ekonomi modern', view: 'Mengingatkan bahwa catatan ini berasal dari kekaisaran agraris praindustri bernuansa hagiografis dan cepat berbalik pasca-720.' },
        ],
      },
    ],
    classicalVsModern:
      'Umar II mengelola kekaisaran agraris tanpa bank sentral maupun anggaran parlemen, bertumpu pada dekrit langsung khalifah — yang segera dibatalkan oleh penerusnya Yazid II.',
    verify: {
      'umar-estates': 'Angka kronik mengenai pemangkasan pendapatan pribadi Umar II (sering disebut turun dari ~40.000 dinar menjadi ~200).',
      'convert-tax': 'Jangkauan penerapan regional dan penolakan atas dekrit penghapusan jizya bagi mualaf mawali.',
      'chronicle-surplus': 'Redaksi tepat dan lokasi geografis (Basrah vs Afrika Utara) catatan surplus pada Ibn ‘Abd al-Hakam dan Abu ‘Ubayd.',
      'grain-anecdote': 'Mata rantai periwayatan dan kemunculan belakangan kisah gandum di pegunungan bagi burung.',
    },
    quiz: {
      q1: {
        prompt: 'Bagaimana sejarawan menggolongkan kisah Umar II menebarkan gandum di gunung bagi burung-burung?',
        options: {
          a: 'Sebagai anekdot moral yang terkenal dan bukan statistik ekonomi teraudit',
          b: 'Sebagai audit pertanian bank sentral modern',
          c: 'Sebagai syarat dagang Murabahah',
        },
        explanation: 'Historiografi membedakan dekrit pajak terdokumentasi dari kisah teladan belakangan.',
      },
      q2: {
        prompt: 'Ketidakadilan pajak apa yang menimpa mualaf non-Arab (mawali) hingga dihapus Umar II?',
        options: {
          a: 'Tetap memungut jizya dari mereka setelah mereka memeluk Islam',
          b: 'Membebaskan pedagang dari kuitansi tertulis',
          c: 'Memungut zakat dua kali sebulan',
        },
        explanation: 'Sejumlah gubernur tetap memungut jizya atas mualaf; Umar II memerintahkan kesetaraan pajak.',
      },
      q3: {
        prompt: 'Saat dana zakat tersisa sesudah memenuhi kebutuhan miskin lokal, ke mana Umar II mengarahkannya?',
        options: {
          a: 'Melunasi pengutang, mendukung pernikahan, dan memerdekakan tawanan',
          b: 'Membangun istana mewah di Damaskus',
          c: 'Dipinjamkan dengan bunga tahunan 15%',
        },
        explanation: 'Membebaskan orang berutang dan tawanan termasuk pos penyaluran zakat yang eksplisit.',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: 'Jalur Perdagangan Zaman Keemasan & Kredit',
    oneLine:
      'Antara abad ke-8 dan ke-13, jaringan pedagang Muslim dan lintas agama menghubungkan Spanyol hingga Tiongkok memakai perintah bayar tertulis (sakk, suftaja), kemitraan, dan prasarana wakaf.',
    steps: {
      s1: {
        title: 'Berdagang tanpa mengangkut emas berat',
        explain:
          'Membawa dinar emas dan dirham perak melintasi gurun dan lautan berisiko perampokan serta karam. Pedagang mengandalkan penukar uang ({{sarraf}}) dan perintah pembayaran tertulis.',
        ruleCard: {
          gloss: 'Perintah bayar tertulis & wesel bayar',
          ruling: 'Sah apabila biaya mencerminkan jasa pengiriman atau penukaran valas, bukan bunga utang.',
        },
      },
      s2: {
        title: 'Sakk (leluhur kata “Cheque / Cek”)',
        explain:
          'Sebuah {{sakk}} (jamak: {{sukuk}}) adalah instruksi tertulis untuk membayar sejumlah uang saat ditunjukkan. Pada abad ke-11, pengelana Nasir Khusraw menyaksikan pedagang Basrah bertransaksi dengan kertas alih-alih koin.',
      },
      s3: {
        title: 'Suftaja (wesel lintas kota)',
        explain:
          'Melalui {{suftaja}}, pedagang menyetor dana di satu kota (mis. Kairo) dan mencairkan nilai setaranya di kota lain (mis. Baghdad atau Kordoba) dengan biaya transfer, bukan bunga.',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return 'Perdebatan pengaruh: sejarawan membandingkan qirad/suftaja Islam dengan commenda/wesel Eropa — antara serapan langsung dan perkembangan paralel.';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: 'Kordoba & Fez: Universitas al-Qarawiyyin (berdiri 859) serta rumah sakit, pemandian, dan perpustakaan berdana wakaf.',
              cairo: 'Kairo: al-Azhar (berdiri 970), rumah sakit bimaristan, serta pengadilan Qadi dan Mazalim.',
              baghdad: 'Baghdad & Basrah: Bayt al-Hikma, pembukuan ganda negara (Jarida), dan gerai penukar uang sarraf.',
              east: 'Samarkand & Jalur Sutra: karavanserai (khan) berdana wakaf yang menyediakan penginapan dan keamanan gratis.',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: 'Simpul Kordoba / Maghrib: pelayaran qirad/mudarabah menghubungkan tekstil dan minyak zaitun Andalusia ke Mesir.',
            cairo: 'Simpul Kairo: naskah Geniza Kairo (abad ke-10–13) merekam pedagang Yahudi dan Muslim sama-sama memakai suftaja dan serikat.',
            baghdad: 'Simpul Baghdad / Basrah: riwayat abad ke-10–11 melaporkan lembaga kliring sarraf dan perintah bayar sakk.',
            east: 'Koridor Samarkand / Kanton: kafilah dan perahu dhow mengangkut sutra, porselen, dan instrumen kredit.',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: 'Jaringan lintas iman dalam catatan Geniza Kairo',
        explain:
          'Manuskrip Geniza Kairo memperlihatkan pedagang Yahudi, Muslim, dan Kristen berkolaborasi di kawasan Mediterania memakai {{mudarabah}} bersama, wesel kredit, dan pengadilan dagang.',
      },
      s5: {
        title: 'Jalur dagang dan universitas berbasis Wakaf',
        explain:
          'Alihkan ke lapisan Lembaga: dana abadi {{waqf}} memelihara penginapan kafilah, jembatan, rumah sakit, serta pusat keilmuan utama seperti al-Qarawiyyin (859) dan al-Azhar (970).',
      },
      s6: {
        title: 'Mengapa pertumbuhan kemudian bercabang',
        explain:
          'Sejarawan menyoroti sejumlah faktor di balik divergensi abad ke-13–17: serbuan Mongol 1258, jalur samudra pasca-1498, serta kekakuan {{waqf}} dan bubarnya kemitraan saat wafat yang membatasi korporasi besar abadi.',
      },
    },
    interaction: {
      hub: {
        label: 'Pilih simpul dagang',
        options: {
          cordoba: 'Kordoba & Fez',
          cairo: 'Kairo (Geniza)',
          baghdad: 'Baghdad & Basrah',
          east: 'Samarkand → Timur',
        },
      },
      layer: {
        label: 'Lapisan peta',
        options: {
          instruments: 'Instrumen kredit',
          institutions: 'Waqf & Lembaga',
          debates: 'Debat pengaruh',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Kebolehan Suftaja ketika biaya atau keamanan menguntungkan pemberi dana',
        positions: [
          { school: 'Hanbali (Ibn Taymiyyah) & sebagian Maliki', view: 'Membolehkan {{suftaja}} bila kedua pihak sama-sama menikmati keamanan perjalanan nyata tanpa bunga terselubung.' },
          { school: 'Kehati-hatian Syafi‘i & Hanafi awal', view: 'Khawatir penghematan risiko angkut bagi pemberi pinjaman menyerupai manfaat utang, sehingga lebih memilih penataan sebagai jasa tukar valas.' },
        ],
      },
    ],
    classicalVsModern:
      'Jaringan Zaman Keemasan bertumpu pada reputasi pribadi, nota sakk/suftaja, dan pengadilan agama tanpa perseroan terbatas; negara modern kelak mengadopsi hukum korporasi di samping keuangan syariah.',
    verify: {
      'sakk-sources': 'Kesaksian kronik abad ke-9–11 tentang pemakaian sakk/sukuk dari Irak hingga Asia Timur (termasuk Nasir Khusraw).',
      'suftaja-debate': 'Pembedaan klasik antar mazhab antara suftaja sebagai pinjaman bermaslahat vs jasa penukaran valas.',
      'geniza-records': 'Dokumen dagang Geniza Kairo (abad ke-10–13) yang dikaji S.D. Goitein dan Jessica Goldberg.',
      'waqf-dates': 'Tanggal pendirian serta akta wakaf awal al-Qarawiyyin (859) dan al-Azhar (970).',
      'divergence-theories': 'Perdebatan ilmiah mengenai pengaruh qirad/suftaja di Eropa dan sebab divergensi pasca-1500.',
    },
    quiz: {
      q1: {
        prompt: 'Bagaimana Suftaja secara historis membantu pedagang jarak jauh?',
        options: {
          a: 'Memungkinkan penyetoran dana di satu kota dan penarikan setaranya di kota lain tanpa mengangkut logam berat',
          b: 'Menjamin bunga majemuk 20% atas cadangan emas',
          c: 'Membebaskan barang dari semua pemeriksaan mutu',
        },
        explanation: 'Suftaja berfungsi layaknya wesel antarkota yang menekan risiko perampokan.',
      },
      q2: {
        prompt: 'Jembatan bahasa apa yang menghubungkan nota Zaman Keemasan dengan perbankan modern?',
        options: {
          a: 'Kata Arab sakk (perintah bayar tertulis) secara luas dikaitkan dengan asal kata “cheque / check”',
          b: 'Kata hipotek berasal dari mudarabah',
          c: 'Kata inflasi berasal dari waqf',
        },
        explanation: 'Istilah sakk diserap ke kosakata niaga Eropa abad pertengahan untuk menyebut cek.',
      },
      q3: {
        prompt: 'Kendala kelembagaan apa yang disorot ekonom seperti Timur Kuran memperlambat pertumbuhan korporasi besar belakangan?',
        options: {
          a: 'Kemitraan bubar ketika salah satu mitra wafat dan akta wakaf kaku mengalokasikan ulang modal',
          b: 'Hukum Islam melarang kontrak tertulis dan pembukuan',
          c: 'Hak milik pribadi dilarang bagi pedagang',
        },
        explanation: 'Meski hak milik pribadi kuat, pembubaran otomatis saat kematian menghambat akumulasi korporasi lintas generasi.',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: 'Muhtasib: Pengawas Pasar Klasik',
    oneLine:
      'Berdasarkan doktrin hisba, muhtasib berpatroli di pasar untuk memeriksa timbangan, menindak penimbunan dan pemalsuan makanan, serta menjaga keselamatan publik berdampingan dengan pengadilan qadi.',
    steps: {
      s1: {
        title: 'Pengawasan proaktif di jalan vs menunggu gugatan',
        explain:
          '{{qadi}} (hakim) lazimnya menunggu gugatan resmi masuk. Sebaliknya, {{muhtasib}} menjalankan {{hisba}} — memeriksa pasar secara proaktif terhadap kecurangan, barang berbahaya, dan penyalahgunaan monopoli.',
        ruleCard: {
          gloss: 'Inspektur pasar & penjaga ketertiban umum',
          ruling: 'Lembaga administratif klasik yang memadukan metrologi, higienitas konsumen, dan pengawasan antimonopoli.',
        },
      },
      s2: {
        title: 'Timbangan, takaran, dan keterbukaan cacat barang',
        explain:
          'Pedoman {{hisba}} mewajibkan anak timbangan besi atau kuningan berstempel resmi — bukan batu yang mudah gompal — serta mewajibkan penjual menyingkap cacat tersembunyi.',
      },
      s3: {
        title: 'Penimbunan (Ihtikar) dan pagu harga darurat',
        explain:
          'Fakih klasik mengutamakan pembentukan harga pasar bebas namun melarang {{ihtikar}} (penimbunan spekulatif bahan pokok saat paceklik). Ulama seperti Ibn Taymiyyah membolehkan {{muhtasib}} menetapkan batas harga adil terhadap kartel.',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: 'Timbangan curang: Muhtasib menguji di tempat dengan anak timbangan kuningan standar, menyita timbangan curang, dan memerintahkan ganti rugi segera.',
              q: 'Pengadilan Qadi: mengadili tuntutan ganti rugi perdata bersengketa yang memerlukan pemeriksaan saksi resmi.',
            },
            hoarding: {
              m: 'Penimbunan pangan (Ihtikar): saat paceklik, Muhtasib mewajibkan penjualan stok pada harga wajar dengan mengganti harga pokoknya.',
              q: 'Pengadilan Qadi: memutus sengketa kepemilikan rumit atau wanprestasi kontrak antarpedagang.',
            },
            adulteration: {
              m: 'Susu dioplos / obat palsu: inspeksi mendadak memusnahkan barang tercemar dan melarang pelanggar berulang berjualan.',
              q: 'Pengadilan Qadi: memeriksa gugatan kompensasi resmi apabila barang berbahaya mencederai pembeli.',
            },
            'unsafe-building': {
              m: 'Dinding miring rawan roboh / gang tersumbat: Muhtasib memerintahkan penyanggaan atau penyingkiran bahaya publik seketika.',
              q: 'Pengadilan Qadi: memutuskan batas lahan bertetangga serta tanggung jawab perdata bila terjadi keruntuhan.',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: 'Kesehatan masyarakat dan keselamatan jalan',
        explain:
          'Uji pengaduan di bawah ini: panduan {{hisba}} mencakup kebersihan pembuat roti, kelayakan peracik obat, penutupan makanan, hingga perbaikan tembok yang menjorok membahayakan gang sempit.',
      },
      s5: {
        title: 'Batas wewenang Muhtasib dan awal kewenangan Qadi & Mazalim',
        explain:
          '{{muhtasib}} menangani pelanggaran nyata yang tak terbantahkan — bukan perkara pembuktian rumit atau penyalahgunaan pejabat tinggi. Fakta bersengketa ditangani {{qadi}}, sedangkan aduan terhadap pejabat negara dibawa ke pengadilan {{mazalim}}.',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? 'Forum Qadi dipilih: persidangan resmi dengan beban pembuktian pada penggugat dan sumpah tergugat; doktrin klasik menolak pengakuan di bawah paksaan.'
            : 'Forum Muhtasib dipilih: penindakan cepat dan proaktif atas pelanggaran pasar yang jelas maupun bahaya keselamatan publik.',
      },
    },
    interaction: {
      complaint: {
        label: 'Pengaduan pasar',
        options: {
          'short-weight': 'Timbangan kurang takaran',
          hoarding: 'Penimbunan gandum (Ihtikar)',
          adulteration: 'Makanan tercemar / dioplos',
          'unsafe-building': 'Dinding menjorok berbahaya',
        },
      },
      forum: {
        label: 'Forum berwenang',
        options: { muhtasib: 'Muhtasib (Hisba)', qadi: 'Pengadilan Qadi' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Kapan otoritas boleh menetapkan pengendalian harga (Tas‘ir)?',
        positions: [
          { school: 'Kehati-hatian Syafi‘i & mayoritas awal', view: 'Menolak pematokan harga dalam pasar kompetitif, merujuk penolakan Nabi mematok harga gandum di Madinah.' },
          { school: 'Hanbali (Ibn Taymiyyah / Ibn al-Qayyim) & keadilan Maliki', view: 'Membolehkan bahkan mewajibkan {{muhtasib}} menetapkan pagu harga adil saat terjadi monopoli atau kelangkaan rekayasa.' },
        ],
      },
    ],
    classicalVsModern:
      'Muhtasib menghimpun peran yang kini terbagi antara pengawas pangan-obat, badan metrologi, komisi persaingan usaha, dan perlindungan konsumen. Negara modern membagi tugas ini ke kementerian dan lembaga undang-undang.',
    verify: {
      'hisba-manuals': 'Protokol inspeksi per profesi dalam risalah hisba abad pertengahan (al-Shayzari, Ibn al-Ukhuwwa, al-Mawardi).',
      'tasir-debate': 'Nuansa perbedaan Hanafi, Maliki, Syafi‘i, dan Hanbali tentang pengendalian harga darurat (tas‘ir).',
    },
    quiz: {
      q1: {
        prompt: 'Bagaimana kewenangan Muhtasib berbeda dari Qadi?',
        options: {
          a: 'Muhtasib berpatroli proaktif menindak pelanggaran nyata, sedangkan Qadi mengadili gugatan resmi yang disengketakan',
          b: 'Muhtasib hanya mengadili perjanjian perang internasional',
          c: 'Qadi menimbang roti di lapak setiap pagi',
        },
        explanation: 'Hisba meliputi pengawasan proaktif pelanggaran kasatmata; Qadi memutus perkara sengketa.',
      },
      q2: {
        prompt: 'Apa yang dimaksud dengan Ihtikar dalam hukum niaga klasik?',
        options: {
          a: 'Menimbun bahan pokok saat paceklik untuk mendongkrak harga secara artifisial',
          b: 'Mengecap anak timbangan kuningan bersertifikat',
          c: 'Menulis kontrak dagang jarak jauh',
        },
        explanation: 'Ihtikar (penimbunan spekulatif kebutuhan pokok) dilarang dan dapat dipaksa dijual.',
      },
      q3: {
        prompt: 'Ke mana warga mengadukan gubernur atau pemungut pajak yang sewenang-wenang?',
        options: { a: 'Mazalim (Pengadilan Pengaduan Administrasi)', b: 'Serikat pedagang rempah lokal', c: 'Lembaga asuransi swasta' },
        explanation: 'Pengadilan Mazalim mengadili keluhan administratif terhadap pejabat negara.',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: 'Papan Perbandingan Tujuh Ranah Negara',
    oneLine:
      'Membandingkan fikih syariah klasik dengan hukum sipil dan common law modern di tujuh ranah kenegaraan menyingkap perbedaan pendekatan — tanpa adanya satu konstitusi syariah universal.',
    steps: {
      s1: {
        title: 'Tidak ada satu “Kitab Hukum Syariah” universal',
        explain:
          'Secara historis, {{sharia}} bukanlah konstitusi tunggal buatan parlemen. Ahli hukum independen merumuskan {{fiqh}}, dengan hanya kodifikasi parsial di era belakangan (seperti {{majalla}} 1877, Fatawa Alamgiri, atau {{aaoifi}}).',
        ruleCard: {
          gloss: 'Kebijakan tata kelola dalam batas hukum',
          ruling: 'Teori klasik menyeimbangkan batas nas dengan kebijakan administratif; tidak ada satu kitab hukum global tunggal.',
        },
      },
      s2: {
        title: 'Ruang 1 & 2: Kedaulatan dan Metodologi Hukum',
        explain:
          'Dalam doktrin klasik (mis. al-Mawardi), legitimasi bertumpu pada {{bayah}} serta kepatuhan pada hukum yang digali ulama lewat {{usul-al-fiqh}} dan {{maqasid}}. Negara modern menempatkan kedaulatan di parlemen dan mahkamah konstitusi.',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: 'Syariah Klasik: penguasa terikat hukum rumusan ulama; bay‘ah bersyarat; siyasah syar‘iyyah untuk aturan administratif.',
              modern: 'Negara Modern: konstitusi tertulis, parlemen terpilih, uji konstitusionalitas oleh mahkamah tinggi.',
            },
            methodology: {
              sharia: 'Syariah Klasik: Al-Qur’an, Sunnah, Ijmak, Qiyas, dan kaidah Qawa‘id (“kesulitan mendatangkan kemudahan”).',
              modern: 'Negara Modern: penafsiran undang-undang, amandemen legislatif, serta preseden hakim (common law) atau kodifikasi sipil.',
            },
            commercial: {
              sharia: 'Komersial: kebebasan akad bebas riba, gharar, dan maysir; kemitraan (mudarabah/musharakah), salam, istisna’, dan waqf.',
              modern: 'Komersial: kebebasan kontrak statuta, badan hukum perseroan, tanggung jawab terbatas, dan kredit berbunga.',
            },
            criminal: {
              sharia: 'Pidana: Hudud (standar bukti sangat ketat, gugur bila ada keraguan shubhah), Qisas/Diyya (pilihan kompensasi/pemaafan keluarga), Ta‘zir.',
              modern: 'Pidana: delik dituntut jaksa negara; persidangan hakim atau juri; pidana penjara sebagai hukuman utama.',
            },
            family: {
              sharia: 'Keluarga: nikah kontraktual, mahr milik istri, pemisahan harta, kewajiban nafaqah suami, porsi waris tetap (mirath).',
              modern: 'Keluarga: rezim harta bersama atau pembagian adil, nafkah putusan pengadilan, kebebasan wasiat luas.',
            },
            international: {
              sharia: 'Internasional (Siyar, mis. al-Shaybani): kesucian perjanjian, kekebalan utusan, perlindungan nonkombatan.',
              modern: 'Internasional: Piagam PBB, Konvensi Jenewa, perjanjian bilateral, dan mahkamah keadilan internasional.',
            },
            finance: {
              sharia: 'Keuangan: berbagi risiko berbasis aset riil, tanpa perdagangan utang murni; perbankan syariah teregulasi (AAOIFI/IFSB).',
              modern: 'Keuangan: mata uang fiat, cadangan fraksional, suku bunga acuan bank sentral, obligasi, dan pasar derivatif.',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: 'Ruang 3 & 7: Perdagangan, Korporasi, dan Keuangan',
        explain:
          '{{fiqh}} klasik melarang {{riba}} serta {{gharar}}, bertumpu pada kemitraan pribadi dan {{waqf}} alih-alih perseroan abadi berliabilitas terbatas. Sistem modern dibangun di atas uang fiat dan badan hukum korporat.',
      },
      s4: {
        title: 'Ruang 4: Kategori Pidana dan Ambang Pembuktian Tinggi',
        explain:
          'Hukum pidana klasik membedakan {{hudud}} (hukuman tetap yang gugur oleh keraguan sekecil apa pun, {{shubhah}}), {{qisas}}/{{diyya}} (pilihan keluarga atas ganti rugi, pemaafan, atau balasan setimpal), dan {{tazir}} (diskresioner). Mayoritas negara modern tidak menerapkan hudud klasik.',
      },
      s5: {
        title: 'Ruang 5: Akad Keluarga dan Pemisahan Harta',
        explain:
          'Hukum keluarga klasik memandang {{nikah}} sebagai akad yang menjaga keterpisahan harta sambil mewajibkan {{mahr}} serta {{nafaqah}} atas suami, dengan pembagian {{mirath}} yang tetap. Kitab sekuler sering mengutamakan harta bersama dan kebebasan berwasiat.',
      },
      s6: {
        title: 'Ruang 6: Hukum Internasional (Siyar) & Acara Peradilan',
        explain:
          '{{siyar}} klasik (al-Shaybani, abad ke-8) menata perjanjian, utusan, dan nonkombatan; pengadilan {{qadi}} membebankan bukti pada penggugat, menolak pengakuan paksa, dan memutus tanpa juri.',
      },
      s7: {
        title: 'Simulasikan perkara di kedua sistem',
        explain:
          'Pilih sengketa kontrak, tuduhan pencurian, atau warisan pada simulator untuk membandingkan prosedur {{fiqh}} klasik vs pengadilan modern selangkah demi selangkah.',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': 'Sengketa kontrak: Qadi klasik meneliti kerelaan bebas, kejelasan objek/harga (bebas gharar/riba), bukti penggugat, dan sumpah tergugat. Pengadilan modern menilai sahnya kontrak dan ganti rugi.',
            'theft-case': 'Perkara pencurian: doktrin klasik hanya menjatuhkan hadd bila batas nilai dan penjagaan ketat terbukti tanpa keraguan (shubhah: kemiskinan atau darurat berujung ta‘zir/ganti rugi); hukum pidana modern menuntutnya sebagai kejahatan negara dengan pidana penjara.',
            'inheritance-case': 'Pembagian waris: fara’id mengunci 2/3+ harta bersih dengan pecahan hukum (wasiyyah ≤ 1/3 bagi non-ahli waris). Hukum sipil/common law modern umumnya mengikuti surat wasiat dengan batas hak paksa keluarga tertentu.',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: 'Pilih ranah negara',
        options: {
          constitution: '1. Konstitusi & Pemerintahan',
          methodology: '2. Metodologi & Kaidah',
          commercial: '3. Niaga & Akad',
          criminal: '4. Pidana & Acara',
          family: '5. Keluarga & Waris',
          international: '6. Internasional (Siyar)',
          finance: '7. Keuangan & Uang',
        },
      },
      side: {
        label: 'Sisi papan perbandingan',
        options: {
          both: 'Berdampingan',
          sharia: 'Syariah Klasik',
          modern: 'Sipil / Common Law Modern',
        },
      },
      casePreset: {
        label: 'Simulator perkara',
        options: {
          'contract-dispute': 'Kasus: Sengketa kontrak',
          'theft-case': 'Kasus: Tuduhan pencurian',
          'inheritance-case': 'Kasus: Pembagian warisan',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Batas kewenangan legislatif administratif penguasa (Siyasah Shar‘iyyah)',
        positions: [
          { school: 'Al-Mawardi & ahli konstitusi klasik', view: 'Mempertahankan supremasi doktrinal ulama independen, sementara penguasa memerintah dalam batas wahyu melalui {{bayah}} dan {{mazalim}}.' },
          { school: 'Ibn Taymiyyah & Ibn Qayyim (Siyasah pragmatis)', view: 'Memberi ruang kebijakan administratif, pembuktian, dan {{tazir}} yang lebih luas bila kemaslahatan umum ({{maslahah}}) nyata menuntutnya.' },
          { school: 'Negara-bangsa terkodifikasi modern', view: 'Memusatkan legislasi di parlemen atau dekrit kerajaan, mengubah bagian-bagian {{fiqh}} menjadi undang-undang negara yang seragam.' },
        ],
      },
    ],
    classicalVsModern:
      'Pergeseran struktural terbesar bersifat kelembagaan: dahulu ulama independen merumuskan doktrin di luar parlemen, sedangkan negara modern — baik sekuler maupun Islam — memonopoli kodifikasi, kepolisian, dan pemasyarakatan.',
    verify: {
      'no-universal-code': 'Cakupan dan tahun kodifikasi parsial bersejarah (Majalla 1877, Fatawa Alamgiri abad ke-17, AAOIFI 1991+, kitab hukum Saudi 2022–2023).',
      'majalla-articles': 'Jumlah pasal persis dalam Majalla Utsmaniyah (lazim dikutip 1.851 pasal).',
      'hudud-variation': 'Penerapan vs ketidakberlakuan nyata hukuman hudud klasik di negara-negara mayoritas Muslim saat ini.',
      'diyya-reference': 'Ukuran klasik kompensasi diyya (mis. standar 100 unta) beserta padanan nominal hukum modern.',
    },
    quiz: {
      q1: {
        prompt: 'Apakah terdapat satu konstitusi tunggal “Syariah” terkodifikasi universal yang mengatur seluruh negara Muslim?',
        options: {
          a: 'Tidak — syariah berfungsi sebagai tradisi fikih majemuk, dengan hanya kodifikasi parsial atau nasional',
          b: 'Ya — satu kitab parlemen seragam mengatur tiap negara sejak tahun 700 M',
          c: 'Ya — AAOIFI menyusun semua kitab hukum pidana dunia',
        },
        explanation: 'Kodifikasi parsial memang ada (Majalla 1877, undang-undang nasional), namun tidak ada satu kitab universal.',
      },
      q2: {
        prompt: 'Dalam hukum pidana Islam klasik, apa peran Shubhah (keraguan hukum atau fakta)?',
        options: {
          a: 'Adanya keraguan hukum atau fakta menggugurkan penerapan hukuman tetap hudud',
          b: 'Keraguan otomatis menggandakan hukuman penjara',
          c: 'Keraguan memindahkan warisan ke kas negara',
        },
        explanation: 'Kaidah klasik memerintahkan hakim menghindari hukuman hudud apabila ada keraguan.',
      },
      q3: {
        prompt: 'Bagaimana hukum klasik memperlakukan pembunuhan (Qisas/Diyya) secara berbeda dari hukum pidana sekuler modern?',
        options: {
          a: 'Memperlakukannya terutama sebagai hak perdata keluarga korban (kompensasi, pemaafan, atau balasan setara), bukan semata penuntutan negara',
          b: 'Hanya mengandalkan 12 juri warga sipil',
          c: 'Menghapus segala bentuk kompensasi finansial',
        },
        explanation: 'Qisas dan Diyya memberi ahli waris korban wewenang sentral untuk memaafkan atau menerima ganti rugi.',
      },
    },
  },

  'm6-2-country-lens': {
    title: 'Lensa Negara: Cara Negara Modern Memadukan Sistem',
    oneLine:
      'Negara kontemporer tidak menyalin syariah klasik secara utuh; mereka menempatkan hukum keluarga, niaga/keuangan, dan pidana pada titik berbeda antara kodifikasi agama dan hukum sekuler.',
    steps: {
      s1: {
        title: 'Mengapa satu label tunggal (“syariah” vs “sekuler”) menyesatkan',
        explain:
          'Label umum menyembunyikan pembagian antarbidang. Negara sekuler bisa menjadi pusat pasar {{sukuk}} dunia, sementara negara lain memadukan kitab perdata Eropa dengan pengadilan keluarga berbasis {{fiqh}} terkodifikasi.',
        ruleCard: {
          gloss: 'Adaptasi negara bidang demi bidang',
          ruling: 'Negara modern sangat bervariasi antara hukum keluarga, keuangan, dan hukum pidana.',
        },
      },
      s2: {
        title: 'Pusat keuangan ganda vs kitab dagang statuta',
        explain:
          'Malaysia, Bahrain, UEA, dan Arab Saudi mengatur perbankan syariah berdampingan dengan bank konvensional, sedangkan London mengembangkan pusat {{sukuk}} di bawah hukum dagang Inggris.',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: 'Malaysia: sistem ganda — hukum perdata, dagang, dan pidana federal (common law) berdampingan dengan pengadilan keluarga Syariah negara bagian serta Dewan Penasihat Syariah pusat di Bank Negara.',
            'saudi-arabia': 'Arab Saudi: kerangka syariah luas dipadu dekrit kerajaan dan kitab 2022–2023 untuk Transaksi Perdata serta Status Personal; memiliki sektor perbankan ganda besar.',
            egypt: 'Mesir: kitab hukum perdata dan pidana terinspirasi Prancis dipadukan dengan hukum status personal Muslim/Kristen terkodifikasi untuk keluarga dan waris, serta bank syariah berizin.',
            turkey: 'Turki: kitab perdata, keluarga, dan pidana sekuler sejak 1920-an, sambil mengizinkan “Bank Partisipasi” teregulasi yang beroperasi dengan akad syariah.',
            'uk-finance': 'Inggris: common law sekuler untuk pidana, perdata, dan keluarga, namun memberi kesetaraan pajak bagi sukuk/bank syariah serta arbitrase keagamaan sukarela yang diawasi.',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: 'Hukum status personal (keluarga) paling sering dipertahankan',
        explain:
          'Di banyak negara mayoritas Muslim (Mesir, Yordania, Maroko, Malaysia, Indonesia), hukum dagang dan pidana mengikuti model sipil atau common law, sedangkan {{nikah}}, perceraian, dan {{mirath}} berada di bawah hukum status personal terkodifikasi.',
      },
      s4: {
        title: 'Hukum pidana menunjukkan keragaman terbesar',
        explain:
          'Sebagian besar negara mayoritas Muslim memberlakukan kitab hukum pidana sekuler alih-alih {{hudud}} atau {{qisas}} klasik; hanya segelintir negara yang memasukkan ketentuan pidana keagamaan terkodifikasi.',
      },
      s5: {
        title: 'Negara-bangsa menggeser sumber pembuat hukum',
        explain:
          'Bandingkan lima profil negara: baik sekuler maupun merujuk syariah, negara modern membuat hukum lewat parlemen dan kementerian — berbeda dari era klasik para ahli hukum {{madhhab}} independen.',
      },
    },
    interaction: {
      country: {
        label: 'Profil negara',
        options: {
          malaysia: 'Malaysia (Sistem Ganda)',
          'saudi-arabia': 'Arab Saudi (Syariah + Kodifikasi)',
          egypt: 'Mesir (Sipil + Status Personal)',
          turkey: 'Turki (Sekuler + Bank Partisipasi)',
          'uk-finance': 'Inggris (Sekuler + Pusat Keuangan Syariah)',
        },
      },
      focusDomain: {
        label: 'Fokus ranah',
        options: {
          all: 'Semua 3 ranah',
          finance: 'Fokus Keuangan',
          family: 'Fokus Keluarga',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Bagaimana menyelaraskan keuangan Islam dengan hukum nasional',
        positions: [
          { school: 'Model statuta terpusat (mis. Malaysia)', view: 'Menempatkan satu Dewan Syariah nasional tunggal di bank sentral agar seluruh bank dan pengadilan mengikuti satu doktrin.' },
          { school: 'Model standar pasar / dewan ganda (Teluk & Inggris)', view: 'Mengacu pada {{aaoifi}} atau dewan syariah masing-masing bank di bawah hukum dagang lokal maupun hukum Inggris.' },
        ],
      },
    ],
    classicalVsModern:
      'Sebelum era modern, otoritas hukum terbagi antara ulama independen dan pengadilan mazalim/siyasah penguasa. Pada abad ke-19–20 negara-bangsa menyerap hukum ke dalam kodifikasi nasional yang sangat beragam.',
    verify: {
      'uk-malaysia-hubs': 'Kerangka perpajakan Inggris bagi keuangan Islam dan batas yurisdiksi ganda Syariah/Sipil di Malaysia.',
      'personal-status-codes': 'Pembaruan terkini undang-undang status personal dan transaksi sipil di Mesir, Maroko, dan Arab Saudi (2022–2024).',
      'criminal-classification': 'Pembagian yurisdiksi hukum pidana Syariah vs nasional di Malaysia, Arab Saudi, Mesir, dan Turki.',
    },
    quiz: {
      q1: {
        prompt: 'Ranah hukum mana yang paling umum tetap diatur ketentuan keagamaan terkodifikasi di negara campuran seperti Mesir atau Malaysia?',
        options: {
          a: 'Hukum keluarga dan kewarisan (pernikahan, perceraian, mirath)',
          b: 'Traktat kepabeanan dan penerbangan',
          c: 'Peraturan lalu lintas jalan raya',
        },
        explanation: 'Hukum status personal lazim tetap dikodifikasikan dari hukum agama meski hukum dagangnya bercorak Eropa.',
      },
      q2: {
        prompt: 'Bagaimana negara sekuler seperti Turki atau Inggris memperlakukan keuangan syariah?',
        options: {
          a: 'Mempertahankan hukum negara sekuler sambil mengizinkan bank partisipasi atau sukuk patuh syariah dalam hukum niaga',
          b: 'Mengganti pengadilan pidananya dengan pengadilan qadi klasik',
          c: 'Melarang penerbitan sukuk secara hukum',
        },
        explanation: 'Kerangka komersial sekuler menampung akad syariah tanpa mengubah sistem hukum negara secara umum.',
      },
      q3: {
        prompt: 'Pergeseran struktural utama apa yang membedakan negara modern perujuk syariah dari fikih Abbasiyah klasik?',
        options: {
          a: 'Parlemen dan negara terpusat kini mengkodifikasikan aturan menjadi undang-undang nasional alih-alih menyerahkannya pada ulama independen',
          b: 'Negara modern menghapus semua hukum tertulis',
          c: 'Ahli hukum independen kini mengesahkan semua anggaran pajak negara',
        },
        explanation: 'Kodifikasi negara mengalihkan kewenangan normatif dari ulama terdesentralisasi ke lembaga negara.',
      },
    },
  },
};
