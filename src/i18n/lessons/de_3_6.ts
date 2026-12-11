import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const DE_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: 'Zakat: Nisab-Schwelle und Verteilung',
    oneLine:
      'Zakat ist eine jährliche Pflichtabgabe von 2,5 % auf Nettoersparnisse und Handelsbestände oberhalb eines Freibetrags (Nisab) nach einem vollen Mondjahr (Hawl), verteilt an acht Empfängergruppen.',
    steps: {
      s1: {
        title: 'Eine verbindliche Pflicht, keine bloße Spende',
        explain:
          '{{zakat}} ist eine religiöse Vermögenspflicht im Islam, die ruhende Ersparnisse in Umlauf bringen und Bedürftige stärken soll, statt Reichtum anzuhäufen.',
        ruleCard: {
          gloss: 'Jährliche Pflichtabgabe auf förderfähiges Nettovermögen',
          ruling: 'Verbindlich zu 2,5 % auf Bargeld und Handelsware oberhalb des Nisab nach einem Mondjahr.',
        },
      },
      s2: {
        title: 'Schritt 1: Prüfung der Nisab-Schwelle',
        explain:
          'Nur Nettovermögen oberhalb des {{nisab}} ist abgabepflichtig. Klassisch entspricht er rund 85 g Gold oder 595 g Silber nach Abzug fälliger Schulden.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? 'Gold-Nisab' : 'Silber-Nisab';
          return `Anrechenbares Nettovermögen: $${z.net.toLocaleString()} gegenüber ${stdLabel} (~$${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Über dem Nisab.' : 'Unter dem Nisab — fällige Zakat = 0.'}`;
        },
      },
      s3: {
        title: 'Schritt 2: Ein volles Mondjahr Haltedauer (Hawl)',
        explain:
          'Das Vermögen muss ein ganzes Mondjahr ({{hawl}}) über dem {{nisab}} verbleiben. Selbstgenutzter Wohnraum, Arbeitsgeräte und Agrarerträge unterliegen eigenen Regeln.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return 'Hawl NICHT vollendet: 0 Zakat fällig vor Ablauf eines Mondjahres über dem Nisab.';
          return z.aboveNisab
            ? `Hawl vollendet und Nisab überschritten: 2,5 % fällig = $${z.due.toLocaleString()}.`
            : 'Hawl vollendet, aber Nettovermögen unter Nisab: 0 Zakat fällig.';
        },
      },
      s4: {
        title: 'Schritt 3: 2,5 % fließen in acht Kanäle',
        explain:
          'Bei Fälligkeit fließen die 2,5 % in acht koranische Kategorien: Arme, Bedürftige, Verwalter, zu versöhnende Herzen, Freikauf von Gefangenen, Überschuldete, gemeinnützige/religiöse Zwecke und gestrandete Reisende.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `Verteilung von $${z.due.toLocaleString()} auf die acht Kanäle (~$${Math.round(z.due / 8).toLocaleString()} je Kanal zur Veranschaulichung).`
            : 'Bei diesen Beträgen keine Abgabe fällig — überschreiten Sie den Nisab und aktivieren Sie Hawl für die Verteilung.';
        },
      },
      s5: {
        title: 'Moderne Vermögenswerte: Aktien, Altersvorsorge und Schmuck',
        explain:
          'Heutige Standards wenden 2,5 % auf Bankguthaben und Krypto-Bestände an sowie auf den Marktwert bei Handelsaktien bzw. rund 25–30 % zakatpflichtige Aktiva bei Langfristanlagen.',
      },
    },
    interaction: {
      cash: { label: 'Bargeld & Ersparnisse' },
      goldSilver: { label: 'Gold / Silber' },
      tradeStock: { label: 'Handelsware' },
      debts: { label: 'Fällige Schulden' },
      hawl: { label: '1 Mondjahr (Hawl) gehalten' },
      nisabStd: {
        label: 'Nisab-Maßstab',
        options: { silver: 'Silber (~595 g)', gold: 'Gold (~85 g)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Gold- vs. Silbermaßstab beim Spar-Nisab',
        positions: [
          { school: 'Hanafiten & sozialpolitisch orientierte Gelehrte', view: 'Bevorzugen den niedrigeren Silber-{{nisab}} (~595 g), um mehr Mittel für Bedürftige einzubinden.' },
          { school: 'Viele moderne Fachräte', view: 'Nutzen den Gold-{{nisab}} (~85 g) als verlässlicheren Maßstab realer Leistungsfähigkeit heute.' },
        ],
      },
      {
        topic: 'Regelmäßig getragener persönlicher Gold- und Silberschmuck',
        positions: [
          { school: 'Malikiten, Schafiiten, Hanbaliten', view: 'Stellen gewöhnlich getragenen persönlichen Schmuck von der Zakat frei.' },
          { school: 'Hanafiten', view: 'Beziehen Gold- und Silberschmuck oberhalb des {{nisab}} in die Jahresberechnung ein.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch wurde Zakat über den Bayt al-Mal und lokale Verteilung erhoben. Heute ziehen einige Staaten sie gesetzlich ein (z. B. Saudi-Arabien, Pakistan, Malaysia), während Privatpersonen in den meisten Ländern selbst berechnen und über Hilfswerke zahlen.',
    verify: {
      'nisab-values': 'Exakte Grammwerte (~85 g Gold / ~595 g Silber) und laufende Umrechnung nach Marktpreisen.',
      'debt-deduction': 'Unterschiede der Rechtsschulen beim Abzug langfristiger Verbindlichkeiten gegenüber laufenden Jahresraten.',
      'quran-9-60': 'Genaue Textfassung von Sure al-Tawbah 9:60 zu den acht Empfängergruppen.',
    },
    quiz: {
      q1: {
        prompt: 'Wie hoch ist der reguläre jährliche Zakat-Satz auf Bargeld, Gold/Silber und Handelsware?',
        options: { a: '2,5 %', b: '20 %', c: '10 % auf jedes Arbeitseinkommen' },
        explanation: 'Auf Bargeld und Handelsware oberhalb des Nisab nach einem Mondjahr fallen 2,5 % an (für Agrarprodukte gelten eigene Sätze).',
      },
      q2: {
        prompt: 'Wann wird trotz 4.000 $ Bargeld keine Zakat fällig?',
        options: {
          a: 'Wenn das Nettovermögen unter dem gewählten Nisab liegt oder noch kein volles Mondjahr (Hawl) gehalten wurde',
          b: 'Sobald der Eigentümer in einer Großstadt wohnt',
          c: 'Bargeld unterliegt niemals der Zakat',
        },
        explanation: 'Beide Bedingungen — Überschreiten des Nisab und volle Haltedauer eines Mondjahres — müssen erfüllt sein.',
      },
      q3: {
        prompt: 'Wie viele Empfangskategorien sind für Zakat-Mittel festgelegt?',
        options: {
          a: 'Zwei Kategorien',
          b: 'Acht Kategorien (u. a. Arme, Bedürftige, Überschuldete, gestrandete Reisende)',
          c: 'Unbegrenzte allgemeine Straßenbaubudgets',
        },
        explanation: 'Das klassische Recht bindet die Verwendung der Zakat eng an diese acht Kategorien.',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Waqf: Ewige gemeinnützige Stiftungen',
    oneLine:
      'Ein Waqf legt ein produktives Stammvermögen dauerhaft als Treuhand fest, sodass seine jährlichen Erträge Schulen, Krankenhäuser oder kommunale Dienste über Generationen finanzieren.',
    steps: {
      s1: {
        title: 'Stammvermögen schützen, nur Erträge ausgeben',
        explain:
          'Der {{waqf}} trennt das unveräußerliche Grundvermögen von seinen wiederkehrenden Früchten. Einmal gestiftete Ländereien, Läden oder Gärten dürfen nicht verkauft, vererbt oder beschlagnahmt werden.',
        ruleCard: {
          gloss: 'Dauerhafte gemeinnützige Treuhandstiftung',
          ruling: 'Der Kapitalstamm bleibt geschützt; Nettoerträge speisen den vom Stifter festgelegten Zweck.',
        },
      },
      s2: {
        title: 'Wie klassische Städte öffentliche Dienste finanzierten',
        explain:
          'In historischen islamischen Städten stifteten Kaufleute und Herrscher Basare, Höfe und Bäder, um kostenfreie Krankenhäuser, Armenküchen, Bibliotheken und Hochschulen wie al-Qarawiyyin und al-Azhar zu tragen.',
      },
      s3: {
        title: 'Einmalspende vs. Waqf über 100 Jahre',
        explain:
          'Eine gewöhnliche Spende zehrt den Betrag sofort auf. Ein {{waqf}} schüttet Jahr für Jahr Erträge aus (z. B. 5 % p. a.) und übertrifft nach 20 Jahren die Gesamtwirkung der Einmalspende.',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `Einmalspende im Jahr ${yr}: 100.000 $ einmalig im Jahr 1 ausgegeben; Reststamm = 0 $, Gesamtwirkung = 100.000 $.`;
          }
          return `Waqf im Jahr ${yr}: 100.000 $ Stammvermögen bleiben intakt; bei 5 % p. a. erreicht die Gesamtförderung $${waqfTotal.toLocaleString()}.`;
        },
      },
      s4: {
        title: 'Verwalter (Mutawallis) und Strenge der Stiftungsurkunde',
        explain:
          'Ein Verwalter ({{mutawalli}}) führt die Liegenschaft und deckt zuerst die Instandhaltung, bevor Überschüsse ausgeschüttet werden. Klassische Stiftungsurkunden waren nahezu unabänderlich — ein Schutz gegen Zugriff, aber teils starr.',
      },
      s5: {
        title: 'Waqf vs. moderne Stiftungen und Körperschaften',
        explain:
          'Moderne Stiftungen verfügen über eigene Rechtspersönlichkeit und schichten Portfolios frei um. Heutige Gesetze passen den {{waqf}} über Geld-Waqf und Waqf-Sukuk an, um diese Flexibilität zurückzugewinnen.',
      },
    },
    interaction: {
      years: { label: 'Zeithorizont' },
      model: {
        label: 'Modell',
        options: { waqf: 'Waqf (Stamm geschützt)', donation: 'Einmalspende (sofort verbraucht)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Ist ein Waqf sofort unwiderruflich und ist „Geld-Waqf“ zulässig?',
        positions: [
          { school: 'Abu Hanifa vs. seine Schüler & Mehrheit', view: 'Abu Hanifa sah ihn zunächst als widerruflich bis zum Tod an; Abu Yusuf, al-Schaybani sowie Malikiten, Schafiiten und Hanbaliten hielten ihn für sofort bindend.' },
          { school: 'Osmanische Hanafiten & moderne Gremien vs. frühe Engfassung', view: 'Frühe Werke begrenzten Waqf oft auf Immobilien; osmanische Gerichte und heutige Räte erlauben Geld-Waqf bei Erhalt des Kapitals.' },
        ],
      },
    ],
    classicalVsModern:
      'In der Blütezeit des Osmanischen Reiches trugen Stiftungen einen Großteil von Schulen, Hospitälern und Wasserleitungen unabhängig von Staatssteuern. Im 19.–20. Jahrhundert verstaatlichten viele Länder die Waqfs; heute erleben Geld-Waqf-Fonds eine Neubelebung.',
    verify: {
      'hanafi-irrevocability': 'Einzelheiten der innerhanafitischen Kontroverse zwischen Abu Hanifa und seinen beiden Hauptschülern.',
      'waqf-universities': 'Gründungsdaten und frühe Stiftungsurkunden von al-Qarawiyyin (859) und al-Azhar (970).',
    },
    quiz: {
      q1: {
        prompt: 'Was geschieht mit dem eigentlichen Stammvermögen (z. B. Obstgarten oder Gebäude) eines Waqf?',
        options: {
          a: 'Es bleibt dauerhaft treuhänderisch geschützt, und nur seine Erträge werden ausgegeben',
          b: 'Es wird im ersten Jahr verkauft und verbraucht',
          c: 'Es wird jährlich unter entfernten Verwandten aufgeteilt',
        },
        explanation: 'Der Waqf bindet den Kapitalstamm dauerhaft und schüttet nur wiederkehrende Erträge an den Zweck aus.',
      },
      q2: {
        prompt: 'Welchen Zielkonflikt brachte die Starrheit klassischer Waqf-Urkunden über Jahrhunderte mit sich?',
        options: {
          a: 'Sie schützte Vermögen vor Konfiskation, erschwerte aber Anpassungen an neue städtische Bedürfnisse',
          b: 'Sie verbot den Bau von Schulen',
          c: 'Sie belastete den Stifter mit Zinsen',
        },
        explanation: 'Unabänderlichkeit bot Schutz vor Enteignung, behinderte jedoch gelegentlich wirtschaftliche Umwidmungen.',
      },
      q3: {
        prompt: 'Wer verwaltet einen Waqf und sorgt vor der Ausschüttung für Instandhaltung?',
        options: { a: 'Der Mutawalli (Treuhänder/Verwalter)', b: 'Ein Börsenhändler', c: 'Der Käufer einer Murabaha' },
        explanation: 'Der Mutawalli verwaltet die Vermögenswerte, sichert den Substanzerhalt und zahlt die Überschüsse aus.',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Mirath: Feste Erbquoten (‘Ilm al-Fara’id)',
    oneLine:
      'Das islamische Erbrecht begrenzt die freie Testierfähigkeit zugunsten Nicht-Erben auf ein Drittel und verteilt den Rest nach festen koranischen Bruchteilen auf Ehegatten, Eltern und Kinder.',
    steps: {
      s1: {
        title: 'Schulden und Vermächtnisse gehen den Erben vor',
        explain:
          'Vor der Erbteilung ({{mirath}}) werden Bestattungskosten und Schulden beglichen. Ein Testament ({{wasiyyah}}) darf höchstens ein Drittel (1/3) an Nicht-Erben zuwenden; mehr bedarf der Zustimmung aller Erben.',
        ruleCard: {
          gloss: 'Freiwilliges Vermächtnis bis höchstens ein Drittel',
          ruling: 'Auf 1/3 des Netto-Nachlasses für Nicht-Erben begrenzt; Begünstigung von Erben erfordert Zustimmung.',
        },
      },
      s2: {
        title: 'Ehegatten und Eltern erhalten feste Quoten',
        explain:
          'Ehegatten und Eltern erhalten gesetzliche Bruchteile ({{faraid}}) je nachdem, ob Kinder leben: Ehemann 1/2 (oder 1/4 mit Kindern), Ehefrau 1/4 (oder 1/8) und Mutter 1/3 (oder 1/6).',
      },
      s3: {
        title: 'Kinder und das Verhältnis 2:1',
        explain:
          'Ohne Söhne erhält eine einzelne Tochter 1/2 und zwei oder mehr Töchter zusammen 2/3. Sind Söhne vorhanden, teilen Söhne und Töchter den Rest im Verhältnis 2:1 — klassisch verknüpft mit der männlichen Unterhaltspflicht.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return '‘Awl aktiv: Die Summe der festen Quoten überstieg 100 %, daher wurden alle Anteile proportional gekürzt.';
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return 'Dieser Fall erfordert eine fachkundige Prüfung (Radd, Umariyyatayn, Geschwister/Großeltern oder leere Auswahl).';
          }
          const labels: Record<string, string> = {
            husband: 'Ehemann',
            wife: 'Ehefrau',
            mother: 'Mutter',
            father: 'Vater',
            sons: 'Söhne',
            daughters: 'Töchter',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label}: ${s.fractionLabel} ($${s.amount.toLocaleString()})`)
            .join(' | ');
        },
      },
      s4: {
        title: 'Wenn Quoten 100 % überschreiten: ‘Awl',
        explain:
          'Manchmal übersteigt die Summe fester Erbquoten 100 % — etwa Ehemann (1/4), zwei Töchter (2/3), Mutter (1/6) und Vater (1/6) = 15/12. Über {{awl}} kürzt die Mehrheit alle Quoten anteilig.',
        ruleCard: {
          gloss: 'Proportionale Kürzung bei Quotensumme über 1',
          ruling: 'Sunnitischer Mehrheitskonsens skaliert alle festen Bruchteile anteilig herunter.',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '‘Awl greift! Jeder feste Erbteil wird anteilig gekürzt, sodass die Summe wieder 100 % ergibt.';
          return 'Wählen Sie Ehemann + Mutter + Vater mit Söhnen = 0 und Töchtern = 2, um ‘Awl live zu sehen!';
        },
      },
      s5: {
        title: 'Komplexe Fälle erfordern Fachgelehrte',
        explain:
          'Restbeträge ohne Resterben ({{radd}}), Ehegatte + beide Eltern ohne Kinder (Umariyyatayn) sowie Geschwister oder Großeltern folgen detaillierten Sonderregeln; dieses Werkzeug markiert solche Fälle sauber.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? 'Dieser Fall ist zur rechtlichen Prüfung durch einen Fachgelehrten im Erbrecht markiert.'
            : 'Aktivieren Sie z. B. Ehemann + 1 Tochter (ohne Sohn), um den Radd-Hinweis auszulösen.';
        },
      },
    },
    interaction: {
      estate: { label: 'Netto-Nachlass' },
      wasiyyah: { label: 'Testament (≤ 1/3)' },
      husband: { label: 'Ehemann' },
      wife: { label: 'Ehefrau' },
      mother: { label: 'Mutter' },
      father: { label: 'Vater' },
      sons: { label: 'Söhne' },
      daughters: { label: 'Töchter' },
      outOfScope: { label: 'Geschwister / Großeltern / Sonderfälle' },
    },
    schoolsDiffer: [
      {
        topic: 'Anteilige Kürzung (‘Awl) und Rückführung von Resten (Radd)',
        positions: [
          { school: 'Sunnitische Mehrheit', view: 'Wendet {{awl}} proportional an, wenn Quoten 1 übersteigen, und verteilt {{radd}} auf Pflichtteilsberechtigte (ohne bzw. unter Einschränkungen beim Ehegatten).' },
          { school: 'Überlieferung zu Ibn Abbas & Dschafaritische Schule', view: 'Die dschafaritische Jurisprudenz lehnt {{awl}} ab und zieht Kürzungen von bestimmten Erben (Töchtern, Schwestern) statt von Ehegatten oder Eltern ab.' },
        ],
      },
      {
        topic: '2:1-Verhältnis zwischen Kindern gleichen Grades',
        positions: [
          { school: 'Klassische Begründung', view: 'Verknüpft den doppelten Anteil mit der rechtlichen Unterhaltspflicht ({{nafaqah}}) des Mannes für die Familie, während die Frau ihr Vermögen eigenständig behält.' },
          { school: 'Heutige Debatten', view: 'Rechtsgelehrte und Reformer diskutieren veränderte wirtschaftliche Rollen; viele Staaten behalten die festen Quoten bei oder verweisen auf lebzeitige Schenkungen.' },
        ],
      },
    ],
    classicalVsModern:
      'In den meisten muslimisch geprägten Ländern wenden Familiengerichte selbst bei säkularem Handelsrecht kodifizierte Fassungen der koranischen Erbquoten an und sichern so mindestens zwei Drittel des Nachlasses für nahe Angehörige.',
    verify: {
      'wasiyyah-consent': 'Schulunterschiede zum Zeitpunkt der Zustimmung der Erben bei Vermächtnissen über 1/3.',
      'umariyyatayn-scope': 'Die beiden Umariyyatayn-Fälle (Ehegatte + Vater + Mutter ohne Kinder), in denen die Mutter 1/3 des Rests erhält.',
      'awl-ibn-abbas': 'Historische Berichte zur Ablehnung des ‘Awl durch den Gefährten Ibn Abbas.',
    },
    quiz: {
      q1: {
        prompt: 'Welchen Höchstanteil des Netto-Nachlasses darf ein Testament (Wasiyyah) regulär ohne Zustimmung der Erben an Nicht-Erben vergeben?',
        options: { a: 'Bis zu einem Drittel (1/3)', b: '100 % an jede beliebige Stiftung', c: '0 % — Testamente sind verboten' },
        explanation: 'Testamentarische Zuwendungen sind nach Schuldenabzug auf 1/3 begrenzt, um die festen Familienanteile zu schützen.',
      },
      q2: {
        prompt: 'Welchen Mechanismus nutzt die sunnitische Mehrheit, wenn feste Erbquoten 100 % übersteigen (z. B. Ehemann + 2 Töchter + beide Eltern)?',
        options: {
          a: '‘Awl — alle festen Quoten proportional herunterskalieren',
          b: 'Einen Bankkredit aufnehmen',
          c: 'Alles dem jüngsten Kind geben',
        },
        explanation: '‘Awl erhöht den gemeinsamen Nenner, sodass alle Bruchteile zusammen wieder exakt 100 % ergeben.',
      },
      q3: {
        prompt: 'Was gilt, wenn nur eine Ehefrau und ein einzelner Sohn überleben (ohne Testament oder Schulden)?',
        options: {
          a: 'Die Ehefrau erhält 1/8 und der Sohn die restlichen 7/8 als Resterbe',
          b: 'Die Ehefrau erhält 1/2 und der Sohn 1/2',
          c: 'Der Staat zieht alles ein',
        },
        explanation: 'Bei vorhandenen Nachkommen steht der Ehefrau 1/8 zu, der Sohn erhält den Rest von 7/8.',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Bayt al-Mal: Die historische Staatskasse',
    oneLine:
      'Die klassische islamische Finanztheorie trennte Staatseinnahmen in zweckgebundene Töpfe — und schied armegebundene Zakat-Gelder strikt von Boden-, Zoll- und allgemeinen Steuern.',
    steps: {
      s1: {
        title: 'Öffentliches Treuhandvermögen statt Fürstenkasse',
        explain:
          'Der {{bayt-al-mal}} („Haus des Vermögens“) diente als öffentliche Staatskasse. Rechtsgelehrte betonten, dass die Gelder der Gemeinschaft gehörten und Herrscher sie nicht wie Privatbesitz nutzen durften.',
        ruleCard: {
          gloss: 'Die klassische öffentliche Staatskasse',
          ruling: 'Geführt als treuhänderische Spezialkasse mit getrennten Konten statt als Privatschatulle des Herrschers.',
        },
      },
      s2: {
        title: 'Getrennte Töpfe nach Einnahmequelle',
        explain:
          'Statt eines einzigen großen Haushaltstopfes trennten Gelehrte {{zakat}} (gebunden an acht Gruppen) von allgemeinen Staatseinnahmen wie {{kharaj}}, {{fay}}, {{ushr}} und {{jizya}}.',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Zakat-Kanal: 2,5 % Pflichtabgabe auf vermögende Muslime, strikt gebunden an 8 Zwecke in getrennter Kasse.',
            kharaj: 'Fay’ & Kharaj: Agrarbodensteuern und Staatsland zur Finanzierung von Richtern, Truppen, Bewässerung und Straßen.',
            ushr: '‘Ushr: 5–10 % Ernteabgabe (je nach Bewässerungsart) sowie Handelszölle an den Grenzen.',
            jizya: 'Jizya: Historische gestaffelte Schutzsteuer auf erwachsene arbeitsfähige nicht-muslimische Männer bei Militärbefreiung (Sätze variierten je Epoche).',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: 'Doppelte Kassenbücher (Jarida)',
        explain:
          'Abbasidische Finanzschreiber führten detaillierte Register, die Einnahmen mit Ausgaben abglichen, um Veruntreuung zu erschweren.',
      },
      s4: {
        title: 'Wofür allgemeine Staatseinnahmen ausgegeben wurden',
        explain:
          'Während {{zakat}} Armen und Verschuldeten vorbehalten blieb, zahlten allgemeine Kassen Gehälter von Richtern ({{qadi}}), Lehrern und Soldaten sowie Karawansereien, Brunnen und Brücken.',
      },
      s5: {
        title: 'Klassische Theorie vs. Finanzpraxis der Dynastien',
        explain:
          'In der Realität umgingen spätere Dynastien teils diese Grenzen, etwa durch außerkanonische Marktzölle ({{mukus}}) oder Steuerpacht in Kriegszeiten.',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? 'Moderner Haushaltsblick: Heutige Staaten bündeln Einkommen- und Mehrwertsteuer meist in einem zentralen Staatshaushalt, während der Bayt al-Mal Töpfe trennte.'
            : 'Klassisch zweckgebundener Blick: Getrennte Töpfe verhinderten, dass Zakat für Paläste oder Feldzüge abgezweigt wurde.',
      },
    },
    interaction: {
      channel: {
        label: 'Einnahmekanal prüfen',
        options: {
          zakat: 'Zakat (2,5 %-Abgabe)',
          kharaj: 'Kharaj & Fay’ (Bodenabgaben)',
          ushr: '‘Ushr (Ernteabgabe / Zoll)',
          jizya: 'Jizya (historische Schutzsteuer)',
        },
      },
      viewMode: {
        label: 'Vergleichsperspektive',
        options: { classical: 'Klassisch getrennte Töpfe', modern: 'Moderner Einheitsstaatshaushalt' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Strikte Trennung zwischen Zakat und allgemeinen Kharaj/Fay-Geldern',
        positions: [
          { school: 'Schafiiten & Hanbaliten (z. B. al-Mawardi)', view: 'Forderten getrennte Teilkassen, damit {{zakat}} sich niemals mit allgemeinen Verwaltungsmitteln vermischt.' },
          { school: 'Praktische Verwaltungslehre (Siyasah)', view: 'Erlaubte teils vorübergehende interne Überbrückungen bei Notständen gegen Rückerstattung — ein umstrittener Punkt.' },
        ],
      },
    ],
    classicalVsModern:
      'Der Bayt al-Mal vereinte Sozialfürsorge, Infrastrukturfinanzierung und zweckgebundene religiöse Töpfe. Moderne Staaten bündeln Steuern und Staatsanleihen in zentralen Finanzministerien, zuweilen neben eigenständigen Zakat-Behörden.',
    verify: {
      'jizya-variation': 'Historische Sätze und regionale Ausnahmen der Jizya in umayyadischer, abbasidischer und osmanischer Zeit.',
    },
    quiz: {
      q1: {
        prompt: 'Warum trennten Rechtsgelehrte im Bayt al-Mal Zakat von Kharaj?',
        options: {
          a: 'Weil Zakat rechtlich auf acht Zwecke beschränkt ist und nicht für Paläste verwendet werden darf',
          b: 'Weil Zakat nur in Salz gezahlt wurde',
          c: 'Damit Herrscher Zakat frei für Luxusbauten ausgeben konnten',
        },
        explanation: 'Strikte Zweckbindung verhinderte die Umleitung von Armengeldern in allgemeine Hof- oder Militärausgaben.',
      },
      q2: {
        prompt: 'Was war der Kharaj in historischen Steuersystemen?',
        options: {
          a: 'Eine Grundsteuer auf landwirtschaftlich genutzten Boden',
          b: 'Eine Verzugsgebühr bei Automieten',
          c: 'Ein Bußgeld für irreführende Werbung',
        },
        explanation: 'Kharaj war eine zentrale Bodenabgabe zur Finanzierung öffentlicher Dienste.',
      },
      q3: {
        prompt: 'Warum kritisierten Rechtsgelehrte sogenannte „Mukus“?',
        options: {
          a: 'Als willkürliche, nicht-kanonische Marktzölle, die Händler und Arme belasteten',
          b: 'Als geeichte Messinggewichte',
          c: 'Als kostenlose Herbergen für Reisende',
        },
        explanation: 'Mukus wurden von Gelehrten als außerkanonische Sonderabgaben angeprangert.',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: 'Sukuk vs. klassische Anleihe',
    oneLine:
      'Sukuk verbriefen dem Grundsatz nach anteiliges Eigentum an einem realen Vermögenswert und dessen Erträgen, während Anleihen reine verzinsliche Schuldtitel sind.',
    steps: {
      s1: {
        title: 'Warum Anleihen gegen das Riba-Verbot verstoßen',
        explain:
          'Eine herkömmliche Anleihe ist ein handelbares Darlehen: Anleger verleihen Geld gegen feste oder variable Zinsen bis zur Fälligkeit — was nach Mehrheitsmeinung unter {{riba}} fällt.',
        ruleCard: {
          gloss: 'Zertifikate über anteiliges Vermögenseigentum',
          ruling: 'Zulässig, wenn sie auf Eigentum oder Nutzungsrechten an realen Gütern statt reinem Gelddarlehen beruhen.',
        },
      },
      s2: {
        title: 'Eigentumsanteile statt bloßer Schuldscheine',
        explain:
          '{{sukuk}} (Singular: {{sakk}}) werden über eine Zweckgesellschaft (SPV) begeben, die einen Sachwert erwirbt oder mietet. Jeder Anteilschein repräsentiert einen ungeteilten Bruchteil an diesem Gut.',
      },
      s3: {
        title: 'Wie Erträge an Investoren fließen',
        explain:
          'Bei einem {{sukuk}} al-{{ijara}} mietet der Emittent das Gut zurück und zahlt Pacht an die SPV, die sie statt Darlehenszinsen an die Zertifikatsinhaber auskehrt.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `Konventionelle Anleihe bei -${drop}% Ertragsschock: Emittent schuldet weiter 100 % Kupon und Nennwert unabhängig vom Objekt.`;
          }
          if (inst === 'sukuk-based') {
            return `Kreditbasierter („asset-based“) Sukuk bei -${drop}%: Eine Rückkaufzusage zum Nennwert lässt die Zahlung praktisch wie eine Anleihe wirken.`;
          }
          return `Echter sachwertgedeckter („asset-backed“) Sukuk bei -${drop}%: Anlegerertrag sinkt auf ${payout} % im Gleichklang mit dem realen Objekt.`;
        },
      },
      s4: {
        title: 'Was passiert bei sinkenden Erträgen?',
        explain:
          'Testen Sie den Schock-Regler: Bei einem echten sachwertgedeckten {{sukuk}} teilen Anleger Chancen und Risiken. Bei einer Anleihe bleibt der Anspruch starr fixiert.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return 'Kein Ertragsschock (0 %). Bewegen Sie den Regler, um die Verlustteilung zu testen.';
          return inst === 'bond'
            ? `Schock -${drop}%: Anleihegläubiger verlangen volle Kupons; der Emittent trägt allein das Risiko bis zur Insolvenz.`
            : inst === 'sukuk-based'
            ? `Schock -${drop}%: Rückkaufzusagen schützen Anleger zum Nennwert — genau deshalb in der Fachwelt umstritten.`
            : `Schock -${drop}%: Inhaber sachwertgedeckter Sukuk tragen anteilige Einbußen und besitzen realen Zugriff auf den Vermögenswert.`;
        },
      },
      s5: {
        title: 'Regeln für den Sekundärmarkthandel',
        explain:
          'Nach herrschenden Standards dürfen {{sukuk}}, die Sachwerte oder Beteiligungen verbriefen, frei zum Marktpreis gehandelt werden. Reine Schuld-{{sukuk}} (wie reine {{murabaha}}-Forderungen) sind meist nur zum Nennwert übertragbar.',
      },
      s6: {
        title: 'Die Debatte „Asset-Backed“ vs. „Asset-Based“',
        explain:
          'Kritiker bemängeln, dass viele reale {{sukuk}} Rückkaufzusagen zum Nennwert nutzen und Anleihen ähneln. 2008 kritisierte Taqi Usmani öffentlich solche Kapitalgarantien.',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? 'Sie sehen eine Asset-Based-Struktur: Der Anleger stützt sich eher auf die Bonität des Emittenten als auf echten Zugriff auf das Gut.'
            : 'Wechseln Sie auf „Asset-Based Sukuk“, um zu sehen, wie eine Rückkaufgarantie die Grenze zur Anleihe verwischt.',
      },
    },
    interaction: {
      instrument: {
        label: 'Instrumentenstruktur',
        options: {
          'sukuk-backed': 'Asset-Backed Sukuk',
          'sukuk-based': 'Asset-Based Sukuk',
          bond: 'Konventionelle Anleihe',
        },
      },
      cashFlowDrop: { label: 'Ertragsrückgang des Objekts' },
    },
    schoolsDiffer: [
      {
        topic: 'Zulässigkeit von Rückkaufzusagen zum Nennwert bei Sukuk',
        positions: [
          { school: 'AAOIFI-Richtlinie 2008 (nach Taqi Usmanis Kritik)', view: 'Untersagte garantierte Rückkäufe zum Nennwert bei Mudarabah-/Musharakah-Sukuk und verlangte Abwicklung zum Markt- oder Nettowert.' },
          { school: 'Frühere Praxis & einige nationale Räte', view: 'Akzeptierten fixe Rückkaufzusagen bei bestimmten {{ijara}}-Strukturen für anleiheähnliche Planbarkeit.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassische Kaufleute nutzten papierne Sakk-Anweisungen im Zahlungsverkehr; moderne Sukuk seit den 1990er/2000er Jahren adaptieren Treuhand- und SPV-Recht für Staats- und Unternehmensfinanzierung — bis hin zu Rechtsfällen wie Nakheel oder Dana Gas.',
    verify: {
      'aaoifi-ss17': 'Genaue Nummerierung und aktueller Überarbeitungsstand von AAOIFI-Standard Nr. 17 zu Investment-Sukuk.',
      'usmani-2008': 'Taqi Usmanis Schätzung von 2008 zum Anteil der damals nicht risikoteilenden Sukuk am Markt.',
      'sukuk-disputes': 'Gerichtliche Details der Restrukturierungsfälle Nakheel (2009), East Cameron und Dana Gas (2017–2018).',
    },
    quiz: {
      q1: {
        prompt: 'Was verbrieft ein klassisches sachwertgedecktes (asset-backed) Sukuk-Zertifikat?',
        options: {
          a: 'Einen ungeteilten Anteil an Eigentum oder Nutzungsrecht eines realen Vermögenswerts',
          b: 'Ein reines verzinstes Gelddarlehen',
          c: 'Ein Los für Staatsauktionen',
        },
        explanation: 'Sukuk knüpfen Anlegeransprüche an reales Eigentum oder Pachtrechte an einem konkreten Gut.',
      },
      q2: {
        prompt: 'Warum kritisierte Taqi Usmani 2008 zahlreiche am Markt gehandelte Sukuk?',
        options: {
          a: 'Weil verbindliche Rückkaufzusagen zum Nennwert faktisch das Kapital wie bei Anleihen garantierten',
          b: 'Weil Sukuk niemals für Immobilien genutzt werden dürfen',
          c: 'Weil Papierzertifikate im hanafitischen Recht verboten seien',
        },
        explanation: 'Eine Nennwertgarantie in Beteiligungs-Sukuk höhlte das Prinzip der Risikoteilung aus.',
      },
      q3: {
        prompt: 'Welche Sukuk dürfen am Sekundärmarkt grundsätzlich nicht über oder unter dem Nennwert gehandelt werden?',
        options: {
          a: 'Sukuk, die ausschließlich reine Geldforderungen verbriefen (z. B. reine Murabaha-Forderungen)',
          b: 'Ijara-Sukuk auf reale Gebäude oder Maschinen',
          c: 'Beteiligungs-Sukuk an Fabriken',
        },
        explanation: 'Der Handel reiner Schuldtitel mit Abschlag oder Aufschlag unterliegt strengen Schuldenhandelsverboten.',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Takaful: Gegenseitige Risikoteilung',
    oneLine:
      'Takaful ersetzt den kommerziellen Kauf von Risiko durch einen gemeinsamen Solidaritätsfonds aus Beitragsschenkungen (Tabarru’), dessen Überschüsse den Teilnehmern statt Aktionären gehören.',
    steps: {
      s1: {
        title: 'Warum Gelehrte herkömmliche Versicherungen hinterfragten',
        explain:
          'Viele Rechtsgelehrte sehen in gewerblichen Policen {{gharar}} (Auszahlung hängt vom ungewissen Schadensfall ab) und {{maysir}} (ein Versicherer gewinnt bei Schadenfreiheit).',
        ruleCard: {
          gloss: 'Genossenschaftliche gegenseitige Absicherung',
          ruling: 'Von Mehrheitsräten über Tabarru’-Fonds und klares Verwaltermandat gebilligt.',
        },
      },
      s2: {
        title: 'Beiträge fließen als Tabarru’ (Solidarspende)',
        explain:
          'Beim {{takaful}} zahlen Mitglieder ihre Beiträge als {{tabarru}} in einen gemeinsamen Risikopool ein, der den Teilnehmern gemeinschaftlich gehört.',
      },
      s3: {
        title: 'Ein Betreiber verwaltet gegen klare Gebühr (Wakala)',
        explain:
          'Ein Verwalter betreut Zeichnung und Schadenregulierung im Rahmen eines Geschäftsbesorgungsvertrags ({{wakala}}) gegen feste Gebühr — oder eine {{mudarabah}}-Erfolgsbeteiligung — ohne Eigentümer des Pools zu sein.',
      },
      s4: {
        title: 'Wohin fließt der Überschuss in schadenarmen Jahren?',
        explain:
          'Senken Sie die Schadenquote: Im {{takaful}} verbleibt der Überschuss im Teilnehmerpool oder fließt an die Mitglieder zurück; in der klassischen Versicherung wird er Aktionärsgewinn.',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `Schäden (${claims} %) übersteigen Nettoprämien: Der Versicherer greift auf Eigenkapital der Aktionäre zurück.`
              : `Schäden (${claims} %) erschöpfen den Pool: Der Betreiber gewährt ein zinsloses Darlehen (Qard Hasan) über ${deficit} %, rückzahlbar aus künftigen Überschüssen.`;
          }
          return isConv
            ? `Klassisches Modell bei ${claims} % Schäden: ${surplus} % Überschuss werden zu gewerblichem Aktionärsgewinn.`
            : `Takaful-Modell bei ${claims} % Schäden: ${fee} % Wakala-Gebühr; ${surplus} % Überschuss bleiben im Risikopool / bei den Teilnehmern.`;
        },
      },
      s5: {
        title: 'Was passiert bei höheren Schäden als im Pool?',
        explain:
          'Erhöhen Sie die Schäden auf 90 %+: Reicht der Pool nicht aus, stellt der Betreiber in der Regel ein zinsfreies Überbrückungsdarlehen ({{qard}}) bereit, das später aus Poolüberschüssen zurückgezahlt wird.',
      },
      s6: {
        title: 'Nicht alle Gelehrten lehnen klassische Versicherungen ab',
        explain:
          'Während OIC und {{aaoifi}} {{takaful}} vorziehen, befand eine Minderheit — darunter Mustafa al-Zarqa — regulierte Versicherungen als zulässige soziale Kooperation.',
      },
    },
    interaction: {
      model: {
        label: 'Versicherungsmodell',
        options: { takaful: 'Takaful (Gegenseitigkeitspool)', conventional: 'Klassischer Versicherer' },
      },
      claimRate: { label: 'Jährlich gezogene Schäden' },
    },
    schoolsDiffer: [
      {
        topic: 'Zulässigkeit klassischer gewerblicher Versicherungen vs. Takaful',
        positions: [
          { school: 'OIC Fiqh Academy & AAOIFI-Mehrheit', view: 'Lehnen gewerbliche Policen wegen {{gharar}}, {{maysir}} und verzinster Reserven ab und fördern {{takaful}}.' },
          { school: 'Minderheitsjuristen (z. B. Mustafa al-Zarqa)', view: 'Halten moderne statistische Versicherungen für eine geordnete soziale Gefahrengemeinschaft statt Glücksspiel.' },
        ],
      },
    ],
    classicalVsModern:
      'Vormoderne Gesellschaften kannten Solidargemeinschaften (‘Aqila) und Zünfte. Modernes Takaful entstand ab 1979 im Sudan und 1984 in Malaysia und unterliegt heute internationalen Standards von AAOIFI und IFSB.',
    verify: {
      'takaful-models': 'Verteilung von Wakala-, Mudarabah- und Hybridmodellen in Malaysia, am Golf und im Sudan.',
      'conventional-minority': 'Stellungnahmen von Gelehrten wie Mustafa al-Zarqa und der ägyptischen Dar al-Ifta zu regulierten Versicherungen.',
    },
    quiz: {
      q1: {
        prompt: 'Als was zahlen Teilnehmer im Takaful ihre Beiträge in den gemeinsamen Fonds ein?',
        options: {
          a: 'Als Tabarru’ (Solidarspende / gegenseitige Zusage) in einen gemeinsamen Teilnehmerpool',
          b: 'Als fest verzinstes Darlehen an den Versicherer',
          c: 'Als Aktienkauf am Betreiber',
        },
        explanation: 'Durch Tabarru’ wird der entgeltliche Austausch von Unsicherheit (Gharar) aus dem Vertrag gelöst.',
      },
      q2: {
        prompt: 'Wem gehört im reinen Wakala-Takaful der technische Überschuss nach Schäden und Gebühren?',
        options: { a: 'Dem Teilnehmerpool bzw. den Versicherten', b: 'Persönlich der Aufsichtsbehörde', c: 'Allein der Depotbank' },
        explanation: 'Der Überschuss verbleibt bei den Teilnehmern und wird nicht als Aktionärsgewinn entnommen.',
      },
      q3: {
        prompt: 'Wie deckt ein Takaful-Betreiber vorübergehende Defizite in extremen Schadenjahren?',
        options: {
          a: 'Über ein zinsloses Darlehen (Qard Hasan), das aus künftigen Überschüssen getilgt wird',
          b: 'Durch Zinseszins-Nachforderungen von Versicherten',
          c: 'Durch Streichung aller eingereichten Schäden',
        },
        explanation: 'AAOIFI-Standards sehen hierfür eine zinsfreie Qard-Hasan-Fazilität vor.',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: 'Aufbau & Governance einer islamischen Bank',
    oneLine:
      'Eine islamische Bank trennt abgesicherte Girokonten von risikoteilenden Anlagekonten, prüft Geschäfte über ein Scharia-Aufsichtsgremium und reinigt unzulässige Erträge durch Spenden.',
    steps: {
      s1: {
        title: 'Aufsicht steht über dem operativen Management',
        explain:
          'Jede lizenzierte islamische Bank beruft ein unabhängiges Scharia-Aufsichtsgremium (SSB) — meist 3–5 Gelehrte — zur Vertragsfreigabe und jährlichen Prüfung.',
        ruleCard: {
          gloss: 'Unabhängiger Scharia-Prüfungsrat',
          ruling: 'Notwendige Instanz zur Vorab-Genehmigung von Produkten und Nachprüfung ihrer Umsetzung.',
        },
      },
      s2: {
        title: 'Zwei Prüftore vor jeder Mittelanlage',
        explain:
          'Mittel durchlaufen ein zweistufiges Screening: erst Ausschluss unzulässiger Branchen (Alkohol, Glücksspiel, Waffen, Zinskredite), danach Verschuldungsgrenzen bei Aktien.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'AAOIFI-Regelwerk: Verzinsliche Schulden ≤ 30 % der Marktkapitalisierung; verbleibende Nebeneinkünfte (< 5 %) müssen wohltätig abgeführt werden.'
            : 'Aktivieren Sie das „AAOIFI-Overlay“, um die gängigen quantitativen Schwellenwerte islamischer Aktienindizes zu sehen.',
      },
      s3: {
        title: 'Zwei grundverschiedene Einlagen-Tresore',
        explain:
          'Girokonten liegen im {{qard}}-Tresor (100 % Kapitalgarantie, 0 % Rendite). Anlagekonten fließen in den {{mudarabah}}-Tresor: Gewinne werden geteilt, das Kapital trägt theoretisch Verlustrisiko.',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'Das SSB prüft Vertragsentwürfe vor Markteinführung und testiert den jährlichen Compliance-Bericht.',
            screening: 'Das Prüftor blockiert ausgeschlossene Branchen und überschuldete Titel vor jeder Investition.',
            deposits: 'Girokonto = Qard (Kapital garantiert, 0 % Zins). Anlagekonto = Mudarabah (Gewinnbeteiligung, Verlustrisiko).',
            audit: 'Vertauscht eine Filiale die Vertragsschritte (Verkauf vor Eigentumserwerb), fließt der Gewinn über die Reinigungsschleuse in gemeinnützige Zwecke.',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: 'Jährliche Scharia-Prüfung & Ertragsreinigung',
        explain:
          'Stellt die jährliche Prüfung einen Ablauffehler oder Nebenzinsertrag fest, wird der entsprechende Betrag in einen gemeinnützigen Reinigungsfonds abgeführt — niemals an Aktionäre.',
      },
      s5: {
        title: 'Unterschiedliche Aufsichtsmodelle weltweit',
        explain:
          '{{aaoifi}} (Bahrain) und {{ifsb}} (Malaysia) setzen globale Leitlinien, doch die Praxis variiert: ein zentraler Rat bei der Notenbank in Malaysia gegenüber bankeigenen Gremien am Golf oder in Großbritannien.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'AAOIFI-Governance-Standards fordern unabhängige SSB-Mitglieder, interne Scharia-Revision und volle Offenlegung.'
            : 'Kritiker verweisen auf potenzielle Interessenkonflikte, wenn Banken ihr eigenes SSB vergüten — und fordern zentrale Aufsichtsräte.',
      },
    },
    interaction: {
      department: {
        label: 'Bereich prüfen',
        options: {
          ssb: 'Scharia-Aufsicht (SSB)',
          screening: 'Screening-Tor',
          deposits: 'Beide Einlagen-Tresore',
          audit: 'Reinigungsschleuse',
        },
      },
      aaoifiOverlay: {
        label: 'AAOIFI-Regelwerk',
        options: { off: 'Standardansicht', on: 'AAOIFI-Schwellenwerte' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Aktien-Screening gemischter Konzerne (30 % Schulden- / < 5 % Ertragsgrenze)',
        positions: [
          { school: 'AAOIFI & große Indizes (S&P / Dow Jones / FTSE Sharia)', view: 'Erlauben Investments unterhalb von ca. 30–33 % Zinsverschuldung bei Pflicht zur Abführung unreiner Nebenerträge (< 5 %).' },
          { school: 'Strikte Puristen', view: 'Halten den Erwerb von Anteilen an Unternehmen für unzulässig, sobald diese überhaupt Zinsen zahlen oder vereinnahmen.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassische Händler kannten weder Zentralbanken noch Teilreservebanken. Moderne islamische Banken entstanden ab den 1960er/1970er Jahren (Mit Ghamr, Dubai Islamic Bank) innerhalb staatlicher Bankenaufsichten.',
    verify: {
      'ssb-mandate': 'Gesetzliche Vorgaben und Gremiengrößen für SSBs in Bahrain, den VAE, Malaysia und Großbritannien.',
      'aaoifi-ratios': 'Exakte AAOIFI-Schwellenwerte (30 % verzinsliche Schulden / < 5 % unzulässige Erträge) und Indexvarianten.',
      'jurisdiction-variation': 'Zentralisiertes Sharia Advisory Council in Malaysia gegenüber dezentralen Bankräten.',
    },
    quiz: {
      q1: {
        prompt: 'Was geschieht laut Governance-Regeln, wenn eine Prüfung Gewinn aus einem fehlerhaft gereihten Vertrag aufdeckt?',
        options: {
          a: 'Der unzulässige Gewinn wird in einen gemeinnützigen Reinigungsfonds geleitet und nicht ausgeschüttet',
          b: 'Der Gewinn wird als Bonus verdoppelt',
          c: 'Kunden zahlen eine Zinseszinsstrafe',
        },
        explanation: 'Durch Reinigung (Purification) werden nicht-konforme Erträge aus dem ausschüttungsfähigen Bankgewinn entfernt.',
      },
      q2: {
        prompt: 'Wie unterscheiden sich Girokonten von Mudarabah-Anlagekonten in einer islamischen Bank?',
        options: {
          a: 'Girokonten nutzen Qard (Kapital garantiert, 0 % Ertrag); Anlagekonten nutzen Mudarabah (Gewinn- und Risikoteilung)',
          b: 'Girokonten zahlen feste Zinseszinsen',
          c: 'Anlagekonten garantieren gesetzlich eine feste Rendite',
        },
        explanation: 'Gleichzeitige Kapital- und Renditegarantie würde aus der Einlage ein verzinstes Darlehen machen.',
      },
      q3: {
        prompt: 'Was ist die Hauptaufgabe der 1991 in Bahrain gegründeten AAOIFI?',
        options: {
          a: 'Erarbeitung von Scharia-, Rechnungslegungs- und Governance-Standards für islamische Finanzinstitute',
          b: 'Prägung von Golddinaren für alle Staaten',
          c: 'Tätigkeit als globaler Strafgerichtshof',
        },
        explanation: 'AAOIFI harmonisiert Vertragswerke, Rechnungslegung und Prüfungsregeln international.',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: 'Umar II. und die Reform der Staatskasse (717–720)',
    oneLine:
      'Historische Chroniken berichten, dass Kalif Umar ibn Abd al-Aziz Enteignungen der Elite rückgängig machte, unrechtmäßige Abgaben auf Konvertiten abschaffte und Zakat-Überschüsse für Schulden, Heiraten und Gefangenenfreikauf einsetzte.',
    steps: {
      s1: {
        title: '717: Rückführung angeeigneter Güter an die Staatskasse',
        explain:
          'Umar ibn Abd al-Aziz (reg. 717–720) begann seine kurze Herrschaft damit, Ländereien und Zuwendungen an die umayyadische Elite zu widerrufen und Eigentümern oder dem {{bayt-al-mal}} zurückzugeben.',
        ruleCard: {
          gloss: 'Wiederherstellung der Integrität des Fiskus',
          ruling: 'Klassische Chroniken würdigen Umar II. für die Begrenzung willkürlicher Bereicherung.',
        },
      },
      s2: {
        title: '718: Abschaffung der Jizya für Konvertiten & Mukus-Zölle',
        explain:
          'Überlieferungen berichten, dass Umar II. die weitere Erhebung der {{jizya}} von nicht-arabischen Konvertiten beendete, irreguläre Marktsteuern ({{mukus}}) abschaffte und Statthaltern privaten Handel untersagte.',
      },
      s3: {
        title: '719: Berichtete Zakat-Überschüsse in Provinzen',
        explain:
          'Frühe Historiker wie Ibn Abd al-Hakam und Ibn Sa‘d überliefern Briefe aus Nordafrika und dem Irak, wonach die {{zakat}}-Kassen dort die unmittelbar sichtbare Armut überstiegen.',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `Quellenkritik (${yr}): Historiker betonen, dass Chroniken moralische Idealbilder statt moderner Statistik wiedergeben; Nachfolger Yazid II. führte ab 720 viele Abgaben wieder ein.`;
          }
          const byYear: Record<number, string> = {
            717: '717: Antrittsreformen — Rückgabe von Elitedomänen an den Fiskus; drastische Kürzung der Hofausgaben.',
            718: '718: Abschaffung von Mukus-Zöllen; Befreiung neuer Muslime von Jizya; Stopp teurer Feldzüge.',
            719: '719: Kassen in Nordafrika und Irak melden Zakat-Überschuss; Umleitung in Schuldentilgung und Heiratsbeihilfen.',
            720: '720: Mittel für Gefangenenfreikauf; eine spätere Überlieferung erzählt vom Ausstreuen von Korn auf Bergen für Vögel (Anekdote).',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720: Schulden, Eheschließungen und Freikauf',
        explain:
          'Chroniken berichten, Umar II. habe angewiesen, redliche Schuldner zu entschulden, jungen Menschen bei der {{nikah}}-Ausstattung zu helfen und Gefangene freizukaufen — alles anerkannte {{zakat}}-Kategorien.',
      },
      s5: {
        title: 'Die Erzählung vom Korn auf den Bergen (Anekdote)',
        explain:
          'Eine bekannte Überlieferung besagt, Umar II. habe Getreide auf Berggipfel streuen lassen, damit kein Vogel hungere. Historiker lesen dies als moralische Anekdote, nicht als Fiskalstatistik.',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? 'Kritische Perspektive: Nach dem frühen Tod Umars II. im Jahr 720 (nach ca. 2,5 Jahren) führten Nachfolger häufig Mukus wieder ein, und später brachen Hungersnöte aus.'
            : 'Chronik-Perspektive: Bewegen Sie den Zeitregler (717–720), um Fiskalsanierung und Sozialausgaben nachzuvollziehen.',
      },
    },
    interaction: {
      year: { label: 'Zeitachse der Herrschaft' },
      viewPerspective: {
        label: 'Historische Linse',
        options: { reforms: 'Überlieferte Reformen', caveats: 'Quellenkritische Einordnung' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Ist Umar II.s Umverteilungsmodell direkt auf moderne Volkswirtschaften übertragbar?',
        positions: [
          { school: 'Klassische islamische Wirtschaftshistoriker', view: 'Betonen Antikorruption, Abbau regressiver {{mukus}}-Zölle und aktive {{zakat}}-Verwaltung als überzeitliche Prinzipien.' },
          { school: 'Moderne Wirtschaftshistoriker', view: 'Verweisen auf den vormodernen Agrarkontext, die hagiographische Erzählform und die schnelle Rücknahme der Reformen nach 720.' },
        ],
      },
    ],
    classicalVsModern:
      'Umar II. regierte ein Agrarreich ohne Zentralbank oder Parlament und stützte Reformen auf direkte Kalifenerlasse, die nach seinem Tod rasch widerrufen wurden.',
    verify: {
      'umar-estates': 'Chronikangaben zur freiwilligen Kürzung von Umar II.s Privateinkünften (oft beziffert von ~40.000 auf ~200 Dinar).',
      'convert-tax': 'Regionale Umsetzung und Widerstand gegen den Erlass zur Jizya-Freistellung der Mawali-Konvertiten.',
      'chronicle-surplus': 'Genauer Wortlaut und Ortsbezug (Basra vs. Nordafrika) bei Ibn Abd al-Hakam und Abu Ubayd.',
      'grain-anecdote': 'Überlieferungskette und späte Bezeugung der Vogel-Korn-Erzählung.',
    },
    quiz: {
      q1: {
        prompt: 'Wie ordnen Historiker den Bericht ein, Umar II. habe Korn für Vögel auf Bergen ausstreuen lassen?',
        options: {
          a: 'Als moralische Überlieferungsanekdote statt als geprüfte Wirtschaftsstatistik',
          b: 'Als landwirtschaftliche Zentralbankstatistik',
          c: 'Als Handelsbedingung einer Murabaha',
        },
        explanation: 'Seriöse Geschichtsschreibung trennt belegbare Fiskalerlasse von erbaulichen Erzählungen.',
      },
      q2: {
        prompt: 'Welchen steuerlichen Missstand gegenüber nicht-arabischen Konvertiten (Mawali) beseitigte Umar II.?',
        options: {
          a: 'Er schaffte die fortgesetzte Erhebung der Jizya nach ihrer Konversion ab',
          b: 'Er befreite Kaufleute von Quittungen',
          c: 'Er erhob Zakat zweimal monatlich',
        },
        explanation: 'Mehrere Statthalter hatten die Kopfsteuer weiter eingezogen; Umar II. stellte Gleichbehandlung her.',
      },
      q3: {
        prompt: 'Wofür wies Umar II. lokale Zakat-Überschüsse nach den Chroniken an?',
        options: {
          a: 'Tilgung privater Schulden, Heiratsbeihilfen und Freikauf von Gefangenen',
          b: 'Prachtbauten in Damaskus',
          c: 'Vergabe von Krediten zu 15 % Jahreszins',
        },
        explanation: 'Entschuldung und Gefangenenfreikauf zählen ausdrücklich zu den koranischen Zakat-Kanälen.',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: 'Handelsrouten des Goldenen Zeitalters & Kreditwesen',
    oneLine:
      'Zwischen dem 8. und 13. Jahrhundert verknüpften muslimische und interreligiöse Kaufmannsnetze Spanien bis China durch schriftliche Zahlungsanweisungen (Sakk, Suftaja), Partnerschaften und Waqf-Infrastruktur.',
    steps: {
      s1: {
        title: 'Handeln ohne schweres Münzgeld im Gepäck',
        explain:
          'Golddinare und Silberdirhams über Meere und Wüsten zu transportieren war riskant. Kaufleute stützten sich auf Geldwechsler ({{sarraf}}) und schriftliche Anweisungen.',
        ruleCard: {
          gloss: 'Schriftliche Zahlungsanweisungen und Wechsel',
          ruling: 'Zulässig, wenn Gebühren Transport- oder Wechselkosten ohne versteckten Darlehenszins decken.',
        },
      },
      s2: {
        title: 'Der Sakk (Wurzel des Wortes „Scheck“)',
        explain:
          'Ein {{sakk}} (Plural: {{sukuk}}) war eine schriftliche Zahlungsanweisung bei Vorlage. Im 11. Jahrhundert beschrieb der Reisende Nasir-i Chusrau Basras Händler, wie sie mit Papierzetteln statt schwerer Münzen zahlten.',
      },
      s3: {
        title: 'Die Suftaja (Fernwechsel über Städte hinweg)',
        explain:
          'Mit einer {{suftaja}} zahlte ein Händler Geld an einem Ort (etwa Kairo) ein und hob es in einer anderen Stadt (Bagdad oder Córdoba) gegen eine Überweisungsgebühr ab.',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return 'Einflussdebatte: Historiker untersuchen Parallelen zwischen islamischem Qirad/Suftaja und europäischer Commenda bzw. Wechseln — zwischen Übernahme und eigenständiger Entwicklung.';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: 'Córdoba & Fès: Die Hochschule al-Qarawiyyin (gegr. 859) sowie durch Waqf finanzierte Hospitäler, Bäder und Bibliotheken.',
              cairo: 'Kairo: al-Azhar (gegr. 970), Bimaristan-Krankenhäuser sowie Qadi- und Mazalim-Gerichte.',
              baghdad: 'Bagdad & Basra: Bayt al-Hikma, doppelte Steuerbücher (Jarida) und Sarraf-Wechselkontore.',
              east: 'Samarkand & Seidenstraße: Durch Waqf unterhaltene Karawansereien (Khans) boten kostenfreie Unterkunft und Schutz.',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: 'Knoten Córdoba / Maghreb: Seehandel über Qirad/Mudarabah zwischen Andalusien und Ägypten.',
            cairo: 'Knoten Kairo: Die Geniza-Funde (10.–13. Jh.) zeigen jüdische und muslimische Kaufleute gemeinsam mit Suftaja und Partnerschaften.',
            baghdad: 'Knoten Bagdad / Basra: Quellen des 10.–11. Jh. belegen Sarraf-Bankiers und Sakk-Anweisungen.',
            east: 'Korridor Samarkand / Kanton: Karawanen und Daus transportierten Seide, Porzellan und Kreditpapiere.',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: 'Multireligiöse Netze in der Kairoer Geniza',
        explain:
          'Dokumente der Kairoer Geniza belegen, wie jüdische, muslimische und christliche Händler quer durch den Mittelmeerraum über gemeinsame {{mudarabah}}-Verträge, Kreditpapiere und Handelsgerichte kooperierten.',
      },
      s5: {
        title: 'Hochschulen und Routen aus Waqf-Stiftungen',
        explain:
          'Wechseln Sie zur Ebene „Waqf & Institutionen“: {{waqf}}-Stiftungen finanzierten Raststätten, Brücken, Hospitäler und große Lehrzentren wie al-Qarawiyyin (859) und al-Azhar (970).',
      },
      s6: {
        title: 'Warum das Wachstum später auseinanderlief',
        explain:
          'Historiker diskutieren Ursachen der späteren Divergenz (13.–17. Jh.): Mongolensturm 1258, atlantische Seerouten nach 1498 sowie starre {{waqf}}-Satzungen und die Auflösung von Gesellschaften beim Tod eines Partners.',
      },
    },
    interaction: {
      hub: {
        label: 'Handelsknoten wählen',
        options: {
          cordoba: 'Córdoba & Fès',
          cairo: 'Kairo (Geniza)',
          baghdad: 'Bagdad & Basra',
          east: 'Samarkand → Fernost',
        },
      },
      layer: {
        label: 'Kartenebene',
        options: {
          instruments: 'Kreditinstrumente',
          institutions: 'Waqf & Institutionen',
          debates: 'Historische Debatten',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Zulässigkeit der Suftaja bei Transportvorteil für den Gläubiger',
        positions: [
          { school: 'Hanbaliten (Ibn Taymiyya) & einige Malikiten', view: 'Erlaubten die {{suftaja}}, wenn beide Seiten von erhöhter Reisesicherheit ohne versteckten Zins profitierten.' },
          { school: 'Frühe Schafiiten & Hanafiten', view: 'Fürchteten ein zinsartiges Zusatzprivileg bei reinen Darlehen und bevorzugten die Ausgestaltung als Devisenwechsel.' },
        ],
      },
    ],
    classicalVsModern:
      'Handelsnetze des Goldenen Zeitalters stützten sich auf persönlichen Ruf, Sakk/Suftaja-Papiere und religiöse Gerichte ohne Kapitalgesellschaften mit beschränkter Haftung; moderne Staaten übernahmen später Gesellschaftsrecht neben islamischer Finanzierung.',
    verify: {
      'sakk-sources': 'Chronikbelege des 9.–11. Jh. zum Sakk-/Sukuk-Verkehr zwischen Irak und Ostasien (u. a. Nasir-i Chusrau).',
      'suftaja-debate': 'Feinunterscheidungen der Rechtsschulen zwischen Darlehensvorteil und Wechselservice bei der Suftaja.',
      'geniza-records': 'Handelsdokumente der Kairoer Geniza (10.–13. Jh.), erschlossen durch S. D. Goitein und Jessica Goldberg.',
      'waqf-dates': 'Gründungsdaten und frühe Stiftungsstrukturen von al-Qarawiyyin (859) und al-Azhar (970).',
      'divergence-theories': 'Forschungsdebatten über Einflüsse auf Europa und Ursachen wirtschaftlicher Divergenz nach 1500.',
    },
    quiz: {
      q1: {
        prompt: 'Wie erleichterte die Suftaja historisch den Fernhandel?',
        options: {
          a: 'Händler zahlten in einer Stadt ein und ließen anderswo auszahlen, ohne schweres Edelmetall mitzuführen',
          b: 'Sie garantierte 20 % Zinseszins auf Goldbarren',
          c: 'Sie befreite Waren von jeder Qualitätskontrolle',
        },
        explanation: 'Suftaja diente als Fernwechsel und verringerte das Raubrisiko auf Handelswegen.',
      },
      q2: {
        prompt: 'Welche sprachliche Verbindung besteht zwischen Zahlungspapieren des Goldenen Zeitalters und modernem Banking?',
        options: {
          a: 'Das arabische Wort Sakk (schriftliche Zahlungsanweisung) gilt als Ursprung des Begriffs „Scheck“',
          b: 'Das Wort Hypothek stammt von Mudarabah',
          c: 'Das Wort Inflation stammt von Waqf',
        },
        explanation: 'Sakk gelangte über den mittelalterlichen Mittelmeerhandel in europäische Handelssprachen.',
      },
      q3: {
        prompt: 'Welche institutionelle Hürde sehen Ökonomen wie Timur Kuran für das Wachstum großer dauerhafter Unternehmen?',
        options: {
          a: 'Partnerschaften endeten beim Tod eines Gesellschafters, und Waqf-Urkunden banden Kapital oft starr fest',
          b: 'Schriftliche Verträge und Buchführung waren verboten',
          c: 'Privateigentum war für Händler illegal',
        },
        explanation: 'Trotz starkem Eigentumsschutz erschwerte die automatische Auflösung bei Todesfall mehrgenerationale Konzernbildung.',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: 'Der Muhtasib: Klassische Marktaufsicht',
    oneLine:
      'Im Rahmen der Hisba kontrollierte der Muhtasib die Basare auf geeichte Gewichte, stoppte Hortung und Lebensmittelfälschung und schützte neben Qadi-Gerichten die öffentliche Sicherheit.',
    steps: {
      s1: {
        title: 'Aktive Straßenkontrolle statt Warten auf Klagen',
        explain:
          'Der {{qadi}} (Richter) wartete regulär auf eine Klage. Der {{muhtasib}} hingegen übte {{hisba}} aus — und inspizierte Märkte proaktiv auf Betrug, Gefahrstoffe und Kartelle.',
        ruleCard: {
          gloss: 'Marktinspektor und Hüter öffentlicher Ordnung',
          ruling: 'Klassisches Verwaltungsamt für Eichwesen, Verbraucherschutz und Wettbewerbsaufsicht.',
        },
      },
      s2: {
        title: 'Eichgewichte und Offenlegung von Mängeln',
        explain:
          '{{hisba}}-Handbücher verlangten gestempelte Eisen- oder Messinggewichte — niemals bröckelnde Steine — und verpflichteten Händler zur Offenlegung verborgener Warenmängel.',
      },
      s3: {
        title: 'Hortung (Ihtikar) und Notfall-Preisobergrenzen',
        explain:
          'Klassische Gelehrte bevorzugten freie Marktpreise, verboten jedoch {{ihtikar}} (spekulatives Zurückhalten von Grundnahrungsmitteln in Notlagen). Juristen wie Ibn Taymiyya erlaubten dem {{muhtasib}} Preisdeckel gegen Kartelle.',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: 'Manipulierte Waage: Der Muhtasib prüft sofort mit geeichten Messinggewichten, beschlagnahmt die falsche Waage und ordnet Erstattung an.',
              q: 'Qadi-Gericht: Entscheidet über strittige Schadensersatzansprüche mit förmlichen Zeugenvernehmungen.',
            },
            hoarding: {
              m: 'Getreidehortung (Ihtikar): In Mangelzeiten ordnet der Muhtasib den Verkauf zum fairen Marktpreis gegen Kostenerstattung an.',
              q: 'Qadi-Gericht: Klärt komplexe Eigentums- oder Vertragsbruchklagen unter Kaufleuten.',
            },
            adulteration: {
              m: 'Gepanschte Milch / falsche Arznei: Unangemeldete Kontrollen, Vernichtung verdorbener Ware und Gewerbeverbot bei Wiederholung.',
              q: 'Qadi-Gericht: Verhandelt formelle Haftungsklagen bei Gesundheitsschäden von Käufern.',
            },
            'unsafe-building': {
              m: 'Baufällige Mauer / blockierte Gasse: Der Muhtasib ordnet sofortige Sicherung oder Räumung öffentlicher Gefahren an.',
              q: 'Qadi-Gericht: Entscheidet über Nachbargrenzen und zivilrechtliche Haftung bei Einsturz.',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: 'Verbraucherschutz, Hygiene und sichere Gassen',
        explain:
          'Testen Sie die Beschwerdefälle: {{hisba}}-Leitfäden umfassten Bäckerhygiene, Fachprüfungen für Apotheker, Abdeckung von Lebensmitteln und Ausbesserung einsturzgefährdeter Mauern.',
      },
      s5: {
        title: 'Wo der Muhtasib endete und Qadi & Mazalim begannen',
        explain:
          'Der {{muhtasib}} ahndete offenkundige, unstrittige Verstöße — keine langwierigen Beweisprozesse oder Übergriffe von Statthaltern. Strittiges gehörte vor den {{qadi}}, Klagen gegen Amtsträger vor {{mazalim}}-Gerichte.',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? 'Qadi-Gericht aktiv: Förmliches Beweisverfahren mit Beweislast beim Kläger und Eid des Beklagten; erzwungene Geständnisse sind unzulässig.'
            : 'Muhtasib-Instanz aktiv: Schnelles, präventives Eingreifen bei offenkundigen Markt- und Sicherheitsverstößen.',
      },
    },
    interaction: {
      complaint: {
        label: 'Marktbeschwerde',
        options: {
          'short-weight': 'Manipulierte Waage',
          hoarding: 'Getreidehortung (Ihtikar)',
          adulteration: 'Gepanschte Lebensmittel',
          'unsafe-building': 'Einsturzgefährdete Mauer',
        },
      },
      forum: {
        label: 'Zuständige Instanz',
        options: { muhtasib: 'Muhtasib (Hisba)', qadi: 'Qadi-Gericht' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Wann dürfen Behörden Preisobergrenzen (Tas’ir) verhängen?',
        positions: [
          { school: 'Schafiiten & klassische Mehrheit', view: 'Lehten Preisvorgaben bei normalem Wettbewerb ab und verwiesen auf die Ablehnung von Preisdiktaten durch den Propheten in Medina.' },
          { school: 'Hanbaliten (Ibn Taymiyya / Ibn al-Qayyim) & malikitische Billigkeit', view: 'Erlaubten oder verpflichteten den {{muhtasib}} zu gerechten Höchstpreisen gegen Monopole und künstliche Verknappung.' },
        ],
      },
    ],
    classicalVsModern:
      'Der Muhtasib bündelte Aufgaben, die heute auf Lebensmittelkontrolle, Eichamt, Kartellbehörde und Gewerbeaufsicht verteilt sind. Moderne Staaten übertragen diese Pflichten spezialisierten Behörden.',
    verify: {
      'hisba-manuals': 'Spezifische Prüfvorschriften mittelalterlicher Handbücher (al-Schayzari, Ibn al-Ukhuwwa, al-Mawardi).',
      'tasir-debate': 'Genaue Abgrenzungen zwischen Hanafiten, Malikiten, Schafiiten und Hanbaliten bei Notfall-Preisregulierungen (Tas’ir).',
    },
    quiz: {
      q1: {
        prompt: 'Wie unterschied sich die Amtsgewalt des Muhtasib von der des Qadi?',
        options: {
          a: 'Der Muhtasib kontrollierte proaktiv offenkundige Marktmissstände, während der Qadi strittige Klagen verhandelte',
          b: 'Der Muhtasib schloss internationale Friedensverträge',
          c: 'Der Qadi wog jeden Morgen das Brot am Marktstand',
        },
        explanation: 'Hisba war proaktive Ordnungspflege bei eindeutigen Verstößen; der Qadi klärte strittige Rechtsfälle.',
      },
      q2: {
        prompt: 'Was bedeutet Ihtikar im klassischen Wirtschaftsrecht?',
        options: {
          a: 'Das spekulative Zurückhalten lebenswichtiger Güter in Krisenzeiten zur künstlichen Preissteigerung',
          b: 'Das Eichen amtlicher Messinggewichte',
          c: 'Das Ausstellen schriftlicher Fernhandelsverträge',
        },
        explanation: 'Ihtikar (Wucherhortung knapper Grundgüter) war verboten und wurde notfalls durch Zwangsverkauf geahndet.',
      },
      q3: {
        prompt: 'Wo reichten Bürger Beschwerden gegen übergriffige Gouverneure oder Steuereintreiber ein?',
        options: { a: 'Mazalim (Beschwerdegerichte)', b: 'Eine örtliche Gewürzzunft', c: 'Eine private Versicherungsbörse' },
        explanation: 'Mazalim-Gerichte prüften Machtmissbrauch staatlicher Amtsträger.',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: 'Vergleichstafel der sieben Rechtsgebiete',
    oneLine:
      'Ein Vergleich klassischer Scharia-Jurisprudenz mit modernem Zivil- und Common Law in sieben Staatsbereichen zeigt strukturelle Eigenheiten — ohne ein weltweit einheitliches „Scharia-Gesetzbuch“.',
    steps: {
      s1: {
        title: 'Es gibt kein universelles Scharia-Gesetzbuch',
        explain:
          'Historisch war die {{sharia}} keine von einem Parlament verabschiedete Verfassung. Unabhängige Rechtsgelehrte formten {{fiqh}}; erst später gab es Teilkodifikationen (wie die osmanische {{majalla}} 1877, Fatawa Alamgiri oder {{aaoifi}}).',
        ruleCard: {
          gloss: 'Regierungshandeln im Rahmen des Rechts',
          ruling: 'Die klassische Lehre balancierte textliche Schranken mit Verwaltungspraxis; ein einziges Weltgesetzbuch existiert nicht.',
        },
      },
      s2: {
        title: 'Kammern 1 & 2: Verfassung und Rechtsmethodik',
        explain:
          'Klassisch (etwa bei al-Mawardi) ruhte Legitimität auf {{bayah}} und Gelehrtenrecht aus {{usul-al-fiqh}} und {{maqasid}}. Moderne Staaten verankern Souveränität in Verfassungen, Parlamenten und Höchstgerichten.',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: 'Klassische Scharia: Herrscher an Gelehrtenrecht gebunden; bedingte Bay‘ah; Siyasah Schar‘iyyah für Verwaltungserlasse.',
              modern: 'Moderner Staat: Geschriebene Verfassung, gewähltes Parlament, richterliche Verfassungskontrolle.',
            },
            methodology: {
              sharia: 'Klassische Scharia: Koran, Sunna, Idschma, Qiyas und Qawa‘id-Maximen („Not bringt Erleichterung“).',
              modern: 'Moderner Staat: Gesetzesauslegung, Parlamentsnovellen sowie Präzedenzrecht (Common Law) oder Kodizes.',
            },
            commercial: {
              sharia: 'Handelsrecht: Verträge frei von Riba, Gharar, Maysir; Partnerschaften (Mudarabah/Musharakah), Salam, Istisna’ und Waqf.',
              modern: 'Handelsrecht: Gesetzliche Vertragsfreiheit, juristische Person, beschränkte Haftung und Zinskredit.',
            },
            criminal: {
              sharia: 'Strafrecht: Hudud (strenge Beweise, bei Zweifel Shubhah ausgesetzt), Qisas/Diyya (Entschädigung oder Vergebung der Familie), Ta‘zir.',
              modern: 'Strafrecht: Staatliche Anklagebehörden; Richter- oder Geschworenenprozesse; Freiheitsstrafe als Hauptstrafe.',
            },
            family: {
              sharia: 'Familienrecht: Ehevertrag (Nikah), exklusives Mahr, Gütertrennung, Nafaqah durch Ehemann, feste Erbquoten (Mirath).',
              modern: 'Familienrecht: Zugewinngemeinschaft/Aufteilung, gerichtlich festgelegter Unterhalt, weite Testierfreiheit.',
            },
            international: {
              sharia: 'Völkerrecht (Siyar, z. B. al-Schaybani): Vertragstreue, Gesandtenimmunität, Schutz von Nichtkombattanten.',
              modern: 'Völkerrecht: UN-Charta, Genfer Konventionen, bilaterale Abkommen und internationale Gerichtshöfe.',
            },
            finance: {
              sharia: 'Finanzen: Sachwertgedeckte Risikoteilung, kein Handel reiner Schulden; regulierte islamische Banken (AAOIFI/IFSB).',
              modern: 'Finanzen: Fiatgeld, Teilreservebanken, Leitzinsen der Zentralbanken, Anleihen und Derivatemärkte.',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: 'Kammern 3 & 7: Handel, Gesellschaften und Finanzen',
        explain:
          'Klassisches {{fiqh}} untersagte {{riba}} und {{gharar}} und baute auf Personalgesellschaften und {{waqf}} statt unsterblichen Kapitalgesellschaften. Moderne Ökonomien beruhen auf Fiatwährung und beschränkter Haftung.',
      },
      s4: {
        title: 'Kammer 4: Strafkategorien und hohe Beweishürden',
        explain:
          'Das klassische Strafrecht schied {{hudud}} (strenge Strafen, die bei jedem Zweifel {{shubhah}} entfallen), {{qisas}}/{{diyya}} (Familienwahl zwischen Sühne, Vergebung oder Vergeltung) und {{tazir}} (Ermessen). Die meisten Staaten wenden Hudud heute nicht an.',
      },
      s5: {
        title: 'Kammer 5: Familienverträge und Gütertrennung',
        explain:
          'Klassisch begründet der {{nikah}}-Vertrag Gütertrennung bei Pflicht zu {{mahr}} und {{nafaqah}} des Mannes sowie festen {{mirath}}-Quoten. Säkulare Systeme nutzen oft Gütergemeinschaft und freie Testamente.',
      },
      s6: {
        title: 'Kammer 6: Völkerrecht (Siyar) und Prozessrecht',
        explain:
          'Klassisches {{siyar}} (al-Schaybani, 8. Jh.) regelte Verträge, Gesandte und Zivilschutz; {{qadi}}-Prozesse legten die Beweislast auf den Kläger, lehnten erzwungene Geständnisse ab und kannten keine Jury.',
      },
      s7: {
        title: 'Rechtsfall in beiden Systemen testen',
        explain:
          'Wählen Sie unten einen Fall (Vertragsstreit, Diebstahl oder Erbfall), um den Ablauf des klassischen {{fiqh}} und moderner Gerichte direkt gegenüberzustellen.',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': 'Vertragsstreit: Der klassische Qadi prüft freie Einigung, klare Sache/Preis (kein Gharar/Riba), Klägerbeweis und Beklagteneid. Moderne Gerichte prüfen Vertragsschluss und Schadensersatz.',
            'theft-case': 'Diebstahlvorwurf: Klassisch setzt Hadd Mindestwert, sichere Verwahrung und Zweifelsfreiheit voraus (Shubhah wie Armut führt zu Ta‘zir/Rückgabe); modernes Recht verfolgt als staatliches Delikt.',
            'inheritance-case': 'Erbfall: Fara’id verteilen zwei Drittel und mehr nach festen Quoten (Wasiyyah ≤ 1/3 an Nicht-Erben). Modernes Zivil-/Common Law folgt weitgehend dem Testament vorbehaltlich Pflichtteilsregeln.',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: 'Rechtskammer wählen',
        options: {
          constitution: '1. Verfassung & Herrschaft',
          methodology: '2. Methodik & Maximen',
          commercial: '3. Handel & Verträge',
          criminal: '4. Straf- & Prozessrecht',
          family: '5. Familie & Erbrecht',
          international: '6. Völkerrecht (Siyar)',
          finance: '7. Finanzen & Geld',
        },
      },
      side: {
        label: 'Vergleichsansicht',
        options: {
          both: 'Nebeneinander',
          sharia: 'Klassische Scharia',
          modern: 'Modernes Zivil-/Common Law',
        },
      },
      casePreset: {
        label: 'Fall-Simulator',
        options: {
          'contract-dispute': 'Fall: Vertragsstreit',
          'theft-case': 'Fall: Diebstahlanklage',
          'inheritance-case': 'Fall: Nachlassteilung',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Umfang herrscherlicher Verordnungsgewalt (Siyasah Shar‘iyyah)',
        positions: [
          { school: 'Al-Mawardi & klassische Verfassungsdenker', view: 'Bewahrten das Deutungsprimat unabhängiger Gelehrter; der Herrscher handelt in den Grenzen der Offenbarung über {{bayah}} und {{mazalim}}.' },
          { school: 'Ibn Taymiyya & Ibn Qayyim (Pragmatische Siyasah)', view: 'Räumten breiteren Ermessensspielraum in Verwaltung, Beweisen und {{tazir}} ein, sofern nachweislich dem Gemeinwohl ({{maslahah}}) gedient wird.' },
          { school: 'Moderne kodifizierte Nationalstaaten', view: 'Konzentrieren Rechtsetzung in Parlamenten oder Dekreten und gießen Teile des {{fiqh}} in einheitliche Staatsgesetze.' },
        ],
      },
    ],
    classicalVsModern:
      'Der tiefste Strukturwandel ist institutionell: Klassisch bildeten unabhängige Rechtsgelehrte das Recht außerhalb von Parlamenten; heute monopolisieren Nationalstaaten Gesetzgebung, Polizei und Strafvollzug.',
    verify: {
      'no-universal-code': 'Reichweite und Daten historischer Teilkodifikationen (Majalla 1877, Fatawa Alamgiri 17. Jh., AAOIFI 1991+, saudi-arabische Kodizes 2022–2023).',
      'majalla-articles': 'Genaue Artikelzahl der osmanischen Majalla (oft als 1.851 Artikel angegeben).',
      'hudud-variation': 'Tatsächliche Anwendung vs. Nichtanwendung klassischer Hudud-Strafen in muslimisch geprägten Staaten heute.',
      'diyya-reference': 'Klassische Bemessungsgrößen der Diyya (z. B. 100 Kamele) und moderne gesetzliche Entsprechungen.',
    },
    quiz: {
      q1: {
        prompt: 'Gibt es ein einziges weltweites „Scharia-Gesetzbuch“, das in allen muslimischen Ländern gilt?',
        options: {
          a: 'Nein — Scharia wirkte als plurale Rechtsgelehrtentradition mit nur teilweisen oder nationalen Kodifikationen',
          b: 'Ja — ein einheitlicher Parlamentskodex regiert seit dem Jahr 700 jedes Land',
          c: 'Ja — AAOIFI erlässt weltweit alle Strafgesetzbücher',
        },
        explanation: 'Es existieren nur historische Teilkodizes (Majalla 1877) und unterschiedliche Landesgesetze.',
      },
      q2: {
        prompt: 'Welche Wirkung hat Shubhah (rechtlicher oder tatsächlicher Zweifel) im klassischen Strafrecht?',
        options: {
          a: 'Jeder Zweifel setzt die Anwendung fester Hudud-Strafen aus',
          b: 'Zweifel verdoppelt automatisch die Haftdauer',
          c: 'Zweifel überträgt Erbschaften an die Staatskasse',
        },
        explanation: 'Klassische Rechtsmaximen wiesen Richter an, Hudud bei Zweifeln fallen zu lassen.',
      },
      q3: {
        prompt: 'Wie behandelte klassisches Recht Tötungsdelikte (Qisas/Diyya) anders als moderne säkulare Strafgesetze?',
        options: {
          a: 'Überwiegend als privates Klagerecht der Opferfamilie (Entschädigung, Vergebung oder Vergeltung) statt reiner Staatsanklage',
          b: 'Ausschließlich über 12-köpfige Laienjurys',
          c: 'Durch Verbot jeglicher finanzieller Entschädigung',
        },
        explanation: 'Qisas und Diyya gaben den Erben des Opfers maßgebliches Mitspracherecht bei Sühne oder Gnade.',
      },
    },
  },

  'm6-2-country-lens': {
    title: 'Länder-Linse: Wie moderne Staaten Systeme mischen',
    oneLine:
      'Heutige Staaten übernehmen klassische Scharia nicht als Ganzes, sondern verorten Familienrecht, Finanzen/Handel und Strafrecht an verschiedenen Punkten zwischen religiöser Kodifikation und säkularem Recht.',
    steps: {
      s1: {
        title: 'Warum pauschale Etiketten („Scharia“ vs. „säkular“) täuschen',
        explain:
          'Ein einzelnes Etikett verdeckt die Spaltung nach Rechtsgebieten. Ein säkularer Staat kann globale {{sukuk}}-Märkte beherbergen; ein anderes Land verbindet europäisches Zivilrecht mit kodifizierten {{fiqh}}-Familiengerichten.',
        ruleCard: {
          gloss: 'Staatliche Anpassung nach Rechtsgebiet',
          ruling: 'Moderne Länder unterscheiden sich stark zwischen Familien-, Finanz- und Strafrecht.',
        },
      },
      s2: {
        title: 'Duale Finanzzentren vs. säkulare Handelsgesetzbücher',
        explain:
          'Malaysia, Bahrain, die VAE und Saudi-Arabien regulieren islamische Banken parallel zu konventionellen Banken, während London einen {{sukuk}}-Hub unter englischem Handelsrecht betreibt.',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: 'Malaysia: Duales System — föderales Zivil-, Handels- und Strafrecht (Common Law) neben bundesstaatlichen Syariah-Familiengerichten und zentralem Scharia-Rat der Bank Negara.',
            'saudi-arabia': 'Saudi-Arabien: Breiter Scharia-Rahmen verbunden mit königlichen Dekreten sowie neuen Kodizes 2022–2023 (Zivilverkehr & Personenstand); großer dualer Bankensektor.',
            egypt: 'Ägypten: Französisch geprägtes Zivil- und Strafgesetzbuch kombiniert mit kodifiziertem muslimischem/christlichem Personenstandsrecht sowie lizenzierten islamischen Banken.',
            turkey: 'Türkei: Seit den 1920er Jahren säkulares Zivil-, Familien- und Strafrecht bei gleichzeitiger Zulassung regulierter „Partizipationsbanken“ auf islamischer Vertragsbasis.',
            'uk-finance': 'Großbritannien: Säkulares Common Law in Straf-, Zivil- und Familienrecht bei steuerlicher Gleichstellung für Sukuk/islamische Banken und freiwilliger religiöser Schlichtung.',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: 'Personenstands- und Familienrecht bleibt am häufigsten erhalten',
        explain:
          'In vielen muslimisch geprägten Staaten (Ägypten, Jordanien, Marokko, Malaysia, Indonesien) folgen Handel und Strafrecht Zivil- oder Common-Law-Mustern, während {{nikah}}, Scheidung und {{mirath}} kodifiziertem religiösem Recht unterliegen.',
      },
      s4: {
        title: 'Im Strafrecht zeigen sich die größten Unterschiede',
        explain:
          'Die Mehrheit muslimisch geprägter Staaten nutzt säkulare Strafgesetzbücher statt klassischer {{hudud}} oder {{qisas}}; nur wenige Länder verankern kodifizierte religiöse Strafnormen.',
      },
      s5: {
        title: 'Der Nationalstaat verlagerte die Quelle des Rechts',
        explain:
          'Vergleichen Sie alle fünf Länderprofile: Ob säkular oder schariabasiert, moderne Staaten kodifizieren durch Parlamente und Ministerien — anders als in der Ära unabhängiger {{madhhab}}-Juristen.',
      },
    },
    interaction: {
      country: {
        label: 'Länderprofil',
        options: {
          malaysia: 'Malaysia (Dualsystem)',
          'saudi-arabia': 'Saudi-Arabien (Scharia + Kodizes)',
          egypt: 'Ägypten (Zivilrecht + Personenstand)',
          turkey: 'Türkei (Säkular + Partizipationsbanken)',
          'uk-finance': 'Großbritannien (Säkular + Islamic-Finance-Hub)',
        },
      },
      focusDomain: {
        label: 'Bereich hervorheben',
        options: {
          all: 'Alle 3 Bereiche',
          finance: 'Fokus Finanzen',
          family: 'Fokus Familie',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Abstimmung zwischen islamischem Finanzwesen und staatlichem Recht',
        positions: [
          { school: 'Zentralisiertes Gesetzesmodell (z. B. Malaysia)', view: 'Errichtet einen zentralen Scharia-Beirat bei der Zentralbank für einheitliche Aufsicht über alle Banken und Gerichte.' },
          { school: 'Marktstandard- / Einzelgremienmodell (Golf & Großbritannien)', view: 'Verlässt sich auf {{aaoifi}} oder institutseigene Scharia-Räte unter lokalem oder englischem Handelsrecht.' },
        ],
      },
    ],
    classicalVsModern:
      'Vor der Moderne teilten unabhängige Gelehrte und staatliche Mazalim-/Siyasah-Gerichte die Rechtsautorität. Im 19.–20. Jahrhundert integrierten Nationalstaaten das Recht in höchst unterschiedliche nationale Gesetzbücher.',
    verify: {
      'uk-malaysia-hubs': 'Britische Steuergesetze für islamische Finanzierung und duale Zuständigkeiten Syariah/Civil in Malaysia.',
      'personal-status-codes': 'Aktuelle Reformen des Personenstands- und Zivilrechts in Ägypten, Marokko und Saudi-Arabien (2022–2024).',
      'criminal-classification': 'Genaue gesetzliche Abgrenzungen zwischen Syariah- und Bundesstrafrecht in Malaysia, Saudi-Arabien, Ägypten und der Türkei.',
    },
    quiz: {
      q1: {
        prompt: 'Welches Rechtsgebiet bleibt in Mischsystemen wie Ägypten oder Malaysia am häufigsten religiös kodifiziert?',
        options: {
          a: 'Familien- und Erbrecht (Ehe, Scheidung, Mirath)',
          b: 'Luftfahrt- und Zollverträge',
          c: 'Straßenverkehrsordnungen',
        },
        explanation: 'Das Personenstandsrecht bleibt meist religiös geprägt, selbst wenn das Handelsrecht europäischen Modellen folgt.',
      },
      q2: {
        prompt: 'Wie gehen säkulare Staaten wie die Türkei oder Großbritannien mit islamischer Finanzwirtschaft um?',
        options: {
          a: 'Sie wahren säkulares Staatsrecht und erlauben zugleich regulierte Partizipationsbanken oder Sukuk im Handelsrecht',
          b: 'Sie ersetzen alle Strafgerichte durch klassische Qadi-Gerichte',
          c: 'Sie verbieten Sukuk gesetzlich',
        },
        explanation: 'Säkulare Rechtsrahmen lassen schariakonforme Verträge im regulierten Finanzsektor zu.',
      },
      q3: {
        prompt: 'Welcher Strukturwandel trennt moderne schariabezogene Staaten am deutlichsten vom klassischen Abbasidenrecht?',
        options: {
          a: 'Parlamente und Zentralstaaten kodifizieren heute Landesgesetze, statt die Rechtsfortbildung freien Gelehrten zu überlassen',
          b: 'Moderne Staaten haben alle geschriebenen Gesetze abgeschafft',
          c: 'Unabhängige Rechtsgelehrte beschließen heute alle Staatshaushalte',
        },
        explanation: 'Staatliche Kodifikation verlagerte die Normsetzung von dezentralen Juristen auf staatliche Institutionen.',
      },
    },
  },
};
