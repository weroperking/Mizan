import type { LessonTranslation } from '../types';

export const ES_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: 'Usul al-Fiqh: cómo razonan los juristas',
    oneLine:
      'Cuando surge una cuestión nueva, los juristas la pasan por un filtro jerarquizado: textos fundacionales, consenso, analogía y herramientas metodológicas propias de cada escuela.',
    steps: {
      s1: {
        title: 'Una nueva cuestión entra en el filtro',
        explain:
          'Las sociedades inventan constantemente nuevos contratos e instrumentos. Los juristas emplean {{usul-al-fiqh}} —una metodología estructurada de razonamiento jurídico— para analizar casos inéditos con coherencia.',
        ruleCard: {
          gloss: 'Raíces y metodología del derecho islámico',
          ruling: 'Establece reglas ordenadas para ir de las fuentes textuales a los dictámenes jurídicos.',
        },
      },
      s2: {
        title: 'Paso 1: Consultar el Corán',
        explain:
          'El jurista verifica primero si el {{quran}} contiene un mandato explícito, una prohibición o un principio general —como respetar los contratos o evitar el {{riba}}.',
      },
      s3: {
        title: 'Paso 2: Consultar la Sunna',
        explain:
          'Luego revisa la {{sunnah}} —dichos y práctica transmitidos del profeta Muhammad— para ver cómo se aplicaron los principios en situaciones reales.',
      },
      s4: {
        title: 'Paso 3: Verificar el consenso (Ijma)',
        explain:
          'Si los textos no resuelven el caso exacto, los juristas examinan el {{ijma}} —cuestiones sobre las que existió un consenso académico histórico reconocido como vinculante.',
      },
      s5: {
        title: 'Paso 4: Razonamiento analógico (Qiyas)',
        explain:
          'Para situaciones genuinamente nuevas, los juristas aplican {{qiyas}}: identificar la razón jurídica subyacente (‘illa) de una norma establecida y extenderla por analogía.',
        ruleCard: {
          gloss: 'Razonamiento analógico basado en una causa jurídica común',
          ruling: 'Aceptado por las principales escuelas suníes; la escuela ya‘farí otorga mayor peso a la razón (‘aql).',
        },
      },
      s6: {
        title: 'Herramientas secundarias ponderadas por cada escuela',
        explain:
          'Cuando la analogía parece rígida o insuficiente, las escuelas emplean {{istihsan}} (equidad), {{maslahah-mursalah}} (bien público), {{urf}} (costumbre) o {{sadd-al-dharai}} (bloqueo de medios dañinos).',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: 'Pregunta: «¿Cómo evalúa un jurista un monedero digital?» — Suele analizarse por analogía (qiyas) con la custodia monetaria / wakala y la costumbre mercantil (‘urf).',
            company: 'Pregunta: «¿Tiene una empresa personalidad jurídica propia?» — Clásicamente las sociedades eran personales; los juristas modernos vinculan la responsabilidad limitada al waqf o al bayt al-mal mediante maslahah.',
            mortgage: 'Pregunta: «¿Cómo se analiza una financiación de vivienda con arrendamiento y compra?» — Se revisa frente a riba, gharar, cuándo pasa la propiedad y si oculta un préstamo con interés.',
          };
          const sMap: Record<string, string> = {
            hanafi: 'El enfoque hanafí enfatiza el istihsan (preferencia equitativa) y la costumbre comercial (‘urf).',
            maliki: 'El enfoque malikí valora la maslahah mursalah (interés público), sadd al-dhara’i’ y la práctica de Medina.',
            shafii: 'El enfoque shafi‘í se atiene estrictamente al qiyas metódico y a cadenas textuales explícitas de al-Risala.',
            hanbali: 'El enfoque hanbalí prioriza los textos junto con amplia libertad contractual y consideración de maslahah.',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: 'Pregunta de prueba',
        options: {
          wallet: '¿Es dinero un monedero digital?',
          company: '¿Es la empresa persona jurídica?',
          mortgage: '¿Cómo se revisa el alquiler con opción a compra?',
        },
      },
      school: {
        label: 'Enfoque de escuela',
        options: { hanafi: 'Hanafí', maliki: 'Malikí', shafii: 'Shafi‘í', hanbali: 'Hanbalí' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Herramientas secundarias más allá de las cuatro fuentes principales',
        positions: [
          { school: 'Hanafí', view: 'Emplea {{istihsan}} (preferir una solución más equitativa frente a una analogía rígida) y otorga gran peso al {{urf}} comercial.' },
          { school: 'Malikí', view: 'Destaca {{maslahah-mursalah}}, {{sadd-al-dharai}} y {{amal-ahl-al-madina}}.' },
          { school: 'Shafi‘í', view: 'Rechaza el istihsan por subjetivo; exige {{qiyas}} estricto y {{istishab}} (presunción de continuidad).' },
          { school: 'Hanbalí', view: 'Prioriza textos explícitos pero reconoce amplia libertad para pactar cláusulas nuevas si no infringen prohibiciones.' },
        ],
      },
    ],
    classicalVsModern:
      'En la época clásica, los juristas trabajaban individualmente siguiendo este filtro de cuatro pasos y emitían fatwas. Hoy, consejos colectivos como la Academia de Fiqh de la OCI y la AAOIFI reúnen a juristas y economistas para aplicar estos pasos a finanzas y tecnología modernas.',
    verify: {
      'school-tools': 'Matices entre juristas de una misma escuela sobre los límites exactos de istihsan y maslahah mursalah.',
    },
    quiz: {
      q1: {
        prompt: 'En el Usul al-Fiqh suní clásico, ¿cuál es el orden fundamental de las cuatro fuentes primarias?',
        options: {
          a: 'Qiyas → Ijma → Sunna → Corán',
          b: 'Corán → Sunna → Ijma → Qiyas',
          c: 'Costumbre → Ley estatal → Corán → Qiyas',
        },
        explanation: 'El jurista consulta primero el Corán, luego la Sunna, luego el consenso (Ijma) y después la analogía (Qiyas).',
      },
      q2: {
        prompt: '¿Qué herramienta se asocia especialmente con la escuela hanafí para optar por una norma más justa frente a una analogía estricta?',
        options: { a: 'Istihsan', b: 'Sakk', c: 'Hawala' },
        explanation: 'El istihsan (preferencia jurídica) permite apartarse de una analogía aparente cuando la equidad o una prueba más sólida lo exige.',
      },
      q3: {
        prompt: '¿Qué significa «maslahah mursalah»?',
        options: {
          a: 'Una pena fija en derecho penal',
          b: 'Un interés público no ordenado ni prohibido por un texto específico',
          c: 'Un tipo de contrato de riego agrícola',
        },
        explanation: 'Maslahah mursalah es el bienestar público no regulado expresamente en un texto puntual, muy usado en el fiqh malikí.',
      },
    },
  },

  'm0-3-maqasid': {
    title: 'Maqasid al-Shariah: los cinco objetivos esenciales',
    oneLine:
      'Juristas clásicos como al-Ghazali y al-Shatibi sostuvieron que las normas legales buscan proteger cinco bienes esenciales universales en tres niveles de prioridad.',
    steps: {
      s1: {
        title: 'Por qué mirar los fines y no solo las reglas',
        explain:
          'Al-Ghazali y más tarde al-Shatibi sistematizaron los {{maqasid}} —los objetivos superiores de la ley— mostrando que la jurisprudencia busca preservar el bienestar humano y evitar el perjuicio.',
        ruleCard: {
          gloss: 'Propósitos superiores de la ley',
          ruling: 'Toda regla jurídica legítima busca proteger el interés humano y evitar el daño.',
        },
      },
      s2: {
        title: 'Proteger la fe (Din) y la vida (Nafs)',
        explain:
          'Los anillos internos resguardan la libertad de conciencia (Din) y la vida humana (Nafs) —por eso la necesidad ({{daruriyyat}}) prevalece sobre normas secundarias para salvar una vida.',
      },
      s3: {
        title: 'Proteger el intelecto (Aql)',
        explain:
          'El tercer anillo protege la razón y claridad mental (Aql), explicando la prohibición de sustancias embriagantes y el fomento del conocimiento y la prueba rigurosa.',
      },
      s4: {
        title: 'Proteger la familia (Nasl) y el patrimonio (Mal)',
        explain:
          'Los anillos externos protegen la descendencia familiar (Nasl) mediante contratos claros y los derechos patrimoniales (Mal) mediante justicia contractual, {{zakat}} y prohibición de robo o {{riba}}.',
        ruleCard: {
          gloss: 'Las cinco necesidades esenciales',
          ruling: 'Las medidas que destruyen cualquiera de estos cinco bienes contradicen el fin de la ley.',
        },
      },
      s5: {
        title: 'Tres niveles de prioridad y máximas jurídicas',
        explain:
          'Los juristas distinguen necesidades ({{daruriyyat}}), requerimientos ({{hajiyyat}}, aliviar la dificultad) y mejoras ({{tahsiniyyat}}). Autores modernos como Ibn Ashur añadieron justicia y libertad.',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: 'Necesidades (Daruriyyat): reglas de supervivencia — prohibición del homicidio, protección de bienes básicos, preservación de la vida.',
            hajiyyat: 'Requerimientos (Hajiyyat): reglas que eliminan rigidez — como la venta anticipada salam o facilidades de viaje.',
            tahsiniyyat: 'Mejoras (Tahsiniyyat): ética y refinamiento — cortesía mercantil, mercados limpios, evitar el despilfarro.',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': 'Prohibición del riba',
            'nikah-contract': 'Contrato matrimonial y filiación',
            'ban-intoxicants': 'Proteger la claridad mental',
            'emergency-food': 'Alimento prohibido para sobrevivir',
          };
          const targetLabels: Record<string, string> = {
            nafs: 'Vida (Nafs)',
            aql: 'Intelecto (Aql)',
            nasl: 'Familia (Nasl)',
            mal: 'Patrimonio (Mal)',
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
              ? `${cardName}: ¡coincide con ${tName}!`
              : `${cardName}: colocado en ${tName} (asociado principalmente con ${expName}).`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' Arrastra una tarjeta de regla a un anillo para comprobar su propósito.'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: 'Nivel de prioridad',
        options: { daruriyyat: 'Necesidades', hajiyyat: 'Requerimientos', tahsiniyyat: 'Mejoras' },
      },
      assign: {
        label: 'Asocia cada regla con su anillo',
        items: {
          'ban-riba': 'Prohibición del riba',
          'nikah-contract': 'Matrimonio y filiación',
          'ban-intoxicants': 'Proteger el juicio sano',
          'emergency-food': 'Alimento prohibido para vivir',
        },
        targets: {
          nafs: 'Vida (Nafs)',
          aql: 'Intelecto (Aql)',
          nasl: 'Familia (Nasl)',
          mal: 'Patrimonio (Mal)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Ampliación de los Maqasid más allá de los cinco clásicos',
        positions: [
          { school: 'Consenso clásico (al-Ghazali / al-Shatibi)', view: 'Centrado en cinco protecciones básicas (fe, vida, intelecto, familia, bienes) ordenadas en {{daruriyyat}}, {{hajiyyat}} y {{tahsiniyyat}}.' },
          { school: 'Pensadores modernos de Maqasid (p. ej., Ibn Ashur)', view: 'Proponen incluir explícitamente justicia social, dignidad humana y libertad entre los objetivos esenciales.' },
        ],
      },
    ],
    classicalVsModern:
      'Clásicamente, los Maqasid servían de brújula interpretativa junto a máximas legales («el daño debe eliminarse», «la dificultad trae facilidad»). Hoy, en finanzas islámicas y bioética, los consejos los usan para evaluar innovaciones inéditas.',
    verify: {
      'modern-maqasid': 'Categorización detallada de justicia y libertad en Ibn Ashur y la investigación contemporánea sobre Maqasid.',
    },
    quiz: {
      q1: {
        prompt: '¿Qué dos juristas clásicos se asocian más con la formulación de los cinco Maqasid?',
        options: { a: 'Al-Ghazali y al-Shatibi', b: 'Al-Maqrizi y Disraeli', c: 'Ibn Battuta y Adam Smith' },
        explanation: 'Al-Ghazali (al-Mustasfa) y al-Shatibi (al-Muwafaqat) sistematizaron las cinco protecciones y los tres niveles.',
      },
      q2: {
        prompt: '¿Cuál de estos NO es uno de los cinco esenciales clásicos?',
        options: { a: 'Patrimonio (Mal)', b: 'Intelecto (Aql)', c: 'Monopolio industrial' },
        explanation: 'Los cinco clásicos son fe (din), vida (nafs), intelecto (aql), familia (nasl) y patrimonio (mal).',
      },
      q3: {
        prompt: 'Según la máxima «la dificultad trae facilidad», ¿qué nivel permite dejar de lado una restricción menor para salvar una vida?',
        options: { a: 'Mejoras (tahsiniyyat)', b: 'Necesidades (daruriyyat)', c: 'Cortesía opcional' },
        explanation: 'Proteger la vida pertenece a las necesidades esenciales (daruriyyat), prevaleciendo ante una emergencia vital.',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba: crecimiento de la deuda vs. riesgo compartido',
    oneLine:
      'El derecho islámico clásico prohíbe el interés garantizado en los préstamos (riba) y orienta la financiación hacia el comercio respaldado por activos o asociaciones con riesgo compartido.',
    steps: {
      s1: {
        title: '¿Qué significa riba?',
        explain:
          'Con el sentido literal de «crecimiento» o «exceso», {{riba}} designa un rendimiento contractual garantizado en un préstamo o un intercambio desigual de bienes fungibles equivalentes.',
        ruleCard: {
          gloss: 'Excedente prohibido en deuda o trueque desigual',
          ruling: 'Estrictamente prohibido por consenso clásico de todas las escuelas principales.',
        },
      },
      s2: {
        title: 'Riba al-Nasi’ah: recargo por aplazamiento',
        explain:
          '{{riba-al-nasiah}} consiste en cobrar un extra simplemente por dar plazo en un préstamo {{qard}}. Tenga éxito o fracase el prestatario, la deuda sigue creciendo.',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `Deuda compuesta: ${amt.toLocaleString()} al ${rate}% durante ${yrs} años asciende a ${owed.toLocaleString()} sin importar cómo rinda el proyecto.`;
        },
      },
      s3: {
        title: 'Riba al-Fadl: trueque desigual del mismo bien',
        explain:
          '{{riba-al-fadl}} prohíbe intercambiar al contado cantidades desiguales de un mismo bien básico (clásicamente oro, plata, trigo, cebada, dátiles o sal) para cerrar vías de usura encubierta.',
      },
      s4: {
        title: 'Por qué se oponían los juristas — y la visión económica clásica',
        explain:
          'Los juristas clásicos sostenían que el dinero es medio de intercambio y no debe generar dinero sin riesgo ni comercio real. Los economistas convencionales responden que el interés compensa preferencia temporal e inflación.',
      },
      s5: {
        title: 'La alternativa: reparto de ganancias y pérdidas',
        explain:
          'En lugar de prestar dinero a interés fijo, la jurisprudencia dirige hacia {{mudarabah}}, {{musharakah}} o compraventa de activos — donde la ganancia refleja el desempeño real.',
        ruleCard: {
          gloss: 'La ganancia legítima acompaña al riesgo real',
          ruling: 'El rendimiento del capital es lícito cuando va unido a propiedad efectiva o riesgo empresarial.',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `Proyecto compartido (${out}%): ganancia total ${pnl.toLocaleString()}. El inversor recibe ${Math.round((pnl * share) / 100).toLocaleString()} (${share}%); el gestor recibe ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}.`;
          }
          return `Proyecto compartido (${out}%): la pérdida de ${Math.abs(pnl).toLocaleString()} recae en el capital; el gestor pierde su trabajo no remunerado.`;
        },
      },
      s6: {
        title: 'El debate moderno sobre el interés bancario',
        explain:
          'Órganos internacionales como la Academia de Fiqh de la OCI equiparan el interés bancario convencional al {{riba}}. Una minoría de académicos y ciertas fatwas históricas (como en Egipto) sostuvieron que los depósitos regulados difieren.',
      },
    },
    interaction: {
      amount: { label: 'Capital inicial' },
      years: { label: 'Años' },
      rate: { label: 'Tasa de interés' },
      profitShare: { label: 'Cuota de beneficio del inversor' },
      outcome: { label: 'Resultado del proyecto' },
    },
    schoolsDiffer: [
      {
        topic: 'Extensión del riba al-fadl más allá de los seis bienes clásicos',
        positions: [
          { school: 'Hanafí y Hanbalí', view: 'Extienden la regla por peso o medida y género común a otras mercancías.' },
          { school: 'Malikí y Shafi‘í', view: 'Vinculan la analogía específicamente al dinero (oro/plata/divisas) y alimentos básicos o almacenables.' },
        ],
      },
      {
        topic: 'Interés bancario moderno',
        positions: [
          { school: 'Consejos mayoritarios (Academia OCI, AAOIFI)', view: 'Clasifican los préstamos y depósitos bancarios con interés como {{riba-al-nasiah}}.' },
          { school: 'Minoría / fatwas institucionales históricas', view: 'Algunos muftíes (por ejemplo, ciertas fatwas egipcias sobre certificados de ahorro estatales) distinguieron rendimientos regulados de la usura predatoria.' },
        ],
      },
    ],
    classicalVsModern:
      'Los juristas clásicos evaluaban trueques de mercancías y préstamos en dinares de oro y dírhams de plata. Los contemporáneos debaten dinero fiduciario, indexación por inflación e interés bancario — operando la banca islámica mayormente sobre la prohibición del interés.',
    verify: {
      'quran-riba-refs': 'Referencias exactas de los versículos (típicamente Corán 2:275-280 y 3:130) y redacción precisa.',
      'bank-interest-debate': 'Cronología histórica y alcance exacto de las fatwas institucionales egipcias sobre intereses bancarios.',
    },
    quiz: {
      q1: {
        prompt: '¿Qué diferencia al riba al-nasi’ah del riba al-fadl?',
        options: {
          a: 'Riba al-nasi’ah es un recargo por aplazamiento de deuda; riba al-fadl es un trueque al contado desigual del mismo bien',
          b: 'Riba al-nasi’ah solo aplica al oro; riba al-fadl solo al papel moneda',
          c: 'Ambos términos designan donaciones benéficas',
        },
        explanation: 'Nasi’ah se refiere al tiempo en la deuda, mientras que fadl trata el intercambio desigual inmediato de bienes iguales.',
      },
      q2: {
        prompt: 'Si un negocio pierde un 20% (sin negligencia), ¿qué ocurre en préstamo con interés vs. reparto de beneficios?',
        options: {
          a: 'En ambos casos el prestatario paga capital e intereses',
          b: 'En el préstamo debe capital e intereses fijos; en reparto de beneficios el capital absorbe la pérdida financiera',
          c: 'En reparto de beneficios el trabajador paga una multa al inversor',
        },
        explanation: 'El préstamo garantiza devolución pase lo que pase; la participación liga ganancia y pérdida a la economía real.',
      },
      q3: {
        prompt: '¿Cómo consideran los principales organismos internacionales de fiqh el interés bancario convencional?',
        options: {
          a: 'Lo aprueban por unanimidad',
          b: 'La mayoría lo clasifica como riba prohibido, aunque existen opiniones minoritarias',
          c: 'Exigen que todo banco cobre un 5% de interés',
        },
        explanation: 'Instituciones como la Academia de la OCI lo clasifican como riba, reconociendo a la vez debates minoritarios.',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Gharar: incertidumbre en los contratos',
    oneLine:
      'El derecho contractual islámico anula los acuerdos afectados por incertidumbre excesiva (gharar) sobre el objeto, el precio o la entrega, pero tolera la ambigüedad menor inevitable.',
    steps: {
      s1: {
        title: '¿Qué significa gharar?',
        explain:
          '{{gharar}} designa peligro, azar o ambigüedad excesiva en un contrato —por ejemplo, vender algo sin saber qué es, si existe o si podrá entregarse.',
        ruleCard: {
          gloss: 'Incertidumbre contractual excesiva',
          ruling: 'El gharar grave invalida los contratos onerosos; el gharar menor es tolerado.',
        },
      },
      s2: {
        title: 'Tres fuentes de incertidumbre',
        explain:
          'Los juristas revisan tres puntos antes de validar una compraventa: ¿está definido el objeto? ¿Es claro el precio? ¿Está la entrega bajo control del vendedor?',
      },
      s3: {
        title: 'Ejemplos clásicos prohibidos',
        explain:
          'Los tratados citan como {{gharar}} grave vender «peces aún en el mar», una cosecha futura sin especificar o el contenido desconocido de una caja cerrada.',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: 'sin elementos desconocidos',
            subject: 'objeto desconocido',
            price: 'precio desconocido',
            delivery: 'entrega desconocida',
          };
          if (c === 'fish') return 'Venta de peces aún en el mar: existencia y entrega inciertas → Defectuoso (gharar grave).';
          if (c === 'crop') return 'Venta de cosecha no nacida sin especificar → Defectuoso (gharar grave).';
          if (c === 'car') return `Venta de coche con ${u === 'none' ? 'especificación completa → Válido' : `${uLabels[u] ?? u} → Defectuoso`}.`;
          if (c === 'rental') return 'Alquiler mensual fijo con gasto de agua variable → Permitido (gharar menor inevitable).';
          return 'Contrato Salam estándar con calidad, peso y fecha exactos → Excepción válida.';
        },
      },
      s4: {
        title: 'El gharar menor se tolera',
        explain:
          'El derecho es pragmático: los juristas aceptan la incertidumbre menor inevitable (gharar yasir), como alquilar una habitación sin medir cada gota de agua usada.',
        ruleCard: {
          gloss: 'Incertidumbre menor e inevitable',
          ruling: 'Tolerada para que el comercio y los alquileres cotidianos puedan funcionar.',
        },
      },
      s5: {
        title: 'Contratos a plazo válidos: Salam e Istisna’',
        explain:
          'Bienes aún no fabricados o cosechados pueden venderse mediante {{salam}} (productos agrícolas pagados por adelantado) o {{istisna}} (fabricación por encargo) porque especificaciones precisas eliminan la ambigüedad.',
      },
    },
    interaction: {
      contract: {
        label: 'Ejemplo de contrato',
        options: {
          fish: 'Peces aún en el mar',
          crop: 'Cosecha futura sin definir',
          car: 'Venta de coche (personalizable)',
          rental: 'Alquiler + uso menor de agua',
          salam: 'Venta a plazo Salam especificada',
        },
      },
      unknown: {
        label: '¿Qué es desconocido?',
        options: { none: 'Nada', subject: 'Objeto', price: 'Precio', delivery: 'Entrega' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Rigor del límite entre gharar menor y mayor',
        positions: [
          { school: 'Malikí', view: 'Suele admitir ciertos elementos accesorios y donaciones (hibah) aun con cierta incertidumbre menor.' },
          { school: 'Shafi‘í y Hanbalí', view: 'Aplican criterios formales más estrictos sobre conocimiento de objeto y precio al momento de vender.' },
        ],
      },
    ],
    classicalVsModern:
      'Los manuales clásicos analizaban ventas de mercado como crías por nacer o cosechas sin pesar. Los académicos modernos aplican la prueba del gharar a derivados financieros, opciones, seguros y cajas aleatorias digitales.',
    quiz: {
      q1: {
        prompt: '¿Qué tres elementos deben quedar claros para evitar gharar excesivo en una compraventa?',
        options: {
          a: 'El objeto, el precio y la capacidad de entrega',
          b: 'El color de la tinta, el día de la semana y la edad del comprador',
          c: 'La sucursal bancaria, el código fiscal y el símbolo monetario',
        },
        explanation: 'Los juristas verifican definición clara del bien, precio cierto y entrega realizable.',
      },
      q2: {
        prompt: '¿Cómo trata el derecho islámico la incertidumbre menor inevitable (ej. gasto exacto de agua en un alquiler)?',
        options: {
          a: 'Anula todos los contratos de arrendamiento',
          b: 'Se tolera como gharar menor (gharar yasir)',
          c: 'Convierte la renta en riba',
        },
        explanation: 'El gharar menor se permite para no paralizar los intercambios cotidianos.',
      },
      q3: {
        prompt: '¿Por qué es válido el contrato a futuro Salam aunque la cosecha aún no exista?',
        options: {
          a: 'La especificación exacta de tipo, calidad, cantidad y fecha elimina la incertidumbre excesiva',
          b: 'Porque los contratos futuros ignoran todas las reglas',
          c: 'Porque el precio se decide tras la cosecha',
        },
        explanation: 'El pago íntegro anticipado y especificaciones precisas controlan la ambigüedad.',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Maysir: juego de suma cero vs. creación de valor',
    oneLine:
      'El derecho islámico prohíbe el maysir —la apuesta de suma cero donde uno gana estrictamente a costa de otro sin crear valor económico real.',
    steps: {
      s1: {
        title: '¿Qué significa maysir?',
        explain:
          '{{maysir}} proviene de una raíz árabe vinculada a los sorteos de azar y ganancias sin esfuerzo; designa el juego donde el dinero cambia de manos por pura suerte.',
        ruleCard: {
          gloss: 'Juego de azar o apuesta de suma cero',
          ruling: 'Prohibido en el consenso clásico cuando las ganancias dependen del puro azar.',
        },
      },
      s2: {
        title: 'Por qué distinguir transferencia de suma cero de comercio',
        explain:
          'En una apuesta, la riqueza total nunca crece: el ganador toma lo que otros pierden. En el comercio o la {{mudarabah}}, el riesgo acompaña la creación de bienes o servicios útiles.',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return 'Proyecto / activo real vinculado: el valor total crece mediante trabajo y bienes — pasando de un pozo de suma cero a una cadena productiva.';
          }
          return 'Modo apuesta: 3 jugadores ponen 100 cada uno; 1 gana 300 y 2 pierden 100 cada uno. Valor social neto creado = 0.';
        },
      },
      s3: {
        title: 'Cómo el pozo común se vuelve cadena de valor',
        explain:
          'Vincule el capital a un bien real o servicio útil —transportar trigo, fabricar piezas o compartir pérdidas solidariamente ({{takaful}})— y la estructura económica cambia por completo.',
        ruleCard: {
          gloss: 'Intercambio en la economía real',
          ruling: 'El riesgo comercial es lícito cuando se vincula a bienes, servicios o empresa productiva.',
        },
      },
      s4: {
        title: 'Especulación frente a cobertura comercial',
        explain:
          'Todo comerciante afronta variaciones de precio. Los juristas distinguen el riesgo legítimo de mantener inventario real de las apuestas financieras puras sobre precios sin entrega.',
      },
      s5: {
        title: 'Casos modernos debatidos',
        explain:
          'Los juristas actuales debaten derivados (futuros, opciones), seguros comerciales, loterías y cajas de botín digitales bajo las lentes del {{maysir}} y del {{gharar}}.',
        ruleCard: {
          gloss: 'Contratos financieros contemporáneos',
          ruling: 'Muy debatidos; la mayoría rechaza derivados puramente especulativos y ofrece takaful en lugar de seguros.',
        },
      },
    },
    interaction: {
      mode: {
        label: 'Estructura',
        options: { wager: 'Apuesta de suma cero', venture: 'Empresa productiva' },
      },
      realAsset: { label: 'Vincular bien / servicio real' },
    },
    schoolsDiffer: [
      {
        topic: 'Seguros comerciales convencionales y derivados financieros modernos',
        positions: [
          {
            school: 'Mayoría de consejos de finanzas islámicas (Academia OCI, AAOIFI)',
            view: 'Consideran los seguros comerciales y derivados liquidados en efectivo defectuosos por {{gharar}} y {{maysir}}, promoviendo el {{takaful}}.',
          },
          {
            school: 'Juristas minoritarios',
            view: 'Sostienen que el seguro regulado mutualiza riesgos reales a escala social y sirve a la {{maslahah}}, distinto del juego recreativo.',
          },
        ],
      },
    ],
    classicalVsModern:
      'Clásicamente las reglas contra el maysir se centraban en dados, sorteos de flechas y apuestas. Hoy el mismo análisis se aplica a opciones bursátiles, futuros, especulación con criptoactivos y cajas aleatorias de videojuegos.',
    verify: {
      'quran-maysir-refs': 'Referencias coránicas exactas sobre maysir (usualmente Corán 2:219 y 5:90-91).',
      'modern-maysir-cases': 'Posiciones nacionales de fatwas sobre loot boxes en videojuegos y permutas de cobertura.',
    },
    quiz: {
      q1: {
        prompt: '¿Qué define al maysir en la jurisprudencia islámica?',
        options: {
          a: 'Una parte gana estrictamente a expensas de otra por azar sin crear valor económico real',
          b: 'Cualquier negocio con beneficios inciertos',
          c: 'Un margen fijo sobre mercancía entregada',
        },
        explanation: 'Maysir es una apuesta de suma cero basada en la suerte, distinta del riesgo comercial productivo.',
      },
      q2: {
        prompt: '¿Cómo responden la mayoría de los consejos de finanzas islámicas ante el seguro comercial convencional?',
        options: {
          a: 'Lo objetan por gharar/maysir y promueven el takaful cooperativo, aunque una minoría lo permite',
          b: 'Todos los eruditos lo declaran obligatorio',
          c: 'Los seguros nunca se tratan en el fiqh moderno',
        },
        explanation: 'Hay desacuerdo académico: los principales consejos prefieren el takaful mutuo mientras una minoría admite el seguro regulado.',
      },
      q3: {
        prompt: '¿Qué elemento transforma un fondo común en comercio lícito en vez de juego?',
        options: {
          a: 'Dados de colores más llamativos',
          b: 'Vincular el capital a bienes reales, servicios o ayuda mutua cooperativa',
          c: 'Ocultar las reglas a los participantes',
        },
        explanation: 'El respaldo en la economía real o la solidaridad mutua separa la empresa legítima del juego de suma cero.',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: 'La puerta de validez contractual',
    oneLine:
      'El derecho mercantil islámico parte de amplia libertad contractual y filtra cada acuerdo por cuatro puertas: sin riba, sin gharar excesivo, sin maysir y con consentimiento lícito.',
    steps: {
      s1: {
        title: 'La libertad contractual es la regla general',
        explain:
          'Un error común supone que el derecho islámico solo permite una breve lista de contratos antiguos. La mayoría de los juristas establece la licitud por defecto salvo prohibición expresa.',
        ruleCard: {
          gloss: 'Permisividad por defecto en las transacciones',
          ruling: 'Los contratos comerciales nuevos son válidos si evitan las prohibiciones centrales y la injusticia.',
        },
      },
      s2: {
        title: 'Puerta 1: Sin Riba',
        explain:
          'Primera comprobación: ¿incluye el trato interés en un {{qard}} o recargos compuestos sobre deuda vencida? De ser así, la primera luz se pone roja.',
      },
      s3: {
        title: 'Puerta 2: Sin Gharar excesivo',
        explain:
          'Segunda comprobación: ¿están suficientemente definidos objeto, precio y entrega? La ambigüedad menor pasa; la incertidumbre grave activa la alarma de {{gharar}}.',
      },
      s4: {
        title: 'Puerta 3: Sin Maysir',
        explain:
          'Tercera comprobación: ¿hay un intercambio real de bienes o servicios, o una apuesta pura ({{maysir}}) donde la ganancia de uno exige la pérdida de otro?',
      },
      s5: {
        title: 'Puerta 4: Objeto lícito y consentimiento mutuo',
        explain:
          'Última comprobación: ambas partes deben consentir libremente sin coacción ni engaño, y el objeto debe ser lícito (no bienes robados ni artículos prohibidos).',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': 'Contrato predefinido: Venta al contado de portátil — Precio claro, bien entregado, consentimiento mutuo. ¡Pasa las 4 puertas!',
            'interest-loan': 'Contrato predefinido: Préstamo en efectivo al 12% — Falla en la Puerta 1 (Riba).',
            'mystery-box': 'Contrato predefinido: Caja misteriosa sellada — Falla en la Puerta 2 (Gharar excesivo: objeto desconocido).',
            'lottery-ticket': 'Contrato predefinido: Boleto de rifa en efectivo — Falla en la Puerta 3 (Maysir) y Puerta 2 (Gharar).',
            'late-compound': 'Contrato predefinido: Venta a crédito con penalización compuesta por mora — Falla en la Puerta 1 (Riba sobre deuda).',
            'valid-salam': 'Contrato predefinido: Venta a plazo Salam de trigo especificada — ¡Pasa las 4 puertas por sus especificaciones exactas y pago anticipado!',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba',
              i.hasGharar && 'Gharar',
              i.hasMaysir && 'Maysir',
              i.unlawful && 'Objeto / Consentimiento',
            ].filter(Boolean);
            return `Ajustes activos — Bloqueado en: ${fails.join(', ')}.`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: 'Contrato predefinido',
        options: {
          'clean-sale': '1. Venta al contado (Válido)',
          'interest-loan': '2. Préstamo al 12% (Fallo Riba)',
          'mystery-box': '3. Caja misteriosa sellada (Fallo Gharar)',
          'lottery-ticket': '4. Boleto de lotería (Fallo Maysir)',
          'late-compound': '5. Venta + mora compuesta (Riba)',
          'valid-salam': '6. Cosecha Salam definida (Válido)',
        },
      },
      hasRiba: { label: 'Añadir interés / mora compuesta' },
      hasGharar: { label: 'Ocultar especificaciones del bien' },
      hasMaysir: { label: 'Hacer el pago puramente aleatorio' },
      unlawful: { label: 'Coacción / artículo ilícito' },
    },
    schoolsDiffer: [
      {
        topic: 'Amplitud de la libertad contractual para cláusulas añadidas',
        positions: [
          { school: 'Hanbalí (ej. Ibn Taymiyya)', view: 'Adopta el enfoque más amplio: las cláusulas pactadas por las partes son válidas salvo prohibición explícita.' },
          { school: 'Zahirí (histórica)', view: 'La posición más estricta: solo son válidas las estipulaciones nombradas explícitamente en los textos.' },
          { school: 'Hanafí, Malikí, Shafi‘í', view: 'Posturas intermedias que admiten cláusulas siempre que no contradigan la naturaleza del contrato ni creen {{riba}}/{{gharar}}.' },
        ],
      },
    ],
    classicalVsModern:
      'En los tribunales clásicos de qadíes, un contrato viciado era nulo (batil) o subsanable eliminando la cláusula defectuosa (fasid, sobre todo en derecho hanafí). Los bancos islámicos modernos aplican estas puertas mediante comités de sharia y estándares AAOIFI.',
    quiz: {
      q1: {
        prompt: '¿Cuál es el punto de partida para los contratos comerciales según la mayoría de los juristas?',
        options: {
          a: 'Licitud salvo que aplique una prohibición específica (como riba o gharar excesivo)',
          b: 'Todo contrato moderno es ilegal si no existía antes del año 900',
          c: 'Solo se permite el trueque sin dinero',
        },
        explanation: 'La mayoría afirma amplia libertad contractual siempre que se evite riba, gharar grave, maysir y coacción.',
      },
      q2: {
        prompt: '¿Qué puerta bloquearía la venta de un objeto no especificado dentro de una caja cerrada?',
        options: { a: 'Puerta 2: Gharar excesivo', b: 'Puerta 1: Riba al-Nasi’ah', c: 'Ninguna — las cajas misteriosas pasan todas' },
        explanation: 'Vender un objeto indeterminado genera incertidumbre excesiva (gharar).',
      },
      q3: {
        prompt: 'Además de evitar riba, gharar y maysir, ¿qué comprueba la Puerta 4?',
        options: {
          a: 'Consentimiento mutuo libre y objeto lícito',
          b: 'Que el comprador sea un banco',
          c: 'Que el precio se duplique cada año',
        },
        explanation: 'Un contrato válido requiere voluntad libre y un objeto lícito y entregable.',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Sociedades Mudarabah y Musharakah',
    oneLine:
      'Las sociedades islámicas distinguen la inversión de capital único (Mudarabah) de la coempresa de capital mixto (Musharakah), ligando beneficios a proporciones pactadas y pérdidas al capital aportado.',
    steps: {
      s1: {
        title: 'Dos modelos clásicos de financiación participativa',
        explain:
          'Sin préstamos con interés, el comercio islámico recurre a asociaciones: {{mudarabah}} (inversor pasivo + gestor) y {{musharakah}} (coempresa con capital conjunto).',
        ruleCard: {
          gloss: 'Sociedad comanditaria y sociedad de capital mixto',
          ruling: 'Alternativas lícitas al crédito comercial con interés.',
        },
      },
      s2: {
        title: '¿Quién aporta el capital inicial?',
        explain:
          'En {{mudarabah}}, solo el Socio A ({{rabb-al-mal}}) aporta 100.000 de capital y B ({{mudarib}}) gestiona. En {{musharakah}}, ambos aportan capital (ej. 60.000 y 40.000).',
      },
      s3: {
        title: 'Las ganancias se reparten según un porcentaje pactado',
        explain:
          'Ambos contratos prohíben garantizar una suma fija. Los socios acuerdan un reparto porcentual —por ejemplo 60/40— de cualquier ganancia real.',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudarabah' : 'Musharakah';
          if (pnl >= 0) {
            return `${label} (+${out}%): la ganancia de ${pnl.toLocaleString()} se divide ${ratio}% (${Math.round((pnl * ratio) / 100).toLocaleString()}) para A y ${100 - ratio}% (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) para B.`;
          }
          return `${label} (${out}% pérdida): ${type === 'mudarabah' ? 'el Socio A asume el 100% de la pérdida financiera; B pierde su esfuerzo no pagado.' : 'la pérdida de ' + Math.abs(pnl).toLocaleString() + ' se reparte estrictamente 60/40 según capital (60k / 40k).'}`;
        },
      },
      s4: {
        title: 'Las pérdidas siguen la propiedad del capital',
        explain:
          'Sin negligencia culpable, toda pérdida financiera sigue estrictamente la cuota de capital: 100% al inversor en {{mudarabah}}, o a prorrata (ej. 60/40) en {{musharakah}}.',
      },
      s5: {
        title: 'Musharakah decreciente en vivienda moderna',
        explain:
          'Los bancos islámicos adaptan la {{musharakah}} como «Musharakah decreciente» para vivienda: banco y comprador copropietan la casa y el comprador paga alquiler mientras compra gradualmente la cuota del banco.',
      },
    },
    interaction: {
      kind: {
        label: 'Tipo de sociedad',
        options: {
          mudarabah: 'Mudarabah (capital 100% / 0%)',
          musharakah: 'Musharakah (capital 60% / 40%)',
        },
      },
      ratio: { label: 'Cuota de beneficio del socio A' },
      outcome: { label: 'Resultado del negocio' },
    },
    schoolsDiffer: [
      {
        topic: '¿Puede diferir la cuota de ganancia de la cuota de capital en Musharakah?',
        positions: [
          { school: 'Hanafí y Hanbalí', view: 'Permiten que el reparto de ganancias difiera del aporte si un socio asume trabajo extra (las pérdidas siguen siempre el capital).' },
          { school: 'Malikí y Shafi‘í', view: 'Exigen por lo general que tanto ganancias como pérdidas guarden proporción exacta con el capital aportado.' },
        ],
      },
    ],
    classicalVsModern:
      'Mudarabah y Musharakah impulsaron las caravanas de la Ruta de la Seda y el Mediterráneo. Los bancos modernos las usan menos en pymes por costes de supervisión y prefieren Musharakah decreciente en vivienda y proyectos.',
    verify: {
      'hanafi-profit-ratio': 'Condiciones exactas que limitan en derecho hanafí cuándo un socio pasivo puede superar su cuota de capital.',
    },
    quiz: {
      q1: {
        prompt: '¿Cuál es la diferencia clave entre Mudarabah y Musharakah?',
        options: {
          a: 'En Mudarabah solo uno aporta el capital; en Musharakah ambos socios aportan capital',
          b: 'Mudarabah cobra interés fijo; Musharakah no',
          c: 'Musharakah prohíbe repartir ganancias',
        },
        explanation: 'Mudarabah combina capital pasivo y gestión; Musharakah reúne aportaciones conjuntas de capital.',
      },
      q2: {
        prompt: 'Si una Musharakah (60% / 40% capital) pierde 10.000 sin negligencia, ¿cómo se reparte la pérdida?',
        options: {
          a: 'Según el porcentaje de ganancia libremente elegido',
          b: '6.000 por A y 4.000 por B (estrictamente según capital)',
          c: '100% por el gestor',
        },
        explanation: 'En todo el fiqh mayoritario, la pérdida en Musharakah sigue estrictamente la proporción de capital.',
      },
      q3: {
        prompt: '¿Cómo funciona la Musharakah decreciente en financiación inmobiliaria islámica?',
        options: {
          a: 'Banco y cliente copropietan la vivienda; el cliente paga alquiler y adquiere poco a poco las participaciones del banco',
          b: 'El cliente nunca llega a ser propietario',
          c: 'El banco presta dinero a interés variable',
        },
        explanation: 'Cada cuota combina alquiler sobre la parte restante del banco y compra progresiva de capital.',
      },
    },
  },

  'm2-3-ijara': {
    title: 'Ijara: arrendar el uso manteniendo la propiedad',
    oneLine:
      'En la Ijara, el propietario conserva el título legal y asume riesgos estructurales mayores mientras arrienda el uso útil (usufructo) del bien por una renta acordada.',
    steps: {
      s1: {
        title: 'Vender el uso, no el bien en sí',
        explain:
          '{{ijara}} consiste en arrendar la utilidad (usufructo) de un activo por un plazo y alquiler definidos. Al conservar el propietario el título, el pago remunera el uso real del bien.',
        ruleCard: {
          gloss: 'Arrendamiento de usufructo o servicios',
          ruling: 'Lícita cuando el bien, el plazo y la renta están claramente establecidos.',
        },
      },
      s2: {
        title: 'El uso fluye; el título permanece anclado',
        explain:
          'El arrendatario conduce el vehículo y abona la renta, mientras la propiedad permanece en el arrendador —a diferencia de un préstamo, donde el prestatario es dueño desde el primer día.',
      },
      s3: {
        title: '¿Quién paga si el bien se avería o se destruye?',
        explain:
          'La propiedad conlleva responsabilidad: el arrendador asume reparaciones estructurales y pérdida total fortuita. El inquilino paga combustible habitual y daños por mal uso.',
        ruleCard: {
          gloss: 'El derecho al ingreso sigue a la carga del riesgo',
          ruling: 'El arrendador debe cubrir reparaciones vinculadas a la propiedad para justificar la renta.',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return 'Fallo estructural / de propiedad: paga el dueño (arrendador); si el bien queda inutilizable sin culpa del arrendatario, cesa el alquiler.';
          }
          if (dmg === 'misuse') {
            return 'Mal uso / negligencia del arrendatario: el arrendatario responde por las reparaciones derivadas de su descuido.';
          }
          return 'Seleccione un incidente de mantenimiento arriba para comprobar quién asume el coste de reparación.';
        },
      },
      s4: {
        title: 'Ijara wa Iqtina: arrendamiento con transferencia final',
        explain:
          'Los bancos islámicos suelen acompañar el contrato con una promesa separada de donación o venta final ({{ijara-wa-iqtina}}). Fusionarlos en un único vínculo simultáneo genera debate.',
        ruleCard: {
          gloss: 'Arrendamiento que concluye en transmisión de dominio',
          ruling: 'Permitido bajo AAOIFI si la transferencia ocurre mediante acto separado de donación o compraventa.',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? 'Modo arrendamiento-adquisición activo: al término del plazo, un acto separado de donación o venta transfiere el título al cliente.'
            : 'Modo Ijara simple activo: al finalizar el arrendamiento, el vehículo vuelve al propietario.',
      },
      s5: {
        title: 'Cómo revisan los bancos la renta a largo plazo',
        explain:
          'En arrendamientos inmobiliarios de 15 a 25 años, los bancos suelen reajustar la renta cada 1–3 años según un índice de referencia —generando debate sobre su cercanía con tipos variables.',
      },
    },
    interaction: {
      mode: {
        label: 'Modelo de arrendamiento',
        options: {
          plain: 'Ijara simple (vuelve al dueño)',
          iqtina: 'Ijara wa Iqtina (traspaso final)',
        },
      },
      damageType: {
        label: 'Probar incidente técnico',
        options: {
          none: 'Funcionamiento normal',
          structural: 'Avería grave de motor / techo',
          misuse: 'Daño por descuido del usuario',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Combinar arrendamiento y transmisión futura de propiedad',
        positions: [
          { school: 'AAOIFI y muchos comités contemporáneos', view: 'Permiten {{ijara-wa-iqtina}} siempre que el contrato de arrendamiento y la escritura final de venta/donación sean jurídicamente independientes.' },
          { school: 'Críticos y postura clásica estricta', view: 'Advierten contra enlazar dos contratos interdependientes o trasladar de hecho el mantenimiento mayor al inquilino.' },
        ],
      },
    ],
    classicalVsModern:
      'Clásicamente la Ijara regía contratación de trabajo, viviendas y bestias de carga con mantenimiento mayor a cargo del dueño. Los bancos modernos la adaptaron al leasing de inmuebles y equipos.',
    verify: {
      'ijara-transfer': 'Requisitos exactos de redacción que separan el arrendamiento de la transmisión final en la norma AAOIFI n.º 9.',
    },
    quiz: {
      q1: {
        prompt: 'En una Ijara válida, ¿quién asume las reparaciones estructurales graves para mantener útil el bien?',
        options: { a: 'El propietario (arrendador)', b: 'Siempre el arrendatario incluso por defectos ocultos', c: 'Ninguna parte' },
        explanation: 'Al conservar el dominio y cobrar renta, el arrendador responde por el mantenimiento estructural.',
      },
      q2: {
        prompt: '¿Qué diferencia a Ijara wa Iqtina de la Ijara simple?',
        options: {
          a: 'Culmina con un acto separado de donación o venta que transfiere la propiedad al cliente',
          b: 'Prohíbe cobrar renta',
          c: 'Convierte el contrato en préstamo en efectivo',
        },
        explanation: 'Ijara wa Iqtina combina arrendamiento con una transferencia separada al finalizar el contrato.',
      },
      q3: {
        prompt: '¿Cuándo responde el arrendatario por daños en el bien arrendado?',
        options: {
          a: 'Cuando existe negligencia o mal uso demostrado por su parte',
          b: 'Nunca, bajo ninguna circunstancia',
          c: 'Cada vez que cambian los tipos de interés globales',
        },
        explanation: 'El arrendatario custodia el bien y responde de daños causados por descuido o abuso.',
      },
    },
  },

  'm2-4-salam': {
    title: 'Salam: financiación agrícola anticipada',
    oneLine:
      'Salam permite que un comprador pague hoy íntegramente bienes estandarizados que se entregarán en una cosecha futura — dando capital de trabajo al agricultor sin préstamo con interés.',
    steps: {
      s1: {
        title: 'Por qué los agricultores necesitan efectivo antes de cosechar',
        explain:
          'El agricultor necesita dinero en la siembra para semillas y riego antes de que exista el cultivo. Pedir prestado con interés activa {{riba}}; vender una cosecha vaga activa {{gharar}}.',
      },
      s2: {
        title: 'Pago íntegro por adelantado en el contrato',
        explain:
          'En {{salam}}, el comprador entrega el 100% del precio al contado al firmar (regla mayoritaria). A cambio, el productor asume la obligación de entregar un volumen definido en la cosecha.',
        ruleCard: {
          gloss: 'Venta a futuro prepagada de bienes fungibles definidos',
          ruling: 'Excepción lícita a la venta de lo inexistente si se paga al contado y se especifica con rigor.',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `Desembolso inicial: ${tons} toneladas × ${price}/ton = ${(tons * price).toLocaleString()} pagados en la firma.`;
        },
      },
      s3: {
        title: 'Especificaciones estrictas eliminan el Gharar',
        explain:
          'Para evitar {{gharar}}, el contrato debe detallar variedad, grado de calidad, peso o volumen exacto, fecha y lugar de entrega — sobre bienes fungibles no ligados a una sola parcela.',
        dynamicNote: (i) =>
          i.vagueSpec
            ? 'DEFECTUOSO: ¡con especificaciones vagas el contrato Salam falla por gharar excesivo!'
            : 'VÁLIDO: variedad (trigo rojo duro), grado 1, tonelaje exacto y fecha de entrega están fijados.',
      },
      s4: {
        title: 'Entrega en la cosecha sin deuda compuesta',
        explain:
          'Al llegar la cosecha, el agricultor entrega los sacos pactados en el almacén. Si su finca rinde menos, completa con grano de igual grado en el mercado.',
      },
      s5: {
        title: 'Salam paralelo en financiación de materias primas',
        explain:
          'Los bancos islámicos usan «Salam paralelo»: compran por adelantado al productor en un contrato y venden a plazo equivalente en un segundo contrato totalmente independiente.',
      },
    },
    interaction: {
      tons: { label: 'Cantidad' },
      price: { label: 'Precio por tonelada' },
      vagueSpec: { label: 'Especificaciones vagas' },
    },
    schoolsDiffer: [
      {
        topic: '¿Debe abonarse el precio del Salam de inmediato en la sesión del contrato?',
        positions: [
          { school: 'Hanafí, Shafi‘í, Hanbalí', view: 'Exigen pago íntegro en la sesión contractual para no intercambiar deuda futura por deuda futura.' },
          { school: 'Malikí', view: 'Permiten un breve margen de hasta unos tres días (o costumbre local) sin incremento de precio.' },
        ],
      },
    ],
    classicalVsModern:
      'Clásicamente el Salam financió dátiles, cereales y caravanas en Medina. Hoy bancos y cooperativas agrarias aplican Salam y Salam paralelo para financiar insumos y cosechas.',
    quiz: {
      q1: {
        prompt: '¿Cómo ayuda el Salam a un agricultor sin recurrir a un préstamo con interés?',
        options: {
          a: 'El comprador paga 100% por adelantado por cosechas especificadas que se entregarán después',
          b: 'El agricultor pide efectivo al 12% de interés tras cosechar',
          c: 'No se fijan ni precio ni cantidad de antemano',
        },
        explanation: 'El pago anticipado aporta liquidez hoy contra una entrega futura estandarizada.',
      },
      q2: {
        prompt: '¿Qué sucede con un contrato Salam si calidad y cantidad quedan vagas?',
        options: {
          a: 'Resulta defectuoso por gharar excesivo',
          b: 'El comprador elige cualquier volumen al doble de precio',
          c: 'No pasa nada',
        },
        explanation: 'La especificación exacta de tipo, grado, cantidad y fecha es obligatoria.',
      },
      q3: {
        prompt: '¿En qué difiere la escuela malikí sobre el pago inicial en el Salam?',
        options: {
          a: 'Admite hasta ~3 días tras la firma mientras otras exigen pago inmediato',
          b: 'Prohíbe totalmente el Salam',
          c: 'Permite pagar todo después de la cosecha',
        },
        explanation: 'Hanafíes, shafi‘íes y hanbalíes exigen pago en el acto; los malikíes admiten breve demora.',
      },
    },
  },

  'm2-5-istisna': {
    title: 'Istisna’: fabricación e hitos de obra',
    oneLine:
      'Istisna’ permite encargar edificios o maquinaria fabricados a medida con pagos escalonados por hitos de avance en lugar de pagar todo por adelantado.',
    steps: {
      s1: {
        title: 'Encargar algo que aún no existe',
        explain:
          'A diferencia de comprar inventario ya hecho, barcos, equipos o edificios deben fabricarse por encargo. {{istisna}} fija planos y especificaciones antes de empezar.',
        ruleCard: {
          gloss: 'Contrato de fabricación o construcción',
          ruling: 'Válido con especificaciones claras; pago al contado, por hitos o diferido.',
        },
      },
      s2: {
        title: 'Cómo difiere Istisna’ de Salam',
        explain:
          '{{salam}} exige generalmente 100% al contado para bienes genéricos. Desarrollado desde el {{istihsan}} hanafí, {{istisna}} permite pagos escalonados conforme avanza la obra.',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Modo Istisna’ por hitos: ${m} de 4 plantas construidas (${m * 25}% liberado tras inspección).`
            : `Modo todo anticipado (tipo Salam): 100% pagado en el paso 0 para ${m} de 4 plantas — mayor riesgo de contraparte para el cliente.`;
        },
      },
      s3: {
        title: 'Inspección por hitos y desembolso gradual',
        explain:
          'Cada etapa verificada —cimientos, estructura, instalaciones, entrega— desbloquea un pago, reduciendo el riesgo de pagar por adelantado una obra inconclusa.',
      },
      s4: {
        title: '¿Quién asume el riesgo de obra y defectos?',
        explain:
          'Hasta la entrega aprobada, el fabricante asume riesgo de materiales, daños en obra y defectos. Tras la entrega conforme, el riesgo pasa al comprador.',
      },
      s5: {
        title: 'Istisna’ paralelo en financiación de infraestructuras',
        explain:
          'Los bancos suelen usar {{istisna}} paralelo para hospitales, centrales o viviendas: un contrato con el constructor y un segundo contrato independiente con el comprador final.',
      },
    },
    interaction: {
      milestones: { label: 'Hitos de obra' },
      payMode: {
        label: 'Calendario de pagos',
        options: {
          staged: 'Hitos por avance (Istisna’)',
          upfront: 'Todo al inicio (tipo Salam)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Reconocimiento clásico de Istisna’ como contrato autónomo',
        positions: [
          { school: 'Hanafí', view: 'Reconoce {{istisna}} como contrato independiente válido por {{istihsan}} y costumbre ({{urf}}).' },
          { school: 'Malikí, Shafi‘í, Hanbalí (clásico)', view: 'Asimilaban la fabricación a {{salam}} (pago total inicial) o {{ijara}} (solo mano de obra); muchos modernos adoptan la vía hanafí.' },
        ],
      },
    ],
    classicalVsModern:
      'Clásicamente Istisna’ cubría artesanos, aperos y barcos por encargo. Hoy la norma AAOIFI n.º 11 regula grandes contratos de construcción y sukuk al-istisna’.',
    verify: {
      'istisna-standard': 'Límites exactos para cláusulas penales por demora en la norma AAOIFI n.º 11.',
    },
    quiz: {
      q1: {
        prompt: '¿En qué se diferencia la forma de pago en Istisna’ respecto a Salam?',
        options: {
          a: 'Istisna’ permite pagos escalonados por hitos o diferidos, mientras Salam suele exigir pago total al inicio',
          b: 'Istisna’ prohíbe pagar hasta 10 años después de entregar',
          c: 'No hay diferencia',
        },
        explanation: 'La flexibilidad de pagos escalonados hace al Istisna’ idóneo para grandes obras e ingeniería.',
      },
      q2: {
        prompt: '¿Qué escuela clásica estableció originalmente el Istisna’ como contrato independiente?',
        options: { a: 'Hanafí', b: 'Zahirí', c: 'Common Law inglés' },
        explanation: 'Los juristas hanafíes lo validaron mediante istihsan y costumbre mercantil.',
      },
      q3: {
        prompt: 'Antes de la inspección final y entrega, ¿quién asume el riesgo de daño o defecto en la obra?',
        options: {
          a: 'El fabricante / constructor',
          b: 'El comprador antes de recibir llaves',
          c: 'El ayuntamiento local',
        },
        explanation: 'Mientras el bien no sea terminado y entregado, el riesgo permanece en el constructor.',
      },
    },
  },
};
