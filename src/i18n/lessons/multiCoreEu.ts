import type { LessonTranslation } from '../types';

export const MULTI_CORE_EU: Record<'fr' | 'de' | 'es' | 'pt', Record<string, LessonTranslation>> = {
  fr: {
    'm0-1-what-is-sharia': {
      title: 'Qu’est-ce que la charia ?',
      oneLine:
        'La charia est une vaste tradition morale et juridique (« chemin vers l’eau »), et non un code unique de lois étatiques ; les juristes en déduisent des règles précises (fiqh) à partir de racines communes.',
      steps: {
        s1: {
          title: 'Un chemin vers l’eau, pas un recueil de statuts',
          explain:
            'En arabe, {{sharia}} signifie littéralement « le chemin menant au point d’eau ». Historiquement, le terme désigne un cadre moral et juridique global plutôt qu’un livre unique codifié.',
          ruleCard: {
            gloss: 'Le chemin vers l’eau ; vaste cadre moral et juridique',
            ruling: 'Couvre le culte, l’éthique, la famille, les contrats et les devoirs publics.',
          },
        },
        s2: {
          title: 'Deux racines fondamentales',
          explain:
            'La jurisprudence classique repose sur deux sources premières : le {{quran}} (texte fondateur) et la {{sunnah}} (enseignements et pratiques rapportés du prophète Muhammad).',
        },
        s3: {
          title: 'La méthodologie transforme les racines en règles',
          explain:
            'Comme un tronc qui achemine la sève, {{usul-al-fiqh}} (les principes de jurisprudence) fournit des règles linguistiques, de consensus et d’analogie pour interpréter les textes.',
        },
        s4: {
          title: 'Le fiqh est une interprétation humaine',
          explain:
            'Les savants distinguent les principes révélés du {{fiqh}} — la compréhension humaine et les règles déduites par les juristes. Travaillant à différentes époques et régions, ils ont adapté les règles au contexte.',
          ruleCard: {
            gloss: 'Compréhension humaine et règles juridiques déduites',
            ruling: 'Distingué de la révélation ; ouvert au désaccord savant et à l’évolution historique.',
          },
        },
        s5: {
          title: 'Cinq grandes écoles juridiques',
          explain:
            'Aux VIIIe et IXe siècles, les juristes se sont regroupés en grandes traditions ({{madhhab}}) : quatre écoles sunnites (hanafite, malikite, chafiite, hanbalite) et l’école chiite jafarite.',
          dynamicNote: (i) => {
            const b = String(i.branch ?? 'all');
            const notes: Record<string, string> = {
              all: 'Sélectionnez une branche ci-dessus pour voir son fondateur et son aire géographique.',
              hanafi: 'Hanafite (Abou Hanifa, m. ~767) : privilégie l’analogie et la préférence juridique (istihsan) ; historiquement dominante dans l’Empire ottoman et en Asie du Sud.',
              maliki: 'Malikite (Malik ibn Anas, m. ~795) : accorde un poids majeur à la pratique de Médine et à l’intérêt général (maslahah) ; répandue en Afrique du Nord et de l’Ouest.',
              shafii: 'Chafiite (al-Chafi’i, m. ~820) : a systématisé la théorie juridique dans al-Risala ; présente en Égypte, en Afrique de l’Est et en Asie du Sud-Est.',
              hanbali: 'Hanbalite (Ahmad ibn Hanbal, m. ~855) : accorde un grand poids aux récits textuels et aux hadiths ; influente dans la péninsule Arabique.',
              jafari: 'Jafarite (Jafar al-Sadiq, m. ~765) : principale école chiite, accordant un rôle distinct à la raison (‘aql) et aux enseignements des Imams.',
            };
            return notes[b] ?? notes.all;
          },
        },
        s6: {
          title: 'Une tradition juridique décentralisée',
          explain:
            'Historiquement, ce sont des juristes indépendants — et non des rois ou des parlements — qui formulaient le {{fiqh}}. Les historiens comparent ce pluralisme décentralisé à une guilde savante plutôt qu’à un code étatique unique.',
        },
        s7: {
          title: 'Titres d’actualité contre recherche historique',
          explain:
            'Les médias réduisent souvent la « charia » à des codes pénaux sévères. Les historiens rappellent qu’elle limitait autrefois le pouvoir des gouvernants, et que les États modernes n’en codifient que des pans partiels (comme la {{majalla}} de 1877).',
          dynamicNote: (i) =>
            i.mode === 'codified'
              ? 'Mode codes étatiques modernes : montre des codifications partielles — telle la Majalla ottomane de 1877 (droit civil hanafite), les Fatawa Alamgiri, les normes AAOIFI ou les codes nationaux de la famille.'
              : 'Mode tradition classique : il n’existe aucun code unique imposé par l’État ; plusieurs écoles coexistent côte à côte.',
        },
      },
      interaction: {
        branch: {
          label: 'Inspecter une branche',
          options: {
            all: 'Les cinq écoles',
            hanafi: 'Hanafite',
            maliki: 'Malikite',
            shafii: 'Chafiite',
            hanbali: 'Hanbalite',
            jafari: 'Jafarite',
          },
        },
        mode: {
          label: 'Perspective',
          options: {
            classical: 'Tradition classique',
            codified: 'Codes étatiques modernes',
          },
        },
      },
      schoolsDiffer: [
        {
          topic: 'Comment les écoles traitent le désaccord juridique (ikhtilaf)',
          positions: [
            {
              school: 'Écoles sunnites (hanafite, malikite, chafiite, hanbalite)',
              view: 'Se reconnaissent mutuellement comme méthodes d’interprétation valides ; historiquement, les grandes villes nommaient des juges de plusieurs écoles.',
            },
            {
              school: 'École jafarite',
              view: 'Partage le Coran et les principes centraux mais s’appuie sur des recueils de hadiths distincts, les enseignements des Imams et un {{ijtihad}} continu par de hauts juristes.',
            },
          ],
        },
      ],
      classicalVsModern:
        'Dans l’histoire islamique classique, les savants indépendants (oulémas) détenaient l’autorité de formuler le fiqh tandis que les gouvernants assuraient l’administration. Aux XIXe–XXIe siècles, les États-nations ont intégré le pouvoir législatif dans des parlements et ministères, créant des codes partiels tels que la Majalla ottomane (1877) ou les codes modernes de la famille et de la finance islamique.',
      verify: {
        'school-dates': 'Dates traditionnelles de décès des fondateurs éponymes (Abou Hanifa ~767, Malik ~795, al-Chafi’i ~820, Ibn Hanbal ~855, Jafar al-Sadiq ~765).',
        'majalla-articles': 'Nombre exact d’articles de la Majalla ottomane de 1877 (souvent cité comme 1 851 articles) et portée des réformes récentes de codification saoudiennes.',
      },
      quiz: {
        q1: {
          prompt: 'Quel est le sens littéral du mot arabe « charia » ?',
          options: {
            a: 'Un décret royal',
            b: 'Le chemin vers un point d’eau',
            c: 'Un code pénal écrit',
          },
          explanation: 'Charia signifie littéralement le chemin vers l’eau — une voie morale et juridique générale plutôt qu’un code unique.',
        },
        q2: {
          prompt: 'Comment le fiqh se distingue-t-il de la charia dans la tradition classique ?',
          options: {
            a: 'Le fiqh est l’interprétation humaine des juristes tirée des sources',
            b: 'Le fiqh ne concerne que les impôts commerciaux',
            c: 'Il n’existe aucune différence entre les deux termes',
          },
          explanation: 'Le fiqh désigne les règles déduites par les savants, ce qui explique pourquoi plusieurs écoles (madhhabs) peuvent diverger légitimement.',
        },
        q3: {
          prompt: 'Existe-t-il un code universel de la charia appliqué dans tous les pays à majorité musulmane ?',
          options: {
            a: 'Oui, adopté au VIIIe siècle',
            b: 'Non — le droit classique n’était pas codifié, et les États modernes adoptent des codes partiels distincts',
            c: 'Oui, la Majalla régit tous ces pays aujourd’hui',
          },
          explanation: 'Aucun code universel n’existe ; la Majalla était un code civil hanafite ottoman de 1877, et les États contemporains légifèrent différemment.',
        },
      },
    },
    'm2-1-loan-vs-murabaha-vs-mudarabah': {
      title: 'Prêt classique vs Murabaha vs Mudarabah',
      oneLine:
        'Trois manières de financer un achat ou un projet : prêter de l’argent, vendre un bien avec marge ou partager une entreprise. Chacune place le risque à un endroit différent.',
      scenarios: {
        loan: {
          label: 'Prêt conventionnel',
          steps: {
            l1: {
              title: 'L’acheteur a besoin d’argent',
              explain: 'Un acheteur veut une voiture au prix de 100 000. Il demande à une banque un prêt en espèces de ce montant.',
            },
            l2: {
              title: 'L’argent circule, la banque ne possède rien',
              explain: 'La banque remet 100 000 en espèces. Elle ne possède ni ne touche jamais la voiture ; son actif est désormais une créance sur l’acheteur.',
              ruleCard: {
                gloss: 'Un prêt',
                ruling: 'Le prêt sans intérêt est permis ; stipuler un surplus est considéré comme du riba.',
              },
            },
            l3: {
              title: 'L’acheteur acquiert la voiture',
              explain: 'L’acheteur paie 100 000 au vendeur et reçoit la voiture et la clé de propriété. Le vendeur repart avec les fonds.',
            },
            l4: {
              title: 'Qui supporte les dégâts ou la perte de valeur ?',
              explain: 'Si la voiture est endommagée ou perd la moitié de sa valeur, l’acheteur doit toujours l’intégralité du prêt. La dette est distincte de l’actif.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Option dommage activée : si le dégât survient avant la livraison par le vendeur, celui-ci le supporte ; après livraison, l’acheteur subit la perte et doit encore 100 % du prêt à la banque.'
                  : 'Activez le bouton dommage ci-dessus pour voir qui absorbe une perte avant livraison dans un prêt classique.',
            },
            l5: {
              title: 'Remboursement avec intérêts',
              explain: 'L’acheteur rembourse 100 000 plus les intérêts convenus, quoi qu’il arrive au véhicule. Les juristes classiques traitent tout surplus stipulé sur un {{qard}} comme du {{riba}}.',
              ruleCard: {
                gloss: 'Surplus sur un prêt',
                ruling: 'Les juristes classiques et la majorité des savants modernes considèrent un surplus stipulé sur un prêt comme interdit.',
              },
              dynamicNote: (i) => {
                const rate = Number(i.rate ?? 8);
                const total = Math.round(100000 * Math.pow(1 + rate / 100, 3));
                return `À ${rate} % composés sur 3 ans, le remboursement total avoisine ${total.toLocaleString()}, même si la voiture perd de la valeur.${i.damage ? ' Le dommage ne réduit pas la dette.' : ''}`;
              },
            },
          },
        },
        murabaha: {
          label: 'Murabaha (vente coût + marge)',
          steps: {
            m1: {
              title: 'L’acheteur demande à la banque d’acheter la voiture',
              explain: 'Au lieu de demander du liquide, l’acheteur demande à la banque d’acheter une voiture précise, avec une promesse ({{wad}}) de la racheter ensuite.',
            },
            m2: {
              title: 'La banque achète et possède la voiture',
              explain: 'La banque paie 100 000 au vendeur et acquiert la propriété ({{milkiyyah}}). Avant la revente, si la voiture est endommagée ou perdue, la banque assume ce risque ({{daman}}).',
              ruleCard: {
                gloss: 'Propriété et responsabilité du risque',
                ruling: 'Le profit d’une vente est lié à la détention du bien et à l’exposition au risque.',
              },
              dynamicNote: (i) =>
                i.damage
                  ? 'Option dommage activée AVANT revente : la banque détient actuellement le titre et absorbe donc la perte matérielle — pas l’acheteur !'
                  : 'Cliquez sur le bouton dommage ci-dessus pour tester qui absorbe un dégât avant livraison lorsque la banque détient le bien.',
            },
            m3: {
              title: 'La banque revend au coût majoré d’une marge déclarée',
              explain: 'La banque déclare son coût (100 000) et sa marge bénéficiaire dans une vente {{murabaha}}, payable par échéances. Une fois convenu, le prix reste fixe.',
              ruleCard: {
                gloss: 'Vente à coût déclaré plus profit',
                ruling: 'Permise lorsque coût et marge sont divulgués et que le vendeur possède d’abord le bien.',
              },
              dynamicNote: (i) => {
                const markup = Number(i.markup ?? 10);
                const total = Math.round(100000 * (1 + markup / 100));
                return `Une marge de ${markup} % sur 100 000 fixe le prix de vente à ${total.toLocaleString()}.`;
              },
            },
            m4: {
              title: 'Échéances et conséquences d’un retard',
              explain: 'L’acheteur règle des mensualités fixes. En cas de retard, la dette ne peut pas croître par intérêts composés ; de nombreuses normes reversent les pénalités éventuelles à la charité.',
            },
            m5: {
              title: 'Le débat de fond : forme contre substance',
              explain: 'Les partisans soulignent la propriété réelle du bien et la dette fixe. Les critiques estiment que certains produits bancaires imitent un prêt par leur tarification. Les deux avis existent.',
              ruleCard: {
                gloss: 'Forme contre substance',
                ruling: 'La mise en œuvre bancaire de détail est débattue, bien que le contrat classique soit admis.',
              },
            },
          },
        },
        mudarabah: {
          label: 'Mudarabah (entreprise partagée)',
          steps: {
            d1: {
              title: 'Le capital rencontre le savoir-faire',
              explain: 'Un investisseur ({{rabb-al-mal}}) dispose de 100 000 mais aucun projet. Un entrepreneur ({{mudarib}}) a les compétences et un plan sans capital. Ils s’associent.',
            },
            d2: {
              title: 'Convenir d’un ratio de profit, pas d’un montant fixe',
              explain: 'Ils conviennent de partager le profit en pourcentage, par exemple 60 / 40. Garantir un versement fixe à l’investisseur transformerait la {{mudarabah}} en prêt déguisé.',
              ruleCard: {
                gloss: 'Partenariat de partage des profits et pertes',
                ruling: 'Permise lorsque le profit est un ratio et que la perte de capital reste à l’investisseur hors négligence.',
              },
            },
            d3: {
              title: 'L’entreprise opère dans l’économie réelle',
              explain: 'L’entrepreneur déploie les 100 000 dans un commerce ou service réel. L’issue étant incertaine, chacun porte un risque : argent contre travail non rémunéré.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Avec un résultat de ${out} %, le profit est de ${profit.toLocaleString()} : l’investisseur reçoit ${(profit * 0.6).toLocaleString()} (60 %), l’entrepreneur ${(profit * 0.4).toLocaleString()} (40 %).`;
                }
                return `Avec un résultat de ${out} %, la perte est de ${Math.abs(profit).toLocaleString()} : l’investisseur absorbe la perte en capital ; l’entrepreneur perd son effort non payé.`;
              },
            },
            d4: {
              title: 'Et si les actifs sont perdus ou endommagés ?',
              explain: 'Si les biens subissent une perte accidentelle ou une baisse de marché sans faute, l’investisseur perd le capital et le gérant perd son temps et son travail.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Option dommage activée : une perte accidentelle des biens réduit le capital — supportée par l’investisseur — tandis que l’entrepreneur perd son labeur (sans négligence).'
                  : 'Activez le bouton dommage ou réglez le résultat de l’activité en négatif pour observer la répartition asymétrique des pertes.',
            },
            d5: {
              title: 'Règlement : partage des profits ou absorption des pertes',
              explain: 'À la clôture, le capital intact est d’abord restitué, puis les profits sont partagés selon le ratio. Les pertes pèsent sur le capital sauf négligence ou violation prouvée.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Règlement : l’investisseur reçoit ${(100000 + profit * 0.6).toLocaleString()}, l’entrepreneur reçoit ${(profit * 0.4).toLocaleString()}.`;
                }
                return `Règlement : l’investisseur récupère ${Math.max(0, 100000 + profit).toLocaleString()} sur 100 000 ; l’entrepreneur reçoit 0.`;
              },
            },
          },
        },
      },
      interaction: {
        scenario: {
          label: 'Contrat',
          options: {
            loan: 'Prêt',
            murabaha: 'Murabaha',
            mudarabah: 'Mudarabah',
          },
        },
        rate: { label: 'Taux d’intérêt' },
        markup: { label: 'Marge Murabaha' },
        outcome: { label: 'Résultat de l’activité' },
        damage: { label: 'Et si le bien est endommagé avant livraison ?' },
      },
      schoolsDiffer: [
        {
          topic: 'Une promesse d’achat contraignante est-elle permise dans la murabaha bancaire ?',
          positions: [
            {
              school: 'Malikite (classique)',
              view: 'Une promesse ({{wad}}) peut engager sous certaines conditions lorsque des frais ont été engagés sur la foi de celle-ci.',
            },
            {
              school: 'De nombreuses normes modernes',
              view: 'L’{{aaoifi}} et l’Académie du Fiqh de l’OCI autorisent une promesse contraignante sous conditions strictes ; d’autres juristes exigent qu’elle reste non contraignante.',
            },
          ],
        },
        {
          topic: 'Tawarruq organisé (liquidités obtenues via ventes en chaîne)',
          positions: [
            {
              school: 'Académie du Fiqh de l’OCI et savants critiques',
              view: 'Considèrent le {{tawarruq}} organisé comme reproduisant un prêt à intérêt et le déconseillent ou l’interdisent.',
            },
            {
              school: 'Autres comités',
              view: 'Autorisent certaines structures adossées à des matières premières lorsque la propriété est réellement transférée entre parties distinctes.',
            },
          ],
        },
      ],
      classicalVsModern:
        'Classiquement, la murabaha est une simple vente bilatérale où un marchand divulgue coût et profit. Les banques islamiques modernes l’ont adaptée en un financement tripartite entre client, banque et fournisseur, en indexant souvent les marges sur les taux interbancaires — alimentant le débat entre forme juridique et substance économique.',
      verify: {
        'bank-interest-positions': 'Les positions institutionnelles sur l’intérêt bancaire selon les pays, y compris les fatwas égyptiennes historiques, ont varié dans le temps.',
        'murabaha-possession': 'Conditions précises de possession effective ou juridique dans la norme AAOIFI SS 8.',
        'late-payment': 'Règles d’affectation des pénalités de retard à la charité selon l’AAOIFI et les normes nationales.',
        'form-vs-substance': 'Ampleur des critiques contemporaines visant la tarification de la murabaha de détail.',
        'mudarabah-loss': 'Seuil exact de négligence prouvée du mudarib ou de violation contractuelle.',
      },
      quiz: {
        q1: {
          prompt: 'Dans une murabaha bancaire, pourquoi la banque doit-elle posséder la voiture avant de la revendre ?',
          options: {
            a: 'Pour lier le profit à une propriété réelle et au risque de perte',
            b: 'Pour éviter d’immatriculer le véhicule',
            c: 'Parce que seul l’acheteur peut assurer un véhicule',
          },
          explanation: 'Le droit classique de la vente lie le profit licite à la propriété du bien et au risque assumé (milkiyyah et daman), distinguant la vente du prêt d’argent.',
        },
        q2: {
          prompt: 'Dans une mudarabah qui se solde par une perte financière sans faute de gestion, qui absorbe la perte en capital ?',
          options: {
            a: 'L’entrepreneur (mudarib)',
            b: 'Le fournisseur de capital (rabb al-mal)',
            c: 'Partage 50/50 quel que soit l’accord',
          },
          explanation: 'Le bailleur de fonds absorbe la perte financière, tandis que l’entrepreneur perd la valeur de son temps et de son travail non rémunérés.',
        },
        q3: {
          prompt: 'Qu’advient-il de la dette convenue dans une murabaha valide si l’acheteur paie en retard ?',
          options: {
            a: 'Elle se capitalise chaque mois au profit de la banque',
            b: 'Le prix de vente principal reste fixe',
            c: 'La banque la convertit en nouvelle part de capital',
          },
          explanation: 'Un prix différé fixe ne peut croître avec le temps ; lorsque des pénalités dissuasives existent, les normes les orientent vers la charité.',
        },
      },
    },
  },
  de: {
    'm0-1-what-is-sharia': {
      title: 'Was ist die Scharia?',
      oneLine:
        'Die Scharia ist eine breite moralische und rechtliche Tradition („Weg zum Wasser“), kein einzelnes staatliches Gesetzbuch; Rechtsgelehrte leiten konkrete Urteile (Fiqh) aus gemeinsamen Wurzeln ab.',
      steps: {
        s1: {
          title: 'Ein Weg zum Wasser, kein Gesetzbuch',
          explain:
            'Auf Arabisch bedeutet {{sharia}} wörtlich „der Weg zu einer Wasserstelle“. Historisch bezeichnet der Begriff einen übergreifenden moralisch-rechtlichen Rahmen statt eines einzelnen kodifizierten Buches.',
          ruleCard: {
            gloss: 'Der Weg zum Wasser; breiter moralisch-rechtlicher Rahmen',
            ruling: 'Umfasst Gottesdienst, Ethik, Familie, Verträge und öffentliche Pflichten.',
          },
        },
        s2: {
          title: 'Zwei grundlegende Wurzeln',
          explain:
            'Die klassische Rechtswissenschaft ruht auf zwei Hauptwurzeln: dem {{quran}} (Offenbarungstext) und der {{sunnah}} (überlieferte Lehren und Praxis des Propheten Muhammad).',
        },
        s3: {
          title: 'Methodik macht aus Wurzeln Urteile',
          explain:
            'Wie ein Stamm, der Wasser nach oben leitet, liefert {{usul-al-fiqh}} (Prinzipien der Jurisprudenz) Regeln für Sprache, Konsens und Analogie zur Auslegung der Texte.',
        },
        s4: {
          title: 'Fiqh ist menschliche Auslegung',
          explain:
            'Gelehrte unterscheiden zwischen offenbarten Prinzipien und {{fiqh}} — dem menschlichen Verständnis und abgeleiteten Rechtsurteilen. Da Juristen in verschiedenen Epochen und Regionen arbeiteten, passten sich Urteile dem Kontext an.',
          ruleCard: {
            gloss: 'Menschliches Verständnis und abgeleitete Rechtsurteile',
            ruling: 'Von Offenbarung unterschieden; offen für gelehrten Dissens und historischen Wandel.',
          },
        },
        s5: {
          title: 'Fünf große Rechtsschulen',
          explain:
            'Im 8. und 9. Jahrhundert formierten sich Juristen in großen Traditionen ({{madhhab}}): vier sunnitische Schulen (hanafitisch, malikitisch, schafiitisch, hanbalitisch) und die schiitische dscha‘faritische Schule.',
          dynamicNote: (i) => {
            const b = String(i.branch ?? 'all');
            const notes: Record<string, string> = {
              all: 'Wählen Sie oben einen Schulzweig, um Gründer und regionale Verbreitung anzuzeigen.',
              hanafi: 'Hanafitisch (Abu Hanifa, gest. ~767): betont Analogie und juristische Präferenz (Istihsan); historisch prägend im Osmanischen Reich und in Südasien.',
              maliki: 'Malikitisch (Malik ibn Anas, gest. ~795): gewichtet die Praxis der Gemeinde von Medina und das Gemeinwohl (Maslahah); verbreitet in Nord- und Westafrika.',
              shafii: 'Schafiitisch (al-Schafi‘i, gest. ~820): systematisierte die Rechtstheorie in al-Risala; verbreitet in Ägypten, Ostafrika und Südostasien.',
              hanbali: 'Hanbalitisch (Ahmad ibn Hanbal, gest. ~855): stützt sich stark auf Textberichte und Hadithe; einflussreich auf der Arabischen Halbinsel.',
              jafari: 'Dscha‘faritisch (Dscha‘far al-Sadiq, gest. ~765): wichtigste schiitische Schule mit besonderem Gewicht auf Vernunft (‘Aql) und Lehren der Imame.',
            };
            return notes[b] ?? notes.all;
          },
        },
        s6: {
          title: 'Eine dezentrale Gelehrtentradition',
          explain:
            'Historisch formulierten unabhängige Juristen — nicht Könige oder Parlamente — das {{fiqh}}. Rechtshistoriker vergleichen diesen dezentralen Pluralismus eher mit einer Gelehrtenzunft als mit einem einheitlichen Staatsgesetzbuch.',
        },
        s7: {
          title: 'Schlagzeilen vs. historische Forschung',
          explain:
            'Moderne Nachrichten setzen „Scharia“ oft mit harten Strafgesetzen gleich. Rechtshistoriker weisen darauf hin, dass sie historisch Herrscher begrenzte und moderne Staaten nur Teilbereiche kodifizieren (wie die {{majalla}} von 1877).',
          dynamicNote: (i) =>
            i.mode === 'codified'
              ? 'Modus Moderne Staatskodizes: zeigt Teilkodifikationen — wie die osmanische Majalla von 1877 (hanafitisches Zivilrecht), Fatawa Alamgiri, AAOIFI-Finanzstandards und nationale Familiengesetze.'
              : 'Modus Klassische Tradition: Es existiert kein einheitliches staatliches Gesetzbuch; mehrere Schulen wirken nebeneinander.',
        },
      },
      interaction: {
        branch: {
          label: 'Schulzweig prüfen',
          options: {
            all: 'Alle fünf Schulen',
            hanafi: 'Hanafitisch',
            maliki: 'Malikitisch',
            shafii: 'Schafiitisch',
            hanbali: 'Hanbalitisch',
            jafari: 'Dscha‘faritisch',
          },
        },
        mode: {
          label: 'Perspektive',
          options: {
            classical: 'Klassische Tradition',
            codified: 'Moderne Staatskodizes',
          },
        },
      },
      schoolsDiffer: [
        {
          topic: 'Wie Schulen mit juristischem Dissens (Ikhtilaf) umgehen',
          positions: [
            {
              school: 'Sunnitische Schulen (hanafitisch, malikitisch, schafiitisch, hanbalitisch)',
              view: 'Erkennen einander wechselseitig als legitime Auslegungsmethoden an; historisch ernannten Großstädte Richter mehrerer Schulen.',
            },
            {
              school: 'Dscha‘faritische Schule',
              view: 'Teilt den Koran und Kernprinzipien, stützt sich aber auf eigene Hadith-Sammlungen, Lehren der Imame und fortlaufenden {{ijtihad}} durch hochrangige Rechtsgelehrte.',
            },
          ],
        },
      ],
      classicalVsModern:
        'In der klassischen islamischen Geschichte lag die Befugnis zur Ableitung des Fiqh bei unabhängigen Gelehrten (Ulama), während Herrscher die Verwaltung führten. Vom 19. bis 21. Jahrhundert übernahmen Nationalstaaten die Gesetzgebung in Parlamenten und Ministerien und schufen Teilkodifikationen wie die osmanische Majalla (1877) oder moderne Familien- und Finanzgesetze.',
      verify: {
        'school-dates': 'Traditionelle Todesdaten der Schulgründer (Abu Hanifa ~767, Malik ~795, al-Schafi‘i ~820, Ibn Hanbal ~855, Dscha‘far al-Sadiq ~765 n. Chr.).',
        'majalla-articles': 'Genaue Artikelzahl der osmanischen Majalla von 1877 (oft mit 1.851 Artikeln angegeben) sowie Umfang jüngster saudi-arabischer Kodifizierungsreformen.',
      },
      quiz: {
        q1: {
          prompt: 'Was bedeutet das arabische Wort „Scharia“ wörtlich?',
          options: {
            a: 'Ein königlicher Erlass',
            b: 'Der Weg zu einer Wasserstelle',
            c: 'Ein Strafgesetzbuch',
          },
          explanation: 'Scharia bedeutet wörtlich der Weg zum Wasser — ein breiter moralischer und rechtlicher Weg statt eines einzelnen Gesetzbuches.',
        },
        q2: {
          prompt: 'Wie unterscheidet sich Fiqh in der klassischen Gelehrsamkeit von der Scharia?',
          options: {
            a: 'Fiqh ist menschliche juristische Auslegung aus den Quellen',
            b: 'Fiqh gilt nur für Handelssteuern',
            c: 'Es gibt keinen Unterschied zwischen beiden Begriffen',
          },
          explanation: 'Fiqh bezeichnet die von Gelehrten abgeleiteten Urteile, weshalb mehrere Rechtsschulen (Madhhabs) legitim voneinander abweichen können.',
        },
        q3: {
          prompt: 'Gibt es ein universelles kodifiziertes Scharia-Gesetzbuch für alle mehrheitlich muslimischen Länder?',
          options: {
            a: 'Ja, im 8. Jahrhundert verabschiedet',
            b: 'Nein — klassisches Recht war unkodifiziert, und moderne Staaten erlassen eigene Teilgesetze',
            c: 'Ja, die Majalla gilt heute in allen Ländern',
          },
          explanation: 'Es existiert kein universeller Kodex; die Majalla war ein osmanisch-hanafitisches Zivilgesetzbuch von 1877, und moderne Staaten regeln dies unterschiedlich.',
        },
      },
    },
    'm2-1-loan-vs-murabaha-vs-mudarabah': {
      title: 'Kredit vs. Murabaha vs. Mudarabah',
      oneLine:
        'Drei Finanzierungswege: Geld verleihen, Waren mit Aufschlag verkaufen oder ein Vorhaben gemeinsam betreiben. Jeder platziert das Risiko an einer anderen Stelle.',
      scenarios: {
        loan: {
          label: 'Konventioneller Kredit',
          steps: {
            l1: {
              title: 'Der Käufer braucht Geld',
              explain: 'Ein Käufer möchte ein Auto für 100.000 erwerben und bittet eine Bank um ein Bardarlehen in dieser Höhe.',
            },
            l2: {
              title: 'Geld fließt, die Bank besitzt nichts',
              explain: 'Die Bank zahlt 100.000 in bar aus. Sie besitzt oder berührt das Auto nie; ihr Vermögenswert ist nun eine Geldforderung gegen den Käufer.',
              ruleCard: {
                gloss: 'Ein Darlehen',
                ruling: 'Ein Darlehen selbst ist erlaubt; ein vertraglich vereinbarter Aufschlag gilt als Riba.',
              },
            },
            l3: {
              title: 'Der Käufer kauft das Auto',
              explain: 'Der Käufer zahlt dem Verkäufer 100.000 und erhält Auto samt Eigentumsschlüssel. Der Verkäufer scheidet mit Bargeld aus.',
            },
            l4: {
              title: 'Wer trägt Schäden oder Wertverlust?',
              explain: 'Wird das Auto beschädigt oder verliert die Hälfte seines Werts, schuldet der Käufer dennoch den vollen Kredit. Die Schuld ist vom Vermögenswert getrennt.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Schaden aktiviert: Bei Beschädigung vor Übergabe durch den Verkäufer trägt dieser den Schaden; nach Übergabe trägt der Käufer den Verlust und schuldet der Bank weiterhin 100 % des Kredits.'
                  : 'Aktivieren Sie oben die Schaden-Taste, um zu sehen, wer bei einem konventionellen Kredit einen Verlust vor Übergabe trägt.',
            },
            l5: {
              title: 'Rückzahlung mit Zinsen',
              explain: 'Der Käufer zahlt 100.000 plus vereinbarte Zinsen zurück, unabhängig vom Zustand des Autos. Klassische Juristen werten einen vereinbarten Aufschlag auf einen {{qard}} als {{riba}}.',
              ruleCard: {
                gloss: 'Zuwachs auf ein Darlehen',
                ruling: 'Klassische Juristen und die meisten modernen Gelehrten betrachten vereinbarte Darlehenszinsen als verboten.',
              },
              dynamicNote: (i) => {
                const rate = Number(i.rate ?? 8);
                const total = Math.round(100000 * Math.pow(1 + rate / 100, 3));
                return `Bei ${rate} % Zinseszins über 3 Jahre beträgt die Gesamtrückzahlung rund ${total.toLocaleString()}, selbst wenn das Auto an Wert verliert.${i.damage ? ' Ein Schaden mindert die Schuld nicht.' : ''}`;
              },
            },
          },
        },
        murabaha: {
          label: 'Murabaha (Kosten-plus-Verkauf)',
          steps: {
            m1: {
              title: 'Der Käufer bittet die Bank, das Auto zu kaufen',
              explain: 'Statt Bargeld zu verlangen, bittet der Käufer die Bank, ein bestimmtes Auto zu kaufen, verbunden mit einem Versprechen ({{wad}}), es danach zu erwerben.',
            },
            m2: {
              title: 'Die Bank kauft und besitzt das Auto',
              explain: 'Die Bank zahlt dem Verkäufer 100.000 und erwirbt Eigentum ({{milkiyyah}}). Wird das Auto vor dem Weiterverkauf beschädigt oder geht verloren, trägt die Bank dieses Risiko ({{daman}}).',
              ruleCard: {
                gloss: 'Eigentum und Risikohaftung',
                ruling: 'Gewinn aus einem Verkauf ist an Eigentum und Risikoübernahme gebunden.',
              },
              dynamicNote: (i) =>
                i.damage
                  ? 'Schaden VOR Weiterverkauf aktiviert: Die Bank hält derzeit das Eigentum und trägt daher den Sachschaden — nicht der Käufer!'
                  : 'Klicken Sie oben auf die Schaden-Taste, um zu prüfen, wer einen Schaden vor Übergabe trägt, solange die Bank Eigentümerin ist.',
            },
            m3: {
              title: 'Die Bank verkauft zu Einstandspreis plus offengelegtem Aufschlag weiter',
              explain: 'Die Bank legt ihren Einstandspreis (100.000) und die Gewinnspanne in einem {{murabaha}}-Verkauf offen, zahlbar in Raten. Einmal vereinbart, bleibt der Preis fest.',
              ruleCard: {
                gloss: 'Verkauf zu offengelegtem Preis plus Gewinn',
                ruling: 'Erlaubt, wenn Kosten und Marge offengelegt sind und der Verkäufer die Ware zuerst besitzt.',
              },
              dynamicNote: (i) => {
                const markup = Number(i.markup ?? 10);
                const total = Math.round(100000 * (1 + markup / 100));
                return `Ein Aufschlag von ${markup} % auf 100.000 legt einen festen Verkaufspreis von ${total.toLocaleString()} fest.`;
              },
            },
            m4: {
              title: 'Raten und Folgen von Zahlungsverzug',
              explain: 'Der Käufer zahlt feste Raten. Bei Verspätung darf die Schuld nicht durch Zinseszinsen anwachsen; viele Standards leiten etwaige Verzugsstrafen an wohltätige Zwecke weiter.',
            },
            m5: {
              title: 'Die offene Debatte: Form vs. Substanz',
              explain: 'Befürworter verweisen auf reales Eigentum und eine feste Schuld. Kritiker argumentieren, manche Produkte imitierten in Preisgestaltung und Zahlungsstrom einen Kredit. Beide Sichtweisen bestehen.',
              ruleCard: {
                gloss: 'Form versus Substanz',
                ruling: 'Die Umsetzung im Privatkundengeschäft ist umstritten, obwohl der klassische Vertrag anerkannt ist.',
              },
            },
          },
        },
        mudarabah: {
          label: 'Mudarabah (gemeinsames Vorhaben)',
          steps: {
            d1: {
              title: 'Kapital trifft auf Können',
              explain: 'Ein Kapitalgeber ({{rabb-al-mal}}) hat 100.000, aber kein Projekt. Ein Unternehmer ({{mudarib}}) hat Können und einen Plan, aber kein Kapital. Sie gründen eine Partnerschaft.',
            },
            d2: {
              title: 'Gewinnquote vereinbaren, keinen Festbetrag',
              explain: 'Sie vereinbaren eine prozentuale Gewinnteilung, etwa 60 / 40. Eine garantierte Festzahlung an den Investor würde die {{mudarabah}} in ein verdecktes Darlehen verwandeln.',
              ruleCard: {
                gloss: 'Gewinn- und Verlustbeteiligung',
                ruling: 'Erlaubt, wenn Gewinn als Quote vereinbart wird und Kapitalverlust ohne Fahrlässigkeit beim Kapitalgeber bleibt.',
              },
            },
            d3: {
              title: 'Das Vorhaben arbeitet in der Realwirtschaft',
              explain: 'Der Unternehmer setzt die 100.000 im aktiven Handel oder Gewerbe ein. Da das Ergebnis ungewiss ist, tragen beide Risiko: Geld gegen unbezahlte Arbeit.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Bei ${out} % Geschäftsergebnis beträgt der Gewinn ${profit.toLocaleString()}: Der Investor erhält ${(profit * 0.6).toLocaleString()} (60 %), der Unternehmer ${(profit * 0.4).toLocaleString()} (40 %).`;
                }
                return `Bei ${out} % Geschäftsergebnis beträgt der Verlust ${Math.abs(profit).toLocaleString()}: Der Investor trägt den Kapitalverlust; der Unternehmer verliert seine unbezahlte Arbeit.`;
              },
            },
            d4: {
              title: 'Was, wenn Güter verloren gehen oder beschädigt werden?',
              explain: 'Erleiden Betriebsgüter ohne Fehlverhalten einen Unfallverlust oder Preisverfall, verliert der Kapitalgeber Geld, während der Geschäftsführer Zeit und Mühe verliert.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Schaden aktiviert: Ein unverschuldeter Verlust von Betriebsgütern mindert das Kapital — getragen vom Investor — während der Unternehmer seine Arbeit einbüßt (sofern keine Fahrlässigkeit vorliegt).'
                  : 'Schalten Sie Schaden ein oder ziehen Sie das Geschäftsergebnis ins Minus, um die asymmetrische Verlusttragung zu sehen.',
            },
            d5: {
              title: 'Abrechnung: Gewinnteilung oder Verlustübernahme',
              explain: 'Bei der Abrechnung wird zuerst das erhaltene Kapital zurückgeführt, danach werden Gewinne nach Quote geteilt. Verluste gehen zulasten des Kapitals, sofern kein Pflichtverstoß vorliegt.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Abrechnung: Der Investor erhält ${(100000 + profit * 0.6).toLocaleString()}, der Unternehmer erhält ${(profit * 0.4).toLocaleString()}.`;
                }
                return `Abrechnung: Der Investor erhält ${Math.max(0, 100000 + profit).toLocaleString()} von 100.000 zurück; der Unternehmer erhält 0.`;
              },
            },
          },
        },
      },
      interaction: {
        scenario: {
          label: 'Vertrag',
          options: {
            loan: 'Kredit',
            murabaha: 'Murabaha',
            mudarabah: 'Mudarabah',
          },
        },
        rate: { label: 'Kreditzins' },
        markup: { label: 'Murabaha-Aufschlag' },
        outcome: { label: 'Geschäftsergebnis' },
        damage: { label: 'Was, wenn die Ware vor Lieferung beschädigt wird?' },
      },
      schoolsDiffer: [
        {
          topic: 'Ist ein verbindliches Kaufversprechen bei Bank-Murabaha zulässig?',
          positions: [
            {
              school: 'Malikitisch (klassisch)',
              view: 'Ein Versprechen ({{wad}}) kann unter bestimmten Bedingungen bindend sein, wenn im Vertrauen darauf Ausgaben getätigt wurden.',
            },
            {
              school: 'Viele moderne Standards',
              view: '{{aaoifi}} und die OIC-Fiqh-Akademie erlauben ein verbindliches Kundenversprechen unter strengen Auflagen; andere Juristen verlangen Unverbindlichkeit.',
            },
          ],
        },
        {
          topic: 'Organisierter Tawarruq (Liquidität durch verkettete Verkäufe)',
          positions: [
            {
              school: 'OIC-Fiqh-Akademie & kritische Gelehrte',
              view: 'Sehen im organisierten {{tawarruq}} eine Nachbildung verzinster Kredite und raten davon ab oder verbieten ihn.',
            },
            {
              school: 'Andere Gremien',
              view: 'Erlauben bestimmte rohstoffgestützte Strukturen, wenn das Eigentum tatsächlich zwischen getrennten Parteien übergeht.',
            },
          ],
        },
      ],
      classicalVsModern:
        'Klassisch ist Murabaha ein einfacher zweiseitiger Kauf, bei dem ein Händler Kosten und Gewinn offenlegt. Moderne islamische Banken formten daraus eine dreiseitige Finanzierung zwischen Kunde, Bank und Lieferant, oft orientiert an Interbankenzinsen — was die Debatte um Form versus Substanz entfacht.',
      verify: {
        'bank-interest-positions': 'Institutionelle Positionen zu Bankzinsen variierten über Länder und Epochen hinweg, einschließlich historischer ägyptischer Fatwas.',
        'murabaha-possession': 'Spezifische Bedingungen für konstruktiven vs. physischen Besitz in AAOIFI SS 8.',
        'late-payment': 'Regeln zur Weiterleitung von Verzugsgebühren an Wohltätigkeit gemäß AAOIFI und nationalen Standards.',
        'form-vs-substance': 'Umfang zeitgenössischer wissenschaftlicher Kritik an der Preisgestaltung von Privatkunden-Murabaha.',
        'mudarabah-loss': 'Genaue Schwelle für nachgewiesene Fahrlässigkeit des Mudarib oder Vertragsbruch.',
      },
      quiz: {
        q1: {
          prompt: 'Warum muss die Bank bei einer Bank-Murabaha das Auto besitzen, bevor sie es weiterverkauft?',
          options: {
            a: 'Um Gewinn an echtes Eigentum und Verlustrisiko zu knüpfen',
            b: 'Um die Zulassung des Fahrzeugs zu vermeiden',
            c: 'Weil nur der Käufer ein Fahrzeug versichern darf',
          },
          explanation: 'Das klassische Kaufrecht knüpft rechtmäßigen Gewinn an Eigentum und Risikotragung (Milkiyyah und Daman) und trennt so den Verkauf vom Gelddarlehen.',
        },
        q2: {
          prompt: 'Wer trägt bei einer Mudarabah ohne Fehlverhalten den Kapitalverlust, wenn das Geschäft Verlust macht?',
          options: {
            a: 'Der Unternehmer (Mudarib)',
            b: 'Der Kapitalgeber (Rabb al-Mal)',
            c: 'Unabhängig von der Vereinbarung 50/50 geteilt',
          },
          explanation: 'Der Kapitalgeber trägt den finanziellen Verlust, während der Unternehmer seine unbezahlte Zeit und Arbeit verliert.',
        },
        q3: {
          prompt: 'Was geschieht bei einer gültigen Murabaha mit der vereinbarten Schuld, wenn der Käufer verspätet zahlt?',
          options: {
            a: 'Sie wächst monatlich durch Zinseszinsen zugunsten der Bank',
            b: 'Der vereinbarte Verkaufspreis bleibt fest',
            c: 'Die Bank wandelt sie in eine neue Kapitalbeteiligung um',
          },
          explanation: 'Ein fester Stundungspreis darf mit der Zeit nicht wachsen; werden abschreckende Verzugsbeträge erhoben, fließen sie nach den Standards in Wohltätigkeit.',
        },
      },
    },
  },
  es: {
    'm0-1-what-is-sharia': {
      title: '¿Qué es la sharía?',
      oneLine:
        'La sharía es una amplia tradición moral y jurídica («camino hacia el agua»), no un código único de leyes estatales; los juristas derivan normas específicas (fiqh) desde raíces compartidas.',
      steps: {
        s1: {
          title: 'Un camino al agua, no un código legal',
          explain:
            'En árabe, {{sharia}} significa literalmente «el camino hacia un abrevadero». Históricamente designa un marco moral y jurídico integral, más que un solo libro codificado.',
          ruleCard: {
            gloss: 'El camino al agua; amplio marco moral y jurídico',
            ruling: 'Abarca culto, ética, familia, contratos y deberes públicos.',
          },
        },
        s2: {
          title: 'Dos raíces fundacionales',
          explain:
            'La jurisprudencia clásica descansa sobre dos raíces principales: el {{quran}} (escritura fundacional) y la {{sunnah}} (enseñanzas y práctica transmitidas del profeta Muhammad).',
        },
        s3: {
          title: 'La metodología convierte raíces en normas',
          explain:
            'Como un tronco que canaliza el agua hacia arriba, {{usul-al-fiqh}} (principios de jurisprudencia) aporta reglas lingüísticas, de consenso y analogía para interpretar los textos.',
        },
        s4: {
          title: 'El fiqh es interpretación humana',
          explain:
            'Los eruditos distinguen los principios revelados del {{fiqh}}: la comprensión humana y los dictámenes derivados por juristas. Al trabajar en distintas épocas y regiones, adaptaron normas al contexto.',
          ruleCard: {
            gloss: 'Comprensión humana y normas jurídicas derivadas',
            ruling: 'Distinguido de la revelación; abierto al desacuerdo académico y al cambio histórico.',
          },
        },
        s5: {
          title: 'Cinco grandes escuelas jurídicas',
          explain:
            'Durante los siglos VIII y IX, los juristas se agruparon en grandes tradiciones ({{madhhab}}): cuatro escuelas suníes (hanafí, malikí, shafií, hanbalí) y la escuela chií yafarí.',
          dynamicNote: (i) => {
            const b = String(i.branch ?? 'all');
            const notes: Record<string, string> = {
              all: 'Selecciona cualquier rama arriba para revisar su fundador y alcance regional.',
              hanafi: 'Hanafí (Abu Hanifa, m. ~767): enfatiza la analogía y la preferencia jurídica (istihsan); históricamente influyente en tierras otomanas y Asia Meridional.',
              maliki: 'Malikí (Malik ibn Anas, m. ~795): pondera la práctica comunitaria de Medina y el interés público (maslahah); prominente en África del Norte y Occidental.',
              shafii: 'Shafií (al-Shafi‘i, m. ~820): sistematizó la teoría jurídica en al-Risala; presente en Egipto, África Oriental y el Sudeste Asiático.',
              hanbali: 'Hanbalí (Ahmad ibn Hanbal, m. ~855): otorga gran peso a los relatos textuales y hadices; influyente en la península arábiga.',
              jafari: 'Yafarí (Yafar al-Sadiq, m. ~765): principal escuela chií, que concede un papel distintivo a la razón (‘aql) y a las enseñanzas de los Imanes.',
            };
            return notes[b] ?? notes.all;
          },
        },
        s6: {
          title: 'Una tradición jurídica descentralizada',
          explain:
            'Históricamente, juristas independientes —no reyes ni parlamentos— formularon el {{fiqh}}. Los historiadores comparan su pluralismo descentralizado más con un gremio erudito que con un código estatal único.',
        },
        s7: {
          title: 'Titulares actuales frente a investigación histórica',
          explain:
            'Las noticias modernas suelen equiparar la «sharía» con códigos penales severos. Los historiadores señalan que históricamente limitaba a los gobernantes y los Estados modernos solo codifican partes selectas (como la {{majalla}} de 1877).',
          dynamicNote: (i) =>
            i.mode === 'codified'
              ? 'Modo códigos estatales modernos: muestra codificaciones parciales —como la Majalla otomana de 1877 (derecho civil hanafí), Fatawa Alamgiri, estándares AAOIFI y códigos familiares nacionales.'
              : 'Modo tradición clásica: no existe un único código impuesto por el Estado; varias escuelas operan en paralelo.',
        },
      },
      interaction: {
        branch: {
          label: 'Inspeccionar escuela',
          options: {
            all: 'Las cinco escuelas',
            hanafi: 'Hanafí',
            maliki: 'Malikí',
            shafii: 'Shafií',
            hanbali: 'Hanbalí',
            jafari: 'Yafarí',
          },
        },
        mode: {
          label: 'Perspectiva',
          options: {
            classical: 'Tradición clásica',
            codified: 'Códigos estatales modernos',
          },
        },
      },
      schoolsDiffer: [
        {
          topic: 'Cómo abordan las escuelas el desacuerdo jurídico (ikhtilaf)',
          positions: [
            {
              school: 'Escuelas suníes (hanafí, malikí, shafií, hanbalí)',
              view: 'Se reconocen mutuamente como métodos interpretativos válidos; históricamente, las grandes ciudades designaban jueces de varias escuelas.',
            },
            {
              school: 'Escuela yafarí',
              view: 'Comparte el Corán y principios centrales, pero recurre a colecciones de hadices propias, las enseñanzas de los Imanes y un {{ijtihad}} continuo por juristas mayores.',
            },
          ],
        },
      ],
      classicalVsModern:
        'En la historia islámica clásica, los eruditos independientes (ulemas) tenían la autoridad para formular el fiqh mientras los gobernantes ejercían la administración. En los siglos XIX–XXI, los Estados-nación trasladaron la legislación a parlamentos y ministerios, creando códigos parciales como la Majalla otomana (1877) o códigos modernos de familia y finanzas islámicas.',
      verify: {
        'school-dates': 'Fechas tradicionales de fallecimiento de los epónimos de cada escuela (Abu Hanifa ~767, Malik ~795, al-Shafi‘i ~820, Ibn Hanbal ~855, Yafar al-Sadiq ~765 d. C.).',
        'majalla-articles': 'Número exacto de artículos de la Majalla otomana de 1877 (citado a menudo como 1.851 artículos) y alcance de las recientes reformas de codificación saudíes.',
      },
      quiz: {
        q1: {
          prompt: '¿Cuál es el significado literal de la palabra árabe «sharía»?',
          options: {
            a: 'Un decreto real',
            b: 'El camino hacia un abrevadero',
            c: 'Un código penal',
          },
          explanation: 'Sharía significa literalmente el camino al agua: una vía moral y jurídica amplia en lugar de un libro de leyes único.',
        },
        q2: {
          prompt: '¿En qué se diferencia el fiqh de la sharía en la tradición clásica?',
          options: {
            a: 'El fiqh es la interpretación jurídica humana derivada de las fuentes',
            b: 'El fiqh solo regula impuestos comerciales',
            c: 'No existe diferencia entre ambos términos',
          },
          explanation: 'El fiqh designa las normas deducidas por los eruditos, por lo cual distintas escuelas (madhhabs) pueden discrepar legítimamente.',
        },
        q3: {
          prompt: '¿Existe un único libro codificado universal de sharía que rija a todos los países de mayoría musulmana?',
          options: {
            a: 'Sí, adoptado en el siglo VIII',
            b: 'No — el derecho clásico no estaba codificado y los Estados modernos redactan códigos parciales distintos',
            c: 'Sí, la Majalla rige todos esos países hoy',
          },
          explanation: 'No existe un código universal; la Majalla fue un código civil hanafí otomano de 1877 y cada Estado actual legisla de modo diferente.',
        },
      },
    },
    'm2-1-loan-vs-murabaha-vs-mudarabah': {
      title: 'Préstamo vs Murabaha vs Mudarabah',
      oneLine:
        'Tres formas de financiar algo: prestar dinero, vender bienes con margen o compartir una empresa. Cada una sitúa el riesgo en un lugar distinto.',
      scenarios: {
        loan: {
          label: 'Préstamo convencional',
          steps: {
            l1: {
              title: 'El comprador necesita dinero',
              explain: 'Un comprador quiere un coche valorado en 100.000 y solicita a un banco un préstamo en efectivo por ese importe.',
            },
            l2: {
              title: 'El dinero circula, el banco no posee nada',
              explain: 'El banco entrega 100.000 en efectivo. Nunca posee ni toca el coche; su activo pasa a ser un derecho de deuda sobre el comprador.',
              ruleCard: {
                gloss: 'Un préstamo',
                ruling: 'El préstamo en sí está permitido; pactar un incremento adicional se considera riba.',
              },
            },
            l3: {
              title: 'El comprador adquiere el coche',
              explain: 'El comprador paga 100.000 al vendedor y recibe el coche y la llave de propiedad. El vendedor sale con el efectivo.',
            },
            l4: {
              title: '¿Quién asume daños o pérdida de valor?',
              explain: 'Si el coche se daña o pierde la mitad de su valor, el comprador sigue debiendo todo el préstamo. La deuda es independiente del activo.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Con daño activado: si ocurre antes de la entrega del vendedor, lo asume el vendedor; tras la entrega, el comprador asume la pérdida y sigue debiendo al banco el 100 % del préstamo.'
                  : 'Activa el botón de daño arriba para ver quién absorbe una pérdida previa a la entrega en un préstamo convencional.',
            },
            l5: {
              title: 'Devolución con intereses',
              explain: 'El comprador devuelve 100.000 más los intereses pactados, pase lo que pase con el coche. Los juristas clásicos tratan todo incremento pactado sobre un {{qard}} como {{riba}}.',
              ruleCard: {
                gloss: 'Incremento sobre un préstamo',
                ruling: 'Los juristas clásicos y la mayoría de eruditos modernos consideran prohibido el incremento pactado sobre un préstamo.',
              },
              dynamicNote: (i) => {
                const rate = Number(i.rate ?? 8);
                const total = Math.round(100000 * Math.pow(1 + rate / 100, 3));
                return `Al ${rate} % compuesto en 3 años, el reembolso total ronda ${total.toLocaleString()}, aunque el coche pierda valor.${i.damage ? ' El daño no reduce la deuda.' : ''}`;
              },
            },
          },
        },
        murabaha: {
          label: 'Murabaha (venta costo más margen)',
          steps: {
            m1: {
              title: 'El comprador pide al banco que compre el coche',
              explain: 'En lugar de pedir efectivo, el comprador solicita al banco que compre un coche concreto, formulando una promesa ({{wad}}) de adquirirlo después.',
            },
            m2: {
              title: 'El banco compra y posee el coche',
              explain: 'El banco paga 100.000 al vendedor y asume la propiedad ({{milkiyyah}}). Antes de revenderlo, si el coche se daña o pierde, el banco soporta ese riesgo ({{daman}}).',
              ruleCard: {
                gloss: 'Propiedad y responsabilidad por el riesgo',
                ruling: 'El beneficio en una venta está ligado a poseer el bien y asumir su riesgo.',
              },
              dynamicNote: (i) =>
                i.damage
                  ? 'Daño activado ANTES de la reventa: el banco ostenta la titularidad actual y absorbe la pérdida material, ¡no el comprador!'
                  : 'Pulsa el botón de daño arriba para comprobar quién asume un deterioro previo a la entrega mientras el banco es dueño.',
            },
            m3: {
              title: 'El banco revende al costo más un margen declarado',
              explain: 'El banco revela su costo (100.000) y su margen en una venta {{murabaha}}, pagadera a plazos. Una vez acordado, el precio queda fijo.',
              ruleCard: {
                gloss: 'Venta a costo declarado más beneficio',
                ruling: 'Permitida cuando se revelan costo y margen y el vendedor posee primero el bien.',
              },
              dynamicNote: (i) => {
                const markup = Number(i.markup ?? 10);
                const total = Math.round(100000 * (1 + markup / 100));
                return `Un margen del ${markup} % sobre 100.000 fija un precio de venta de ${total.toLocaleString()}.`;
              },
            },
            m4: {
              title: 'Plazos y efecto del retraso',
              explain: 'El comprador paga cuotas fijas. Si se retrasa, la deuda no puede crecer con intereses compuestos; muchas normas destinan cualquier penalización por mora a caridad.',
            },
            m5: {
              title: 'El debate honesto: forma frente a sustancia',
              explain: 'Quienes la defienden señalan la propiedad real del bien y la deuda fija. Los críticos sostienen que algunos productos minoristas imitan un préstamo en precios y flujos. Existen ambas posturas.',
              ruleCard: {
                gloss: 'Forma frente a sustancia',
                ruling: 'La aplicación en banca minorista es objeto de debate, aunque se acepta el contrato clásico.',
              },
            },
          },
        },
        mudarabah: {
          label: 'Mudarabah (empresa compartida)',
          steps: {
            d1: {
              title: 'El capital se une a la capacidad',
              explain: 'Un inversor ({{rabb-al-mal}}) tiene 100.000 pero ningún proyecto. Un emprendedor ({{mudarib}}) tiene aptitudes y plan pero sin capital. Se asocian.',
            },
            d2: {
              title: 'Acordar una proporción de beneficio, no una suma fija',
              explain: 'Acuerdan repartir beneficios por porcentaje, como 60 / 40. Garantizar una suma fija al inversor convertiría la {{mudarabah}} en un préstamo encubierto.',
              ruleCard: {
                gloss: 'Sociedad de reparto de beneficios y pérdidas',
                ruling: 'Permitida cuando el beneficio es proporcional y la pérdida de capital recae en el inversor salvo negligencia.',
              },
            },
            d3: {
              title: 'El proyecto opera en la economía real',
              explain: 'El emprendedor invierte los 100.000 en comercio o servicios reales. Al ser incierto el resultado, ambos asumen riesgo: dinero frente a trabajo no remunerado.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Con un resultado del ${out} %, el beneficio es ${profit.toLocaleString()}: el inversor recibe ${(profit * 0.6).toLocaleString()} (60 %) y el emprendedor ${(profit * 0.4).toLocaleString()} (40 %).`;
                }
                return `Con un resultado del ${out} %, la pérdida es ${Math.abs(profit).toLocaleString()}: el inversor absorbe la pérdida de capital y el emprendedor pierde su esfuerzo no pagado.`;
              },
            },
            d4: {
              title: '¿Y si los activos se pierden o dañan?',
              explain: 'Si los bienes sufren pérdida accidental o caída del mercado sin mala conducta, el inversor pierde capital y el gestor pierde tiempo y esfuerzo.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Con daño activado: la pérdida accidental de bienes reduce el capital —asumida por el inversor— mientras el emprendedor pierde su trabajo sin remuneración (sin negligencia).'
                  : 'Activa el botón de daño o mueve el resultado del negocio a negativo para observar el reparto asimétrico de pérdidas.',
            },
            d5: {
              title: 'Liquidación: reparto de beneficios o absorción de pérdida',
              explain: 'Al liquidar, primero se devuelve el capital intacto y luego se dividen beneficios según la proporción. Las pérdidas recaen sobre el capital salvo negligencia o incumplimiento probado.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Liquidación: el inversor recibe ${(100000 + profit * 0.6).toLocaleString()} y el emprendedor recibe ${(profit * 0.4).toLocaleString()}.`;
                }
                return `Liquidación: el inversor recupera ${Math.max(0, 100000 + profit).toLocaleString()} de 100.000; el emprendedor recibe 0.`;
              },
            },
          },
        },
      },
      interaction: {
        scenario: {
          label: 'Contrato',
          options: {
            loan: 'Préstamo',
            murabaha: 'Murabaha',
            mudarabah: 'Mudarabah',
          },
        },
        rate: { label: 'Interés del préstamo' },
        markup: { label: 'Margen Murabaha' },
        outcome: { label: 'Resultado del negocio' },
        damage: { label: '¿Y si la mercancía se daña antes de la entrega?' },
      },
      schoolsDiffer: [
        {
          topic: '¿Es válida una promesa vinculante de compra en la murabaha bancaria?',
          positions: [
            {
              school: 'Malikí (clásica)',
              view: 'Una promesa ({{wad}}) puede obligar bajo ciertas condiciones cuando se han incurrido gastos confiando en ella.',
            },
            {
              school: 'Numerosos estándares modernos',
              view: 'La {{aaoifi}} y la Academia de Fiqh de la OCI permiten una promesa vinculante bajo condiciones estrictas; otros juristas exigen que no sea vinculante.',
            },
          ],
        },
        {
          topic: 'Tawarruq organizado (efectivo obtenido mediante ventas encadenadas)',
          positions: [
            {
              school: 'Academia de Fiqh de la OCI y eruditos críticos',
              view: 'Consideran que el {{tawarruq}} organizado replica un préstamo con interés y lo desaconsejan o prohíben.',
            },
            {
              school: 'Otros consejos',
              view: 'Permiten ciertas estructuras con materias primas cuando la propiedad se transfiere genuinamente entre partes distintas.',
            },
          ],
        },
      ],
      classicalVsModern:
        'Clásicamente, la murabaha es una venta bilateral simple donde el comerciante revela costo y beneficio. Los bancos islámicos modernos la adaptaron en una financiación tripartita con cliente, banco y proveedor, a menudo referenciando márgenes a tasas interbancarias, lo que aviva el debate sobre forma frente a sustancia.',
      verify: {
        'bank-interest-positions': 'Las posturas institucionales sobre el interés bancario en distintos países, incluidas fetuas egipcias históricas, han variado con el tiempo.',
        'murabaha-possession': 'Condiciones específicas de posesión constructiva frente a física en AAOIFI SS 8.',
        'late-payment': 'Reglas de canalización de penalizaciones por mora a caridad según AAOIFI y normas nacionales.',
        'form-vs-substance': 'Alcance de las críticas académicas contemporáneas sobre la fijación de precios en la murabaha minorista.',
        'mudarabah-loss': 'Umbral exacto de negligencia demostrada del mudarib o incumplimiento contractual.',
      },
      quiz: {
        q1: {
          prompt: 'En una murabaha bancaria, ¿por qué debe el banco poseer el coche antes de revenderlo?',
          options: {
            a: 'Para vincular el beneficio a la propiedad real y al riesgo de pérdida',
            b: 'Para evitar matricular el vehículo',
            c: 'Porque solo el comprador puede asegurar un vehículo',
          },
          explanation: 'El derecho clásico de compraventa vincula el beneficio lícito con la propiedad del bien y la asunción del riesgo (milkiyyah y daman), separando la venta del préstamo de dinero.',
        },
        q2: {
          prompt: 'En una mudarabah que termina con pérdida financiera sin mala gestión, ¿quién absorbe la pérdida de capital?',
          options: {
            a: 'El emprendedor (mudarib)',
            b: 'El proveedor de capital (rabb al-mal)',
            c: 'Se divide 50/50 sin importar el acuerdo',
          },
          explanation: 'El aportante de capital absorbe la pérdida financiera, mientras que el emprendedor pierde el valor de su tiempo y esfuerzo no remunerados.',
        },
        q3: {
          prompt: '¿Qué ocurre con la deuda pactada en una murabaha válida si el comprador paga con retraso?',
          options: {
            a: 'Se capitaliza cada mes para el banco',
            b: 'El precio principal de venta permanece fijo',
            c: 'El banco la convierte en una nueva participación de capital',
          },
          explanation: 'Un precio aplazado fijo no puede aumentar con el tiempo; cuando se aplican cargos disuasorios por mora, los estándares los destinan a caridad.',
        },
      },
    },
  },
  pt: {
    'm0-1-what-is-sharia': {
      title: 'O que é a sharia?',
      oneLine:
        'A sharia é uma ampla tradição moral e jurídica («caminho para a água»), não um código único de leis estatais; os juristas derivam normas específicas (fiqh) a partir de raízes compartilhadas.',
      steps: {
        s1: {
          title: 'Um caminho para a água, não um código de leis',
          explain:
            'Em árabe, {{sharia}} significa literalmente «o caminho até uma fonte de água». Historicamente designa uma estrutura moral e jurídica abrangente, e não um único livro codificado.',
          ruleCard: {
            gloss: 'O caminho para a água; amplo marco moral e jurídico',
            ruling: 'Abrange culto, ética, família, contratos e deveres públicos.',
          },
        },
        s2: {
          title: 'Duas raízes fundamentais',
          explain:
            'A jurisprudência clássica apoia-se em duas raízes principais: o {{quran}} (escritura fundacional) e a {{sunnah}} (ensinamentos e prática registrados do profeta Muhammad).',
        },
        s3: {
          title: 'A metodologia transforma raízes em normas',
          explain:
            'Tal como um tronco conduz a água para cima, {{usul-al-fiqh}} (princípios da jurisprudência) fornece regras de linguagem, consenso e analogia para interpretar os textos.',
        },
        s4: {
          title: 'Fiqh é interpretação humana',
          explain:
            'Os estudiosos distinguem princípios revelados do {{fiqh}} — a compreensão humana e os pareceres derivados pelos juristas. Trabalhando em épocas e regiões distintas, adaptaram normas ao contexto.',
          ruleCard: {
            gloss: 'Compreensão humana e normas jurídicas derivadas',
            ruling: 'Distinto da revelação; aberto à divergência acadêmica e à mudança histórica.',
          },
        },
        s5: {
          title: 'Cinco grandes escolas jurídicas',
          explain:
            'Nos séculos VIII e IX, os juristas agruparam-se em grandes tradições ({{madhhab}}): quatro escolas sunitas (hanafi, maliki, shafi‘i, hanbali) e a escola xiita ja‘fari.',
          dynamicNote: (i) => {
            const b = String(i.branch ?? 'all');
            const notes: Record<string, string> = {
              all: 'Selecione qualquer ramo acima para ver seu fundador e alcance regional.',
              hanafi: 'Hanafi (Abu Hanifa, m. ~767): enfatiza a analogia e a preferência jurídica (istihsan); historicamente influente no Império Otomano e Sul da Ásia.',
              maliki: 'Maliki (Malik ibn Anas, m. ~795): valoriza a prática da comunidade de Medina e o interesse público (maslahah); forte no Norte e Oeste da África.',
              shafii: 'Shafi‘i (al-Shafi‘i, m. ~820): sistematizou a teoria jurídica em al-Risala; presente no Egito, África Oriental e Sudeste Asiático.',
              hanbali: 'Hanbali (Ahmad ibn Hanbal, m. ~855): dá forte peso aos relatos textuais e hadiths; influente na Península Arábica.',
              jafari: 'Ja‘fari (Ja‘far al-Sadiq, m. ~765): principal escola xiita, dando papel distinto à razão (‘aql) e aos ensinamentos dos Imãs.',
            };
            return notes[b] ?? notes.all;
          },
        },
        s6: {
          title: 'Uma tradição jurídica descentralizada',
          explain:
            'Historicamente, juristas independentes — não reis ou parlamentos — formularam o {{fiqh}}. Historiadores comparam seu pluralismo descentralizado mais a uma guilda de estudiosos do que a um código estatal único.',
        },
        s7: {
          title: 'Manchetes atuais vs. pesquisa histórica',
          explain:
            'Notícias modernas costumam equiparar «lei da sharia» a códigos penais severos. Historiadores observam que historicamente ela limitava governantes, e Estados modernos codificam apenas partes seletivas (como a {{majalla}} de 1877).',
          dynamicNote: (i) =>
            i.mode === 'codified'
              ? 'Modo códigos estatais modernos: mostra codificações parciais — como a Majalla otomana de 1877 (direito civil hanafi), Fatawa Alamgiri, normas AAOIFI e códigos familiares nacionais.'
              : 'Modo tradição clássica: não existe um código único imposto pelo Estado; várias escolas coexistem lado a lado.',
        },
      },
      interaction: {
        branch: {
          label: 'Inspecionar escola',
          options: {
            all: 'Todas as cinco escolas',
            hanafi: 'Hanafi',
            maliki: 'Maliki',
            shafii: 'Shafi‘i',
            hanbali: 'Hanbali',
            jafari: 'Ja‘fari',
          },
        },
        mode: {
          label: 'Perspectiva',
          options: {
            classical: 'Tradição clássica',
            codified: 'Códigos estatais modernos',
          },
        },
      },
      schoolsDiffer: [
        {
          topic: 'Como as escolas tratam a divergência jurídica (ikhtilaf)',
          positions: [
            {
              school: 'Escolas sunitas (hanafi, maliki, shafi‘i, hanbali)',
              view: 'Reconhecem-se mutuamente como métodos interpretativos válidos; historicamente, grandes cidades nomeavam juízes de várias escolas.',
            },
            {
              school: 'Escola ja‘fari',
              view: 'Compartilha o Alcorão e princípios centrais, mas apoia-se em coletâneas próprias de hadiths, nos ensinamentos dos Imãs e no {{ijtihad}} contínuo por juristas seniores.',
            },
          ],
        },
      ],
      classicalVsModern:
        'Na história islâmica clássica, estudiosos independentes (ulemás) detinham autoridade para formular o fiqh enquanto governantes cuidavam da administração. Nos séculos XIX–XXI, Estados-nação transferiram a legislação para parlamentos e ministérios, criando códigos parciais como a Majalla otomana (1877) ou códigos modernos de família e finanças islâmicas.',
      verify: {
        'school-dates': 'Datas tradicionais de falecimento dos fundadores epônimos (Abu Hanifa ~767, Malik ~795, al-Shafi‘i ~820, Ibn Hanbal ~855, Ja‘far al-Sadiq ~765 d.C.).',
        'majalla-articles': 'Contagem exata de artigos da Majalla otomana de 1877 (frequentemente citada como 1.851 artigos) e escopo das recentes reformas de codificação sauditas.',
      },
      quiz: {
        q1: {
          prompt: 'Qual é o significado literal da palavra árabe «sharia»?',
          options: {
            a: 'Um decreto real',
            b: 'O caminho para uma fonte de água',
            c: 'Um código penal escrito',
          },
          explanation: 'Sharia significa literalmente o caminho para a água — uma via moral e jurídica ampla em vez de um único livro de leis.',
        },
        q2: {
          prompt: 'Como o fiqh difere da sharia na tradição clássica?',
          options: {
            a: 'Fiqh é a interpretação jurídica humana derivada das fontes',
            b: 'Fiqh aplica-se apenas a impostos comerciais',
            c: 'Não há diferença entre os dois termos',
          },
          explanation: 'Fiqh refere-se às decisões deduzidas pelos estudiosos, razão pela qual várias escolas (madhhabs) podem divergir legitimamente.',
        },
        q3: {
          prompt: 'Existe um livro codificado universal da sharia que rege todos os países de maioria muçulmana?',
          options: {
            a: 'Sim, adotado no século VIII',
            b: 'Não — o direito clássico não era codificado, e os Estados modernos criam códigos parciais distintos',
            c: 'Sim, a Majalla rege todos esses países hoje',
          },
          explanation: 'Não existe código universal; a Majalla foi um código civil hanafi otomano de 1877 e os Estados modernos legislam de formas distintas.',
        },
      },
    },
    'm2-1-loan-vs-murabaha-vs-mudarabah': {
      title: 'Empréstimo vs Murabaha vs Mudarabah',
      oneLine:
        'Três maneiras de financiar algo: emprestar dinheiro, vender bens com margem ou compartilhar um empreendimento. Cada uma coloca o risco em um lugar diferente.',
      scenarios: {
        loan: {
          label: 'Empréstimo convencional',
          steps: {
            l1: {
              title: 'O comprador precisa de dinheiro',
              explain: 'Um comprador quer um carro de 100.000 e pede a um banco um empréstimo em dinheiro nesse valor.',
            },
            l2: {
              title: 'O dinheiro circula, o banco não possui nada',
              explain: 'O banco entrega 100.000 em dinheiro. Ele nunca possui nem toca no carro; seu ativo passa a ser um crédito de dívida sobre o comprador.',
              ruleCard: {
                gloss: 'Um empréstimo',
                ruling: 'O empréstimo em si é permitido; estipular acréscimo é tratado como riba.',
              },
            },
            l3: {
              title: 'O comprador adquire o carro',
              explain: 'O comprador paga 100.000 ao vendedor e recebe o carro e a chave de propriedade. O vendedor sai com o dinheiro.',
            },
            l4: {
              title: 'Quem arca com danos ou desvalorização?',
              explain: 'Se o carro sofrer danos ou perder metade do valor, o comprador ainda deve todo o empréstimo. A dívida é separada do bem.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Com dano ativado: se ocorrer antes da entrega pelo vendedor, o vendedor arca; após a entrega, o comprador sofre a perda e ainda deve 100% do empréstimo ao banco.'
                  : 'Ative o botão de dano acima para ver quem absorve uma perda pré-entrega em um empréstimo convencional.',
            },
            l5: {
              title: 'Reembolso com juros',
              explain: 'O comprador devolve 100.000 mais juros combinados, aconteça o que acontecer ao carro. Juristas clássicos tratam o acréscimo estipulado num {{qard}} como {{riba}}.',
              ruleCard: {
                gloss: 'Acréscimo sobre empréstimo',
                ruling: 'Juristas clássicos e a maioria dos estudiosos modernos consideram proibido o acréscimo estipulado em empréstimo.',
              },
              dynamicNote: (i) => {
                const rate = Number(i.rate ?? 8);
                const total = Math.round(100000 * Math.pow(1 + rate / 100, 3));
                return `A ${rate}% compostos em 3 anos, o pagamento total fica em torno de ${total.toLocaleString()}, mesmo se o carro perder valor.${i.damage ? ' O dano não reduz a dívida.' : ''}`;
              },
            },
          },
        },
        murabaha: {
          label: 'Murabaha (venda custo + margem)',
          steps: {
            m1: {
              title: 'O comprador pede ao banco que compre o carro',
              explain: 'Em vez de pedir dinheiro, o comprador pede ao banco que adquira um carro específico, fazendo uma promessa ({{wad}}) de comprá-lo depois.',
            },
            m2: {
              title: 'O banco compra e detém o carro',
              explain: 'O banco paga 100.000 ao vendedor e assume a propriedade ({{milkiyyah}}). Antes da revenda, se o carro for danificado ou perdido, o banco assume esse risco ({{daman}}).',
              ruleCard: {
                gloss: 'Propriedade e responsabilidade pelo risco',
                ruling: 'O lucro na venda está ligado a possuir o bem e suportar seu risco.',
              },
              dynamicNote: (i) =>
                i.damage
                  ? 'Dano ativado ANTES da revenda: o banco detém a titularidade no momento e absorve o prejuízo material — não o comprador!'
                  : 'Clique no botão de dano acima para testar quem absorve danos antes da entrega enquanto o banco detém a propriedade.',
            },
            m3: {
              title: 'O banco revende pelo custo mais margem divulgada',
              explain: 'O banco informa seu custo (100.000) e margem de lucro numa venda {{murabaha}}, paga em parcelas. Uma vez acordado, o preço permanece fixo.',
              ruleCard: {
                gloss: 'Venda a custo divulgado mais lucro',
                ruling: 'Permitida quando custo e margem são divulgados e o vendedor possui o bem antes.',
              },
              dynamicNote: (i) => {
                const markup = Number(i.markup ?? 10);
                const total = Math.round(100000 * (1 + markup / 100));
                return `Uma margem de ${markup}% sobre 100.000 fixa o preço de venda em ${total.toLocaleString()}.`;
              },
            },
            m4: {
              title: 'Parcelas e o efeito do atraso',
              explain: 'O comprador paga parcelas fixas. Em caso de atraso, a dívida não pode crescer com juros compostos; muitas normas destinam eventuais multas de atraso à caridade.',
            },
            m5: {
              title: 'O debate franco: forma vs. substância',
              explain: 'Defensores apontam para a propriedade real do bem e a dívida fixa. Críticos argumentam que certos produtos de varejo imitam um empréstimo na precificação. Ambas as posições existem.',
              ruleCard: {
                gloss: 'Forma versus substância',
                ruling: 'A implementação bancária de varejo é ativamente debatida, embora o contrato clássico seja aceito.',
              },
            },
          },
        },
        mudarabah: {
          label: 'Mudarabah (empreendimento compartilhado)',
          steps: {
            d1: {
              title: 'Capital encontra competência',
              explain: 'Um investidor ({{rabb-al-mal}}) tem 100.000, mas nenhum projeto. Um empreendedor ({{mudarib}}) tem habilidades e plano, mas sem capital. Eles formam parceria.',
            },
            d2: {
              title: 'Acordar proporção de lucro, não valor fixo',
              explain: 'Acordam dividir o lucro em porcentagem, como 60 / 40. Um pagamento fixo garantido ao investidor transformaria a {{mudarabah}} em empréstimo disfarçado.',
              ruleCard: {
                gloss: 'Parceria de partilha de lucros e perdas',
                ruling: 'Permitida quando o lucro é uma fração e a perda de capital recai no investidor salvo negligência.',
              },
            },
            d3: {
              title: 'O empreendimento atua na economia real',
              explain: 'O empreendedor aplica os 100.000 em comércio ou serviços reais. Como o resultado é incerto, ambos assumem risco: dinheiro contra trabalho não remunerado.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Com resultado de ${out}%, o lucro é ${profit.toLocaleString()}: o investidor recebe ${(profit * 0.6).toLocaleString()} (60%), e o empreendedor ${(profit * 0.4).toLocaleString()} (40%).`;
                }
                return `Com resultado de ${out}%, o prejuízo é ${Math.abs(profit).toLocaleString()}: o investidor absorve a perda de capital; o empreendedor perde seu esforço não pago.`;
              },
            },
            d4: {
              title: 'E se os ativos forem perdidos ou danificados?',
              explain: 'Se os bens sofrerem perda acidental ou queda de mercado sem má conduta, o investidor perde capital e o gestor perde tempo e trabalho.',
              dynamicNote: (i) =>
                i.damage
                  ? 'Com dano ativado: perda acidental de bens reduz o capital — suportada pelo investidor — enquanto o empreendedor perde o trabalho não pago (sem negligência).'
                  : 'Ative o botão de dano ou arraste o resultado do negócio para o negativo para ver a absorção assimétrica de perdas.',
            },
            d5: {
              title: 'Liquidação: partilha de lucro ou absorção de perda',
              explain: 'Na liquidação, devolve-se primeiro o capital intacto e depois os lucros são divididos pela proporção. Prejuízos recaem sobre o capital salvo negligência ou violação comprovada.',
              dynamicNote: (i) => {
                const out = Number(i.outcome ?? 20);
                const profit = (100000 * out) / 100;
                if (profit >= 0) {
                  return `Liquidação: investidor recebe ${(100000 + profit * 0.6).toLocaleString()}, empreendedor recebe ${(profit * 0.4).toLocaleString()}.`;
                }
                return `Liquidação: investidor recupera ${Math.max(0, 100000 + profit).toLocaleString()} de 100.000; empreendedor recebe 0.`;
              },
            },
          },
        },
      },
      interaction: {
        scenario: {
          label: 'Contrato',
          options: {
            loan: 'Empréstimo',
            murabaha: 'Murabaha',
            mudarabah: 'Mudarabah',
          },
        },
        rate: { label: 'Juros do empréstimo' },
        markup: { label: 'Margem Murabaha' },
        outcome: { label: 'Resultado do negócio' },
        damage: { label: 'E se a mercadoria sofrer danos antes da entrega?' },
      },
      schoolsDiffer: [
        {
          topic: 'Promessa vinculante de compra é permitida na murabaha bancária?',
          positions: [
            {
              school: 'Maliki (clássica)',
              view: 'Uma promessa ({{wad}}) pode vincular sob certas condições quando despesas foram incorridas com base nela.',
            },
            {
              school: 'Muitos padrões modernos',
              view: 'A {{aaoifi}} e a Academia de Fiqh da OIC permitem promessa vinculante sob condições estritas; outros juristas exigem que permaneça não vinculante.',
            },
          ],
        },
        {
          topic: 'Tawarruq organizado (liquidez via vendas encadeadas)',
          positions: [
            {
              school: 'Academia de Fiqh da OIC e estudiosos críticos',
              view: 'Veem o {{tawarruq}} organizado como reprodução de empréstimo com juros e o desencorajam ou proíbem.',
            },
            {
              school: 'Outros conselhos',
              view: 'Permitem certas estruturas com commodities quando a propriedade é transferida genuinamente entre partes distintas.',
            },
          ],
        },
      ],
      classicalVsModern:
        'Classicamente, a murabaha é uma venda bilateral simples em que o comerciante revela custo e lucro. Bancos islâmicos modernos adaptaram-na a uma estrutura tripartite entre cliente, banco e fornecedor, muitas vezes balizando margens por taxas interbancárias — gerando debate contínuo entre forma e substância.',
      verify: {
        'bank-interest-positions': 'Posições institucionais sobre juros bancários variaram entre países ao longo do tempo, incluindo fatwas egípcias históricas.',
        'murabaha-possession': 'Condições específicas de posse construtiva vs. física na AAOIFI SS 8.',
        'late-payment': 'Regras de destinação de encargos de atraso à caridade segundo a AAOIFI e normas nacionais.',
        'form-vs-substance': 'Alcance das críticas acadêmicas contemporâneas à precificação da murabaha de varejo.',
        'mudarabah-loss': 'Limiar exato de negligência comprovada do mudarib ou quebra contratual.',
      },
      quiz: {
        q1: {
          prompt: 'Numa murabaha bancária, por que o banco precisa possuir o carro antes de revendê-lo?',
          options: {
            a: 'Para vincular o lucro à propriedade real e ao risco de perda',
            b: 'Para evitar registrar o veículo',
            c: 'Porque apenas o comprador pode segurar um veículo',
          },
          explanation: 'O direito clássico de vendas liga o lucro lícito à propriedade do bem e assunção de risco (milkiyyah e daman), distinguindo venda de empréstimo de dinheiro.',
        },
        q2: {
          prompt: 'Numa mudarabah que termina com prejuízo financeiro sem má conduta, quem absorve a perda de capital?',
          options: {
            a: 'O empreendedor (mudarib)',
            b: 'O provedor de capital (rabb al-mal)',
            c: 'Dividido 50/50 independentemente do acordo',
          },
          explanation: 'O provedor de capital absorve a perda financeira, enquanto o empreendedor perde o valor de seu tempo e esforço não pagos.',
        },
        q3: {
          prompt: 'O que acontece com a dívida acordada numa murabaha válida se o comprador atrasar o pagamento?',
          options: {
            a: 'Capitaliza mensalmente para o banco',
            b: 'O preço principal de venda permanece fixo',
            c: 'O banco converte em nova participação acionária',
          },
          explanation: 'Um preço parcelado fixo não pode crescer com o tempo; quando há cobrança dissuasória por atraso, as normas destinam-na à caridade.',
        },
      },
    },
  },
};
