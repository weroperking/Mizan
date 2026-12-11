import type { LessonTranslation } from '../types';

export const ID_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: 'Usul al-Fiqh: Cara Para Ahli Hukum Menalar',
    oneLine:
      'Ketika persoalan baru muncul, para ahli hukum menyaringnya melalui hierarki bertingkat: teks sumber utama, konsensus, analogi, serta perangkat metodologis sekunder tiap mazhab.',
    steps: {
      s1: {
        title: 'Pertanyaan baru masuk ke dalam saringan',
        explain:
          'Masyarakat terus menciptakan akad dan instrumen baru. Para ahli hukum menggunakan {{usul-al-fiqh}} — metodologi penalaran hukum yang terstruktur — untuk menganalisis kasus baru secara konsisten.',
        ruleCard: {
          gloss: 'Akar dan metodologi hukum Islam',
          ruling: 'Menyediakan kaidah disiplin untuk beralih dari teks sumber utama menuju pandangan hukum.',
        },
      },
      s2: {
        title: 'Langkah 1: Memeriksa Al-Qur’an',
        explain:
          'Ahli hukum terlebih dahulu memeriksa apakah {{quran}} memuat perintah tegas, larangan, atau prinsip umum — seperti menunaikan akad atau menghindari {{riba}}.',
      },
      s3: {
        title: 'Langkah 2: Memeriksa Sunnah',
        explain:
          'Selanjutnya ia meninjau {{sunnah}} — perkataan dan praktik Nabi Muhammad yang diriwayatkan — untuk melihat bagaimana prinsip umum diterapkan dalam kasus nyata.',
      },
      s4: {
        title: 'Langkah 3: Memeriksa konsensus (Ijmak)',
        explain:
          'Jika teks tidak membahas kasus persis tersebut, para ahli hukum meneliti {{ijma}} — kesepakatan ulama historis yang diakui mengikat.',
      },
      s5: {
        title: 'Langkah 4: Penalaran analogi (Qiyas)',
        explain:
          'Untuk situasi yang benar-benar baru, ahli hukum menerapkan {{qiyas}}: mengidentifikasi sebab hukum inti (‘illa) dari ketentuan yang mapan lalu memperluasnya melalui analogi.',
        ruleCard: {
          gloss: 'Penalaran analogi berdasarkan sebab hukum bersama',
          ruling: 'Diterima oleh mazhab-mazhab Sunni utama; mazhab Ja‘fari memberi porsi lebih besar pada akal (‘aql).',
        },
      },
      s6: {
        title: 'Perangkat sekunder yang berbobot beda antar mazhab',
        explain:
          'Saat analogi terasa terlalu kaku atau tidak menyinggungnya, mazhab memakai {{istihsan}} (keadilan), {{maslahah-mursalah}} (kemaslahatan umum), {{urf}} (kebiasaan), atau {{sadd-al-dharai}} (menutup jalan menuju kerusakan).',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: 'Pertanyaan: “Bagaimana ahli hukum menilai dompet digital?” — Umumnya dianalogikan (qiyas) dengan penitipan uang / wakalah serta kebiasaan dagang (‘urf).',
            company: 'Pertanyaan: “Apakah perusahaan merupakan badan hukum terpisah?” — Secara klasik serikat melekat pada orang; ulama modern mengaitkan tanggung jawab terbatas dengan waqf atau bayt al-mal melalui maslahah.',
            mortgage: 'Pertanyaan: “Bagaimana pembiayaan rumah sewa-beli ditinjau?” — Diperiksa dari sisi riba, gharar, waktu peralihan kepemilikan, dan ada tidaknya pinjaman terselubung.',
          };
          const sMap: Record<string, string> = {
            hanafi: 'Pendekatan Hanafi menonjolkan istihsan (preferensi keadilan) dan adat perdagangan (‘urf).',
            maliki: 'Pendekatan Maliki menekankan maslahah mursalah (kemaslahatan publik), sadd al-dhara’i’, dan praktik Madinah.',
            shafii: 'Pendekatan Syafi‘i berpegang teguh pada qiyas yang ketat dan rantai teks eksplisit ala al-Risalah.',
            hanbali: 'Pendekatan Hanbali mengutamakan riwayat teks sembari mengakui kebebasan berkontrak yang luas dan maslahah.',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: 'Pertanyaan uji',
        options: {
          wallet: 'Apakah dompet digital itu uang?',
          company: 'Apakah perusahaan badan hukum terpisah?',
          mortgage: 'Bagaimana pembiayaan sewa-beli rumah dinilai?',
        },
      },
      school: {
        label: 'Sudut pandang mazhab',
        options: { hanafi: 'Hanafi', maliki: 'Maliki', shafii: 'Syafi‘i', hanbali: 'Hanbali' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Perangkat sekunder di luar empat sumber utama',
        positions: [
          { school: 'Hanafi', view: 'Menggunakan {{istihsan}} (memilih kaidah yang lebih adil daripada analogi kaku) dan memberi bobot besar pada {{urf}} komersial.' },
          { school: 'Maliki', view: 'Menekankan {{maslahah-mursalah}}, {{sadd-al-dharai}}, dan {{amal-ahl-al-madina}}.' },
          { school: 'Syafi‘i', view: 'Menolak istihsan karena dinilai terlalu subjektif; mengutamakan {{qiyas}} ketat dan {{istishab}} (praduga keberlanjutan hukum).' },
          { school: 'Hanbali', view: 'Memprioritaskan riwayat teks namun mengakui kebebasan akad yang luas selama tidak ada larangan tegas.' },
        ],
      },
    ],
    classicalVsModern:
      'Di era klasik, para ahli hukum bekerja secara individu menelusuri saringan empat tahap ini dan menerbitkan fatwa. Kini, dewan kolektif seperti Akademi Fikih Islam OKI dan AAOIFI menghimpun ulama dan ekonom untuk menerapkan langkah yang sama pada keuangan serta teknologi modern.',
    verify: {
      'school-tools': 'Nuansa perbedaan di dalam tiap mazhab mengenai batas persis penerapan istihsan dan maslahah mursalah.',
    },
    quiz: {
      q1: {
        prompt: 'Dalam Usul al-Fiqh Sunni klasik, bagaimana urutan dasar empat sumber utamanya?',
        options: {
          a: 'Qiyas → Ijmak → Sunnah → Al-Qur’an',
          b: 'Al-Qur’an → Sunnah → Ijmak → Qiyas',
          c: 'Adat → Hukum negara → Al-Qur’an → Qiyas',
        },
        explanation: 'Ahli hukum memeriksa Al-Qur’an dahulu, lalu Sunnah, kemudian konsensus ulama (Ijmak), dan terakhir analogi (Qiyas).',
      },
      q2: {
        prompt: 'Perangkat mana yang paling lekat dengan mazhab Hanafi untuk memilih solusi yang lebih adil daripada analogi kaku?',
        options: { a: 'Istihsan', b: 'Sakk', c: 'Hawala' },
        explanation: 'Istihsan (preferensi hukum) memungkinkan penyimpangan dari analogi lahiriah ketika keadilan atau dalil lebih kuat menuntutnya.',
      },
      q3: {
        prompt: 'Apa arti “maslahah mursalah”?',
        options: {
          a: 'Hukuman tetap dalam hukum pidana',
          b: 'Kemaslahatan publik yang tidak diperintahkan ataupun dilarang secara khusus oleh satu teks tertentu',
          c: 'Salah satu jenis kontrak sewa tanah pertanian',
        },
        explanation: 'Maslahah mursalah merujuk pada kepentingan umum yang tidak diatur teks khusus dan sangat menonjol dalam fikih Maliki.',
      },
    },
  },

  'm0-3-maqasid': {
    title: 'Maqasid al-Shariah: Lima Tujuan Utama',
    oneLine:
      'Ulama klasik seperti al-Ghazali dan al-Shatibi menjelaskan bahwa aturan hukum bertujuan menjaga lima kebutuhan pokok universal dalam tiga tingkat prioritas.',
    steps: {
      s1: {
        title: 'Mengapa melihat tujuan, bukan sekadar aturan teknis?',
        explain:
          'Al-Ghazali dan kemudian al-Shatibi menyusun {{maqasid}} — tujuan luhur syariat — yang menunjukkan bahwa hukum bertujuan melindungi kesejahteraan manusia dan mencegah mudarat.',
        ruleCard: {
          gloss: 'Tujuan luhur dan hikmah hukum',
          ruling: 'Setiap aturan hukum yang sah melayani perlindungan maslahat manusia dan pencegahan mudarat.',
        },
      },
      s2: {
        title: 'Menjaga keyakinan (Din) dan jiwa (Nafs)',
        explain:
          'Lingkaran terdalam menjaga kebebasan beragama (Din) dan nyawa manusia (Nafs) — itulah sebabnya keadaan darurat ({{daruriyyat}}) mengesampingkan larangan sekunder demi menyelamatkan nyawa.',
      },
      s3: {
        title: 'Menjaga akal (Aql)',
        explain:
          'Lingkaran ketiga melindungi nalar dan kejernihan berpikir manusia (Aql), yang melandasi larangan zat memabukkan serta dorongan pada ilmu pengetahuan dan pembuktian yang cermat.',
      },
      s4: {
        title: 'Menjaga keluarga (Nasl) dan harta (Mal)',
        explain:
          'Lingkaran luar menjaga keturunan dan keluarga (Nasl) melalui akad yang jelas serta hak kepemilikan harta (Mal) melalui perdagangan adil, {{zakat}}, dan larangan pencurian maupun {{riba}}.',
        ruleCard: {
          gloss: 'Lima kebutuhan primer yang tak terpisahkan',
          ruling: 'Kebijakan yang merusak salah satu dari lima asas ini bertentangan dengan tujuan hukum.',
        },
      },
      s5: {
        title: 'Tiga tingkat prioritas dan kaidah fikih',
        explain:
          'Ulama membedakan kebutuhan primer ({{daruriyyat}}), kebutuhan sekunder ({{hajiyyat}}, meringankan kesulitan), dan pelengkap ({{tahsiniyyat}}). Pemikir modern seperti Ibn ‘Ashur menambahkan keadilan dan kebebasan.',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: 'Primer (Daruriyyat): aturan bertahan hidup — larangan pembunuhan, perlindungan harta pokok, pelestarian nyawa.',
            hajiyyat: 'Sekunder (Hajiyyat): aturan yang meringankan kesulitan — seperti jual beli pesanan Salam atau keringanan safar.',
            tahsiniyyat: 'Pelengkap (Tahsiniyyat): etika dan keutamaan — tata krama niaga, pasar yang bersih, menjauhi pemborosan.',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': 'Larangan riba',
            'nikah-contract': 'Akad nikah & nasab',
            'ban-intoxicants': 'Menjaga kejernihan akal',
            'emergency-food': 'Makanan terlarang saat darurat hidup',
          };
          const targetLabels: Record<string, string> = {
            nafs: 'Jiwa (Nafs)',
            aql: 'Akal (Aql)',
            nasl: 'Keluarga (Nasl)',
            mal: 'Harta (Mal)',
          };
          const placements = (i.assign ?? {}) as Record<string, string>;
          const feedback = Object.entries(placements).map(([card, target]) => {
            const expected: Record<string, string> = {
              'ban-riba': 'mal',
              'nikah-contract': 'nasl',
              'ban-intoxicants': 'aql',
              'emergency-food': 'nafs',
            };
            const cardName = itemLabels[card] ?? card;
            const tName = targetLabels[target] ?? target;
            const expName = targetLabels[expected[card]] ?? expected[card];
            return expected[card] === target
              ? `${cardName}: cocok dengan ${tName}!`
              : `${cardName}: diletakkan di ${tName} (terutama terkait dengan ${expName}).`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' Seret kartu aturan ke cincin untuk menguji kecocokannya.'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: 'Tingkat prioritas',
        options: { daruriyyat: 'Primer', hajiyyat: 'Sekunder', tahsiniyyat: 'Pelengkap' },
      },
      assign: {
        label: 'Pasangkan tiap aturan ke cincinnya',
        items: {
          'ban-riba': 'Larangan riba',
          'nikah-contract': 'Nikah & nasab',
          'ban-intoxicants': 'Menjaga akal sehat',
          'emergency-food': 'Pangan darurat penyelamat jiwa',
        },
        targets: {
          nafs: 'Jiwa (Nafs)',
          aql: 'Akal (Aql)',
          nasl: 'Keluarga (Nasl)',
          mal: 'Harta (Mal)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Perluasan Maqasid melampaui lima asas klasik',
        positions: [
          { school: 'Konsensus klasik (al-Ghazali / al-Shatibi)', view: 'Berpusat pada lima perlindungan utama (agama, jiwa, akal, keturunan, harta) yang tersusun dalam {{daruriyyat}}, {{hajiyyat}}, dan {{tahsiniyyat}}.' },
          { school: 'Pemikir Maqasid modern (mis. Ibn ‘Ashur)', view: 'Mengusulkan penambahan eksplisit keadilan sosial, martabat manusia, dan kebebasan ke dalam lima tujuan klasik.' },
        ],
      },
    ],
    classicalVsModern:
      'Secara klasik, Maqasid menjadi kompas penafsiran di samping kaidah fikih (“kemudaratan harus dihilangkan”, “kesulitan mendatangkan kemudahan”). Kini, ulama dalam keuangan Islam dan bioetika merujuknya untuk menilai persoalan kontemporer.',
    verify: {
      'modern-maqasid': 'Klasifikasi rinci keadilan dan kebebasan dalam karya Ibn ‘Ashur dan kajian Maqasid mutakhir.',
    },
    quiz: {
      q1: {
        prompt: 'Dua ulama klasik mana yang paling lekat dengan perumusan kerangka lima Maqasid?',
        options: { a: 'Al-Ghazali dan al-Shatibi', b: 'Al-Maqrizi dan Disraeli', c: 'Ibn Battuta dan Adam Smith' },
        explanation: 'Al-Ghazali (al-Mustasfa) dan al-Shatibi (al-Muwafaqat) mensistematiskan lima asas utama dan tiga tingkatannya.',
      },
      q2: {
        prompt: 'Manakah yang BUKAN termasuk lima asas utama klasik?',
        options: { a: 'Harta (Mal)', b: 'Akal (Aql)', c: 'Monopoli industri' },
        explanation: 'Lima asas klasik adalah agama (din), jiwa (nafs), akal (aql), keluarga/keturunan (nasl), dan harta (mal).',
      },
      q3: {
        prompt: 'Menurut kaidah “kesulitan mendatangkan kemudahan”, tingkat mana yang membolehkan pengesampingan larangan ringan demi menyelamatkan nyawa?',
        options: { a: 'Pelengkap (tahsiniyyat)', b: 'Kebutuhan primer (daruriyyat)', c: 'Tata krama sukarela' },
        explanation: 'Perlindungan nyawa tergolong daruriyyat sehingga mengungguli pembatasan ringan dalam keadaan darurat jiwa.',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba: Pertumbuhan Utang vs Berbagi Risiko',
    oneLine:
      'Hukum Islam klasik melarang bunga yang dijamin atas pinjaman (riba) dan mengarahkan pembiayaan pada perdagangan berbasis aset atau kemitraan berbagi risiko.',
    steps: {
      s1: {
        title: 'Apa arti riba?',
        explain:
          'Secara harfiah berarti “tambahan” atau “kelebihan”, {{riba}} mencakup imbalan kontraktual yang dijamin atas pinjaman maupun pertukaran barang sejenis yang tidak seimbang.',
        ruleCard: {
          gloss: 'Tambahan terlarang atas utang atau barter timpang',
          ruling: 'Dilarang tegas berdasarkan konsensus klasik seluruh mazhab besar.',
        },
      },
      s2: {
        title: 'Riba al-Nasi’ah: tambahan karena penundaan waktu',
        explain:
          '{{riba-al-nasiah}} adalah memungut tambahan semata karena menunda pelunasan {{qard}} (pinjaman). Entah usaha peminjam berhasil atau gagal, utang terus membengkak.',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `Kurva utang: pokok ${amt.toLocaleString()} dengan bunga ${rate}% selama ${yrs} tahun tumbuh menjadi ${owed.toLocaleString()} tanpa peduli hasil usaha.`;
        },
      },
      s3: {
        title: 'Riba al-Fadl: pertukaran tunai timpang barang sejenis',
        explain:
          '{{riba-al-fadl}} melarang pertukaran tunai dalam jumlah tidak sama atas komoditas dasar sejenis (secara klasik emas, perak, gandum, jelai, kurma, dan garam) guna menutup celah riba terselubung.',
      },
      s4: {
        title: 'Mengapa ulama menolaknya — dan sudut pandang ekonomi konvensional',
        explain:
          'Fakih klasik memandang uang sebagai alat tukar yang tidak semestinya beranak pinak tanpa perdagangan nyata atau risiko. Ekonom konvensional berargumen bahwa bunga mengompensasi preferensi waktu dan inflasi.',
      },
      s5: {
        title: 'Alternatif: bagi hasil dan bagi risiko',
        explain:
          'Alih-alih pinjaman berbunga tetap, fikih mengarahkan pada {{mudarabah}}, {{musharakah}}, atau jual beli aset — di mana imbal hasil mencerminkan kinerja usaha nyata.',
        ruleCard: {
          gloss: 'Keuntungan yang sah menyertai penanggungan risiko',
          ruling: 'Imbalan atas modal sah apabila terkait dengan kepemilikan riil atau risiko usaha.',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `Usaha bersama (hasil ${out}%): total laba ${pnl.toLocaleString()}. Pemodal menerima ${Math.round((pnl * share) / 100).toLocaleString()} (${share}%); pengelola menerima ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}.`;
          }
          return `Usaha bersama (hasil ${out}%): kerugian modal ${Math.abs(pnl).toLocaleString()} ditanggung oleh pemilik modal; pengelola menanggung rugi tenaga tanpa bayaran.`;
        },
      },
      s6: {
        title: 'Perdebatan modern tentang bunga bank',
        explain:
          'Lembaga utama seperti Akademi Fikih OKI menggolongkan bunga bank konvensional sebagai {{riba}}. Sebagian kecil ulama modern dan beberapa fatwa historis (khususnya di Mesir) berpendapat simpanan bank teregulasi berbeda dari riba klasik.',
      },
    },
    interaction: {
      amount: { label: 'Modal awal' },
      years: { label: 'Tahun' },
      rate: { label: 'Suku bunga' },
      profitShare: { label: 'Porsi laba pemodal' },
      outcome: { label: 'Hasil proyek' },
    },
    schoolsDiffer: [
      {
        topic: 'Perluasan riba al-fadl melampaui enam komoditas klasik',
        positions: [
          { school: 'Hanafi & Hanbali', view: 'Memperluas kaidah ke komoditas lain berdasarkan satuan takar/timbang dan kesamaan jenis.' },
          { school: 'Maliki & Syafi‘i', view: 'Membatasi analogi secara khusus pada mata uang (emas/perak/uang) serta bahan pangan pokok atau yang dapat disimpan.' },
        ],
      },
      {
        topic: 'Bunga bank modern',
        positions: [
          { school: 'Dewan mayoritas (Akademi OKI, AAOIFI)', view: 'Menggolongkan pinjaman dan simpanan bank berbunga sebagai {{riba-al-nasiah}}.' },
          { school: 'Pandangan minoritas / fatwa lembaga historis', view: 'Sejumlah mufti (mis. beberapa fatwa di Mesir tentang sertifikat tabungan negara) membedakan imbal hasil teregulasi dari praktik lintah darat.' },
        ],
      },
    ],
    classicalVsModern:
      'Ahli hukum klasik mengkaji barter komoditas serta pinjaman dinar emas dan dirham perak. Ulama modern membahas uang kertas fiat, penyesuaian inflasi, dan bunga bank teregulasi — dengan industri keuangan syariah bertumpu pada larangan bunga.',
    verify: {
      'quran-riba-refs': 'Nomor ayat Al-Qur’an yang persis terkait riba (umumnya Al-Baqarah 2:275-280 dan Ali ‘Imran 3:130) beserta redaksinya.',
      'bank-interest-debate': 'Kronologi historis dan cakupan fatwa lembaga Mesir tentang bunga bank.',
    },
    quiz: {
      q1: {
        prompt: 'Apa yang membedakan riba al-nasi’ah dari riba al-fadl?',
        options: {
          a: 'Riba al-nasi’ah adalah tambahan karena penundaan waktu utang; riba al-fadl adalah pertukaran tunai timpang atas komoditas sejenis',
          b: 'Riba al-nasi’ah hanya berlaku untuk emas; riba al-fadl hanya untuk uang kertas',
          c: 'Keduanya berarti sumbangan amal',
        },
        explanation: 'Nasi’ah menyangkut tempo penundaan utang, sedangkan fadl menyangkut pertukaran langsung yang tidak setara atas barang sejenis.',
      },
      q2: {
        prompt: 'Jika usaha mengalami rugi -20% (tanpa kelalaian), apa yang terjadi dalam utang vs bagi hasil?',
        options: {
          a: 'Dalam keduanya peminjam membayar pokok plus bunga',
          b: 'Dalam utang peminjam tetap wajib membayar pokok dan bunga; dalam bagi hasil pemilik modal menanggung kerugian finansial',
          c: 'Dalam bagi hasil pengelola membayar denda kepada pemodal',
        },
        explanation: 'Pinjaman menuntut pelunasan tanpa peduli hasil, sedangkan bagi hasil mengaitkan imbalan dan kerugian pada kenyataan usaha.',
      },
      q3: {
        prompt: 'Bagaimana lembaga fikih internasional utama memandang bunga bank konvensional?',
        options: {
          a: 'Mereka sepakat menganjurkannya',
          b: 'Mayoritas menggolongkannya sebagai riba yang dilarang, meski ada pula pendapat minoritas',
          c: 'Mereka mewajibkan tiap bank memungut bunga 5%',
        },
        explanation: 'Lembaga seperti Akademi Fikih OKI menggolongkannya sebagai riba sambil mencatat adanya perdebatan minoritas.',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Gharar: Ketidakpastian dalam Akad',
    oneLine:
      'Hukum kontrak Islam membatalkan perjanjian yang mengandung ketidakpastian berlebihan (gharar) pada objek, harga, atau penyerahan, namun menoleransi ketidakjelasan kecil yang wajar.',
    steps: {
      s1: {
        title: 'Apa arti gharar?',
        explain:
          '{{gharar}} berarti bahaya atau ketidakjelasan berlebihan dalam akad — seperti menjual barang tanpa tahu wujudnya, apakah barang itu ada, atau dapatkah diserahkan.',
        ruleCard: {
          gloss: 'Ketidakpastian akad yang berlebihan',
          ruling: 'Gharar besar membatalkan akad tukar-menukar; gharar ringan ditoleransi.',
        },
      },
      s2: {
        title: 'Tiga sumber ketidakpastian',
        explain:
          'Ahli hukum memeriksa tiga hal sebelum mengesahkan jual beli: Apakah objeknya jelas? Apakah harganya pasti? Apakah penyerahannya berada dalam kendali penjual?',
      },
      s3: {
        title: 'Contoh klasik yang dilarang',
        explain:
          'Kitab fikih mencontohkan {{gharar}} besar seperti menjual “ikan yang masih di laut”, hasil panen masa depan tanpa spesifikasi, atau isi kotak tertutup yang tidak diketahui.',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: 'tidak ada unsur samar',
            subject: 'objek tidak jelas',
            price: 'harga tidak jelas',
            delivery: 'penyerahan tidak pasti',
          };
          if (c === 'fish') return 'Penjualan ikan yang masih di laut: keberadaan dan penyerahan tidak pasti → Cacat hukum (gharar besar).';
          if (c === 'crop') return 'Penjualan panen belum tumbuh tanpa spesifikasi → Cacat hukum (gharar besar).';
          if (c === 'car') return `Penjualan mobil (${u === 'none' ? 'spesifikasi lengkap → Sah' : `${uLabels[u] ?? u} → Cacat hukum`}).`;
          if (c === 'rental') return 'Sewa bulanan tetap dengan pemakaian air bervariasi → Diperbolehkan (gharar ringan yang tak terhindarkan).';
          return 'Akad pesanan Salam standar dengan mutu, berat, dan tanggal tepat → Pengecualian yang sah.';
        },
      },
      s4: {
        title: 'Gharar ringan ditoleransi',
        explain:
          'Hukum bersikap praktis: fakih klasik menoleransi ketidakpastian ringan yang tak terhindarkan (gharar yasir), seperti menyewa kamar tanpa menakar tiap tetes air yang dipakai penyewa.',
        ruleCard: {
          gloss: 'Ketidakpastian ringan yang wajar',
          ruling: 'Ditoleransi agar perdagangan harian dan sewa-menyewa tetap berjalan.',
        },
      },
      s5: {
        title: 'Akad pesanan yang sah: Salam dan Istisna’',
        explain:
          'Barang yang belum dibuat atau dipanen tetap dapat diperjualbelikan melalui {{salam}} (pesanan komoditas pertanian dibayar penuh di muka) atau {{istisna}} (manufaktur pesanan) karena spesifikasi rinci menghapus ambiguitas.',
      },
    },
    interaction: {
      contract: {
        label: 'Contoh akad',
        options: {
          fish: 'Ikan yang masih di laut',
          crop: 'Panen masa depan tak tentu',
          car: 'Penjualan mobil (atur sendiri)',
          rental: 'Sewa + pemakaian air ringan',
          salam: 'Pesanan Salam terperinci',
        },
      },
      unknown: {
        label: 'Bagian apa yang samar?',
        options: { none: 'Tidak ada', subject: 'Objek', price: 'Harga', delivery: 'Penyerahan' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Ketatnya garis pemisah antara gharar ringan dan gharar besar',
        positions: [
          { school: 'Maliki', view: 'Cenderung memperbolehkan unsur pelengkap dan hibah meski mengandung sedikit ketidakpastian.' },
          { school: 'Syafi‘i & Hanbali', view: 'Menerapkan syarat formal yang lebih ketat atas kejelasan objek dan harga tepat saat akad jual beli disepakati.' },
        ],
      },
    ],
    classicalVsModern:
      'Kitab klasik menguji transaksi pasar seperti ternak dalam kandungan atau panen yang belum ditimbang. Ulama modern menerapkan ukuran gharar ini pada derivatif, opsi, asuransi, dan kotak acak digital.',
    quiz: {
      q1: {
        prompt: 'Tiga unsur apa yang harus jelas untuk menghindari gharar berlebihan dalam jual beli?',
        options: {
          a: 'Objek, harga, dan kemampuan penyerahan',
          b: 'Warna tinta, nama hari, dan usia pembeli',
          c: 'Cabang bank, nomor pajak, dan lambang mata uang',
        },
        explanation: 'Ahli hukum mensyaratkan kejelasan barang, harga pasti, dan kepastian serah terima.',
      },
      q2: {
        prompt: 'Bagaimana hukum Islam memperlakukan ketidakpastian ringan yang wajar (mis. pemakaian tepat air dalam sewa kamar)?',
        options: {
          a: 'Membatalkan seluruh kontrak sewa',
          b: 'Ditoleransi sebagai gharar ringan (gharar yasir)',
          c: 'Mengubah uang sewa menjadi riba',
        },
        explanation: 'Ketidakpastian kecil yang tak terelakkan ditoleransi agar aktivitas ekonomi tidak lumpuh.',
      },
      q3: {
        prompt: 'Mengapa akad pesanan Salam tetap sah meskipun panen belum wujud saat akad?',
        options: {
          a: 'Spesifikasi jenis, mutu, jumlah, dan tanggal yang presisi meniadakan ketidakpastian berlebih',
          b: 'Karena penjualan pesanan kebal dari seluruh aturan kontrak',
          c: 'Karena harga baru ditentukan setelah panen',
        },
        explanation: 'Pembayaran tunai penuh di awal dan spesifikasi ketat mengendalikan ambiguitas.',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Maysir: Taruhan Jumlah Nol vs Penciptaan Nilai',
    oneLine:
      'Hukum Islam melarang maysir — perjudian jumlah nol di mana satu pihak menang mutlak dari kekalahan pihak lain tanpa menciptakan nilai ekonomi nyata.',
    steps: {
      s1: {
        title: 'Apa arti maysir?',
        explain:
          '{{maysir}} berasal dari akar kata Arab terkait permainan undian dan perolehan mudah tanpa usaha; ia merujuk pada judi saat kekayaan berpindah tangan semata-mata karena untung-untungan.',
        ruleCard: {
          gloss: 'Permainan untung-untungan atau taruhan jumlah nol',
          ruling: 'Dilarang dalam fikih klasik ketika hasil bergantung pada keberuntungan murni.',
        },
      },
      s2: {
        title: 'Mengapa transfer jumlah nol berbeda dari niaga',
        explain:
          'Dalam taruhan, total kekayaan tak pernah bertambah — pemenang mengambil uang yang hilang dari peserta lain. Dalam niaga atau {{mudarabah}}, risiko menyertai produksi barang atau jasa bermanfaat.',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return 'Usaha produktif / aset riil melekat: total nilai bertambah melalui kerja dan barang — berubah dari kumpulan taruhan jumlah nol menjadi rantai penciptaan nilai.';
          }
          return 'Mode taruhan: 3 peserta menaruh masing-masing 100; 1 orang mengambil 300, 2 orang kehilangan 100. Nilai sosial bersih tercipta = 0.';
        },
      },
      s3: {
        title: 'Bagaimana kumpulan dana berubah menjadi rantai produktif',
        explain:
          'Kaitkan modal dengan aset nyata atau jasa berguna — pengiriman gandum, manufaktur, atau pengumpulan risiko bersama ({{takaful}}) — maka struktur ekonominya langsung berubah.',
        ruleCard: {
          gloss: 'Pertukaran ekonomi riil',
          ruling: 'Risiko usaha sah apabila terhubung dengan barang, jasa, atau perusahaan produktif.',
        },
      },
      s4: {
        title: 'Spekulasi vs lindung nilai komersial',
        explain:
          'Setiap pedagang menghadapi fluktuasi harga. Fakih membedakan risiko komersial sah akibat menyimpan persediaan nyata dari taruhan harga finansial murni tanpa niat serah terima barang.',
      },
      s5: {
        title: 'Kasus modern yang masih diperdebatkan',
        explain:
          'Ulama kini memperdebatkan instrumen derivatif (kontrak berjangka, opsi), asuransi komersial konvensional, lotre, dan kotak acak digital (loot box) di bawah tolok ukur {{maysir}} dan {{gharar}}.',
        ruleCard: {
          gloss: 'Kontrak keuangan kontemporer',
          ruling: 'Diperdebatkan hangat; mayoritas menolak derivatif spekulatif murni dan menawarkan takaful sebagai ganti asuransi.',
        },
      },
    },
    interaction: {
      mode: {
        label: 'Struktur',
        options: { wager: 'Taruhan jumlah nol', venture: 'Usaha produktif' },
      },
      realAsset: { label: 'Kaitkan aset / jasa riil' },
    },
    schoolsDiffer: [
      {
        topic: 'Asuransi komersial konvensional dan derivatif modern',
        positions: [
          {
            school: 'Mayoritas dewan keuangan Islam (Akademi OKI, AAOIFI)',
            view: 'Menilai asuransi komersial dan derivatif penyelesaian tunai bermasalah pada {{gharar}} dan {{maysir}}, sehingga mendorong skema koperatif {{takaful}}.',
          },
          {
            school: 'Ulama minoritas',
            view: 'Berpendapat asuransi teregulasi membagi risiko nyata dalam skala besar dan memenuhi {{maslahah}}, berbeda dari perjudian hiburan.',
          },
        ],
      },
    ],
    classicalVsModern:
      'Secara klasik, kaidah maysir menyasar dadu, undian panah, dan taruhan balapan. Kini kerangka yang sama diterapkan pada opsi saham, kontrak berjangka, spekulasi kripto, dan kotak hadiah acak dalam gim.',
    verify: {
      'quran-maysir-refs': 'Nomor ayat Al-Qur’an tentang maysir (umumnya Al-Baqarah 2:219 dan Al-Ma’idah 5:90-91).',
      'modern-maysir-cases': 'Posisi dewan fatwa berbagai negara tentang loot box gim dan swap lindung nilai.',
    },
    quiz: {
      q1: {
        prompt: 'Apa ciri utama maysir dalam yurisprudensi Islam?',
        options: {
          a: 'Satu pihak menang murni atas kerugian pihak lain lewat untung-untungan tanpa penciptaan nilai',
          b: 'Setiap usaha bisnis dengan laba tidak pasti',
          c: 'Margin keuntungan tetap atas pengiriman barang',
        },
        explanation: 'Maysir merupakan taruhan jumlah nol berbasis keberuntungan, berbeda dari risiko niaga produktif.',
      },
      q2: {
        prompt: 'Bagaimana mayoritas dewan keuangan syariah menilai asuransi komersial konvensional?',
        options: {
          a: 'Mengkritiknya karena unsur gharar/maysir dan mendorong takaful bersama, meski sebagian ulama membolehkannya',
          b: 'Seluruh ulama mewajibkannya',
          c: 'Asuransi tidak pernah dibahas dalam fikih modern',
        },
        explanation: 'Terdapat perbedaan pendapat: dewan arus utama memilih takaful bersama sementara sebagian ulama membolehkan asuransi teregulasi.',
      },
      q3: {
        prompt: 'Hal apa yang mengubah kumpulan dana dari perjudian menjadi niaga yang sah?',
        options: {
          a: 'Dadu yang lebih berwarna',
          b: 'Menautkan dana pada barang nyata, jasa, atau solidaritas saling bantu',
          c: 'Menyembunyikan aturan dari peserta',
        },
        explanation: 'Keterkaitan dengan ekonomi riil atau tolong-menolong mengeluarkannya dari taruhan jumlah nol.',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: 'Gerbang Keabsahan Akad',
    oneLine:
      'Hukum komersial Islam bertolak dari kebebasan berkontrak yang luas, menyaring tiap kesepakatan lewat empat gerbang: bebas riba, bebas gharar berlebih, bebas maysir, serta objek halal dan kerelaan.',
    steps: {
      s1: {
        title: 'Kebebasan berkontrak adalah kaidah dasarnya',
        explain:
          'Kesalahpahaman umum mengira hukum Islam hanya membolehkan daftar pendek akad abad pertengahan. Mayoritas mazhab menetapkan hukum asal kebolehan sepanjang tidak ada larangan khusus.',
        ruleCard: {
          gloss: 'Asal kebolehan dalam transaksi (muamalat)',
          ruling: 'Akad niaga baru adalah sah selama menjauhi larangan pokok dan kezaliman.',
        },
      },
      s2: {
        title: 'Gerbang 1: Bebas Riba',
        explain:
          'Pemeriksaan pertama: apakah akad membebankan bunga atas {{qard}} atau denda berbunga majemuk atas keterlambatan utang? Jika ya, lampu pertama menyala merah.',
      },
      s3: {
        title: 'Gerbang 2: Bebas Gharar Berlebihan',
        explain:
          'Pemeriksaan kedua: apakah objek, harga, dan penyerahan cukup terdefinisi? Ketidakpastian ringan tetap lolos; kekaburan besar memicu lampu {{gharar}}.',
      },
      s4: {
        title: 'Gerbang 3: Bebas Maysir',
        explain:
          'Pemeriksaan ketiga: apakah terjadi pertukaran barang atau jasa nyata, atau sekadar taruhan untung-untungan ({{maysir}}) di mana satu pihak untung dari rugi pihak lain?',
      },
      s5: {
        title: 'Gerbang 4: Objek halal & kesepakatan sukarela',
        explain:
          'Pemeriksaan terakhir: kedua pihak sepakat bebas tanpa paksaan atau penipuan, dan objeknya halal (bukan barang curian atau komoditas terlarang).',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': 'Prasetel: Jual beli laptop tunai — Harga jelas, barang diserahkan, saling rela. Lolos semua 4 gerbang!',
            'interest-loan': 'Prasetel: Pinjaman tunai bunga 12% — Gagal di Gerbang 1 (Riba).',
            'mystery-box': 'Prasetel: Kotak misteri tersegel — Gagal di Gerbang 2 (Gharar berlebih: objek tidak diketahui).',
            'lottery-ticket': 'Prasetel: Tiket undian berhadiah uang — Gagal di Gerbang 3 (Maysir) & Gerbang 2 (Gharar).',
            'late-compound': 'Prasetel: Jual kredit dengan denda keterlambatan majemuk — Gagal di Gerbang 1 (Riba atas utang jatuh tempo).',
            'valid-salam': 'Prasetel: Pesanan Salam gandum terperinci — Lolos 4 gerbang berkat spesifikasi tepat dan pembayaran di muka!',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba',
              i.hasGharar && 'Gharar',
              i.hasMaysir && 'Maysir',
              i.unlawful && 'Objek / Kerelaan',
            ].filter(Boolean);
            return `Pengubahan aktif — Tertahan di: ${fails.join(', ')}.`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: 'Prasetel akad',
        options: {
          'clean-sale': '1. Jual laptop tunai (Sah)',
          'interest-loan': '2. Pinjaman tunai 12% (Gagal Riba)',
          'mystery-box': '3. Kotak misteri segel (Gagal Gharar)',
          'lottery-ticket': '4. Tiket lotre tunai (Gagal Maysir)',
          'late-compound': '5. Kredit + denda majemuk (Riba)',
          'valid-salam': '6. Panen Salam terperinci (Sah)',
        },
      },
      hasRiba: { label: 'Tambah bunga / denda keterlambatan' },
      hasGharar: { label: 'Sembunyikan spesifikasi barang' },
      hasMaysir: { label: 'Jadikan hasil bergantung nasib semata' },
      unlawful: { label: 'Paksaan / barang terlarang' },
    },
    schoolsDiffer: [
      {
        topic: 'Keluasan kebebasan berkontrak dalam menambah syarat tambahan',
        positions: [
          { school: 'Hanbali (mis. Ibn Taymiyyah)', view: 'Mengambil posisi terluas: setiap syarat tambahan para pihak sah kecuali ada larangan tegas.' },
          { school: 'Zahiri (historis)', view: 'Paling ketat: hanya syarat yang disebut secara eksplisit dalam teks yang sah ditambahkan.' },
          { school: 'Hanafi, Maliki, Syafi‘i', view: 'Jalan tengah: memastikan syarat tidak bertentangan dengan maksud akad maupun menyelipkan {{riba}}/{{gharar}}.' },
        ],
      },
    ],
    classicalVsModern:
      'Di pengadilan qadi klasik, akad cacat bisa batal total (batil) atau dapat diperbaiki dengan membuang klausul cacatnya (fasid, terutama dalam mazhab Hanafi). Bank syariah modern memformalkan penyaringan ini lewat audit Dewan Pengawas Syariah dan standar AAOIFI.',
    quiz: {
      q1: {
        prompt: 'Menurut mayoritas ahli hukum, apa prinsip dasar bagi akad komersial?',
        options: {
          a: 'Boleh sepanjang tidak terkena larangan spesifik (seperti riba atau gharar berlebihan)',
          b: 'Semua kontrak modern dilarang jika belum ada sebelum tahun 900 M',
          c: 'Hanya barter tanpa uang yang diizinkan',
        },
        explanation: 'Mayoritas ulama mengakui kebebasan berkontrak yang luas apabila bebas dari riba, gharar besar, maysir, dan paksaan.',
      },
      q2: {
        prompt: 'Gerbang mana yang menahan penjualan barang tidak jelas di dalam kotak terkunci?',
        options: { a: 'Gerbang 2: Gharar Berlebihan', b: 'Gerbang 1: Riba al-Nasi’ah', c: 'Tidak ada — kotak misteri lolos semua gerbang' },
        explanation: 'Menjual benda yang tidak terdefinisi menimbulkan ketidakpastian akad berlebih (gharar).',
      },
      q3: {
        prompt: 'Sekalipun bebas riba, gharar, dan maysir, apa yang wajib dipastikan oleh Gerbang 4?',
        options: {
          a: 'Kesepakatan sukarela dan objek akad yang halal',
          b: 'Pembelinya harus sebuah bank',
          c: 'Harganya berlipat ganda tiap tahun',
        },
        explanation: 'Akad yang sah mensyaratkan kerelaan sejati serta barang yang halal dan dapat diserahkan.',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Kemitraan Mudarabah & Musharakah',
    oneLine:
      'Kemitraan Islam membedakan pembiayaan modal satu pihak (Mudarabah) dari usaha patungan modal bersama (Musharakah), mengaitkan laba pada nisbah kesepakatan dan rugi pada porsi modal.',
    steps: {
      s1: {
        title: 'Dua struktur kemitraan ekuitas klasik',
        explain:
          'Tanpa pinjaman berbunga, perdagangan Islam mengandalkan kemitraan: {{mudarabah}} (pemodal pasif + pengelola usaha) dan {{musharakah}} (usaha patungan dengan modal bersama).',
        ruleCard: {
          gloss: 'Pembiayaan amanah & usaha patungan',
          ruling: 'Alternatif yang sah sebagai pengganti kredit usaha berbunga.',
        },
      },
      s2: {
        title: 'Siapa yang menyetor modal awal?',
        explain:
          'Dalam {{mudarabah}}, hanya Mitra A ({{rabb-al-mal}}) menyetor 100.000 modal sedangkan B ({{mudarib}}) mengelola. Dalam {{musharakah}}, keduanya menyetor modal (mis. 60.000 dan 40.000).',
      },
      s3: {
        title: 'Laba dibagi menurut nisbah yang disepakati',
        explain:
          'Kedua akad melarang penjaminan jumlah uang tetap. Sebagai gantinya, mitra menyepakati rasio persentase — misalnya 60/40 — atas keuntungan nyata yang diraih.',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudarabah' : 'Musharakah';
          if (pnl >= 0) {
            return `${label} (+${out}%): laba ${pnl.toLocaleString()} dibagi ${ratio}% (${Math.round((pnl * ratio) / 100).toLocaleString()}) untuk A dan ${100 - ratio}% (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) untuk B.`;
          }
          return `${label} (rugi ${out}%): ${type === 'mudarabah' ? 'Mitra A menanggung 100% kerugian finansial; B kehilangan tenaga tanpa bayaran.' : 'kerugian ' + Math.abs(pnl).toLocaleString() + ' dibagi tepat 60/40 sesuai kepemilikan modal (60rb / 40rb).'}`;
        },
      },
      s4: {
        title: 'Kerugian mengikuti kepemilikan modal',
        explain:
          'Tanpa kelalaian, setiap kerugian finansial mengikuti kepemilikan modal secara ketat: 100% ditanggung pemodal pada {{mudarabah}}, atau proporsional (mis. 60/40) pada {{musharakah}}.',
      },
      s5: {
        title: 'Musharakah Mutanaqisah dalam pembiayaan rumah modern',
        explain:
          'Bank syariah modern memodifikasi {{musharakah}} menjadi “Musharakah Menurun” untuk KPR: bank dan pembeli memiliki rumah bersama, sementara pembeli membayar sewa dan mencicil pembelian porsi bank.',
      },
    },
    interaction: {
      kind: {
        label: 'Kemitraan',
        options: {
          mudarabah: 'Mudarabah (modal 100% / 0%)',
          musharakah: 'Musharakah (modal 60% / 40%)',
        },
      },
      ratio: { label: 'Nisbah laba Mitra A' },
      outcome: { label: 'Hasil usaha' },
    },
    schoolsDiffer: [
      {
        topic: 'Bolehkah rasio laba berbeda dari porsi modal dalam Musharakah?',
        positions: [
          { school: 'Hanafi & Hanbali', view: 'Membolehkan nisbah laba berbeda dari porsi modal bila satu mitra menyumbang kerja pengelolaan tambahan (rugi tetap sesuai porsi modal).' },
          { school: 'Maliki & Syafi‘i', view: 'Umumnya mensyaratkan baik laba maupun rugi sama-sama mengikuti proporsi modal yang disetor.' },
        ],
      },
    ],
    classicalVsModern:
      'Mudarabah dan musharakah klasik menggerakkan kafilah Jalur Sutra dan Mediterania. Bank modern lebih jarang memakainya untuk UMKM karena biaya pengawasan, tetapi luas memakainya untuk KPR Musharakah Mutanaqisah dan proyek besar.',
    verify: {
      'hanafi-profit-ratio': 'Syarat rinci dalam fikih Hanafi apakah porsi laba mitra pasif boleh melampaui porsi modalnya.',
    },
    quiz: {
      q1: {
        prompt: 'Apa perbedaan utama antara Mudarabah dan Musharakah?',
        options: {
          a: 'Pada Mudarabah hanya satu pihak menyetor modal; pada Musharakah kedua pihak menyetor modal',
          b: 'Mudarabah mengenakan bunga tetap sedangkan Musharakah tidak',
          c: 'Musharakah melarang pembagian keuntungan',
        },
        explanation: 'Mudarabah memadukan penyedia modal murni dan pengelola; Musharakah memadukan modal bersama.',
      },
      q2: {
        prompt: 'Jika Musharakah (modal 60% / 40%) merugi 10.000 tanpa kelalaian, bagaimana kerugian itu ditanggung?',
        options: {
          a: 'Sesuai rasio laba yang bebas dipilih',
          b: '6.000 oleh A dan 4.000 oleh B (sebanding dengan modal)',
          c: '100% oleh pengelola',
        },
        explanation: 'Menurut mayoritas fikih, kerugian finansial dalam Musharakah wajib mengikuti kontribusi modal.',
      },
      q3: {
        prompt: 'Bagaimana Musharakah Mutanaqisah (Menurun) diterapkan dalam pembiayaan rumah syariah?',
        options: {
          a: 'Bank dan nasabah memiliki rumah bersama; nasabah membayar sewa dan bertahap membeli porsi bank',
          b: 'Nasabah tidak pernah memperoleh hak milik',
          c: 'Bank meminjamkan uang tunai dengan bunga mengambang',
        },
        explanation: 'Setiap angsuran menggabungkan sewa atas sisa porsi bank dan pengalihan kepemilikan ekuitas bertahap.',
      },
    },
  },

  'm2-3-ijara': {
    title: 'Ijara: Menyewakan Manfaat Sambil Menahan Hak Milik',
    oneLine:
      'Dalam Ijara, pemilik mempertahankan hak milik hukum dan menanggung risiko struktural besar sembari mengalihkan pemanfaatan aset (manfaat) dengan imbalan sewa yang disepakati.',
    steps: {
      s1: {
        title: 'Menjual manfaat guna, bukan asetnya itu sendiri',
        explain:
          '{{ijara}} adalah menyewakan kegunaan (manfaat) suatu aset untuk jangka waktu dan harga sewa tertentu. Karena pemilik tetap memegang hak milik, biaya sewa merupakan imbalan penyediaan aset nyata.',
        ruleCard: {
          gloss: 'Sewa guna manfaat aset atau jasa',
          ruling: 'Sah apabila aset, jangka waktu, dan biaya sewa ditentukan dengan jelas.',
        },
      },
      s2: {
        title: 'Manfaat berpindah; hak milik tetap tertambat',
        explain:
          'Penyewa mengendarai kendaraan dan membayar sewa sementara hak milik hukum tetap pada pemberi sewa — berbeda dari kredit di mana pembeli langsung menjadi pemilik sejak hari pertama.',
      },
      s3: {
        title: 'Siapa membayar jika terjadi kerusakan?',
        explain:
          'Karena kepemilikan memikul tanggung jawab, pemilik menanggung perbaikan struktural besar dan risiko musnah total. Penyewa membayar bahan bakar harian serta kerusakan akibat salah pakai.',
        ruleCard: {
          gloss: 'Hak atas pendapatan mengikuti beban risiko',
          ruling: 'Pemilik wajib menanggung perbaikan terkait kepemilikan agar uang sewa menjadi sah.',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return 'Kerusakan struktural / kepemilikan: pemilik (lessor) membayar perbaikan; bila aset tak dapat dipakai tanpa salah penyewa, sewa berhenti.';
          }
          if (dmg === 'misuse') {
            return 'Kelalaian / salah pakai penyewa: penyewa wajib menanggung biaya perbaikan karena kerusakan akibat kurangnya kehati-hatian.';
          }
          return 'Pilih insiden perawatan di atas untuk melihat siapa yang menanggung biaya perbaikan.';
        },
      },
      s4: {
        title: 'Ijara wa Iqtina: sewa dengan pengalihan hak milik akhir',
        explain:
          'Bank syariah modern sering memadukan sewa dengan janji terpisah hibah atau jual beli di akhir masa sewa ({{ijara-wa-iqtina}}). Menggabungkan keduanya dalam satu klausul mengikat memicu perdebatan.',
        ruleCard: {
          gloss: 'Sewa yang berujung pemindahan kepemilikan',
          ruling: 'Diterima AAOIFI jika pemindahan hak milik dilakukan lewat akta hibah atau jual beli terpisah.',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? 'Mode sewa-beli aktif: di akhir masa sewa, akta hibah atau jual beli terpisah mengalihkan kepemilikan kepada penyewa.'
            : 'Mode Ijara murni aktif: kendaraan kembali ke pemilik ketika masa sewa berakhir.',
      },
      s5: {
        title: 'Cara bank menyesuaikan tarif sewa jangka panjang',
        explain:
          'Untuk sewa properti 15–25 tahun, bank kerap meninjau ulang tarif sewa tiap 1–3 tahun mengikuti indeks acuan — menimbulkan diskusi mengenai kemiripannya dengan bunga KPR mengambang.',
      },
    },
    interaction: {
      mode: {
        label: 'Model sewa',
        options: {
          plain: 'Ijara murni (kembali ke pemilik)',
          iqtina: 'Ijara wa Iqtina (beralih milik)',
        },
      },
      damageType: {
        label: 'Uji insiden perawatan',
        options: {
          none: 'Operasi normal',
          structural: 'Kerusakan mesin / atap besar',
          misuse: 'Kerusakan akibat kelalaian penyewa',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Menggabungkan sewa dengan pengalihan kepemilikan di masa depan',
        positions: [
          { school: 'AAOIFI & banyak dewan kontemporer', view: 'Membolehkan {{ijara-wa-iqtina}} dengan syarat akad sewa dan akta jual beli/hibah akhir terpisah secara hukum.' },
          { school: 'Pengkritik & pandangan klasik ketat', view: 'Memperingatkan agar tidak menggabungkan dua akad saling bergantung atau menggeser perawatan berat ke penyewa secara diam-diam.' },
        ],
      },
    ],
    classicalVsModern:
      'Ijara klasik mengatur ketenagakerjaan, sewa rumah, dan hewan pengangkut dengan perawatan besar tetap di pihak pemilik. Bank modern mengadaptasinya menjadi sewa guna usaha (leasing) properti dan peralatan.',
    verify: {
      'ijara-transfer': 'Ketentuan redaksi rinci pemisahan sewa dari pengalihan kepemilikan akhir dalam Standar Syariah AAOIFI No. 9.',
    },
    quiz: {
      q1: {
        prompt: 'Dalam Ijara yang sah, siapa yang bertanggung jawab atas perbaikan struktural besar agar aset tetap layak pakai?',
        options: { a: 'Pemilik (pemberi sewa)', b: 'Selalu penyewa, bahkan untuk cacat tersembunyi', c: 'Tidak ada pihak yang bertanggung jawab' },
        explanation: 'Karena memegang hak milik dan menerima uang sewa, pemilik menanggung pemeliharaan struktural.',
      },
      q2: {
        prompt: 'Apa yang membedakan Ijara wa Iqtina dari Ijara biasa?',
        options: {
          a: 'Mencakup mekanisme terpisah untuk mengalihkan kepemilikan kepada penyewa di akhir periode lewat hibah atau jual beli',
          b: 'Melarang pembayaran uang sewa',
          c: 'Mengubah sewa menjadi pinjaman uang tunai',
        },
        explanation: 'Ijara wa Iqtina memadukan masa sewa dengan mekanisme pengalihan kepemilikan terpisah di akhir kontrak.',
      },
      q3: {
        prompt: 'Kapan penyewa wajib menanggung kerusakan pada barang sewaan?',
        options: {
          a: 'Apabila kelalaian atau penyalahgunaan penyewa menyebabkan kerusakan',
          b: 'Tidak pernah dalam kondisi apa pun',
          c: 'Setiap kali suku bunga global berubah',
        },
        explanation: 'Penyewa berstatus pemegang amanah sehingga bertanggung jawab atas kerusakan akibat lalai atau salah pakai.',
      },
    },
  },

  'm2-4-salam': {
    title: 'Salam: Pembiayaan Pesanan Pertanian Dibayar Muka',
    oneLine:
      'Salam memungkinkan pembeli membayar penuh hari ini untuk komoditas terstandar yang diserahkan saat panen mendatang — memberi petani modal kerja tanpa pinjaman berbunga.',
    steps: {
      s1: {
        title: 'Mengapa petani butuh dana tunai sebelum panen',
        explain:
          'Petani membutuhkan uang tunai saat masa tanam untuk benih dan irigasi sebelum panen terwujud. Meminjam berbunga memicu {{riba}}; menjual panen yang samar memicu {{gharar}}.',
      },
      s2: {
        title: 'Pembayaran penuh di muka saat akad',
        explain:
          'Dalam {{salam}}, pembeli membayar 100% harga secara tunai di majelis akad (kaidah mayoritas). Sebagai imbalannya, petani berjanji menyerahkan volume tertentu pada tanggal panen.',
        ruleCard: {
          gloss: 'Jual beli pesanan komoditas sejenis dibayar penuh di muka',
          ruling: 'Pengecualian sah atas larangan jual beli barang belum ada jika harga dibayar tunai dan spesifikasi pasti.',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `Pembayaran awal: ${tons} ton × ${price}/ton = ${(tons * price).toLocaleString()} dibayarkan saat akad ditandatangani.`;
        },
      },
      s3: {
        title: 'Spesifikasi ketat meniadakan Gharar',
        explain:
          'Untuk menghindari {{gharar}}, akad harus merinci jenis, kelas mutu, berat atau takaran pasti, waktu dan tempat penyerahan — atas komoditas standar (tidak terikat pada satu petak sawah saja).',
        dynamicNote: (i) =>
          i.vagueSpec
            ? 'CACAT HUKUM: Dengan spesifikasi samar, akad Salam gagal karena gharar berlebihan!'
            : 'SAH: Jenis (gandum durum merah), mutu kelas 1, tonase pasti, dan tanggal panen seluruhnya telah dikunci.',
      },
      s4: {
        title: 'Penyerahan saat panen tanpa pemajemukan utang',
        explain:
          'Saat panen tiba, petani mengantarkan karung sesuai kesepakatan ke gudang. Bila ladangnya sendiri kurang menghasilkan, ia melengkapinya dengan mutu setara dari pasar.',
      },
      s5: {
        title: 'Salam Paralel dalam pembiayaan komoditas',
        explain:
          'Bank syariah menggunakan “Salam Paralel”: membeli hasil panen di muka dari petani dalam satu akad, lalu menjual penyerahan mendatang yang setara dalam akad kedua yang terpisah sepenuhnya.',
      },
    },
    interaction: {
      tons: { label: 'Kuantitas' },
      price: { label: 'Harga per ton' },
      vagueSpec: { label: 'Spesifikasi samar' },
    },
    schoolsDiffer: [
      {
        topic: 'Haruskah harga Salam dibayar seketika saat majelis akad?',
        positions: [
          { school: 'Hanafi, Syafi‘i, Hanbali', view: 'Mewajibkan pembayaran 100% langsung di majelis akad agar tidak menjadi pertukaran utang masa depan dengan utang masa depan.' },
          { school: 'Maliki', view: 'Membolehkan penundaan singkat hingga tiga hari (atau sesuai kebiasaan niaga) tanpa menaikkan harga.' },
        ],
      },
    ],
    classicalVsModern:
      'Di masa klasik, Salam membiayai kurma, biji-bijian, dan kafilah niaga di Madinah. Kini bank dan lembaga pembiayaan pertanian memanfaatkan Salam dan Salam Paralel untuk modal saprotan dan panen.',
    quiz: {
      q1: {
        prompt: 'Bagaimana Salam membantu petani tanpa pinjaman berbunga?',
        options: {
          a: 'Pembeli membayar 100% di muka untuk hasil panen terperinci yang diserahkan kelak',
          b: 'Petani meminjam tunai dengan bunga 12% setelah panen',
          c: 'Baik harga maupun kuantitas tidak disepakati sebelumnya',
        },
        explanation: 'Pembayaran awal menyediakan modal kerja sementara hasil panen diserahkan saat jatuh tempo.',
      },
      q2: {
        prompt: 'Apa yang terjadi pada akad Salam jika mutu dan jumlah dibiarkan samar?',
        options: {
          a: 'Akad menjadi cacat karena gharar berlebihan',
          b: 'Pembeli boleh memilih volume berapa saja dengan harga dua kali lipat',
          c: 'Tidak ada masalah apa pun',
        },
        explanation: 'Ketepatan jenis, mutu, jumlah, dan waktu penyerahan bersifat wajib.',
      },
      q3: {
        prompt: 'Bagaimana mazhab Maliki berbeda soal aturan bayar tunai pada akad Salam?',
        options: {
          a: 'Membolehkan tenggang singkat ~3 hari setelah akad sementara mazhab lain menuntut bayar seketika',
          b: 'Melarang akad Salam sepenuhnya',
          c: 'Membolehkan seluruh pembayaran dilakukan setelah panen',
        },
        explanation: 'Hanafi, Syafi‘i, dan Hanbali mensyaratkan bayar di majelis akad, sedangkan Maliki memberi kelonggaran singkat.',
      },
    },
  },

  'm2-5-istisna': {
    title: 'Istisna’: Manufaktur & Pembangunan Bertahap',
    oneLine:
      'Istisna’ memungkinkan pemesanan bangunan atau peralatan khusus dengan pembayaran bertahap seiring kemajuan pekerjaan, bukan membayar penuh sekaligus di muka.',
    steps: {
      s1: {
        title: 'Memesan aset yang belum dibangun',
        explain:
          'Berbeda dari membeli stok siap pakai, kapal, mesin, atau gedung harus dibuat berdasarkan rancangan. {{istisna}} menetapkan gambar desain dan spesifikasi sebelum pekerjaan dimulai.',
        ruleCard: {
          gloss: 'Akad pemesanan manufaktur atau konstruksi',
          ruling: 'Sah dengan spesifikasi rinci; pembayaran boleh tunai, bertahap, atau tangguh.',
        },
      },
      s2: {
        title: 'Perbedaan Istisna’ dengan Salam',
        explain:
          '{{salam}} umumnya mewajibkan pembayaran 100% di muka untuk barang standar. Berkembang melalui {{istihsan}} Hanafi, {{istisna}} membolehkan pembayaran bertahap selaras progres konstruksi.',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Mode Istisna’ bertahap: ${m} dari 4 lantai terbangun (${m * 25}% dibayarkan setelah verifikasi progres).`
            : `Mode bayar penuh di muka (gaya Salam): 100% dibayarkan pada Tahap 0 untuk ${m} dari 4 lantai terbangun — risiko gagal serah lebih tinggi bagi pemesan.`;
        },
      },
      s3: {
        title: 'Pemeriksaan bertahap dan pencairan termin',
        explain:
          'Tiap tahap terverifikasi — fondasi, struktur, instalasi, serah terima akhir — mencairkan satu termin pembayaran, menekan risiko membayar lunas bangunan yang belum rampung.',
      },
      s4: {
        title: 'Siapa menanggung risiko penyelesaian dan cacat mutu?',
        explain:
          'Sebelum serah terima resmi, risiko lokasi kerja, bahan, dan cacat pengerjaan berada di pihak kontraktor/pembuat. Setelah serah terima disetujui, risiko beralih kepada pemesan.',
      },
      s5: {
        title: 'Istisna’ Paralel dalam pembiayaan infrastruktur',
        explain:
          'Bank kerap memakai {{istisna}} Paralel untuk rumah sakit, pembangkit listrik, atau perumahan: satu akad konstruksi dengan kontraktor dan akad terpisah kedua dengan pembeli akhir.',
      },
    },
    interaction: {
      milestones: { label: 'Tahap konstruksi' },
      payMode: {
        label: 'Jadwal pembayaran',
        options: {
          staged: 'Termin bertahap (Istisna’)',
          upfront: 'Lunas di muka (gaya Salam)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Pengakuan klasik atas Istisna’ sebagai akad tersendiri',
        positions: [
          { school: 'Hanafi', view: 'Mengakui {{istisna}} sebagai akad mandiri yang sah melalui {{istihsan}} dan kebiasaan dagang ({{urf}}).' },
          { school: 'Maliki, Syafi‘i, Hanbali (klasik)', view: 'Mengelompokkan pesanan pembuatan ke {{salam}} (lunas di muka) atau {{ijara}} (sewa jasa kerja); banyak ulama modern kini mengadopsi pendekatan Hanafi.' },
        ],
      },
    ],
    classicalVsModern:
      'Istisna’ klasik mencakup perajin, perkakas, dan pembuatan kapal pesanan. Kini Standar AAOIFI No. 11 mengatur proyek properti besar serta sukuk al-istisna’.',
    verify: {
      'istisna-standard': 'Batas rinci klausul denda keterlambatan dalam Standar AAOIFI No. 11.',
    },
    quiz: {
      q1: {
        prompt: 'Bagaimana skema pembayaran Istisna’ berbeda dari Salam?',
        options: {
          a: 'Istisna’ membolehkan pembayaran bertahap atau tangguh per progres, sedangkan Salam umumnya menuntut bayar penuh di muka',
          b: 'Istisna’ melarang pembayaran selama 10 tahun setelah serah terima',
          c: 'Tidak ada perbedaan sama sekali',
        },
        explanation: 'Fleksibilitas termin progres menjadikan Istisna’ sesuai untuk konstruksi dan manufaktur skala besar.',
      },
      q2: {
        prompt: 'Mazhab klasik mana yang mula-mula merumuskan Istisna’ sebagai akad mandiri?',
        options: { a: 'Hanafi', b: 'Zahiri', c: 'Common Law Inggris' },
        explanation: 'Fakih Hanafi mengesahkannya berdasarkan istihsan dan praktik niaga yang mapan.',
      },
      q3: {
        prompt: 'Sebelum inspeksi akhir dan serah terima, siapa yang menanggung risiko cacat produksi atau kerusakan proyek?',
        options: {
          a: 'Pembuat / kontraktor',
          b: 'Pelanggan bahkan sebelum kunci diserahkan',
          c: 'Pemerintah kota',
        },
        explanation: 'Selama proyek belum selesai dan diserahterimakan, risiko tetap berada pada kontraktor.',
      },
    },
  },
};
