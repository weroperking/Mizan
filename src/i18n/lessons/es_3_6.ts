import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const ES_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: 'Zakat: umbral del Nisab y distribución',
    oneLine:
      'La zakat es una obligación anual del 2,5 % sobre ahorros netos y existencias comerciales mantenidas por encima de un umbral (nisab) durante un año lunar (hawl), destinada a ocho categorías.',
    steps: {
      s1: {
        title: 'Un deber obligatorio, no una simple limosna opcional',
        explain:
          'La {{zakat}} es una obligación patrimonial en el islam diseñada para hacer circular el ahorro inactivo y sostener a los vulnerables en lugar de acumular riqueza.',
        ruleCard: {
          gloss: 'Tributo anual obligatorio sobre patrimonio computable',
          ruling: 'Obligatorio al 2,5 % sobre efectivo e inventario por encima del nisab tras un año lunar.',
        },
      },
      s2: {
        title: 'Paso 1: Comprobar el umbral del Nisab',
        explain:
          'Solo tributa el patrimonio neto que supera el {{nisab}}. Clásicamente equivale a unos 85 g de oro o 595 g de plata tras deducir deudas exigibles.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? 'nisab de oro' : 'nisab de plata';
          return `Patrimonio neto computable: $${z.net.toLocaleString()} frente a ${stdLabel} (~$${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Supera el nisab.' : 'Por debajo del nisab — zakat debida = 0.'}`;
        },
      },
      s3: {
        title: 'Paso 2: Un año lunar completo (Hawl)',
        explain:
          'Los activos deben mantenerse sobre el {{nisab}} durante un año lunar ({{hawl}}). Vivienda habitual, herramientas y reglas agrícolas o ganaderas siguen normas distintas.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return 'Hawl NO cumplido: 0 zakat debida hasta completar un año lunar sobre el nisab.';
          return z.aboveNisab
            ? `Hawl cumplido y umbral superado: 2,5 % debido = $${z.due.toLocaleString()}.`
            : 'Hawl cumplido, pero patrimonio neto bajo el nisab: 0 zakat debida.';
        },
      },
      s4: {
        title: 'Paso 3: El 2,5 % fluye a ocho canales',
        explain:
          'Cuando es exigible, ese 2,5 % nutre ocho categorías coránicas: pobres, indigentes, recaudadores, corazones por reconciliar, liberación de cautivos, endeudados, causas de bien público/espirituales y viajeros varados.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `Distribuyendo $${z.due.toLocaleString()} entre los ocho canales (~$${Math.round(z.due / 8).toLocaleString()} por canal de forma ilustrativa).`
            : 'Sin cuota exigible con estos importes — supere el nisab y active el hawl para ver el reparto.';
        },
      },
      s5: {
        title: 'Activos modernos: acciones, jubilación y joyería',
        explain:
          'Los estándares actuales aplican 2,5 % a saldos bancarios y criptoactivos, y al valor de mercado en acciones de compraventa o en torno al 25–30 % de activos zakatables en inversión a largo plazo.',
      },
    },
    interaction: {
      cash: { label: 'Efectivo y ahorros' },
      goldSilver: { label: 'Oro / plata' },
      tradeStock: { label: 'Inventario comercial' },
      debts: { label: 'Deudas exigibles' },
      hawl: { label: 'Mantenido 1 año lunar (Hawl)' },
      nisabStd: {
        label: 'Referencia de Nisab',
        options: { silver: 'Plata (~595 g)', gold: 'Oro (~85 g)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Referencia de Oro vs. Plata para el nisab del ahorro',
        positions: [
          { school: 'Hanafí y eruditos orientados al bienestar social', view: 'Usan el {{nisab}} de plata más bajo (~595 g) para ampliar la ayuda destinada a los necesitados.' },
          { school: 'Numerosos consejos modernos', view: 'Adoptan el {{nisab}} de oro (~85 g) como umbral más estable de capacidad económica actual.' },
        ],
      },
      {
        topic: 'Joyería personal de oro y plata de uso habitual',
        positions: [
          { school: 'Malikí, Shafi‘í, Hanbalí', view: 'Eximen la joyería personal usada regularmente para adorno.' },
          { school: 'Hanafí', view: 'Incluyen joyas de oro y plata por encima del {{nisab}} en el cálculo anual.' },
        ],
      },
    ],
    classicalVsModern:
      'Históricamente la zakat pasaba por el Bayt al-Mal y la distribución local. Hoy algunos Estados la recaudan por ley (Arabia Saudí, Pakistán, Malasia), mientras que en la mayoría de países cada persona la calcula y entrega directamente o mediante ONG.',
    verify: {
      'nisab-values': 'Equivalencias exactas en gramos (~85 g oro / ~595 g plata) y conversión al precio vigente.',
      'debt-deduction': 'Diferencias doctrinales sobre deducir deudas a largo plazo frente a cuotas corrientes.',
      'quran-9-60': 'Cita textual exacta de Corán 9:60 con las ocho categorías beneficiarias.',
    },
    quiz: {
      q1: {
        prompt: '¿Cuál es la tasa anual estándar de zakat sobre efectivo, oro/plata e inventario comercial?',
        options: { a: '2,5 %', b: '20 %', c: '10 % sobre todo salario personal' },
        explanation: 'Efectivo y mercancías sobre el nisab tras un año pagan 2,5 % (cultivos y ganado tienen otras tasas).',
      },
      q2: {
        prompt: '¿Cuándo NO se debe zakat aunque alguien tenga 4.000 $ en efectivo?',
        options: {
          a: 'Si su patrimonio neto queda bajo el umbral del nisab elegido o no ha pasado un año lunar (hawl)',
          b: 'Siempre que viva en una ciudad',
          c: 'El efectivo nunca paga zakat',
        },
        explanation: 'Deben cumplirse ambas condiciones: superar el nisab y mantenerlo durante un año lunar completo.',
      },
      q3: {
        prompt: '¿Cuántas categorías receptoras están fijadas para asignar la zakat?',
        options: {
          a: 'Dos categorías',
          b: 'Ocho categorías (pobres, indigentes, endeudados, viajeros varados, etc.)',
          c: 'Presupuestos viales generales sin límite',
        },
        explanation: 'El fiqh clásico restringe el destino de la zakat a esas ocho categorías específicas.',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Waqf: fundaciones benéficas perpetuas',
    oneLine:
      'Un waqf inmoviliza permanentemente un activo productivo en fideicomiso para que sus rentas anuales financien escuelas, hospitales o servicios cívicos durante generaciones.',
    steps: {
      s1: {
        title: 'Proteger el capital, gastar solo el fruto',
        explain:
          'El {{waqf}} separa el patrimonio perpetuo de su renta periódica. Una vez dotados, tierras, locales o huertos no pueden venderse, heredarse ni confiscarse.',
        ruleCard: {
          gloss: 'Fideicomiso benéfico perpetuo',
          ruling: 'El principal permanece intacto en fideicomiso; el rendimiento neto financia el fin fijado por el fundador.',
        },
      },
      s2: {
        title: 'Cómo financiaban servicios las ciudades históricas',
        explain:
          'En las ciudades islámicas clásicas, mercaderes y gobernantes dotaban bazares, granjas y baños para costear hospitales gratuitos, comedores, bibliotecas y universidades como al-Qarawiyyin y al-Azhar.',
      },
      s3: {
        title: 'Donación única vs. Waqf a 100 años',
        explain:
          'Una donación ordinaria consume su capital al instante. Un {{waqf}} genera ingresos año tras año (ej. 5 % anual) y supera el impacto acumulado de la donación simple tras 20 años.',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `Donación única en el año ${yr}: 100.000 $ gastados de una vez en el año 1; capital restante = 0 $, impacto total = 100.000 $.`;
          }
          return `Waqf en el año ${yr}: los 100.000 $ de capital siguen intactos; al 5 %/año, la financiación acumulada suma $${waqfTotal.toLocaleString()}.`;
        },
      },
      s4: {
        title: 'Administradores (Mutawallis) y rigidez de la escritura',
        explain:
          'Un administrador ({{mutawalli}}) gestiona el bien y paga primero su mantenimiento antes de distribuir el excedente. Clásicamente la escritura era casi inalterable: protegía contra confiscaciones, pero daba poca flexibilidad.',
      },
      s5: {
        title: 'Waqf frente a fundaciones modernas',
        explain:
          'Las fundaciones modernas poseen personalidad jurídica y reasignan carteras libremente. Las leyes actuales adaptan el {{waqf}} —mediante waqf monetario y Sukuk al-Waqf— para recuperar esa agilidad.',
      },
    },
    interaction: {
      years: { label: 'Horizonte temporal' },
      model: {
        label: 'Modelo',
        options: { waqf: 'Waqf (capital preservado)', donation: 'Donación única (gastada una vez)' },
      },
    },
    schoolsDiffer: [
      {
        topic: '¿Es un waqf inmediatamente irrevocable y se permite el «waqf monetario»?',
        positions: [
          { school: 'Abu Hanifa vs. sus discípulos y mayoría', view: 'Abu Hanifa admitió inicialmente revocarlo antes de morir; Abu Yusuf, al-Shaybani y la mayoría malikí/shafi‘í/hanbalí lo consideraron irrevocable desde su declaración.' },
          { school: 'Hanafíes otomanos y consejos modernos vs. restricción temprana', view: 'Obras tempranas limitaban el waqf a inmuebles, mientras tribunales otomanos y consejos actuales avalan el waqf monetario preservando el principal.' },
        ],
      },
    ],
    classicalVsModern:
      'En el apogeo otomano, los waqfs sostenían gran parte de escuelas, hospitales y redes de agua fuera del presupuesto fiscal. En los siglos XIX–XX muchos Estados los nacionalizaron; hoy los fondos waqf monetarios impulsan su renacimiento.',
    verify: {
      'hanafi-irrevocability': 'Detalles del debate hanafí temprano entre Abu Hanifa y sus dos discípulos principales.',
      'waqf-universities': 'Fechas fundacionales y escrituras tempranas de al-Qarawiyyin (859) y al-Azhar (970).',
    },
    quiz: {
      q1: {
        prompt: '¿Qué ocurre con el activo principal (huerto o edificio) dentro de un waqf?',
        options: {
          a: 'Se conserva perpetuamente en fideicomiso y solo se gasta la renta generada',
          b: 'Se vende el primer año y se gasta de inmediato',
          c: 'Se reparte cada año entre primos lejanos',
        },
        explanation: 'El waqf preserva el principal inalienable y distribuye los rendimientos periódicos a la causa.',
      },
      q2: {
        prompt: '¿Qué disyuntiva generó a lo largo de los siglos la rigidez de las escrituras clásicas de waqf?',
        options: {
          a: 'Protegía los bienes frente a confiscaciones, pero dificultaba adaptarlos a nuevas necesidades urbanas',
          b: 'Prohibía construir escuelas',
          c: 'Cobraba intereses al fundador',
        },
        explanation: 'La inmutabilidad blindaba contra expropiaciones aunque limitaba la reasignación económica.',
      },
      q3: {
        prompt: '¿Quién gestiona un waqf y atiende su mantenimiento antes de repartir rendimientos?',
        options: { a: 'El mutawalli (administrador)', b: 'Un corredor de bolsa', c: 'El comprador de una Murabaha' },
        explanation: 'El mutawalli administra los bienes, costea la conservación y entrega los excedentes.',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Mirath: cuotas sucesorias fijas (‘Ilm al-Fara’id)',
    oneLine:
      'El derecho sucesorio islámico limita los legados voluntarios a un tercio para no herederos y reparte el resto según fracciones coránicas fijas entre cónyuges, padres e hijos.',
    steps: {
      s1: {
        title: 'Deudas y legados preceden a los herederos',
        explain:
          'Antes de dividir el caudal ({{mirath}}), se pagan gastos funerarios y deudas. Un testamento ({{wasiyyah}}) puede legar hasta un tercio (1/3) a no herederos; más requiere acuerdo de los herederos.',
        ruleCard: {
          gloss: 'Legado voluntario hasta un tercio',
          ruling: 'Limitado a 1/3 del patrimonio neto para no herederos; legar a un heredero requiere consentimiento.',
        },
      },
      s2: {
        title: 'Cónyuges y padres reciben fracciones fijas',
        explain:
          'Cónyuges y progenitores tienen cuotas fijas ({{faraid}}) según haya descendencia: esposo 1/2 (o 1/4 con hijos), esposa 1/4 (o 1/8) y madre 1/3 (o 1/6).',
      },
      s3: {
        title: 'Los hijos y la proporción 2:1',
        explain:
          'Sin hijos varones, una hija única toma 1/2 y dos o más hijas comparten 2/3. Con hijos varones, hijos e hijas comparten el resto en proporción 2:1 — ligada clásicamente al deber masculino de manutención familiar.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return '‘Awl aplicado: la suma de cuotas fijas superó el 100 %, por lo que todas las fracciones se redujeron proporcionalmente.';
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return 'Este caso requiere revisión especialista (Radd, Umariyyatayn, hermanos/abuelos o selección vacía).';
          }
          const labels: Record<string, string> = {
            husband: 'Esposo',
            wife: 'Esposa',
            mother: 'Madre',
            father: 'Padre',
            sons: 'Hijos',
            daughters: 'Hijas',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label}: ${s.fractionLabel} ($${s.amount.toLocaleString()})`)
            .join(' | ');
        },
      },
      s4: {
        title: 'Cuando las cuotas superan el 100 %: ‘Awl',
        explain:
          'A veces las cuotas fijas suman más del 100 % —ej. esposo (1/4), dos hijas (2/3), madre (1/6) y padre (1/6) = 15/12. Mediante {{awl}}, la mayoría reduce cada cuota proporcionalmente.',
        ruleCard: {
          gloss: 'Reducción proporcional cuando las cuotas superan 1',
          ruling: 'El consenso suní mayoritario ajusta a la baja todas las fracciones fijas.',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '¡‘Awl activo! Cada cuota fija se reduce proporcionalmente para sumar exactamente 100 %.';
          return 'Pruebe activar Esposo + Madre + Padre con Hijos = 0 e Hijas = 2 para activar ‘Awl en vivo.';
        },
      },
      s5: {
        title: 'Casos complejos requieren un especialista',
        explain:
          'Excedentes sin residuario ({{radd}}), cónyuge + ambos padres sin hijos (Umariyyatayn) o hermanos/abuelos siguen reglas detalladas; esta herramienta los señala en lugar de improvisar.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? 'Este caso queda marcado para revisión por un especialista en derecho sucesorio.'
            : 'Pruebe activar Esposo + 1 Hija (sin hijos varones) para ver la alerta de Radd.';
        },
      },
    },
    interaction: {
      estate: { label: 'Caudal neto' },
      wasiyyah: { label: 'Testamento (≤ 1/3)' },
      husband: { label: 'Esposo' },
      wife: { label: 'Esposa' },
      mother: { label: 'Madre' },
      father: { label: 'Padre' },
      sons: { label: 'Hijos' },
      daughters: { label: 'Hijas' },
      outOfScope: { label: 'Hermanos / abuelos / casos debatidos' },
    },
    schoolsDiffer: [
      {
        topic: 'Reducción proporcional (‘Awl) y retorno de remanente (Radd)',
        positions: [
          { school: 'Mayoría suní', view: 'Aplica {{awl}} proporcional cuando las cuotas pasan de 1 y {{radd}} a los herederos forzosos (excluyendo o restringiendo al cónyuge).' },
          { school: 'Relato atribuido a Ibn Abbas y escuela ya‘farí', view: 'La jurisprudencia ya‘farí rechaza {{awl}} y descuenta cualquier déficit de herederos concretos (hijas, hermanas) y no de cónyuges o padres.' },
        ],
      },
      {
        topic: 'Proporción 2:1 entre hijos de igual grado',
        positions: [
          { school: 'Fundamento clásico', view: 'Vincula la doble porción del varón con su obligación legal vinculante de {{nafaqah}} (sostenimiento del hogar), mientras la mujer conserva sus bienes para sí.' },
          { school: 'Debates actuales', view: 'Juristas y reformadores debaten cambios en los roles económicos; muchos Estados mantienen las cuotas fijas o utilizan donaciones en vida.' },
        ],
      },
    ],
    classicalVsModern:
      'En la mayoría de países de mayoría musulmana —incluso con códigos mercantiles seculares— los tribunales de familia aplican versiones codificadas de las cuotas coránicas, protegiendo al menos dos tercios de la herencia para parientes.',
    verify: {
      'wasiyyah-consent': 'Matices entre escuelas sobre cuándo deben consentir los herederos un legado superior a 1/3.',
      'umariyyatayn-scope': 'Los dos casos Umariyyatayn (cónyuge + padre + madre sin hijos), donde la madre recibe 1/3 del remanente.',
      'awl-ibn-abbas': 'Relatos históricos sobre la oposición de Ibn Abbas al mecanismo de ‘awl.',
    },
    quiz: {
      q1: {
        prompt: '¿Qué parte máxima de un caudal neto puede legarse normalmente por testamento (wasiyyah) a un no heredero sin acuerdo de los herederos?',
        options: { a: 'Hasta un tercio (1/3)', b: '100 % a cualquier fundación', c: '0 % — los testamentos están prohibidos' },
        explanation: 'Los legados tras deudas tienen un tope de 1/3 para proteger las legítimas familiares.',
      },
      q2: {
        prompt: 'Cuando las cuotas fijas suman más del 100 % (ej. esposo + 2 hijas + ambos padres), ¿qué mecanismo usa la mayoría suní?',
        options: {
          a: '‘Awl — reducir proporcionalmente todas las cuotas fijas',
          b: 'Pedir un préstamo bancario',
          c: 'Dar todo al hijo menor',
        },
        explanation: 'El ‘awl amplía el denominador común para reajustar todas las fracciones al 100 %.',
      },
      q3: {
        prompt: '¿Qué ocurre si solo sobreviven una esposa y un único hijo varón (sin testamento ni deudas)?',
        options: {
          a: 'La esposa recibe 1/8 y el hijo recibe los 7/8 restantes como residuario',
          b: 'La esposa recibe 1/2 y el hijo 1/2',
          c: 'El Estado confisca los bienes',
        },
        explanation: 'Con descendencia, la esposa toma 1/8 y el hijo recibe el remanente de 7/8.',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Bayt al-Mal: la tesorería pública histórica',
    oneLine:
      'La teoría fiscal islámica clásica separaba los ingresos del Estado en cuentas finalistas —distinguiendo la zakat reservada a los pobres de impuestos agrarios, aduanas y rentas generales.',
    steps: {
      s1: {
        title: 'Fideicomiso público, no bolsillo del gobernante',
        explain:
          'El {{bayt-al-mal}} («Casa de la Riqueza») funcionaba como tesoro público. Los juristas recalcaban que pertenecía a la comunidad y prohibían al gobernante tratarlo como patrimonio privado.',
        ruleCard: {
          gloss: 'La tesorería pública clásica',
          ruling: 'Administrada como fideicomiso público de cuentas separadas y no como arca personal del príncipe.',
        },
      },
      s2: {
        title: 'Cajas separadas según origen del ingreso',
        explain:
          'En lugar de un fondo único mezclado, los juristas separaban {{zakat}} (restringida a ocho destinos) de rentas generales como {{kharaj}}, {{fay}}, {{ushr}} y {{jizya}}.',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Canal Zakat: 2,5 % sobre musulmanes pudientes, restringido legalmente a 8 categorías en cuenta aparte.',
            kharaj: 'Fay’ y Kharaj: tributos sobre tierras agrícolas y estatales para pagar jueces, ejército, riego y caminos.',
            ushr: '‘Ushr: diezmo agrícola del 5–10 % (según riego) y aranceles comerciales.',
            jizya: 'Jizya: capitación histórica escalonada sobre varones adultos no musulmanes aptos, vinculada a exención militar y protección (tasas variables según época).',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: 'Libros contables paralelos (Jarida)',
        explain:
          'Los secretarios fiscales abasíes llevaban registros detallados que contrastaban ingresos y desembolsos para frenar la malversación.',
      },
      s4: {
        title: '¿Adónde iban las rentas generales?',
        explain:
          'Mientras la {{zakat}} servía a pobres y deudores, los fondos generales financiaban sueldos de jueces ({{qadi}}), maestros, soldados, posadas de caravanas, pozos y puentes.',
      },
      s5: {
        title: 'Teoría clásica frente a práctica fiscal dinástica',
        explain:
          'En la práctica, dinastías posteriores esquivaron a veces estos límites imponiendo peajes extracanónicos ({{mukus}}) o arrendando impuestos en guerras.',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? 'Enfoque presupuestario moderno: la mayoría de Estados centraliza impuestos y deuda en un fondo único, mientras el Bayt al-Mal compartimentaba cuentas.'
            : 'Enfoque clásico finalista: la separación impedía desviar dinero de zakat hacia palacios o campañas militares.',
      },
    },
    interaction: {
      channel: {
        label: 'Inspeccionar canal de ingreso',
        options: {
          zakat: 'Zakat (tributo 2,5 %)',
          kharaj: 'Kharaj y Fay’ (rentas territoriales)',
          ushr: '‘Ushr (diezmo agrario / aduana)',
          jizya: 'Jizya (tributo histórico de protección)',
        },
      },
      viewMode: {
        label: 'Lente comparativa',
        options: { classical: 'Cuentas clásicas separadas', modern: 'Presupuesto estatal unificado moderno' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Separación estricta entre Zakat y fondos generales Kharaj/Fay',
        positions: [
          { school: 'Shafi‘í y Hanbalí (ej. al-Mawardi)', view: 'Exigían subtesorerías separadas para que la {{zakat}} jamás se mezclara con fondos administrativos.' },
          { school: 'Flexibilidad administrativa (Siyasah)', view: 'Admitía préstamos internos temporales en déficit urgentes con obligación de reintegro — tema debatido.' },
        ],
      },
    ],
    classicalVsModern:
      'El Bayt al-Mal integraba bienestar social, obras públicas y fondos religiosos finalistas. Los Estados modernos centralizan impuestos y bonos en ministerios de Hacienda unificados, a veces junto a agencias de zakat.',
    verify: {
      'jizya-variation': 'Tasas históricas y exenciones regionales de la jizya bajo omeyas, abasíes y otomanos.',
    },
    quiz: {
      q1: {
        prompt: '¿Por qué separaban los juristas la Zakat del Kharaj en el Bayt al-Mal?',
        options: {
          a: 'Porque la Zakat está legalmente restringida a ocho categorías y no puede financiar palacios',
          b: 'Porque la Zakat solo se pagaba en sal',
          c: 'Para permitir que los reyes gastaran Zakat en lujos',
        },
        explanation: 'Las cuentas separadas impedían desviar fondos destinados a pobres hacia la corte o el ejército.',
      },
      q2: {
        prompt: '¿Qué era el Kharaj en los sistemas fiscales históricos?',
        options: {
          a: 'Un impuesto territorial sobre tierras agrícolas',
          b: 'Una multa por mora en alquiler de vehículos',
          c: 'Una sanción por publicidad engañosa',
        },
        explanation: 'El Kharaj constituía un ingreso agrícola fundamental para financiar servicios públicos.',
      },
      q3: {
        prompt: '¿Por qué criticaban los juristas los llamados «mukus»?',
        options: {
          a: 'Como peajes y tasas arbitrarias extralegales que gravaban a mercaderes y pobres',
          b: 'Como pesas oficiales de latón',
          c: 'Como posadas gratuitas para viajeros',
        },
        explanation: 'Los juristas censuraban los mukus por ser exacciones fuera del marco canónico.',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: 'Sukuk frente a bono convencional',
    oneLine:
      'En principio, los sukuk acreditan propiedad indivisa sobre un activo real y sus flujos, mientras que los bonos convencionales son puros títulos de deuda con interés.',
    steps: {
      s1: {
        title: 'Por qué los bonos plantean problema de riba',
        explain:
          'Un bono clásico es un pagaré negociable: los inversores prestan dinero a cambio de cupones fijos o variables hasta el vencimiento — lo que la mayoría clasifica como {{riba}}.',
        ruleCard: {
          gloss: 'Certificados de copropiedad proporcional de activos',
          ruling: 'Lícitos cuando representan propiedad o usufructo de activos reales y no pura deuda.',
        },
      },
      s2: {
        title: 'Participaciones de propiedad, no simples pagarés',
        explain:
          'Los {{sukuk}} (singular: {{sakk}}) se emiten mediante una entidad instrumental (SPV) que adquiere o arrienda un activo tangible. Cada certificado representa una parte indivisa de ese activo.',
      },
      s3: {
        title: 'Cómo fluyen los retornos hacia los inversores',
        explain:
          'En un {{sukuk}} al-{{ijara}}, el emisor arrienda de vuelta el activo y paga rentas a la SPV, que las distribuye a los tenedores en lugar de intereses de préstamo.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `Bono convencional con choque de -${drop}%: el emisor sigue debiendo el 100 % del cupón y principal rinda o no el activo.`;
          }
          if (inst === 'sukuk-based') {
            return `Sukuk respaldado por crédito («asset-based») al -${drop}%: una promesa de recompra a la par hace que el flujo imite a un bono salvo impago.`;
          }
          return `Auténtico sukuk respaldado por activos («asset-backed») al -${drop}%: el pago al inversor cae al ${payout} % acompañando al activo real.`;
        },
      },
      s4: {
        title: '¿Qué ocurre si caen los flujos del activo?',
        explain:
          'Pruebe el deslizador de caída: en un {{sukuk}} realmente respaldado por activos, los inversores comparten alzas y bajas. Un bono mantiene una exigencia fija.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return 'Sin choque aplicado (0 %). Mueva el deslizador para comparar la absorción del riesgo.';
          return inst === 'bond'
            ? `Choque -${drop}%: los bonistas reclaman el cupón íntegro; el emisor absorbe toda la pérdida hasta la insolvencia.`
            : inst === 'sukuk-based'
            ? `Choque -${drop}%: las promesas de recompra intentan proteger a la par — motivo central del debate jurídico.`
            : `Choque -${drop}%: los tenedores de sukuk asset-backed asumen la caída proporcional y conservan recurso real sobre el activo.`;
        },
      },
      s5: {
        title: 'Reglas de negociación en mercado secundario',
        explain:
          'Bajo estándares mayoritarios, los {{sukuk}} respaldados por bienes tangibles o acciones se negocian libremente a precio de mercado. Los {{sukuk}} de pura deuda ({{murabaha}}) suelen quedar limitados a su valor nominal.',
      },
      s6: {
        title: 'El debate entre «asset-backed» y «asset-based»',
        explain:
          'Críticos advierten que muchos {{sukuk}} usan promesas de recompra a la par, replicando bonos. En 2008 Taqi Usmani cuestionó públicamente dichas garantías de capital.',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? 'Está viendo una estructura asset-based: el inversor depende de la solvencia del emisor más que de ejecutar el activo.'
            : 'Cambie a «Sukuk asset-based» para ver cómo la recompra garantizada difumina la línea con el bono.',
      },
    },
    interaction: {
      instrument: {
        label: 'Estructura del instrumento',
        options: {
          'sukuk-backed': 'Sukuk Asset-Backed',
          'sukuk-based': 'Sukuk Asset-Based',
          bond: 'Bono convencional',
        },
      },
      cashFlowDrop: { label: 'Caída de ingresos del activo' },
    },
    schoolsDiffer: [
      {
        topic: 'Licitud de promesas de recompra a valor nominal en Sukuk',
        positions: [
          { school: 'Directriz AAOIFI 2008 (tras crítica de Taqi Usmani)', view: 'Prohibió recompras garantizadas a la par en sukuk Mudarabah/Musharakah, exigiendo salida a valor de mercado o neto.' },
          { school: 'Práctica previa y ciertos consejos locales', view: 'Aceptaron compromisos fijos de compra en ciertas estructuras {{ijara}} para dar previsibilidad similar a bonos.' },
        ],
      },
    ],
    classicalVsModern:
      'Los mercaderes clásicos usaban pagarés sakk en papel; los sukuk modernos desde los años 1990–2000 adaptan fideicomisos y SPV a mercados soberanos y corporativos, como mostraron litigios como Nakheel o Dana Gas.',
    verify: {
      'aaoifi-ss17': 'Numeración exacta y estado de revisión actual de la norma AAOIFI n.º 17 sobre sukuk de inversión.',
      'usmani-2008': 'Estimación de Taqi Usmani en 2008 sobre qué porcentaje de sukuk entonces incumplía el reparto de riesgo.',
      'sukuk-disputes': 'Detalles judiciales de los casos Nakheel (2009), East Cameron y Dana Gas (2017–2018).',
    },
    quiz: {
      q1: {
        prompt: '¿Qué representa un certificado clásico de sukuk respaldado por activos (asset-backed)?',
        options: {
          a: 'Una cuota indivisa de propiedad o usufructo sobre un activo real',
          b: 'Un préstamo puro de dinero con interés fijo',
          c: 'Un boleto de lotería sobre subastas estatales',
        },
        explanation: 'Los sukuk vinculan los derechos del inversor con propiedad o arrendamiento de un bien real.',
      },
      q2: {
        prompt: '¿Por qué criticó Taqi Usmani muchos sukuk de mercado en 2008?',
        options: {
          a: 'Porque los compromisos de recompra a la par garantizaban el principal igual que los bonos',
          b: 'Porque los sukuk nunca pueden usarse en inmuebles',
          c: 'Porque los certificados impresos están prohibidos en derecho hanafí',
        },
        explanation: 'Garantizar el nominal en sukuk participativos vaciaba de contenido el riesgo compartido.',
      },
      q3: {
        prompt: '¿Qué sukuk no pueden negociarse libremente por encima o por debajo de la par en mercado secundario?',
        options: {
          a: 'Sukuk que representan únicamente cuentas por cobrar (ej. pura deuda Murabaha)',
          b: 'Sukuk Ijara sobre inmuebles tangibles',
          c: 'Sukuk participativos en fábricas',
        },
        explanation: 'Vender títulos de pura deuda con descuento o prima infringe las restricciones al comercio de deudas.',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Takaful: reparto mutuo de riesgos',
    oneLine:
      'El takaful sustituye la compraventa comercial de riesgo por un fondo mutuo financiado mediante aportaciones solidarias (tabarru’), cuyo excedente pertenece a los participantes y no a accionistas.',
    steps: {
      s1: {
        title: 'Por qué los juristas cuestionaron el seguro convencional',
        explain:
          'Muchos juristas consideran que las pólizas comerciales contienen {{gharar}} (el pago depende de un siniestro incierto) y {{maysir}} (la aseguradora gana si no ocurre siniestro).',
        ruleCard: {
          gloss: 'Garantía cooperativa mutua',
          ruling: 'Aprobada por consejos mayoritarios mediante fondo de tabarru’ y mandato claro del operador.',
        },
      },
      s2: {
        title: 'Las primas entran como tabarru’ (compromiso solidario)',
        explain:
          'En el {{takaful}}, los miembros aportan sus cuotas como {{tabarru}} a un fondo común de riesgo que pertenece colectivamente a los participantes.',
      },
      s3: {
        title: 'El operador gestiona por comisión explícita (Wakala)',
        explain:
          'Un operador administra suscripción y siniestros bajo mandato ({{wakala}}) por una comisión pactada —o reparto {{mudarabah}} sobre inversiones— sin ser dueño del fondo.',
      },
      s4: {
        title: '¿Adónde va el excedente en años con pocos siniestros?',
        explain:
          'Baje el deslizador de siniestros: en {{takaful}}, el superávit queda en el fondo común o vuelve a los asegurados; en el seguro convencional se vuelve ganancia para accionistas.',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `Siniestros (${claims} %) superan primas netas: la aseguradora cubre con reservas de sus accionistas.`
              : `Siniestros (${claims} %) agotan el fondo: el operador aporta un préstamo sin interés (Qard Hasan) del ${deficit} %, reembolsable con futuros excedentes.`;
          }
          return isConv
            ? `Modelo convencional con ${claims} % siniestros: el ${surplus} % excedente pasa a ser ganancia comercial de la aseguradora.`
            : `Modelo Takaful con ${claims} % siniestros: ${fee} % comisión Wakala; el ${surplus} % excedente queda en el fondo / retorna a participantes.`;
        },
      },
      s5: {
        title: '¿Qué pasa si los siniestros superan el fondo?',
        explain:
          'Suba los siniestros a 90 %+: si el fondo se queda corto, el operador suele facilitar un préstamo sin interés ({{qard}}) reembolsado con excedentes futuros.',
      },
      s6: {
        title: 'No todos los eruditos coinciden sobre el seguro convencional',
        explain:
          'Aunque OCI y {{aaoifi}} prefieren el {{takaful}}, una minoría —como Mustafa al-Zarqa— sostuvo que el seguro moderno regulado constituye cooperación social lícita.',
      },
    },
    interaction: {
      model: {
        label: 'Modelo de seguro',
        options: { takaful: 'Takaful (Fondo mutuo)', conventional: 'Aseguradora convencional' },
      },
      claimRate: { label: 'Siniestros anuales pagados' },
    },
    schoolsDiffer: [
      {
        topic: 'Licitud del seguro comercial convencional frente al Takaful',
        positions: [
          { school: 'Academia OCI y mayoría AAOIFI', view: 'Rechazan el seguro comercial de prima fija por {{gharar}}, {{maysir}} y reservas con interés, impulsando el {{takaful}}.' },
          { school: 'Juristas minoritarios (ej. Mustafa al-Zarqa)', view: 'Sostienen que el seguro estadístico moderno mutualiza riesgos reales a escala social lejos del juego.' },
        ],
      },
    ],
    classicalVsModern:
      'Las sociedades premodernas conocían la solidaridad grupal (‘aqila) y fondos gremiales. El Takaful moderno nació en Sudán (1979) y Malasia (1984), guiado hoy por normas de AAOIFI e IFSB.',
    verify: {
      'takaful-models': 'Distribución de modelos Wakala, Mudarabah e híbridos en Malasia, el Golfo y Sudán.',
      'conventional-minority': 'Posturas de autores como Mustafa al-Zarqa y Dar al-Ifta de Egipto sobre el seguro regulado.',
    },
    quiz: {
      q1: {
        prompt: 'En el Takaful, ¿en calidad de qué aportan los participantes su cuota al fondo común?',
        options: {
          a: 'Como tabarru’ (donación / compromiso solidario) a un fondo común de participantes',
          b: 'Como préstamo con interés garantizado a la aseguradora',
          c: 'Como compra de acciones del operador',
        },
        explanation: 'Calificar la contribución como tabarru’ retira el intercambio oneroso de incertidumbre (gharar).',
      },
      q2: {
        prompt: 'En un esquema Wakala puro, ¿a quién pertenece el excedente tras siniestros y comisiones?',
        options: { a: 'Al fondo común / participantes', b: 'Al regulador personalmente', c: 'Solo al banco depositario' },
        explanation: 'El superávit pertenece a los participantes y no se distribuye como lucro accionarial.',
      },
      q3: {
        prompt: '¿Cómo cubre el operador Takaful un déficit temporal en un año de siniestros altos?',
        options: {
          a: 'Mediante un préstamo sin interés (Qard Hasan) reembolsado con excedentes futuros',
          b: 'Cobrando interés compuesto a los asegurados',
          c: 'Cancelando todas las reclamaciones presentadas',
        },
        explanation: 'Las normas AAOIFI prevén una línea Qard Hasan sin intereses.',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: 'Por dentro de un banco islámico y su gobernanza',
    oneLine:
      'Un banco islámico separa cuentas corrientes garantizadas de bóvedas de inversión con riesgo compartido, filtra operaciones mediante un Consejo de Supervisión Sharia y purifica ingresos impuros.',
    steps: {
      s1: {
        title: 'La supervisión se sitúa sobre la dirección',
        explain:
          'Cada banco islámico regulado nombra un Consejo de Supervisión Sharia (SSB) independiente —usualmente 3–5 eruditos— para aprobar contratos y auditar operaciones.',
        ruleCard: {
          gloss: 'Junta independiente de auditoría sharia',
          ruling: 'Requerida para aprobar productos antes del lanzamiento y verificar su ejecución anual.',
        },
      },
      s2: {
        title: 'Dos filtros antes de invertir fondos',
        explain:
          'Los recursos pasan dos controles: exclusión de sectores prohibidos (alcohol, juego, armas, crédito con interés) y límites de endeudamiento en renta variable.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Filtro AAOIFI: la deuda con interés debe ser ≤ 30 % de la capitalización y todo ingreso accesorio impuro (< 5 %) se purifica mediante donación.'
            : 'Active «Filtro AAOIFI» para ver los umbrales cuantitativos estándar en índices bursátiles islámicos.',
      },
      s3: {
        title: 'Dos bóvedas de depósitos muy distintas',
        explain:
          'Las cuentas corrientes van a la bóveda {{qard}} (100 % capital garantizado, 0 % retorno). Las cuentas de inversión van a la bóveda {{mudarabah}}: comparten ganancia y asumen riesgo.',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'El SSB revisa cada plantilla contractual antes de venderse y firma un informe anual independiente.',
            screening: 'El filtro bloquea industrias prohibidas y empresas sobreendeudadas antes de invertir.',
            deposits: 'Cuenta corriente = Qard (capital protegido, 0 % retorno). Cuenta de inversión = Mudarabah (beneficio compartido, riesgo de capital).',
            audit: 'Si una sucursal invierte el orden contractual (vender antes de poseer), la ganancia sale por el conducto de purificación hacia caridad.',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: 'Auditoría anual sharia y purificación',
        explain:
          'En revisiones anuales, si una oficina alteró la secuencia o recibió interés incidental, esos ingresos van a un fondo caritativo de purificación — jamás a accionistas.',
      },
      s5: {
        title: 'Normas divergentes entre jurisdicciones',
        explain:
          '{{aaoifi}} (Baréin) e {{ifsb}} (Malasia) fijan pautas globales, pero la gobernanza varía: consejo central nacional en Malasia frente a juntas por banco en el Golfo o Reino Unido.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Los estándares AAOIFI exigen SSB independientes, auditoría interna sharia y divulgación anual transparente.'
            : 'Críticos señalan conflictos potenciales cuando el banco paga a su propio SSB — recomendando consejos centrales independientes.',
      },
    },
    interaction: {
      department: {
        label: 'Inspeccionar área',
        options: {
          ssb: 'Consejo Sharia (SSB)',
          screening: 'Puerta de filtrado',
          deposits: 'Ambas bóvedas de depósito',
          audit: 'Conducto de purificación',
        },
      },
      aaoifiOverlay: {
        label: 'Capa de norma AAOIFI',
        options: { off: 'Vista estándar', on: 'Umbrales AAOIFI' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Filtrado bursátil de empresas mixtas (30 % deuda / < 5 % ingreso)',
        positions: [
          { school: 'AAOIFI y grandes índices (S&P / Dow Jones / FTSE Sharia)', view: 'Permiten invertir bajo ~30–33 % de deuda con interés exigiendo purificar ingresos accesorios (< 5 %).' },
          { school: 'Juristas puristas estrictos', view: 'Sostienen que no es lícito poseer acciones de compañías que paguen o perciban interés alguno.' },
        ],
      },
    ],
    classicalVsModern:
      'Los mercaderes clásicos operaban sin bancos centrales ni reserva fraccionaria. Los bancos islámicos modernos nacieron en los años 1960–1970 (Mit Ghamr, Dubai Islamic Bank) dentro de marcos regulatorios nacionales.',
    verify: {
      'ssb-mandate': 'Requisitos legales y tamaño de los SSB en Baréin, EAU, Malasia y Reino Unido.',
      'aaoifi-ratios': 'Ratios exactos de filtrado AAOIFI (30 % deuda con interés / < 5 % ingresos impuros) y variantes de índices.',
      'jurisdiction-variation': 'Consejo Consultivo Sharia centralizado de Malasia frente a comités propios por entidad.',
    },
    quiz: {
      q1: {
        prompt: 'Según reglas de gobernanza, ¿qué sucede si una auditoría halla ganancias de un contrato mal secuenciado?',
        options: {
          a: 'El beneficio impuro se canaliza a un fondo benéfico de purificación y no se reparte a accionistas',
          b: 'El beneficio se duplica como incentivo',
          c: 'Se cobra una multa compuesta al cliente',
        },
        explanation: 'La purificación retira ingresos no conformes de las utilidades repartibles del banco.',
      },
      q2: {
        prompt: '¿En qué difieren cuentas corrientes y cuentas de inversión Mudarabah en un banco islámico?',
        options: {
          a: 'Las corrientes usan Qard garantizado (0 % retorno); las Mudarabah comparten ganancias y riesgo',
          b: 'Las corrientes pagan interés compuesto fijo',
          c: 'Las cuentas de inversión garantizan un rendimiento fijo por ley',
        },
        explanation: 'Garantizar capital y retorno fijo a la vez convertiría el depósito en préstamo con interés.',
      },
      q3: {
        prompt: '¿Cuál es el papel principal de la AAOIFI (fundada en Baréin en 1991)?',
        options: {
          a: 'Emitir estándares sharia, contables y de gobernanza para la banca islámica',
          b: 'Acuñar dinares de oro para todos los países',
          c: 'Actuar como tribunal penal internacional',
        },
        explanation: 'AAOIFI armoniza contabilidad, auditoría y criterios contractuales a nivel internacional.',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: 'Umar II y las reformas del Tesoro (717–720)',
    oneLine:
      'Las crónicas relatan que el califa omeya Umar ibn Abd al-Aziz revocó apropiaciones de élites, abolió tributos irregulares a conversos y destinó excedentes de zakat a deudas, bodas y rescate de cautivos.',
    steps: {
      s1: {
        title: '717: Devolución de bienes tomados al Tesoro público',
        explain:
          'Umar ibn Abd al-Aziz (r. 717–720) inauguró su breve gobierno anulando concesiones de tierras y rentas de la élite omeya, devolviéndolas a dueños o al {{bayt-al-mal}}.',
        ruleCard: {
          gloss: 'Restauración de la integridad fiscal pública',
          ruling: 'Las crónicas clásicas destacan a Umar II por frenar extracciones arbitrarias.',
        },
      },
      s2: {
        title: '718: Fin de la jizya a conversos y peajes mukus',
        explain:
          'Los relatos señalan que Umar II eliminó el cobro continuo de la {{jizya}} a nuevos conversos no árabes, abolió gabelas de mercado {{mukus}} y prohibió comerciar a gobernadores.',
      },
      s3: {
        title: '719: Reportes provinciales de excedente de zakat',
        explain:
          'Historiadores tempranos como Ibn Abd al-Hakam e Ibn Sa‘d recogen cartas desde el Norte de África e Irak informando que los fondos de {{zakat}} superaban las necesidades locales inmediatas.',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `Matiz historiográfico (${yr}): los historiadores señalan que las crónicas siguen un tono moral ejemplar y no censos modernos; su sucesor Yazid II restableció varios tributos tras 720.`;
          }
          const byYear: Record<number, string> = {
            717: '717: Reformas iniciales — restitución de fincas de élite al Tesoro; drástico recorte del gasto palaciego.',
            718: '718: Abolición de peajes mukus; exención de jizya a conversos; freno de campañas militares costosas.',
            719: '719: Tesorerías del Norte de África e Irak reportan superávit de zakat; fondos dirigidos a deudas y matrimonios.',
            720: '720: Fondos para rescatar cautivos; una tradición tardía relata grano esparcido en montes para aves (anécdota).',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720: Deudas, matrimonios y rescate de cautivos',
        explain:
          'Las crónicas narran que Umar II ordenó saldar deudas de deudores insolventes honestos, apoyar el {{nikah}} de jóvenes y liberar cautivos — categorías todas reconocidas de la {{zakat}}.',
      },
      s5: {
        title: 'La tradición del grano en las montañas (anécdota)',
        explain:
          'Un relato célebre dice que ordenó esparcir grano en las cumbres para que las aves no pasaran hambre. Los historiadores lo leen como anécdota moral y no dato contable.',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? 'Lectura crítica: tras morir Umar II en 720 (unos 2,5 años de mandato), sus sucesores restauraron los mukus y surgieron hambrunas.'
            : 'Lectura de crónicas: deslice el año (717–720) para seguir el vínculo entre saneamiento fiscal y redistribución.',
      },
    },
    interaction: {
      year: { label: 'Cronología del mandato' },
      viewPerspective: {
        label: 'Enfoque histórico',
        options: { reforms: 'Reformas en crónicas', caveats: 'Matices historiográficos' },
      },
    },
    schoolsDiffer: [
      {
        topic: '¿Es directamente replicable hoy el modelo redistributivo de Umar II?',
        positions: [
          { school: 'Historiadores económicos islámicos clásicos', view: 'Destacan anticorrupción, fin de peajes regresivos ({{mukus}}) y gestión activa de la {{zakat}} como principios vigentes.' },
          { school: 'Historiadores económicos modernos', view: 'Recuerdan el contexto agrario preindustrial, el estilo hagiográfico de las fuentes y la rápida reversión tras 720.' },
        ],
      },
    ],
    classicalVsModern:
      'Umar II gobernaba un imperio agrario sin banco central ni presupuestos parlamentarios, apoyado en decretos califales directos que fueron revertidos pronto tras su muerte.',
    verify: {
      'umar-estates': 'Cifras cronísticas de la reducción voluntaria de ingresos personales de Umar II (citada de ~40.000 a ~200 dinares).',
      'convert-tax': 'Alcance regional y resistencias al decreto sobre exención de jizya para conversos mawali.',
      'chronicle-surplus': 'Redacción y geografía exacta (Basora vs. Norte de África) en Ibn Abd al-Hakam y Abu Ubayd.',
      'grain-anecdote': 'Cadena de transmisión tardía del relato del grano para las aves.',
    },
    quiz: {
      q1: {
        prompt: '¿Cómo clasifican los historiadores el relato de Umar II esparciendo grano en montes para las aves?',
        options: {
          a: 'Como una anécdota moral famosa y no una estadística fiscal auditada',
          b: 'Como informe agrícola de un banco central moderno',
          c: 'Como cláusula comercial de Murabaha',
        },
        explanation: 'La historia crítica distingue entre decretos fiscales documentados y relatos edificantes.',
      },
      q2: {
        prompt: '¿Qué injusticia tributaria contra conversos no árabes (mawali) abolió Umar II?',
        options: {
          a: 'Seguir cobrándoles la jizya después de convertirse',
          b: 'Eximir a mercaderes de entregar recibos',
          c: 'Cobrar zakat dos veces al mes',
        },
        explanation: 'Varios gobernadores seguían cobrando el tributo personal a conversos; Umar II impuso igualdad fiscal.',
      },
      q3: {
        prompt: 'Cuando sobraba zakat en una provincia tras atender necesidades básicas, ¿en qué ordenó emplearla Umar II?',
        options: {
          a: 'Pagar deudas ajenas, ayudar en matrimonios y rescatar cautivos',
          b: 'Construir palacios lujosos en Damasco',
          c: 'Prestar dinero al 15 % de interés anual',
        },
        explanation: 'Aliviar deudas y liberar cautivos son canales coránicos explícitos de la zakat.',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: 'Rutas comerciales de la Edad de Oro y crédito',
    oneLine:
      'Entre los siglos VIII y XIII, redes comerciales musulmanas e interreligiosas conectaron España con China mediante órdenes escritas (sakk, suftaja), sociedades e infraestructura waqf.',
    steps: {
      s1: {
        title: 'Comerciar sin transportar oro pesado',
        explain:
          'Llevar dinares de oro y dírhams de plata por mares y desiertos entrañaba robos y naufragios. Los mercaderes acudían a cambistas ({{sarraf}}) y libranzas escritas.',
        ruleCard: {
          gloss: 'Órdenes de pago escritas y letras de cambio',
          ruling: 'Válidas cuando la comisión cubre traslado o cambio sin ocultar intereses de préstamo.',
        },
      },
      s2: {
        title: 'El Sakk (origen de la palabra «cheque»)',
        explain:
          'Un {{sakk}} (plural: {{sukuk}}) era una orden escrita de pago contra presentación. En el siglo XI, Nasir Khusraw describió cómo los mercaderes de Basora liquidaban compras con papel en vez de monedas.',
      },
      s3: {
        title: 'La Suftaja (letra de cambio entre ciudades)',
        explain:
          'Mediante {{suftaja}}, un mercader depositaba dinero en una ciudad (ej. El Cairo) y retiraba fondos equivalentes en otra (Bagdad o Córdoba) abonando una tarifa de giro.',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return 'Debate de influencia: los historiadores comparan qirad/suftaja islámicas con la commenda y letras europeas — entre adopción directa y evolución paralela.';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: 'Córdoba y Fez: Universidad al-Qarawiyyin (fundada en 859) junto a hospitales, baños y bibliotecas sostenidos por waqf.',
              cairo: 'El Cairo: al-Azhar (fundada en 970), hospitales bimaristan y tribunales del Qadi y Mazalim.',
              baghdad: 'Bagdad y Basora: Bayt al-Hikma, libros contables dobles (Jarida) y mesas de cambio sarraf.',
              east: 'Samarcanda y Ruta de la Seda: caravasares (khans) financiados por waqf con alojamiento gratuito y resguardo.',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: 'Nodo Córdoba / Magreb: comercio marítimo en qirad/mudarabah conectando textiles y aceite andalusí con Egipto.',
            cairo: 'Nodo El Cairo: los archivos de la Geniza (ss. X–XIII) muestran a mercaderes judíos y musulmanes compartiendo suftaja y sociedades.',
            baghdad: 'Nodo Bagdad / Basora: relatos de los ss. X–XI atestiguan cambistas sarraf y giros sakk.',
            east: 'Corredor Samarcanda / Cantón: caravanas y dhows transportando seda, porcelana y libranzas de crédito.',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: 'Redes interreligiosas en la Geniza de El Cairo',
        explain:
          'Los manuscritos de la Geniza de El Cairo revelan a mercaderes judíos, musulmanes y cristianos colaborando por todo el Mediterráneo con {{mudarabah}} conjuntas, vales de crédito y tribunales mercantiles.',
      },
      s5: {
        title: 'Universidades y rutas sostenidas por Waqf',
        explain:
          'Cambie a la capa «Waqf e Instituciones»: las fundaciones {{waqf}} financiaban posadas de ruta, puentes, hospitales y centros de saber como al-Qarawiyyin (859) y al-Azhar (970).',
      },
      s6: {
        title: 'Por qué el crecimiento divergió más tarde',
        explain:
          'Los historiadores señalan varios factores tras el siglo XIII: invasiones mongolas de 1258, rutas oceánicas desde 1498 y rigidez de los {{waqf}} o disolución de sociedades al morir un socio.',
      },
    },
    interaction: {
      hub: {
        label: 'Elegir centro comercial',
        options: {
          cordoba: 'Córdoba y Fez',
          cairo: 'El Cairo (Geniza)',
          baghdad: 'Bagdad y Basora',
          east: 'Samarcanda → Oriente',
        },
      },
      layer: {
        label: 'Capa del mapa',
        options: {
          instruments: 'Instrumentos de crédito',
          institutions: 'Waqf e Instituciones',
          debates: 'Debates históricos',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Licitud de la Suftaja cuando la tarifa ahorra riesgos al acreedor',
        positions: [
          { school: 'Hanbalí (Ibn Taymiyya) y ciertos malikíes', view: 'Permitían la {{suftaja}} cuando ambas partes ganaban seguridad en ruta sin interés encubierto.' },
          { school: 'Cautela shafi‘í y hanafí temprana', view: 'Temían que evitar el riesgo de transporte en un préstamo diera ventaja usuraria, prefiriendo estructurarla como cambio de moneda.' },
        ],
      },
    ],
    classicalVsModern:
      'Las redes de la Edad de Oro dependían de la reputación personal, libranzas sakk/suftaja y tribunales religiosos sin sociedades anónimas perpetuas; los Estados modernos adoptaron luego derecho societario junto a finanzas islámicas.',
    verify: {
      'sakk-sources': 'Relatos de los ss. IX–XI sobre transferencias sakk/sukuk entre Irak y Asia oriental (incluido Nasir Khusraw).',
      'suftaja-debate': 'Distinciones entre escuelas que tratan la suftaja como préstamo ventajoso o servicio de cambio.',
      'geniza-records': 'Documentos mercantiles de la Geniza de El Cairo (ss. X–XIII) estudiados por S.D. Goitein y Jessica Goldberg.',
      'waqf-dates': 'Fechas fundacionales y estatutos iniciales de al-Qarawiyyin (859) y al-Azhar (970).',
      'divergence-theories': 'Debates historiográficos sobre influencias en Europa y causas de divergencia económica tras 1500.',
    },
    quiz: {
      q1: {
        prompt: '¿Cómo ayudaba históricamente la Suftaja a los mercaderes de larga distancia?',
        options: {
          a: 'Permitía depositar dinero en una ciudad y cobrarlo en otra sin transportar monedas pesadas',
          b: 'Garantizaba 20 % de interés compuesto sobre reservas de oro',
          c: 'Eximía a las mercancías de inspección de calidad',
        },
        explanation: 'La Suftaja funcionaba como letra de cambio entre plazas reduciendo el riesgo de asaltos.',
      },
      q2: {
        prompt: '¿Qué vínculo lingüístico une los documentos de la Edad de Oro con la banca moderna?',
        options: {
          a: 'El término árabe sakk (orden escrita de pago) se asocia ampliamente al origen de la palabra «cheque»',
          b: 'La palabra hipoteca viene de mudarabah',
          c: 'La palabra inflación viene de waqf',
        },
        explanation: 'El vocablo sakk pasó al léxico comercial europeo medieval como antecedente del cheque.',
      },
      q3: {
        prompt: '¿Qué freno institucional señalan economistas como Timur Kuran en el crecimiento de grandes empresas?',
        options: {
          a: 'Las sociedades se disolvían al morir un socio y los waqfs dificultaban reasignar capital',
          b: 'El derecho islámico prohibía contratos escritos y libros de cuentas',
          c: 'La propiedad privada era ilegal para mercaderes',
        },
        explanation: 'Pese al sólido respeto a la propiedad privada, la disolución automática al fallecer frenaba grandes firmas multigeneracionales.',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: 'El Muhtasib: supervisión clásica de mercados',
    oneLine:
      'Bajo la doctrina de la hisba, el muhtasib patrullaba los zocos verificando pesas, frenando el acaparamiento y el fraude alimentario, y velando por la seguridad pública junto al qadi.',
    steps: {
      s1: {
        title: 'Patrulla callejera proactiva frente a espera de litigios',
        explain:
          'El {{qadi}} (juez) normalmente esperaba una demanda formal. En cambio, el {{muhtasib}} ejercía la {{hisba}} — inspeccionando proactivamente mercados ante fraude, peligros y cárteles.',
        ruleCard: {
          gloss: 'Inspector de mercado y garante del orden público',
          ruling: 'Oficio administrativo clásico que unía metrología, sanidad alimentaria y control antimonopolio.',
        },
      },
      s2: {
        title: 'Pesas oficiales y transparencia de defectos',
        explain:
          'Los manuales de {{hisba}} exigían pesas selladas de hierro o latón —nunca piedras fáciles de limar— y obligaban a los vendedores a revelar taras ocultas.',
      },
      s3: {
        title: 'Acaparamiento (Ihtikar) y topes de emergencia',
        explain:
          'Los juristas preferían precios libres pero prohibían el {{ihtikar}} (retener víveres básicos en escasez). Autores como Ibn Taymiyya permitían al {{muhtasib}} fijar precios justos frente a monopolios.',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: 'Báscula alterada: el Muhtasib contrasta in situ con pesas de latón selladas, decomisa la balanza falsa y ordena reembolso.',
              q: 'Tribunal del Qadi: resuelve disputas civiles impugnadas que exigen testimonios formales.',
            },
            hoarding: {
              m: 'Acaparamiento de grano (Ihtikar): en escasez, el Muhtasib ordena vender reservas a precio justo reintegrando el coste.',
              q: 'Tribunal del Qadi: dirime litigios complejos de propiedad o incumplimiento entre comerciantes.',
            },
            adulteration: {
              m: 'Leche aguada / remedios adulterados: inspecciones sorpresa, destrucción de género adulterado y suspensión del reincidente.',
              q: 'Tribunal del Qadi: conoce reclamaciones formales de indemnización por lesiones al comprador.',
            },
            'unsafe-building': {
              m: 'Muro ruinoso / callejón bloqueado: el Muhtasib exige apuntalamiento inmediato o despeje del peligro público.',
              q: 'Tribunal del Qadi: decide linderos vecinales y responsabilidad civil tras un derrumbe.',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: 'Higiene alimentaria y seguridad vial urbana',
        explain:
          'Pruebe las quejas abajo: los manuales de {{hisba}} cubrían higiene de panaderos, examen de boticarios, cobertura de alimentos y reparación de muros sobre callejones.',
      },
      s5: {
        title: 'Dónde terminaba el Muhtasib y empezaban Qadi y Mazalim',
        explain:
          'El {{muhtasib}} actuaba ante infracciones evidentes e indiscutidas —no en juicios complejos ni abusos de gobernadores. Hechos disputados iban al {{qadi}}; quejas contra funcionarios a cortes de {{mazalim}}.',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? 'Foro Qadi seleccionado: juicio formal con carga de prueba en el demandante y juramento del demandado; confesiones forzadas prohibidas.'
            : 'Foro Muhtasib seleccionado: remedio ágil y proactivo para faltas manifiestas de mercado o seguridad.',
      },
    },
    interaction: {
      complaint: {
        label: 'Queja de mercado',
        options: {
          'short-weight': 'Báscula con peso falso',
          hoarding: 'Acaparamiento de grano (Ihtikar)',
          adulteration: 'Alimentos adulterados',
          'unsafe-building': 'Muro saliente peligroso',
        },
      },
      forum: {
        label: 'Foro competente',
        options: { muhtasib: 'Muhtasib (Hisba)', qadi: 'Tribunal del Qadi' },
      },
    },
    schoolsDiffer: [
      {
        topic: '¿Cuándo pueden fijar las autoridades precios máximos (Tas’ir)?',
        positions: [
          { school: 'Cautela shafi‘í y mayoría temprana', view: 'Rechazaban imponer precios cuando operaba competencia normal, citando la negativa profética a fijar precios en Medina.' },
          { school: 'Hanbalí (Ibn Taymiyya / Ibn al-Qayyim) y equidad malikí', view: 'Permitían e incluso exigían al {{muhtasib}} fijar topes justos ante cárteles o acaparamiento.' },
        ],
      },
    ],
    classicalVsModern:
      'El muhtasib concentraba funciones hoy repartidas entre inspectores sanitarios, metrología, defensa de la competencia y consumo. Los Estados modernos asignan estas labores a agencias estatutarias.',
    verify: {
      'hisba-manuals': 'Reglas concretas de inspección gremial en tratados medievales (al-Shayzari, Ibn al-Ukhuwwa, al-Mawardi).',
      'tasir-debate': 'Matices entre escuelas hanafí, malikí, shafi‘í y hanbalí sobre controles de precios de emergencia (tas’ir).',
    },
    quiz: {
      q1: {
        prompt: '¿En qué se diferenciaba la autoridad del Muhtasib de la del Qadi?',
        options: {
          a: 'El Muhtasib patrullaba proactivamente faltas obvias en el mercado, mientras el Qadi juzgaba demandas disputadas',
          b: 'El Muhtasib solo firmaba tratados militares internacionales',
          c: 'El Qadi pesaba el pan cada mañana en los puestos',
        },
        explanation: 'La hisba cubría inspección preventiva de infracciones evidentes; el qadi resolvía litigios formales.',
      },
      q2: {
        prompt: '¿Qué es el Ihtikar en el derecho comercial clásico?',
        options: {
          a: 'Acaparar víveres esenciales durante escasez para inflar artificialmente los precios',
          b: 'Estampar pesas certificadas de latón',
          c: 'Redactar contratos escritos para comercio lejano',
        },
        explanation: 'El ihtikar (retención especulativa de bienes básicos) estaba prohibido y sujeto a venta forzosa.',
      },
      q3: {
        prompt: '¿Ante qué instancia acudían los ciudadanos frente a gobernadores o recaudadores abusivos?',
        options: { a: 'Mazalim (Tribunales de agravios)', b: 'Un gremio local de especias', c: 'Una aseguradora privada' },
        explanation: 'Los tribunales de Mazalim conocían reclamaciones contra abusos de funcionarios estatales.',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: 'Tablero comparativo de siete ámbitos estatales',
    oneLine:
      'Comparar la jurisprudencia clásica de la sharia con el derecho civil y common law modernos en siete áreas muestra estructuras diferenciadas — sin ningún código universal único.',
    steps: {
      s1: {
        title: 'No existe un código universal único de la sharia',
        explain:
          'Históricamente la {{sharia}} no era una constitución redactada por un parlamento. Juristas independientes formulaban {{fiqh}}, con solo codificaciones parciales tardías (como la {{majalla}} de 1877, Fatawa Alamgiri o {{aaoifi}}).',
        ruleCard: {
          gloss: 'Gobernanza política dentro del marco legal',
          ruling: 'La teoría clásica equilibraba límites textuales y gestión práctica; no existe un código único mundial.',
        },
      },
      s2: {
        title: 'Salas 1 y 2: Constitución y metodología jurídica',
        explain:
          'Clásicamente (ej. al-Mawardi), la legitimidad se basaba en {{bayah}} y en el derecho deducido por sabios vía {{usul-al-fiqh}} y {{maqasid}}. Los Estados modernos sitúan la soberanía en parlamentos y cortes supremas.',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: 'Sharia clásica: gobernante sujeto al derecho de juristas; bay‘ah condicional; siyasah shar‘iyyah para decretos administrativos.',
              modern: 'Estado moderno: constitución escrita, parlamento electo, control judicial de constitucionalidad.',
            },
            methodology: {
              sharia: 'Sharia clásica: Corán, Sunna, Ijma, Qiyas y máximas Qawa‘id («la dificultad trae facilidad»).',
              modern: 'Estado moderno: interpretación legislativa, reformas estatutarias y precedente (common law) o códigos civiles.',
            },
            commercial: {
              sharia: 'Mercantil: contratos libres de riba, gharar y maysir; sociedades (mudarabah/musharakah), salam, istisna’ y waqf.',
              modern: 'Mercantil: libertad estatutaria de contratos, personalidad societaria, responsabilidad limitada y crédito con interés.',
            },
            criminal: {
              sharia: 'Penal: Hudud (pruebas estrictas, suspendidas ante duda shubhah), Qisas/Diyya (compensación o perdón familiar), Ta‘zir.',
              modern: 'Penal: fiscalía estatal; juicios por juez o jurado; prisión como pena central.',
            },
            family: {
              sharia: 'Familia: matrimonio contractual (nikah), mahr exclusivo, separación de bienes, nafaqah del marido, cuotas fijas (mirath).',
              modern: 'Familia: sociedad de gananciales o reparto equitativo, pensión fijada por juez, amplia libertad testamentaria.',
            },
            international: {
              sharia: 'Internacional (Siyar, ej. al-Shaybani): respeto a tratados, inmunidad de enviados, protección de civiles.',
              modern: 'Internacional: Carta de la ONU, Convenios de Ginebra, tratados bilaterales y cortes internacionales.',
            },
            finance: {
              sharia: 'Finanzas: riesgo compartido respaldado por activos, sin compraventa de pura deuda; banca islámica regulada (AAOIFI/IFSB).',
              modern: 'Finanzas: moneda fiduciaria, reserva fraccionaria, tasas de bancos centrales, bonos y mercados derivados.',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: 'Salas 3 y 7: Comercio, sociedades y finanzas',
        explain:
          'El {{fiqh}} clásico prohibía {{riba}} y {{gharar}}, apoyándose en sociedades personales y {{waqf}} en lugar de corporaciones perpetuas de responsabilidad limitada. Los sistemas modernos usan moneda fiduciaria y sociedades de capital.',
      },
      s4: {
        title: 'Sala 4: Categorías penales y alto umbral probatorio',
        explain:
          'El derecho penal clásico distinguía {{hudud}} (penas estrictas anuladas ante cualquier duda {{shubhah}}), {{qisas}}/{{diyya}} (opción familiar entre compensación, perdón o talión) y {{tazir}} (discrecional). La mayoría de Estados actuales no aplican hudud.',
      },
      s5: {
        title: 'Sala 5: Contratos familiares y separación patrimonial',
        explain:
          'Clásicamente {{nikah}} es un contrato con separación patrimonial que impone {{mahr}} y {{nafaqah}} al esposo, más cuotas fijas de {{mirath}}. Los códigos seculares suelen favorecer gananciales y libertad de testar.',
      },
      s6: {
        title: 'Sala 6: Derecho internacional (Siyar) y procedimiento',
        explain:
          'El {{siyar}} clásico (al-Shaybani, s. VIII) regulaba tratados, enviados y no combatientes; el tribunal del {{qadi}} exigía prueba al demandante, excluía confesiones forzadas y juzgaba sin jurado.',
      },
      s7: {
        title: 'Probar un caso en ambos sistemas',
        explain:
          'Elija un caso en el selector inferior (disputa contractual, hurto o herencia) para contrastar el trámite del {{fiqh}} clásico frente al tribunal moderno.',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': 'Disputa contractual: el Qadi clásico verifica consentimiento libre, bien/precio claros (sin gharar/riba), prueba del actor y juramento del demandado. El juzgado moderno analiza formación contractual y daños.',
            'theft-case': 'Acusación de hurto: clásicamente hadd requiere umbral y custodia segura sin duda alguna (shubhah por pobreza o necesidad deriva en ta‘zir/restitución); el código moderno procesa como delito estatal.',
            'inheritance-case': 'Herencia: fara’id asignan dos tercios o más por cuotas fijas (wasiyyah ≤ 1/3 a no herederos). El derecho civil/common law moderno sigue ampliamente el testamento salvo legítimas.',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: 'Elegir sala estatal',
        options: {
          constitution: '1. Constitución y Gobierno',
          methodology: '2. Metodología y Máximas',
          commercial: '3. Comercio y Contratos',
          criminal: '4. Penal y Procedimiento',
          family: '5. Familia y Sucesiones',
          international: '6. Internacional (Siyar)',
          finance: '7. Finanzas y Moneda',
        },
      },
      side: {
        label: 'Cara del muro comparativo',
        options: {
          both: 'Lado a lado',
          sharia: 'Sharia clásica',
          modern: 'Civil / Common Law moderno',
        },
      },
      casePreset: {
        label: 'Simulador de caso',
        options: {
          'contract-dispute': 'Caso: Disputa contractual',
          'theft-case': 'Caso: Acusación de robo',
          'inheritance-case': 'Caso: Reparto sucesorio',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Alcance de la potestad administrativa del gobernante (Siyasah Shar‘iyyah)',
        positions: [
          { school: 'Al-Mawardi y constitucionalistas clásicos', view: 'Preservaron la primacía doctrinal de sabios independientes; el gobernante actúa dentro de límites revelados vía {{bayah}} y {{mazalim}}.' },
          { school: 'Ibn Taymiyya e Ibn Qayyim (Siyasah pragmática)', view: 'Admitieron mayor discrecionalidad administrativa, probatoria y de {{tazir}} cuando sirve al bien público comprobado ({{maslahah}}).' },
          { school: 'Estados-nación codificados modernos', view: 'Concentran la ley en parlamentos o decretos reales convirtiendo parcelas del {{fiqh}} en códigos estatales uniformes.' },
        ],
      },
    ],
    classicalVsModern:
      'La ruptura estructural clave radica en las instituciones: antes juristas independientes elaboraban doctrina fuera del parlamento, mientras los Estados modernos monopolizan codificación, policía y prisiones.',
    verify: {
      'no-universal-code': 'Alcance y fechas de codificaciones parciales históricas (Majalla 1877, Fatawa Alamgiri s. XVII, AAOIFI 1991+, códigos saudíes 2022–2023).',
      'majalla-articles': 'Número exacto de artículos de la Majalla otomana (citado habitualmente como 1.851 artículos).',
      'hudud-variation': 'Aplicación efectiva frente a inaplicación actual de penas hudud clásicas en países de mayoría musulmana.',
      'diyya-reference': 'Referencias clásicas de diyya (ej. 100 camellos) y equivalentes legales modernos.',
    },
    quiz: {
      q1: {
        prompt: '¿Existe un único código constitucional universal de la «sharia» vigente en todos los países musulmanes?',
        options: {
          a: 'No — la sharia funcionó como tradición jurídica plural, con solo codificaciones parciales o nacionales',
          b: 'Sí — un código parlamentario uniforme rige cada país desde el año 700',
          c: 'Sí — la AAOIFI redacta todos los códigos penales mundiales',
        },
        explanation: 'Existen códigos parciales (Majalla 1877) y leyes nacionales diversas, no un código único mundial.',
      },
      q2: {
        prompt: 'En el derecho penal islámico clásico, ¿qué efecto tiene la Shubhah (duda jurídica o fáctica)?',
        options: {
          a: 'Cualquier duda suspende la aplicación de las penas fijas hudud',
          b: 'La duda duplica automáticamente los años de cárcel',
          c: 'La duda transfiere herencias al Tesoro',
        },
        explanation: 'Las máximas clásicas ordenaban apartar las penas hudud ante la existencia de duda.',
      },
      q3: {
        prompt: '¿En qué se diferenciaba el tratamiento clásico del homicidio (Qisas/Diyya) frente al derecho penal secular moderno?',
        options: {
          a: 'Se trataba en gran medida como derecho privado de la familia de la víctima (compensación, perdón o talión), no solo persecución estatal',
          b: 'Dependía exclusivamente de jurados de 12 ciudadanos',
          c: 'Prohibía toda compensación económica',
        },
        explanation: 'Qisas y Diyya otorgaban a los familiares de la víctima papel decisivo en perdón o indemnización.',
      },
    },
  },

  'm6-2-country-lens': {
    title: 'Lente por país: cómo hibridan sistemas los Estados modernos',
    oneLine:
      'Los Estados contemporáneos no adoptan la sharia clásica en bloque; sitúan familia, finanzas/comercio y derecho penal en puntos distintos entre codificación religiosa y derecho secular.',
    steps: {
      s1: {
        title: 'Por qué una etiqueta única («sharia» vs. «secular») confunde',
        explain:
          'Una etiqueta simple oculta la división por materias. Un país secular puede albergar mercados globales de {{sukuk}}; otro combina códigos civiles europeos con tribunales familiares de {{fiqh}} codificado.',
        ruleCard: {
          gloss: 'Adaptación estatal por ámbito jurídico',
          ruling: 'Los países modernos varían marcadamente entre derecho familiar, finanzas y derecho penal.',
        },
      },
      s2: {
        title: 'Centros financieros duales frente a códigos comerciales seculares',
        explain:
          'Malasia, Baréin, EAU y Arabia Saudí regulan banca islámica junto a banca convencional, mientras Londres alberga un centro de {{sukuk}} bajo derecho mercantil inglés.',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: 'Malasia: sistema dual — derecho civil, comercial y penal federal (common law) junto a tribunales familiares Syariah estatales y Consejo Sharia central en Bank Negara.',
            'saudi-arabia': 'Arabia Saudí: amplio marco sharia combinado con decretos reales y códigos 2022–2023 de Transacciones Civiles y Estatuto Personal; gran sector bancario dual.',
            egypt: 'Egipto: códigos civil y penal de raíz francesa junto a estatuto personal codificado musulmán/cristiano para familia y herencias, más bancos islámicos autorizados.',
            turkey: 'Turquía: códigos civil, familiar y penal seculares desde los años 1920, permitiendo a la vez «bancos participativos» regulados bajo contratos islámicos.',
            'uk-finance': 'Reino Unido: common law secular en penal, civil y familia, ofreciendo paridad fiscal a sukuk/banca islámica y arbitraje religioso voluntario regulado.',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: 'El estatuto personal (familia) es el ámbito más conservado',
        explain:
          'En numerosos países musulmanes (Egipto, Jordania, Marruecos, Malasia, Indonesia), comercio y penal siguen modelos civiles o common law, mientras {{nikah}}, divorcio y {{mirath}} mantienen reglas religiosas codificadas.',
      },
      s4: {
        title: 'El derecho penal muestra las mayores diferencias',
        explain:
          'La mayoría de Estados de mayoría musulmana aplica códigos penales seculares en vez de {{hudud}} o {{qisas}} clásicos; solo una minoría incorpora disposiciones penales religiosas codificadas.',
      },
      s5: {
        title: 'El Estado-nación desplazó la fuente de la ley',
        explain:
          'Compare los cinco perfiles: sean seculares o basados en la sharia, los Estados modernos codifican mediante parlamentos y ministerios — a diferencia de la era clásica de juristas independientes de {{madhhab}}.',
      },
    },
    interaction: {
      country: {
        label: 'Perfil nacional',
        options: {
          malaysia: 'Malasia (Sistema dual)',
          'saudi-arabia': 'Arabia Saudí (Sharia + Códigos)',
          egypt: 'Egipto (Civil + Estatuto personal)',
          turkey: 'Turquía (Secular + Banca participativa)',
          'uk-finance': 'Reino Unido (Secular + Hub financiero islámico)',
        },
      },
      focusDomain: {
        label: 'Resaltar ámbito',
        options: {
          all: 'Los 3 ámbitos',
          finance: 'Foco Finanzas',
          family: 'Foco Familia',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Cómo coordinar finanzas islámicas con legislación nacional',
        positions: [
          { school: 'Modelo estatutario centralizado (ej. Malasia)', view: 'Sitúa un único Consejo Sharia central en el banco central para que bancos y tribunales sigan doctrina uniforme.' },
          { school: 'Modelo de estándares de mercado / juntas propias (Golfo y Reino Unido)', view: 'Se apoya en {{aaoifi}} o consejos propios por banco dentro del derecho comercial local o inglés.' },
        ],
      },
    ],
    classicalVsModern:
      'Antes de la era moderna, la autoridad se repartía entre eruditos independientes y tribunales estatales mazalim/siyasah. En los siglos XIX–XX los Estados-nación integraron la ley en códigos nacionales muy dispares.',
    verify: {
      'uk-malaysia-hubs': 'Leyes fiscales británicas para finanzas islámicas y competencias duales Syariah/Civil en Malasia.',
      'personal-status-codes': 'Reformas recientes en leyes de estatuto personal y transacciones civiles de Egipto, Marruecos y Arabia Saudí (2022–2024).',
      'criminal-classification': 'Límites legales exactos entre jurisdicción penal Syariah y federal en Malasia, Arabia Saudí, Egipto y Turquía.',
    },
    quiz: {
      q1: {
        prompt: '¿Qué área jurídica permanece con mayor frecuencia regida por normas religiosas codificadas en Estados mixtos como Egipto o Malasia?',
        options: {
          a: 'Derecho de familia y sucesiones (matrimonio, divorcio, mirath)',
          b: 'Tratados aduaneros y de aviación',
          c: 'Normas de tráfico',
        },
        explanation: 'El estatuto personal sigue codificado en clave religiosa aun cuando el derecho mercantil es de raíz europea.',
      },
      q2: {
        prompt: '¿Cómo abordan países seculares como Turquía o Reino Unido las finanzas islámicas?',
        options: {
          a: 'Mantienen leyes estatales seculares mientras permiten bancos participativos o sukuk regulados en el ámbito mercantil',
          b: 'Sustituyen sus cortes penales por tribunales clásicos de qadíes',
          c: 'Prohíben legalmente emitir sukuk',
        },
        explanation: 'Estos sistemas mercantiles permiten contratos islámicos sin alterar el derecho público general.',
      },
      q3: {
        prompt: '¿Qué giro estructural distingue más a los Estados modernos con referencia sharia frente al derecho abasí clásico?',
        options: {
          a: 'Parlamentos y Estados centralizados codifican hoy leyes nacionales en vez de dejar la doctrina a sabios independientes',
          b: 'Los Estados modernos abolieron toda ley escrita',
          c: 'Juristas independientes votan ahora todos los presupuestos fiscales',
        },
        explanation: 'La codificación estatal trasladó la autoridad normativa desde juristas descentralizados hacia instituciones estatales.',
      },
    },
  },
};
