import type { LessonTranslation } from '../types';

export const FR_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: 'Usul al-Fiqh : comment raisonnent les juristes',
    oneLine:
      'Lorsqu’une question nouvelle surgit, les juristes la font passer par un filtre hiérarchisé : textes fondateurs, consensus, analogie et outils méthodologiques propres à chaque école.',
    steps: {
      s1: {
        title: 'Une nouvelle question entre dans le filtre',
        explain:
          'Les sociétés inventent sans cesse de nouveaux contrats et outils. Les juristes utilisent {{usul-al-fiqh}} — une méthodologie structurée de raisonnement juridique — pour analyser les cas inédits de manière cohérente.',
        ruleCard: {
          gloss: 'Racines et méthodologie du droit islamique',
          ruling: 'Fournit des règles rigoureuses pour passer des textes fondateurs aux avis juridiques.',
        },
      },
      s2: {
        title: 'Étape 1 : Examiner le Coran',
        explain:
          'Le juriste vérifie d’abord si le {{quran}} énonce un commandement explicite, une interdiction ou un principe général — tel que le respect des contrats ou le rejet du {{riba}}.',
      },
      s3: {
        title: 'Étape 2 : Examiner la Sunna',
        explain:
          'Ensuite, il consulte la {{sunnah}} — paroles et pratiques rapportées du prophète Muhammad — afin de voir comment les principes généraux ont été appliqués dans des cas concrets.',
      },
      s4: {
        title: 'Étape 3 : Vérifier le consensus (Ijma)',
        explain:
          'Si les textes ne tranchent pas le cas exact, les juristes examinent {{ijma}} — les questions ayant fait l’objet d’un consensus savant historique reconnu comme contraignant.',
      },
      s5: {
        title: 'Étape 4 : Le raisonnement analogique (Qiyas)',
        explain:
          'Pour les situations véritablement inédites, les juristes appliquent {{qiyas}} : identifier la raison juridique déterminante (‘illa) d’une règle établie et l’étendre par analogie.',
        ruleCard: {
          gloss: 'Raisonnement par analogie fondé sur une cause juridique commune',
          ruling: 'Accepté par les grandes écoles sunnites ; l’école jafarite accorde une place plus large à la raison (‘aql).',
        },
      },
      s6: {
        title: 'Outils complémentaires pondérés différemment selon les écoles',
        explain:
          'Lorsque l’analogie semble trop rigide ou silencieuse, les écoles recourent à {{istihsan}} (équité), {{maslahah-mursalah}} (intérêt général), {{urf}} (coutume) ou {{sadd-al-dharai}} (blocage des moyens menant au préjudice).',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: 'Question : « Comment un juriste évalue-t-il un portefeuille numérique ? » — Souvent rapproché par analogie (qiyas) de la garde monétaire / wakala et de la coutume commerciale (‘urf).',
            company: 'Question : « Une société a-t-elle une personnalité juridique distincte ? » — Classiquement, les sociétés étaient liées aux personnes ; les juristes modernes rapprochent la responsabilité limitée du waqf ou du bayt al-mal via la maslahah.',
            mortgage: 'Question : « Comment vérifie-t-on un financement immobilier en location-vente ? » — Examiné au regard du riba, du gharar, du moment du transfert de propriété et de l’absence de prêt déguisé.',
          };
          const sMap: Record<string, string> = {
            hanafi: 'L’approche hanafite met en avant l’istihsan (préférence équitable) et la coutume commerciale (‘urf).',
            maliki: 'L’approche malikite valorise la maslahah mursalah (intérêt général), sadd al-dhara’i’ et la pratique de Médine.',
            shafii: 'L’approche chafiite s’en tient strictement au qiyas méthodique et aux chaînes textuelles explicites d’al-Risala.',
            hanbali: 'L’approche hanbalite privilégie les récits textuels avec une large liberté contractuelle et la maslahah.',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: 'Question test',
        options: {
          wallet: 'Un portefeuille numérique est-il de la monnaie ?',
          company: 'Une entreprise est-elle une personne morale ?',
          mortgage: 'Comment évalue-t-on le crédit-bail immobilier ?',
        },
      },
      school: {
        label: 'Prisme d’école',
        options: { hanafi: 'Hanafite', maliki: 'Malikite', shafii: 'Chafiite', hanbali: 'Hanbalite' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Outils complémentaires au-delà des quatre sources principales',
        positions: [
          { school: 'Hanafite', view: 'Recourt à {{istihsan}} (préférer une règle plus équitable à une analogie rigide) et accorde un grand poids à l’{{urf}} commercial.' },
          { school: 'Malikite', view: 'Met l’accent sur {{maslahah-mursalah}}, {{sadd-al-dharai}} et {{amal-ahl-al-madina}}.' },
          { school: 'Chafiite', view: 'Rejette l’istihsan jugé trop subjectif ; privilégie un {{qiyas}} strict et l’{{istishab}} (présomption de continuité).' },
          { school: 'Hanbalite', view: 'Priorise les textes tout en reconnaissant une large liberté contractuelle en l’absence d’interdiction explicite.' },
        ],
      },
    ],
    classicalVsModern:
      'À l’époque classique, les juristes travaillaient individuellement à travers ce filtre en quatre étapes et rédigeaient des fatwas. Aujourd’hui, des conseils collectifs comme l’Académie internationale du fiqh de l’OCI et l’AAOIFI réunissent juristes et économistes pour appliquer ces mêmes étapes à la finance et aux technologies modernes.',
    verify: {
      'school-tools': 'Nuances entre juristes d’une même école sur les limites exactes de l’istihsan et de la maslahah mursalah.',
    },
    quiz: {
      q1: {
        prompt: 'Dans l’Usul al-Fiqh sunnite classique, quel est l’ordre fondamental des quatre sources principales ?',
        options: {
          a: 'Qiyas → Ijma → Sunna → Coran',
          b: 'Coran → Sunna → Ijma → Qiyas',
          c: 'Coutume → Loi étatique → Coran → Qiyas',
        },
        explanation: 'Le juriste consulte d’abord le Coran, puis la Sunna, puis le consensus savant (Ijma), puis l’analogie (Qiyas).',
      },
      q2: {
        prompt: 'Quel outil est particulièrement associé à l’école hanafite pour choisir une solution équitable plutôt qu’une analogie rigide ?',
        options: { a: 'Istihsan', b: 'Sakk', c: 'Hawala' },
        explanation: 'L’istihsan (préférence juridique) permet de s’écarter d’une analogie apparente lorsque l’équité ou un indice plus fort l’exige.',
      },
      q3: {
        prompt: 'Que signifie « maslahah mursalah » ?',
        options: {
          a: 'Une peine fixe en droit pénal',
          b: 'Un intérêt général qui n’est ni ordonné ni interdit par un texte précis',
          c: 'Un type de bail agricole',
        },
        explanation: 'La maslahah mursalah désigne le bien public non spécifiquement encadré par un texte particulier, très utilisé en droit malikite.',
      },
    },
  },

  'm0-3-maqasid': {
    title: 'Maqasid al-Shariah : les cinq objectifs essentiels',
    oneLine:
      'Des juristes classiques comme al-Ghazali et al-Chatibi ont montré que les règles juridiques visent à protéger cinq essentiels universels selon trois degrés de priorité.',
    steps: {
      s1: {
        title: 'Pourquoi regarder les finalités et pas seulement les règles ?',
        explain:
          'Al-Ghazali puis al-Chatibi ont structuré {{maqasid}} — les finalités supérieures de la loi — montrant que le droit vise à préserver le bien-être humain et à repousser le préjudice.',
        ruleCard: {
          gloss: 'Finalités supérieures de la loi',
          ruling: 'Toute règle juridique légitime vise à protéger l’intérêt humain et à éviter le dommage.',
        },
      },
      s2: {
        title: 'Protéger la foi (Din) et la vie (Nafs)',
        explain:
          'Les anneaux intérieurs protègent la liberté de conscience (Din) et la vie humaine (Nafs) — c’est pourquoi la nécessité ({{daruriyyat}}) prime sur les règles secondaires pour sauver une vie.',
      },
      s3: {
        title: 'Protéger l’intellect (Aql)',
        explain:
          'Le troisième anneau préserve la raison et la lucidité humaine (Aql), ce qui explique l’interdiction des substances enivrantes ainsi que la promotion du savoir et de la preuve rigoureuse.',
      },
      s4: {
        title: 'Protéger la famille (Nasl) et le patrimoine (Mal)',
        explain:
          'Les anneaux extérieurs protègent la lignée familiale (Nasl) par des contrats clairs et les droits patrimoniaux (Mal) par l’équité contractuelle, la {{zakat}} et l’interdiction du vol ou du {{riba}}.',
        ruleCard: {
          gloss: 'Les cinq nécessités indispensables',
          ruling: 'Les mesures qui détruisent l’une de ces cinq nécessités contredisent la finalité de la loi.',
        },
      },
      s5: {
        title: 'Trois niveaux de priorité et maximes juridiques',
        explain:
          'Les juristes distinguent nécessités ({{daruriyyat}}), besoins ({{hajiyyat}}, alléger la gêne) et embellissements ({{tahsiniyyat}}). Des modernes comme Ibn Achour y ont ajouté la justice et la liberté.',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: 'Nécessités (Daruriyyat) : règles de survie — interdiction du meurtre, protection des biens de base, préservation de la vie.',
            hajiyyat: 'Besoins (Hajiyyat) : règles qui lèvent la difficulté — comme la vente à terme salam ou les allègements de voyage.',
            tahsiniyyat: 'Embellissements (Tahsiniyyat) : éthique et raffinement — courtoisie commerciale, marchés propres, refus du gaspillage.',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': 'Interdiction du riba',
            'nikah-contract': 'Contrat de mariage & filiation',
            'ban-intoxicants': 'Protection de la lucidité',
            'emergency-food': 'Nourriture interdite pour survivre',
          };
          const targetLabels: Record<string, string> = {
            nafs: 'Vie (Nafs)',
            aql: 'Intellect (Aql)',
            nasl: 'Famille (Nasl)',
            mal: 'Patrimoine (Mal)',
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
              ? `${cardName} : correspond à ${tName} !`
              : `${cardName} : placé sur ${tName} (lié principalement à ${expName}).`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' Glissez une carte de règle sur un anneau pour tester sa correspondance.'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: 'Niveau de priorité',
        options: { daruriyyat: 'Nécessités', hajiyyat: 'Besoins', tahsiniyyat: 'Embellissements' },
      },
      assign: {
        label: 'Associer chaque règle à son anneau',
        items: {
          'ban-riba': 'Interdiction du riba',
          'nikah-contract': 'Mariage & filiation',
          'ban-intoxicants': 'Protéger le discernement',
          'emergency-food': 'Aliment interdit en survie',
        },
        targets: {
          nafs: 'Vie (Nafs)',
          aql: 'Intellect (Aql)',
          nasl: 'Famille (Nasl)',
          mal: 'Patrimoine (Mal)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Élargissement des Maqasid au-delà des cinq essentiels classiques',
        positions: [
          { school: 'Consensus classique (al-Ghazali / al-Chatibi)', view: 'Centré sur cinq protections clés (foi, vie, intellect, famille, biens) hiérarchisées en {{daruriyyat}}, {{hajiyyat}} et {{tahsiniyyat}}.' },
          { school: 'Penseurs contemporains des Maqasid (ex. Ibn Achour)', view: 'Proposent d’ajouter explicitement la justice sociale, la dignité humaine et la liberté aux cinq essentiels classiques.' },
        ],
      },
    ],
    classicalVsModern:
      'Classiquement, les Maqasid servaient de boussole d’interprétation aux côtés des maximes juridiques (« le préjudice est levé », « la difficulté entraîne la facilité »). Aujourd’hui, en finance islamique et en bioéthique, les savants les invoquent pour évaluer des innovations inédites.',
    verify: {
      'modern-maqasid': 'Catégorisation détaillée de la justice et de la liberté chez Ibn Achour et dans la recherche contemporaine sur les Maqasid.',
    },
    quiz: {
      q1: {
        prompt: 'Quels deux savants classiques sont les plus associés à la formulation des cinq Maqasid ?',
        options: { a: 'Al-Ghazali et al-Chatibi', b: 'Al-Maqrizi et Disraeli', c: 'Ibn Battuta et Adam Smith' },
        explanation: 'Al-Ghazali (al-Mustasfa) et al-Chatibi (al-Muwafaqat) ont systématisé les cinq essentiels et les trois niveaux.',
      },
      q2: {
        prompt: 'Lequel de ces éléments NE fait PAS partie des cinq essentiels classiques ?',
        options: { a: 'Patrimoine (Mal)', b: 'Intellect (Aql)', c: 'Monopole industriel' },
        explanation: 'Les cinq essentiels classiques sont la foi (din), la vie (nafs), l’intellect (aql), la famille (nasl) et les biens (mal).',
      },
      q3: {
        prompt: 'Selon la maxime « la difficulté entraîne la facilité », quel niveau permet d’écarter une règle mineure pour sauver une vie ?',
        options: { a: 'Embellissements (tahsiniyyat)', b: 'Nécessités (daruriyyat)', c: 'Bienséance facultative' },
        explanation: 'La sauvegarde de la vie relève des nécessités (daruriyyat), primant sur les restrictions mineures en situation d’urgence vitale.',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba : croissance de la dette vs partage des risques',
    oneLine:
      'Le droit islamique classique interdit l’intérêt garanti sur un prêt (riba) et oriente le financement vers le commerce adossé à des actifs ou les partenariats à risque partagé.',
    steps: {
      s1: {
        title: 'Que signifie riba ?',
        explain:
          'Signifiant littéralement « accroissement » ou « surplus », le {{riba}} désigne un gain contractuel garanti sur un prêt ou un échange inégal de denrées de même nature.',
        ruleCard: {
          gloss: 'Surplus interdit sur une dette ou troc inégal',
          ruling: 'Strictement interdit selon le consensus classique de toutes les grandes écoles.',
        },
      },
      s2: {
        title: 'Riba al-Nasi’ah : majoration pour délai',
        explain:
          'Le {{riba-al-nasiah}} consiste à facturer un surplus simplement pour différer le remboursement d’un {{qard}}. Que l’emprunteur réussisse ou échoue, la dette continue de croître.',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `Vigne de dette : ${amt.toLocaleString()} à ${rate}% sur ${yrs} ans atteint ${owed.toLocaleString()} quel que soit le résultat de l’entreprise.`;
        },
      },
      s3: {
        title: 'Riba al-Fadl : troc inégal de même espèce',
        explain:
          'Le {{riba-al-fadl}} interdit d’échanger au comptant des quantités inégales d’un même bien de base (classiquement or, argent, blé, orge, dattes ou sel) afin d’empêcher l’usure déguisée.',
      },
      s4: {
        title: 'Pourquoi les juristes s’y opposaient — et le point de vue économique classique',
        explain:
          'Les juristes classiques estimaient que la monnaie est un intermédiaire d’échange qui ne doit pas produire de monnaie sans risque ni commerce réel. Les économistes conventionnels répondent que l’intérêt rémunère la préférence temporelle et l’inflation.',
      },
      s5: {
        title: 'L’alternative : partage des profits et des pertes',
        explain:
          'Plutôt que de prêter de l’argent à intérêt fixe, la jurisprudence oriente vers {{mudarabah}}, {{musharakah}} ou la vente d’actifs — où le rendement reflète le résultat réel.',
        ruleCard: {
          gloss: 'Le gain légitime accompagne la prise de risque',
          ruling: 'La rémunération du capital est licite lorsqu’elle est liée à la propriété réelle ou au risque entrepreneurial.',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `Champ partagé (${out}% de résultat) : gain total ${pnl.toLocaleString()}. L’investisseur reçoit ${Math.round((pnl * share) / 100).toLocaleString()} (${share}%) ; le gestionnaire reçoit ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}.`;
          }
          return `Champ partagé (${out}% de résultat) : la perte de ${Math.abs(pnl).toLocaleString()} est absorbée par le capital ; le travailleur perd son effort non rémunéré.`;
        },
      },
      s6: {
        title: 'Le débat moderne sur l’intérêt bancaire',
        explain:
          'Des instances majeures comme l’Académie du fiqh de l’OCI classent l’intérêt bancaire conventionnel comme {{riba}}. Une minorité de savants contemporains et certaines fatwas historiques (notamment en Égypte) ont soutenu que certains dépôts bancaires diffèrent.',
      },
    },
    interaction: {
      amount: { label: 'Capital initial' },
      years: { label: 'Années' },
      rate: { label: 'Taux d’intérêt' },
      profitShare: { label: 'Part de profit de l’investisseur' },
      outcome: { label: 'Résultat du projet' },
    },
    schoolsDiffer: [
      {
        topic: 'Extension du riba al-fadl au-delà des six denrées classiques',
        positions: [
          { school: 'Hanafite & Hanbalite', view: 'Étendent la règle selon la mesure/le poids et le genre commun aux autres marchandises.' },
          { school: 'Malikite & Chafiite', view: 'Lient l’analogie spécifiquement aux monnaies (or/argent/devises) et aux denrées alimentaires de base ou conservables.' },
        ],
      },
      {
        topic: 'Intérêt bancaire moderne',
        positions: [
          { school: 'Conseils majoritaires (Académie OCI, AAOIFI)', view: 'Considèrent les prêts et dépôts bancaires à intérêt comme du {{riba-al-nasiah}}.' },
          { school: 'Avis minoritaires / fatwas institutionnelles historiques', view: 'Certains muftis (par ex. certaines fatwas égyptiennes sur les certificats d’épargne d’État) ont distingué les rendements réglementés de l’usure préislamique.' },
        ],
      },
    ],
    classicalVsModern:
      'Les juristes classiques examinaient le troc de marchandises et les prêts en dinars d’or et dirhams d’argent. Les savants modernes débattent de la monnaie fiduciaire, de l’indexation sur l’inflation et de l’intérêt bancaire réglementé — l’industrie de la finance islamique reposant majoritairement sur l’interdiction de l’intérêt.',
    verify: {
      'quran-riba-refs': 'Références exactes des versets (souvent Sourate al-Baqarah 2:275-280 et Al Imran 3:130) et formulation précise.',
      'bank-interest-debate': 'Chronologie historique et portée exacte des fatwas institutionnelles égyptiennes sur les intérêts bancaires.',
    },
    quiz: {
      q1: {
        prompt: 'Qu’est-ce qui distingue le riba al-nasi’ah du riba al-fadl ?',
        options: {
          a: 'Le riba al-nasi’ah est un surplus pour délai sur une dette ; le riba al-fadl est un troc comptant inégal d’une même denrée',
          b: 'Le riba al-nasi’ah ne concerne que l’or ; le riba al-fadl ne concerne que le papier-monnaie',
          c: 'Les deux termes désignent des dons charitables',
        },
        explanation: 'Nasi’ah porte sur le délai d’une dette, tandis que fadl vise l’échange immédiat déséquilibré de biens identiques.',
      },
      q2: {
        prompt: 'Si une entreprise subit une perte de -20% (sans négligence), que se passe-t-il en dette vs partage de profits ?',
        options: {
          a: 'Dans les deux cas, l’emprunteur paie capital plus intérêts',
          b: 'En dette, l’emprunteur doit toujours capital et intérêts ; en partage, le capital absorbe la perte financière',
          c: 'En partage, le travailleur verse une amende à l’investisseur',
        },
        explanation: 'Un prêt garantit le remboursement quel que soit le résultat, tandis que le partage lie rendement et perte à la réalité économique.',
      },
      q3: {
        prompt: 'Comment les grandes institutions fiqh internationales jugent-elles l’intérêt bancaire conventionnel ?',
        options: {
          a: 'Elles l’approuvent à l’unanimité',
          b: 'La majorité le classe comme riba interdit, bien que des avis minoritaires existent',
          c: 'Elles obligent chaque banque à facturer 5% d’intérêt',
        },
        explanation: 'Des organismes comme l’Académie du fiqh de l’OCI le classent comme riba tout en reconnaissant l’existence de débats minoritaires.',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Gharar : l’incertitude dans les contrats',
    oneLine:
      'Le droit islamique des contrats annule les accords viciés par une incertitude excessive (gharar) sur l’objet, le prix ou la livraison, tout en tolérant l’ambiguïté mineure courante.',
    steps: {
      s1: {
        title: 'Que signifie gharar ?',
        explain:
          '{{gharar}} désigne un aléa ou une ambiguïté excessive dans un contrat — par exemple vendre un bien sans savoir ce qu’il est, s’il existe ou s’il pourra être livré.',
        ruleCard: {
          gloss: 'Incertitude contractuelle excessive',
          ruling: 'Le gharar majeur invalide les contrats commutatifs ; le gharar mineur est toléré.',
        },
      },
      s2: {
        title: 'Trois sources d’incertitude',
        explain:
          'Les juristes vérifient trois points avant de valider une vente : l’objet est-il défini ? Le prix est-il clair ? La livraison dépend-elle du vendeur ?',
      },
      s3: {
        title: 'Exemples classiques interdits',
        explain:
          'Les manuels citent comme {{gharar}} majeur la vente du « poisson encore dans la mer », d’une récolte future non spécifiée ou du contenu inconnu d’une caisse fermée.',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: 'aucun élément inconnu',
            subject: 'objet inconnu',
            price: 'prix inconnu',
            delivery: 'livraison inconnue',
          };
          if (c === 'fish') return 'Vente de poisson encore en mer : existence et livraison inconnues → Défectueux (gharar majeur).';
          if (c === 'crop') return 'Vente d’une récolte non née sans spécification → Défectueux (gharar majeur).';
          if (c === 'car') return `Vente de voiture avec ${u === 'none' ? 'cahier des charges complet → Valide' : `${uLabels[u] ?? u} → Défectueux`}.`;
          if (c === 'rental') return 'Loyer mensuel fixe avec consommation d’eau variable → Toléré (gharar mineur inévitable).';
          return 'Contrat Salam standard avec qualité, poids et date exacts → Exception valide.';
        },
      },
      s4: {
        title: 'Le gharar mineur est toléré',
        explain:
          'Le droit reste pragmatique : les juristes classiques tolèrent l’incertitude mineure inévitable (gharar yasir), comme louer une chambre sans mesurer chaque goutte d’eau utilisée.',
        ruleCard: {
          gloss: 'Incertitude mineure et inévitable',
          ruling: 'Tolérée afin que le commerce et les locations quotidiennes puissent fonctionner.',
        },
      },
      s5: {
        title: 'Contrats à terme valides : Salam et Istisna’',
        explain:
          'Des biens non encore fabriqués ou récoltés peuvent être vendus via {{salam}} (denrées agricoles payées d’avance) ou {{istisna}} (fabrication sur mesure) car des spécifications précises suppriment l’ambiguïté.',
      },
    },
    interaction: {
      contract: {
        label: 'Exemple de contrat',
        options: {
          fish: 'Poisson encore dans la mer',
          crop: 'Récolte future non définie',
          car: 'Vente de voiture (personnalisable)',
          rental: 'Location + usage d’eau mineur',
          salam: 'Vente à terme Salam définie',
        },
      },
      unknown: {
        label: 'Qu’est-ce qui est inconnu ?',
        options: { none: 'Rien', subject: 'Objet', price: 'Prix', delivery: 'Livraison' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Rigueur de la frontière entre gharar mineur et majeur',
        positions: [
          { school: 'Malikite', view: 'Tend à autoriser certains éléments accessoires et les donations (hibah) même avec une incertitude mineure.' },
          { school: 'Chafiite & Hanbalite', view: 'Appliquent des critères formels plus stricts sur la connaissance de l’objet et du prix dès la signature des ventes.' },
        ],
      },
    ],
    classicalVsModern:
      'Les traités classiques évaluaient les ventes de marché comme le bétail à naître ou les récoltes non pesées. Les savants modernes appliquent le critère du gharar aux produits dérivés, options, assurances et coffres aléatoires numériques.',
    quiz: {
      q1: {
        prompt: 'Quels trois éléments doivent être clairs pour éviter le gharar excessif dans une vente ?',
        options: {
          a: 'L’objet, le prix et la capacité de livraison',
          b: 'La couleur de l’encre, le jour et l’âge de l’acheteur',
          c: 'L’agence bancaire, le numéro fiscal et le symbole monétaire',
        },
        explanation: 'Les juristes vérifient la définition claire du bien, du prix et de la capacité de livraison.',
      },
      q2: {
        prompt: 'Comment le droit islamique traite-t-il l’incertitude mineure inévitable (ex. consommation exacte d’eau dans un bail) ?',
        options: {
          a: 'Elle annule tous les contrats de location',
          b: 'Elle est tolérée comme gharar mineur (gharar yasir)',
          c: 'Elle transforme le loyer en riba',
        },
        explanation: 'Le gharar mineur est toléré pour ne pas paralyser les échanges quotidiens.',
      },
      q3: {
        prompt: 'Pourquoi le contrat à terme Salam est-il valide bien que la récolte n’existe pas encore ?',
        options: {
          a: 'La définition exacte du type, qualité, quantité et date supprime l’incertitude excessive',
          b: 'Parce que les ventes à terme ignorent toutes les règles de contrat',
          c: 'Parce que le prix est décidé après la récolte',
        },
        explanation: 'Le paiement intégral d’avance et des spécifications strictes maîtrisent l’ambiguïté.',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Maysir : jeu à somme nulle vs création de valeur',
    oneLine:
      'Le droit islamique interdit le maysir — le pari à somme nulle où l’un gagne strictement aux dépens d’un autre sans créer de valeur économique réelle.',
    steps: {
      s1: {
        title: 'Que signifie maysir ?',
        explain:
          '{{maysir}} vient d’une racine arabe liée aux jeux de hasard et au gain sans effort ; il désigne le jeu d’argent où la richesse change de mains par pure chance.',
        ruleCard: {
          gloss: 'Jeu de hasard ou pari à somme nulle',
          ruling: 'Interdit dans la jurisprudence classique dès que le gain dépend du pur hasard.',
        },
      },
      s2: {
        title: 'Pourquoi distinguer le transfert à somme nulle du commerce ?',
        explain:
          'Dans un pari, la richesse totale n’augmente jamais — le gagnant prend ce que les autres perdent. Dans le commerce ou la {{mudarabah}}, le risque accompagne la production de biens ou de services utiles.',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return 'Projet / actif réel attaché : la valeur totale croît grâce au travail et aux marchandises — passant d’une cagnotte à somme nulle à une chaîne créatrice de valeur.';
          }
          return 'Mode pari : 3 joueurs misent 100 chacun ; 1 prend 300, 2 perdent 100 chacun. Valeur sociale nette créée = 0.';
        },
      },
      s3: {
        title: 'Comment la cagnotte devient une chaîne productive',
        explain:
          'Associez le capital à un bien réel ou un service utile — transport de blé, fabrication ou mutualisation coopérative des risques ({{takaful}}) — et la structure économique se transforme.',
        ruleCard: {
          gloss: 'Échange dans l’économie réelle',
          ruling: 'Le risque commercial est licite lorsqu’il est lié à des biens, des services ou une entreprise productive.',
        },
      },
      s4: {
        title: 'Spéculation vs couverture commerciale',
        explain:
          'Tout commerçant affronte des variations de prix. Les juristes distinguent le risque légitime de détention de stocks réels des paris purement financiers sur les cours sans intention de livraison.',
      },
      s5: {
        title: 'Cas modernes controversés',
        explain:
          'Les juristes débattent aujourd’hui des produits dérivés (contrats à terme, options), de l’assurance commerciale classique, des loteries et des loot boxes numériques au regard du {{maysir}} et du {{gharar}}.',
        ruleCard: {
          gloss: 'Contrats financiers contemporains',
          ruling: 'Fortement débattus ; la majorité rejette les dérivés spéculatifs purs et propose le takaful au lieu de l’assurance.',
        },
      },
    },
    interaction: {
      mode: {
        label: 'Structure',
        options: { wager: 'Pari à somme nulle', venture: 'Projet productif' },
      },
      realAsset: { label: 'Attacher un bien / service réel' },
    },
    schoolsDiffer: [
      {
        topic: 'Assurance commerciale conventionnelle et dérivés financiers modernes',
        positions: [
          {
            school: 'Majorité des conseils de finance islamique (Académie OCI, AAOIFI)',
            view: 'Jugent l’assurance commerciale et les dérivés réglés purement en cash défectueux pour {{gharar}} et {{maysir}}, privilégiant le {{takaful}}.',
          },
          {
            school: 'Juristes minoritaires',
            view: 'Soutiennent que l’assurance réglementée mutualise des risques réels à grande échelle et sert la {{maslahah}}, loin du jeu récréatif.',
          },
        ],
      },
    ],
    classicalVsModern:
      'Classiquement, les règles sur le maysir visaient les dés, les tirages par flèches et les paris. Aujourd’hui, le même prisme s’applique aux options boursières, contrats à terme, spéculations sur crypto-actifs et boîtes à butin dans les jeux vidéo.',
    verify: {
      'quran-maysir-refs': 'Références coraniques exactes sur le maysir (souvent Sourate al-Baqarah 2:219 et al-Ma’idah 5:90-91).',
      'modern-maysir-cases': 'Positions nationales variables des fatwas sur les loot boxes de jeux vidéo et les swaps de couverture.',
    },
    quiz: {
      q1: {
        prompt: 'Qu’est-ce qui caractérise le maysir en jurisprudence islamique ?',
        options: {
          a: 'Une partie gagne strictement aux dépens d’une autre par le hasard sans création de valeur',
          b: 'Toute entreprise exposée à des profits incertains',
          c: 'Une marge fixe sur des marchandises livrées',
        },
        explanation: 'Le maysir est un jeu à somme nulle fondé sur la chance, à la différence du risque commercial productif.',
      },
      q2: {
        prompt: 'Comment réagissent la majorité des conseils de finance islamique face à l’assurance commerciale classique ?',
        options: {
          a: 'Ils la critiquent pour gharar/maysir et promeuvent le takaful coopératif, bien qu’une minorité l’autorise',
          b: 'Tous les savants la déclarent obligatoire',
          c: 'L’assurance n’est jamais abordée en fiqh moderne',
        },
        explanation: 'Les avis divergent : les grands conseils préfèrent le takaful mutuel tandis que certains juristes autorisent l’assurance encadrée.',
      },
      q3: {
        prompt: 'Quel élément transforme un fonds commun en commerce légitime plutôt qu’en pari ?',
        options: {
          a: 'Des dés plus colorés',
          b: 'Lier le capital à des biens réels, des services ou une solidarité mutuelle',
          c: 'Cacher les règles aux participants',
        },
        explanation: 'Le lien avec l’économie réelle ou l’entraide mutuelle sort l’opération du pari à somme nulle.',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: 'Le portique de validité des contrats',
    oneLine:
      'Le droit commercial islamique part d’une large liberté contractuelle, vérifiant chaque accord à travers quatre filtres : sans riba, sans gharar excessif, sans maysir et avec consentement licite.',
    steps: {
      s1: {
        title: 'La liberté contractuelle est la règle de base',
        explain:
          'Une idée reçue veut que le droit islamique n’autorise qu’une courte liste de contrats médiévaux. La majorité des juristes pose la licéité par défaut tant qu’aucune interdiction ne s’applique.',
        ruleCard: {
          gloss: 'Licéité de principe dans les transactions',
          ruling: 'Les nouveaux contrats commerciaux sont valides s’ils évitent les interdits fondamentaux et l’injustice.',
        },
      },
      s2: {
        title: 'Filtre 1 : Sans Riba',
        explain:
          'Premier contrôle : le contrat prévoit-il un intérêt sur un {{qard}} ou des pénalités composées sur une dette impayée ? Si oui, le premier voyant passe au rouge.',
      },
      s3: {
        title: 'Filtre 2 : Sans Gharar excessif',
        explain:
          'Deuxième contrôle : l’objet, le prix et la livraison sont-ils suffisamment définis ? L’incertitude mineure passe ; l’ambiguïté majeure déclenche le voyant {{gharar}}.',
      },
      s4: {
        title: 'Filtre 3 : Sans Maysir',
        explain:
          'Troisième contrôle : s’agit-il d’un échange réel de biens ou services, ou d’un pari pur ({{maysir}}) où l’un gagne uniquement grâce à la perte d’un autre ?',
      },
      s5: {
        title: 'Filtre 4 : Objet licite et consentement mutuel',
        explain:
          'Dernier contrôle : les deux parties doivent consentir librement sans contrainte ni fraude, et l’objet doit être licite (ni biens volés ni substances interdites).',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': 'Préréglage : Vente au comptant d’un ordinateur — Prix clair, bien livré, consentement mutuel. Passe les 4 filtres !',
            'interest-loan': 'Préréglage : Prêt de trésorerie à 12% — Échoue au Filtre 1 (Riba).',
            'mystery-box': 'Préréglage : Caisse mystère scellée — Échoue au Filtre 2 (Gharar excessif : objet inconnu).',
            'lottery-ticket': 'Préréglage : Billet de tombola en espèces — Échoue au Filtre 3 (Maysir) et Filtre 2 (Gharar).',
            'late-compound': 'Préréglage : Vente à crédit avec pénalité de retard composée — Échoue au Filtre 1 (Riba sur dette échue).',
            'valid-salam': 'Préréglage : Vente à terme Salam de blé définie — Passe les 4 filtres grâce aux spécifications exactes et au paiement d’avance !',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba',
              i.hasGharar && 'Gharar',
              i.hasMaysir && 'Maysir',
              i.unlawful && 'Objet / Consentement',
            ].filter(Boolean);
            return `Substitutions actives — Bloqué à : ${fails.join(', ')}.`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: 'Contrat prédéfini',
        options: {
          'clean-sale': '1. Vente au comptant (Valide)',
          'interest-loan': '2. Prêt à 12% (Défaut Riba)',
          'mystery-box': '3. Caisse mystère scellée (Défaut Gharar)',
          'lottery-ticket': '4. Billet de loterie (Défaut Maysir)',
          'late-compound': '5. Vente + pénalité composée (Riba)',
          'valid-salam': '6. Récolte Salam définie (Valide)',
        },
      },
      hasRiba: { label: 'Ajouter intérêt / pénalité de retard' },
      hasGharar: { label: 'Masquer les spécifications du bien' },
      hasMaysir: { label: 'Rendre le gain purement aléatoire' },
      unlawful: { label: 'Contrainte / bien illicite' },
    },
    schoolsDiffer: [
      {
        topic: 'Portée de la liberté contractuelle sur les clauses ajoutées',
        positions: [
          { school: 'Hanbalite (ex. Ibn Taymiyya)', view: 'Adopte la vision la plus large : toute clause ajoutée par les parties est valide sauf interdiction explicite.' },
          { school: 'Zahirite (historique)', view: 'Position la plus stricte, limitant les stipulations valides aux clauses nommément citées dans les textes.' },
          { school: 'Hanafite, Malikite, Chafiite', view: 'Voies médianes vérifiant qu’une clause ne contredit pas l’objet du contrat ni n’introduit de {{riba}}/{{gharar}}.' },
        ],
      },
    ],
    classicalVsModern:
      'Dans les tribunaux classiques de qadis, un contrat vicié était nul (batil) ou rectifiable en retirant la clause fautive (fasid, surtout en droit hanafite). Les banques islamiques modernes automatisent ce filtrage via les contrôles des comités de charia et les normes AAOIFI.',
    quiz: {
      q1: {
        prompt: 'Quel est le principe de départ des contrats commerciaux selon la plupart des juristes ?',
        options: {
          a: 'Licéité sauf application d’une interdiction précise (comme le riba ou le gharar excessif)',
          b: 'Tout contrat moderne est interdit s’il n’existait pas avant l’an 900',
          c: 'Seul le troc sans monnaie est autorisé',
        },
        explanation: 'La majorité des juristes affirme une large liberté contractuelle en l’absence de riba, gharar excessif, maysir ou contrainte.',
      },
      q2: {
        prompt: 'Quel filtre bloquerait la vente d’un objet non spécifié enfermé dans une boîte close ?',
        options: { a: 'Filtre 2 : Gharar excessif', b: 'Filtre 1 : Riba al-Nasi’ah', c: 'Aucun — les boîtes mystères passent tous les filtres' },
        explanation: 'Vendre un objet indéfini crée une incertitude excessive (gharar).',
      },
      q3: {
        prompt: 'Outre l’absence de riba, gharar et maysir, que doit vérifier le Filtre 4 ?',
        options: {
          a: 'Le consentement mutuel et la licéité de l’objet',
          b: 'Que l’acheteur soit une banque',
          c: 'Que le prix double chaque année',
        },
        explanation: 'Un contrat valide exige un libre consentement et un objet licite et livrable.',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Partenariats Mudarabah & Musharakah',
    oneLine:
      'Les sociétés islamiques distinguent le financement en capital seul (Mudarabah) de la coentreprise en capital mixte (Musharakah), liant le profit aux ratios convenus et la perte au capital investi.',
    steps: {
      s1: {
        title: 'Deux structures classiques de fonds propres',
        explain:
          'Sans prêt à intérêt, le commerce islamique s’appuie sur le partenariat : {{mudarabah}} (investisseur commanditaire + gérant) et {{musharakah}} (coentreprise à capitaux conjoints).',
        ruleCard: {
          gloss: 'Financement en commandite et société à capital commun',
          ruling: 'Alternatives licites aux prêts commerciaux portant intérêt.',
        },
      },
      s2: {
        title: 'Qui apporte le capital initial ?',
        explain:
          'En {{mudarabah}}, seul le Partenaire A ({{rabb-al-mal}}) apporte 100 000 de capital tandis que B ({{mudarib}}) gère. En {{musharakah}}, tous deux apportent du capital (ex. 60 000 et 40 000).',
      },
      s3: {
        title: 'Les bénéfices se partagent selon un ratio convenu',
        explain:
          'Les deux contrats interdisent de garantir un montant fixe. Les partenaires fixent un pourcentage — ex. 60/40 — proportionnel au bénéfice réel.',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudarabah' : 'Musharakah';
          if (pnl >= 0) {
            return `${label} (+${out}%) : le profit de ${pnl.toLocaleString()} se partage à ${ratio}% (${Math.round((pnl * ratio) / 100).toLocaleString()}) pour A et ${100 - ratio}% (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) pour B.`;
          }
          return `${label} (${out}% de perte) : ${type === 'mudarabah' ? 'le Partenaire A absorbe 100% de la perte financière ; B perd son travail non payé.' : 'la perte de ' + Math.abs(pnl).toLocaleString() + ' se répartit strictement à 60/40 selon le capital (60k / 40k).'}`;
        },
      },
      s4: {
        title: 'Les pertes suivent la propriété du capital',
        explain:
          'Sans négligence fautive, toute perte financière suit strictement la part de capital : 100% sur l’investisseur en {{mudarabah}}, ou au prorata (ex. 60/40) en {{musharakah}}.',
      },
      s5: {
        title: 'Musharakah dégressive dans le financement immobilier moderne',
        explain:
          'Les banques islamiques adaptent la {{musharakah}} en « Musharakah dégressive » pour le logement : banque et acheteur codétiennent le bien, et l’acheteur paie un loyer tout en rachetant progressivement les parts de la banque.',
      },
    },
    interaction: {
      kind: {
        label: 'Partenariat',
        options: {
          mudarabah: 'Mudarabah (capital 100% / 0%)',
          musharakah: 'Musharakah (capital 60% / 40%)',
        },
      },
      ratio: { label: 'Part de profit du partenaire A' },
      outcome: { label: 'Résultat du projet' },
    },
    schoolsDiffer: [
      {
        topic: 'Le ratio de profit peut-il différer du ratio de capital en Musharakah ?',
        positions: [
          { school: 'Hanafite & Hanbalite', view: 'Autorisent un ratio de profit différent de l’apport si un associé fournit un surcroît de gestion (les pertes restant toujours au prorata du capital).' },
          { school: 'Malikite & Chafiite', view: 'Exigent généralement que profits et pertes suivent tous deux exactement la proportion du capital apporté.' },
        ],
      },
    ],
    classicalVsModern:
      'La mudarabah et la musharakah classiques animaient les caravanes de la Route de la Soie et de Méditerranée. Les banques modernes les utilisent moins pour les PME en raison des coûts de suivi, privilégiant la Musharakah dégressive pour l’immobilier et les projets.',
    verify: {
      'hanafi-profit-ratio': 'Conditions précises permettant en droit hanafite au profit d’un associé non gérant de dépasser sa part de capital.',
    },
    quiz: {
      q1: {
        prompt: 'Quelle est la différence clé entre Mudarabah et Musharakah ?',
        options: {
          a: 'En Mudarabah un seul apporte le capital ; en Musharakah les deux apportent du capital',
          b: 'La Mudarabah facture un intérêt fixe ; la Musharakah non',
          c: 'La Musharakah interdit le partage des bénéfices',
        },
        explanation: 'La Mudarabah associe un apporteur de capital pur et un gérant ; la Musharakah réunit des capitaux conjoints.',
      },
      q2: {
        prompt: 'Si une Musharakah (capital 60% / 40%) perd 10 000 sans négligence, comment la perte est-elle répartie ?',
        options: {
          a: 'Selon le ratio de profit librement choisi',
          b: '6 000 par A et 4 000 par B (au prorata du capital)',
          c: '100% par le gérant',
        },
        explanation: 'Dans l’ensemble du fiqh majoritaire, la perte financière en Musharakah suit strictement l’apport en capital.',
      },
      q3: {
        prompt: 'Comment s’applique la Musharakah dégressive au logement islamique ?',
        options: {
          a: 'Banque et client codétiennent le bien ; le client paie un loyer et rachète peu à peu les parts de la banque',
          b: 'Le client ne devient jamais propriétaire',
          c: 'La banque prête du cash à taux variable',
        },
        explanation: 'Chaque échéance combine loyer sur la part restante de la banque et rachat progressif du capital immobilier.',
      },
    },
  },

  'm2-3-ijara': {
    title: 'Ijara : louer l’usage tout en gardant la propriété',
    oneLine:
      'Dans l’Ijara, le propriétaire conserve le titre juridique et supporte les risques structurels majeurs tout en louant l’usage utile (usufruit) du bien contre un loyer convenu.',
    steps: {
      s1: {
        title: 'Vendre l’usage, pas le bien lui-même',
        explain:
          '{{ijara}} consiste à louer l’utilité (usufruit) d’un bien pour une durée et un loyer définis. Comme le bailleur garde le titre, le loyer rémunère la mise à disposition d’un actif réel.',
        ruleCard: {
          gloss: 'Location d’usufruit ou de services',
          ruling: 'Licite lorsque l’actif, la durée et le loyer sont clairement définis.',
        },
      },
      s2: {
        title: 'L’usage circule ; le titre reste ancré',
        explain:
          'Le preneur conduit le véhicule et verse le loyer, tandis que la propriété demeure chez le bailleur — contrairement à un prêt où l’emprunteur devient propriétaire dès le premier jour.',
      },
      s3: {
        title: 'Qui paie en cas de panne ou de sinistre ?',
        explain:
          'La propriété emportant la responsabilité, le bailleur assume l’entretien structurel et la perte totale fortuite. Le locataire paie le carburant courant et les dégâts liés à un mauvais usage.',
        ruleCard: {
          gloss: 'Le droit au revenu suit la charge du risque',
          ruling: 'Le bailleur doit assumer les réparations liées à la propriété pour justifier le loyer.',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return 'Défaut structurel / de propriété : le propriétaire (bailleur) paie la réparation ; si le bien devient inutilisable sans faute du locataire, le loyer cesse.';
          }
          if (dmg === 'misuse') {
            return 'Mauvais usage / négligence du locataire : le preneur répond des réparations car le dommage résulte d’un manque de soin.';
          }
          return 'Sélectionnez un incident de maintenance ci-dessus pour voir qui supporte les frais de réparation.';
        },
      },
      s4: {
        title: 'Ijara wa Iqtina : location avec transfert final',
        explain:
          'Les banques islamiques associent souvent le bail à une promesse distincte de don ou vente finale ({{ijara-wa-iqtina}}). Fusionner les deux dans une clause contraignante unique est controversé.',
        ruleCard: {
          gloss: 'Location aboutissant au transfert de propriété',
          ruling: 'Autorisée par l’AAOIFI si le transfert intervient via un acte distinct de don ou de vente.',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? 'Mode location-acquisition actif : au terme du bail, un acte distinct de don/vente transfère le titre au locataire.'
            : 'Mode Ijara simple actif : à la fin du bail, le véhicule retourne au propriétaire.',
      },
      s5: {
        title: 'Comment les banques révisent le loyer sur le long terme',
        explain:
          'Pour les baux immobiliers de 15 à 25 ans, les banques réajustent souvent le loyer tous les 1 à 3 ans selon un indice — alimentant le débat sur la proximité avec les taux variables.',
      },
    },
    interaction: {
      mode: {
        label: 'Modèle de bail',
        options: {
          plain: 'Ijara simple (retour au propriétaire)',
          iqtina: 'Ijara wa Iqtina (transfert final)',
        },
      },
      damageType: {
        label: 'Tester un incident technique',
        options: {
          none: 'Fonctionnement normal',
          structural: 'Panne moteur / toiture majeure',
          misuse: 'Sinistre par négligence du preneur',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Associer un bail et un futur transfert de propriété',
        positions: [
          { school: 'AAOIFI & nombreux comités contemporains', view: 'Autorisent {{ijara-wa-iqtina}} à condition que le contrat de bail et l’acte final de vente/don soient juridiquement séparés.' },
          { school: 'Critiques & approche classique stricte', view: 'Mettent en garde contre la combinaison de deux contrats interdépendants ou le transfert implicite du gros entretien au locataire.' },
        ],
      },
    ],
    classicalVsModern:
      'Classiquement, l’ijara régissait l’embauche, les logements et les bêtes de somme avec entretien lourd à charge du bailleur. Les banques modernes l’ont adaptée au crédit-bail immobilier et d’équipement.',
    verify: {
      'ijara-transfer': 'Conditions rédactionnelles exactes séparant le bail de la cession finale dans la norme AAOIFI n° 9.',
    },
    quiz: {
      q1: {
        prompt: 'Dans une Ijara valide, qui supporte les grosses réparations structurelles pour garder le bien utilisable ?',
        options: { a: 'Le propriétaire (bailleur)', b: 'Toujours le locataire, même pour vices cachés', c: 'Aucune des deux parties' },
        explanation: 'Conservant la propriété et percevant un loyer, le bailleur supporte l’entretien structurel.',
      },
      q2: {
        prompt: 'Qu’est-ce qui distingue Ijara wa Iqtina de l’Ijara simple ?',
        options: {
          a: 'Elle se conclut par un don ou une vente distincte transférant la propriété au locataire',
          b: 'Elle interdit de payer un loyer',
          c: 'Elle transforme le bail en prêt d’argent',
        },
        explanation: 'Ijara wa Iqtina associe un bail à un mécanisme séparé de cession au terme du contrat.',
      },
      q3: {
        prompt: 'Quand le locataire répond-il des dégâts causés au bien loué ?',
        options: {
          a: 'En cas de négligence ou de mauvais usage avéré de sa part',
          b: 'Jamais, en aucune circonstance',
          c: 'Dès que les taux d’intérêt mondiaux changent',
        },
        explanation: 'Le preneur est dépositaire du bien et répond des dommages issus d’une faute ou d’un abus d’usage.',
      },
    },
  },

  'm2-4-salam': {
    title: 'Salam : financement agricole à terme',
    oneLine:
      'Le Salam permet à un acheteur de payer intégralement aujourd’hui des biens standardisés livrés à une récolte future — procurant du fonds de roulement au producteur sans prêt à intérêt.',
    steps: {
      s1: {
        title: 'Pourquoi les agriculteurs ont besoin de liquidités avant la récolte',
        explain:
          'L’agriculteur a besoin d’argent aux semailles pour graines et irrigation, avant que la récolte n’existe. Emprunter à intérêt déclenche le {{riba}} ; vendre une récolte floue déclenche le {{gharar}}.',
      },
      s2: {
        title: 'Paiement intégral d’avance au contrat',
        explain:
          'Dans le {{salam}}, l’acheteur paie 100% du prix comptant à la signature (règle majoritaire). En retour, le producteur s’engage sur la livraison d’un volume précis à la récolte.',
        ruleCard: {
          gloss: 'Vente à terme payée d’avance de biens fongibles définis',
          ruling: 'Exception licite à la règle d’inexistence si le prix est payé comptant et les spécifications exactes.',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `Paiement initial : ${tons} tonnes × ${price}/tonne = ${(tons * price).toLocaleString()} versés à la signature.`;
        },
      },
      s3: {
        title: 'Des spécifications strictes éliminent le Gharar',
        explain:
          'Pour éviter le {{gharar}}, le contrat doit préciser espèce, grade qualité, poids ou volume exact, date et lieu de livraison — sur des biens fongibles (non liés à un seul champ).',
        dynamicNote: (i) =>
          i.vagueSpec
            ? 'DÉFECTUEUX : avec des spécifications vagues, le contrat Salam échoue pour gharar excessif !'
            : 'VALIDE : espèce (blé dur rouge), grade 1, tonnage exact et date de récolte sont tous fixés.',
      },
      s4: {
        title: 'Livraison à la récolte sans capitalisation de dette',
        explain:
          'À la récolte, l’agriculteur livre les sacs convenus à l’entrepôt. Si son propre champ produit moins, il complète au grade convenu sur le marché.',
      },
      s5: {
        title: 'Salam parallèle dans la finance des matières premières',
        explain:
          'Les banques islamiques utilisent le « Salam parallèle » : achat d’avance auprès de producteurs dans un contrat et revente à terme équivalente dans un second contrat totalement indépendant.',
      },
    },
    interaction: {
      tons: { label: 'Quantité' },
      price: { label: 'Prix par tonne' },
      vagueSpec: { label: 'Spécifications vagues' },
    },
    schoolsDiffer: [
      {
        topic: 'Le prix du Salam doit-il être versé immédiatement à la séance du contrat ?',
        positions: [
          { school: 'Hanafite, Chafiite, Hanbalite', view: 'Exigent le paiement intégral lors de la signature afin d’éviter d’échanger une dette future contre une autre dette future.' },
          { school: 'Malikite', view: 'Autorisent un bref délai jusqu’à trois jours (ou selon la coutume) sans majoration de prix.' },
        ],
      },
    ],
    classicalVsModern:
      'Classiquement, le Salam finançait les dattes, céréales et caravanes à Médine. Aujourd’hui, banques et acteurs agricoles utilisent le Salam et le Salam parallèle pour financer les intrants et récoltes.',
    quiz: {
      q1: {
        prompt: 'Comment le Salam aide-t-il un agriculteur sans prêt à intérêt ?',
        options: {
          a: 'L’acheteur paie 100% d’avance pour des récoltes spécifiées livrables plus tard',
          b: 'L’agriculteur emprunte du cash à 12% d’intérêt après récolte',
          c: 'Ni le prix ni la quantité ne sont convenus d’avance',
        },
        explanation: 'Le paiement initial procure des liquidités contre une livraison future standardisée.',
      },
      q2: {
        prompt: 'Qu’advient-il d’un contrat Salam si qualité et quantité restent floues ?',
        options: {
          a: 'Il devient défectueux pour gharar excessif',
          b: 'L’acheteur choisit n’importe quel volume à prix double',
          c: 'Rien ne change',
        },
        explanation: 'La précision exacte de l’espèce, qualité, quantité et date est impérative.',
      },
      q3: {
        prompt: 'En quoi l’école malikite diffère-t-elle sur le paiement comptant dans le Salam ?',
        options: {
          a: 'Elle tolère jusqu’à ~3 jours de délai après signature alors que les autres exigent un paiement immédiat',
          b: 'Elle interdit totalement le Salam',
          c: 'Elle permet de tout payer après la récolte',
        },
        explanation: 'Les hanafites, chafiites et hanbalites exigent un versement à la séance ; les malikites admettent une courte tolérance.',
      },
    },
  },

  'm2-5-istisna': {
    title: 'Istisna’ : fabrication et jalons de construction',
    oneLine:
      'L’Istisna’ permet de commander un bâtiment ou équipement fabriqué sur mesure avec paiements échelonnés selon l’avancement plutôt que tout payer d’avance.',
    steps: {
      s1: {
        title: 'Commander un ouvrage qui n’existe pas encore',
        explain:
          'Contrairement à l’achat de stocks existants, navires, machines ou immeubles doivent être construits sur commande. {{istisna}} fixe les plans et spécifications avant le début des travaux.',
        ruleCard: {
          gloss: 'Contrat de fabrication ou de construction',
          ruling: 'Licite avec cahier des charges précis ; paiement comptant, échelonné ou différé.',
        },
      },
      s2: {
        title: 'Différence entre Istisna’ et Salam',
        explain:
          'Le {{salam}} impose généralement 100% comptant pour des biens standardisés. Issu de l’{{istihsan}} hanafite, l’{{istisna}} permet des paiements par tranches au fil des travaux.',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Mode Istisna’ échelonné : ${m} étages sur 4 construits (${m * 25}% versés après vérification).`
            : `Mode tout d’avance (type Salam) : 100% versé dès l’étape 0 pour ${m} étages construits sur 4 — risque de contrepartie accru pour le client.`;
        },
      },
      s3: {
        title: 'Inspection par jalons et déblocage échelonné',
        explain:
          'Chaque jalon validé — fondations, gros œuvre, réseaux, remise des clés — libère une tranche de paiement, réduisant le risque de payer d’avance un ouvrage inachevé.',
      },
      s4: {
        title: 'Qui assume les risques d’achèvement et de malfaçon ?',
        explain:
          'Jusqu’à la réception formelle, le constructeur assume les risques de chantier, matériaux et vices d’exécution. Après livraison approuvée, le risque passe au client.',
      },
      s5: {
        title: 'Istisna’ parallèle dans le financement d’infrastructures',
        explain:
          'Les banques utilisent souvent l’{{istisna}} parallèle pour hôpitaux, centrales ou logements : un contrat avec l’entrepreneur et un second contrat indépendant avec l’acheteur final.',
      },
    },
    interaction: {
      milestones: { label: 'Jalons de chantier' },
      payMode: {
        label: 'Calendrier de paiement',
        options: {
          staged: 'Jalons échelonnés (Istisna’)',
          upfront: 'Tout d’avance (type Salam)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Reconnaissance classique de l’Istisna’ comme contrat autonome',
        positions: [
          { school: 'Hanafite', view: 'Reconnaît {{istisna}} comme contrat distinct valide par {{istihsan}} et coutume ({{urf}}).' },
          { school: 'Malikite, Chafiite, Hanbalite (classique)', view: 'Rattachaient la fabrication sur commande soit au {{salam}} (payé d’avance) soit à l’{{ijara}} (main-d’œuvre seule) ; de nombreux modernes adoptent l’approche hanafite.' },
        ],
      },
    ],
    classicalVsModern:
      'Classiquement, l’istisna’ couvrait artisans, outils et navires sur commande. Aujourd’hui, la norme AAOIFI n° 11 encadre les grands chantiers immobiliers et sukuk al-istisna’.',
    verify: {
      'istisna-standard': 'Plafonds précis des clauses pénales de retard dans la norme AAOIFI n° 11.',
    },
    quiz: {
      q1: {
        prompt: 'Comment le paiement en Istisna’ diffère-t-il du Salam ?',
        options: {
          a: 'L’Istisna’ autorise des paiements échelonnés ou différés par jalons, tandis que le Salam exige en général un paiement intégral d’avance',
          b: 'L’Istisna’ interdit tout paiement pendant 10 ans après livraison',
          c: 'Aucune différence',
        },
        explanation: 'L’échelonnement flexible rend l’Istisna’ adapté aux grands chantiers et fabrications.',
      },
      q2: {
        prompt: 'Quelle école classique a originellement consacré l’Istisna’ comme contrat indépendant ?',
        options: { a: 'Hanafite', b: 'Zahirite', c: 'Common Law anglaise' },
        explanation: 'Les juristes hanafites l’ont validé par istihsan et coutume commerciale.',
      },
      q3: {
        prompt: 'Avant l’inspection finale et la livraison, qui porte le risque de malfaçon ou de dommage sur chantier ?',
        options: {
          a: 'Le fabricant / constructeur',
          b: 'Le client avant toute remise des clés',
          c: 'La municipalité',
        },
        explanation: 'Tant que l’ouvrage n’est pas achevé et remis, le risque demeure chez le constructeur.',
      },
    },
  },
};
