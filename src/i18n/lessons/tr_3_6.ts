import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const TR_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: 'Zekât: Nisab Eşiği ve Dağıtım',
    oneLine:
      'Zekât, bir kamerî yıl (havl) boyunca belirli bir eşik (nisab) üzerinde tutulan net birikim ve ticaret varlıkları üzerinden alınan yıllık %2,5’lik zorunlu bir malî yükümlülük olup sekiz sınıfa ulaştırılır.',
    steps: {
      s1: {
        title: 'İsteğe bağlı bağış değil, zorunlu bir mali sütun',
        explain:
          '{{zakat}}, İslam’da atıl serveti dolaşıma sokmayı ve serveti biriktirip dondurmak yerine kırılgan kesimleri desteklemeyi amaçlayan zorunlu bir mali yükümlülüktür.',
        ruleCard: {
          gloss: 'Uygun servet üzerinden yıllık zorunlu pay',
          ruling: 'Bir kamerî yıl boyunca nisabın üzerinde tutulan nakit ve ticari malda %2,5 zorunludur.',
        },
      },
      s2: {
        title: 'Adım 1: Nisab eşiğini kontrol etmek',
        explain:
          'Yalnızca {{nisab}} eşiğini aşan net servet zekâta tabidir. Klasik ölçü olarak kabaca 85 g altın veya 595 g gümüş değerine eşittir; vadesi gelmiş kısa vadeli borçlar düşülür.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? 'altın nisabı' : 'gümüş nisabı';
          return `Zekâta tabi net varlık: $${z.net.toLocaleString()} (${stdLabel} ~ $${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Nisab üzerinde.' : 'Nisab altında — ödenecek zekât = 0.'}`;
        },
      },
      s3: {
        title: 'Adım 2: Tam bir kamerî yıl (Havl)',
        explain:
          'Varlıkların bir tam kamerî yıl ({{hawl}}) boyunca {{nisab}} üzerinde kalması gerekir. Oturulan ana konut, meslek aletleri ve tarım/hayvancılık ayrı kurallara tabidir.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return 'Havl tamamlanmadı: Nisab üzerinde tam bir kamerî yıl dolmadan zekât gerekmez.';
          return z.aboveNisab
            ? `Havl doldu ve eşik aşıldı: %2,5 tutar = $${z.due.toLocaleString()}.`
            : 'Havl doldu ancak net varlık nisabın altında: ödenecek zekât 0.';
        },
      },
      s4: {
        title: 'Adım 3: Sekiz kanala akan %2,5 pay',
        explain:
          'Zekât vacip olduğunda %2,5’lik pay Kur’an’da sayılan sekiz kategoriye aktarılır: fakirler, düşkünler, tahsildarlar, kalpleri ısındırılacaklar, köle/esir kurtarma, borçlular, kamu/dinî hayır hizmetleri ve yolda kalmış yolcular.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `$${z.due.toLocaleString()} tutarı sekiz kanala yönlendirilir (örnekleme amacıyla kanal başına yaklaşık $${Math.round(z.due / 8).toLocaleString()}).`
            : 'Bu rakamlarla ödeme yok — dağıtımı görmek için nisabı geçip havl seçeneğini açın.';
        },
      },
      s5: {
        title: 'Modern varlıklar: hisseler, emeklilik ve takılar',
        explain:
          'Çağdaş standartlar banka bakiyelerine ve kripto varlıklara %2,5 uygular; hisselerde ise al-sat için piyasa değerini, uzun vadeli yatırımda ise şirketin zekâta tabi dönen varlık oranını (~%25–30) esas alır.',
      },
    },
    interaction: {
      cash: { label: 'Nakit ve birikimler' },
      goldSilver: { label: 'Altın / gümüş varlığı' },
      tradeStock: { label: 'Ticaret malı stoku' },
      debts: { label: 'Kısa vadeli borçlar' },
      hawl: { label: '1 kamerî yıl (Havl) tamamlandı' },
      nisabStd: {
        label: 'Nisab ölçütü',
        options: { silver: 'Gümüş (~595 g)', gold: 'Altın (~85 g)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Nakit birikimler için Altın vs Gümüş nisab ölçütü',
        positions: [
          { school: 'Hanefî & sosyal yardım odaklı âlimler', view: 'Daha fazla yoksula destek ulaşması için daha düşük olan gümüş {{nisab}}ını (~595 g) tercih eder.' },
          { school: 'Pek çok modern kurul', view: 'Günümüzde gerçek refah düzeyini daha istikrarlı yansıttığı gerekçesiyle altın {{nisab}}ını (~85 g) kullanır.' },
        ],
      },
      {
        topic: 'Düzenli takılan şahsi altın ve gümüş ziynet eşyaları',
        positions: [
          { school: 'Mâlikî, Şâfiî, Hanbelî', view: 'Olağan ölçülerde şahsi kullanım için takılan ziynet eşyalarını zekâttan muaf tutar.' },
          { school: 'Hanefî', view: '{{nisab}}ı aşan şahsi altın ve gümüş takıları yıllık zekât hesabına dahil eder.' },
        ],
      },
    ],
    classicalVsModern:
      'Tarihsel olarak zekât Beytülmal ve yerel yardım ağları aracılığıyla toplanırdı. Günümüzde birkaç devlet zekâtı yasayla toplar (Suudi Arabistan, Pakistan, Malezya); ülkelerin çoğunda ise bireyler kendileri hesaplayıp doğrudan ya da kurumlar eliyle ulaştırır.',
    verify: {
      'nisab-values': 'Gram karşılıklarının (altın ~85 g / gümüş ~595 g) kesinliği ve güncel piyasa dönüşümleri.',
      'debt-deduction': 'Uzun vadeli borçların düşülüp düşülmemesi konusunda cari taksit vs toplam borç arasındaki mezhep farkları.',
      'quran-9-60': 'Sekiz zekât sınıfını sıralayan ayetin (Tevbe 9:60) kesin ifadesi.',
    },
    quiz: {
      q1: {
        prompt: 'Nakit, altın/gümüş ve ticari mal stokları için standart yıllık zekât oranı nedir?',
        options: { a: '%2,5', b: '%20', c: 'Tüm bireysel maaşlardan %10' },
        explanation: 'Bir yıl boyunca nisab üzerinde tutulan para ve ticaret malları %2,5’e tabidir (tarım ve hayvancılık farklı oranlara sahiptir).',
      },
      q2: {
        prompt: '4.000 $ nakit parası olan bir kişi hangi durumda zekâtla yükümlü değildir?',
        options: {
          a: 'Net serveti seçilen nisab eşiğinin altındaysa veya parayı tam bir kamerî yıl (havl) elde tutmamışsa',
          b: 'Şehirde yaşıyorsa',
          c: 'Nakde hiçbir zaman zekât düşmez',
        },
        explanation: 'Hem nisab eşiğinin aşılması hem de bir kamerî yıl (havl) şartının gerçekleşmesi gerekir.',
      },
      q3: {
        prompt: 'Zekât fonlarının aktarılacağı kaç temel hak sahibi sınıf belirtilmiştir?',
        options: {
          a: 'İki sınıf',
          b: 'Sekiz sınıf (fakirler, düşkünler, borçlular, yolda kalmışlar vb.)',
          c: 'Sınırsız genel otoyol bütçeleri',
        },
        explanation: 'Klasik hukuk zekât dağıtımını bu belirlenmiş sekiz kategoriyle sınırlar.',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Vakıf: Sürekli Hayır Kurumları',
    oneLine:
      'Bir vakıf, gelir getiren bir varlığı kalıcı bir güven fonuna hapseder; böylece anapara korunurken yalnızca yıllık getirisi kuşaklar boyu okulları, hastaneleri veya kamu hizmetlerini finanse eder.',
    steps: {
      s1: {
        title: 'Anaparayı koru, yalnızca gelirini harca',
        explain:
          '{{waqf}}, kalıcı anapara ile tekrarlayan geliri birbirinden ayırır. Vakfedildikten sonra arazi, dükkân veya meyve bahçesi satılamaz, miras bırakılamaz ve kamulaştırılamaz.',
        ruleCard: {
          gloss: 'Kalıcı hayır ve kamu hizmeti vakfı',
          ruling: 'Anapara güven altında bozulmadan kalır; net gelir vakfedenin belirlediği amacı finanse eder.',
        },
      },
      s2: {
        title: 'Tarihî şehirler kamu hizmetlerini nasıl finanse etti?',
        explain:
          'Klasik İslam şehirlerinde tüccarlar ve yöneticiler ücretsiz hastaneleri, aşevlerini, kütüphaneleri ve el-Karaviyyîn ile el-Ezher gibi üniversiteleri yaşatmak için çarşılar, çiftlikler ve hamamlar vakfettiler.',
      },
      s3: {
        title: 'Tek seferlik bağış vs 100 yıllık vakıf',
        explain:
          'Sıradan bir bağış anaparasını hemen tüketir. Bir {{waqf}} ise istikrarlı yıllık gelir (ör. yılda %5) üretir ve 20. yıldan sonra tek seferlik bağışın kümülatif etkisini aşar.',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `${yr}. yılda tek seferlik bağış: 1. yılda $100.000 bir kez harcandı; kalan anapara = $0, toplam kümülatif etki = $100.000.`;
          }
          return `${yr}. yılda vakıf: $100.000 anapara bozulmadan duruyor; %5 yıllık getiriyle toplam destek $${waqfTotal.toLocaleString()} tutarına ulaştı.`;
        },
      },
      s4: {
        title: 'Mütevelliler ve vakfiye katılığı',
        explain:
          'Bir yönetici ({{mutawalli}}) mülkü idare eder ve dağıtım yapmadan önce bakım masraflarını karşılar. Klasik vakfiyeler neredeyse değiştirilemezdi; bu durum müsadereye karşı kalkan sağlasa da bazen fonları eski amaçlara kilitledi.',
      },
      s5: {
        title: 'Vakıflar vs modern hayır vakıfları',
        explain:
          'Modern vakıf ve dernekler tüzel kişiliğe sahiptir ve portföylerini serbestçe yeniden yönlendirir. Güncel yasalar bu esnekliği yakalamak için para vakıfları ve Vakıf Sukuku modellerini benimsemektedir.',
      },
    },
    interaction: {
      years: { label: 'Zaman ufku' },
      model: {
        label: 'Model',
        options: { waqf: 'Vakıf (anapara korunur)', donation: 'Sıradan bağış (tek harcama)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Vakfın hemen geri dönülmez olup olmadığı ve “para vakfının” meşruluğu',
        positions: [
          { school: 'Ebû Hanîfe vs öğrencileri ve çoğunluk', view: 'Ebû Hanîfe başlangıçta vefata kadar geri dönülebilirlik tanımıştı; Ebû Yûsuf, eş-Şeybânî ve Mâlikî/Şâfiî/Hanbelî çoğunluğu ise ilandan itibaren bağlayıcı saydı.' },
          { school: 'Osmanlı Hanefîleri & modern kurullar vs erken kısıtlama', view: 'Bazı klasik âlimler vakfı taşınmazlarla sınırlarken, Osmanlı mahkemeleri ve modern kurullar anapara korundukça para vakfını onayladı.' },
        ],
      },
    ],
    classicalVsModern:
      'Osmanlı zirve döneminde vakıflar devlet vergileri dışında okulların, hastanelerin ve su yollarının büyük bölümünü finanse etti. 19–20. yüzyıllarda birçok devlet bunları merkezîleştirdi; bugün para vakfı fonları sivil hayırseverliği yeniden canlandırıyor.',
    verify: {
      'hanafi-irrevocability': 'Ebû Hanîfe ile iki önde gelen öğrencisi arasındaki erken Hanefî geri dönülebilirlik tartışmasının ayrıntıları.',
      'waqf-universities': 'el-Karaviyyîn (859) ve el-Ezher’in (970) kuruluş tarihleri ve erken vakfiye kayıtları.',
    },
    quiz: {
      q1: {
        prompt: 'Bir vakıftaki başlangıç anapara varlığına (meyve bahçesi veya bina gibi) ne olur?',
        options: {
          a: 'Kalıcı bir güven fonunda korunur ve yalnızca getirisi harcanır',
          b: 'İlk yıl satılıp hemen harcanır',
          c: 'Her yıl uzak kuzenler arasında paylaştırılır',
        },
        explanation: 'Vakıf anaparayı devredilemez kılar ve düzenli gelirini yararlanıcılara aktarır.',
      },
      q2: {
        prompt: 'Klasik vakıf şartlarının katı değişmezliği zamanla nasıl bir denge sorunu doğurdu?',
        options: {
          a: 'Fonları yöneticilerin el koymasından korudu, ancak yeni kentsel ihtiyaçlara göre yönlendirmeyi zorlaştırdı',
          b: 'Okul yapılmasını yasakladı',
          c: 'Kurucuya faiz uygulanmasını şart koştu',
        },
        explanation: 'Değişmezlik zorla el koymaya karşı koruma sağlarken ekonomik uyumu sınırlayabiliyordu.',
      },
      q3: {
        prompt: 'Geliri dağıtmadan önce vakıf mülkünü kim yönetir ve bakımını finanse eder?',
        options: { a: 'Mütevelli (yönetici)', b: 'Borsa aracısı', c: 'Murabaha alıcısı' },
        explanation: 'Mütevelli vakfı idare eder, varlık bakımını sağlar ve kalan getiriyi dağıtır.',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Miras: Sabit Paylar Hukuku (‘İlmü’l-Ferâiz)',
    oneLine:
      'İslam miras hukuku mirasçı olmayanlara yönelik vasiyeti net terekenin üçte biriyle sınırlar ve kalanını eşler, anne-baba ve çocuklar arasında Kur’anî sabit kesirlere göre paylaştırır.',
    steps: {
      s1: {
        title: 'Borçlar ve vasiyet mirasçılardan önce gelir',
        explain:
          'Bir tereke ({{mirath}}) bölünmeden önce cenaze masrafları ve borçlar ödenir. Bir {{wasiyyah}} (vasiyet) mirasçı olmayanlara üçte bire (1/3) kadar bırakabilir; daha fazlası için mirasçıların onayı gerekir.',
        ruleCard: {
          gloss: 'Üçte bire kadar ihtiyari vasiyet',
          ruling: 'Mirasçı olmayanlar için net terekenin 1/3’ü ile sınırlıdır; bir mirasçıya vasiyet diğerlerinin rızasını gerektirir.',
        },
      },
      s2: {
        title: 'Eşler ve anne-baba sabit paylar alır',
        explain:
          'Eşler ve ebeveynler çocuk bulunup bulunmamasına göre sabit kesirler ({{faraid}}) alır: koca 1/2 (çocuk varsa 1/4), eş (kadın) 1/4 (çocuk varsa 1/8) ve anne 1/3 (çocuk ya da birden çok kardeş varsa 1/6) alır.',
      },
      s3: {
        title: 'Çocuklar ve 2:1 oranı',
        explain:
          'Oğul yoksa tek kız 1/2, iki veya daha fazla kız 2/3 paylaşır. Oğullar bulunduğunda oğullar ve kızlar kalanı 2:1 oranında paylaşır — klasik fıkıh bunu erkeğin zorunlu hane geçimi ({{nafaqah}}) yükümlülüğüyle ilişkilendirir.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return '‘Avl uygulandı: Sabit payların toplamı %100’ü aştığı için tüm kesirler orantılı olarak düşürüldü.';
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return 'Bu vaka uzman bir fakih incelemesi gerektirir (Redd, Ömeriyyetân, kardeş/büyükanne-dede veya eksik seçim).';
          }
          const labels: Record<string, string> = {
            husband: 'Koca',
            wife: 'Karı',
            mother: 'Anne',
            father: 'Baba',
            sons: 'Oğul(lar)',
            daughters: 'Kız(lar)',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label}: ${s.fractionLabel} ($${s.amount.toLocaleString()})`)
            .join(' | ');
        },
      },
      s4: {
        title: 'Paylar %100’ü aştığında: ‘Avl',
        explain:
          'Bazen sabit payların toplamı 1’i geçer — ör. koca (1/4), iki kız (2/3), anne (1/6) ve baba (1/6) toplamı 15/12 olur. {{awl}} yoluyla çoğunluk tüm sabit payları orantılı küçültür.',
        ruleCard: {
          gloss: 'Sabit paylar 1’i aştığında orantılı azaltım',
          ruling: 'Çoğunluk Sünni uzlaşı tüm sabit mirasçıların paylarını orantılı biçimde indirir.',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '‘Avl etkin! Toplam %100’e eşitlensin diye her sabit kesir orantılı olarak düşürüldü.';
          return 'Oğul = 0 ve Kız = 2 seçiliyken Koca + Anne + Baba’yı açarak canlı ‘Avl hesabını tetikleyin!';
        },
      },
      s5: {
        title: 'Karmaşık durumlar uzman âlim gerektirir',
        explain:
          'Asabe olmadan kalan artık ({{radd}}), çocuksuz eş + her iki ebeveyn (Ömeriyyetân) veya kardeş/büyükbaba içeren tereke incelikli kurallara tabidir; araç tahmin yürütmek yerine bunları uzman incelemesine işaretler.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? 'Bu vaka uzman bir miras hukukçusu tarafından incelenmek üzere işaretlenmiştir.'
            : 'Redd durumunun otomatik olarak işaretlendiğini görmek için yalnızca Koca + 1 Kız seçmeyi deneyin.';
        },
      },
    },
    interaction: {
      estate: { label: 'Net tereke' },
      wasiyyah: { label: 'Vasiyet (≤ 1/3)' },
      husband: { label: 'Koca' },
      wife: { label: 'Eş (Kadın)' },
      mother: { label: 'Anne' },
      father: { label: 'Baba' },
      sons: { label: 'Oğul sayısı' },
      daughters: { label: 'Kız sayısı' },
      outOfScope: { label: 'Kardeş / büyükanne-baba / tartışmalı vakalar' },
    },
    schoolsDiffer: [
      {
        topic: 'Orantılı azaltım (‘Avl) ve artığın iadesi (Redd)',
        positions: [
          { school: 'Sünni çoğunluk', view: 'Paylar 1’i aşarsa orantılı {{awl}} uygular; artık kaldığında ise (genellikle eş hariç veya şartlı olarak) sabit pay sahiplerine {{radd}} uygular.' },
          { school: 'İbn Abbas rivayeti & Ca‘ferî mezhebi', view: 'Ca‘ferî fıkhı {{awl}}ü reddeder ve eksikliği eşler ya da ebeveyn yerine belirli mirasçılara (kızlar, kız kardeşler) yükler.' },
        ],
      },
      {
        topic: 'Aynı derecedeki çocuklar arasında 2:1 oranı',
        positions: [
          { school: 'Klasik gerekçe', view: 'Erkeğin iki kat payını hukuken bağlayıcı {{nafaqah}} (aile geçimi) yükümlülüğüne bağlar; kadın ise malını tamamen kendine saklar.' },
          { school: 'Modern tartışmalar', view: 'Hukukçular ve reformcular değişen aile ekonomilerini tartışmaktadır; pek çok ülke Kur’anî oranları korurken sağlığında hibe yolunu da kullanmaktadır.' },
        ],
      },
    ],
    classicalVsModern:
      'Çoğu Müslüman çoğunluklu ülke — laik ticaret kanunlarına sahip olanlar dahil — aile mahkemelerinde Kur’anî miras kesirlerinin kanunlaştırılmış biçimlerini uygulayarak terekenin en az üçte ikisini aile için korur.',
    verify: {
      'wasiyyah-consent': '1/3’ü aşan vasiyetlere mirasçıların ne zaman onay verebileceğine dair mezhep nüansları.',
      'umariyyatayn-scope': 'Çocuksuz eş + baba + anne bulunan iki Ömeriyyetân vakasında annenin kalandan 1/3 alması.',
      'awl-ibn-abbas': 'Sahâbî İbn Abbas’ın ‘avl uygulamasını reddettiğine dair tarihî rivayetler.',
    },
    quiz: {
      q1: {
        prompt: 'Mirasçıların rızası olmadan vasiyet (wasiyyah) ile mirasçı olmayan birine net terekenin en fazla ne kadarı bırakılabilir?',
        options: { a: 'Üçte bire (1/3) kadar', b: 'Herhangi bir hayır kurumuna %100', c: '%0 — vasiyetler yasaktır' },
        explanation: 'Sabit aile paylarını korumak için borçlardan sonraki serbest vasiyet 1/3 ile sınırlandırılmıştır.',
      },
      q2: {
        prompt: 'Sabit paylar %100’ü aştığında (ör. koca + 2 kız + anne ve baba) Sünni çoğunluk hangi yöntemi uygular?',
        options: {
          a: '‘Avl — tüm sabit payları orantılı olarak düşürür',
          b: 'Bir bankadan nakit kredi çeker',
          c: 'Her şeyi en küçük çocuğa verir',
        },
        explanation: '‘Avl ortak paydayı yükselterek tüm kesirlerin toplamda %100’e oturmasını sağlar.',
      },
      q3: {
        prompt: 'Yalnızca bir eş (kadın) ve tek bir oğul hayatta kalırsa (borç ve vasiyet yoksa) ne olur?',
        options: {
          a: 'Eş 1/8 alır, oğul ise asabe olarak kalan 7/8’i alır',
          b: 'Eş 1/2 ve oğul 1/2 alır',
          c: 'Devlet terekeye el koyar',
        },
        explanation: 'Çocuk bulunduğu için eşe 1/8 düşer ve kalan 7/8’i oğul alır.',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Beytülmal: Tarihî Kamu Hazinesi',
    oneLine:
      'Klasik İslam maliye teorisi kamu gelirlerini ayrı kasalarda tutarak yoksullara ayrılmış zekâtı arazi, gümrük ve genel vergi gelirlerinden kesin biçimde ayırmıştır.',
    steps: {
      s1: {
        title: 'Hükümdarın şahsi kesesi değil, kamusal bir emanet',
        explain:
          '{{bayt-al-mal}} (“Mal Evi”) kamu hazinesi olarak işlev görüyordu. Fakihler fonların topluma ait olduğunu vurgulayarak yöneticilerin bunları özel mülk gibi kullanmasını yasaklamıştır.',
        ruleCard: {
          gloss: 'Klasik kamu hazinesi',
          ruling: 'Hükümdarın şahsi kesesi değil, amaçlarına göre ayrılmış kamu emanetidir.',
        },
      },
      s2: {
        title: 'Gelir kaynağına göre ayrılmış kasalar',
        explain:
          'Tek bir karışık genel bütçe yerine hukukçular sekiz sınıfa tahsisli {{zakat}} gelirini {{kharaj}}, {{fay}}, {{ushr}} ve {{jizya}} gibi genel gelirlerden ayırmıştır.',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Zekât Kasası: Varlıklı Müslümanlardan alınan %2,5 pay; hukuken 8 sınıfla sınırlıdır ve ayrı tutulur.',
            kharaj: 'Fey’ & Harac: Kadılar, askerler, sulama kanalları ve yolları finanse eden tarımsal arazi vergileri ve devlet arazisi gelirleri.',
            ushr: 'Öşür (‘Ushr): Sulama durumuna göre %5–10 tarım öşrü veya ticari sınır gümrük vergileri.',
            jizya: 'Cizye (Jizya): Askerlik muafiyeti ve koruma ile bağlantılı olarak çalışma gücüne sahip yetişkin gayrimüslim erkeklerden kademeli alınan tarihî baş vergisi (oranlar dönemlere göre değişmiştir).',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: 'Çift sütunlu kayıt defterleri (Cerîde)',
        explain:
          'Abbâsî maliye kâtipleri zimmete geçirmeyi önlemek için gelir ile gideri karşılaştıran ayrıntılı kayıt defterleri tutmuştur.',
      },
      s4: {
        title: 'Genel gelirler nereye harcanırdı?',
        explain:
          '{{zakat}} yoksullar ve borçlulara ayrılırken genel gelirler kadı ({{qadi}}) ve öğretmen maaşlarını, savunmayı, kervansarayları, kuyuları ve köprüleri finanse ederdi.',
      },
      s5: {
        title: 'Klasik teori vs tarihî mali gerçeklik',
        explain:
          'Pratikte daha sonraki hanedanlar savaş dönemlerinde kanun dışı pazar geçiş vergileri ({{mukus}}) koyarak veya iltizam usulüne başvurarak zaman zaman bu sınırları aşmıştır.',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? 'Modern bütçe merceği: Çoğu devlet gelir vergisi ve KDV’yi tek bir genel hazinede toplarken, Beytülmal fonları bölmeler halinde tutuyordu.'
            : 'Klasik ayrılmış kasa merceği: Bölmelendirme, zekât fonlarının saray veya askeri harcamalara kaydırılmasını önlüyordu.',
      },
    },
    interaction: {
      channel: {
        label: 'Gelir kanalını incele',
        options: {
          zakat: 'Zekât (%2,5 pay)',
          kharaj: 'Harac & Fey’ (arazi geliri)',
          ushr: 'Öşür (tarım / gümrük)',
          jizya: 'Cizye (tarihî koruma vergisi)',
        },
      },
      viewMode: {
        label: 'Karşılaştırma açısı',
        options: { classical: 'Klasik ayrılmış kasalar', modern: 'Modern birleşik devlet bütçesi' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Zekât ile genel Harac/Fey’ gelirlerinin kesin ayrımı',
        positions: [
          { school: 'Şâfiî & Hanbelî (örn. el-Mâverdî)', view: '{{zakat}}ın asla idari fonlara karışmaması için fiziksel olarak ayrı alt hazineler tutulmasını şart koşmuştur.' },
          { school: 'Pratik idari esneklik (Siyaset-i Şer‘iyye)', view: 'Acil açık durumlarında sonradan geri ödenmek şartıyla kasalar arası geçici aktarıma izin vermiştir — tartışmalı bir konudur.' },
        ],
      },
    ],
    classicalVsModern:
      'Beytülmal sosyal yardımı, bayındırlığı ve tahsisli dinî fonları tek çatı altında topluyordu. Modern devletler vergileri ve kamu borçlanmasını birleşik maliye bakanlıklarında merkezîleştirirken, bazen paralel zekât kurumları kurar.',
    verify: {
      'jizya-variation': 'Emevî, Abbâsî ve Osmanlı dönemlerinde cizyenin bölgesel oranları ve muafiyetleri.',
    },
    quiz: {
      q1: {
        prompt: 'Fakihler Beytülmal içinde Zekâtı Harac gelirinden neden ayrı tutuyordu?',
        options: {
          a: 'Çünkü Zekât hukuken sekiz sınıfla sınırlıdır ve genel saray masraflarına harcanamaz',
          b: 'Çünkü Zekât yalnızca tuz olarak ödenirdi',
          c: 'Kralların Zekâtı saraylara harcamasına izin vermek için',
        },
        explanation: 'Ayrıştırma, yoksullar için ayrılan fonların orduya veya saraya kaydırılmasını engellerdi.',
      },
      q2: {
        prompt: 'Tarihî vergi sistemlerinde Harac (Kharaj) neydi?',
        options: {
          a: 'Tarım arazilerinden alınan arazi vergisi',
          b: 'Araç kiralama gecikme cezası',
          c: 'Yanıltıcı reklam para cezası',
        },
        explanation: 'Harac kamu hizmetlerini finanse eden başlıca tarımsal arazi vergisiydi.',
      },
      q3: {
        prompt: 'Hukukçular “mükûs” (mukus) uygulamasına neden karşı çıkıyordu?',
        options: {
          a: 'Tüccarlara ve yoksullara yük getiren keyfi, şer‘î dayanağı olmayan pazar harçları oldukları için',
          b: 'Damgalı pirinç tartı ağırlıkları oldukları için',
          c: 'Yolcular için ücretsiz konaklama yerleri oldukları için',
        },
        explanation: 'Fakihler mükûsu meşru kanun dışı ek vergiler olarak eleştirmiştir.',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: 'Sukuk vs Geleneksel Tahvil',
    oneLine:
      'İlke olarak sukuk gerçek bir varlık ve onun getirileri üzerinde bölünmemiş mülkiyet payını temsil ederken, geleneksel tahviller faiz getiren saf borç senetleridir.',
    steps: {
      s1: {
        title: 'Tahviller neden riba sorununa yol açar?',
        explain:
          'Geleneksel tahvil alınıp satılabilen bir borç senedidir: yatırımcılar nakit ödünç verir ve vadeye kadar sabit veya değişken faiz alırlar; bu durum çoğunluk tarafından {{riba}} olarak sınıflandırılır.',
        ruleCard: {
          gloss: 'Oransal varlık mülkiyeti sertifikaları',
          ruling: 'Saf borçtan ziyade gerçek bir varlığın mülkiyetine veya intifa hakkına dayandığında meşrudur.',
        },
      },
      s2: {
        title: 'Sadece borç senedi değil, varlık mülkiyet payı',
        explain:
          '{{sukuk}} (tekili: {{sakk}}), somut bir varlığı satın alan veya kiralayan özel amaçlı bir şirket (SPV) üzerinden ihraç edilir. Her sertifika bu varlık üzerinde bölünmemiş ortak mülkiyet payını temsil eder.',
      },
      s3: {
        title: 'Getiriler yatırımcılara nasıl akar?',
        explain:
          'Bir {{sukuk}} el-{{ijara}} yapısında ihraççı varlığı geri kiralar ve kredi faizi yerine kira bedeli öder; SPV de bunu sertifika sahiplerine dağıtır.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `-%${drop} şokta tahvil: Varlık performansından bağımsız olarak ihraççı hâlâ kupon ve anaparanın %100’ünü ödemek zorundadır.`;
          }
          if (inst === 'sukuk-based') {
            return `-%${drop} şokta varlığa dayalı gibi görünen (asset-based) sukuk (yaygın uygulama): Nominal değerden geri alım taahhüdü temerrüt dışında getiriyi tahvile yaklaştırır.`;
          }
          return `-%${drop} şokta gerçek varlık destekli (asset-backed) sukuk: Gerçek varlıkla birlikte yatırımcı ödemesi %${payout} düzeyine iner.`;
        },
      },
      s4: {
        title: 'Nakit akışları düşerse ne olur?',
        explain:
          'Nakit akışı düşüş kaydırıcısını test edin: gerçek bir varlık destekli {{sukuk}}ta yatırımcılar yükselişi de düşüşü de paylaşır. Tahvil ise sabit bir borç alacağını korur.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return 'Şok uygulanmadı (%0). Risk emilimini karşılaştırmak için nakit akışı düşüşünü sürükleyin.';
          return inst === 'bond'
            ? `-%${drop} şok: Tahvil sahipleri tam sabit kuponu talep eder; ihraççı iflas edene dek tüm zararı üstlenir.`
            : inst === 'sukuk-based'
            ? `-%${drop} şok: Geri alım taahhütleri yatırımcıyı nominal değerden korumaya çalışır — tartışmalı alan burasıdır.`
            : `-%${drop} şok: Varlık destekli sukuk sahipleri orantılı düşüşü paylaşır ve doğrudan varlığa rücu hakkına sahiptir.`;
        },
      },
      s5: {
        title: 'İkincil piyasa alım satım kuralları',
        explain:
          'Çoğunluk standartlarına göre maddi varlıkları veya ortaklık hisselerini temsil eden {{sukuk}} piyasa fiyatından serbestçe işlem görür. Saf borç {{sukuk}}u ({{murabaha}} alacakları) ise genellikle nominal değer dışında alınıp satılamaz.',
      },
      s6: {
        title: '“Asset-Backed” vs “Asset-Based” tartışması',
        explain:
          'Eleştirmenler pek çok {{sukuk}}un tahvilleri taklit eden nominal geri alım taahhütleri kullandığını belirtir. 2008’de Taki Usmani bu tür anapara garantili ihraçları açıkça eleştirmiştir.',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? 'Şu an “Asset-Based” yapıyı görüyorsunuz: yatırımcı aslında varlığa el koymaktan çok ihraççının kredi gücüne güvenir.'
            : 'Geri alım taahhütlerinin tahvillerle aradaki sınırı nasıl bulanıklaştırdığını görmek için “Asset-Based Sukuk”a geçin.',
      },
    },
    interaction: {
      instrument: {
        label: 'Enstrüman yapısı',
        options: {
          'sukuk-backed': 'Varlık Destekli Sukuk (Asset-Backed)',
          'sukuk-based': 'Varlık Tabanlı Sukuk (Asset-Based)',
          bond: 'Geleneksel Tahvil',
        },
      },
      cashFlowDrop: { label: 'Varlık nakit akışı düşüşü' },
    },
    schoolsDiffer: [
      {
        topic: 'Sukukta nominal değerden geri alım taahhütlerinin caiz olup olmadığı',
        positions: [
          { school: '2008 AAOIFI Yönergesi (Taki Usmani eleştirisi sonrası)', view: 'Mudârebe/Müşâreke sukukta nominal değer garantili geri alımı yasaklayarak çıkışların piyasa veya net varlık değerinden yapılmasını zorunlu kıldı.' },
          { school: 'Önceki uygulama & bazı bölgesel kurullar', view: 'Tahvil benzeri öngörülebilirlik sağlamak için belirli {{ijara}} yapılarında sabit satın alma taahhütlerine izin vermiştir.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik tüccarlar para transferi için kâğıt sakk kullanıyordu; modern sukuk ise (1990–2000’lerden bu yana) devlet ve şirket piyasaları için trust/SPV yapılarından yararlanır ve Nakheel ile Dana Gas uyuşmazlıklarında hukuken sınanmıştır.',
    verify: {
      'aaoifi-ss17': 'AAOIFI Yatırım Sukuku Şer‘î Standardı No. 17’nin kesin numaralandırması ve güncel revizyon durumu.',
      'usmani-2008': 'Taki Usmani’nin 2008’de piyasadaki sukukun risk paylaşımı standartlarını karşılamadığı yönündeki oran tahmini.',
      'sukuk-disputes': 'Nakheel (2009), East Cameron ve Dana Gas (2017–2018) davalarının hukuki ayrıntıları.',
    },
    quiz: {
      q1: {
        prompt: 'Klasik bir varlık destekli sukuk sertifikası neyi temsil eder?',
        options: {
          a: 'Gerçek bir varlık üzerindeki bölünmemiş mülkiyet veya intifa payını',
          b: 'Sabit faizli saf bir nakit krediyi',
          c: 'Hazine ihaleleri için bir piyango biletini',
        },
        explanation: 'Sukuk yatırımcı haklarını gerçek bir varlığın mülkiyetine veya kiralama gelirine bağlar.',
      },
      q2: {
        prompt: '2008’de Taki Usmani birçok sukuku neden eleştirdi?',
        options: {
          a: 'Çünkü nominal değerden geri alım taahhütleri tahvil gibi anaparayı fiilen garanti ediyordu',
          b: 'Çünkü sukuk gayrimenkulde hiç kullanılmaz',
          c: 'Çünkü Hanefî mezhebi kâğıt sertifikaları yasaklar',
        },
        explanation: 'Ortaklık sukukunda anapara garantisi vermek risk paylaşımını etkisizleştirir.',
      },
      q3: {
        prompt: 'Hangi sukuk ikincil piyasada nominal değerinin altında veya üstünde serbestçe alınıp satılamaz?',
        options: {
          a: 'Yalnızca saf nakit borçları temsil eden sukuk (ör. saf Murabaha alacakları)',
          b: 'Maddi varlıklar üzerine İcâre sukuku',
          c: 'Fabrika ortaklık hissesi sukuku',
        },
        explanation: 'Saf borç senetlerinin iskontolu veya primli ticareti kısıtlı borç satışı kurallarına takılır.',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Tekâfül: Karşılıklı Risk Paylaşımı',
    oneLine:
      'Tekâfül, risklerin ticari satışını bağışa (teberru) dayalı ortak bir dayanışma havuzuyla değiştirir; fazla kalan bakiye hissedarlara değil katılımcılara aittir.',
    steps: {
      s1: {
        title: 'Fakihler geleneksel sigortayı neden sorguladı?',
        explain:
          'Pek çok hukukçu ticari sigortanın {{gharar}} (belirsiz bir olaya bağlı tazminat) ve {{maysir}} (hasar olmazsa sigortacının kazanması) içerdiğini değerlendirir.',
        ruleCard: {
          gloss: 'Karşılıklı kooperatif dayanışma havuzu',
          ruling: 'Teberru (bağış) havuzu ve şeffaf işletmeci vekâletiyle çoğu kurul tarafından caiz görülür.',
        },
      },
      s2: {
        title: 'Katkılar havuza teberru (karşılıklı bağış) olarak girer',
        explain:
          '{{takaful}}da üyeler katkı paylarını poliçe sahiplerinin ortak mülkiyetindeki bir risk havuzuna {{tabarru}} olarak öderler.',
      },
      s3: {
        title: 'İşletmeci havuzu şeffaf ücretle (Vekâlet) yönetir',
        explain:
          'Ayrı bir işletmeci, hasar dosyalarını ve poliçeleri {{wakala}} vekâlet sözleşmesiyle sabit ücret karşılığında (veya yatırım kârından {{mudarabah}} payıyla) yönetir, ancak havuza sahip olmaz.',
      },
      s4: {
        title: 'Hasarın düşük olduğu yıllarda fazla nereye gider?',
        explain:
          'Hasar oranını düşürün: {{takaful}}da fazla bakiye ortak havuzda kalır veya katılımcılara iade edilir; geleneksel sigortada ise hissedar kârına dönüşür.',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `Hasarlar (%${claims}) net primleri aşıyor: sigorta şirketi hissedar rezervlerinden karşılıyor.`
              : `Hasarlar (%${claims}) havuzu aşıyor: işletmeci %${deficit} açığı kapatmak için gelecekteki fazlalardan geri ödenmek üzere faizsiz kredi (Karz-ı Hasen) sağlıyor.`;
          }
          return isConv
            ? `%${claims} hasarla geleneksel model: %${surplus} fazla sigorta şirketinin ticari kârı olur.`
            : `%${claims} hasarla Tekâfül modeli: %${fee} Vekâlet ücreti; %${surplus} fazla ortak havuzda kalır / katılımcılara döner.`;
        },
      },
      s5: {
        title: 'Hasarlar havuzu aşarsa ne olur?',
        explain:
          'Hasarları %90+ üzerine çıkarın: havuz tükendiğinde işletmeci genellikle gelecekteki fazlalardan geri ödenmek üzere faizsiz bir borç ({{qard}}) sağlar.',
      },
      s6: {
        title: 'Tüm âlimler geleneksel sigorta konusunda hemfikir değildir',
        explain:
          'İİT ve {{aaoifi}} {{takaful}}u desteklerken, Mustafa ez-Zerkâ gibi azınlıkta kalan bazı âlimler düzenlenmiş modern sigortanın meşru bir toplumsal iş birliği sayıldığını savunmuştur.',
      },
    },
    interaction: {
      model: {
        label: 'Sigorta modeli',
        options: { takaful: 'Tekâfül (Ortak Havuz)', conventional: 'Geleneksel Sigortacı' },
      },
      claimRate: { label: 'Çekilen yıllık hasarlar' },
    },
    schoolsDiffer: [
      {
        topic: 'Geleneksel ticari sigortanın statüsü vs Tekâfül',
        positions: [
          { school: 'İİT Akademisi & AAOIFI çoğunluğu', view: 'Sabit primli sigortayı {{gharar}}, {{maysir}} ve faizli rezervler nedeniyle geçersiz bularak {{takaful}}u teşvik eder.' },
          { school: 'Azınlık fakihler (örn. Mustafa ez-Zerkâ)', view: 'Modern sigortanın istatistiksel olarak gerçek riskleri havuzladığını ve toplumsal dayanışma işlevi gördüğünü savunur.' },
        ],
      },
    ],
    classicalVsModern:
      'Modern öncesi toplumlarda ortak tazminat dayanışması (‘âkile) ve esnaf sandıkları kullanılırdı. Modern Tekâfül 1979’da Sudan’da ve 1984’te Malezya’da başlayarak bugün AAOIFI ve IFSB çerçevesinde gelişmiştir.',
    verify: {
      'takaful-models': 'Malezya, Körfez ve Sudan’daki Vekâlet, Mudârebe ve hibrit Tekâfül modellerinin dağılımı.',
      'conventional-minority': 'Mustafa ez-Zerkâ ve Mısır Dâru’l-İftâ’nın ticari sigortaya dair görüşleri.',
    },
    quiz: {
      q1: {
        prompt: 'Tekâfül içinde katılımcılar katkı paylarını hangi sıfatla öderler?',
        options: {
          a: 'Ortak katılımcı havuzuna yapılan teberru (karşılıklı bağış / taahhüt) olarak',
          b: 'Sigortacıya sabit faiz getiren bir kredi olarak',
          c: 'İşletmecinin hisse senetlerini satın alma olarak',
        },
        explanation: 'Katkıları teberru olarak nitelendirmek ticari belirsizlik (garar) değişimini ortadan kaldırır.',
      },
      q2: {
        prompt: 'Saf bir Vekâlet modelinde hasarlar ve ücretler sonrası kalan teknik fazla kime aittir?',
        options: { a: 'Ortak havuza / katılımcılara', b: 'Şahsen düzenleyici kuruma', c: 'Yalnızca saklama bankasına' },
        explanation: 'Teknik fazla hissedarlara değil katılımcılara döner.',
      },
      q3: {
        prompt: 'Ağır hasar yıllarında geçici bir havuz açığını Tekâfül işletmecisi nasıl karşılar?',
        options: {
          a: 'Gelecekteki fazlalardan geri ödenecek faizsiz bir Karz-ı Hasen kredisiyle',
          b: 'Poliçe sahiplerine bileşik faiz yansıtarak',
          c: 'Bildirilmiş tüm hasar dosyalarını iptal ederek',
        },
        explanation: 'AAOIFI standartları faizsiz bir Karz-ı Hasen destek mekanizması öngörür.',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: 'Bir İslami Bankanın İç Yapısı & Yönetişim',
    oneLine:
      'Bir İslami banka, anapara garantili cari hesapları risk paylaşımlı yatırım kasalarından ayırır, işlemleri bir Şer‘î Danışma Kurulu üzerinden süzer ve uygunsuz gelirleri hayır kurumlarına arındırır.',
    steps: {
      s1: {
        title: 'Yönetimin üzerinde yer alan denetim kurulu',
        explain:
          'Her lisanslı İslami banka, sözleşmeleri onaylamak ve hesapları denetlemek üzere genellikle 3–5 âlimden oluşan bağımsız bir Şer‘î Danışma ve Denetim Kurulu (SSB) atar.',
        ruleCard: {
          gloss: 'Bağımsız şer‘î denetim kurulu',
          ruling: 'Ürünleri önceden onaylamak ve uygulama sonrası denetimleri gerçekleştirmekle görevlidir.',
        },
      },
      s2: {
        title: 'Fonları yatırıma yönlendirmeden önce iki süzgeç',
        explain:
          'Sermaye çift kapıdan geçer: önce yasaklı sektörler (alkol, kumar, silah, faizli kredi) elenir, ardından hisse senetlerinde borçluluk oranı sınırları kontrol edilir.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'AAOIFI Standardı Katmanı: Faizli borç piyasa değerinin ≤ %30’u olmalı ve kaçınılmaz küçük uygunsuz gelir (< %5) hayır işlerine arındırılmalıdır.'
            : 'Başlıca İslami hisse endekslerinin kullandığı sayısal eşikleri görmek için “AAOIFI Standardı Katmanı”nı açın.',
      },
      s3: {
        title: 'Birbirinden çok farklı iki mevduat kasası',
        explain:
          'Cari hesaplar bir {{qard}} kasasında tutulur (%100 anapara garantili, %0 getiri). Yatırım hesapları ise bir {{mudarabah}} kasasına girer: kâr paylaşılır ve anapara zarara açıktır.',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'SSB her sözleşme akışını lansmandan önce inceler ve bağımsız bir yıllık uygunluk raporunu imzalar.',
            screening: 'Tarama kapısı fon akışından önce yasak faaliyetleri ve aşırı borçlu şirketleri bloke eder.',
            deposits: 'Cari hesap = Karz (anapara garantili, %0 getiri). Yatırım hesabı = Mudârebe (kâr paylı, teorik olarak sermaye risk altında).',
            audit: 'Bir şube sözleşme sırasını bozarsa (mal edinmeden satma gibi), o gelir arındırma kanalından hayır kurumlarına aktarılır.',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: 'Yıllık şer‘î denetim ve gelir arındırma (tezhir)',
        explain:
          'Yıl sonu denetimlerinde bir şubenin sözleşme sırasını atladığı veya arızi faiz geliri elde ettiği tespit edilirse, bu tutar hissedarlara değil hayır arındırma fonuna yönlendirilir.',
      },
      s5: {
        title: 'Ülkelere göre değişen yönetişim standartları',
        explain:
          '{{aaoifi}} (Bahreyn) ve {{ifsb}} (Malezya) küresel standartlar yayımlar; ancak denetim modelleri Malezya’daki merkezî kuruldan Körfez ve Birleşik Krallık’taki banka bazlı kurullara kadar çeşitlilik gösterir.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'AAOIFI yönetişim standartları bağımsız SSB’ler, iç şer‘î denetim birimi ve şeffaf kamuyu aydınlatma gerektirir.'
            : 'Eleştirmenler bankaların kendi SSB’lerine ücret ödemesinden doğabilecek çıkar çatışmasına dikkat çekerek merkezî kurulları savunmaktadır.',
      },
    },
    interaction: {
      department: {
        label: 'Bir birimi incele',
        options: {
          ssb: 'Şer‘î Kurul (SSB)',
          screening: 'Yatırım Tarama Kapısı',
          deposits: 'İki Mevduat Kasası',
          audit: 'Arındırma Kanalı',
        },
      },
      aaoifiOverlay: {
        label: 'AAOIFI standart katmanı',
        options: { off: 'Standart görünüm', on: 'AAOIFI katmanı' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Karma faaliyetli şirketlerin hisse senedi taraması (%30 borç / < %5 gelir eşiği)',
        positions: [
          { school: 'AAOIFI & büyük endeksler (S&P / Dow Jones / FTSE Sharia)', view: 'Faizli borç ~%30–33’ün altında kaldığında ve arızi uygunsuz gelir (< %5) hayır için arındırıldığında yatırıma izin verir.' },
          { school: 'Sıkı ilkesel tutum alan âlimler', view: 'Faiz ödeyen veya alan herhangi bir şirkette hisse tutmanın tamamen caiz olmadığını savunur.' },
        ],
      },
    ],
    classicalVsModern:
      'Klasik tüccarlar merkez bankalarını ve kısmi rezerv bankacılığını bilmiyordu. Modern İslami bankalar ulusal bankacılık çerçeveleri içinde 1960–1970’lerde (Mit Ghamr, Dubai Islamic Bank) ortaya çıkmıştır.',
    verify: {
      'ssb-mandate': 'Bahreyn, BAE, Malezya ve Birleşik Krallık’ta yasal SSB zorunlulukları ve kurul üye sayıları.',
      'aaoifi-ratios': 'Kesin AAOIFI tarama oranları (%30 faizli borç / < %5 uygunsuz gelir) ve endeks varyasyonları.',
      'jurisdiction-variation': 'Malezya’daki merkezî Şer‘î Danışma Konseyi vs banka bazlı kurullar.',
    },
    quiz: {
      q1: {
        prompt: 'Şer‘î denetimde yanlış sıralanmış bir sözleşmeden kâr elde edildiği tespit edilirse ne olur?',
        options: {
          a: 'Bozulmuş kâr hissedarlara değil, bir hayır arındırma fonuna aktarılır',
          b: 'Kâr prim olarak ikiye katlanır',
          c: 'Müşterilerden bileşik ceza tahsil edilir',
        },
        explanation: 'Arındırma işlemi uygunsuz geliri bankanın dağıtılabilir kârından çıkarır.',
      },
      q2: {
        prompt: 'Cari hesaplar Mudârebe yatırım hesaplarından nasıl ayrılır?',
        options: {
          a: 'Cari hesaplar anapara garantili Karz (%0 getiri) iken Mudârebe hesapları kârı ve riski paylaşır',
          b: 'Cari hesaplar sabit bileşik faiz öder',
          c: 'Yatırım hesapları kanunen sabit getiriyi garanti eder',
        },
        explanation: 'Hem anaparayı hem de sabit getiriyi garanti etmek hesabı faizli krediye dönüştürür.',
      },
      q3: {
        prompt: '1991’de Bahreyn’de kurulan AAOIFI’nin temel görevi nedir?',
        options: {
          a: 'İslami finans için şer‘î, muhasebe ve yönetişim standartları yayımlamak',
          b: 'Her ülke için altın dinar basmak',
          c: 'Küresel ceza mahkemesi olarak görev yapmak',
        },
        explanation: 'AAOIFI muhasebe, denetim ve sözleşme kurallarını uluslararası ölçekte standartlaştırır.',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: 'Ömer bin Abdülazîz ve Hazine Reformları (717–720)',
    oneLine:
      'Tarihî vekâyinameler, Emevî halifesi Ömer bin Abdülazîz’in seçkinlere verilen haksız tahsisleri iptal ettiğini, yeni Müslümanlardan alınan gayrimüslim vergilerini kaldırdığını ve artan zekâtı borçlara, evliliklere ve esir kurtarmaya yönlendirdiğini aktarır.',
    steps: {
      s1: {
        title: '717: Seçkinlerin el koyduğu mülklerin Hazineye iadesi',
        explain:
          'Ömer bin Abdülazîz (hd. 717–720) kısa süren hilafetinin başında Emevî seçkinlerine bağlanan maaş ve arazi imtiyazlarını iptal ederek mülkleri hak sahiplerine veya {{bayt-al-mal}}a iade etti.',
        ruleCard: {
          gloss: 'Kamu hazinesi dürüstlüğünün iadesi',
          ruling: 'Klasik tarihçiler II. Ömer’i keyfi vergi ve müsadereyi sınırlayan örnek yönetim olarak anar.',
        },
      },
      s2: {
        title: '718: Yeni Müslümanlardan cizyenin ve mükûs vergilerinin kaldırılması',
        explain:
          'Kayıtlar, II. Ömer’in Arap olmayan yeni ihtida etmiş Müslümanlardan alınmaya devam edilen {{jizya}}yı kaldırdığını, {{mukus}} pazar harçlarını lağvettiğini ve valilerin özel ticaret yapmasını yasakladığını bildirir.',
      },
      s3: {
        title: '719: Eyaletlerden zekât fazlası bildirilmesi',
        explain:
          'İbn Abdülhakem ve İbn Sa‘d gibi erken dönem tarihçileri, Kuzey Afrika ve Irak valilerinin yerel acil ihtiyaçlar karşılandıktan sonra bile {{zakat}} fonlarının arttığını yazdıklarını nakleder.',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `Tarih yazımı uyarısı (${yr}): Tarihçiler bu kayıtların modern nüfus sayımı istatistiklerinden ziyade örnek ahlaki anlatılara dayandığını ve 720 sonrasında halefi II. Yezîd’in birçok vergiyi geri getirdiğini vurgular.`;
          }
          const byYear: Record<number, string> = {
            717: '717: Tahta çıkış reformları — seçkinlere verilen araziler kamu hazinesine iade edildi; saray harcamaları keskin biçimde kısıldı.',
            718: '718: Mükûs pazar harçları kaldırıldı; yeni Müslümanlara cizye muafiyeti getirildi; maliyetli seferler durduruldu.',
            719: '719: Kuzey Afrika ve Irak hazinelerinde zekât fazlası rapor edildi; fonlar borçların ödenmesine ve evlilik desteğine yönlendirildi.',
            720: '720: Fonlar esir/kölelerin azadına tahsis edildi; sonraki rivayetler kuşlar için dağlara tahıl serpildiğini aktarır (menkıbe).',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720: Borçların ödenmesi, evlilikler ve esirlerin kurtarılması',
        explain:
          'Vekâyinameler II. Ömer’in dürüst borçluların borcunu kapatmayı, gençlerin {{nikah}} masraflarına destek olmayı ve esirleri özgürleştirmeyi emrettiğini aktarır — bunların hepsi meşru {{zakat}} kalemleridir.',
      },
      s5: {
        title: 'Dağlardaki kuşlar için tahıl rivayeti (menkıbe)',
        explain:
          'Ünlü bir sonraki dönem rivayeti II. Ömer’in kuşlar aç kalmasın diye dağ başlarına tahıl serptirdiğini anlatır. Tarihçiler bunu bir bütçe kaydından ziyade ahlaki bir kıssa olarak sınıflandırır.',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? 'Eleştirel mercek: Yaklaşık 2,5 yıllık yönetimin ardından 720’deki vefatından sonra halefleri mükûsu sıkça geri koydu ve kıtlıklar yeniden baş gösterdi.'
            : 'Vekâyiname merceği: Mali temizlikten toplumsal yeniden dağıtım anlatısına geçişi izlemek için zaman çizelgesini (717–720) sürükleyin.',
      },
    },
    interaction: {
      year: { label: 'Hilafet zaman çizelgesi' },
      viewPerspective: {
        label: 'Tarihsel bakış',
        options: { reforms: 'Kayıtlardaki reformlar', caveats: 'Tarih yazımı uyarıları' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'II. Ömer’in yeniden dağıtım modeli birebir kopyalanabilir mi?',
        positions: [
          { school: 'Klasik İslam iktisat tarihçileri', view: 'Yolsuzlukla mücadele, gerileyici harçların ({{mukus}}) kaldırılması ve etkin {{zakat}} yönetiminin tekrarlanabilir ilkeler olduğunu vurgular.' },
          { school: 'Modern iktisat tarihçileri', view: 'Kayıtların menkıbevi üsluptaki sanayi öncesi bir tarım imparatorluğundan geldiğini ve 720 sonrasında hızla tersine döndüğünü hatırlatır.' },
        ],
      },
    ],
    classicalVsModern:
      'II. Ömer merkez bankası veya meclis bütçesi olmayan bir tarım imparatorluğunu yönetiyordu ve doğrudan halife fermanlarına dayanıyordu — bu önlemlerin çoğu vefatından hemen sonra II. Yezîd döneminde geri alındı.',
    verify: {
      'umar-estates': 'II. Ömer’in şahsi gelirindeki düşüşe dair tarihî rakamların (~40.000 dinardan ~200’e indirildiği rivayeti) kontrolü.',
      'convert-tax': 'Mevâlî ihtida edenlerden cizyenin kaldırılması kararının bölgesel uygulanma derecesi ve tepkiler.',
      'chronicle-surplus': 'İbn Abdülhakem ve Ebû Ubeyd’deki fazlalık anlatılarının tam ifadesi ve coğrafyası (Basra vs Kuzey Afrika).',
      'grain-anecdote': 'Kuşlar için dağlara tahıl serpme rivayetinin isnat zinciri ve geç dönem aktarımı.',
    },
    quiz: {
      q1: {
        prompt: 'Tarihçiler II. Ömer’in kuşlar için dağlara tahıl serptiği anlatısını nasıl sınıflandırır?',
        options: {
          a: 'Denetlenmiş bir ekonomik istatistik değil, meşhur bir ahlaki menkıbe olarak',
          b: 'Modern bir merkez bankası tarım denetimi olarak',
          c: 'Bir Murabaha ticaret şartı olarak',
        },
        explanation: 'Tarih bilimi belgelenmiş vergi fermanları ile sonraki ahlaki kıssaları birbirinden ayırır.',
      },
      q2: {
        prompt: 'II. Ömer Arap olmayan yeni Müslümanları (mevâlî) etkileyen hangi vergi adaletsizliğini kaldırdı?',
        options: {
          a: 'İhtida ettikten sonra da onlardan cizye tahsil etmeye devam edilmesini',
          b: 'Tüccarların yazılı makbuz düzenlemesini',
          c: 'Zekâtın ayda iki kez alınmasını',
        },
        explanation: 'Bazı valiler yeni Müslümanlardan cizye almaya devam ediyordu; II. Ömer vergi eşitliği emretti.',
      },
      q3: {
        prompt: 'Yerel doğrudan yoksul yardımının ardından zekât fazlası kaldığında II. Ömer bunun nereye yönlendirilmesini istedi?',
        options: {
          a: 'Borçluların borcunun ödenmesi, evliliklerin desteklenmesi ve esirlerin kurtarılması',
          b: 'Şam’da lüks saraylar inşa edilmesi',
          c: 'Yıllık %15 faizle borç verilmesi',
        },
        explanation: 'Borçluları kurtarmak ve esirleri özgürleştirmek zekâtın açıkça belirtilen kanalları arasındadır.',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: 'Altın Çağ Ticaret Yolları ve Kredi',
    oneLine:
      '8–13. yüzyıllar arasında Müslüman ve çok dinli tüccar ağları yazılı ödeme emirleri (sakk, süftece), ortaklıklar ve vakıf altyapısı aracılığıyla İspanya’dan Çin’e kadar uzandı.',
    steps: {
      s1: {
        title: 'Ağır altın taşımadan ticaret yapmak',
        explain:
          'Çöller ve denizler boyunca altın dinar ve gümüş dirhem taşımak eşkıya ve batık riski doğuruyordu. Tüccarlar sarraflara ({{sarraf}}) ve yazılı ödeme emirlerine güveniyordu.',
        ruleCard: {
          gloss: 'Yazılı ödeme emirleri ve poliçeler',
          ruling: 'Ücretin kredi faizi değil nakliye veya döviz değişim hizmeti karşılığı olduğu durumlarda meşrudur.',
        },
      },
      s2: {
        title: 'Sakk (“Çek” kelimesinin atası)',
        explain:
          'Bir {{sakk}} (çoğulu: {{sukuk}}), ibraz edildiğinde belirli bir tutarın ödenmesini emreden yazılı bir belgeydi. 11. yüzyılda seyyah Nâsır-ı Hüsrev Basra tüccarlarının madeni para yerine kâğıtla ödeme yaptığını anlatmıştır.',
      },
      s3: {
        title: 'Süftece (şehirler arası poliçe)',
        explain:
          'Bir {{suftaja}} ile tüccar bir şehirde (ör. Kahire) para yatırıp faiz değil transfer ücreti karşılığında başka bir şehirde (ör. Bağdat veya Kurtuba) karşılığını çekebiliyordu.',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return 'Etki tartışması: Tarihçiler İslami kırâd/süftece ile Avrupalı commenda/poliçeleri karşılaştırarak doğrudan aktarım mı yoksa paralel gelişim mi olduğunu tartışmaktadır.';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: 'Kurtuba & Fes: el-Karaviyyîn Üniversitesi (kur. 859) ve vakıf finansmanlı hastaneler, hamamlar ve kütüphaneler.',
              cairo: 'Kahire: el-Ezher (kur. 970), bîmâristan hastaneleri ve Kadı ile Mezâlim mahkemeleri.',
              baghdad: 'Bağdat & Basra: Beytülhikme, çift sütunlu mali kayıtlar (Cerîde) ve sarraf döviz gişeleri.',
              east: 'Semerkant & İpek Yolu: Ücretsiz barınma ve güvenlik sağlayan vakıf kervansarayları (hanlar).',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: 'Kurtuba / Mağrib Merkezi: Endülüs tekstil ve zeytinyağını Mısır’a bağlayan deniz aşırı kırâd/mudârebe seferleri.',
            cairo: 'Kahire Merkezi: Kahire Geniza belgeleri (10–13. yy.) Yahudi ve Müslüman tüccarların birlikte süftece ve ortaklıklar kullandığını gösterir.',
            baghdad: 'Bağdat / Basra Merkezi: 10–11. yüzyıl kaynakları sarraf takas odalarını ve yazılı sakk ödemelerini belgeler.',
            east: 'Semerkant / Kanton Koridoru: İpek, porselen ve kredi senetleri taşıyan kervanlar ve dhow gemileri.',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: 'Kahire Geniza kayıtlarında çok dinli ortaklık ağları',
        explain:
          'Kahire Geniza el yazmaları Yahudi, Müslüman ve Hristiyan tüccarların Akdeniz boyunca ortak {{mudarabah}} yatırımları, kredi senetleri ve ticaret mahkemeleri aracılığıyla iş birliği yaptığını gösterir.',
      },
      s5: {
        title: 'Vakıf destekli ticaret yolları ve üniversiteler',
        explain:
          'Kurumlar katmanına geçin: {{waqf}} vakıfları yol boyu hanlarını, köprüleri, hastaneleri ve el-Karaviyyîn (859) ile el-Ezher (970) gibi ilim merkezlerini ayakta tutmuştur.',
      },
      s6: {
        title: 'Sonraki yüzyıllarda büyümenin neden ayrıştığı',
        explain:
          'Tarihçiler 13–17. yüzyıllardaki ayrışma için birden fazla etken sayar: 1258 Moğol istilaları, 1498 sonrası okyanus rotaları ve {{waqf}} katılığı ya da ölümlə dağılan ortaklıkların kalıcı büyük şirketleşmeyi sınırlaması.',
      },
    },
    interaction: {
      hub: {
        label: 'Ticaret merkezi seç',
        options: {
          cordoba: 'Kurtuba & Fes',
          cairo: 'Kahire (Geniza)',
          baghdad: 'Bağdat & Basra',
          east: 'Semerkant → Doğu',
        },
      },
      layer: {
        label: 'Harita katmanı',
        options: {
          instruments: 'Kredi araçları',
          institutions: 'Vakıf & Kurumlar',
          debates: 'Etki tartışmaları',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Ücret veya güvenlik avantajı alacaklıya yaradığında Süftece caiz midir?',
        positions: [
          { school: 'Hanbelî (İbn Teymiyye) & bazı Mâlikîler', view: 'Her iki taraf da gizli faiz olmadan gerçek yol güvenliğinden yararlandığında {{suftaja}}ya izin vermiştir.' },
          { school: 'Erken Şâfiî & Hanefî ihtiyatı', view: 'Borç vereni nakliye riskinden kurtaran bir ödüncün menfaat sağlayan borç sayılmasından çekinerek bunun döviz değişim işlemi olarak kurgulanmasını tercih etmiştir.' },
        ],
      },
    ],
    classicalVsModern:
      'Altın Çağ ağları sınırlı sorumlu anonim şirketler olmadan kişisel itibar, sakk/süftece senetleri ve dinî mahkemelerle işledi; modern devletler daha sonra İslami finansın yanında modern şirketler hukukunu benimsedi.',
    verify: {
      'sakk-sources': 'Irak’tan Doğu Asya’ya sakk/sukuk kullanımına dair 9–11. yüzyıl kronik tanıklıkları (Nâsır-ı Hüsrev dahil).',
      'suftaja-debate': 'Süftecenin menfaatli borç mu yoksa döviz transfer hizmeti mi sayıldığına dair klasik mezhep ayrımları.',
      'geniza-records': 'S.D. Goitein ve Jessica Goldberg tarafından incelenen 10–13. yüzyıl Kahire Geniza ticaret belgeleri.',
      'waqf-dates': 'el-Karaviyyîn (859) ve el-Ezher (970) kuruluş tarihleri ve erken vakfiye belgeleri.',
      'divergence-theories': 'Kırâd/süftecenin Avrupa’ya etkisi ve 1500 sonrası ayrışma nedenlerine dair akademik tartışmalar.',
    },
    quiz: {
      q1: {
        prompt: 'Süftece tarihsel olarak uzun mesafe tüccarlarına nasıl yardımcı oldu?',
        options: {
          a: 'Ağır madeni para taşımadan bir şehirde para yatırıp başka bir şehirde eşdeğerini çekmelerini sağladı',
          b: 'Altın rezervlerine %20 bileşik faiz garanti etti',
          c: 'Malları tüm kalite denetimlerinden muaf tuttu',
        },
        explanation: 'Süftece soygun riskini azaltan şehirler arası bir poliçe görevi görüyordu.',
      },
      q2: {
        prompt: 'Altın Çağ senetleri ile modern bankacılık arasında hangi dilsel bağlantı vardır?',
        options: {
          a: 'Arapça sakk (yazılı ödeme emri) kelimesinin İngilizce “cheque / check” sözcüğünün kökeni olduğu yaygın kabul görür',
          b: 'Mortgage kelimesi mudârebeden gelir',
          c: 'Enflasyon kelimesi vakıftan gelir',
        },
        explanation: 'Sakk terimi ortaçağ Avrupa ticaret diline çek anlamında geçmiştir.',
      },
      q3: {
        prompt: 'Timur Kuran gibi iktisatçılar sonraki büyük şirket gelişimini yavaşlatan hangi kurumsal sınıra işaret eder?',
        options: {
          a: 'Ortaklıkların bir ortağın ölümüyle sona ermesi ve vakıf şartlarının sermayeyi yeniden tahsis etmekte katı kalması',
          b: 'İslam hukukunun yazılı sözleşme ve defter tutmayı yasaklaması',
          c: 'Tüccarlar için özel mülkiyetin yasa dışı olması',
        },
        explanation: 'Güçlü özel mülkiyet korumasına karşın ölümle feshedilme kuralı kuşaklar boyu süren şirket birikimini zorlaştırmıştır.',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: 'Muhtesip: Klasik Çarşı-Pazar Denetimi',
    oneLine:
      'Hisbe doktrini altında muhtesip, kadı mahkemelerinin yanında çarşıları dolaşarak ölçü-tartıyı denetler, stokçuluğu ve gıda hilesini engeller, kamu güvenliğini korurdu.',
    steps: {
      s1: {
        title: 'Sokaktaki önleyici denetim vs dava bekleyen mahkeme',
        explain:
          '{{qadi}} (hâkim) normalde resmî bir şikâyet gelmesini beklerdi. Buna karşılık {{muhtasib}}, {{hisba}} görevini yürütür — sahtecilik, tehlikeli mallar ve tekelci suiistimallere karşı çarşıları proaktif biçimde denetlerdi.',
        ruleCard: {
          gloss: 'Pazar denetçisi ve kamu düzeni görevlisi',
          ruling: 'Ölçü standartları, tüketici hijyeni ve tekel karşıtı denetimi birleştiren klasik idari kurumdur.',
        },
      },
      s2: {
        title: 'Ölçü, tartı ve ayıp bildirimi',
        explain:
          '{{hisba}} el kitapları yontulabilen taşlar yerine resmî damgalı demir veya pirinç ağırlıklar kullanılmasını şart koşar ve satıcıları gizli kusurları açıklamaya zorlardı.',
      },
      s3: {
        title: 'İhtikâr (stokçuluk) ve acil durum tavan fiyatları',
        explain:
          'Klasik hukukçular serbest fiyat oluşumunu tercih eder ancak kıtlıkta temel gıdaları saklamayı ({{ihtikar}}) yasaklardı. İbn Teymiyye gibi fakihler tekellere karşı {{muhtasib}}in adil fiyat tavanı belirlemesine yetki tanımıştır.',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: 'Hileli terazi: Muhtesip onaylı pirinç ağırlıklarıyla anında kontrol yapar, hatalı teraziyi müsadere eder ve derhal iadeyi emreder.',
              q: 'Kadı Mahkemesi: Resmî tanık dinlenmesi gerektiren ihtilaflı tazminat taleplerini yargılar.',
            },
            hoarding: {
              m: 'Tahıl stokçuluğu (İhtikâr): Kıtlıkta muhtesip maliyet bedelini ödeyerek stokların adil fiyattan satışa çıkarılmasını zorunlu kılar.',
              q: 'Kadı Mahkemesi: Tüccarlar arasındaki karmaşık mülkiyet veya sözleşme ihlali davalarını çözer.',
            },
            adulteration: {
              m: 'Su katılmış süt / bozuk ilaç: Ani teftişler hileli gıdayı imha eder ve tekrar eden satıcıların mesleğini men eder.',
              q: 'Kadı Mahkemesi: Zararlı bir ürün alıcıyı hastalandırdığında resmî tazminat davalarına bakar.',
            },
            'unsafe-building': {
              m: 'Yıkılma tehlikeli duvar / tıkalı sokak: Muhtesip kamu tehlikesinin derhal desteklenmesini veya kaldırılmasını emreder.',
              q: 'Kadı Mahkemesi: Çökme hâlinde komşu mülkiyet sınırlarını ve hukuki sorumluluğu karara bağlar.',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: 'Halk sağlığı ve sokak güvenliği',
        explain:
          'Aşağıdaki şikâyetleri deneyin: {{hisba}} metinleri fırıncı hijyeninden aktarcıların yeterliliğine, gıdaların üzerinin örtülmesinden dar sokaklara sarkan tehlikeli duvarların onarımına kadar her alanı kapsardı.',
      },
      s5: {
        title: 'Muhtesibin durduğu ve Kadı ile Mezâlim’in başladığı sınır',
        explain:
          '{{muhtasib}} açık, tartışmasız ihlallerle ilgilenirdi — karmaşık delilli davalar veya vali suistimalleriyle değil. İhtilaflı vakalar {{qadi}}ya, memurlara karşı şikâyetler ise {{mazalim}} mahkemelerine giderdi.',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? 'Kadı mercii seçildi: İspat yükünün davacıda, yeminin davalıda olduğu resmî duruşma uygulanır; klasik doktrin baskı altındaki ikrarı reddeder.'
            : 'Muhtesip mercii seçildi: Açık pazar ihlalleri ve kamu güvenliği tehlikeleri için hızlı ve önleyici müdahale sağlanır.',
      },
    },
    interaction: {
      complaint: {
        label: 'Pazar şikâyeti',
        options: {
          'short-weight': 'Eksik tartan terazi',
          hoarding: 'Tahıl stokçuluğu (İhtikâr)',
          adulteration: 'Hileli / bozulmuş gıda',
          'unsafe-building': 'Sarkan tehlikeli duvar',
        },
      },
      forum: {
        label: 'Yetkili merci',
        options: { muhtasib: 'Muhtesip (Hisbe)', qadi: 'Kadı Mahkemesi' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Otorite ne zaman fiyat kontrolü (Tes‘îr) uygulayabilir?',
        positions: [
          { school: 'Şâfiî & erken dönem çoğunluk ihtiyatı', view: 'Rekabetçi arz şartlarında fiyat sabitlemeye karşı çıkmış ve Medine’de tahıl fiyatlarını sabitlemeyi reddeden nebevî rivayeti delil göstermiştir.' },
          { school: 'Hanbelî (İbn Teymiyye / İbn Kayyim) & Mâlikî hakkaniyeti', view: 'Tekeller veya suni kıtlık karşısında {{muhtasib}}in adil fiyat tavanı belirleyebileceğini, hatta belirlemesi gerektiğini savunmuştur.' },
        ],
      },
    ],
    classicalVsModern:
      'Muhtesip bugün sağlık müfettişleri, metroloji daireleri, rekabet kurumları ve tüketici hakları arasında bölünmüş görevleri bir arada yürütürdü. Modern devletler bu işlevleri ayrı kanuni bakanlıklara böler.',
    verify: {
      'hisba-manuals': 'Ortaçağ hisbe risalelerindeki (eş-Şeyzerî, İbnü’l-Uhuvve, el-Mâverdî) esnaf denetim protokolleri.',
      'tasir-debate': 'Acil fiyat kontrolü (tes‘îr) üzerine Hanefî, Mâlikî, Şâfiî ve Hanbelî mezhep nüansları.',
    },
    quiz: {
      q1: {
        prompt: 'Muhtesibin yetkisi Kadıdan nasıl ayrılıyordu?',
        options: {
          a: 'Muhtesip açık suiistimallere karşı çarşıları proaktif olarak denetlerken, Kadı ihtilaflı resmî davalara bakardı',
          b: 'Muhtesip yalnızca uluslararası savaş antlaşmalarını yargılardı',
          c: 'Kadı her sabah tezgâhlarda ekmek tartardı',
        },
        explanation: 'Hisbe açık ihlallerin proaktif denetimini, Kadı ise çekişmeli yargılamayı yürütürdü.',
      },
      q2: {
        prompt: 'Klasik ticaret fıkhında “İhtikâr” ne anlama gelir?',
        options: {
          a: 'Fiyatları yapay biçimde şişirmek için kıtlık döneminde temel gıda maddelerini stoklamak',
          b: 'Onaylı pirinç ağırlıklara damga basmak',
          c: 'Uzak mesafe ticareti için yazılı sözleşme düzenlemek',
        },
        explanation: 'Temel ihtiyaç mallarının spekülatif stokçuluğu yasaktı ve zorunlu satışa tabi tutulurdu.',
      },
      q3: {
        prompt: 'Vatandaşlar haksızlık yapan valilere veya vergi memurlarına karşı nereye başvururdu?',
        options: { a: 'Mezâlim (Şikâyetler / İdari Yargı Mahkemeleri)', b: 'Yerel baharat esnaf loncasına', c: 'Özel bir sigorta sandığına' },
        explanation: 'Mezâlim mahkemeleri devlet görevlilerine karşı açılan idari başvuruları karara bağlardı.',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: 'Yedi Alanlı Devlet Karşılaştırma Panosu',
    oneLine:
      'Klasik şeriat fıkhını modern medeni hukuk ve teamül hukukuyla yedi devlet alanında karşılaştırmak, evrensel tek bir şeriat anayasası bulunmaksızın farklı yaklaşımları ortaya koyar.',
    steps: {
      s1: {
        title: 'Evrensel tek bir “Şeriat Kanunu” yoktur',
        explain:
          'Tarihsel olarak {{sharia}} bir parlamento tarafından çıkarılmış tek bir yazılı anayasa değildi. Bağımsız fakihler {{fiqh}}ı geliştirdi; yalnızca {{majalla}} (1877), Fetâvâ Âlemgîrî veya {{aaoifi}} gibi kısmî kanunlaştırmalar daha sonra yapıldı.',
        ruleCard: {
          gloss: 'Hukuk sınırları içinde yönetim siyaseti',
          ruling: 'Klasik teori nas sınırlarıyla idari siyaseti dengelerdi; tek bir küresel kanun metni yoktur.',
        },
      },
      s2: {
        title: 'Alan 1 & 2: Egemenlik ve Hukuk Metodolojisi',
        explain:
          'Klasik düşüncede (ör. el-Mâverdî) meşruiyet {{bayah}} ve âlimlerin {{usul-al-fiqh}} ile {{maqasid}} üzerinden çıkardığı hukuka bağlılığa dayanırdı. Modern devletler egemenliği parlamentolara ve anayasa mahkemelerine verir.',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: 'Klasik Şeriat: Yönetici âlimlerin çıkardığı hukukla bağlıdır; şartlı bey‘at; idari düzenlemeler için siyaset-i şer‘iyye.',
              modern: 'Modern Devlet: Yazılı anayasa, seçilmiş parlamento, yüksek mahkeme anayasallık denetimi.',
            },
            methodology: {
              sharia: 'Klasik Şeriat: Kur’an, Sünnet, İcmâ, Kıyas ve küllî kaideler (“meşakkat kolaylığı celbeder”).',
              modern: 'Modern Devlet: Kanun yorumu, parlamento değişikliği ve yargı içtihatları (common law) veya medeni kanunlar.',
            },
            commercial: {
              sharia: 'Ticaret: Riba, garar ve meysîrden arınmış sözleşme serbestisi; ortaklıklar (mudârebe/müşâreke), selem, istisnâ’ ve vakıf.',
              modern: 'Ticaret: Yasal sözleşme serbestisi, tüzel kişilikli şirketler, sınırlı sorumluluk ve faizli kredi.',
            },
            criminal: {
              sharia: 'Ceza: Hudûd (katı ispat şartları, her türlü şübhe durumunda düşer), Kısas/Diyet (ailevi tazminat veya af tercihi), Ta‘zîr.',
              modern: 'Ceza: Kamu savcılığınca kovuşturulan suçlar; hâkim veya jüri yargılaması; temel ceza olarak hapis.',
            },
            family: {
              sharia: 'Aile: Sözleşmeli evlilik (nikâh), kadına ait mehir, ayrı mülkiyet rejimi, kocanın nafaka borcu, sabit miras payları (miras).',
              modern: 'Aile: Edilmiş mallara katılma veya hakkaniyetli paylaşım rejimleri, yasal nafaka, geniş vasiyet özgürlüğü.',
            },
            international: {
              sharia: 'Uluslararası (Siyer, ör. eş-Şeybânî): Antlaşmalara sadakat, elçi dokunulmazlığı, muharip olmayanların korunması.',
              modern: 'Uluslararası: BM Şartı, Cenevre Sözleşmeleri, ikili antlaşmalar ve uluslararası adalet mahkemeleri.',
            },
            finance: {
              sharia: 'Finans: Varlığa dayalı risk paylaşımı, saf borç ticareti yasağı; düzenlenmiş İslami bankalar (AAOIFI/IFSB).',
              modern: 'Finans: İtibari para, kısmi rezerv bankacılığı, merkez bankası politika faizi, tahviller ve türev piyasalar.',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: 'Alan 3 & 7: Ticaret, Şirketler ve Finans',
        explain:
          'Klasik {{fiqh}} {{riba}} ve {{gharar}}ı yasaklar; ölümsüz sınırlı sorumlu şirketler yerine şahsa bağlı ortaklıklara ve {{waqf}} kurumlarına dayanırdı. Modern sistemler ise itibari para ve tüzel kişilik üzerine kuruludur.',
      },
      s4: {
        title: 'Alan 4: Ceza Kategorileri ve Yüksek İspat Eşikleri',
        explain:
          'Klasik ceza hukuku {{hudud}} (en küçük hukuki veya fiilî şüphe {{shubhah}} ile düşen katı cezalar), {{qisas}}/{{diyya}} (mağdur ailesinin diyet, af veya kısas seçimi) ve {{tazir}} (takdiri ceza) ayrımı yapar. Modern devletlerin çoğu klasik hudûd cezalarını uygulamaz.',
      },
      s5: {
        title: 'Alan 5: Aile Sözleşmeleri ve Ayrı Mülkiyet',
        explain:
          'Klasik aile hukuku {{nikah}}ı mal ayrılığını koruyan bir sözleşme olarak görür; kocaya {{mahr}} ve {{nafaqah}} yükümlülüğü getirir ve sabit {{mirath}} paylarını uygular. Laik kanunlar çoğunlukla ortak mülkiyet paylaşımı ve vasiyet serbestisini esas alır.',
      },
      s6: {
        title: 'Alan 6: Uluslararası Hukuk (Siyer) ve Yargılama Usulü',
        explain:
          'Klasik {{siyar}} (8. yy., eş-Şeybânî) antlaşmaları, elçileri ve sivilleri düzenlemiştir; {{qadi}} mahkemeleri ispat yükünü davacıya vermiş, baskı altındaki ikrarı reddetmiş ve jürisiz hüküm kurmuştur.',
      },
      s7: {
        title: 'İki sistemde örnek bir davayı simüle edin',
        explain:
          'Klasik {{fiqh}} usulü ile modern mahkeme sürecinin adım adım nasıl farklılaştığını görmek için simülatörden sözleşme uyuşmazlığı, hırsızlık veya miras seçin.',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': 'Sözleşme uyuşmazlığı: Klasik Kadı özgür rızayı, net konu/fiyatı (garar/riba yokluğunu), davacının ispatını ve davalının yeminini inceler. Modern mahkeme sözleşme kuruluşunu ve tazminatı değerlendirir.',
            'theft-case': 'Hırsızlık davası: Klasik doktrin yalnızca değer eşiği ve korunaklı yer şartı hiçbir şüphe (şübhe: yoksulluk/zaruret hâlinde ta‘zîr veya tazminat) kalmaksızın sağlanırsa hadd uygular; modern kanun ise devlet suçu olarak yargılayıp hapis cezası verir.',
            'inheritance-case': 'Miras paylaşımı: Ferâiz net terekenin 2/3+ kadarını yasal kesirlerle sabitler (mirasçı olmayanlara vasiyet ≤ 1/3). Modern medeni/teamül hukuku ise yasal saklı paylar dışında vasiyetnameyi uygular.',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: 'Bir devlet alanı seç',
        options: {
          constitution: '1. Anayasa & Yönetim',
          methodology: '2. Metodoloji & Kaideler',
          commercial: '3. Ticaret & Sözleşmeler',
          criminal: '4. Ceza & Usul',
          family: '5. Aile & Miras',
          international: '6. Uluslararası (Siyer)',
          finance: '7. Finans & Para',
        },
      },
      side: {
        label: 'Karşılaştırma yüzü',
        options: {
          both: 'Yan yana',
          sharia: 'Klasik Şeriat',
          modern: 'Modern Medeni / Teamül Hukuku',
        },
      },
      casePreset: {
        label: 'Dava simülatörü',
        options: {
          'contract-dispute': 'Dava: Sözleşme uyuşmazlığı',
          'theft-case': 'Dava: Hırsızlık ithamı',
          'inheritance-case': 'Dava: Miras paylaşımı',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Yöneticilerin idari kural koyma yetkisinin (Siyâset-i Şer‘iyye) kapsamı',
        positions: [
          { school: 'el-Mâverdî & klasik anayasacılar', view: 'Bağımsız âlimlerin doktrin üstünlüğünü koruyarak yöneticinin {{bayah}} ve {{mazalim}} çerçevesinde ilahi sınırlar dahilinde hükmetmesini öngörmüştür.' },
          { school: 'İbn Teymiyye & İbn Kayyim (Pragmatik Siyaset)', view: 'Kanıtlanmış kamu yararı ({{maslahah}}) gerektirdiğinde ispat usulü ve {{tazir}} konusunda daha geniş idari takdir alanı tanımıştır.' },
          { school: 'Modern kanunlaştırılmış ulus-devletler', view: 'Yasamayı parlamentolarda veya kraliyet kararnamelerinde merkezîleştirerek {{fiqh}} bölümlerini tek tip devlet kanunlarına dönüştürmüştür.' },
        ],
      },
    ],
    classicalVsModern:
      'En büyük yapısal kırılma kurumsaldır: geçmişte bağımsız fakihler parlamentolar dışında doktrin üretirken, bugün laik ya da İslami referanslı tüm modern devletler kanunlaştırmayı, polis teşkilatını ve cezaevlerini merkezîleştirir.',
    verify: {
      'no-universal-code': 'Tarihî kısmî kanunlaştırmaların (Mecelle 1877, 17. yy. Fetâvâ Âlemgîrî, AAOIFI 1991+, Suudi 2022–2023 kanunları) kapsamı ve tarihleri.',
      'majalla-articles': 'Osmanlı Mecellesi’nin kesin madde sayısı (yaygın olarak 1.851 madde şeklinde zikredilir).',
      'hudud-variation': 'Müslüman çoğunluklu modern devletlerde klasik hudûd cezalarının fiilen uygulanma veya uygulanmama durumu.',
      'diyya-reference': 'Klasik diyet ölçüleri (ör. 100 deve standardı) ve modern yasal para karşılıkları.',
    },
    quiz: {
      q1: {
        prompt: 'Tüm Müslüman ülkeleri yöneten tek bir evrensel kanunlaştırılmış “Şeriat Anayasası” var mıdır?',
        options: {
          a: 'Hayır — Şeriat çoğulcu bir hukuk geleneği olarak işlemiş, yalnızca kısmî veya ulusal kanunlaştırmalar yapılmıştır',
          b: 'Evet — MS 700’den beri tek tip bir meclis kanunu her ülkeyi yönetmektedir',
          c: 'Evet — AAOIFI tüm dünya ceza kanunlarını yazar',
        },
        explanation: 'Mecelle (1877) veya ulusal kanunlar gibi kısmî düzenlemeler mevcuttur, ancak tek bir evrensel kanun yoktur.',
      },
      q2: {
        prompt: 'Klasik İslam ceza hukukunda Şübhe (hukuki veya fiilî kuşku) nasıl bir rol oynar?',
        options: {
          a: 'Herhangi bir hukuki veya fiilî şüphe sabit hudûd cezalarının uygulanmasını durdurur',
          b: 'Şüphe hapis cezasını otomatik olarak ikiye katlar',
          c: 'Şüphe mirası hazineye devreder',
        },
        explanation: 'Klasik kaideler hâkimlere şüphe hâlinde had cezalarını düşürmeyi emrederdi.',
      },
      q3: {
        prompt: 'Klasik hukuk öldürme suçlarını (Kısas/Diyet) modern laik ceza kanunlarından nasıl farklı ele almıştır?',
        options: {
          a: 'Bunu yalnızca bir devlet kovuşturması değil, büyük ölçüde mağdur ailesinin (tazminat, af veya kısas) şahsi hakkı olarak değerlendirmiştir',
          b: 'Yalnızca 12 kişilik yurttaş jürilerine dayanmıştır',
          c: 'Tüm mali tazminatları kaldırmıştır',
        },
        explanation: 'Kısas ve Diyet mağdurun varislerine af veya tazminat kararında merkezî bir yetki tanırdı.',
      },
    },
  },

  'm6-2-country-lens': {
    title: 'Ülke Merceği: Modern Devletler Sistemleri Nasıl Harmanlıyor?',
    oneLine:
      'Çağdaş devletler klasik şeriatı bir bütün olarak kopyalamaz; aile, ticaret/finans ve ceza hukukunu dinî kanunlaştırma ile laik hukuk arasındaki farklı noktalara yerleştirir.',
    steps: {
      s1: {
        title: 'Neden tek bir etiket (“Şeriat” vs “Laik”) yanıltıcıdır?',
        explain:
          'Tek tip etiketler alanlar arası ayrımı gizler. Laik bir devlet küresel {{sukuk}} merkezine ev sahipliği yapabilirken, bir başka ülke Avrupa kökenli medeni kanunları kanunlaştırılmış {{fiqh}} aile mahkemeleriyle birleştirir.',
        ruleCard: {
          gloss: 'Alan bazlı devlet uyarlaması',
          ruling: 'Modern devletler aile, finans ve ceza hukuku arasında keskin biçimde farklılaşır.',
        },
      },
      s2: {
        title: 'İkili finans merkezleri vs yasal ticaret kanunları',
        explain:
          'Malezya, Bahreyn, BAE ve Suudi Arabistan geleneksel bankaların yanında İslami bankaları ruhsatlandırırken, Londra İngiliz ticaret hukuku altında küresel bir {{sukuk}} merkezi olarak faaliyet gösterir.',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: 'Malezya: İkili sistem — federal medeni, ticaret ve ceza hukuku (common law) yanında eyalet Syariah aile mahkemeleri ve Bank Negara bünyesinde merkezî Şer‘î Danışma Konseyi.',
            'saudi-arabia': 'Suudi Arabistan: Geniş şeriat çerçevesi kraliyet kararnameleri ve 2022–2023 Medeni İşlemler ve Kişisel Statü kanunlarıyla birleşir; büyük ikili bankacılık sektörü vardır.',
            egypt: 'Mısır: Fransız esinli medeni ve ceza kanunları ile aile/miras için kanunlaştırılmış Müslüman/Hristiyan kişisel statü hukuku ve lisanslı İslami bankalar bir aradadır.',
            turkey: 'Türkiye: 1920’lerden beri laik medeni, aile ve ceza kanunlarına sahip olmakla birlikte İslami sözleşmelerle çalışan düzenlenmiş “Katılım Bankaları”na izin verir.',
            'uk-finance': 'Birleşik Krallık: Ceza, medeni ve aile hukukunda laik teamül hukuku geçerlidir; ancak sukuk/İslami bankalara vergi denkliği ve denetimli gönüllü dinî tahkim imkânı tanır.',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: 'Kişisel statü (aile) hukuku en yaygın korunan alandır',
        explain:
          'Pek çok Müslüman çoğunluklu devlette (Mısır, Ürdün, Fas, Malezya, Endonezya) ticaret ve ceza kanunları medeni veya common law modellerini izlerken, {{nikah}}, boşanma ve {{mirath}} kanunlaştırılmış dinî aile hukukuna tabidir.',
      },
      s4: {
        title: 'Ceza hukuku en büyük farklılıkları gösterir',
        explain:
          'Müslüman çoğunluklu devletlerin çoğu klasik {{hudud}} veya {{qisas}} yerine laik ceza kanunları uygular; yalnızca küçük bir azınlık kanunlaştırılmış dinî ceza hükümlerini yürürlükte tutar.',
      },
      s5: {
        title: 'Ulus-devlet hukukun kaynağını dönüştürdü',
        explain:
          'Beş ülke profilini karşılaştırın: ister laik ister şeriat referanslı olsun, modern devletler bağımsız {{madhhab}} fakihlerinin yerini alan parlamentolar ve bakanlıklar aracılığıyla kanunlaştırma yapar.',
      },
    },
    interaction: {
      country: {
        label: 'Ülke profili',
        options: {
          malaysia: 'Malezya (İkili Sistem)',
          'saudi-arabia': 'Suudi Arabistan (Şeriat + Kanunlar)',
          egypt: 'Mısır (Medeni + Kişisel Statü)',
          turkey: 'Türkiye (Laik + Katılım Bankaları)',
          'uk-finance': 'Birleşik Krallık (Laik + İslami Finans Merkezi)',
        },
      },
      focusDomain: {
        label: 'Alan odak filtresi',
        options: {
          all: '3 alanın tümü',
          finance: 'Finans odağı',
          family: 'Aile odağı',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'İslami finansın ulusal mevzuatla nasıl uyumlu hâle getirileceği',
        positions: [
          { school: 'Merkezî yasal model (örn. Malezya)', view: 'Tüm bankaların ve mahkemelerin aynı doktrini izlemesi için merkez bankasında tek bir ulusal Şer‘î Kurul kurar.' },
          { school: 'Piyasa standardı / ikili kurul modeli (Körfez & Birleşik Krallık)', view: 'Yerel ticaret hukuku veya İngiliz hukuku kapsamında {{aaoifi}} standartlarına ya da banka bazlı bağımsız şer‘î kurullara dayanır.' },
        ],
      },
    ],
    classicalVsModern:
      'Modern dönem öncesinde hukuki yetki bağımsız âlimler ile devletin mezâlim/siyaset mahkemeleri arasında paylaşılırdı. 19–20. yüzyıl ulus-devletleri hukuku büyük çeşitlilik gösteren ulusal kanunlar altında topladı.',
    verify: {
      'uk-malaysia-hubs': 'Birleşik Krallık İslami finans vergi reformu zaman çizelgesi ve Malezya’daki Syariah/Medeni mahkeme yetki sınırları.',
      'personal-status-codes': 'Mısır, Fas ve Suudi Arabistan’daki güncel aile hukuku ve medeni işlemler kanunu reformları (2022–2024).',
      'criminal-classification': 'Malezya, Suudi Arabistan, Mısır ve Türkiye’deki ceza hukuku sınırlarının yasal tasnifi.',
    },
    quiz: {
      q1: {
        prompt: 'Mısır veya Malezya gibi karma devletlerde hangi alan en yaygın biçimde kanunlaştırılmış dinî kurallar altında kalır?',
        options: {
          a: 'Aile ve miras hukuku (evlilik, boşanma, mirâs)',
          b: 'Uluslararası gümrük ve havacılık antlaşmaları',
          c: 'Otoyol trafik kuralları',
        },
        explanation: 'Ticaret hukuku Avrupa modellerini izlese bile kişisel statü hukuku çoğunlukla dinî temelli kalır.',
      },
      q2: {
        prompt: 'Türkiye veya Birleşik Krallık gibi laik devletler İslami finansı nasıl barındırır?',
        options: {
          a: 'Devlet hukukunu laik tutarken ticaret hukuku içinde katılım bankalarına veya sukuk ihraçlarına izin vererek',
          b: 'Ceza mahkemelerini klasik kadı mahkemeleriyle değiştirerek',
          c: 'Sukuk ihracını yasaklayarak',
        },
        explanation: 'Laik ticaret çerçeveleri genel devlet hukukunu değiştirmeden İslami finans sözleşmelerine alan açabilir.',
      },
      q3: {
        prompt: 'Şeriata atıf yapan modern devletleri klasik Abbâsî fıkhından ayıran temel yapısal değişim nedir?',
        options: {
          a: 'Merkezîleşmiş devletler ve parlamentolar kuralları bağımsız âlimler yerine ulusal kanunlar hâlinde kodlamaktadır',
          b: 'Modern devletler tüm yazılı kanunları kaldırmıştır',
          c: 'Bağımsız hukukçular artık tüm ulusal vergi bütçelerini oylamaktadır',
        },
        explanation: 'Devlet kanunlaştırması kural koyma otoritesini yerinden âlimlerden devlet kurumlarına kaydırmıştır.',
      },
    },
  },
};
