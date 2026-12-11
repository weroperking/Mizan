import type { LessonTranslation } from '../types';

export const TR_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: 'Usûl-i Fıkıh: Hukukçular Nasıl Akıl Yürütür?',
    oneLine:
      'Yeni bir mesele ortaya çıktığında fakihler bunu hiyerarşik bir süzgeçten geçirir: temel metinler, icmâ, kıyas ve her mezhebin kendi ikincil usul araçları.',
    steps: {
      s1: {
        title: 'Yeni bir soru hukuk süzgecine girer',
        explain:
          'Toplumlar sürekli yeni sözleşmeler ve araçlar geliştirir. Hukukçular daha önce görülmemiş meseleleri tutarlı biçimde incelemek için yapılandırılmış bir hukuk metodolojisi olan {{usul-al-fiqh}} kullanır.',
        ruleCard: {
          gloss: 'İslam hukukunun kökleri ve metodolojisi',
          ruling: 'Kurucu metinlerden fıkhî görüşlere ulaşmak için disiplinli akıl yürütme kuralları sunar.',
        },
      },
      s2: {
        title: 'Adım 1: Kur’an’a bakmak',
        explain:
          'Fakih önce {{quran}} içinde açık bir emir, yasak veya sözleşmelere riayet etmek ve {{riba}}dan kaçınmak gibi genel bir ilke bulunup bulunmadığını inceler.',
      },
      s3: {
        title: 'Adım 2: Sünnete bakmak',
        explain:
          'Ardından Hz. Muhammed’in nakledilen sözleri ve uygulamaları olan {{sunnah}}ye başvurarak genel ilkelerin somut örneklerde nasıl uygulandığını görür.',
      },
      s4: {
        title: 'Adım 3: İcmâyı (âlimler uzlaşısı) kontrol etmek',
        explain:
          'Metinler doğrudan bu vakayı ele almıyorsa, hukukçular bağlayıcı tarihî âlim uzlaşısı sayılan {{ijma}} birikimini araştırır.',
      },
      s5: {
        title: 'Adım 4: Kıyas ile akıl yürütmek',
        explain:
          'Gerçekten yeni durumlarda hukukçular {{qiyas}} uygular: yerleşik bir hükmün belirleyici hukuki gerekçesini (‘illa) tespit edip kıyas yoluyla yeni vakaya uzatırlar.',
        ruleCard: {
          gloss: 'Ortak hukuki illete dayalı analojik akıl yürütme',
          ruling: 'Başlıca Sünni mezheplerce benimsenir; Ca‘ferî mezhebi akla (‘akl) daha geniş bir rol tanır.',
        },
      },
      s6: {
        title: 'Mezheplerin farklı ağırlık verdiği ikincil araçlar',
        explain:
          'Kıyas fazla katı kaldığında veya sessiz olduğunda mezhepler {{istihsan}} (hakkaniyet tercihi), {{maslahah-mursalah}} (kamu yararı), {{urf}} (ticari örf) ya da {{sadd-al-dharai}} (zarara giden yolları kapatma) araçlarına başvurur.',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: 'Soru: “Bir fakih dijital cüzdanı nasıl değerlendirir?” — Genellikle emanet para saklama / vekâlet (wakala) ile kıyas ve ticari örf (‘urf) üzerinden incelenir.',
            company: 'Soru: “Bir şirketin ayrı bir tüzel kişiliği var mıdır?” — Klasik dönemde ortaklıklar şahıslara bağlıydı; modern fakihler sınırlı sorumluluğu maslahat çerçevesinde vakıf veya beytülmal ile kıyaslar.',
            mortgage: 'Soru: “Kira-satın alma modelli konut finansmanı nasıl denetlenir?” — Riba, garar, mülkiyet geçiş zamanı ve örtülü borç kredisi olup olmadığı açısından incelenir.',
          };
          const sMap: Record<string, string> = {
            hanafi: 'Hanefî yaklaşım hakkaniyet tercihini (istihsan) ve ticari örfü (‘urf) öne çıkarır.',
            maliki: 'Mâlikî yaklaşım kamu yararını (maslahah mursalah), zarara giden yolları kapatmayı ve Medine uygulamasını vurgular.',
            shafii: 'Şâfiî yaklaşım er-Risâle’deki sıkı, yöntemli kıyasa ve açık metinsel dayanaklara bağlı kalır.',
            hanbali: 'Hanbelî yaklaşım metin rivayetlerini esas alırken geniş sözleşme serbestisi ve maslahat ilkesine yer verir.',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: 'Örnek soru',
        options: {
          wallet: 'Dijital cüzdan para sayılır mı?',
          company: 'Şirket ayrı bir tüzel kişi midir?',
          mortgage: 'Kira-mülkiyet konut finansmanı nasıl incelenir?',
        },
      },
      school: {
        label: 'Mezhep merceği',
        options: { hanafi: 'Hanefî', maliki: 'Mâlikî', shafii: 'Şâfiî', hanbali: 'Hanbelî' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Dört temel kaynak dışındaki ikincil araçlar',
        positions: [
          { school: 'Hanefî', view: '{{istihsan}} (katı kıyasa karşı daha adil kuralı tercih etme) yöntemini kullanır ve ticari {{urf}}e büyük ağırlık verir.' },
          { school: 'Mâlikî', view: '{{maslahah-mursalah}}, {{sadd-al-dharai}} ve {{amal-ahl-al-madina}} ilkelerini öne çıkarır.' },
          { school: 'Şâfiî', view: 'Öznel bulunabilen istihsanı reddeder; sıkı {{qiyas}} ve {{istishab}} (mevcut durumun devamı karinesi) yöntemini tercih eder.' },
          { school: 'Hanbelî', view: 'Metinsel rivayetlere öncelik verirken açık bir yasak bulunmadıkça geniş sözleşme serbestisini korur.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik çağda fakihler bu dört aşamalı süzgeçten bireysel olarak geçerek fetva verirdi. Günümüzde İİT Uluslararası İslam Fıkıh Akademisi ve AAOIFI gibi kolektif kurullar aynı aşamaları modern finans ve teknolojiye uygulamak için hukukçuları ve iktisatçıları bir araya getirir.',
    verify: {
      'school-tools': 'İstihsan ve maslahah mursalahın kesin sınırları konusunda aynı mezhep içindeki fakihler arası nüanslar.',
    },
    quiz: {
      q1: {
        prompt: 'Klasik Sünni Usûl-i Fıkıhta dört ana kaynağın temel sıralaması nedir?',
        options: {
          a: 'Kıyas → İcmâ → Sünnet → Kur’an',
          b: 'Kur’an → Sünnet → İcmâ → Kıyas',
          c: 'Örf → Devlet yasası → Kur’an → Kıyas',
        },
        explanation: 'Hukukçu önce Kur’an’a, sonra Sünnete, sonra âlimlerin icmâsına, ardından kıyasa başvurur.',
      },
      q2: {
        prompt: 'Katı bir kıyastan ziyade daha hakkaniyetli bir hükmü seçmek için özellikle Hanefî mezhebiyle özdeşleşen araç hangisidir?',
        options: { a: 'İstihsan', b: 'Sakk', c: 'Havale' },
        explanation: 'İstihsan (hukuki tercih), hakkaniyet veya daha güçlü bir delil gerektirdiğinde zahirî kıyastan ayrılmaya imkân tanır.',
      },
      q3: {
        prompt: '“Maslahah mursalah” ne anlama gelir?',
        options: {
          a: 'Ceza hukukunda sabit bir had cezası',
          b: 'Belirli bir nas tarafından açıkça emredilmemiş veya yasaklanmamış kamu yararı',
          c: 'Bir tür tarım kira sözleşmesi',
        },
        explanation: 'Maslahah mursalah, belirli bir metinle düzenlenmemiş genel kamu yararını ifade eder ve Mâlikî hukukunda merkezîdir.',
      },
    },
  },

  'm0-3-maqasid': {
    title: 'Makâsıdü’ş-Şerîa: Beş Temel Amaç',
    oneLine:
      'el-Gazzâlî ve eş-Şâtıbî gibi klasik fakihler, hukuk kurallarının üç öncelik düzeyinde beş evrensel esası korumayı amaçladığını ortaya koymuştur.',
    steps: {
      s1: {
        title: 'Neden sadece kurallara değil amaçlara da bakılır?',
        explain:
          'el-Gazzâlî ve ardından eş-Şâtıbî hukukun üst amaçları olan {{maqasid}}i sistemleştirerek kuralların insan refahını korumak ve zararı gidermek için konulduğunu göstermiştir.',
        ruleCard: {
          gloss: 'Hukukun üst amaçları ve hikmetleri',
          ruling: 'Meşru her hukuk kuralı insan yararını gözetmeyi ve zararı önlemeyi amaçlar.',
        },
      },
      s2: {
        title: 'İnancı (Dîn) ve Hayatı (Nefs) Korumak',
        explain:
          'İç halkalar vicdan hürriyetini (Dîn) ve insan hayatını (Nefs) güvence altına alır; bu yüzden hayat kurtarmaya yönelik zaruretler ({{daruriyyat}}) ikincil kısıtlamalara öncelik kazanır.',
      },
      s3: {
        title: 'Aklı (Akl) Korumak',
        explain:
          'Üçüncü halka insan muhakemesini ve berrak zihni (Akl) korur; sarhoş edici maddelerin yasaklanmasını ve ilim ile sağlam delilin teşvikini temellendirir.',
      },
      s4: {
        title: 'Aileyi (Nesl) ve Malı (Mâl) Korumak',
        explain:
          'Dış halkalar açık sözleşmelerle aile soyunu (Nesl) ve adil alışveriş, {{zakat}} ile hırsızlık veya {{riba}} yasağı yoluyla mülkiyet haklarını (Mâl) muhafaza eder.',
        ruleCard: {
          gloss: 'Beş vazgeçilmez zaruri değer',
          ruling: 'Bu beş temelden herhangi birini tahrip eden tedbirler hukukun amacına aykırıdır.',
        },
      },
      s5: {
        title: 'Üç Öncelik Basamağı ve Küllî Kaideler',
        explain:
          'Fakihler zaruriyat ({{daruriyyat}}), hâciyat ({{hajiyyat}}, güçlüğü kaldırma) ve tahsiniyat ({{tahsiniyyat}}) arasında ayrım yapar. İbn Âşûr gibi modern âlimler buna adalet ve özgürlüğü eklemiştir.',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: 'Zaruriyat (Zorunluluklar): Hayatta kalma kuralları — cana kıymanın yasağı, temel mülkün ve yaşamın korunması.',
            hajiyyat: 'Hâciyat (İhtiyaçlar): Zorluğu hafifleten kurallar — Selem ön ödemeli satışı veya yolculuk ruhsatları gibi.',
            tahsiniyyat: 'Tahsiniyat (Güzelleştirmeler): Ahlak ve nezaket — ticari zarafet, temiz çarşılar, israftan kaçınma.',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': 'Riba yasağı',
            'nikah-contract': 'Evlilik sözleşmesi ve nesep',
            'ban-intoxicants': 'Berrak muhakemeyi koruma',
            'emergency-food': 'Hayati tehlikede yasak gıda',
          };
          const targetLabels: Record<string, string> = {
            nafs: 'Hayat (Nefs)',
            aql: 'Akıl (Akl)',
            nasl: 'Aile (Nesl)',
            mal: 'Mal (Mâl)',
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
              ? `${cardName}: ${tName} ile tam eşleşiyor!`
              : `${cardName}: ${tName} halkasına konuldu (öncelikli bağlantısı ${expName}).`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' Bir kural kartını halkalara sürükleyerek eşleşmesini test edin.'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: 'Öncelik düzeyi',
        options: { daruriyyat: 'Zaruriyat', hajiyyat: 'Hâciyat', tahsiniyyat: 'Tahsiniyat' },
      },
      assign: {
        label: 'Her kuralı ilgili halkayla eşleştir',
        items: {
          'ban-riba': 'Riba yasağı',
          'nikah-contract': 'Evlilik ve nesep',
          'ban-intoxicants': 'Muhakemeyi koruma',
          'emergency-food': 'Hayatta kalmak için yasak gıda',
        },
        targets: {
          nafs: 'Hayat (Nefs)',
          aql: 'Akıl (Akl)',
          nasl: 'Aile (Nesl)',
          mal: 'Mal (Mâl)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Makâsıdın klasik beş esastan öteye genişletilmesi',
        positions: [
          { school: 'Klasik uzlaşı (el-Gazzâlî / eş-Şâtıbî)', view: '{{daruriyyat}}, {{hajiyyat}} ve {{tahsiniyyat}} düzeylerinde sıralanan beş ana korumaya (din, hayat, akıl, aile, mal) odaklanır.' },
          { school: 'Modern Makâsıd düşünürleri (örn. İbn Âşûr)', view: 'Klasik beş temel amaca toplumsal adalet, insan onuru ve özgürlüğün açıkça eklenmesini önerir.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik dönemde Makâsıd, “Zarar izâle edilir” ve “Meşakkat teysîri celbeder” gibi küllî kaidelerin yanında yorum pusulası işlevi görürdü. Günümüzde âlimler İslami finans ve biyoetikte yeni sorunları değerlendirmek için sıkça makâsıda başvurur.',
    verify: {
      'modern-maqasid': 'İbn Âşûr ve çağdaş Makâsıd araştırmalarında adalet ile özgürlüğün ayrıntılı sınıflandırması.',
    },
    quiz: {
      q1: {
        prompt: 'Beş Makâsıd çerçevesini biçimlendirmesiyle en çok tanınan iki klasik âlim kimdir?',
        options: { a: 'el-Gazzâlî ve eş-Şâtıbî', b: 'el-Makrîzî ve Disraeli', c: 'İbn Battûta ve Adam Smith' },
        explanation: 'el-Gazzâlî (el-Mustasfâ) ve eş-Şâtıbî (el-Muvâfakât) beş zaruri değeri ve üç düzeyi sistemleştirmiştir.',
      },
      q2: {
        prompt: 'Aşağıdakilerden hangisi klasik beş temel değerden biri DEĞİLDİR?',
        options: { a: 'Mal (Mâl)', b: 'Akıl (Akl)', c: 'Endüstriyel tekel' },
        explanation: 'Klasik beş temel değer din (inanç), nefs (hayat), akl (akıl), nesl (aile) ve mâl (mal)dır.',
      },
      q3: {
        prompt: '“Meşakkat kolaylığı getirir” kaidesi uyarınca, bir hayatı kurtarmak için ikincil bir kuralın aşılmasına izin veren basamak hangisidir?',
        options: { a: 'Tahsiniyat (güzelleştirmeler)', b: 'Zaruriyat (hayati zorunluluklar)', c: 'İsteğe bağlı nezaket kuralları' },
        explanation: 'Hayatın korunması zaruriyat kapsamındadır ve acil tehlikede ikincil kısıtlamalara üstün gelir.',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba: Borç Büyümesi vs Risk Paylaşımı',
    oneLine:
      'Klasik İslam hukuku kredide garanti edilen faizi (riba) yasaklar ve finansmanı varlığa dayalı ticarete ya da risk paylaşımlı ortaklıklara yönlendirir.',
    steps: {
      s1: {
        title: 'Riba ne demektir?',
        explain:
          'Sözlükte “artış” veya “fazlalık” anlamına gelen {{riba}}, bir ödünç sözleşmesinde güvence altına alınan sözleşmesel fazlalığı ya da aynı cins malların eşitsiz takasını ifade eder.',
        ruleCard: {
          gloss: 'Borçta veya eşit olmayan takasta yasak fazlalık',
          ruling: 'Tüm büyük klasik mezheplerin ittifakıyla kesin biçimde yasaklanmıştır.',
        },
      },
      s2: {
        title: 'Riba el-Nesîe: Vade uzamasına bağlı fazlalık',
        explain:
          '{{riba-al-nasiah}}, bir {{qard}} (ödünç) geri ödemesini ertelemek için fazlalık şart koşmaktır. Borçlunun işi ister kâr etsin ister batsın, borç büyümeye devam eder.',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `Borç eğrisi: ${yrs} yıl boyunca %${rate} oranıyla ${amt.toLocaleString()} ana para, girişim sonucundan bağımsız olarak ${owed.toLocaleString()} tutarına ulaşır.`;
        },
      },
      s3: {
        title: 'Riba el-Fadl: Aynı cinsten eşitsiz peşin değişim',
        explain:
          '{{riba-al-fadl}}, örtülü faizi önlemek amacıyla aynı temel emtianın (klasik olarak altın, gümüş, buğday, arpa, hurma, tuz) peşin değişiminde miktar veya vade farkı gözetilmesini yasaklar.',
      },
      s4: {
        title: 'Fakihler neden karşı çıktı — ve ana akım iktisadi bakış',
        explain:
          'Klasik fakihler paranın bir değişim aracı olduğunu ve gerçek ticaret ya da risk olmadan kendiliğinden para doğurmaması gerektiğini savunmuştur. Geleneksel iktisatçılar ise faizin zaman tercihini ve enflasyonu telafi ettiğini belirtir.',
      },
      s5: {
        title: 'Alternatif: Kâr ve zarar ortaklığı',
        explain:
          'Sabit faizli borç yerine hukuk sistemi {{mudarabah}}, {{musharakah}} veya varlık satışına yönlendirir — böylece getiriler gerçek ticari sonuca bağlanır.',
        ruleCard: {
          gloss: 'Meşru kazanç sorumluluk ve riske bağlıdır',
          ruling: 'Sermaye getirisi, gerçek mülkiyet veya ticari riskle bağlantılı olduğunda meşrudur.',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `Ortak girişim (%${out} sonuç): Toplam kâr ${pnl.toLocaleString()}. Yatırımcı ${Math.round((pnl * share) / 100).toLocaleString()} (%${share}), işletmeci ${Math.round((pnl * (100 - share)) / 100).toLocaleString()} alır.`;
          }
          return `Ortak girişim (%${out} sonuç): ${Math.abs(pnl).toLocaleString()} tutarındaki mali zararı sermayedar üstlenir; emek veren karşılıksız emeğini kaybeder.`;
        },
      },
      s6: {
        title: 'Modern banka faizi üzerine tartışmalar',
        explain:
          'İİT Fıkıh Akademisi gibi başlıca kurumlar geleneksel banka faizini {{riba}} sayar. Buna karşılık azınlıkta kalan bazı çağdaş âlimler ve Mısır’daki kimi tarihî fetvalar düzenlenmiş banka mevduatlarının bundan farklı olduğunu savunmuştur.',
      },
    },
    interaction: {
      amount: { label: 'Başlangıç sermayesi' },
      years: { label: 'Yıl' },
      rate: { label: 'Faiz oranı' },
      profitShare: { label: 'Yatırımcı kâr payı' },
      outcome: { label: 'Girişim sonucu' },
    },
    schoolsDiffer: [
      {
        topic: 'Riba el-Fadlın klasik altı emtia ötesine genişletilmesi',
        positions: [
          { school: 'Hanefî & Hanbelî', view: 'Ölçü/tartı birliği ve ortak cins üzerinden diğer mallara da geniş kıyas uygularlar.' },
          { school: 'Mâlikî & Şâfiî', view: 'Kıyası özellikle para birimleri (altın/gümüş/nakit) ve temel veya depolanabilir gıda maddeleriyle sınırlarlar.' },
        ],
      },
      {
        topic: 'Modern banka faizi',
        positions: [
          { school: 'Çoğunluk kurulları (İİT Akademisi, AAOIFI)', view: 'Faizli banka kredi ve mevduatlarını {{riba-al-nasiah}} olarak sınıflandırır.' },
          { school: 'Azınlık / Tarihî kurumsal fetvalar', view: 'Bazı müftüler (örneğin Mısır’da devlet tasarruf sertifikalarına dair kimi fetvalar) düzenlenmiş getirileri sömürücü tefecilikten ayırmıştır.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik hukukçular altın dinar ve gümüş dirhem ödünçleri ile emtia takasını inceledi. Modern âlimler itibari para, enflasyon endekslemesi ve düzenlenmiş banka faizini tartışmaktadır; İslami finans sektörü genel olarak faiz yasağı temelinde işler.',
    verify: {
      'quran-riba-refs': 'Kur’an’daki riba ayetlerinin kesin numaraları (genellikle Bakara 2:275-280 ve Âl-i İmrân 3:130) ve ifadeleri.',
      'bank-interest-debate': 'Banka faizine ilişkin Mısır kurumsal fetvalarının tarihî kronolojisi ve kapsamı.',
    },
    quiz: {
      q1: {
        prompt: 'Riba el-Nesîe ile Riba el-Fadl arasındaki temel fark nedir?',
        options: {
          a: 'Riba el-Nesîe borçta vade farkıdır; Riba el-Fadl aynı emtianın peşin ama eşitsiz takasıdır',
          b: 'Riba el-Nesîe yalnızca altını, Riba el-Fadl yalnızca kâğıt parayı kapsar',
          c: 'Her iki terim de gönüllü bağış anlamına gelir',
        },
        explanation: 'Nesîe borçta vade karşılığı fazlalıktır; Fadl ise aynı malın peşin dengesiz değişimidir.',
      },
      q2: {
        prompt: 'İhmal olmaksızın -%20 zarar oluştuğunda, faizli kredi ile kâr-zarar ortaklığında ne olur?',
        options: {
          a: 'Her ikisinde de borçlu anapara artı faiz öder',
          b: 'Kredide borçlu yine anapara + faiz borçludur; ortaklıkta mali zararı sermaye sahibi üstlenir',
          c: 'Ortaklıkta çalışan yatırımcıya ceza öder',
        },
        explanation: 'Kredi sonuçtan bağımsız geri ödeme dayatır; ortaklık getiriyi ve zararı gerçek sonuca bağlar.',
      },
      q3: {
        prompt: 'Başlıca uluslararası fıkıh kurumları geleneksel banka faizini nasıl değerlendirmektedir?',
        options: {
          a: 'Oybirliğiyle tavsiye ederler',
          b: 'Çoğunluk yasaklanmış riba olarak sınıflandırır, ancak bazı azınlık görüşleri de mevcuttur',
          c: 'Her bankaya %5 faiz uygulama zorunluluğu getirirler',
        },
        explanation: 'İİT Fıkıh Akademisi gibi kurumlar bunu riba saymakla birlikte azınlık tartışmalarının varlığını da kayda geçirir.',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Garar: Sözleşmelerde Aşırı Belirsizlik',
    oneLine:
      'İslam sözleşme hukuku konu, fiyat veya teslimatta aşırı belirsizlik (garar) taşıyan anlaşmaları geçersiz kılar; günlük hayatta kaçınılmaz olan küçük belirsizliklere ise müsamaha gösterir.',
    steps: {
      s1: {
        title: 'Garar ne anlama gelir?',
        explain:
          '{{gharar}}, sözleşmede alıcının ne aldığını, malın var olup olmadığını veya teslim edilip edilemeyeceğini bilmediği aşırı belirsizlik ya da tehlikedir.',
        ruleCard: {
          gloss: 'Aşırı sözleşmesel belirsizlik',
          ruling: 'Büyük garar ivazlı sözleşmeleri geçersiz kılar; küçük garar hoş görülür.',
        },
      },
      s2: {
        title: 'Belirsizliğin üç temel kaynağı',
        explain:
          'Fakihler bir satışı onaylamadan önce üç unsuru denetler: Konu belli midir? Fiyat açık mıdır? Teslimat satıcının kontrolünde midir?',
      },
      s3: {
        title: 'Yasaklanan klasik örnekler',
        explain:
          'Ders kitaplarında ağır {{gharar}} örnekleri arasında “hâlâ denizdeki balığı” satmak, belirtilmemiş gelecekteki ürünü satmak veya içindekinin bilinmediği kapalı bir sandığı satmak yer alır.',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: 'bilinmeyen unsur yok',
            subject: 'konu belirsiz',
            price: 'fiyat belirsiz',
            delivery: 'teslimat belirsiz',
          };
          if (c === 'fish') return 'Denizdeki balık satışı: Varlık ve teslimat belirsiz → Geçersiz (büyük garar).';
          if (c === 'crop') return 'Özelliksiz doğmamış mahsul satışı → Geçersiz (büyük garar).';
          if (c === 'car') return `Araba satışı (${u === 'none' ? 'tam şartname belirli → Geçerli' : `${uLabels[u] ?? u} → Geçersiz`}).`;
          if (c === 'rental') return 'Değişken su kullanımı içeren sabit aylık kira → İzin verilir (kaçınılmaz küçük garar).';
          return 'Kesin kalite, ağırlık ve teslim tarihi belirlenmiş standart Selem vadeli satışı → Geçerli istisna.';
        },
      },
      s4: {
        title: 'Küçük garara izin verilir',
        explain:
          'Hukuk pragmatiktir: klasik fakihler, bir odayı kiralarken kiracının içeceği her damla suyu ölçmemek gibi kaçınılmaz küçük belirsizliklere (garar-ı yesîr) izin vermiştir.',
        ruleCard: {
          gloss: 'Küçük, kaçınılmaz belirsizlik',
          ruling: 'Günlük ticaret ve kiralamaların işleyebilmesi için hoş görülür.',
        },
      },
      s5: {
        title: 'Geçerli vadeli sözleşmeler: Selem ve İstisnâ’',
        explain:
          'Henüz üretilmemiş veya hasat edilmemiş mallar {{salam}} (peşin ödenen tarım vadeli satışı) ya da {{istisna}} (sipariş üzerine imalat) yoluyla satılabilir; çünkü kesin şartnameler muğlaklığı ortadan kaldırır.',
      },
    },
    interaction: {
      contract: {
        label: 'Sözleşme örneği',
        options: {
          fish: 'Hâlâ denizdeki balık',
          crop: 'Belirsiz gelecek hasat',
          car: 'Araba satışı (özelleştir)',
          rental: 'Kira + küçük su kullanımı',
          salam: 'Belirli Selem vadeli satış',
        },
      },
      unknown: {
        label: 'Ne belirsiz?',
        options: { none: 'Hiçbiri', subject: 'Konu', price: 'Fiyat', delivery: 'Teslimat' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Küçük ile büyük garar arasındaki sınırın katılığı',
        positions: [
          { school: 'Mâlikî', view: 'Küçük belirsizlikler içeren bağlı unsurlara ve teberru (hibe) işlemlerine daha geniş müsamaha gösterme eğilimindedir.' },
          { school: 'Şâfiî & Hanbelî', view: 'Satım sözleşmesi kurulurken konunun ve bedelin bilinmesi şartını biçimsel olarak daha sıkı uygular.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik hukuk metinleri doğmamış hayvan veya tartılmamış mahsul gibi pazar satışlarını sınardı. Modern âlimler aynı garar ölçütünü türev ürünler, opsiyonlar, sigorta ve dijital ganimet kutularına uygular.',
    quiz: {
      q1: {
        prompt: 'Bir satışta aşırı garardan kaçınmak için hangi üç unsur açık olmalıdır?',
        options: {
          a: 'Konu, fiyat ve teslim edilebilirlik',
          b: 'Mürekkep rengi, gün ve alıcının yaşı',
          c: 'Banka şubesi, vergi numarası ve para birimi sembolü',
        },
        explanation: 'Hukukçular açık biçimde tanımlanmış mal, belirlenmiş fiyat ve teslim imkânı arar.',
      },
      q2: {
        prompt: 'İslam hukuku kira sözleşmesindeki kesin su tüketimi gibi kaçınılmaz küçük belirsizliğe nasıl yaklaşır?',
        options: {
          a: 'Tüm kira sözleşmelerini geçersiz kılar',
          b: 'Küçük garar (garar-ı yesîr) olarak hoş görülür',
          c: 'Kirayı ribaya dönüştürür',
        },
        explanation: 'Günlük ticaretin durmaması için küçük, önlenemez belirsizliğe izin verilir.',
      },
      q3: {
        prompt: 'Mahsul henüz mevcut olmamasına rağmen Selem vadeli sözleşmesi neden geçerlidir?',
        options: {
          a: 'Kesin cins, kalite, miktar ve tarih belirlemesi aşırı belirsizliği giderir',
          b: 'Çünkü vadeli satışlar tüm sözleşme kurallarından muaftır',
          c: 'Çünkü fiyata hasattan sonra karar verilir',
        },
        explanation: 'Tam peşin ödeme ve sıkı şartname muğlaklığı kontrol altına alır.',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Meysîr: Sıfır Toplamlı Kumar vs Değer Üretimi',
    oneLine:
      'İslam hukuku, gerçek ekonomik değer üretmeksizin bir tarafın yalnızca diğerinin kaybı üzerinden kazandığı sıfır toplamlı bahsi (meysîr) yasaklar.',
    steps: {
      s1: {
        title: 'Meysîr ne anlama gelir?',
        explain:
          '{{maysir}}, şans oyunları ve zahmetsiz kazançla bağlantılı Arapça bir kökten gelir; servetin salt şansa dayalı olarak el değiştirdiği kumarı ifade eder.',
        ruleCard: {
          gloss: 'Şans oyunu veya sıfır toplamlı bahis',
          ruling: 'Kazancın tamamen tesadüfe bağlı olduğu durumlarda klasik hukukta yasaktır.',
        },
      },
      s2: {
        title: 'Neden sıfır toplamlı transfer ticaretten ayrılır?',
        explain:
          'Bahiste toplam servet hiç artmaz — kazanan, diğerlerinin kaybettiğini alır. Ticarette veya {{mudarabah}}da ise risk, gerçek mal veya faydalı hizmet üretimine eşlik eder.',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return 'Gerçek varlık / girişim eklendi: Emek ve mallar sayesinde toplam değer büyür — sıfır toplamlı havuzdan değer üreten zincire dönüşür.';
          }
          return 'Bahis modu: 3 oyuncu 100’er koyar; 1 kişi 300 alır, 2 kişi 100’er kaybeder. Yaratılan net toplumsal değer = 0.';
        },
      },
      s3: {
        title: 'Ortak havuz nasıl üretken bir zincire dönüşür?',
        explain:
          'Sermayeyi gerçek bir mal veya hizmete — buğday sevkiyatı, üretim ya da karşılıklı risk paylaşımı ({{takaful}}) — bağladığınızda ekonomik yapı tamamen değişir.',
        ruleCard: {
          gloss: 'Reel ekonomi değişimi',
          ruling: 'Ticari risk, mallar, hizmetler veya üretken girişimlerle bağlantılı olduğunda meşrudur.',
        },
      },
      s4: {
        title: 'Spekülasyon vs ticari riskten korunma (hedging)',
        explain:
          'Her tüccar fiyat değişimleriyle karşılaşır. Hukukçular gerçek stok tutmaktan doğan meşru ticari riski, teslimat niyeti olmayan salt fiyat bahislerinden ayırır.',
      },
      s5: {
        title: 'Tartışmalı modern vakalar',
        explain:
          'Günümüzde âlimler türev ürünleri (vadeli işlem, opsiyon), geleneksel ticari sigortayı, piyangoları ve dijital ganimet kutularını {{maysir}} ve {{gharar}} ölçütleriyle tartışmaktadır.',
        ruleCard: {
          gloss: 'Çağdaş finansal sözleşmeler',
          ruling: 'Yoğun tartışma konusudur; çoğunluk salt spekülatif türevleri reddeder ve sigorta yerine tekâfülü önerir.',
        },
      },
    },
    interaction: {
      mode: {
        label: 'Yapı',
        options: { wager: 'Sıfır toplamlı bahis', venture: 'Üretken girişim' },
      },
      realAsset: { label: 'Gerçek varlık / hizmet bağla' },
    },
    schoolsDiffer: [
      {
        topic: 'Geleneksel ticari sigorta ve modern türevler',
        positions: [
          {
            school: 'Çoğunluk İslami finans kurulları (İİT Akademisi, AAOIFI)',
            view: 'Ticari sigortayı ve nakdi uzlaşılan türevleri {{gharar}} ve {{maysir}} gerekçesiyle kusurlu görür; kooperatif {{takaful}} modelini tercih eder.',
          },
          {
            school: 'Azınlık hukukçular',
            view: 'Düzenlenmiş sigortanın büyük ölçekte gerçek riskleri havuzladığını ve eğlence kumarından farklı olarak {{maslahah}}ya hizmet ettiğini savunur.',
          },
        ],
      },
    ],
    classicalVsModern:
      'Klasik dönemde meysîr kuralları zar, ok çekilişi ve yarış bahislerini hedef alıyordu. Bugün aynı mercek borsa opsiyonlarına, vadeli işlemlere, kripto spekülasyonuna ve oyun içi ganimet kutularına uygulanmaktadır.',
    verify: {
      'quran-maysir-refs': 'Kur’an’daki meysîr referansları (genellikle Bakara 2:219 ve Mâide 5:90-91) için kesin ayet kontrolü.',
      'modern-maysir-cases': 'Oyun ganimet kutuları ve riskten korunma swapları hakkındaki ulusal fetva kurulu farklılıkları.',
    },
    quiz: {
      q1: {
        prompt: 'İslam hukukunda meysîri tanımlayan temel unsur nedir?',
        options: {
          a: 'Değer üretmeksizin bir tarafın şans yoluyla diğerinin kaybı üzerinden kazanması',
          b: 'Kârı belirsiz olan her türlü iş girişimi',
          c: 'Teslim edilen mallar üzerinden alınan sabit ticari kâr marjı',
        },
        explanation: 'Meysîr, üretken ticari riskten farklı olarak şansa dayalı sıfır toplamlı kumardır.',
      },
      q2: {
        prompt: 'Çoğunluk İslami finans kurulları geleneksel ticari sigortaya nasıl yaklaşır?',
        options: {
          a: 'Garar/meysîr eleştirisiyle kooperatif tekâfülü destekler, ancak azınlık bazı âlimler izin verir',
          b: 'Tüm âlimler onu zorunlu görür',
          c: 'Sigorta modern fıkıhta hiç tartışılmaz',
        },
        explanation: 'Görüşler farklıdır: ana akım kurullar karşılıklı tekâfülü savunurken bazı hukukçular düzenlenmiş sigortaya cevaz verir.',
      },
      q3: {
        prompt: 'Bir sermaye havuzunu bahisten çıkarıp meşru ticarete dönüştüren şey nedir?',
        options: {
          a: 'Daha renkli zarlar kullanmak',
          b: 'Sermayeyi gerçek mallara, hizmetlere veya karşılıklı yardımlaşmaya bağlamak',
          c: 'Kuralları katılımcılardan gizlemek',
        },
        explanation: 'Reel ekonomiyle veya karşılıklı dayanışmayla kurulan bağ sıfır toplamlı kumarın dışına çıkarır.',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: 'Sözleşme Geçerlilik Kapısı',
    oneLine:
      'İslam ticaret hukuku geniş sözleşme serbestisini esas alır ve anlaşmaları dört süzgeçten geçirir: ribasız, aşırı gararsız, meysîrsiz, meşru konu ve karşılıklı rıza.',
    steps: {
      s1: {
        title: 'Başlangıç noktası sözleşme serbestisidir',
        explain:
          'Yaygın bir yanılgı İslam hukukunun yalnızca kısa bir ortaçağ sözleşmeleri listesine izin verdiğidir. Çoğunluk hukukçular açık bir yasak devreye girmedikçe ticari işlemlerin serbestliğini temel kural kabul eder.',
        ruleCard: {
          gloss: 'Muamelatta aslî serbesti ilkesi',
          ruling: 'Yeni ticari sözleşmeler temel yasaklardan ve haksızlıktan kaçındıkları sürece geçerlidir.',
        },
      },
      s2: {
        title: 'Kapı 1: Riba yok',
        explain:
          'İlk kontrol: Sözleşme bir {{qard}} üzerinden faiz veya ödenmemiş borçta bileşik gecikme cezası alıyor mu? Evetse ilk kapı kırmızıya döner.',
      },
      s3: {
        title: 'Kapı 2: Aşırı Garar yok',
        explain:
          'İkinci kontrol: Konu, fiyat ve teslimat makul ölçüde açık mı? Küçük belirsizlikler geçer; büyük muğlaklık {{gharar}} uyarısını tetikler.',
      },
      s4: {
        title: 'Kapı 3: Meysîr yok',
        explain:
          'Üçüncü kontrol: Mal veya hizmetin gerçek bir değişimi mi söz konusu, yoksa bir tarafın yalnızca diğerinin kaybından kazandığı saf bir şans bahsi ({{maysir}}) mi?',
      },
      s5: {
        title: 'Kapı 4: Meşru konu ve karşılıklı rıza',
        explain:
          'Son kontrol: Her iki taraf da baskı veya hile olmaksızın özgürce rıza göstermiş midir ve konu çalıntı ya da yasak mal değil meşru bir varlık mıdır?',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': 'Hazır örnek: Peşin dizüstü bilgisayar satışı — Fiyat net, teslim edilen ürün, karşılıklı rıza. 4 kapının tamamından geçti!',
            'interest-loan': 'Hazır örnek: %12 faizli nakit kredi — Kapı 1 (Riba) nedeniyle reddedildi.',
            'mystery-box': 'Hazır örnek: Kapalı gizem kutusu — Kapı 2 (Aşırı Garar: bilinmeyen konu) nedeniyle reddedildi.',
            'lottery-ticket': 'Hazır örnek: Nakit piyango bileti — Kapı 3 (Meysîr) ve Kapı 2 (Garar) nedeniyle reddedildi.',
            'late-compound': 'Hazır örnek: Bileşik gecikme cezalı vadeli satış — Kapı 1 (vadesi geçmiş borçta Riba) nedeniyle reddedildi.',
            'valid-salam': 'Hazır örnek: Şartları belirlenmiş buğday Selem sözleşmesi — Kesin şartname ve peşin ödeme sayesinde 4 kapıyı da geçti!',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba',
              i.hasGharar && 'Garar',
              i.hasMaysir && 'Meysîr',
              i.unlawful && 'Konu / Rıza',
            ].filter(Boolean);
            return `Özel müdahale aktif — Takıldığı kapılar: ${fails.join(', ')}.`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: 'Hazır sözleşme',
        options: {
          'clean-sale': '1. Peşin dizüstü satış (Geçerli)',
          'interest-loan': '2. %12 nakit kredi (Riba hatası)',
          'mystery-box': '3. Kapalı gizem kutusu (Garar hatası)',
          'lottery-ticket': '4. Nakit piyango bileti (Meysîr hatası)',
          'late-compound': '5. Satış + bileşik gecikme cezası (Riba)',
          'valid-salam': '6. Belirli Selem mahsul (Geçerli)',
        },
      },
      hasRiba: { label: 'Faiz / gecikme cezası ekle' },
      hasGharar: { label: 'Ürün özelliklerini gizle' },
      hasMaysir: { label: 'Ödemeyi tamamen şansa bağla' },
      unlawful: { label: 'Baskı / meşru olmayan mal' },
    },
    schoolsDiffer: [
      {
        topic: 'Eklenen şartlarda sözleşme serbestisinin kapsamı',
        positions: [
          { school: 'Hanbelî (örn. İbn Teymiyye)', view: 'En geniş görüşü benimser: açıkça yasaklanmadıkça tarafların eklediği her şart geçerlidir.' },
          { school: 'Zâhirî (tarihî)', view: 'En dar yaklaşım: yalnızca metinlerde ismi geçen ek şartları geçerli kabul eder.' },
          { school: 'Hanefî, Mâlikî, Şâfiî', view: 'Orta yol yaklaşımı: bir şart sözleşmenin özüyle çelişmediği ve {{riba}}/{{gharar}} doğurmadığı sürece geçerlidir.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik kadı mahkemelerinde kusurlu bir sözleşme ya tamamen geçersiz (bâtıl) sayılır ya da kusurlu şart çıkarılarak düzeltilebilirdi (fâsid, özellikle Hanefî hukukunda). Modern İslami bankalar bu taramayı şer‘î danışma kurulu denetimleri ve AAOIFI standartlarıyla kurumsallaştırır.',
    quiz: {
      q1: {
        prompt: 'Çoğu hukukçuya göre ticari sözleşmeler için temel başlangıç ilkesi nedir?',
        options: {
          a: 'Riba veya aşırı garar gibi belirli bir yasak devreye girmedikçe serbesttir',
          b: 'MS 900 yılından önce var olmayan her modern sözleşme yasaktır',
          c: 'Yalnızca parasız takasa izin verilir',
        },
        explanation: 'Çoğunluk hukukçular riba, büyük garar, meysîr ve baskı yoksa geniş sözleşme serbestisi tanır.',
      },
      q2: {
        prompt: 'Kilitli bir kutu içindeki belirsiz bir eşyanın satışını hangi kapı engeller?',
        options: { a: 'Kapı 2: Aşırı Garar', b: 'Kapı 1: Riba el-Nesîe', c: 'Hiçbiri — gizem kutuları tüm kapılardan geçer' },
        explanation: 'Tanımlanmamış bir şeyi satmak aşırı sözleşme belirsizliği (garar) doğurur.',
      },
      q3: {
        prompt: 'Riba, garar ve meysîr olmasa bile Kapı 4 neyi doğrulamak zorundadır?',
        options: {
          a: 'Karşılıklı rızayı ve meşru bir sözleşme konusunu',
          b: 'Alıcının bir banka olmasını',
          c: 'Fiyatın her yıl iki katına çıkmasını',
        },
        explanation: 'Geçerli bir sözleşme özgür iradeyle rızayı ve meşru, teslim edilebilir bir konuyu gerektirir.',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Mudârebe & Müşâreke Ortaklıkları',
    oneLine:
      'İslam ortaklık hukuku tek taraflı sermaye finansmanını (Mudârebe) karma sermayeli ortak girişimden (Müşâreke) ayırır; kârı anlaşılan oranlara, zararı ise sermaye payına bağlar.',
    steps: {
      s1: {
        title: 'İki klasik özkaynak ortaklığı yapısı',
        explain:
          'Faizli krediler olmadan İslam ticareti {{mudarabah}} (sermayedar + işletmeci ortak) ve {{musharakah}} (ortak sermayeli girişim) üzerine kurulmuştur.',
        ruleCard: {
          gloss: 'Güvene dayalı finansman ve ortak girişim şirketi',
          ruling: 'Faizli ticari kredilere meşru alternatiflerdir.',
        },
      },
      s2: {
        title: 'Başlangıç sermayesini kim sağlar?',
        explain:
          '{{mudarabah}}da yalnızca Ortak A ({{rabb-al-mal}}) 100.000 sermaye koyar, B ({{mudarib}}) yönetir. {{musharakah}}da ise her iki taraf da sermaye koyar (örneğin 60.000 ve 40.000).',
      },
      s3: {
        title: 'Kâr önceden anlaşılan oranla paylaşılır',
        explain:
          'Her iki sözleşmede de sabit parasal getiri garanti etmek yasaktır. Ortaklar bunun yerine gerçekleşen kâr üzerinden yüzde oranı (ör. 60/40) belirler.',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudârebe' : 'Müşâreke';
          if (pnl >= 0) {
            return `${label} (+%${out}): ${pnl.toLocaleString()} tutarındaki kâr A için %${ratio} (${Math.round((pnl * ratio) / 100).toLocaleString()}) ve B için %${100 - ratio} (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) olarak paylaşılır.`;
          }
          return `${label} (%${out} zarar): ${type === 'mudarabah' ? 'Ortak A mali zararın %100’ünü üstlenir; B karşılıksız emeğini kaybeder.' : Math.abs(pnl).toLocaleString() + ' zarar kesin olarak 60/40 sermaye payına göre (60 bin / 40 bin) paylaşılır.'}`;
        },
      },
      s4: {
        title: 'Zarar sermaye mülkiyetini takip eder',
        explain:
          'Kusurlu ihmal olmadıkça her mali zarar kesinlikle sermaye sahipliğini izler: {{mudarabah}}da %100 yatırımcıya, {{musharakah}}da ise katılımcı oranına (ör. 60/40) yüklenir.',
      },
      s5: {
        title: 'Modern konut finansmanında Azalan Müşâreke',
        explain:
          'Modern İslami bankalar konut alımında {{musharakah}}yı “Azalan Müşâreke”ye uyarlamıştır: banka ve müşteri mülke ortak olur, müşteri kira öder ve bankanın payını kademeli olarak satın alır.',
      },
    },
    interaction: {
      kind: {
        label: 'Ortaklık',
        options: {
          mudarabah: 'Mudârebe (%100 / %0 sermaye)',
          musharakah: 'Müşâreke (%60 / %40 sermaye)',
        },
      },
      ratio: { label: 'Ortak A kâr payı' },
      outcome: { label: 'Girişim sonucu' },
    },
    schoolsDiffer: [
      {
        topic: 'Müşârekede kâr oranı sermaye oranından farklı olabilir mi?',
        positions: [
          { school: 'Hanefî & Hanbelî', view: 'Ortaklardan biri ek yönetim emeği sunuyorsa kâr oranının sermaye oranından farklılaşmasına izin verir (zarar ise daima sermayeye göredir).' },
          { school: 'Mâlikî & Şâfiî', view: 'Genel olarak hem kârın hem de zararın konulan sermaye oranıyla birebir eşleşmesini şart koşar.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik mudârebe ve müşâreke İpek Yolu ve Akdeniz kervanlarını finanse etmiştir. Modern bankalar denetim maliyetleri nedeniyle KOBİ’lerde daha az, ancak konut ve proje finansmanında Azalan Müşârekeyi yaygın biçimde kullanır.',
    verify: {
      'hanafi-profit-ratio': 'Hanefî hukukunda yönetici olmayan ortağın kâr payının sermaye payını aşıp aşamayacağına dair ince şartlar.',
    },
    quiz: {
      q1: {
        prompt: 'Mudârebe ile Müşâreke arasındaki temel fark nedir?',
        options: {
          a: 'Mudârebede sermayeyi bir taraf koyar; Müşârekede her iki taraf da sermaye koyar',
          b: 'Mudârebe sabit faiz alır; Müşâreke almaz',
          c: 'Müşâreke kâr paylaşımını yasaklar',
        },
        explanation: 'Mudârebe saf sermaye sahibi ile işletmeciyi, Müşâreke ise ortak sermaye yatırımcılarını birleştirir.',
      },
      q2: {
        prompt: '60%/40% sermayeli bir Müşâreke ihmal olmaksızın 10.000 zarar ederse bu zarar nasıl paylaşılır?',
        options: {
          a: 'Serbestçe seçilen kâr oranına göre',
          b: '6.000 A tarafından, 4.000 B tarafından (sermaye payına orantılı)',
          c: '%100 yönetici tarafından',
        },
        explanation: 'Çoğunluk fıkıh görüşünde Müşârekedeki mali zarar kesinlikle sermaye katkısını takip eder.',
      },
      q3: {
        prompt: 'Azalan Müşâreke İslami konut finansmanında nasıl uygulanır?',
        options: {
          a: 'Banka ve müşteri mülke ortak olur; müşteri kira öder ve bankanın hisselerini aşamalı olarak devralır',
          b: 'Müşteri hiçbir zaman malik olmaz',
          c: 'Banka değişken faizli nakit kredi verir',
        },
        explanation: 'Ödemeler, bankanın kalan hissesi için kira ile mülkiyet payı satın alımını birleştirir.',
      },
    },
  },

  'm2-3-ijara': {
    title: 'İcâre: Mülkiyeti Koruyarak Kullanımı Kiralamak',
    oneLine:
      'İcârede malik hukuki mülkiyeti ve büyük yapısal riskleri elinde tutarken, varlığın faydalı kullanımını (menfaatini) kararlaştırılan kira bedeli karşılığında kiracıya devreder.',
    steps: {
      s1: {
        title: 'Varlığın kendisini değil, kullanımını satmak',
        explain:
          '{{ijara}}, bir varlığın yararını (intifa hakkını) belirli süre ve kira karşılığında kiralamaktır. Kiraya veren mülkiyeti elinde tuttuğu için kira, gerçek bir varlığı erişilebilir kılmanın karşılığıdır.',
        ruleCard: {
          gloss: 'Kullanım hakkının veya hizmetin kiralanması',
          ruling: 'Varlık, süre ve kira açıkça tanımlandığında meşrudur.',
        },
      },
      s2: {
        title: 'Kullanım akar; mülkiyet sabit kalır',
        explain:
          'Kiracı aracı sürer ve kira öderken hukuki mülkiyet kiraya verende kalır — bu durum, borçlunun ilk günden malik olduğu kredili alımdan ayrılır.',
      },
      s3: {
        title: 'Bir arıza çıkarsa kim öder?',
        explain:
          'Mülkiyet sorumluluk getirdiği için malik büyük yapısal bakımları ve tam zayi riskini üstlenir. Kiracı ise günlük yakıtı ve kötü kullanımdan doğan zararları öder.',
        ruleCard: {
          gloss: 'Gelir hakkı risk sorumluluğunu izler',
          ruling: 'Kirayı haklı kılmak için malik, mülkiyete bağlı onarımları üstlenmelidir.',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return 'Yapısal / mülkiyet kusuru: Malik (kiraya veren) onarımı öder; kiracının kusuru olmaksızın varlık kullanılamaz hale gelirse kira durur.';
          }
          if (dmg === 'misuse') {
            return 'Kiracının kötü kullanımı / ihmali: Hasar dikkatsizlikten doğduğu için onarımı kiracı karşılar.';
          }
          return 'Onarım maliyetini kimin üstlendiğini görmek için yukarıdan bir bakım olayı seçin.';
        },
      },
      s4: {
        title: 'İcâre ve İktinâ: Mülkiyet devirli finansal kiralama',
        explain:
          'Modern İslami bankalar kirayı genellikle ayrı bir nihai hibe veya satış vaadiyle birleştirir ({{ijara-wa-iqtina}}). Her ikisini tek bir bağlayıcı maddede birleştirmek tartışmalıdır.',
        ruleCard: {
          gloss: 'Mülkiyet devriyle sonuçlanan kiralama',
          ruling: 'AAOIFI tarafından devir ayrı bir hibe veya satış senediyle yapıldığı takdirde kabul edilir.',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? 'Satın almalı kiralama modu aktif: Kira sonunda ayrı bir hibe veya satış belgesi mülkiyeti kiracıya geçirir.'
            : 'Sade İcâre modu aktif: Süre bitiminde araç malike geri döner.',
      },
      s5: {
        title: 'Bankaların uzun vadeli kiraları yeniden belirleme yöntemi',
        explain:
          '15–25 yıllık konut kiralamalarında bankalar kirayı genellikle her 1–3 yılda bir piyasa göstergesine göre günceller; bu da değişken faizli konut kredilerine ne kadar benzediği tartışmasını doğurur.',
      },
    },
    interaction: {
      mode: {
        label: 'Kira modeli',
        options: {
          plain: 'Sade İcâre (malike iade)',
          iqtina: 'İcâre ve İktinâ (mülkiyet devri)',
        },
      },
      damageType: {
        label: 'Bakım olayı testi',
        options: {
          none: 'Normal çalışma',
          structural: 'Büyük motor / çatı arızası',
          misuse: 'Kiracının ihmalinden doğan hasar',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Kirayı gelecekteki bir mülkiyet devriyle birleştirmek',
        positions: [
          { school: 'AAOIFI & pek çok çağdaş kurul', view: 'Kira sözleşmesi ile nihai satış/hibe işleminin hukuken ayrı tutulması şartıyla {{ijara-wa-iqtina}}ya izin verir.' },
          { school: 'Eleştirmenler & sıkı klasik görüş', view: 'Birbirine şart koşulmuş iki sözleşmeyi birleştirmeye veya ağır bakım yükünü örtülü biçimde kiracıya kaydırmaya karşı uyarır.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik icâre işçi istihdamını, ev kiralamayı ve yük hayvanlarını düzenler; ağır onarımı malike yüklerdi. Modern bankalar bunu gayrimenkul ve ekipman finansal kiralamasına uyarlamıştır.',
    verify: {
      'ijara-transfer': 'AAOIFI Şer‘î Standardı No. 9’da kiralamayı nihai mülkiyet devrinden ayıran kesin sözleşme şartları.',
    },
    quiz: {
      q1: {
        prompt: 'Geçerli bir İcârede varlığı kullanılabilir tutmak için gereken büyük yapısal onarımlardan kim sorumludur?',
        options: { a: 'Malik (kiraya veren)', b: 'Gizli ayıplar için bile daima kiracı', c: 'Hiçbir taraf sorumlu değildir' },
        explanation: 'Mülkiyeti elinde tuttuğu ve kira aldığı için yapısal bakımı malik üstlenir.',
      },
      q2: {
        prompt: 'İcâre ve İktinâyı sade İcâreden ayıran nedir?',
        options: {
          a: 'Süre sonunda mülkiyeti ayrı bir hibe veya satışla kiracıya devretmeyi içerir',
          b: 'Kira ödemesini yasaklar',
          c: 'Kiralamayı nakit borç kredisine çevirir',
        },
        explanation: 'İcâre ve İktinâ kiralamayı vade sonunda ayrı bir mülkiyet devri mekanizmasıyla eşler.',
      },
      q3: {
        prompt: 'Kiralanan varlıktaki hasarlardan kiracı ne zaman sorumlu olur?',
        options: {
          a: 'İhmali veya kötü kullanımı hasara yol açtığında',
          b: 'Hiçbir koşulda asla sorumlu olmaz',
          c: 'Küresel faiz oranları her değiştiğinde',
        },
        explanation: 'Kiracı malı emanet olarak tutar ve kusurlu ya da kötü kullanım zararlarını karşılar.',
      },
    },
  },

  'm2-4-salam': {
    title: 'Selem: Peşin Ödemeli Tarım Vadeli Finansmanı',
    oneLine:
      'Selem, alıcının gelecekteki hasatta teslim edilmek üzere standart mallar için bugün peşin tam ödeme yapmasına imkân tanıyarak çiftçiye faizli kredisiz işletme sermayesi sağlar.',
    steps: {
      s1: {
        title: 'Çiftçinin hasattan önce neden nakde ihtiyacı vardır?',
        explain:
          'Çiftçinin mahsul henüz var olmadan ekim sırasında tohum ve sulama için nakde ihtiyacı vardır. Faizli borç {{riba}}yı tetikler; belirsiz hasat satışı ise {{gharar}} doğurur.',
      },
      s2: {
        title: 'Sözleşme anında peşin tam ödeme',
        explain:
          '{{salam}} sözleşmesinde çoğunluk kuralına göre alıcı sözleşme anında bedelin %100’ünü peşin öder. Karşılığında çiftçi hasat vaktinde kesin miktarda ürün teslim etmeyi taahhüt eder.',
        ruleCard: {
          gloss: 'Standart mislî malların peşin ödemeli vadeli satışı',
          ruling: 'Bedel peşin ödenip nitelikler tam belirlendiğinde mevcut olmayan mal yasağının meşru istisnasıdır.',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `Peşin ödeme: ${tons} ton × ${price}/ton = Sözleşme imzalanırken ${(tons * price).toLocaleString()} ödendi.`;
        },
      },
      s3: {
        title: 'Katı şartnameler Gararı ortadan kaldırır',
        explain:
          '{{gharar}}dan kaçınmak için sözleşme cinsi, kalite derecesini, kesin ağırlık veya hacmi, teslim tarihini ve yerini belirtmeli ve tek bir tarlaya bağlı olmayan mislî malları kapsamalıdır.',
        dynamicNote: (i) =>
          i.vagueSpec
            ? 'GEÇERSİZ: Belirsiz şartnamelerle Selem sözleşmesi aşırı garar nedeniyle başarısız olur!'
            : 'GEÇERLİ: Cins (kırmızı durum buğdayı), 1. kalite, kesin tonaj ve hasat teslim tarihinin tümü sabitlendi.',
      },
      s4: {
        title: 'Bileşik borç artışı olmaksızın hasatta teslimat',
        explain:
          'Hasat zamanı çiftçi üzerinde anlaşılan çuvalları depoya teslim eder. Kendi tarlasının verimi düşerse aynı kalitedeki ürünü piyasadan tamamlayıp teslim eder.',
      },
      s5: {
        title: 'Emtia finansmanında Paralel Selem',
        explain:
          'İslami bankalar “Paralel Selem” kullanır: bir sözleşmede çiftçilerden mahsulü peşin alırlar ve tamamen bağımsız ikinci bir sözleşmeyle eşdeğer gelecek teslimatı satarlar.',
      },
    },
    interaction: {
      tons: { label: 'Miktar' },
      price: { label: 'Ton başına fiyat' },
      vagueSpec: { label: 'Muğlak şartname' },
    },
    schoolsDiffer: [
      {
        topic: 'Selem bedeli sözleşme meclisinde hemen ödenmeli midir?',
        positions: [
          { school: 'Hanefî, Şâfiî, Hanbelî', view: 'Gelecekteki bir borcu gelecekteki başka bir borçla takas etmemek için sözleşme oturumunda %100 peşin ödeme şart koşarlar.' },
          { school: 'Mâlikî', view: 'Fiyat artışı olmaksızın üç güne kadar (veya örfe göre kısa bir süre) kısa gecikmeye izin verir.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik dönemde Selem Medine’de hurma, tahıl ve kervan ticaretini destekliyordu. Günümüzde bankalar ve tarım kuruluşları ekim girdileri ve hasat finansmanı için Selem ve Paralel Selem kullanmaktadır.',
    quiz: {
      q1: {
        prompt: 'Selem faizli borç olmadan bir çiftçiye nasıl destek olur?',
        options: {
          a: 'Alıcı daha sonra teslim edilecek tanımlı mahsuller için sözleşme anında %100 peşin ödeme yapar',
          b: 'Çiftçi hasattan sonra %12 faizle nakit borç alır',
          c: 'Ne fiyat ne de miktar önceden belirlenir',
        },
        explanation: 'Peşin ödeme çiftçiye işletme sermayesi sağlarken ürün hasatta teslim edilir.',
      },
      q2: {
        prompt: 'Bir Selem sözleşmesinde kalite ve miktar belirsiz bırakılırsa ne olur?',
        options: {
          a: 'Aşırı garar nedeniyle sözleşme geçersiz/kusurlu hale gelir',
          b: 'Alıcı iki kat fiyata istediği miktarı seçer',
          c: 'Hiçbir şey değişmez',
        },
        explanation: 'Cins, derece, miktar ve teslimat zamanının kesin belirtilmesi zorunludur.',
      },
      q3: {
        prompt: 'Mâlikî mezhebi Selem’in peşin ödeme kuralında nasıl ayrılır?',
        options: {
          a: 'Diğerleri derhal ödeme isterken ~3 güne kadar gecikmeye izin verir',
          b: 'Selem sözleşmesini tamamen yasaklar',
          c: 'Tüm ödemenin hasattan sonra yapılmasına izin verir',
        },
        explanation: 'Hanefî, Şâfiî ve Hanbelîler mecliste ödeme şartı koyarken Mâlikîler kısa süre tanır.',
      },
    },
  },

  'm2-5-istisna': {
    title: 'İstisnâ’: İmalat ve Aşamalı İnşaat Finansmanı',
    oneLine:
      'İstisnâ’, bedelin tamamını baştan ödemek yerine inşaat ilerledikçe aşamalı ödemelerle özel bir bina veya ekipman sipariş edilmesini sağlar.',
    steps: {
      s1: {
        title: 'Henüz mevcut olmayan bir varlığı sipariş etmek',
        explain:
          'Hazır stok satın almaktan farklı olarak gemi, makine veya binalar tasarıma göre inşa edilmelidir. {{istisna}}, çalışmalar başlamadan önce planları ve teknik şartnameyi sabitler.',
        ruleCard: {
          gloss: 'İmalat veya inşaat eser sözleşmesi',
          ruling: 'Detaylı şartname ile meşrudur; ödemeler peşin, aşamalı veya vadeli olabilir.',
        },
      },
      s2: {
        title: 'İstisnâ’ ile Selem nasıl farklılaşır?',
        explain:
          '{{salam}} standart ürünler için genellikle %100 peşin ödeme gerektirir. Hanefî {{istihsan}}ından doğan {{istisna}} ise inşaat ilerledikçe hakediş/aşama ödemelerine olanak tanır.',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Aşamalı İstisnâ’ modu: 4 kattan ${m} kat tamamlandı (denetim sonrası %${m * 25} ödendi).`
            : `Tam peşin modu (Selem benzeri): 4 kattan ${m} kat inşa edilmişken Adım 0’da %100 peşin ödenmiş olması müşterinin karşı taraf riskini artırır.`;
        },
      },
      s3: {
        title: 'Aşamalı denetim ve hak ediş ödemesi',
        explain:
          'Her doğrulanan aşama — temel, kaba yapı, tesisat, anahtar teslimi — bir ödeme dilimini serbest bırakarak tamamlanmamış bir iş için erken ödeme yapma riskini azaltır.',
      },
      s4: {
        title: 'Tamamlama ve ayıp riskini kim taşır?',
        explain:
          'Resmî kabul ve teslim gerçekleşene kadar şantiye riskleri, malzemeler ve işçilik kusurları imalatçının üzerindedir. Onaylı teslimden sonra risk müşteriye geçer.',
      },
      s5: {
        title: 'Altyapı finansmanında Paralel İstisnâ’',
        explain:
          'Bankalar hastaneler, enerji santralleri ve konut projeleri için sıklıkla Paralel {{istisna}} uygular: müteahhitle bir inşaat sözleşmesi ve nihai alıcıyla bağımsız ikinci bir sözleşme kurarlar.',
      },
    },
    interaction: {
      milestones: { label: 'İnşaat aşamaları' },
      payMode: {
        label: 'Ödeme planı',
        options: {
          staged: 'Aşamalı hakedişler (İstisnâ’)',
          upfront: 'Tam peşin (Selem tarzı)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'İstisnâ’nın müstakil bir sözleşme olarak klasik tanınması',
        positions: [
          { school: 'Hanefî', view: '{{istihsan}} ve ticari örf ({{urf}}) yoluyla {{istisna}}yı ayrı ve geçerli bir sözleşme olarak tanır.' },
          { school: 'Mâlikî, Şâfiî, Hanbelî (klasik)', view: 'Sipariş imalatını ya peşin ödemeli {{salam}}a ya da yalnızca işçilik {{ijara}}sına bağlardı; modern fakihlerin çoğu Hanefî yaklaşımını benimser.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik istisnâ’ sipariş üzerine çalışan zanaatkârları, aletleri ve gemi yapımını kapsardı. Günümüzde AAOIFI Standardı No. 11 büyük gayrimenkul ve İstisnâ’ sukuk projelerini düzenlemektedir.',
    verify: {
      'istisna-standard': 'AAOIFI Standardı No. 11 kapsamında gecikme cezası şartlarının kesin sınırları.',
    },
    quiz: {
      q1: {
        prompt: 'İstisnâ’ ödemesi Selem’den nasıl ayrılır?',
        options: {
          a: 'İstisnâ’ aşamalı veya vadeli ödemelere izin verirken Selem genellikle baştan tam peşin ödeme gerektirir',
          b: 'İstisnâ’ teslimden sonraki 10 yıl boyunca ödemeyi yasaklar',
          c: 'Hiçbir fark yoktur',
        },
        explanation: 'Esnek aşamalı hakediş ödemeleri İstisnâ’yı büyük inşaat ve üretim projeleri için uygun kılar.',
      },
      q2: {
        prompt: 'İstisnâ’yı başlangıçta bağımsız bir sözleşme olarak öne çıkaran klasik mezhep hangisidir?',
        options: { a: 'Hanefî', b: 'Zâhirî', c: 'İngiliz Teamül Hukuku' },
        explanation: 'Hanefî hukukçular bunu istihsan ve yerleşik ticari teamül ile temellendirmiştir.',
      },
      q3: {
        prompt: 'Nihai denetim ve teslimattan önce imalat kusuru veya şantiye hasarı riskini kim taşır?',
        options: {
          a: 'İmalatçı / yüklenici',
          b: 'Anahtar tesliminden önce dahi müşteri',
          c: 'Şehir belediyesi',
        },
        explanation: 'Eser tamamlanıp teslim edilene kadar risk üretici veya müteahhittedir.',
      },
    },
  },
};
