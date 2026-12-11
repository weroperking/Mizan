import type { LessonTranslation } from '../types';

export const DE_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: 'Usul al-Fiqh: Wie Rechtsgelehrte urteilen',
    oneLine:
      'Tritt eine neue Rechtsfrage auf, führen Gelehrte sie durch ein mehrstufiges Sieb aus Grundlagentexten, Konsens, Analogie und schulspezifischen Auslegungswerkzeugen.',
    steps: {
      s1: {
        title: 'Eine neue Frage gelangt ins Sieb',
        explain:
          'Gesellschaften entwickeln ständig neue Verträge und Instrumente. Gelehrte nutzen {{usul-al-fiqh}} — eine systematische Methodenlehre —, um unbekannte Fälle konsistent zu prüfen.',
        ruleCard: {
          gloss: 'Wurzeln und Methodik der Rechtsfindung',
          ruling: 'Liefert geordnete Regeln für den Weg von Quellentexten zu Rechtsgutachten.',
        },
      },
      s2: {
        title: 'Stufe 1: Prüfung des Korans',
        explain:
          'Zuerst prüft der Rechtsgelehrte, ob der {{quran}} ein ausdrückliches Gebot, Verbot oder allgemeines Prinzip enthält — etwa Vertragstreue oder das Verbot von {{riba}}.',
      },
      s3: {
        title: 'Stufe 2: Prüfung der Sunna',
        explain:
          'Danach untersucht er die {{sunnah}} — überlieferte Aussagen und Praxis des Propheten Muhammad —, um zu sehen, wie Prinzipien konkret angewandt wurden.',
      },
      s4: {
        title: 'Stufe 3: Gelehrtenkonsens (Idschma)',
        explain:
          'Regeln die Texte den konkreten Fall nicht eindeutig, prüfen Gelehrte den {{ijma}} — historisch erzielten Konsens anerkannter Gelehrter.',
      },
      s5: {
        title: 'Stufe 4: Analogieschluss (Qiyas)',
        explain:
          'Für wahrhaft neue Fälle nutzen Gelehrte {{qiyas}}: den wirksamen Rechtsgrund (‘illa) einer bestehenden Norm ermitteln und per Analogie übertragen.',
        ruleCard: {
          gloss: 'Analogieschluss anhand gemeinsamen Rechtsgrundes',
          ruling: 'Von den großen sunnitischen Schulen anerkannt; die dschafaritische Methodik betont stärker die Vernunft (‘aql).',
        },
      },
      s6: {
        title: 'Sekundärwerkzeuge mit schulabhängiger Gewichtung',
        explain:
          'Wirkt reine Analogie starr oder schweigt sie, greifen Schulen auf {{istihsan}} (Billigkeit), {{maslahah-mursalah}} (Gemeinwohl), {{urf}} (Gewohnheitsrecht) oder {{sadd-al-dharai}} (Schadensprävention) zurück.',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: 'Frage: „Wie beurteilt ein Jurist ein digitales Wallet?“ — Häufig per Analogie (Qiyas) zu Geldverwahrung/Wakala und Handelsbrauch (‘Urf) eingeordnet.',
            company: 'Frage: „Kann ein Unternehmen eigene Rechtspersönlichkeit haben?“ — Klassisch waren Gesellschaften personengebunden; moderne Gelehrte verknüpfen Haftungsbeschränkung per Maslahah mit Waqf oder Bayt al-Mal.',
            mortgage: 'Frage: „Wie wird Mietkauf-Wohnbaufinanzierung geprüft?“ — Getestet auf Riba/Gharar, Eigentumsübergang und Schutz vor verdeckten Zinskrediten.',
          };
          const sMap: Record<string, string> = {
            hanafi: 'Hanafitische Linse betont Istihsan (Billigkeitsvorrang) und Handelsbrauch (‘Urf).',
            maliki: 'Malikitische Linse gewichtet Maslahah mursalah (Gemeinwohl), Sadd al-dhara’i’ und Praxis von Medina.',
            shafii: 'Schafiitische Linse stützt sich strikt auf disziplinierten Qiyas und explizite Textketten nach al-Risala.',
            hanbali: 'Hanbalitische Linse hebt Hadith-Texte neben breiter Vertragsfreiheit und Maslahah hervor.',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: 'Testfrage',
        options: {
          wallet: 'Ist ein digitales Wallet Geld?',
          company: 'Ist eine Firma eine juristische Person?',
          mortgage: 'Wie wird Mietkauf-Immobilienfinanzierung geprüft?',
        },
      },
      school: {
        label: 'Schul-Perspektive',
        options: { hanafi: 'Hanafitisch', maliki: 'Malikitisch', shafii: 'Schafiitisch', hanbali: 'Hanbalitisch' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Sekundärwerkzeuge jenseits der vier Hauptquellen',
        positions: [
          { school: 'Hanafitisch', view: 'Nutzt {{istihsan}} (fairere Lösung statt starrer Analogie) und gewichtet kaufmännisches {{urf}} stark.' },
          { school: 'Malikitisch', view: 'Betont {{maslahah-mursalah}}, {{sadd-al-dharai}} und {{amal-ahl-al-madina}}.' },
          { school: 'Schafiitisch', view: 'Lehnt subjektives Istihsan ab; bevorzugt strengen {{qiyas}} und {{istishab}} (Vermutung des Fortbestands).' },
          { school: 'Hanbalitisch', view: 'Priorisiert Textüberlieferungen bei weiter Vertragsfreiheit, solange kein Verbot entgegensteht.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassische Rechtsgelehrte durchliefen diese vier Stufen eigenständig und verfassten Rechtsgutachten. Heute beraten Gremien wie die OIC-Fiqh-Akademie und AAOIFI gemeinsam aus Juristen und Ökonomen über moderne Finanz- und Tech-Fragen.',
    verify: {
      'school-tools': 'Feinheiten zwischen einzelnen Gelehrten jeder Schule bei Definition und Grenzen von Istihsan und Maslahah mursalah.',
    },
    quiz: {
      q1: {
        prompt: 'In welcher Grundreihenfolge stehen die vier Hauptquellen im sunnitischen Usul al-Fiqh?',
        options: {
          a: 'Qiyas → Idschma → Sunna → Koran',
          b: 'Koran → Sunna → Idschma → Qiyas',
          c: 'Brauch → Staatsgesetz → Koran → Qiyas',
        },
        explanation: 'Zuerst wird der Koran geprüft, dann Sunna, dann Gelehrtenkonsens (Idschma) und schließlich Analogie (Qiyas).',
      },
      q2: {
        prompt: 'Welches Werkzeug ist besonders mit der hanafitischen Schule verbunden, um einer gerechteren Lösung Vorzug vor starrer Analogie zu geben?',
        options: { a: 'Istihsan', b: 'Sakk', c: 'Hawala' },
        explanation: 'Istihsan erlaubt das Abweichen von einer offenkundigen Analogie zugunsten höherer Billigkeit oder stärkerer Belege.',
      },
      q3: {
        prompt: 'Was bedeutet „maslahah mursalah“?',
        options: {
          a: 'Eine feste Strafnorm im Strafrecht',
          b: 'Öffentliches Interesse ohne unmittelbaren Einzeltext für oder wider',
          c: 'Eine Art landwirtschaftlicher Pachtvertrag',
        },
        explanation: 'Maslahah mursalah bezeichnet das ungebundene Gemeinwohl — besonders stark im malikitischen Recht genutzt.',
      },
    },
  },

  'm0-3-maqasid': {
    title: 'Maqasid al-Schari’a: Fünf Grundgüter',
    oneLine:
      'Klassische Gelehrte wie al-Ghazali und al-Schatibi legten dar, dass Rechtsnormen fünf universelle menschliche Schutzgüter auf drei Dringlichkeitsebenen sichern.',
    steps: {
      s1: {
        title: 'Warum Ziele betrachten, nicht nur Einzelregeln?',
        explain:
          'Al-Ghazali und später al-Schatibi ordneten die {{maqasid}} — die höheren Rechtszwecke — und zeigten, dass Recht menschliches Wohl schützen und Schaden abwehren soll.',
        ruleCard: {
          gloss: 'Höhere Zwecke des Rechts',
          ruling: 'Jede legitime Rechtsnorm zielt auf Nutzen und Schadensabwehr.',
        },
      },
      s2: {
        title: 'Schutz des Glaubens (Din) und des Lebens (Nafs)',
        explain:
          'Die innersten Ringe schützen Gewissensfreiheit (Din) und menschliches Leben (Nafs) — daher bricht Notwendigkeit ({{daruriyyat}}) zur Lebensrettung untergeordnete Regeln.',
      },
      s3: {
        title: 'Schutz des Verstandes (Aql)',
        explain:
          'Der dritte Ring wahrt Vernunft und Urteilskraft (Aql), was Rauschmittelverbote ebenso erklärt wie Förderung von Bildung und Beweisklarheit.',
      },
      s4: {
        title: 'Schutz von Familie (Nasl) und Eigentum (Mal)',
        explain:
          'Die äußeren Ringe schützen Familienlinien (Nasl) durch klare Eheverträge und Eigentumsrechte (Mal) durch Vertragsgerechtigkeit, {{zakat}} sowie Diebstahl- und {{riba}}-Verbote.',
        ruleCard: {
          gloss: 'Fünf unverzichtbare Notwendigkeiten',
          ruling: 'Politiken, die eines der fünf Grundgüter zerstören, widersprechen dem Gesetzeszweck.',
        },
      },
      s5: {
        title: 'Drei Prioritätsstufen und Rechtsmaximen',
        explain:
          'Gelehrte stufen Schutzgüter in Notwendigkeiten ({{daruriyyat}}), Bedürfnisse ({{hajiyyat}}) und Verfeinerungen ({{tahsiniyyat}}). Moderne Denker wie Ibn Aschur ergänzten Gerechtigkeit und Freiheit.',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: 'Notwendigkeiten (Daruriyyat): Überlebensregeln — Tötungsverbot, Grundschutz von Eigentum und Leben.',
            hajiyyat: 'Bedürfnisse (Hajiyyat): Erleichterungen — etwa Salam-Terminkauf oder Reiseerleichterungen.',
            tahsiniyyat: 'Verfeinerungen (Tahsiniyyat): ethische Kultur — Fairness, saubere Märkte, Vermeidung von Verschwendung.',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': 'Riba-Verbot',
            'nikah-contract': 'Ehe- & Abstammungsurkunde',
            'ban-intoxicants': 'Schutz klarer Urteilskraft',
            'emergency-food': 'Verbotene Nahrung in Lebensnot',
          };
          const targetLabels: Record<string, string> = {
            nafs: 'Leben (Nafs)',
            aql: 'Verstand (Aql)',
            nasl: 'Familie (Nasl)',
            mal: 'Vermögen (Mal)',
          };
          const placements = (i.assign ?? {}) as Record<string, string>;
          const feedback = Object.entries(placements).map(([card, target]) => {
            const expected: Record<string, string> = {
              'ban-riba': 'mal',
              'nikah-contract': 'nasl',
              'ban-intoxicants': 'aql',
              'emergency-food': 'nafs',
            };
            const cName = itemLabels[card] ?? card;
            const tName = targetLabels[target] ?? target;
            const eName = targetLabels[expected[card]] ?? expected[card];
            return expected[card] === target
              ? `${cName}: passt zu ${tName}!`
              : `${cName}: auf ${tName} abgelegt (klassisch primär verbunden mit ${eName}).`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' Ziehen Sie eine Regelkarte auf einen Ring zur Zuordnung.'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: 'Prioritätsstufe',
        options: { daruriyyat: 'Notwendigkeiten', hajiyyat: 'Bedürfnisse', tahsiniyyat: 'Verfeinerungen' },
      },
      assign: {
        label: 'Regelkarte einem Ring zuordnen',
        items: {
          'ban-riba': 'Riba-Verbot',
          'nikah-contract': 'Ehe- & Abstammungsschutz',
          'ban-intoxicants': 'Klaren Verstand schützen',
          'emergency-food': 'Notnahrung zum Überleben',
        },
        targets: {
          nafs: 'Leben (Nafs)',
          aql: 'Verstand (Aql)',
          nasl: 'Familie (Nasl)',
          mal: 'Vermögen (Mal)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Erweiterung der Maqasid über die fünf klassischen Grundgüter hinaus',
        positions: [
          { school: 'Klassischer Konsens (al-Ghazali / al-Schatibi)', view: 'Konzentriert auf fünf Kernbereiche (Glaube, Leben, Verstand, Familie, Vermögen) in drei Dringlichkeiten ({{daruriyyat}}, {{hajiyyat}}, {{tahsiniyyat}}).' },
          { school: 'Moderne Maqasid-Gelehrte (z. B. Ibn Aschur)', view: 'Schlagen explizite Oberziele wie soziale Gerechtigkeit, Menschenwürde und Freiheit neben den klassischen fünf vor.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch dienten Maqasid als Auslegungskompass neben Rechtsmaximen wie „Schaden wird beseitigt“. In moderner islamischer Finanz und Bioethik prüfen Gremien damit neuartige Produkte.',
    verify: {
      'modern-maqasid': 'Spezifische Einordnung von Gerechtigkeit und Freiheit bei Ibn Aschur und in heutiger Maqasid-Forschung.',
    },
    quiz: {
      q1: {
        prompt: 'Welche beiden klassischen Gelehrten prägten maßgeblich die fünf Maqasid?',
        options: { a: 'Al-Ghazali und al-Schatibi', b: 'Al-Maqrizi und Disraeli', c: 'Ibn Battuta und Adam Smith' },
        explanation: 'Al-Ghazali (al-Mustasfa) und al-Schatibi (al-Muwafaqat) formulierten die fünf Schutzgüter und drei Stufen.',
      },
      q2: {
        prompt: 'Was gehört NICHT zu den fünf klassischen Grundgütern?',
        options: { a: 'Vermögen (Mal)', b: 'Verstand (Aql)', c: 'Industriemonopol' },
        explanation: 'Die fünf Grundgüter sind Glaube (Din), Leben (Nafs), Verstand (Aql), Familie (Nasl) und Vermögen (Mal).',
      },
      q3: {
        prompt: 'Welche Ebene erlaubt unter der Maxime „Not schafft Erleichterung“ das Durchbrechen einer Nebenregel zur Lebensrettung?',
        options: { a: 'Verfeinerungen (Tahsiniyyat)', b: 'Notwendigkeiten (Daruriyyat)', c: 'Freiwillige Etikette' },
        explanation: 'Lebensschutz steht auf Ebene der Daruriyyat und hat im echten Notfall Vorrang.',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba: Schuldenwachstum vs. geteiltes Risiko',
    oneLine:
      'Klassisches islamisches Recht verbietet garantierten Zuwachs auf Darlehen (Riba) und lenkt Finanzierung in Handel mit realen Gütern oder Risikopartnerschaften.',
    steps: {
      s1: {
        title: 'Was Riba bedeutet',
        explain:
          'Wörtlich „Zuwachs“ oder „Überschuss“ bedeutet {{riba}} vertraglich garantierten Mehrwert auf ein Darlehen oder ungleichen Tausch bestimmter Grundgüter.',
        ruleCard: {
          gloss: 'Verbotener Zuwachs auf Schulden oder ungleichen Tausch',
          ruling: 'Im klassischen Konsens aller großen Rechtsschulen strikt untersagt.',
        },
      },
      s2: {
        title: 'Riba al-Nasi’ah: Aufschlag für Zahlungsaufschub',
        explain:
          '{{riba-al-nasiah}} ist ein Extra-Entgelt allein für den Aufschub der Rückzahlung eines {{qard}}. Ob das Geschäft gewinnt oder scheitert — die Schuld wächst weiter.',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `Schuldenranke: ${amt.toLocaleString()} zu ${rate}% über ${yrs} Jahre wachsen unabhängig vom Geschäftsergebnis auf ${owed.toLocaleString()}.`;
        },
      },
      s3: {
        title: 'Riba al-Fadl: Ungleicher Soforttausch derselben Ware',
        explain:
          '{{riba-al-fadl}} verbietet den ungleichen Soforttausch derselben Grundware (klassisch Gold, Silber, Weizen, Gerste, Datteln, Salz), um verdeckten Wucher zu verhindern.',
      },
      s4: {
        title: 'Warum Gelehrte widersprachen — und die ökonomische Gegensicht',
        explain:
          'Klassische Juristen sahen Geld als Tauschmittel, das ohne Risiko oder Handel kein Geld gebären soll. Konventionelle Ökonomen entgegnen, Zins bepreise Zeitpräferenz und Inflation.',
      },
      s5: {
        title: 'Die Alternative: Gewinn- und Verlustteilung',
        explain:
          'Statt festverzinster Kredite lenkt islamisches Recht Kapital in {{mudarabah}}, {{musharakah}} oder reale Sachkäufe — der Ertrag folgt echten Ergebnissen.',
        ruleCard: {
          gloss: 'Gewinn ist an Risikotragung gebunden',
          ruling: 'Kapitalertrag ist legitim, wenn er mit Eigentum oder Unternehmerrisiko verknüpft ist.',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `Gemeinsames Feld (${out}% Ergebnis): Gesamtgewinn ${pnl.toLocaleString()}. Kapitalgeber erhält ${Math.round((pnl * share) / 100).toLocaleString()} (${share}%); Manager erhält ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}.`;
          }
          return `Gemeinsames Feld (${out}% Ergebnis): Verlust von ${Math.abs(pnl).toLocaleString()} trägt das Kapital; Manager verliert unbezahlte Arbeit.`;
        },
      },
      s6: {
        title: 'Moderne Debatte über Bankzinsen',
        explain:
          'Große Gremien wie die OIC-Fiqh-Akademie werten konventionelle Bankzinsen als {{riba}}. Eine Minderheit moderner Gelehrter (etwa in historischen ägyptischen Fatwas) trennte regulierte Spareinlagen davon ab.',
      },
    },
    interaction: {
      amount: { label: 'Kapitalbetrag' },
      years: { label: 'Jahre' },
      rate: { label: 'Zinssatz' },
      profitShare: { label: 'Gewinnanteil Kapitalgeber' },
      outcome: { label: 'Projektergebnis' },
    },
    schoolsDiffer: [
      {
        topic: 'Übertragung von Riba al-Fadl über die sechs klassischen Güter hinaus',
        positions: [
          { school: 'Hanafitisch & Hanbalitisch', view: 'Übertragen die Regel auf alle nach Maß oder Gewicht gehandelten Güter derselben Gattung.' },
          { school: 'Malikitisch & Schafiitisch', view: 'Binden die Analogie gezielt an Geld (Gold/Silber/Währungen) sowie lagerfähige Grundnahrungsmittel.' },
        ],
      },
      {
        topic: 'Moderne Bankzinsen',
        positions: [
          { school: 'Mehrheitsgremien (OIC Fiqh-Akademie, AAOIFI)', view: 'Behandeln konventionelle verzinste Kredite und Einlagen als {{riba-al-nasiah}}.' },
          { school: 'Minderheiten- / historische Gutachten', view: 'Einige Gelehrte (z. B. bestimmte ägyptische Fatwas zu Sparbriefen) sahen in regulierten Erträgen einen Unterschied zum vorislamischen Wucher.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch untersuchten Juristen Warentausch und Münzdarlehen. Moderne Debatten kreisen um Zentralbank-Fiatgeld, Inflation und regulierte Bankzinsen — die islamische Finanzbranche baut auf dem Zinsverbot auf.',
    verify: {
      'quran-riba-refs': 'Genaue Versangaben (üblich Sure al-Baqarah 2:275-280 und Al Imran 3:130) samt Wortlaut.',
      'bank-interest-debate': 'Historische Chronologie und Reichweite ägyptischer Fatwas zu Bankzinsen.',
    },
    quiz: {
      q1: {
        prompt: 'Was unterscheidet Riba al-Nasi’ah von Riba al-Fadl?',
        options: {
          a: 'Riba al-Nasi’ah ist ein Aufschlag für Schuldaufschub; Riba al-Fadl ist ungleicher Soforttausch derselben Ware',
          b: 'Riba al-Nasi’ah gilt nur für Gold; Riba al-Fadl nur für Papiergeld',
          c: 'Beide Begriffe bedeuten Spenden',
        },
        explanation: 'Nasi’ah betrifft zeitliche Schuldaufschläge, Fadl ungleichen Soforttausch gleichartiger Grundwaren.',
      },
      q2: {
        prompt: 'Erleidet ein Projekt -20% Verlust (ohne Fahrlässigkeit): Was gilt bei Kredit vs. Gewinn-Verlust-Teilung?',
        options: {
          a: 'In beiden Systemen zahlt der Kreditnehmer Kapital plus Zins',
          b: 'Beim Kredit bleiben Kapital und Zins geschuldet; bei Teilung trägt das Kapital den Finanzverlust',
          c: 'Bei Teilung zahlt der Arbeiter eine Strafe an den Investor',
        },
        explanation: 'Ein Kredit garantiert Rückzahlung unabhängig vom Ausgang, Teilung koppelt Ergebnis und Risiko.',
      },
      q3: {
        prompt: 'Wie beurteilen internationale Mehrheitsgremien konventionelle Bankzinsen?',
        options: {
          a: 'Sie billigen sie einstimmig',
          b: 'Die Mehrheit stuft sie als verbotenen Riba ein, wobei Minderheitenansichten existieren',
          c: 'Sie verlangen von jeder Bank 5% Zinsen',
        },
        explanation: 'Gremien wie die OIC-Fiqh-Akademie werten Zinsen als Riba und verweisen auf Minderheitsdebatten.',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Gharar: Ungewissheit in Verträgen',
    oneLine:
      'Islamisches Vertragsrecht erklärt Geschäfte mit übermäßiger Ungewissheit (Gharar) über Gegenstand, Preis oder Lieferung für nichtig, toleriert aber geringfügige Alltagsunschärfe.',
    steps: {
      s1: {
        title: 'Was Gharar bedeutet',
        explain:
          '{{gharar}} bezeichnet übermäßiges Risiko oder Unklarheit in einem Vertrag — etwa ein Gut zu verkaufen, ohne zu wissen, was es ist, ob es existiert oder ob es geliefert werden kann.',
        ruleCard: {
          gloss: 'Übermäßige vertragliche Ungewissheit',
          ruling: 'Schwerer Gharar macht Austauschverträge nichtig; geringer Gharar wird toleriert.',
        },
      },
      s2: {
        title: 'Drei Quellen der Ungewissheit',
        explain:
          'Juristen prüfen vor der Durchsetzung drei Dinge: Ist das Gut bestimmt? Ist der Preis klar? Liegt die Lieferung in der Kontrolle des Verkäufers?',
      },
      s3: {
        title: 'Klassische verbotene Beispiele',
        explain:
          'Lehrbuchbeispiele für schweren {{gharar}} sind „der noch im Meer schwimmende Fisch“, eine unbestimmte künftige Ernte oder ein unbekannter Inhalt in verschlossener Kiste.',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: 'vollständige Angaben',
            subject: 'unbestimmter Kaufgegenstand',
            price: 'unbestimmter Preis',
            delivery: 'unbestimmte Lieferung',
          };
          if (c === 'fish') return 'Verkauf von Fisch im Meer: Existenz und Lieferung unbekannt → Mangelhaft (schwerer Gharar).';
          if (c === 'crop') return 'Verkauf ungeborener Ernte ohne Spezifikation → Mangelhaft (schwerer Gharar).';
          if (c === 'car') return `Autokauf mit ${u === 'none' ? 'vollständiger Spezifikation → Gültig' : `${uLabels[u] ?? u} → Mangelhaft`}.`;
          if (c === 'rental') return 'Feste Monatsmiete mit schwankendem Wasserverbrauch → Toleriert (geringer unvermeidbarer Gharar).';
          return 'Standard-Salam-Terminkauf mit klarer Sorte, Gewicht und Datum → Gültige Ausnahme.';
        },
      },
      s4: {
        title: 'Geringer Gharar wird toleriert',
        explain:
          'Recht bleibt praktikabel: Geringe unvermeidbare Unschärfe (Gharar yasir) — etwa ein Zimmer zu vermieten, ohne jeden Wassertropfen vorab zu messen — wird toleriert.',
        ruleCard: {
          gloss: 'Geringe, unvermeidbare Unschärfe',
          ruling: 'Toleriert, damit Alltagshandel und Mieten reibungslos funktionieren.',
        },
      },
      s5: {
        title: 'Gültige Terminverträge: Salam und Istisna’',
        explain:
          'Noch nicht vorhandene Güter können über {{salam}} (vorausbezahlte Agrargüter) oder {{istisna}} (Auftragsfertigung) wirksam verkauft werden, da exakte Vorgaben Unklarheit beseitigen.',
      },
    },
    interaction: {
      contract: {
        label: 'Vertragsbeispiel',
        options: {
          fish: 'Fisch noch im Meer',
          crop: 'Unbestimmte künftige Ernte',
          car: 'Autokauf (anpassbar)',
          rental: 'Hausmiete + geringer Wasserverbrauch',
          salam: 'Definierter Salam-Terminkauf',
        },
      },
      unknown: {
        label: 'Was ist ungewiss?',
        options: { none: 'Nichts', subject: 'Gegenstand', price: 'Preis', delivery: 'Lieferung' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Abgrenzung zwischen geringem und schwerem Gharar',
        positions: [
          { school: 'Malikitisch', view: 'Lässt Nebenabreden und unentgeltliche Schenkungen (Hibah) eher auch bei gewisser Ungewissheit zu.' },
          { school: 'Schafiitisch & Hanbalitisch', view: 'Wenden strengere formale Maßstäbe für bekannte Ware und klaren Preis bei Vertragsschluss an.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassische Handbücher prüften ungeborene Tiere oder ungewichtetes Getreide. Moderne Juristen wenden den Gharar-Test auf Derivate, Optionen, Versicherungen und digitale Lootboxen an.',
    quiz: {
      q1: {
        prompt: 'Welche drei Punkte müssen klar sein, um übermäßigen Gharar beim Kauf zu vermeiden?',
        options: {
          a: 'Kaufgegenstand, Preis und Lieferfähigkeit',
          b: 'Tintenfarbe, Wochentag und Alter des Käufers',
          c: 'Bankfiliale, Steuernummer und Währungssymbol',
        },
        explanation: 'Juristen prüfen Bestimmtheit der Ware, Klarheit des Preises und Lieferbarkeit.',
      },
      q2: {
        prompt: 'Wie behandelt islamisches Recht geringe, unvermeidliche Unschärfe (etwa Wasserverbrauch in einer Monatsmiete)?',
        options: {
          a: 'Sie macht jeden Mietvertrag nichtig',
          b: 'Sie wird als geringer Gharar (gharar yasir) toleriert',
          c: 'Sie verwandelt Miete in Riba',
        },
        explanation: 'Geringer Gharar wird geduldet, um den Alltagshandel nicht zu lähmen.',
      },
      q3: {
        prompt: 'Warum ist ein Salam-Terminkauf gültig, obwohl die Ernte noch nicht existiert?',
        options: {
          a: 'Exakte Angaben zu Sorte, Qualität, Menge und Lieferdatum beseitigen übermäßige Ungewissheit',
          b: 'Weil Terminverkäufe alle Vertragsregeln ignorieren',
          c: 'Weil der Preis erst nach der Ernte festgelegt wird',
        },
        explanation: 'Vollständige Vorauszahlung und präzise Warenangaben schließen Willkür aus.',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Maysir: Nullsummen-Wette vs. Wertschöpfung',
    oneLine:
      'Islamisches Recht verbietet Maysir — Nullsummen-Wetten, bei denen eine Partei rein durch den Verlust der anderen gewinnt, ohne realen wirtschaftlichen Wert zu schaffen.',
    steps: {
      s1: {
        title: 'Was Maysir bedeutet',
        explain:
          '{{maysir}} entstammt einer arabischen Wurzel für Glücksspiel und mühelosen Gewinn — Wetten, bei denen Geld allein durch Zufall den Besitzer wechselt.',
        ruleCard: {
          gloss: 'Glücksspiel oder Nullsummen-Wette',
          ruling: 'Im klassischen Recht verboten, sobald Vermögen auf reinen Zufall gewettet wird.',
        },
      },
      s2: {
        title: 'Warum Nullsummen-Transfer vom Handel getrennt wird',
        explain:
          'Bei einer Wette wächst der Gesamtwert nie — ein Gewinner nimmt, was andere verlieren. Im Handel oder bei {{mudarabah}} begleitet Risiko die Erstellung realer Güter oder Dienste.',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return 'Projekt / Realwert verknüpft: Durch Arbeit und Güter wächst der Gesamtwert — Wandel vom Nullsummen-Topf zur Wertschöpfungskette.';
          }
          return 'Wett-Modus: 3 Spieler zahlen je 100 ein; 1 erhält 300, 2 verlieren je 100. Sozialer Nettowert = 0.';
        },
      },
      s3: {
        title: 'Wie ein Topf zur Wertschöpfungskette wird',
        explain:
          'Verknüpft man Kapital mit realen Waren oder nützlichen Diensten — etwa Weizentransport, Fertigung oder gegenseitige Risikoabsicherung ({{takaful}}) — verändert sich der ökonomische Charakter.',
        ruleCard: {
          gloss: 'Austausch in der Realwirtschaft',
          ruling: 'Kommerzielles Risiko ist erlaubt, wenn es an reale Güter, Dienste oder produktive Arbeit gebunden ist.',
        },
      },
      s4: {
        title: 'Spekulation vs. kommerzielle Absicherung',
        explain:
          'Jeder Händler trägt Preisrisiken. Gelehrte unterscheiden unvermeidbares Bestandsrisiko von reinen Nebenwetten auf Preisbewegungen ohne Lieferabsicht.',
      },
      s5: {
        title: 'Umstrittene moderne Fälle',
        explain:
          'Heutige Juristen debattieren Derivate (Futures, Optionen), klassische Privatversicherungen, Lotterien und digitale Lootboxen hinsichtlich {{maysir}} und {{gharar}}.',
        ruleCard: {
          gloss: 'Moderne Finanzverträge',
          ruling: 'Stark umstritten; Mehrheitsräte lehnen reine Derivate ab und bieten Takaful als Versicherungsalternative.',
        },
      },
    },
    interaction: {
      mode: {
        label: 'Struktur',
        options: { wager: 'Nullsummen-Wette', venture: 'Produktives Vorhaben' },
      },
      realAsset: { label: 'Reales Gut / Dienstleistung verknüpfen' },
    },
    schoolsDiffer: [
      {
        topic: 'Konventionelle Geschäfts-Versicherung und moderne Derivate',
        positions: [
          { school: 'Mehrheit der Islamfinanz-Räte (OIC, AAOIFI)', view: 'Erachten klassische Versicherungen und barabgerechnete Derivate wegen {{gharar}} und {{maysir}} als fehlerhaft und setzen auf {{takaful}}.' },
          { school: 'Minderheitsjuristen', view: 'Argumentieren, dass regulierte Versicherungen reale Großrisiken statistisch verteilen und {{maslahah}} statt Glücksspiel dienen.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassische Maysir-Verbote zielten auf Würfelspiele, Pfeillose und Wetten. Heute wird derselbe Maßstab auf Aktienoptionen, Warentermingeschäfte, Krypto-Spekulation und Videospiel-Lootboxen angelegt.',
    verify: {
      'quran-maysir-refs': 'Exakte Koranstellen zu Maysir (üblich Sure al-Baqarah 2:219 und al-Ma’idah 5:90-91).',
      'modern-maysir-cases': 'Unterschiedliche nationale Fatwas zu Videospiel-Lootboxen und Absicherungs-Swaps.',
    },
    quiz: {
      q1: {
        prompt: 'Wodurch wird eine Transaktion im islamischen Recht zu Maysir?',
        options: {
          a: 'Eine Seite gewinnt rein durch Verlust der anderen via Zufall ohne reale Wertschöpfung',
          b: 'Jedes Unternehmen mit ungewissem Gewinn',
          c: 'Ein fester Aufschlag auf gelieferte Waren',
        },
        explanation: 'Maysir ist Nullsummen-Glücksspiel im Unterschied zu produktivem Handelsrisiko.',
      },
      q2: {
        prompt: 'Wie reagieren die meisten Islamfinanz-Räte auf konventionelle Privatversicherungen?',
        options: {
          a: 'Die Mehrheit kritisiert Gharar/Maysir und befürwortet Takaful, wenngleich Minderheitsgelehrte sie erlauben',
          b: 'Alle Gelehrten erklären sie für verpflichtend',
          c: 'Versicherungen werden im modernen Fiqh nie diskutiert',
        },
        explanation: 'Es bestehen Unterschiede: Räte bevorzugen gegenseitiges Takaful, während einige Juristen regulierte Versicherungen billigen.',
      },
      q3: {
        prompt: 'Welches Element verwandelt einen gemeinsamen Topf in legitimen Handel?',
        options: {
          a: 'Bunte Spielwürfel hinzufügen',
          b: 'Kapital an reale Güter, Dienste oder gegenseitige Risikoteilung binden',
          c: 'Regeln vor Teilnehmern verheimlichen',
        },
        explanation: 'Realwirtschaftlicher Austausch oder gegenseitige Hilfe hebt den Nullsummen-Charakter auf.',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: 'Das Vertragsgültigkeits-Tor',
    oneLine:
      'Islamisches Wirtschaftsrecht geht von breiter Vertragsfreiheit aus und prüft Verträge durch vier Tore: kein Riba, kein übermäßiger Gharar, kein Maysir sowie rechtmäßiger Gegenstand und Konsens.',
    steps: {
      s1: {
        title: 'Vertragsfreiheit ist der Ausgangspunkt',
        explain:
          'Ein verbreiteter Irrtum lautet, islamisches Recht erlaube nur wenige mittelalterliche Vertragstypen. Tatsächlich gilt im Handel grundsätzlich Erlaubtheit, solange kein Verbot greift.',
        ruleCard: {
          gloss: 'Grundsätzliche Erlaubtheit im Geschäftsverkehr',
          ruling: 'Neue Verträge sind wirksam, solange sie Kernverbote und Ungerechtigkeit meiden.',
        },
      },
      s2: {
        title: 'Tor 1: Frei von Riba',
        explain:
          'Erste Prüfung: Sieht der Vertrag Zinsen auf ein {{qard}} oder Zinseszins-Säumnisgebühren vor? Falls ja, leuchtet Lampe 1 rot.',
      },
      s3: {
        title: 'Tor 2: Frei von übermäßigem Gharar',
        explain:
          'Zweite Prüfung: Sind Sache, Preis und Lieferung hinreichend bestimmt? Geringe Unklarheit passiert; grobe Unbestimmtheit löst das {{gharar}}-Tor aus.',
      },
      s4: {
        title: 'Tor 3: Frei von Maysir',
        explain:
          'Dritte Prüfung: Handelt es sich um realen Austausch von Gütern oder Diensten, oder um eine Nullsummen-Wette ({{maysir}})?',
      },
      s5: {
        title: 'Tor 4: Erlaubter Gegenstand & freier Konsens',
        explain:
          'Letzte Prüfung: Beide Seiten müssen ohne Zwang oder Täuschung zustimmen, und der Gegenstand muss rechtmäßig sein (keine Hehlerware oder Rauschmittel).',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': 'Vorgabe: Barkauf eines Laptops — Klarer Preis, übergebenes Gerät, freier Konsens. Besteht alle 4 Tore!',
            'interest-loan': 'Vorgabe: 12%-Gelddarlehen — Scheitert an Tor 1 (Riba).',
            'mystery-box': 'Vorgabe: Versiegelte Überraschungskiste — Scheitert an Tor 2 (Übermäßiger Gharar: unbekannte Ware).',
            'lottery-ticket': 'Vorgabe: Bargeld-Lotterielos — Scheitert an Tor 3 (Maysir) und Tor 2 (Gharar).',
            'late-compound': 'Vorgabe: Ratenkauf mit Zinseszins-Strafe — Scheitert an Tor 1 (Riba auf Verzugsschuld).',
            'valid-salam': 'Vorgabe: Definierter Weizen-Salam-Terminkauf — Besteht alle 4 Tore durch klare Daten und Vorauszahlung!',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba',
              i.hasGharar && 'Gharar',
              i.hasMaysir && 'Maysir',
              i.unlawful && 'Gegenstand/Konsens',
            ].filter(Boolean);
            return `Manuelle Eingriffe aktiv — Blockiert an: ${fails.join(', ')}.`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: 'Vertragsvorlage',
        options: {
          'clean-sale': '1. Laptop-Barkauf (Gültig)',
          'interest-loan': '2. 12%-Darlehen (Riba-Mangel)',
          'mystery-box': '3. Versiegelte Mystery-Box (Gharar-Mangel)',
          'lottery-ticket': '4. Geld-Lotterielos (Maysir-Mangel)',
          'late-compound': '5. Kauf + Zinseszins-Gebühr (Riba)',
          'valid-salam': '6. Definierter Salam-Erntekauf (Gültig)',
        },
      },
      hasRiba: { label: 'Zins / Verzugsgebühr hinzufügen' },
      hasGharar: { label: 'Warenangaben verbergen' },
      hasMaysir: { label: 'Auszahlung rein zufällig machen' },
      unlawful: { label: 'Zwang / unzulässiges Gut' },
    },
    schoolsDiffer: [
      {
        topic: 'Wie weit Vertragsfreiheit bei Zusatzklauseln reicht',
        positions: [
          { school: 'Hanbalitisch (z. B. Ibn Taymiyya)', view: 'Vertritt die weiteste Freiheit: Zusatzabreden gelten, sofern kein ausdrückliches Verbot besteht.' },
          { school: 'Zahiritisch (historisch)', view: 'Strengste Sicht: nur explizit in Texten genannte Nebenabreden galten als wirksam.' },
          { school: 'Hanafitisch, Malikitisch, Schafiitisch', view: 'Mittelwege, die prüfen, ob Klauseln dem Vertragszweck widersprechen oder {{riba}}/{{gharar}} einführen.' },
        ],
      },
    ],
    classicalVsModern:
      'In klassischen Qadi-Gerichten wurden mangelhafte Verträge aufgehoben (batil) oder durch Streichung der fehlerhaften Klausel geheilt (fasid, besonders im hanafitischen Recht). Heutige Islam-Banken automatisieren diese Vier-Tore-Prüfung über Scharia-Aufsichtsräte.',
    quiz: {
      q1: {
        prompt: 'Welches Grundprinzip gilt nach Mehrheit der Juristen für Handelsverträge?',
        options: {
          a: 'Grundsätzliche Erlaubtheit, sofern kein spezifisches Verbot (wie Riba oder schwerer Gharar) greift',
          b: 'Jeder moderne Vertrag ist verboten, sofern er nicht vor 900 n. Chr. existierte',
          c: 'Nur geldlose Tauschgeschäfte sind zulässig',
        },
        explanation: 'Die Mehrheit bejaht breite Vertragsfreiheit ohne Riba, schweren Gharar, Maysir oder Zwang.',
      },
      q2: {
        prompt: 'Welches Tor blockiert einen Vertrag über ein unbestimmtes Objekt in einer verschlossenen Kiste?',
        options: { a: 'Tor 2: Übermäßiger Gharar', b: 'Tor 1: Riba al-Nasi’ah', c: 'Keines — Blindboxen passieren alle Tore' },
        explanation: 'Der Verkauf eines undefinierten Gegenstands begründet übermäßige Ungewissheit.',
      },
      q3: {
        prompt: 'Was muss Tor 4 zusätzlich zu Riba-, Gharar- und Maysir-Freiheit bestätigen?',
        options: {
          a: 'Freien gegenseitigen Konsens und rechtmäßigen Vertragsgegenstand',
          b: 'Dass der Käufer eine Bank ist',
          c: 'Dass sich der Preis jährlich verdoppelt',
        },
        explanation: 'Wirksame Verträge verlangen freien Konsens sowie rechtmäßige, lieferbare Güter.',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Mudarabah- & Musharakah-Partnerschaften',
    oneLine:
      'Islamische Gesellschaften trennen reine Kapitalfinanzierung (Mudarabah) von gemeinsamen Eigenkapital-Ventures (Musharakah), wobei Gewinne vereinbarten Quoten und Verluste dem Kapitalanteil folgen.',
    steps: {
      s1: {
        title: 'Zwei klassische Eigenkapitalstrukturen',
        explain:
          'Stehen Zinskredite nicht zur Wahl, nutzt islamischer Handel Beteiligungsformen: {{mudarabah}} (stiller Investor + Manager) und {{musharakah}} (gemeinsames Kapital beider Partner).',
        ruleCard: {
          gloss: 'Treuhand-Finanzierung und gemeinsame Kapitalgesellschaft',
          ruling: 'Zulässige Alternativen zu verzinslichen Unternehmenskrediten.',
        },
      },
      s2: {
        title: 'Wer bringt das Startkapital ein?',
        explain:
          'Bei {{mudarabah}} liefert allein Partner A ({{rabb-al-mal}}) 100.000 Kapital, während B ({{mudarib}}) führt. Bei {{musharakah}} steuern beide Kapital bei (z. B. 60.000 und 40.000).',
      },
      s3: {
        title: 'Gewinne werden nach vereinbartem Schlüssel geteilt',
        explain:
          'Beide Verträge verbieten feste Dollar-Garantien. Partner vereinbaren eine prozentuale Aufteilung — etwa 60/40 — abhängig vom tatsächlichen Gewinn.',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudarabah' : 'Musharakah';
          if (pnl >= 0) {
            return `${label} (+${out}%): Gewinn ${pnl.toLocaleString()} teilt sich ${ratio}% (${Math.round((pnl * ratio) / 100).toLocaleString()}) an A und ${100 - ratio}% (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) an B.`;
          }
          return `${label} (${out}% Verlust): ${type === 'mudarabah' ? 'Partner A trägt 100% des Kapitalverlusts; B verliert unbezahlte Arbeit.' : 'Verlust von ' + Math.abs(pnl).toLocaleString() + ' wird strikt 60/40 nach Kapitalanteil (60k / 40k) aufgeteilt.'}`;
        },
      },
      s4: {
        title: 'Verluste folgen der Kapitaleigentümerschaft',
        explain:
          'Ohne Fahrlässigkeit trägt allein der Kapitaleigner den Finanzverlust: 100% beim Investor in {{mudarabah}}, oder anteilig (60/40) in {{musharakah}}.',
      },
      s5: {
        title: 'Degressive Musharakah in moderner Wohnbaufinanzierung',
        explain:
          'Moderne Islam-Banken nutzen „Diminishing Musharakah“ für Immobilien: Bank und Käufer besitzen das Haus gemeinsam, der Käufer zahlt Miete und kauft schrittweise Bankanteile ab.',
      },
    },
    interaction: {
      kind: {
        label: 'Gesellschaftsform',
        options: {
          mudarabah: 'Mudarabah (100% / 0% Kapital)',
          musharakah: 'Musharakah (60% / 40% Kapital)',
        },
      },
      ratio: { label: 'Gewinnanteil Partner A' },
      outcome: { label: 'Unternehmensergebnis' },
    },
    schoolsDiffer: [
      {
        topic: 'Dürfen Gewinnquoten bei Musharakah vom Kapitalanteil abweichen?',
        positions: [
          { school: 'Hanafitisch & Hanbalitisch', view: 'Erlauben abweichende Gewinnquoten bei besonderer Geschäftsführung (Verluste bleiben stets kapitalanteilig).' },
          { school: 'Malikitisch & Schafiitisch', view: 'Verlangen meist Übereinstimmung von Gewinn- und Verlustquoten mit dem jeweiligen Kapitalanteil.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch finanzierten Mudarabah und Musharakah Seidenstraßen- und Mittelmeerkarawanen. Heutige Islam-Banken nutzen wegen Kontrollkosten seltener reines KMU-Beteiligungskapital und setzen stark auf degressive Immobilien-Musharakah.',
    verify: {
      'hanafi-profit-ratio': 'Bedingungen, unter denen hanafitische Juristen eine vom Kapital abweichende Gewinnquote eines nicht mitarbeitenden Partners zulassen.',
    },
    quiz: {
      q1: {
        prompt: 'Was ist der Kernunterschied zwischen Mudarabah und Musharakah?',
        options: {
          a: 'Bei Mudarabah stellt nur ein Partner Kapital; bei Musharakah steuern beide Kapital bei',
          b: 'Mudarabah verlangt Festzinsen; Musharakah nicht',
          c: 'Musharakah verbietet Gewinnbeteiligung',
        },
        explanation: 'Mudarabah kombiniert reinen Kapitalgeber und Manager; Musharakah ist eine gemeinsame Kapitaleinlage.',
      },
      q2: {
        prompt: 'Wie wird ein Verlust von 10.000 in einer Musharakah (60% / 40% Kapital) ohne Fahrlässigkeit geteilt?',
        options: {
          a: 'Nach der beliebigen Gewinnquote',
          b: '6.000 durch Partner A und 4.000 durch Partner B (kapitalanteilig)',
          c: '100% durch den Manager',
        },
        explanation: 'In der Mehrheitslehre folgen Verluste bei Musharakah streng dem Kapitalverhältnis.',
      },
      q3: {
        prompt: 'Wie funktioniert degressive Musharakah bei der Hausfinanzierung?',
        options: {
          a: 'Bank und Käufer halten Miteigentum; der Käufer zahlt Miete und erwirbt nach und nach die Anteile der Bank',
          b: 'Der Käufer erhält nie Eigentum',
          c: 'Die Bank vergibt einen variabel verzinsten Barkredit',
        },
        explanation: 'Jede Rate verbindet Miete auf den Restanteil der Bank mit schrittweisem Anteilsrückkauf.',
      },
    },
  },

  'm2-3-ijara': {
    title: 'Ijara: Nutzung vermieten, Eigentum behalten',
    oneLine:
      'Bei Ijara behält der Eigentümer den Rechtstitel und trägt wesentliche Substanzrisiken, während er den Gebrauchswert (Nießbrauch) gegen vereinbarte Miete überlässt.',
    steps: {
      s1: {
        title: 'Nutzung verkaufen, nicht den Gegenstand selbst',
        explain:
          '{{ijara}} bedeutet die Vermietung des Gebrauchsnutzens über einen definierten Zeitraum. Da der Vermieter Eigentümer bleibt, verdient er Miete für die Bereitstellung eines realen Gutes.',
        ruleCard: {
          gloss: 'Miete von Gebrauchsvorteilen oder Diensten',
          ruling: 'Zulässig, wenn Gegenstand, Dauer und Mietzins klar bestimmt sind.',
        },
      },
      s2: {
        title: 'Der Gebrauch wechselt; der Eigentumstitel bleibt',
        explain:
          'Der Mieter fährt das Fahrzeug gegen Miete, während das Eigentum beim Vermieter verbleibt — anders als beim Kreditkauf mit sofortigem Eigentumsübergang.',
      },
      s3: {
        title: 'Wer zahlt bei Schäden oder Defekten?',
        explain:
          'Da Eigentum Haftung trägt, übernimmt der Eigentümer Strukturreparaturen und zufälligen Totalschaden. Der Mieter trägt Kraftstoff und Schäden durch Missbrauch oder Fahrlässigkeit.',
        ruleCard: {
          gloss: 'Ertragsrecht folgt Haftungspflicht',
          ruling: 'Der Vermieter muss eigentumsbezogene Reparaturen tragen, um Miete beanspruchen zu dürfen.',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return 'Struktur-/Eigentumsschaden: Eigentümer (Vermieter) zahlt die Reparatur; wird das Gut schuldlos unbrauchbar, endet die Mietpflicht.';
          }
          if (dmg === 'misuse') {
            return 'Fehlgebrauch / Fahrlässigkeit des Mieters: Der Mieter haftet wegen Verstoßes gegen die Sorgfaltspflicht.';
          }
          return 'Wählen Sie oben ein Wartungsereignis aus, um die Kostenverteilung zu prüfen.';
        },
      },
      s4: {
        title: 'Ijara wa Iqtina: Miete mit Eigentumsübergang',
        explain:
          'Islam-Banken kombinieren oft einen Mietvertrag mit einer separaten Schenkungs- oder Verkaufszusage am Laufzeitende ({{ijara-wa-iqtina}}). Beide in einer Bindung zu verschmelzen ist umstritten.',
        ruleCard: {
          gloss: 'Leasing mit abschließendem Eigentumsübergang',
          ruling: 'Laut AAOIFI zulässig, sofern die Übertragung über separaten Schenkungs- oder Kaufakt erfolgt.',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? 'Mietkauf aktiv: Am Laufzeitende überträgt eine separate Urkunde das Eigentum an den Mieter.'
            : 'Reines Ijara aktiv: Am Mietende kehrt das Fahrzeug zum Eigentümer zurück.',
      },
      s5: {
        title: 'Wie Banken langfristige Mieten anpassen',
        explain:
          'Bei 15–25-jährigen Hausleasings passen Banken Mieten oft alle 1–3 Jahre an Marktreferenzen an — was Debatten auslöst, ob dies variablen Kreditzinsen ähnelt.',
      },
    },
    interaction: {
      mode: {
        label: 'Leasingmodell',
        options: {
          plain: 'Reines Ijara (Rückgabe an Eigentümer)',
          iqtina: 'Ijara wa Iqtina (mit Übertragung)',
        },
      },
      damageType: {
        label: 'Wartungsfall testen',
        options: {
          none: 'Normalbetrieb',
          structural: 'Schwerer Motor- / Dachschaden',
          misuse: 'Schaden durch Mieter-Fehlverhalten',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Verknüpfung von Miete und künftigem Eigentumsübergang',
        positions: [
          { school: 'AAOIFI & viele zeitgenössische Gremien', view: 'Erlauben {{ijara-wa-iqtina}}, wenn Mietvertrag und abschließender Kauf-/Schenkungsvertrag rechtlich getrennte Dokumente sind.' },
          { school: 'Kritiker & strenge klassische Ansicht', view: 'Warnen vor verknüpften Doppelverträgen oder praktischer Abwälzung von Großreparaturen auf den Mieter.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch regelte Ijara Dienstverträge, Wohnungen und Lasttiere mit klarer Instandhaltungspflicht des Eigentümers. Moderne Banken adaptierten es für Mobilien- und Immobilienleasing.',
    verify: {
      'ijara-transfer': 'Spezifische Vertragsgestaltungsregeln zur Trennung von Miete und Endübertragung in AAOIFI SS 9.',
    },
    quiz: {
      q1: {
        prompt: 'Wer trägt bei gültigem Ijara wesentliche Strukturreparaturen zur Erhaltung der Nutzbarkeit?',
        options: { a: 'Der Eigentümer (Vermieter)', b: 'Immer der Mieter, selbst bei versteckten Baumängeln', c: 'Keine Partei' },
        explanation: 'Da der Eigentümer den Titel behält und Miete einnimmt, obliegt ihm die Strukturinstandhaltung.',
      },
      q2: {
        prompt: 'Was unterscheidet Ijara wa Iqtina von reinem Ijara?',
        options: {
          a: 'Es endet mit einem separaten Schenkungs- oder Kaufakt, der Eigentum auf den Mieter überträgt',
          b: 'Es verbietet Mietzahlungen',
          c: 'Es verwandelt den Mietvertrag in ein reines Gelddarlehen',
        },
        explanation: 'Ijara wa Iqtina verbindet Miete mit einer gesonderten Übertragungsmechanik am Vertragsende.',
      },
      q3: {
        prompt: 'Wann haftet der Mieter für Schäden am Mietobjekt?',
        options: {
          a: 'Bei Schäden durch eigenen Missbrauch oder Fahrlässigkeit',
          b: 'Niemals unter keinen Umständen',
          c: 'Sobald sich globale Zinssätze ändern',
        },
        explanation: 'Der Mieter verwahrt das Gut treuhänderisch und haftet bei Pflichtverletzung.',
      },
    },
  },

  'm2-4-salam': {
    title: 'Salam: Vorausfinanzierung in der Landwirtschaft',
    oneLine:
      'Salam erlaubt es einem Käufer, standardisierte Erntegüter heute voll zu bezahlen für eine vereinbarte spätere Lieferung — und verschafft Produzenten Betriebskapital ohne Zinskredit.',
    steps: {
      s1: {
        title: 'Warum Landwirte Geld vor der Ernte brauchen',
        explain:
          'Ein Landwirt braucht bei der Aussaat Kapital für Saatgut und Bewässerung. Zinskredite verstoßen gegen {{riba}}; ein unbestimmter Vorabverkauf verstößt gegen {{gharar}}.',
      },
      s2: {
        title: 'Volle Vorauszahlung bei Vertragsschluss',
        explain:
          'Bei {{salam}} zahlt der Käufer bei Vertragsunterzeichnung 100% im Voraus (Mehrheitsregel). Im Gegenzug verpflichtet sich der Landwirt zur Lieferung einer festen Menge bei Ernte.',
        ruleCard: {
          gloss: 'Sofort bezahlter Terminkauf definierter vertretbarer Güter',
          ruling: 'Zulässige Ausnahme vom Vorhandenseinserfordernis bei voller Vorauszahlung und exakten Vorgaben.',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `Vorauszahlung: ${tons} Tonnen × ${price}/Tonne = ${(tons * price).toLocaleString()} bei Vertragsunterzeichnung gezahlt.`;
        },
      },
      s3: {
        title: 'Strenge Spezifikation beseitigt Gharar',
        explain:
          'Um {{gharar}} auszuschließen, muss der Vertrag Art, Güteklasse, genaues Gewicht, Lieferdatum und -ort festlegen — stets für vertretbare Gattungsware.',
        dynamicNote: (i) =>
          i.vagueSpec
            ? 'MANGELHAFT: Bei vagen Angaben scheitert der Salam-Vertrag wegen übermäßigen Gharar!'
            : 'GÜLTIG: Sorte (Roter Hartweizen), Güteklasse 1, exakte Tonnage und Erntedatum sind festgelegt.',
      },
      s4: {
        title: 'Erntelieferung ohne Schuldzinseszins',
        explain:
          'Zur Ernte liefert der Landwirt die Weizensäcke ins Lagerhaus. Schwankt sein eigener Ertrag, beschafft er die vereinbarte Güteklasse am Markt.',
      },
      s5: {
        title: 'Paralleler Salam in moderner Rohstofffinanzierung',
        explain:
          'Islamische Banken nutzen „Parallelen Salam“: Vorauskauf beim Bauern in einem Vertrag und separater Terminverkauf äquivalenter Ware — strikt ohne rechtliche Verknüpfung beider Verträge.',
      },
    },
    interaction: {
      tons: { label: 'Menge' },
      price: { label: 'Preis je Tonne' },
      vagueSpec: { label: 'Angaben sind vage' },
    },
    schoolsDiffer: [
      {
        topic: 'Muss der Salam-Preis sofort bei der Vertragsverhandlung gezahlt werden?',
        positions: [
          { school: 'Hanafitisch, Schafiitisch, Hanbalitisch', view: 'Verlangen volle Zahlung in der Vertragssitzung, damit kein Tausch zweier künftiger Schulden entsteht.' },
          { school: 'Malikitisch', view: 'Erlauben eine kurze Frist bis zu drei Tagen ohne Preisaufschlag.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch finanzierte Salam Datteln, Getreide und Karawanen. Heute nutzen Banken und Agrarbetriebe Salam und Parallelen Salam zur Ernte- und Rohstofffinanzierung.',
    quiz: {
      q1: {
        prompt: 'Wie hilft Salam einem Bauern ohne Zinskredit?',
        options: {
          a: 'Der Käufer zahlt 100% voraus für spezifizierte Erntelieferung nach der Ernte',
          b: 'Der Bauer leiht Bargeld und zahlt 12% Zinsen nach der Ernte',
          c: 'Weder Preis noch Menge werden vorab festgelegt',
        },
        explanation: 'Vorauszahlung liefert Betriebskapital gegen definierte künftige Warenlieferung.',
      },
      q2: {
        prompt: 'Was geschieht mit einem Salam-Vertrag bei vagen Qualitäts- und Mengenangaben?',
        options: {
          a: 'Er wird wegen übermäßigen Gharar mangelhaft',
          b: 'Der Käufer wählt jede Menge zum doppelten Preis',
          c: 'Nichts ändert sich',
        },
        explanation: 'Exakte Angabe von Art, Qualität, Menge und Liefertermin ist zwingend.',
      },
      q3: {
        prompt: 'Worin unterscheidet sich die malikitische Ansicht von der Mehrheit beim Zahlungszeitpunkt im Salam?',
        options: {
          a: 'Malikiten gestatten ca. 3 Tage Zahlungsfrist nach Vertragsschluss, andere fordern Sofortzahlung',
          b: 'Malikiten verbieten Salam ganz',
          c: 'Malikiten erlauben Zahlungsaufschub bis nach der Ernte',
        },
        explanation: 'Hanafiten, Schafiiten und Hanbaliten fordern sofortige Zahlung; Malikiten gewähren eine kurze Gnadenfrist.',
      },
    },
  },

  'm2-5-istisna': {
    title: 'Istisna’: Fertigung und Baufortschrittszahlung',
    oneLine:
      'Istisna’ erlaubt die Beauftragung eines Bauwerks oder maßgefertigten Gutes mit Meilensteinzahlungen nach Baufortschritt statt voller Vorkasse.',
    steps: {
      s1: {
        title: 'Etwas noch nicht Gebautes beauftragen',
        explain:
          'Infrastruktur, Schiffe oder Maschinen müssen nach Plan gefertigt werden. {{istisna}} ermöglicht verbindliche technische Vorgaben vor Baubeginn.',
        ruleCard: {
          gloss: 'Werk- und Bauvertrag zur Herstellung',
          ruling: 'Zulässig bei klaren Spezifikationen; Zahlung vorab, gestaffelt oder gestundet möglich.',
        },
      },
      s2: {
        title: 'Wie Istisna’ sich von Salam unterscheidet',
        explain:
          '{{salam}} verlangt in der Regel 100% Vorkasse für Standardgüter. Aus hanafitischem {{istihsan}} erwachsen, gestattet {{istisna}} Raten nach Baufortschritt.',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Gestaffelter Istisna’-Modus: ${m} von 4 Etagen gebaut (${m * 25}% nach geprüfter Abnahme gezahlt).`
            : `Alles vorab (Salam-artig): 100% bei Stufe 0 gezahlt bei ${m} von 4 gebauten Etagen — höheres Ausfallrisiko für den Auftraggeber.`;
        },
      },
      s3: {
        title: 'Meilensteinprüfung & Tranchenfreigabe',
        explain:
          'Nach Abnahme jedes Bauabschnitts — Fundament, Rohbau, Haustechnik, Übergabe — wird die nächste Rate fällig, was das Vorauszahlungsrisiko senkt.',
      },
      s4: {
        title: 'Wer trägt Fertigstellungs- und Mängelrisiko?',
        explain:
          'Bis zur förmlichen Abnahme trägt der Hersteller das Bau-, Material- und Mängelrisiko; mit Übergabe geht das Risiko auf den Kunden über.',
      },
      s5: {
        title: 'Paralleler Istisna’ in der Infrastrukturfinanzierung',
        explain:
          'Islam-Banken finanzieren Krankenhäuser, Kraftwerke oder Wohnanlagen oft mittels Parallel-{{istisna}}: ein Bauvertrag mit dem Unternehmer, ein zweiter getrennter Vertrag mit dem Endkäufer.',
      },
    },
    interaction: {
      milestones: { label: 'Bau-Meilensteine' },
      payMode: {
        label: 'Zahlungsplan',
        options: {
          staged: 'Meilenstein-Raten (Istisna’)',
          upfront: 'Alles vorab (Salam-artig)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Klassische Anerkennung von Istisna’ als eigenständiger Vertrag',
        positions: [
          { school: 'Hanafitisch', view: 'Erkannte {{istisna}} über {{istihsan}} und Brauch ({{urf}}) als eigenständigen Vertrag an.' },
          { school: 'Malikitisch, Schafiitisch, Hanbalitisch (klassisch)', view: 'Ordneten Auftragsfertigung meist unter {{salam}} (bei Vorkasse) oder {{ijara}} (reine Arbeit) ein; heute übernehmen viele das hanafitische Modell.' },
        ],
      },
    ],
    classicalVsModern:
      'Klassisch umfasste Istisna’ Handwerker für Schuhe, Werkzeuge oder Schiffe. Heute regelt AAOIFI-Standard Nr. 11 Großprojekte und Sukuk al-Istisna’.',
    verify: {
      'istisna-standard': 'Einzelheiten zu Vertragsstrafen bei Bauverzug gemäß AAOIFI-Standard Nr. 11.',
    },
    quiz: {
      q1: {
        prompt: 'Wie unterscheidet sich die Zahlung im Istisna’ vom Salam?',
        options: {
          a: 'Istisna’ erlaubt gestaffelte oder gestundete Meilensteinzahlungen, während Salam meist 100% Vorkasse verlangt',
          b: 'Istisna’ verbietet jede Zahlung bis 10 Jahre nach Lieferung',
          c: 'Es gibt keinen Unterschied',
        },
        explanation: 'Flexible Ratenzahlungen machen Istisna’ für Bau- und Großanlagen praxistauglich.',
      },
      q2: {
        prompt: 'Welche klassische Schule prägte Istisna’ ursprünglich als eigenständigen Vertrag?',
        options: { a: 'Hanafitisch', b: 'Zahiritisch', c: 'Englisches Common Law' },
        explanation: 'Hanafitische Juristen legitimierten Istisna’ über Istihsan und Handelsbrauch.',
      },
      q3: {
        prompt: 'Wer trägt vor Endabnahme und Übergabe das Risiko von Baumängeln oder Baustellenschäden?',
        options: { a: 'Der Hersteller / Bauunternehmer', b: 'Der Kunde vor jeder Übergabe', c: 'Die Stadtverwaltung' },
        explanation: 'Bis zur Abnahme bleibt das Risiko der laufenden Arbeiten beim Ersteller.',
      },
    },
  },
};
