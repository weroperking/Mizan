import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const FR_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: 'Zakat : seuil du Nisab et répartition',
    oneLine:
      'La zakat est un prélèvement annuel obligatoire de 2,5 % sur l’épargne et les actifs commerciaux nets détenus au-dessus d’un seuil (nisab) pendant une année lunaire (hawl), versé à huit catégories.',
    steps: {
      s1: {
        title: 'Un pilier obligatoire, pas une simple aumône facultative',
        explain:
          'La {{zakat}} est une obligation patrimoniale en islam visant à faire circuler l’épargne dormante et soutenir les personnes vulnérables plutôt que d’accumuler la richesse.',
        ruleCard: {
          gloss: 'Prélèvement annuel obligatoire sur le patrimoine éligible',
          ruling: 'Obligatoire à 2,5 % sur la monnaie et les stocks au-dessus du nisab après une année lunaire.',
        },
      },
      s2: {
        title: 'Étape 1 : Vérifier le seuil du Nisab',
        explain:
          'Seul le patrimoine net dépassant le {{nisab}} est imposé. Classiquement, il équivaut à environ 85 g d’or ou 595 g d’argent, après déduction des dettes immédiates.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? 'nisab or' : 'nisab argent';
          return `Patrimoine net imposable : $${z.net.toLocaleString()} contre ${stdLabel} (~$${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Au-dessus du nisab.' : 'Sous le nisab — zakat due = 0.'}`;
        },
      },
      s3: {
        title: 'Étape 2 : Une année lunaire complète (Hawl)',
        explain:
          'Les actifs doivent rester au-dessus du {{nisab}} durant une année lunaire ({{hawl}}). Résidence principale, outils et règles agricoles ou pastorales relèvent de régimes distincts.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return 'Hawl NON écoulé : 0 zakat due avant l’achèvement d’une année lunaire au-dessus du nisab.';
          return z.aboveNisab
            ? `Hawl écoulé et seuil atteint : 2,5 % dus = $${z.due.toLocaleString()}.`
            : 'Hawl écoulé, mais patrimoine net sous le nisab : 0 zakat due.';
        },
      },
      s4: {
        title: 'Étape 3 : 2,5 % versés dans huit canaux',
        explain:
          'Une fois due, la fraction de 2,5 % alimente huit catégories scripturaires : pauvres, indigents, collecteurs, cœurs à rapprocher, affranchissement, endettés, causes d’intérêt général/spirituel et voyageurs en détresse.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `Répartition de $${z.due.toLocaleString()} sur les huit canaux (~$${Math.round(z.due / 8).toLocaleString()} par canal à titre illustratif).`
            : 'Aucun versement dû avec ces montants — dépassez le nisab et validez le hawl pour voir la répartition.';
        },
      },
      s5: {
        title: 'Actifs modernes : actions, retraite et bijoux',
        explain:
          'Les normes contemporaines appliquent 2,5 % aux soldes bancaires et crypto-actifs, et soit à la valeur de marché (négoce) soit à un ratio d’environ 25–30 % d’actifs zakatables pour les actions long terme.',
      },
    },
    interaction: {
      cash: { label: 'Liquidités & épargne' },
      goldSilver: { label: 'Or / argent' },
      tradeStock: { label: 'Stocks commerciaux' },
      debts: { label: 'Dettes exigibles' },
      hawl: { label: '1 année lunaire (Hawl) écoulée' },
      nisabStd: {
        label: 'Référence du Nisab',
        options: { silver: 'Argent (~595 g)', gold: 'Or (~85 g)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Référence Or vs Argent pour le nisab de l’épargne',
        positions: [
          { school: 'Hanafite & savants axés sur l’aide sociale', view: 'Retiennent le {{nisab}} argent plus bas (~595 g) pour élargir la collecte en faveur des démunis.' },
          { school: 'Nombreux conseils modernes', view: 'Adoptent le {{nisab}} or (~85 g) comme indicateur plus stable d’aisance réelle aujourd’hui.' },
        ],
      },
      {
        topic: 'Bijoux personnels en or et argent portés régulièrement',
        positions: [
          { school: 'Malikite, Chafiite, Hanbalite', view: 'Exemptent les bijoux personnels portés habituellement pour se parer.' },
          { school: 'Hanafite', view: 'Incluent les bijoux en or et argent dépassant le {{nisab}} dans le calcul annuel.' },
        ],
      },
    ],
    classicalVsModern:
      'Historiquement, la zakat passait par le Bayt al-Mal et l’entraide locale. Aujourd’hui, quelques États la collectent par la loi (Arabie saoudite, Pakistan, Malaisie), tandis que dans la plupart des pays les particuliers la calculent et la distribuent directement ou via des associations.',
    verify: {
      'nisab-values': 'Équivalences exactes en grammes (~85 g or / ~595 g argent) et conversions au cours du jour.',
      'debt-deduction': 'Divergences entre écoles sur la déduction des dettes à long terme par rapport aux annuités courantes.',
      'quran-9-60': 'Citation exacte du verset (Sourate al-Tawbah 9:60) énumérant les huit catégories bénéficiaires.',
    },
    quiz: {
      q1: {
        prompt: 'Quel est le taux annuel standard de la zakat sur les liquidités, l’or/argent et les stocks commerciaux ?',
        options: { a: '2,5 %', b: '20 %', c: '10 % sur tous les salaires personnels' },
        explanation: 'La monnaie et les stocks détenus au-dessus du nisab pendant un an sont soumis à 2,5 % (l’agriculture et le bétail ont d’autres barèmes).',
      },
      q2: {
        prompt: 'Dans quel cas aucune zakat n’est due même avec 4 000 $ en espèces ?',
        options: {
          a: 'Si le patrimoine net reste sous le seuil du nisab choisi ou n’a pas été détenu une année lunaire (hawl)',
          b: 'Dès que la personne vit en ville',
          c: 'L’argent liquide n’est jamais soumis à la zakat',
        },
        explanation: 'Les deux conditions — atteindre le nisab et le conserver une année lunaire — doivent être réunies.',
      },
      q3: {
        prompt: 'Combien de catégories bénéficiaires sont spécifiées pour l’attribution de la zakat ?',
        options: {
          a: 'Deux catégories',
          b: 'Huit catégories (pauvres, indigents, endettés, voyageurs en détresse, etc.)',
          c: 'Budgets routiers généraux illimités',
        },
        explanation: 'Le droit classique limite l’affectation de la zakat à ces huit catégories précises.',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Waqf : fondations perpétuelles d’utilité publique',
    oneLine:
      'Un waqf immobilise définitivement un capital productif en fiducie afin que ses revenus annuels financent écoles, hôpitaux ou services civiques sur plusieurs générations.',
    steps: {
      s1: {
        title: 'Préserver le capital, ne dépenser que le fruit',
        explain:
          'Le {{waqf}} sépare le fonds permanent de son revenu récurrent. Une fois affectés, terres, boutiques ou vergers ne peuvent ni être vendus, ni hérités, ni confisqués.',
        ruleCard: {
          gloss: 'Fondation caritative perpétuelle',
          ruling: 'Le principal demeure intact en fiducie ; le revenu net finance l’objet fixé par le fondateur.',
        },
      },
      s2: {
        title: 'Comment les cités historiques finançaient leurs services publics',
        explain:
          'Dans les cités musulmanes classiques, marchands et gouvernants dotaient marchés, fermes et bains pour financer hôpitaux gratuits, soupes populaires, bibliothèques et universités comme al-Qarawiyyin et al-Azhar.',
      },
      s3: {
        title: 'Don ordinaire vs Waqf sur 100 ans',
        explain:
          'Un don ponctuel épuise aussitôt son capital. Un {{waqf}} produit un revenu annuel régulier (ex. 5 % par an) et dépasse l’impact cumulé du don unique après 20 ans.',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `Don ordinaire à l’année ${yr} : 100 000 $ dépensés en une fois à l’année 1 ; capital restant = 0 $, impact cumulé = 100 000 $.`;
          }
          return `Waqf à l’année ${yr} : le capital de 100 000 $ reste intact ; à 5 %/an, le financement cumulé atteint $${waqfTotal.toLocaleString()}.`;
        },
      },
      s4: {
        title: 'Administrateurs (Mutawallis) et rigidité des chartes',
        explain:
          'Un administrateur ({{mutawalli}}) gère le bien et veille d’abord à son entretien avant de distribuer le surplus. Classiquement, l’acte fondateur était quasi immuable — protégeant contre la saisie, tout en figeant parfois les usages.',
      },
      s5: {
        title: 'Waqf vs fondations modernes',
        explain:
          'Les fondations modernes disposent de la personnalité morale et réallouent librement leurs portefeuilles. Les lois actuelles adaptent le {{waqf}} — via le waqf monétaire et les Sukuk al-Waqf — pour retrouver cette souplesse.',
      },
    },
    interaction: {
      years: { label: 'Horizon temporel' },
      model: {
        label: 'Modèle',
        options: { waqf: 'Waqf (capital préservé)', donation: 'Don simple (dépensé une fois)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Un waqf est-il immédiatement irrévocable et un « waqf monétaire » est-il licite ?',
        positions: [
          { school: 'Abou Hanifa vs ses disciples et majorité', view: 'Abou Hanifa admettait au départ la révocabilité avant le décès ; Abou Youssouf, al-Chaybani et la majorité malikite/chafiite/hanbalite l’ont jugé irrévocable dès sa déclaration.' },
          { school: 'Hanafites ottomans & conseils modernes vs restriction ancienne', view: 'Certains classiques réservaient le waqf à l’immobilier, tandis que les tribunaux ottomans et conseils actuels valident le waqf monétaire tant que le capital est préservé.' },
        ],
      },
    ],
    classicalVsModern:
      'À l’apogée ottoman, les waqfs finançaient une large part des écoles, hôpitaux et adductions d’eau hors impôts d’État. Aux XIXe–XXe siècles, beaucoup d’États les ont nationalisés ; aujourd’hui, les fonds waqf monétaires relancent la philanthropie civique décentralisée.',
    verify: {
      'hanafi-irrevocability': 'Détails du débat hanafite initial entre Abou Hanifa et ses deux principaux disciples.',
      'waqf-universities': 'Dates de fondation et chartes waqf anciennes d’al-Qarawiyyin (859) et al-Azhar (970).',
    },
    quiz: {
      q1: {
        prompt: 'Qu’advient-il du capital initial (verger ou immeuble) d’un waqf ?',
        options: {
          a: 'Il est préservé perpétuellement en fiducie et seul son revenu est dépensé',
          b: 'Il est vendu dès la première année et dépensé aussitôt',
          c: 'Il est partagé chaque année entre cousins éloignés',
        },
        explanation: 'Le waqf rend le principal inaliénable et distribue les rendements réguliers aux bénéficiaires.',
      },
      q2: {
        prompt: 'Quel compromis la rigidité des actes classiques de waqf a-t-elle créé au fil des siècles ?',
        options: {
          a: 'Elle protégeait les fonds des confiscations, mais compliquait la réaffectation vers de nouveaux besoins urbains',
          b: 'Elle interdisait de construire des écoles',
          c: 'Elle imposait des intérêts au fondateur',
        },
        explanation: 'L’immuabilité protégeait contre l’expropriation tout en limitant parfois l’adaptation économique.',
      },
      q3: {
        prompt: 'Qui gère un waqf et finance son entretien avant de distribuer le rendement ?',
        options: { a: 'Le mutawalli (administrateur)', b: 'Un courtier en bourse', c: 'L’acheteur d’une Murabaha' },
        explanation: 'Le mutawalli gère la fondation, assure la maintenance du capital et verse les fruits.',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Mirath : parts successorales fixes (‘Ilm al-Fara’id)',
    oneLine:
      'Le droit successoral islamique plafonne le testament libre à un tiers pour les non-héritiers et répartit le reste selon des fractions coraniques fixes entre conjoints, parents et enfants.',
    steps: {
      s1: {
        title: 'Les dettes et legs passent avant les héritiers',
        explain:
          'Avant de partager une succession ({{mirath}}), frais funéraires et dettes sont acquittés. Un testament ({{wasiyyah}}) peut léguer jusqu’à un tiers (1/3) à des non-héritiers ; au-delà, l’accord des héritiers est requis.',
        ruleCard: {
          gloss: 'Legs facultatif plafonné à un tiers',
          ruling: 'Limité à 1/3 du patrimoine net pour les non-héritiers ; tout legs à un héritier requiert l’accord des autres.',
        },
      },
      s2: {
        title: 'Conjoints et parents reçoivent des parts fixes',
        explain:
          'Conjoints et parents reçoivent des fractions fixes ({{faraid}}) selon la présence d’enfants : le mari reçoit 1/2 (ou 1/4 avec enfants), l’épouse 1/4 (ou 1/8) et la mère 1/3 (ou 1/6).',
      },
      s3: {
        title: 'Les enfants et le ratio 2:1',
        explain:
          'Sans fils, une fille seule reçoit 1/2 et plusieurs filles se partagent 2/3. Avec des fils, fils et filles partagent le reliquat au ratio 2:1 — historiquement lié à l’obligation légale d’entretien masculin du foyer.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return `‘Awl appliqué : la somme des parts fixes dépassait 100 %, toutes les fractions ont donc été réduites proportionnellement.`;
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return 'Ce cas nécessite un spécialiste (Radd, Umariyyatayn, fratrie/grands-parents ou sélection incomplète).';
          }
          const labels: Record<string, string> = {
            husband: 'Mari',
            wife: 'Épouse',
            mother: 'Mère',
            father: 'Père',
            sons: 'Fils',
            daughters: 'Fille(s)',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label} : ${s.fractionLabel} ($${s.amount.toLocaleString()})`)
            .join(' | ');
        },
      },
      s4: {
        title: 'Quand les parts dépassent 100 % : ‘Awl',
        explain:
          'Il arrive que la somme des parts fixes dépasse 100 % — ex. mari (1/4), deux filles (2/3), mère (1/6) et père (1/6) totalisant 15/12. Par {{awl}}, la majorité réduit chaque part proportionnellement.',
        ruleCard: {
          gloss: 'Réduction proportionnelle lorsque les parts fixes excèdent 1',
          ruling: 'Le consensus sunnite majoritaire réduit toutes les parts fixes au prorata.',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '‘Awl actif ! Chaque part fixe est réduite proportionnellement pour totaliser 100 %.';
          return 'Essayez d’activer Mari + Mère + Père avec Fils = 0 et Filles = 2 pour déclencher le calcul ‘Awl en direct !';
        },
      },
      s5: {
        title: 'Les cas complexes exigent un savant spécialiste',
        explain:
          'Un surplus sans héritier résiduaire ({{radd}}), conjoint + deux parents sans enfants (Umariyyatayn) ou frères/grands-parents relèvent de règles fines ; l’outil signale ces cas sans improviser.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? 'Ce cas est signalé pour examen par un juriste spécialiste du droit successoral.'
            : 'Essayez d’activer Mari + 1 Fille seule pour voir le cas de Radd signalé automatiquement.';
        },
      },
    },
    interaction: {
      estate: { label: 'Succession nette' },
      wasiyyah: { label: 'Testament (≤ 1/3)' },
      husband: { label: 'Mari' },
      wife: { label: 'Épouse' },
      mother: { label: 'Mère' },
      father: { label: 'Père' },
      sons: { label: 'Fils' },
      daughters: { label: 'Filles' },
      outOfScope: { label: 'Fratrie / grands-parents / cas débattus' },
    },
    schoolsDiffer: [
      {
        topic: 'Réduction proportionnelle (‘Awl) et retour du surplus (Radd)',
        positions: [
          { school: 'Majorité sunnite', view: 'Applique {{awl}} au prorata quand les parts dépassent 1, et applique {{radd}} aux héritiers réservataires (hors conjoint ou sous conditions).' },
          { school: 'Récit attribué à Ibn Abbas & école jafarite', view: 'La jurisprudence jafarite rejette {{awl}} et impute la réduction sur certains héritiers (filles, sœurs) plutôt que sur les conjoints ou parents.' },
        ],
      },
      {
        topic: 'Ratio 2:1 entre enfants de même degré',
        positions: [
          { school: 'Justification classique', view: 'Relie la double part masculine au devoir contraignant de {{nafaqah}} (entretien du foyer), tandis que la femme conserve ses biens pour elle seule.' },
          { school: 'Débats modernes', view: 'Juristes et réformateurs débattent de l’évolution des rôles familiaux, beaucoup d’États maintenant les parts coraniques ou usant de donations du vivant.' },
        ],
      },
    ],
    classicalVsModern:
      'Dans la plupart des pays à majorité musulmane — même dotés de codes commerciaux séculiers — les tribunaux familiaux appliquent des versions codifiées des parts coraniques, réservant au moins les deux tiers de la succession à la famille.',
    verify: {
      'wasiyyah-consent': 'Nuances entre écoles sur le moment d’approbation par les héritiers d’un legs dépassant 1/3.',
      'umariyyatayn-scope': 'Les deux cas dits Umariyyatayn (conjoint + père + mère sans descendance) où la mère reçoit 1/3 du reliquat.',
      'awl-ibn-abbas': 'Récits historiques attribuant le rejet du ‘awl au Compagnon Ibn Abbas.',
    },
    quiz: {
      q1: {
        prompt: 'Quelle part maximale d’une succession nette peut normalement être léguée par testament (wasiyyah) à un non-héritier sans l’accord des héritiers ?',
        options: { a: 'Jusqu’à un tiers (1/3)', b: '100 % à n’importe quelle œuvre', c: '0 % — les testaments sont interdits' },
        explanation: 'Les legs testamentaires sont plafonnés à 1/3 après dettes afin de protéger les parts familiales fixes.',
      },
      q2: {
        prompt: 'Quand les parts fixes dépassent 100 % (ex. mari + 2 filles + père et mère), quel mécanisme emploie la majorité sunnite ?',
        options: {
          a: '‘Awl — réduire toutes les parts fixes proportionnellement',
          b: 'Emprunter de l’argent à la banque',
          c: 'Tout donner au plus jeune enfant',
        },
        explanation: 'Le ‘awl augmente le dénominateur commun pour ajuster toutes les fractions à 100 %.',
      },
      q3: {
        prompt: 'Que se passe-t-il s’il ne reste qu’une épouse et un fils unique (sans testament ni dettes) ?',
        options: {
          a: 'L’épouse reçoit 1/8 et le fils reçoit les 7/8 restants comme résiduaire',
          b: 'L’épouse reçoit 1/2 et le fils 1/2',
          c: 'L’État confisque la succession',
        },
        explanation: 'En présence de descendants, l’épouse a 1/8 et le fils recueille le reliquat de 7/8.',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Bayt al-Mal : le trésor public historique',
    oneLine:
      'La théorie fiscale islamique classique organisait les recettes publiques en caisses distinctes — séparant la zakat réservée aux pauvres des impôts fonciers, commerciaux et généraux.',
    steps: {
      s1: {
        title: 'Un dépôt public, non la bourse du souverain',
        explain:
          'Le {{bayt-al-mal}} (« Maison des richesses ») servait de trésor public. Les juristes rappelaient que ses fonds appartenaient à la communauté, interdisant aux gouvernants de les traiter comme bien privé.',
        ruleCard: {
          gloss: 'Le trésor public classique',
          ruling: 'Géré comme fiducie publique à fonds affectés plutôt que cassette personnelle du prince.',
        },
      },
      s2: {
        title: 'Des caisses séparées selon l’origine des recettes',
        explain:
          'Contrairement à un budget unique fusionné, les juristes séparaient la {{zakat}} (réservée à huit catégories) des recettes générales telles que {{kharaj}}, {{fay}}, {{ushr}} et {{jizya}}.',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Canal Zakat : prélèvement de 2,5 % sur les musulmans aisés, légalement restreint aux 8 catégories et tenu en caisse séparée.',
            kharaj: 'Fay’ & Kharaj : impôts fonciers agricoles et terres publiques finançant juges, soldats, irrigation et routes.',
            ushr: '‘Ushr : dîme agricole de 5–10 % (selon l’irrigation) ou droits de douane commerciaux.',
            jizya: 'Jizya : capitation historique échelonnée sur les hommes adultes non-musulmans aptes, liée à l’exemption militaire et à la protection (taux variables selon les époques).',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: 'Registres à double colonne (Jarida)',
        explain:
          'Les secrétaires fiscaux abbassides tenaient des registres détaillés comparant entrées et sorties afin de limiter les détournements.',
      },
      s4: {
        title: 'Où allaient les recettes générales ?',
        explain:
          'Tandis que la {{zakat}} restait dédiée aux pauvres et endettés, les recettes générales payaient les juges ({{qadi}}), enseignants, soldats, caravansérails, puits et ponts.',
      },
      s5: {
        title: 'Théorie classique vs réalité fiscale',
        explain:
          'En pratique, des dynasties ultérieures contournèrent parfois ces limites en levant des péages extra-canoniques ({{mukus}}) ou en affermant les impôts en temps de guerre.',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? 'Prisme budgétaire moderne : la plupart des États centralisent impôts sur le revenu et TVA dans un fonds général unique, là où le Bayt al-Mal cloisonnait les caisses.'
            : 'Prisme classique affecté : le cloisonnement empêchait de détourner les fonds de la zakat vers les dépenses militaires ou de cour.',
      },
    },
    interaction: {
      channel: {
        label: 'Inspecter un canal de recette',
        options: {
          zakat: 'Zakat (prélèvement 2,5 %)',
          kharaj: 'Kharaj & Fay’ (revenus fonciers)',
          ushr: '‘Ushr (dîme agricole / douane)',
          jizya: 'Jizya (impôt de protection historique)',
        },
      },
      viewMode: {
        label: 'Angle de comparaison',
        options: { classical: 'Caisses classiques affectées', modern: 'Budget étatique unifié moderne' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Séparation stricte entre Zakat et recettes générales Kharaj/Fay',
        positions: [
          { school: 'Chafiite & Hanbalite (ex. al-Mawardi)', view: 'Exigeaient des sous-trésors distincts afin que la {{zakat}} ne se mêle jamais aux fonds administratifs.' },
          { school: 'Souplesse administrative pratique (Siyasah)', view: 'Tolérait des emprunts internes temporaires en cas de déficit urgent, à charge de restitution — sujet débattu.' },
        ],
      },
    ],
    classicalVsModern:
      'Le Bayt al-Mal réunissait protection sociale, grands travaux et caisses religieuses affectées. Les États modernes centralisent impôts et dette souveraine dans des ministères des Finances unifiés, avec parfois des agences de zakat parallèles.',
    verify: {
      'jizya-variation': 'Taux historiques et exemptions régionales de la jizya aux époques omeyyade, abbasside et ottomane.',
    },
    quiz: {
      q1: {
        prompt: 'Pourquoi les juristes séparaient-ils la Zakat du Kharaj dans le Bayt al-Mal ?',
        options: {
          a: 'Parce que la Zakat est limitée légalement à huit catégories et ne peut financer les palais généraux',
          b: 'Parce que la Zakat se payait uniquement en sel',
          c: 'Pour laisser les rois dépenser la Zakat en palais',
        },
        explanation: 'L’affectation stricte empêchait de détourner les fonds destinés aux pauvres vers l’armée ou la cour.',
      },
      q2: {
        prompt: 'Qu’était le Kharaj dans les systèmes fiscaux historiques ?',
        options: {
          a: 'Un impôt foncier prélevé sur les terres agricoles',
          b: 'Une pénalité de retard sur location automobile',
          c: 'Une amende pour publicité mensongère',
        },
        explanation: 'Le Kharaj constituait une recette agricole majeure finançant les services publics.',
      },
      q3: {
        prompt: 'Pourquoi les juristes critiquaient-ils les « mukus » ?',
        options: {
          a: 'Comme des péages de marché et taxes arbitraires extra-légaux pesant sur marchands et pauvres',
          b: 'Comme des poids en laiton étalonnés',
          c: 'Comme des auberges gratuites pour voyageurs',
        },
        explanation: 'Les juristes dénonçaient les mukus comme des prélèvements non canoniques.',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: 'Sukuk vs obligation conventionnelle',
    oneLine:
      'En principe, les sukuk représentent des parts indivises de propriété d’un actif réel et de ses flux, tandis que les obligations classiques sont de purs titres de dette à intérêt.',
    steps: {
      s1: {
        title: 'Pourquoi les obligations posent un problème de riba',
        explain:
          'Une obligation classique est une créance négociable : les investisseurs prêtent du cash contre des intérêts fixes ou variables jusqu’à l’échéance, ce que la majorité classe comme {{riba}}.',
        ruleCard: {
          gloss: 'Certificats de propriété proportionnelle d’un actif',
          ruling: 'Licites lorsqu’ils reposent sur la propriété ou l’usufruit d’un actif réel et non sur une pure dette.',
        },
      },
      s2: {
        title: 'Des parts de propriété, pas de simples reconnaissances de dette',
        explain:
          'Les {{sukuk}} (singulier : {{sakk}}) sont émis via un véhicule dédié (SPV) acquérant ou louant un actif tangible. Chaque titre représente une quote-part indivise de cet actif.',
      },
      s3: {
        title: 'Comment les rendements reviennent aux investisseurs',
        explain:
          'Dans un {{sukuk}} al-{{ijara}}, l’émetteur reloue l’actif et verse des loyers au SPV, qui les redistribue aux porteurs au lieu d’intérêts de prêt.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `Obligation classique avec choc de -${drop}% : l’émetteur doit toujours 100 % du coupon et du nominal quelle que soit la performance de l’actif.`;
          }
          if (inst === 'sukuk-based') {
            return `Sukuk adossé au crédit de l’émetteur (pratique courante) à -${drop}% : une promesse de rachat au pair rend le rendement proche d’une dette hors défaut.`;
          }
          return `Véritable sukuk garanti par l’actif à -${drop}% : le revenu des porteurs baisse à ${payout} % au rythme de l’actif réel.`;
        },
      },
      s4: {
        title: 'Que se passe-t-il si les flux de trésorerie chutent ?',
        explain:
          'Testez le curseur de choc : dans un {{sukuk}} réellement garanti par l’actif, les investisseurs partagent hausse et baisse. Une obligation maintient une créance fixe.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return 'Aucun choc appliqué (0 %). Déplacez le curseur de baisse des flux pour comparer l’absorption du risque.';
          return inst === 'bond'
            ? `Choc -${drop}% : les obligataires réclament l’intégralité du coupon fixe ; l’émetteur absorbe toute la perte jusqu’à l’insolvabilité.`
            : inst === 'sukuk-based'
            ? `Choc -${drop}% : les promesses de rachat tentent de protéger les investisseurs au pair — source des débats juridiques.`
            : `Choc -${drop}% : les porteurs de sukuk garantis par l’actif subissent la baisse proportionnelle et disposent d’un recours réel sur l’actif.`;
        },
      },
      s5: {
        title: 'Règles de négociation sur le marché secondaire',
        explain:
          'Selon les normes majoritaires, les {{sukuk}} représentant des actifs tangibles ou des actions s’échangent librement au prix du marché. Les {{sukuk}} de pure dette ({{murabaha}}) ne peuvent en général s’échanger hors du pair.',
      },
      s6: {
        title: 'Le débat entre « asset-backed » et « asset-based »',
        explain:
          'Des critiques soulignent que beaucoup de {{sukuk}} recourent à des promesses de rachat au pair, imitant des obligations. En 2008, Taqi Usmani a publiquement critiqué ces garanties au pair.',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? 'Vous observez une structure asset-based : l’investisseur dépend surtout de la solvabilité de l’émetteur plutôt que de saisir l’actif.'
            : 'Basculez vers « Sukuk basé sur l’actif » pour voir comment la promesse de rachat brouille la frontière avec l’obligation.',
      },
    },
    interaction: {
      instrument: {
        label: 'Structure de l’instrument',
        options: {
          'sukuk-backed': 'Sukuk garanti par actif',
          'sukuk-based': 'Sukuk basé sur actif',
          bond: 'Obligation classique',
        },
      },
      cashFlowDrop: { label: 'Baisse des flux de l’actif' },
    },
    schoolsDiffer: [
      {
        topic: 'Licéité des promesses de rachat à la valeur nominale dans les Sukuk',
        positions: [
          { school: 'Directive AAOIFI 2008 (après critique de Taqi Usmani)', view: 'A interdit les rachats garantis au pair dans les sukuk Mudarabah/Musharakah, imposant une sortie à la valeur de marché ou nette.' },
          { school: 'Pratique antérieure & certains conseils locaux', view: 'Admettaient des engagements de rachat fixes dans certaines structures {{ijara}} pour offrir une visibilité proche des obligations.' },
        ],
      },
    ],
    classicalVsModern:
      'Les marchands classiques utilisaient des sakk sur papier pour leurs transferts ; les sukuk modernes (depuis les années 1990–2000) adaptent le trust et les SPV aux marchés souverains, comme l’illustrent les litiges Nakheel ou Dana Gas.',
    verify: {
      'aaoifi-ss17': 'Numérotation exacte et état de révision actuel de la norme AAOIFI n° 17 sur les sukuk d’investissement.',
      'usmani-2008': 'Estimation de Taqi Usmani en 2008 sur la part des sukuk de marché alors non conformes au partage des risques.',
      'sukuk-disputes': 'Détails judiciaires des affaires Nakheel (2009), East Cameron et Dana Gas (2017–2018).',
    },
    quiz: {
      q1: {
        prompt: 'Que représente un certificat de sukuk classique garanti par actif ?',
        options: {
          a: 'Une part indivise de propriété ou d’usufruit sur un actif réel',
          b: 'Un pur prêt d’argent à intérêt fixe',
          c: 'Un billet de loterie sur adjudications du Trésor',
        },
        explanation: 'Les sukuk lient les droits de l’investisseur à la propriété ou à la location d’un actif réel.',
      },
      q2: {
        prompt: 'Pourquoi Taqi Usmani a-t-il critiqué de nombreux sukuk en 2008 ?',
        options: {
          a: 'Parce que les promesses de rachat au pair garantissaient de fait le capital comme des obligations',
          b: 'Parce que les sukuk ne servent jamais dans l’immobilier',
          c: 'Parce que les certificats papier sont interdits chez les hanafites',
        },
        explanation: 'Garantir le nominal en sukuk de participation vidait le partage des risques de sa substance.',
      },
      q3: {
        prompt: 'Quels sukuk ne peuvent pas librement s’échanger au-dessus ou en dessous du pair sur le marché secondaire ?',
        options: {
          a: 'Les sukuk représentant uniquement des créances (ex. créances pures de Murabaha)',
          b: 'Les sukuk Ijara sur actifs tangibles',
          c: 'Les sukuk de participation en usine',
        },
        explanation: 'Négocier des certificats de pure dette avec décote ou prime relève de la cession de dette restreinte.',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Takaful : partage mutuel des risques',
    oneLine:
      'Le takaful remplace la vente commerciale d’aléas par une caisse mutuelle financée par des dons (tabarru’), dont les excédents appartiennent aux participants et non aux actionnaires.',
    steps: {
      s1: {
        title: 'Pourquoi les juristes ont questionné l’assurance classique',
        explain:
          'De nombreux juristes estiment que l’assurance commerciale comporte du {{gharar}} (indemnité liée à un événement incertain) et du {{maysir}} (l’assureur gagne s’il n’y a pas de sinistre).',
        ruleCard: {
          gloss: 'Garantie coopérative mutuelle',
          ruling: 'Licite pour les conseils majoritaires via une caisse de tabarru’ et un mandat clair d’opérateur.',
        },
      },
      s2: {
        title: 'Les cotisations entrent comme tabarru’ (don mutuel)',
        explain:
          'Dans le {{takaful}}, les membres versent leurs cotisations à titre de {{tabarru}} dans une caisse commune de risques appartenant collectivement aux assurés.',
      },
      s3: {
        title: 'L’opérateur gère contre commission explicite (Wakala)',
        explain:
          'Un opérateur distinct gère les souscriptions et sinistres sous contrat de mandat ({{wakala}}) moyennant des frais convenus — ou une part de {{mudarabah}} sur placements — sans posséder la caisse.',
      },
      s4: {
        title: 'Où va l’excédent les années à faibles sinistres ?',
        explain:
          'Baissez le curseur des sinistres : en {{takaful}}, l’excédent reste dans le puits commun ou revient aux participants ; en assurance classique, il devient profit des actionnaires.',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `Sinistres (${claims} %) supérieurs aux primes nettes : l’assureur puise dans les réserves de ses actionnaires.`
              : `Sinistres (${claims} %) supérieurs à la caisse : l’opérateur avance un prêt sans intérêt (Qard Hasan) couvrant ${deficit} %, remboursé sur les futurs excédents.`;
          }
          return isConv
            ? `Modèle classique à ${claims} % de sinistres : ${surplus} % d’excédent deviennent profit commercial pour l’assureur.`
            : `Modèle Takaful à ${claims} % de sinistres : ${fee} % de frais Wakala ; ${surplus} % d’excédent restent dans le puits commun / reviennent aux participants.`;
        },
      },
      s5: {
        title: 'Que se passe-t-il si les sinistres dépassent la caisse ?',
        explain:
          'Montez les sinistres à 90 %+ : si la caisse est à sec, l’opérateur fournit généralement un prêt sans intérêt ({{qard}}) remboursé plus tard sur les excédents futurs.',
      },
      s6: {
        title: 'Tous les savants ne s’accordent pas sur l’assurance classique',
        explain:
          'Si l’OCI et l’{{aaoifi}} préfèrent le {{takaful}}, une minorité — comme Mustafa al-Zarqa — a jugé que l’assurance moderne réglementée constitue une coopération sociale licite.',
      },
    },
    interaction: {
      model: {
        label: 'Modèle d’assurance',
        options: { takaful: 'Takaful (Puits mutuel)', conventional: 'Assureur classique' },
      },
      claimRate: { label: 'Sinistres annuels tirés' },
    },
    schoolsDiffer: [
      {
        topic: 'Statut de l’assurance commerciale classique vs Takaful',
        positions: [
          { school: 'Académie OCI & majorité AAOIFI', view: 'Invalidant l’assurance à prime fixe pour {{gharar}}, {{maysir}} et réserves à intérêt ; promeuvent le {{takaful}}.' },
          { school: 'Juristes minoritaires (ex. Mustafa al-Zarqa)', view: 'Estiment que l’assurance moderne mutualise statistiquement des risques réels et remplit une fonction de solidarité sociale.' },
        ],
      },
    ],
    classicalVsModern:
      'Les sociétés prémodernes utilisaient la solidarité mutuelle (‘aqila) et les caisses de guildes. Le Takaful moderne est apparu au Soudan (1979) et en Malaisie (1984), encadré aujourd’hui par l’AAOIFI et l’IFSB.',
    verify: {
      'takaful-models': 'Répartition des modèles Wakala, Mudarabah et hybrides en Malaisie, dans le Golfe et au Soudan.',
      'conventional-minority': 'Positions de savants comme Mustafa al-Zarqa et Dar al-Ifta d’Égypte sur l’assurance commerciale.',
    },
    quiz: {
      q1: {
        prompt: 'Dans le Takaful, à quel titre les participants versent-ils leurs cotisations ?',
        options: {
          a: 'Comme tabarru’ (don / engagement mutuel) dans un fonds commun de participants',
          b: 'Comme prêt à intérêt garanti envers l’assureur',
          c: 'Comme achat d’actions de l’opérateur',
        },
        explanation: 'Qualifier la cotisation de tabarru’ retire l’échange onéreux d’aléa (gharar) du contrat.',
      },
      q2: {
        prompt: 'Dans un modèle Wakala pur, à qui appartient l’excédent technique après sinistres et frais ?',
        options: { a: 'À la caisse commune / aux participants', b: 'Au régulateur personnellement', c: 'Uniquement à la banque dépositaire' },
        explanation: 'L’excédent revient aux participants et non aux actionnaires.',
      },
      q3: {
        prompt: 'Comment l’opérateur Takaful couvre-t-il un déficit temporaire lors d’années à lourds sinistres ?',
        options: {
          a: 'Par un prêt sans intérêt (Qard Hasan) remboursé sur les futurs excédents',
          b: 'En facturant des intérêts composés aux assurés',
          c: 'En annulant tous les sinistres déclarés',
        },
        explanation: 'Les normes AAOIFI prévoient une facilité Qard Hasan sans intérêt.',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: 'À l’intérieur d’une banque islamique & gouvernance',
    oneLine:
      'Une banque islamique sépare comptes courants garantis et coffres d’investissement à risque partagé, filtre ses opérations via un Conseil de surveillance de la charia et purifie les revenus non conformes.',
    steps: {
      s1: {
        title: 'La supervision se place au-dessus de la direction',
        explain:
          'Chaque banque islamique agréée nomme un Conseil de surveillance de la charia (SSB) indépendant — généralement 3 à 5 savants — pour approuver les contrats et auditer les comptes.',
        ruleCard: {
          gloss: 'Conseil indépendant d’audit charia',
          ruling: 'Organe requis pour valider les produits en amont et contrôler leur exécution en aval.',
        },
      },
      s2: {
        title: 'Deux filtres avant d’investir les fonds',
        explain:
          'Les capitaux franchissent un double portique : exclusion des secteurs proscrits (alcool, jeux, armement, crédit à intérêt) puis plafonds d’endettement pour les actions.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Surcouche AAOIFI : la dette portant intérêt doit rester ≤ 30 % de la capitalisation et tout revenu impur résiduel (< 5 %) doit être purifié en charité.'
            : 'Activez la surcouche « Norme AAOIFI » pour voir les seuils quantitatifs des principaux indices islamiques.',
      },
      s3: {
        title: 'Deux coffres de dépôts très différents',
        explain:
          'Les comptes courants reposent dans un coffre {{qard}} (capital garanti à 100 %, rendement 0 %). Les dépôts d’investissement entrent dans un coffre {{mudarabah}} : profits partagés et capital exposé au risque.',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'Le SSB contrôle chaque schéma contractuel avant lancement et signe un rapport annuel indépendant.',
            screening: 'Le portique bloque secteurs interdits et sociétés surendettées avant tout placement.',
            deposits: 'Comptes courants = Qard (capital garanti, 0 % de rendement). Comptes d’investissement = Mudarabah (profit partagé, capital en théorie à risque).',
            audit: 'Si une agence intervertit l’ordre d’un contrat (vendre avant de posséder), le profit part par la goulotte vers des œuvres caritatives.',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: 'Audit annuel de charia & purification',
        explain:
          'Lors des audits ex-post, si une agence a rompu l’ordre contractuel ou perçu un intérêt accessoire, les sommes sont versées à un fonds de purification caritative — jamais aux actionnaires.',
      },
      s5: {
        title: 'Des normes variables selon les juridictions',
        explain:
          '{{aaoifi}} (Bahreïn) et {{ifsb}} (Malaisie) édictent des standards internationaux, mais la gouvernance varie : conseil central unique en Malaisie contre conseils par banque dans le Golfe ou au Royaume-Uni.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Les normes de gouvernance AAOIFI imposent des SSB indépendants, un contrôle interne charia et une publication transparente.'
            : 'Des critiques soulignent le risque de conflit d’intérêts lorsque les banques rémunèrent leur propre SSB — plaidant pour des conseils centraux.',
      },
    },
    interaction: {
      department: {
        label: 'Inspecter un pôle',
        options: {
          ssb: 'Conseil charia (SSB)',
          screening: 'Portique de filtrage',
          deposits: 'Les deux coffres',
          audit: 'Goulotte de purification',
        },
      },
      aaoifiOverlay: {
        label: 'Surcouche norme AAOIFI',
        options: { off: 'Vue standard', on: 'Surcouche AAOIFI' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Filtrage boursier des sociétés mixtes (seuils 30 % dette / < 5 % revenu)',
        positions: [
          { school: 'AAOIFI & grands indices (S&P / Dow Jones / FTSE Sharia)', view: 'Autorisent l’investissement sous ~30–33 % de dette à intérêt avec purification caritative des revenus accessoires (< 5 %).' },
          { school: 'Juristes puristes stricts', view: 'Estiment qu’il est interdit de détenir des actions d’une société payant ou recevant un quelconque intérêt.' },
        ],
      },
    ],
    classicalVsModern:
      'Les marchands classiques ignoraient banques centrales et réserves fractionnaires. Les banques islamiques modernes sont nées dans les années 1960–1970 (Mit Ghamr, Dubai Islamic Bank) au sein des systèmes bancaires nationaux.',
    verify: {
      'ssb-mandate': 'Obligations légales et taille des SSB à Bahreïn, aux EAU, en Malaisie et au Royaume-Uni.',
      'aaoifi-ratios': 'Seuils exacts de filtrage AAOIFI (30 % dette à intérêt / < 5 % revenus impurs) et variantes d’indices.',
      'jurisdiction-variation': 'Modèle centralisé du Sharia Advisory Council en Malaisie vs conseils décentralisés par banque.',
    },
    quiz: {
      q1: {
        prompt: 'Qu’advient-il si un audit charia constate un profit issu d’un contrat mal séquencé ?',
        options: {
          a: 'Le profit vicié est orienté vers un fonds de purification caritative et non versé aux actionnaires',
          b: 'Le profit est doublé en prime',
          c: 'Les clients paient une pénalité composée',
        },
        explanation: 'La purification extrait tout revenu non conforme des bénéfices distribuables de la banque.',
      },
      q2: {
        prompt: 'Comment diffèrent comptes courants et comptes d’investissement Mudarabah ?',
        options: {
          a: 'Les comptes courants sont en Qard garanti (0 % rendement) ; les comptes Mudarabah partagent profits et risque',
          b: 'Les comptes courants versent des intérêts composés fixes',
          c: 'Les comptes d’investissement garantissent un rendement fixe par la loi',
        },
        explanation: 'Garantir à la fois le capital et un rendement transformerait le dépôt en prêt à intérêt.',
      },
      q3: {
        prompt: 'Quel est le rôle principal de l’AAOIFI (fondée en 1991 à Bahreïn) ?',
        options: {
          a: 'Publier des normes charia, comptables et de gouvernance pour la finance islamique',
          b: 'Frapper des dinars d’or pour tous les pays',
          c: 'Servir de cour pénale mondiale',
        },
        explanation: 'L’AAOIFI harmonise comptabilité, audit et règles contractuelles à l’échelle internationale.',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: 'Umar II et les réformes du Trésor (717–720)',
    oneLine:
      'Les chroniques rapportent que le calife omeyyade Umar ibn Abd al-Aziz annula les confiscations d’élites, supprima des taxes irrégulières sur les convertis et réaffecta les excédents de zakat aux dettes, mariages et rachats de captifs.',
    steps: {
      s1: {
        title: '717 : Restitution des biens saisis au Trésor',
        explain:
          'Umar ibn Abd al-Aziz (r. 717–720) entama son bref règne en révoquant rentes et concessions foncières accordées aux élites omeyyades, rendant les biens aux ayants droit ou au {{bayt-al-mal}}.',
        ruleCard: {
          gloss: 'Restaurer la probité du Trésor public',
          ruling: 'Les chroniqueurs classiques citent Umar II pour avoir freiné les extractions arbitraires.',
        },
      },
      s2: {
        title: '718 : Fin de la jizya sur les convertis et des péages mukus',
        explain:
          'Les récits indiquent qu’Umar II supprima la {{jizya}} maintenue sur les nouveaux convertis non-arabes, abolit les taxes de marché {{mukus}} et interdit le négoce privé aux gouverneurs.',
      },
      s3: {
        title: '719 : Excédents de zakat signalés dans les provinces',
        explain:
          'Des historiens anciens comme Ibn Abd al-Hakam et Ibn Sa‘d rapportent que des gouverneurs d’Afrique du Nord et d’Irak écrivirent que les fonds de {{zakat}} dépassaient les besoins locaux directs.',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `Mise en garde historiographique (${yr}) : les historiens soulignent que ces chroniques reflètent des récits exemplaires et non des statistiques censitaires modernes ; son successeur Yazid II rétablit plusieurs taxes après 720.`;
          }
          const byYear: Record<number, string> = {
            717: '717 : Réformes d’avènement — restitution des domaines d’élite au Trésor public ; forte coupe dans les dépenses du palais.',
            718: '718 : Abolition des péages mukus ; exemption de jizya pour les convertis ; arrêt de l’expansion coûteuse.',
            719: '719 : Les trésors d’Afrique du Nord et d’Irak signalent un surplus de zakat ; fonds redirigés vers le désendettement et les mariages.',
            720: '720 : Fonds alloués à l’affranchissement des captifs ; une tradition tardive évoque du grain épandu sur les montagnes pour les oiseaux (anecdote).',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720 : Dettes, mariages et libération de captifs',
        explain:
          'Les chroniques rapportent qu’Umar II ordonna d’acquitter les dettes des débiteurs honnêtes, d’aider les jeunes à financer leur {{nikah}} et d’affranchir des captifs — autant de catégories reconnues de la {{zakat}}.',
      },
      s5: {
        title: 'La tradition du grain sur les montagnes (anecdote)',
        explain:
          'Une tradition célèbre rapporte qu’Umar II fit répandre du grain sur les sommets afin que les oiseaux ne souffrent pas de la faim. Les historiens y voient une anecdote morale et non un bilan comptable.',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? 'Prisme critique : après le décès d’Umar II en 720 (environ 2,5 ans de règne), ses successeurs rétablirent souvent les mukus et connurent des famines.'
            : 'Prisme chroniques : déplacez le curseur (717–720) pour suivre l’enchaînement entre assainissement fiscal et redistribution sociale.',
      },
    },
    interaction: {
      year: { label: 'Chronologie du règne' },
      viewPerspective: {
        label: 'Prisme historique',
        options: { reforms: 'Réformes chroniquées', caveats: 'Nuances historiographiques' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Le modèle redistributif d’Umar II est-il reproductible tel quel aujourd’hui ?',
        positions: [
          { school: 'Historiens économiques islamiques classiques', view: 'Mettent en avant l’anti-corruption, l’abolition des péages régressifs ({{mukus}}) et l’administration active de la {{zakat}} comme principes reproductibles.' },
          { school: 'Historiens économiques modernes', view: 'Rappellent que ces récits proviennent d’un empire agraire préindustriel à tonalité hagiographique et montrèrent leur fragilité dès 720.' },
        ],
      },
    ],
    classicalVsModern:
      'Umar II administrait un empire agraire sans banque centrale ni budgets parlementaires, s’appuyant sur des décrets califaux directs — rapidement révoqués après sa mort sous Yazid II.',
    verify: {
      'umar-estates': 'Chiffres chroniqués sur la réduction du revenu personnel d’Umar II (souvent cité de ~40 000 dinars à ~200).',
      'convert-tax': 'Application régionale et oppositions au rescrit supprimant la jizya sur les convertis mawali.',
      'chronicle-surplus': 'Formulation exacte et aire géographique (Bassora vs Afrique du Nord) des récits d’excédent chez Ibn Abd al-Hakam et Abou Oubayd.',
      'grain-anecdote': 'Chaîne d’attribution et transmission tardive du récit du grain sur les montagnes pour les oiseaux.',
    },
    quiz: {
      q1: {
        prompt: 'Comment les historiens classent-ils le récit d’Umar II dispersant du grain sur les montagnes pour les oiseaux ?',
        options: {
          a: 'Comme une anecdote morale célèbre et non une statistique économique auditée',
          b: 'Comme un audit agricole d’une banque centrale moderne',
          c: 'Comme une condition commerciale de la Murabaha',
        },
        explanation: 'L’histoire critique distingue les rescrits fiscaux documentés des anecdotes édifiantes.',
      },
      q2: {
        prompt: 'Quelle injustice fiscale frappant les convertis non-arabes (mawali) Umar II abolit-il ?',
        options: {
          a: 'Continuer de leur faire payer la jizya après leur conversion',
          b: 'Dispenser les marchands de reçus écrits',
          c: 'Exiger la zakat deux fois par mois',
        },
        explanation: 'Plusieurs gouverneurs maintenaient la jizya sur les convertis ; Umar II ordonna l’égalité fiscale.',
      },
      q3: {
        prompt: 'Lorsque des fonds de zakat restaient inutilisés localement pour l’indigence directe, à quoi Umar II les affecta-t-il ?',
        options: {
          a: 'Rembourser les débiteurs, soutenir les mariages et libérer des captifs',
          b: 'Construire des palais de luxe à Damas',
          c: 'Prêter à 15 % d’intérêt annuel',
        },
        explanation: 'Rembourser les endettés et affranchir les captifs figurent explicitement parmi les canaux de la zakat.',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: 'Routes commerciales de l’Âge d’or et crédit',
    oneLine:
      'Entre les VIIIe et XIIIe siècles, marchands musulmans et pluri-confessionnels relièrent l’Espagne à la Chine grâce aux ordres de paiement écrits (sakk, suftaja), partenariats et infrastructures waqf.',
    steps: {
      s1: {
        title: 'Commercer sans transporter d’or pesant',
        explain:
          'Transporter dinars d’or et dirhams d’argent sur mers et déserts exposait aux brigands et naufrages. Les marchands recouraient aux changeurs ({{sarraf}}) et aux ordres de paiement écrits.',
        ruleCard: {
          gloss: 'Ordres de paiement écrits et lettres de change',
          ruling: 'Licites lorsque les frais couvrent le transport ou le change sans intérêt sur prêt.',
        },
      },
      s2: {
        title: 'Le Sakk (ancêtre du « chèque »)',
        explain:
          'Un {{sakk}} (pluriel : {{sukuk}}) était un ordre écrit de payer une somme sur présentation. Au XIe siècle, le voyageur Nasir Khusraw décrivit les marchands de Bassora réglant par papier plutôt qu’en pièces.',
      },
      s3: {
        title: 'La Suftaja (lettre de change interurbaine)',
        explain:
          'Par une {{suftaja}}, un marchand déposait des fonds dans une ville (ex. Le Caire) et retirait l’équivalent ailleurs (ex. Bagdad ou Cordoue) contre une commission de transfert et non un intérêt.',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return 'Débat d’influence : les historiens comparent qirad/suftaja islamiques et commenda/lettres de change européennes — entre emprunt direct et développement parallèle.';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: 'Cordoue & Fès : université al-Qarawiyyin (fondée en 859) et hôpitaux, bains et bibliothèques financés par waqf.',
              cairo: 'Le Caire : al-Azhar (fondée en 970), hôpitaux bimaristan et tribunaux du Qadi et Mazalim.',
              baghdad: 'Bagdad & Bassora : Bayt al-Hikma, registres fiscaux doubles (Jarida) et comptoirs de change sarraf.',
              east: 'Samarcande & Route de la Soie : caravansérails (khans) financés par waqf offrant gîte et sécurité gratuits.',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: 'Pôle Cordoue / Maghreb : expéditions maritimes en qirad/mudarabah reliant textiles et huile andalous à l’Égypte.',
            cairo: 'Pôle Le Caire : les archives de la Geniza (Xe–XIIIe s.) montrent marchands juifs et musulmans usant ensemble de suftaja et sociétés.',
            baghdad: 'Pôle Bagdad / Bassora : récits des Xe–XIe siècles attestant chambres de change sarraf et ordres de paiement sakk.',
            east: 'Corridor Samarcande / Canton : caravanes et boutres transportant soie, porcelaine et titres de crédit.',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: 'Réseaux pluri-confessionnels dans la Geniza du Caire',
        explain:
          'Les manuscrits de la Geniza du Caire montrent marchands juifs, musulmans et chrétiens collaborant à travers la Méditerranée par {{mudarabah}} communes, billets de crédit et juridictions commerciales.',
      },
      s5: {
        title: 'Universités et routes financées par Waqf',
        explain:
          'Basculez vers Institutions : les fondations {{waqf}} entretenaient khans routiers, ponts, hôpitaux et grands centres savants tels qu’al-Qarawiyyin (859) et al-Azhar (970).',
      },
      s6: {
        title: 'Pourquoi la croissance a ensuite divergé',
        explain:
          'Les historiens invoquent plusieurs causes à la divergence ultérieure (XIIIe–XVIIe s.) : invasions mongoles de 1258, routes océaniques après 1498 et rigidités des {{waqf}} ou dissolution des sociétés au décès freinant la grande entreprise pérenne.',
      },
    },
    interaction: {
      hub: {
        label: 'Choisir un pôle commercial',
        options: {
          cordoba: 'Cordoue & Fès',
          cairo: 'Le Caire (Geniza)',
          baghdad: 'Bagdad & Bassora',
          east: 'Samarcande → Orient',
        },
      },
      layer: {
        label: 'Calque cartographique',
        options: {
          instruments: 'Instruments de crédit',
          institutions: 'Waqf & Institutions',
          debates: 'Débats d’influence',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Licéité de la Suftaja lorsque les frais sécurisent le créancier',
        positions: [
          { school: 'Hanbalite (Ibn Taymiyya) & certains malikites', view: 'Autorisaient la {{suftaja}} lorsque les deux parties profitent d’une sécurité routière réelle sans intérêt caché.' },
          { school: 'Prudence chafiite & hanafite ancienne', view: 'Redoutaient qu’un prêt épargnant au prêteur le risque de transport ne devienne avantage usuraire, préférant un cadrage en opération de change.' },
        ],
      },
    ],
    classicalVsModern:
      'Les réseaux de l’Âge d’or reposaient sur la réputation personnelle, les billets sakk/suftaja et les tribunaux religieux sans sociétés par actions à responsabilité limitée ; les États modernes ont ensuite adopté le droit des sociétés aux côtés de la finance islamique.',
    verify: {
      'sakk-sources': 'Témoignages de chroniques des IXe–XIe s. sur les transferts sakk/sukuk entre l’Irak et l’Asie orientale (dont Nasir Khusraw).',
      'suftaja-debate': 'Distinctions classiques des écoles entre suftaja vue comme prêt avantageux ou service de change.',
      'geniza-records': 'Documents commerciaux de la Geniza du Caire (Xe–XIIIe s.) analysés par S.D. Goitein et Jessica Goldberg.',
      'waqf-dates': 'Dates de fondation et chartes initiales d’al-Qarawiyyin (859) et al-Azhar (970).',
      'divergence-theories': 'Débats savants sur l’influence du qirad/suftaja en Europe et les causes de la divergence après 1500.',
    },
    quiz: {
      q1: {
        prompt: 'Comment la Suftaja aidait-elle historiquement les marchands au long cours ?',
        options: {
          a: 'Elle permettait de déposer des fonds dans une ville et d’en toucher l’équivalent ailleurs sans convoyer de lourds métaux',
          b: 'Elle garantissait 20 % d’intérêt composé sur les réserves d’or',
          c: 'Elle dispensait les biens de tout contrôle qualité',
        },
        explanation: 'La Suftaja fonctionnait comme une lettre de change interurbaine réduisant les risques de pillage.',
      },
      q2: {
        prompt: 'Quel lien linguistique relie les billets de l’Âge d’or à la banque moderne ?',
        options: {
          a: 'Le mot arabe sakk (ordre de paiement écrit) est largement associé à l’origine du mot « chèque »',
          b: 'Le mot hypothèque vient de mudarabah',
          c: 'Le mot inflation vient de waqf',
        },
        explanation: 'Le terme sakk est passé dans le vocabulaire commercial européen médiéval pour désigner le chèque.',
      },
      q3: {
        prompt: 'Quelle limite institutionnelle des économistes comme Timur Kuran pointent-ils comme frein ultérieur aux grandes firmes ?',
        options: {
          a: 'Les partenariats prenaient fin au décès d’un associé et les chartes waqf réallouaient difficilement le capital',
          b: 'Le droit islamique interdisait les contrats écrits et les registres',
          c: 'La propriété privée était illégale pour les marchands',
        },
        explanation: 'Malgré une forte protection de la propriété privée, la dissolution automatique au décès freinait l’accumulation corporative multigénérationnelle.',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: 'Le Muhtasib : surveillance classique des marchés',
    oneLine:
      'Selon la doctrine de la hisba, le muhtasib patrouillait les bazars pour vérifier les poids, stopper l’accaparement et la fraude alimentaire, et protéger la sécurité publique aux côtés des tribunaux du qadi.',
    steps: {
      s1: {
        title: 'Veille proactive de rue vs attente d’un procès',
        explain:
          'Le {{qadi}} (juge) attendait normalement une plainte formelle. À l’inverse, le {{muhtasib}} exerçait la {{hisba}} — inspectant proactivement les marchés contre fraude, produits dangereux et abus de monopole.',
        ruleCard: {
          gloss: 'Inspecteur des marchés et gardien de l’ordre public',
          ruling: 'Institution administrative classique mêlant métrologie, hygiène du consommateur et lutte anti-monopole.',
        },
      },
      s2: {
        title: 'Poids, mesures et transparence des défauts',
        explain:
          'Les manuels de {{hisba}} imposaient des poids officiels estampillés en fer ou laiton — jamais de pierres faciles à ébrécher — et obligeaient les vendeurs à déclarer les vices cachés.',
      },
      s3: {
        title: 'Accaparement (Ihtikar) et plafonds de prix d’urgence',
        explain:
          'Les juristes classiques préféraient la formation libre des prix mais interdisaient l’{{ihtikar}} (rétention spéculative de denrées vitales en pénurie). Des juristes comme Ibn Taymiyya autorisaient le {{muhtasib}} à fixer des prix plafonds face aux cartels.',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: 'Balance truquée : le Muhtasib vérifie sur place avec ses étalons en laiton, confisque la balance fautive et ordonne restitution immédiate.',
              q: 'Tribunal du Qadi : juge les dommages civils contestés exigeant auditions de témoins formelles.',
            },
            hoarding: {
              m: 'Accaparement de grain (Ihtikar) : en pénurie, le Muhtasib impose la mise en vente des réserves au prix juste, remboursant le coût d’achat.',
              q: 'Tribunal du Qadi : tranche les litiges complexes de propriété ou de rupture de contrat entre marchands.',
            },
            adulteration: {
              m: 'Lait dilué / remèdes frelatés : inspections surprises, destruction des denrées frelatées et interdiction d’exercer pour les récidivistes.',
              q: 'Tribunal du Qadi : entend les demandes formelles d’indemnisation si un produit nocif a blessé un acheteur.',
            },
            'unsafe-building': {
              m: 'Mur menaçant ruine / ruelle bloquée : le Muhtasib ordonne l’étaiement immédiat ou le dégagement des dangers publics.',
              q: 'Tribunal du Qadi : statue sur les limites foncières de voisinage et la responsabilité civile en cas d’effondrement.',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: 'Santé publique et sécurité de la voirie',
        explain:
          'Testez les plaintes ci-dessous : les manuels de {{hisba}} couvraient l’hygiène des boulangers, la qualification des apothicaires, la protection des aliments et la réparation des murs surplombant les ruelles.',
      },
      s5: {
        title: 'Où s’arrêtait le Muhtasib et où commençaient Qadi & Mazalim',
        explain:
          'Le {{muhtasib}} traitait les infractions manifestes et incontestables — jamais les procès complexes ni les abus de gouverneurs. Les litiges de fait relevaient du {{qadi}}, et les plaintes contre les fonctionnaires des cours de {{mazalim}}.',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? 'Instance Qadi sélectionnée : procès formel avec charge de la preuve sur le demandeur et serment du défendeur ; aveux extorqués exclus en doctrine classique.'
            : 'Instance Muhtasib sélectionnée : remède rapide et proactif pour les infractions manifestes de marché ou de sécurité.',
      },
    },
    interaction: {
      complaint: {
        label: 'Plainte de marché',
        options: {
          'short-weight': 'Balance à faux poids',
          hoarding: 'Accaparement de grain (Ihtikar)',
          adulteration: 'Denrées frelatées',
          'unsafe-building': 'Mur dangereux en surplomb',
        },
      },
      forum: {
        label: 'Instance compétente',
        options: { muhtasib: 'Muhtasib (Hisba)', qadi: 'Tribunal du Qadi' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Quand l’autorité peut-elle imposer des contrôles des prix (Tas’ir) ?',
        positions: [
          { school: 'Prudence chafiite & majorité ancienne', view: 'Réprouvaient la taxation des prix en situation d’offre concurrentielle, citant le refus prophétique de fixer le cours du grain à Médine.' },
          { school: 'Hanbalite (Ibn Taymiyya / Ibn al-Qayyim) & équité malikite', view: 'Autorisaient et même imposaient au {{muhtasib}} de fixer des prix plafonds justes face aux monopoles ou pénuries manipulées.' },
        ],
      },
    ],
    classicalVsModern:
      'Le muhtasib réunissait des rôles aujourd’hui répartis entre inspecteurs sanitaires, métrologie, autorités de la concurrence et protection des consommateurs. Les États modernes confient ces missions à des ministères statutaires.',
    verify: {
      'hisba-manuals': 'Protocoles d’inspection des métiers dans les traités médiévaux (al-Chayzari, Ibn al-Ukhuwwa, al-Mawardi).',
      'tasir-debate': 'Nuances entre écoles hanafite, malikite, chafiite et hanbalite sur le contrôle d’urgence des prix (tas’ir).',
    },
    quiz: {
      q1: {
        prompt: 'Comment l’autorité du Muhtasib différait-elle de celle du Qadi ?',
        options: {
          a: 'Le Muhtasib patrouillait proactivement contre les abus manifestes, tandis que le Qadi jugeait les procès formels contestés',
          b: 'Le Muhtasib ne jugeait que les traités de guerre internationaux',
          c: 'Le Qadi pesait le pain chaque matin dans les étals',
        },
        explanation: 'La hisba couvrait le contrôle proactif des infractions évidentes ; le qadi tranchait les litiges contentieux.',
      },
      q2: {
        prompt: 'Qu’est-ce que l’Ihtikar en jurisprudence commerciale classique ?',
        options: {
          a: 'Accaparer des denrées vitales en période de pénurie pour gonfler artificiellement les prix',
          b: 'Poinçonner des poids en laiton certifiés',
          c: 'Rédiger des contrats écrits pour le commerce lointain',
        },
        explanation: 'L’ihtikar (accaparement spéculatif de biens essentiels) était interdit et sanctionné par mise en vente forcée.',
      },
      q3: {
        prompt: 'Où les citoyens portaient-ils plainte contre des gouverneurs ou percepteurs abusifs ?',
        options: { a: 'Mazalim (Cours des griefs)', b: 'Une guilde locale d’épices', c: 'Une caisse privée d’assurance' },
        explanation: 'Les tribunaux de Mazalim jugeaient les recours administratifs contre les agents de l’État.',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: 'Tableau comparatif à sept domaines étatiques',
    oneLine:
      'Comparer la jurisprudence classique de la charia aux droits civil et common law modernes dans sept domaines met en lumière des approches distinctes — sans aucune constitution universelle de la charia.',
    steps: {
      s1: {
        title: 'Aucune constitution universelle de la charia n’existe',
        explain:
          'Historiquement, la {{sharia}} n’était pas une constitution écrite par un parlement. Des juristes indépendants formulaient le {{fiqh}}, avec seulement des codifications partielles plus tardives (telle la {{majalla}} de 1877, les Fatawa Alamgiri ou l’{{aaoifi}}).',
        ruleCard: {
          gloss: 'Politique de gouvernance dans les limites du droit',
          ruling: 'La théorie classique équilibrait bornes textuelles et politique administrative ; aucun code unique universel n’existe.',
        },
      },
      s2: {
        title: 'Salles 1 & 2 : Souveraineté et méthodologie juridique',
        explain:
          'En doctrine classique (ex. al-Mawardi), la légitimité reposait sur la {{bayah}} et le respect du droit déduit par les savants via {{usul-al-fiqh}} et {{maqasid}}. Les États modernes placent la souveraineté dans les parlements et cours constitutionnelles.',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: 'Charia classique : gouvernant lié par le droit des savants ; bay‘ah conditionnelle ; siyasah char‘iyyah pour les décrets administratifs.',
              modern: 'État moderne : constitution écrite, parlement élu, contrôle de constitutionnalité par cour suprême.',
            },
            methodology: {
              sharia: 'Charia classique : Coran, Sunna, Ijma, Qiyas et maximes Qawa‘id (« la gêne appelle la facilité »).',
              modern: 'État moderne : interprétation législative, amendement statutaire et précédent judiciaire (common law) ou codes civils.',
            },
            commercial: {
              sharia: 'Commercial : contrats purgés du riba, gharar et maysir ; sociétés (mudarabah/musharakah), salam, istisna’ et waqf.',
              modern: 'Commercial : liberté contractuelle statutaire, personnalité morale des sociétés, responsabilité limitée et crédit à intérêt.',
            },
            criminal: {
              sharia: 'Pénal : Hudud (preuves exigeantes, suspendues au moindre doute shubhah), Qisas/Diyya (indemnisation ou pardon familial), Ta‘zir.',
              modern: 'Pénal : infractions poursuivies par le ministère public ; procès à juge ou jury ; emprisonnement comme peine principale.',
            },
            family: {
              sharia: 'Famille : mariage contractuel (nikah), mahr exclusif, séparation de biens, nafaqah due par le mari, parts successorales fixes (mirath).',
              modern: 'Famille : régimes de communauté ou partage équitable des acquêts, pension alimentaire légale, large liberté testamentaire.',
            },
            international: {
              sharia: 'International (Siyar, ex. al-Chaybani) : sainteté des traités, immunité des envoyés, protection des non-combattants.',
              modern: 'International : Charte de l’ONU, Conventions de Genève, traités bilatéraux et cours internationales de justice.',
            },
            finance: {
              sharia: 'Finance : partage des risques adossé aux actifs, sans commerce de dette pure ; banques islamiques régulées (AAOIFI/IFSB).',
              modern: 'Finance : monnaie fiduciaire, réserves fractionnaires, taux directeurs de banque centrale, obligations et marchés dérivés.',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: 'Salles 3 & 7 : Commerce, sociétés et finance',
        explain:
          'Le {{fiqh}} classique proscrivait {{riba}} et {{gharar}}, s’appuyant sur des sociétés personnelles et les {{waqf}} plutôt que sur des sociétés immortelles à responsabilité limitée. Les systèmes modernes reposent sur la monnaie fiduciaire et la personnalité morale.',
      },
      s4: {
        title: 'Salle 4 : Catégories pénales et seuils de preuve élevés',
        explain:
          'Le droit pénal classique distingue {{hudud}} (peines strictes suspendues par tout doute juridique, {{shubhah}}), {{qisas}}/{{diyya}} (choix familial d’indemnisation, pardon ou talion) et {{tazir}} (discrétionnaire). La majorité des États modernes n’appliquent pas les hudud classiques.',
      },
      s5: {
        title: 'Salle 5 : Contrats familiaux et séparation patrimoniale',
        explain:
          'Le droit familial classique conçoit le {{nikah}} comme contrat maintenant des patrimoines séparés tout en imposant {{mahr}} et {{nafaqah}} au mari, avec parts fixes de {{mirath}}. Les codes laïcs privilégient souvent communauté de biens et liberté testamentaire.',
      },
      s6: {
        title: 'Salle 6 : Droit international (Siyar) et procédure',
        explain:
          'Le {{siyar}} classique (al-Chaybani, VIIIe s.) encadrait traités, émissaires et non-combattants ; les cours du {{qadi}} faisaient peser la preuve sur le demandeur, rejetaient l’aveu extorqué et jugeaient sans jury.',
      },
      s7: {
        title: 'Simuler une affaire dans les deux systèmes',
        explain:
          'Choisissez un cas dans le simulateur (litige contractuel, vol ou succession) pour comparer pas à pas la procédure classique de {{fiqh}} et celle du droit moderne.',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': 'Litige contractuel : le Qadi classique vérifie consentement libre, objet/prix clairs (sans gharar/riba), preuve par le demandeur et serment du défendeur. Le tribunal moderne examine formation du contrat et dommages-intérêts.',
            'theft-case': 'Affaire de vol : la doctrine classique n’applique le hadd que si seuil et garde sûre sont réunis sans aucun doute (shubhah : pauvreté ou nécessité entraînent ta‘zir/restitution) ; le code moderne poursuit comme délit ou crime étatique.',
            'inheritance-case': 'Succession : les fara’id fixent 2/3+ du patrimoine net par fractions légales (wasiyyah ≤ 1/3 aux non-héritiers). Le droit civil/common law moderne suit largement le testament écrit sous réserve de réserves familiales.',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: 'Choisir une salle étatique',
        options: {
          constitution: '1. Constitution & Gouvernance',
          methodology: '2. Méthodologie & Maximes',
          commercial: '3. Commerce & Contrats',
          criminal: '4. Pénal & Procédure',
          family: '5. Famille & Successions',
          international: '6. International (Siyar)',
          finance: '7. Finance & Monnaie',
        },
      },
      side: {
        label: 'Face du mur comparatif',
        options: {
          both: 'Côte à côte',
          sharia: 'Charia classique',
          modern: 'Civil / Common Law moderne',
        },
      },
      casePreset: {
        label: 'Simulateur de cas',
        options: {
          'contract-dispute': 'Cas : Litige contractuel',
          'theft-case': 'Cas : Accusation de vol',
          'inheritance-case': 'Cas : Partage successoral',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Étendue du pouvoir législatif administratif des gouvernants (Siyasah Shar‘iyyah)',
        positions: [
          { school: 'Al-Mawardi & constitutionnalistes classiques', view: 'Maintenaient la primauté doctrinale des savants indépendants, le souverain gouvernant dans les bornes révélées via {{bayah}} et {{mazalim}}.' },
          { school: 'Ibn Taymiyya & Ibn Qayyim (Siyasah pragmatique)', view: 'Accordaient une marge administrative et probatoire plus souple en {{tazir}} lorsque l’intérêt public ({{maslahah}}) avéré l’exige.' },
          { school: 'États-nations codifiés modernes', view: 'Centralisent la législation dans les parlements ou décrets royaux, convertissant des pans de {{fiqh}} en lois étatiques uniformes.' },
        ],
      },
    ],
    classicalVsModern:
      'La rupture structurelle majeure tient aux institutions : jadis des savants indépendants produisaient la doctrine hors des parlements, tandis que les États modernes — laïcs ou islamiques — monopolisent codification, police et système carcéral.',
    verify: {
      'no-universal-code': 'Portée et dates des codifications partielles historiques (Majalla 1877, Fatawa Alamgiri XVIIe s., AAOIFI 1991+, codes saoudiens 2022–2023).',
      'majalla-articles': 'Nombre exact d’articles de la Majalla ottomane (souvent cité comme 1 851 articles).',
      'hudud-variation': 'Application effective vs non-application contemporaine des peines hudud classiques dans les États à majorité musulmane.',
      'diyya-reference': 'Étalons classiques de compensation diyya (ex. 100 chameaux) et équivalents statutaires modernes.',
    },
    quiz: {
      q1: {
        prompt: 'Existe-t-il une constitution universelle unique codifiée de la « charia » régissant tous les pays musulmans ?',
        options: {
          a: 'Non — la charia fonctionnait comme une tradition jurisprudentielle plurielle, avec seulement des codifications partielles ou nationales',
          b: 'Oui — un code parlementaire uniforme régit chaque pays depuis l’an 700',
          c: 'Oui — l’AAOIFI rédige tous les codes pénaux mondiaux',
        },
        explanation: 'Des codifications partielles existent (Majalla 1877, codes nationaux), jamais un code universel unique.',
      },
      q2: {
        prompt: 'En droit pénal islamique classique, quel est le rôle de la Shubhah (doute juridique ou factuel) ?',
        options: {
          a: 'Tout doute juridique ou factuel suspend l’application des peines fixes hudud',
          b: 'Le doute double automatiquement la peine de prison',
          c: 'Le doute transfère les héritages au Trésor',
        },
        explanation: 'Les maximes classiques ordonnaient aux juges d’écarter les peines hudud en présence d’un doute.',
      },
      q3: {
        prompt: 'Comment le droit classique traitait-il l’homicide (Qisas/Diyya) différemment des codes laïcs modernes ?',
        options: {
          a: 'Il le traitait largement comme un droit privé de la famille de la victime (compensation, pardon ou talion), et non uniquement comme une poursuite d’État',
          b: 'Il reposait exclusivement sur des jurys citoyens de 12 membres',
          c: 'Il abolissait toute indemnisation financière',
        },
        explanation: 'Qisas et Diyya conféraient aux héritiers de la victime un rôle central de grâce ou d’indemnisation.',
      },
    },
  },

  'm6-2-country-lens': {
    title: 'Prisme par pays : comment les États modernes hybrident les systèmes',
    oneLine:
      'Les États contemporains ne copient pas la charia classique en bloc ; ils situent famille, commerce/finance et droit pénal à des points distincts entre codification religieuse et droit séculier.',
    steps: {
      s1: {
        title: 'Pourquoi une étiquette unique (« charia » vs « laïc ») induit en erreur',
        explain:
          'Une étiquette globale masque la division par domaines. Un État laïc peut accueillir des marchés mondiaux de {{sukuk}} ; un autre combine codes civils européens et tribunaux familiaux de {{fiqh}} codifié.',
        ruleCard: {
          gloss: 'Adaptation étatique domaine par domaine',
          ruling: 'Les États modernes varient nettement entre droit de la famille, finance et droit pénal.',
        },
      },
      s2: {
        title: 'Pôles financiers doubles vs codes commerciaux statutaires',
        explain:
          'La Malaisie, Bahreïn, les EAU et l’Arabie saoudite encadrent des banques islamiques aux côtés des banques classiques, tandis que Londres développe un pôle de {{sukuk}} sous droit commercial anglais.',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: 'Malaisie : système dual — droit civil, commercial et pénal fédéral (common law) aux côtés des cours familiales Syariah d’État et d’un Conseil consultatif charia central à Bank Negara.',
            'saudi-arabia': 'Arabie saoudite : large cadre charia combiné aux décrets royaux et aux codes 2022–2023 des Transactions civiles et du Statut personnel ; grand secteur bancaire dual.',
            egypt: 'Égypte : codes civils et pénaux d’inspiration française associés au statut personnel codifié musulman/chrétien pour la famille et les successions, plus des banques islamiques agréées.',
            turkey: 'Turquie : codes civil, familial et pénal laïcs depuis les années 1920, tout en autorisant des « banques participatives » réglementées opérant sur contrats islamiques.',
            'uk-finance': 'Royaume-Uni : common law laïque pour le pénal, civil et familial, tout en assurant la parité fiscale aux sukuk/banques islamiques et l’arbitrage religieux volontaire encadré.',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: 'Le statut personnel (famille) est le plus souvent conservé',
        explain:
          'Dans maints pays musulmans (Égypte, Jordanie, Maroc, Malaisie, Indonésie), commerce et pénal suivent des modèles civils ou common law, tandis que {{nikah}}, divorce et {{mirath}} relèvent du statut personnel codifié.',
      },
      s4: {
        title: 'Le droit pénal présente les plus grands écarts',
        explain:
          'La plupart des États à majorité musulmane appliquent des codes pénaux séculiers plutôt que {{hudud}} ou {{qisas}} classiques ; seule une minorité intègre des dispositions pénales religieuses codifiées.',
      },
      s5: {
        title: 'L’État-nation a déplacé la source de la loi',
        explain:
          'Comparez les cinq profils : qu’ils soient laïcs ou référencés à la charia, les États modernes codifient via parlements et ministères — contrairement à l’ère classique des juristes de {{madhhab}} indépendants.',
      },
    },
    interaction: {
      country: {
        label: 'Profil de pays',
        options: {
          malaysia: 'Malaisie (Système dual)',
          'saudi-arabia': 'Arabie saoudite (Charia + Codes)',
          egypt: 'Égypte (Civil + Statut personnel)',
          turkey: 'Turquie (Laïc + Banques participatives)',
          'uk-finance': 'Royaume-Uni (Laïc + Pôle financier islamique)',
        },
      },
      focusDomain: {
        label: 'Cibler un domaine',
        options: {
          all: 'Les 3 domaines',
          finance: 'Focus Finance',
          family: 'Focus Famille',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Comment harmoniser finance islamique et législation nationale',
        positions: [
          { school: 'Modèle statutaire centralisé (ex. Malaisie)', view: 'Place un Conseil charia central unique à la banque centrale afin que toutes les banques et cours suivent une doctrine uniforme.' },
          { school: 'Modèle standards de marché / double conseil (Golfe & Royaume-Uni)', view: 'S’appuie sur {{aaoifi}} ou des conseils charia propres à chaque établissement sous droit commercial local ou anglais.' },
        ],
      },
    ],
    classicalVsModern:
      'Avant l’époque contemporaine, le pouvoir juridique était partagé entre savants indépendants et cours étatiques mazalim/siyasah. Aux XIXe–XXe siècles, les États-nations ont absorbé la loi dans des codes nationaux très variés.',
    verify: {
      'uk-malaysia-hubs': 'Cadres fiscaux britanniques pour la finance islamique et compétences duales Syariah/Civil en Malaisie.',
      'personal-status-codes': 'Réformes récentes des lois égyptiennes, marocaines et saoudiennes du statut personnel et des transactions civiles (2022–2024).',
      'criminal-classification': 'Frontières statutaires exactes entre droit pénal Syariah et fédéral en Malaisie, Arabie saoudite, Égypte et Turquie.',
    },
    quiz: {
      q1: {
        prompt: 'Quel domaine reste le plus souvent régi par des règles religieuses codifiées dans des États mixtes comme l’Égypte ou la Malaisie ?',
        options: {
          a: 'Le droit de la famille et des successions (mariage, divorce, mirath)',
          b: 'Les traités douaniers et aéronautiques',
          c: 'Le code de la route',
        },
        explanation: 'Le statut personnel demeure largement codifié selon le droit religieux même quand le droit commercial est d’inspiration européenne.',
      },
      q2: {
        prompt: 'Comment des pays laïcs comme la Turquie ou le Royaume-Uni traitent-ils la finance islamique ?',
        options: {
          a: 'Ils gardent un droit étatique laïc tout en autorisant banques participatives ou sukuk conformes dans le droit commercial',
          b: 'Ils remplacent leurs cours pénales par des tribunaux classiques de qadis',
          c: 'Ils interdisent légalement d’émettre des sukuk',
        },
        explanation: 'Ces cadres commerciaux laïcs accueillent les contrats islamiques sans modifier le droit général de l’État.',
      },
      q3: {
        prompt: 'Quel changement structurel clé distingue les États modernes se référant à la charia du droit abbasside classique ?',
        options: {
          a: 'Les parlements et États centralisés codifient désormais les règles en lois nationales plutôt que de laisser le droit aux savants indépendants',
          b: 'Les États modernes ont aboli toute loi écrite',
          c: 'Les juristes indépendants votent aujourd’hui tous les budgets fiscaux',
        },
        explanation: 'La codification étatique a transféré l’autorité normative des savants décentralisés vers les institutions de l’État.',
      },
    },
  },
};
