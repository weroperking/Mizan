import type { LessonTranslation } from '../types';

export const PT_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: 'Usul al-Fiqh: como raciocinam os juristas',
    oneLine:
      'Quando surge uma questão nova, os juristas fazem-na passar por um filtro hierarquizado: textos fundamentais, consenso, analogia e ferramentas metodológicas próprias de cada escola.',
    steps: {
      s1: {
        title: 'Uma nova questão entra no filtro',
        explain:
          'As sociedades criam constantemente novos contratos e instrumentos. Os juristas usam {{usul-al-fiqh}} — uma metodologia estruturada de raciocínio jurídico — para analisar casos inéditos com coerência.',
        ruleCard: {
          gloss: 'Raízes e metodologia do direito islâmico',
          ruling: 'Fornece regras ordenadas para passar das fontes textuais aos pareceres jurídicos.',
        },
      },
      s2: {
        title: 'Passo 1: Consultar o Alcorão',
        explain:
          'O jurista verifica primeiro se o {{quran}} contém um mandamento explícito, uma proibição ou um princípio geral — como cumprir contratos ou rejeitar o {{riba}}.',
      },
      s3: {
        title: 'Passo 2: Consultar a Suna',
        explain:
          'Em seguida, examina a {{sunnah}} — ditos e práticas transmitidos do profeta Muhammad — para observar como os princípios gerais foram aplicados na prática.',
      },
      s4: {
        title: 'Passo 3: Verificar o consenso (Ijma)',
        explain:
          'Se os textos não decidem o caso exato, os juristas examinam o {{ijma}} — matérias em que houve consenso académico histórico reconhecido como vinculativo.',
      },
      s5: {
        title: 'Passo 4: Raciocínio analógico (Qiyas)',
        explain:
          'Para situações verdadeiramente novas, aplicam o {{qiyas}}: identificar a razão jurídica subjacente (‘illa) de uma norma estabelecida e estendê-la por analogia.',
        ruleCard: {
          gloss: 'Raciocínio analógico baseado numa causa jurídica comum',
          ruling: 'Aceite pelas grandes escolas sunitas; a escola ja‘farita dá maior peso à razão (‘aql).',
        },
      },
      s6: {
        title: 'Ferramentas secundárias ponderadas por cada escola',
        explain:
          'Quando a analogia parece rígida ou silente, as escolas recorrem a {{istihsan}} (equidade), {{maslahah-mursalah}} (interesse público), {{urf}} (costume) ou {{sadd-al-dharai}} (bloqueio de meios prejudiciais).',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: 'Questão: «Como avalia um jurista uma carteira digital?» — Muitas vezes analisada por analogia (qiyas) com a custódia monetária / wakala e o costume comercial (‘urf).',
            company: 'Questão: «Uma empresa tem personalidade jurídica própria?» — Classicamente as sociedades eram pessoais; juristas modernos ligam a responsabilidade limitada ao waqf ou bayt al-mal via maslahah.',
            mortgage: 'Questão: «Como se avalia o arrendamento habitacional com transferência final?» — Examinado quanto a riba, gharar, momento da propriedade e ausência de empréstimo disfarçado.',
          };
          const sMap: Record<string, string> = {
            hanafi: 'A abordagem hanafita destaca o istihsan (preferência equitativa) e o costume comercial (‘urf).',
            maliki: 'A abordagem malikita valoriza a maslahah mursalah (bem público), sadd al-dhara’i’ e a prática de Medina.',
            shafii: 'A abordagem shafi‘ita segue estritamente o qiyas metódico e as cadeias textuais explícitas de al-Risala.',
            hanbali: 'A abordagem hanbalita prioriza textos explícitos aliados a ampla liberdade contratual e maslahah.',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: 'Questão de teste',
        options: {
          wallet: 'Uma carteira digital é dinheiro?',
          company: 'A empresa é pessoa jurídica?',
          mortgage: 'Como se avalia a locação-compra de imóveis?',
        },
      },
      school: {
        label: 'Lente de escola',
        options: { hanafi: 'Hanafita', maliki: 'Malikita', shafii: 'Shafi‘ita', hanbali: 'Hanbalita' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Ferramentas secundárias além das quatro fontes principais',
        positions: [
          { school: 'Hanafita', view: 'Recorre ao {{istihsan}} (preferir regra mais equitativa à analogia rígida) e valoriza fortemente o {{urf}} comercial.' },
          { school: 'Malikita', view: 'Destaca {{maslahah-mursalah}}, {{sadd-al-dharai}} e {{amal-ahl-al-madina}}.' },
          { school: 'Shafi‘ita', view: 'Rejeita o istihsan por considerá-lo subjetivo; exige {{qiyas}} rigoroso e {{istishab}} (presunção de continuidade).' },
          { school: 'Hanbalita', view: 'Prioriza textos mantendo ampla liberdade contratual salvo proibição explícita.' },
        ],
      },
    ],
    classicalVsModern:
      'Na era clássica, juristas trabalhavam individualmente por este filtro de quatro etapas emitindo fatwas. Hoje conselhos coletivos como a Academia de Fiqh da OCI e a AAOIFI reúnem juristas e economistas para aplicar estas etapas às finanças e tecnologia modernas.',
    verify: {
      'school-tools': 'Nuances entre juristas da mesma escola sobre os limites exatos de istihsan e maslahah mursalah.',
    },
    quiz: {
      q1: {
        prompt: 'No Usul al-Fiqh sunita clássico, qual é a ordem fundamental das quatro fontes primárias?',
        options: {
          a: 'Qiyas → Ijma → Suna → Alcorão',
          b: 'Alcorão → Suna → Ijma → Qiyas',
          c: 'Costume → Lei estatal → Alcorão → Qiyas',
        },
        explanation: 'O jurista consulta primeiro o Alcorão, depois a Suna, depois o consenso (Ijma) e então a analogia (Qiyas).',
      },
      q2: {
        prompt: 'Qual ferramenta é especialmente associada à escola hanafita para escolher uma solução mais equitativa em vez de uma analogia rígida?',
        options: { a: 'Istihsan', b: 'Sakk', c: 'Hawala' },
        explanation: 'O istihsan (preferência jurídica) permite afastar uma analogia aparente quando a equidade ou evidência mais forte o exige.',
      },
      q3: {
        prompt: 'O que significa «maslahah mursalah»?',
        options: {
          a: 'Uma pena fixa no direito penal',
          b: 'Um interesse público não ordenado nem proibido por texto específico',
          c: 'Um tipo de arrendamento agrícola',
        },
        explanation: 'Maslahah mursalah refere-se ao bem público sem texto específico expresso, amplamente usado no fiqh malikita.',
      },
    },
  },

  'm0-3-maqasid': {
    title: 'Maqasid al-Shariah: os cinco objetivos essenciais',
    oneLine:
      'Juristas clássicos como al-Ghazali e al-Shatibi defenderam que as normas jurídicas visam proteger cinco bens universais essenciais em três níveis de prioridade.',
    steps: {
      s1: {
        title: 'Por que olhar os propósitos e não só as regras',
        explain:
          'Al-Ghazali e depois al-Shatibi organizaram os {{maqasid}} — objetivos superiores da lei — mostrando que o direito visa preservar o bem-estar humano e evitar o dano.',
        ruleCard: {
          gloss: 'Propósitos superiores da lei',
          ruling: 'Toda norma legítima busca proteger o interesse humano e prevenir prejuízos.',
        },
      },
      s2: {
        title: 'Proteger a fé (Din) e a vida (Nafs)',
        explain:
          'Os anéis internos protegem a liberdade de consciência (Din) e a vida humana (Nafs) — por isso a necessidade ({{daruriyyat}}) prevalece sobre regras menores para salvar uma vida.',
      },
      s3: {
        title: 'Proteger o intelecto (Aql)',
        explain:
          'O terceiro anel protege a razão e clareza mental (Aql), explicando a proibição de substâncias intoxicantes bem como o incentivo ao saber e à prova rigorosa.',
      },
      s4: {
        title: 'Proteger a família (Nasl) e o património (Mal)',
        explain:
          'Os anéis externos protegem a linhagem familiar (Nasl) por contratos claros e os direitos patrimoniais (Mal) mediante justiça contratual, {{zakat}} e proibição de furto ou {{riba}}.',
        ruleCard: {
          gloss: 'As cinco necessidades indispensáveis',
          ruling: 'Medidas que destruam qualquer destes cinco bens contrariam o propósito da lei.',
        },
      },
      s5: {
        title: 'Três níveis de prioridade e máximas jurídicas',
        explain:
          'Os juristas distinguem necessidades ({{daruriyyat}}), exigências ({{hajiyyat}}, aliviar dificuldades) e refinamentos ({{tahsiniyyat}}). Autores modernos como Ibn Ashur acrescentaram justiça e liberdade.',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: 'Necessidades (Daruriyyat): regras de sobrevivência — proibição de homicídio, proteção de bens básicos, preservação da vida.',
            hajiyyat: 'Exigências (Hajiyyat): regras que removem rigidez — como venda futura salam ou facilidades de viagem.',
            tahsiniyyat: 'Refinamentos (Tahsiniyyat): ética e etiqueta — cortesia mercantil, mercados limpos, evitar desperdício.',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': 'Proibição do riba',
            'nikah-contract': 'Contrato de casamento e filiação',
            'ban-intoxicants': 'Proteger lucidez mental',
            'emergency-food': 'Alimento proibido para sobreviver',
          };
          const targetLabels: Record<string, string> = {
            nafs: 'Vida (Nafs)',
            aql: 'Intelecto (Aql)',
            nasl: 'Família (Nasl)',
            mal: 'Património (Mal)',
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
              ? `${cardName}: corresponde a ${tName}!`
              : `${cardName}: colocado em ${tName} (ligado sobretudo a ${expName}).`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' Arraste um cartão de regra para um anel para testar o propósito.'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: 'Nível de prioridade',
        options: { daruriyyat: 'Necessidades', hajiyyat: 'Exigências', tahsiniyyat: 'Refinamentos' },
      },
      assign: {
        label: 'Associe cada regra ao anel',
        items: {
          'ban-riba': 'Proibição do riba',
          'nikah-contract': 'Casamento e filiação',
          'ban-intoxicants': 'Proteger o discernimento',
          'emergency-food': 'Alimento proibido na sobrevivência',
        },
        targets: {
          nafs: 'Vida (Nafs)',
          aql: 'Intelecto (Aql)',
          nasl: 'Família (Nasl)',
          mal: 'Património (Mal)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Alargamento dos Maqasid além dos cinco clássicos',
        positions: [
          { school: 'Consenso clássico (al-Ghazali / al-Shatibi)', view: 'Focado em cinco proteções centrais (fé, vida, intelecto, família, bens) ordenadas em {{daruriyyat}}, {{hajiyyat}} e {{tahsiniyyat}}.' },
          { school: 'Pensadores modernos dos Maqasid (ex. Ibn Ashur)', view: 'Propõem acrescentar explicitamente justiça social, dignidade humana e liberdade aos objetivos essenciais.' },
        ],
      },
    ],
    classicalVsModern:
      'Classicamente os Maqasid funcionavam como bússola interpretativa com máximas legais («o dano deve ser removido», «a dificuldade traz facilidade»). Hoje em finanças islâmicas e bioética orientam a avaliação de inovações inéditas.',
    verify: {
      'modern-maqasid': 'Categorização detalhada de justiça e liberdade em Ibn Ashur e na pesquisa atual sobre Maqasid.',
    },
    quiz: {
      q1: {
        prompt: 'Que dois juristas clássicos estão mais ligados à formulação dos cinco Maqasid?',
        options: { a: 'Al-Ghazali e al-Shatibi', b: 'Al-Maqrizi e Disraeli', c: 'Ibn Battuta e Adam Smith' },
        explanation: 'Al-Ghazali (al-Mustasfa) e al-Shatibi (al-Muwafaqat) sistematizaram as cinco proteções e os três graus.',
      },
      q2: {
        prompt: 'Qual destes NÃO faz parte dos cinco essenciais clássicos?',
        options: { a: 'Património (Mal)', b: 'Intelecto (Aql)', c: 'Monopólio industrial' },
        explanation: 'Os cinco clássicos são fé (din), vida (nafs), intelecto (aql), família (nasl) e património (mal).',
      },
      q3: {
        prompt: 'Segundo a máxima «a dificuldade traz facilidade», que nível permite afastar uma regra menor para salvar uma vida?',
        options: { a: 'Refinamentos (tahsiniyyat)', b: 'Necessidades (daruriyyat)', c: 'Cortesia opcional' },
        explanation: 'Preservar a vida pertence às necessidades essenciais (daruriyyat), prevalecendo em emergências vitais.',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba: crescimento da dívida vs. partilha de risco',
    oneLine:
      'O direito islâmico clássico proíbe juros garantidos em empréstimos (riba) e orienta o financiamento para comércio lastreado em ativos ou parcerias com partilha de risco.',
    steps: {
      s1: {
        title: 'O que significa riba?',
        explain:
          'Significando literalmente «acréscimo» ou «excesso», {{riba}} designa um retorno contratual garantido num empréstimo ou troca desigual de bens fungíveis idênticos.',
        ruleCard: {
          gloss: 'Excedente proibido em dívida ou troca desigual',
          ruling: 'Estritamente proibido por consenso clássico em todas as grandes escolas.',
        },
      },
      s2: {
        title: 'Riba al-Nasi’ah: acréscimo por adiamento',
        explain:
          '{{riba-al-nasiah}} é cobrar extra apenas por conceder prazo num empréstimo {{qard}}. Quer o devedor prospere ou falhe, a dívida continua a crescer.',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `Dívida composta: ${amt.toLocaleString()} a ${rate}% por ${yrs} anos atinge ${owed.toLocaleString()} independentemente do resultado do negócio.`;
        },
      },
      s3: {
        title: 'Riba al-Fadl: troca desigual do mesmo bem',
        explain:
          '{{riba-al-fadl}} proíbe trocar à vista quantidades desiguais da mesma mercadoria base (classicamente ouro, prata, trigo, cevada, tâmaras ou sal) para impedir usura disfarçada.',
      },
      s4: {
        title: 'Por que juristas se opunham — e a visão económica clássica',
        explain:
          'Juristas clássicos viam o dinheiro como meio de troca que não deve gerar dinheiro sem risco ou comércio real. Economistas convencionais respondem que o juro compensa preferência temporal e inflação.',
      },
      s5: {
        title: 'A alternativa: partilha de lucros e perdas',
        explain:
          'Em vez de emprestar dinheiro a juro fixo, a jurisprudência orienta para {{mudarabah}}, {{musharakah}} ou venda de ativos — onde o retorno reflete o desempenho real.',
        ruleCard: {
          gloss: 'O ganho legítimo acompanha o risco real',
          ruling: 'O retorno do capital é lícito quando ligado à propriedade efetiva ou ao risco empresarial.',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `Projeto partilhado (${out}%): lucro total ${pnl.toLocaleString()}. O investidor recebe ${Math.round((pnl * share) / 100).toLocaleString()} (${share}%); o gestor recebe ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}.`;
          }
          return `Projeto partilhado (${out}%): o prejuízo de ${Math.abs(pnl).toLocaleString()} recai sobre o capital; o gestor perde o trabalho não remunerado.`;
        },
      },
      s6: {
        title: 'O debate moderno sobre juros bancários',
        explain:
          'Órgãos internacionais como a Academia de Fiqh da OCI equiparam juros bancários convencionais a {{riba}}. Uma minoria de eruditos e certas fatwas históricas (como no Egito) argumentaram que depósitos regulados diferem.',
      },
    },
    interaction: {
      amount: { label: 'Capital inicial' },
      years: { label: 'Anos' },
      rate: { label: 'Taxa de juro' },
      profitShare: { label: 'Quota de lucro do investidor' },
      outcome: { label: 'Resultado do projeto' },
    },
    schoolsDiffer: [
      {
        topic: 'Extensão do riba al-fadl além das seis mercadorias clássicas',
        positions: [
          { school: 'Hanafita e Hanbalita', view: 'Estendem a regra por peso ou medida e género comum a outros bens.' },
          { school: 'Malikita e Shafi‘ita', view: 'Ligam a analogia especificamente ao dinheiro (ouro/prata/moedas) e alimentos básicos ou armazenáveis.' },
        ],
      },
      {
        topic: 'Juros bancários modernos',
        positions: [
          { school: 'Conselhos maioritários (Academia OCI, AAOIFI)', view: 'Classificam empréstimos e depósitos bancários com juros como {{riba-al-nasiah}}.' },
          { school: 'Minoria / fatwas institucionais históricas', view: 'Alguns muftis (p. ex. certas fatwas egípcias sobre certificados de poupança estatais) distinguiram retornos regulados da usura predatória.' },
        ],
      },
    ],
    classicalVsModern:
      'Juristas clássicos examinavam trocas de mercadorias e empréstimos em dinares de ouro e dirhams de prata. Contemporâneos debatem moeda fiduciária, correção monetária e juros bancários — operando a banca islâmica sob proibição de juros.',
    verify: {
      'quran-riba-refs': 'Referências exatas dos versículos (tipicamente Alcorão 2:275-280 e 3:130) e redação precisa.',
      'bank-interest-debate': 'Cronologia histórica e alcance exato das fatwas institucionais egípcias sobre juros bancários.',
    },
    quiz: {
      q1: {
        prompt: 'O que distingue o riba al-nasi’ah do riba al-fadl?',
        options: {
          a: 'Riba al-nasi’ah é acréscimo por prazo numa dívida; riba al-fadl é troca à vista desigual do mesmo bem',
          b: 'Riba al-nasi’ah aplica-se só ao ouro; riba al-fadl só ao papel-moeda',
          c: 'Ambos significam doações de caridade',
        },
        explanation: 'Nasi’ah refere-se ao tempo na dívida, enquanto fadl trata da troca desigual imediata de bens iguais.',
      },
      q2: {
        prompt: 'Se um negócio perde 20% (sem negligência), o que acontece num empréstimo com juros vs. partilha de lucros?',
        options: {
          a: 'Em ambos o mutuário paga capital mais juros',
          b: 'No empréstimo deve capital e juros fixos; na partilha o capital absorve a perda financeira',
          c: 'Na partilha o trabalhador paga uma multa ao investidor',
        },
        explanation: 'O empréstimo garante retorno aconteça o que acontecer; a parceria liga ganhos e perdas à economia real.',
      },
      q3: {
        prompt: 'Como veem os principais órgãos internacionais de fiqh os juros bancários convencionais?',
        options: {
          a: 'Aprovam-nos por unanimidade',
          b: 'A maioria classifica-os como riba proibido, embora existam posições minoritárias',
          c: 'Exigem que todo banco cobre 5% de juros',
        },
        explanation: 'Organismos como a Academia da OCI consideram-nos riba, reconhecendo contudo debates minoritários.',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Gharar: incerteza nos contratos',
    oneLine:
      'O direito contratual islâmico anula acordos afetados por incerteza excessiva (gharar) sobre objeto, preço ou entrega, mas tolera ambiguidades menores inevitáveis.',
    steps: {
      s1: {
        title: 'O que significa gharar?',
        explain:
          '{{gharar}} designa risco oculto ou ambiguidade excessiva num contrato — por exemplo, vender algo sem saber o que é, se existe ou se pode ser entregue.',
        ruleCard: {
          gloss: 'Incerteza contratual excessiva',
          ruling: 'O gharar grave invalida contratos onerosos; o gharar menor é tolerado.',
        },
      },
      s2: {
        title: 'Três fontes de incerteza',
        explain:
          'Os juristas conferem três pontos antes de validar uma venda: o objeto está definido? O preço é claro? A entrega depende do vendedor?',
      },
      s3: {
        title: 'Exemplos clássicos proibidos',
        explain:
          'Os manuais citam como {{gharar}} grave vender «peixe ainda no mar», colheita futura sem especificação ou conteúdo desconhecido de uma caixa fechada.',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: 'nenhum item desconhecido',
            subject: 'objeto desconhecido',
            price: 'preço desconhecido',
            delivery: 'entrega desconhecida',
          };
          if (c === 'fish') return 'Venda de peixe ainda no mar: existência e entrega incertas → Defeituoso (gharar grave).';
          if (c === 'crop') return 'Venda de colheita não nascida sem especificar → Defeituoso (gharar grave).';
          if (c === 'car') return `Venda de carro com ${u === 'none' ? 'especificação completa → Válido' : `${uLabels[u] ?? u} → Defeituoso`}.`;
          if (c === 'rental') return 'Aluguer mensal fixo com gasto variável de água → Permitido (gharar menor inevitável).';
          return 'Contrato Salam padrão com qualidade, peso e data exatos → Exceção válida.';
        },
      },
      s4: {
        title: 'O gharar menor é tolerado',
        explain:
          'O direito permanece pragmático: juristas aceitam incerteza menor inevitável (gharar yasir), como alugar um quarto sem medir cada gota de água consumida.',
        ruleCard: {
          gloss: 'Incerteza menor e inevitável',
          ruling: 'Tolerada para que o comércio e as locações diárias funcionem.',
        },
      },
      s5: {
        title: 'Contratos futuros válidos: Salam e Istisna’',
        explain:
          'Bens ainda não fabricados ou colhidos podem ser vendidos por {{salam}} (commodities pagas adiantado) ou {{istisna}} (fabrico por encomenda) pois especificações exatas removem a ambiguidade.',
      },
    },
    interaction: {
      contract: {
        label: 'Exemplo de contrato',
        options: {
          fish: 'Peixe ainda no mar',
          crop: 'Colheita futura indefinida',
          car: 'Venda de automóvel (personalizável)',
          rental: 'Aluguer + uso menor de água',
          salam: 'Venda futura Salam especificada',
        },
      },
      unknown: {
        label: 'O que é desconhecido?',
        options: { none: 'Nada', subject: 'Objeto', price: 'Preço', delivery: 'Entrega' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Rigor da fronteira entre gharar menor e maior',
        positions: [
          { school: 'Malikita', view: 'Tende a admitir certos itens acessórios e doações (hibah) mesmo com alguma incerteza menor.' },
          { school: 'Shafi‘ita e Hanbalita', view: 'Aplicam critérios formais mais estritos sobre conhecimento de objeto e preço no ato da venda.' },
        ],
      },
    ],
    classicalVsModern:
      'Tratados clássicos avaliavam vendas de mercado como crias por nascer ou safras não pesadas. Académicos modernos aplicam o teste do gharar a derivados financeiros, opções, seguros e caixas aleatórias digitais.',
    quiz: {
      q1: {
        prompt: 'Que três elementos devem estar claros para evitar gharar excessivo numa venda?',
        options: {
          a: 'O objeto, o preço e a capacidade de entrega',
          b: 'A cor da tinta, o dia da semana e a idade do comprador',
          c: 'A agência bancária, o número fiscal e o símbolo da moeda',
        },
        explanation: 'Os juristas verificam definição clara do bem, preço certo e entrega viável.',
      },
      q2: {
        prompt: 'Como trata o direito islâmico a incerteza menor inevitável (ex. gasto exato de água num arrendamento)?',
        options: {
          a: 'Anula todos os contratos de locação',
          b: 'É tolerada como gharar menor (gharar yasir)',
          c: 'Transforma a renda em riba',
        },
        explanation: 'O gharar menor é tolerado para não bloquear transações quotidianas.',
      },
      q3: {
        prompt: 'Por que o contrato futuro Salam é válido embora a colheita ainda não exista?',
        options: {
          a: 'A especificação exata de tipo, qualidade, quantidade e data remove a incerteza excessiva',
          b: 'Porque vendas futuras ignoram todas as regras',
          c: 'Porque o preço é decidido após a colheita',
        },
        explanation: 'Pagamento integral adiantado e especificações estritas controlam a ambiguidade.',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Maysir: jogo de soma zero vs. criação de valor',
    oneLine:
      'O direito islâmico proíbe o maysir — a aposta de soma zero em que alguém ganha estritamente à custa de outro sem criar valor económico real.',
    steps: {
      s1: {
        title: 'O que significa maysir?',
        explain:
          '{{maysir}} vem de uma raiz árabe ligada a sorteios e ganho sem esforço; designa o jogo em que a riqueza muda de mãos por puro acaso.',
        ruleCard: {
          gloss: 'Jogo de azar ou aposta de soma zero',
          ruling: 'Proibido no consenso clássico quando os ganhos dependem de puro acaso.',
        },
      },
      s2: {
        title: 'Por que distinguir transferência de soma zero de comércio',
        explain:
          'Numa aposta, a riqueza total nunca cresce: o vencedor toma o que outros perdem. No comércio ou na {{mudarabah}}, o risco acompanha a produção de bens ou serviços úteis.',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return 'Empreendimento / ativo real ligado: o valor total cresce mediante trabalho e bens — saindo de um poço de soma zero para uma cadeia produtiva.';
          }
          return 'Modo aposta: 3 jogadores colocam 100 cada; 1 leva 300 e 2 perdem 100 cada. Valor social líquido criado = 0.';
        },
      },
      s3: {
        title: 'Como o fundo comum vira cadeia de valor',
        explain:
          'Ligue o capital a um bem real ou serviço útil — transportar trigo, fabricar bens ou partilhar perdas solidariamente ({{takaful}}) — e a estrutura económica muda.',
        ruleCard: {
          gloss: 'Troca na economia real',
          ruling: 'O risco comercial é lícito quando ligado a bens, serviços ou empresa produtiva.',
        },
      },
      s4: {
        title: 'Especulação vs. proteção comercial',
        explain:
          'Todo comerciante enfrenta variações de preço. Juristas distinguem o risco legítimo de manter stock real das apostas financeiras puras sobre preços sem entrega.',
      },
      s5: {
        title: 'Casos modernos debatidos',
        explain:
          'Juristas hoje debatem derivados (futuros, opções), seguros comerciais, lotarias e loot boxes digitais sob as lentes de {{maysir}} e {{gharar}}.',
        ruleCard: {
          gloss: 'Contratos financeiros contemporâneos',
          ruling: 'Muito debatidos; a maioria rejeita derivados puramente especulativos e propõe o takaful em vez de seguros.',
        },
      },
    },
    interaction: {
      mode: {
        label: 'Estrutura',
        options: { wager: 'Aposta de soma zero', venture: 'Empreendimento produtivo' },
      },
      realAsset: { label: 'Ligar bem / serviço real' },
    },
    schoolsDiffer: [
      {
        topic: 'Seguros comerciais convencionais e derivados financeiros modernos',
        positions: [
          {
            school: 'Maioria dos conselhos de finanças islâmicas (Academia OCI, AAOIFI)',
            view: 'Consideram seguros comerciais e derivados liquidados em dinheiro defeituosos por {{gharar}} e {{maysir}}, promovendo {{takaful}}.',
          },
          {
            school: 'Juristas minoritários',
            view: 'Argumentam que o seguro regulado mutualiza riscos reais em larga escala e serve a {{maslahah}}, distinto do jogo recreativo.',
          },
        ],
      },
    ],
    classicalVsModern:
      'Classicamente as regras de maysir visavam dados, sorteios de setas e apostas. Hoje o mesmo escrutínio aplica-se a opções de ações, futuros, especulação em criptoativos e caixas aleatórias de jogos.',
    verify: {
      'quran-maysir-refs': 'Referências corânicas exatas sobre maysir (usualmente Alcorão 2:219 e 5:90-91).',
      'modern-maysir-cases': 'Posições nacionais de fatwas sobre loot boxes de videojogos e swaps de cobertura.',
    },
    quiz: {
      q1: {
        prompt: 'O que caracteriza o maysir na jurisprudência islâmica?',
        options: {
          a: 'Uma parte ganha estritamente à custa de outra por acaso sem criar valor económico real',
          b: 'Qualquer negócio com lucros incertos',
          c: 'Uma margem fixa sobre mercadorias entregues',
        },
        explanation: 'Maysir é uma aposta de soma zero baseada na sorte, diferente do risco comercial produtivo.',
      },
      q2: {
        prompt: 'Como reage a maioria dos conselhos de finanças islâmicas ao seguro comercial convencional?',
        options: {
          a: 'Objetam por gharar/maysir e promovem o takaful cooperativo, embora uma minoria o permita',
          b: 'Todos os académicos declaram-no obrigatório',
          c: 'Seguros nunca são discutidos no fiqh moderno',
        },
        explanation: 'Há divergência académica: grandes conselhos preferem o takaful mútuo enquanto uma minoria aceita seguro regulado.',
      },
      q3: {
        prompt: 'O que transforma um fundo comum em comércio legítimo em vez de aposta?',
        options: {
          a: 'Dados mais coloridos',
          b: 'Ligar o capital a bens reais, serviços ou solidariedade mútua',
          c: 'Esconder as regras dos participantes',
        },
        explanation: 'A ligação à economia real ou ajuda mútua separa a empresa legítima do jogo de soma zero.',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: 'O portal de validade contratual',
    oneLine:
      'O direito mercantil islâmico parte de ampla liberdade contratual e testa cada acordo por quatro filtros: sem riba, sem gharar excessivo, sem maysir e com consentimento lícito.',
    steps: {
      s1: {
        title: 'A liberdade contratual é o padrão',
        explain:
          'Um equívoco comum supõe que o direito islâmico só permite uma curta lista de contratos antigos. A maioria dos juristas estabelece licitude por padrão salvo proibição explícita.',
        ruleCard: {
          gloss: 'Licitude por defeito nas transações',
          ruling: 'Novos contratos comerciais são válidos se evitarem proibições centrais e injustiça.',
        },
      },
      s2: {
        title: 'Portal 1: Sem Riba',
        explain:
          'Primeira verificação: o acordo inclui juros sobre um {{qard}} ou juros compostos por mora sobre dívida? Se sim, a primeira luz fica vermelha.',
      },
      s3: {
        title: 'Portal 2: Sem Gharar excessivo',
        explain:
          'Segunda verificação: objeto, preço e entrega estão suficientemente definidos? Ambiguidade menor passa; incerteza grave aciona o aviso de {{gharar}}.',
      },
      s4: {
        title: 'Portal 3: Sem Maysir',
        explain:
          'Terceira verificação: trata-se de troca real de bens ou serviços, ou de aposta pura ({{maysir}}) em que o ganho de um exige a perda de outro?',
      },
      s5: {
        title: 'Portal 4: Objeto lícito e consentimento mútuo',
        explain:
          'Última verificação: ambas as partes devem consentir livremente sem coação ou fraude, e o objeto deve ser lícito (sem bens furtados ou itens proibidos).',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': 'Contrato predefinido: Venda à vista de portátil — Preço claro, bem entregue, consentimento mútuo. Passa nos 4 portais!',
            'interest-loan': 'Contrato predefinido: Empréstimo em dinheiro a 12% — Falha no Portal 1 (Riba).',
            'mystery-box': 'Contrato predefinido: Caixa mistério selada — Falha no Portal 2 (Gharar excessivo: objeto desconhecido).',
            'lottery-ticket': 'Contrato predefinido: Bilhete de rifa em dinheiro — Falha no Portal 3 (Maysir) e Portal 2 (Gharar).',
            'late-compound': 'Contrato predefinido: Venda a crédito com multa composta por atraso — Falha no Portal 1 (Riba sobre dívida).',
            'valid-salam': 'Contrato predefinido: Venda a termo Salam de trigo especificada — Passa nos 4 portais pelas especificações exatas e pagamento antecipado!',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba',
              i.hasGharar && 'Gharar',
              i.hasMaysir && 'Maysir',
              i.unlawful && 'Objeto / Consentimento',
            ].filter(Boolean);
            return `Substituições ativas — Bloqueado em: ${fails.join(', ')}.`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: 'Contrato predefinido',
        options: {
          'clean-sale': '1. Venda à vista (Válido)',
          'interest-loan': '2. Empréstimo a 12% (Falha Riba)',
          'mystery-box': '3. Caixa mistério selada (Falha Gharar)',
          'lottery-ticket': '4. Bilhete de lotaria (Falha Maysir)',
          'late-compound': '5. Venda + mora composta (Riba)',
          'valid-salam': '6. Colheita Salam definida (Válido)',
        },
      },
      hasRiba: { label: 'Adicionar juro / multa de atraso' },
      hasGharar: { label: 'Ocultar especificações do bem' },
      hasMaysir: { label: 'Tornar o pagamento puramente aleatório' },
      unlawful: { label: 'Coação / bem ilícito' },
    },
    schoolsDiffer: [
      {
        topic: 'Amplitude da liberdade contratual em cláusulas adicionais',
        positions: [
          { school: 'Hanbalita (ex. Ibn Taymiyya)', view: 'Adota a visão mais ampla: cláusulas estipuladas pelas partes são válidas salvo proibição expressa.' },
          { school: 'Zahirita (histórica)', view: 'Posição mais restrita: apenas cláusulas expressamente citadas nos textos são válidas.' },
          { school: 'Hanafita, Malikita, Shafi‘ita', view: 'Posturas intermédias que validam cláusulas desde que não contrariem a essência do contrato nem criem {{riba}}/{{gharar}}.' },
        ],
      },
    ],
    classicalVsModern:
      'Nos tribunais clássicos de qadis, um contrato falho era nulo (batil) ou saneável removendo a cláusula defeituosa (fasid, sobretudo no fiqh hanafita). Bancos islâmicos modernos automatizam esses filtros via comités de sharia e padrões AAOIFI.',
    quiz: {
      q1: {
        prompt: 'Qual é o ponto de partida para contratos comerciais segundo a maioria dos juristas?',
        options: {
          a: 'Licitude exceto se incidir uma proibição específica (como riba ou gharar excessivo)',
          b: 'Qualquer contrato moderno é ilegal se não existia antes do ano 900',
          c: 'Só é permitida troca direta sem moeda',
        },
        explanation: 'A maioria afirma ampla liberdade contratual evitando riba, gharar excessivo, maysir e coação.',
      },
      q2: {
        prompt: 'Que portal bloquearia a venda de um item não especificado dentro de uma caixa fechada?',
        options: { a: 'Portal 2: Gharar excessivo', b: 'Portal 1: Riba al-Nasi’ah', c: 'Nenhum — caixas mistério passam todos' },
        explanation: 'Vender um objeto indefinido cria incerteza excessiva (gharar).',
      },
      q3: {
        prompt: 'Além de evitar riba, gharar e maysir, o que verifica o Portal 4?',
        options: {
          a: 'Consentimento mútuo livre e objeto lícito',
          b: 'Se o comprador é um banco',
          c: 'Se o preço duplica a cada ano',
        },
        explanation: 'Um contrato válido exige consentimento livre e objeto lícito e entregável.',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Parcerias Mudarabah e Musharakah',
    oneLine:
      'As parcerias islâmicas distinguem financiamento de capital único (Mudarabah) da coempresa com capital misto (Musharakah), ligando lucros a rácios acordados e perdas ao capital investido.',
    steps: {
      s1: {
        title: 'Duas estruturas clássicas de participação',
        explain:
          'Sem empréstimos com juros, o comércio islâmico recorre a sociedades: {{mudarabah}} (investidor passivo + gestor) e {{musharakah}} (empreendimento conjunto de capital).',
        ruleCard: {
          gloss: 'Parceria comanditária e sociedade de capital conjunto',
          ruling: 'Alternativas lícitas aos empréstimos comerciais com juros.',
        },
      },
      s2: {
        title: 'Quem entra com o capital inicial?',
        explain:
          'Na {{mudarabah}}, só o Sócio A ({{rabb-al-mal}}) aporta 100.000 de capital enquanto B ({{mudarib}}) gere. Na {{musharakah}}, ambos aportam capital (ex. 60.000 e 40.000).',
      },
      s3: {
        title: 'Os lucros dividem-se por percentagem acordada',
        explain:
          'Ambos os contratos proíbem garantir valor fixo. Os sócios definem uma repartição percentual — ex. 60/40 — de qualquer lucro real.',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudarabah' : 'Musharakah';
          if (pnl >= 0) {
            return `${label} (+${out}%): lucro de ${pnl.toLocaleString()} divide-se ${ratio}% (${Math.round((pnl * ratio) / 100).toLocaleString()}) para A e ${100 - ratio}% (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) para B.`;
          }
          return `${label} (${out}% prejuízo): ${type === 'mudarabah' ? 'o Sócio A absorve 100% da perda financeira; B perde o trabalho não remunerado.' : 'o prejuízo de ' + Math.abs(pnl).toLocaleString() + ' reparte-se estritamente 60/40 conforme capital (60k / 40k).'}`;
        },
      },
      s4: {
        title: 'As perdas seguem a titularidade do capital',
        explain:
          'Sem negligência culposa, toda perda financeira segue estritamente a quota de capital: 100% no investidor em {{mudarabah}}, ou proporcional (ex. 60/40) em {{musharakah}}.',
      },
      s5: {
        title: 'Musharakah decrescente na habitação moderna',
        explain:
          'Bancos islâmicos adaptam a {{musharakah}} como «Musharakah decrescente» para habitação: banco e comprador detêm o imóvel em conjunto e o comprador paga renda enquanto recompra as quotas do banco.',
      },
    },
    interaction: {
      kind: {
        label: 'Tipo de parceria',
        options: {
          mudarabah: 'Mudarabah (capital 100% / 0%)',
          musharakah: 'Musharakah (capital 60% / 40%)',
        },
      },
      ratio: { label: 'Quota de lucro do sócio A' },
      outcome: { label: 'Desfecho do negócio' },
    },
    schoolsDiffer: [
      {
        topic: 'A quota de lucro pode diferir da quota de capital na Musharakah?',
        positions: [
          { school: 'Hanafita e Hanbalita', view: 'Permitem que o rácio de lucro difira do capital se um sócio assumir trabalho adicional (perdas seguem sempre o capital).' },
          { school: 'Malikita e Shafi‘ita', view: 'Exigem normalmente que tanto lucros quanto perdas sigam exatamente a proporção de capital.' },
        ],
      },
    ],
    classicalVsModern:
      'Mudarabah e Musharakah sustentaram caravanas da Rota da Seda e do Mediterrâneo. Bancos modernos usam-nas menos para PME por custos de acompanhamento, preferindo Musharakah decrescente em habitação e projetos.',
    verify: {
      'hanafi-profit-ratio': 'Condições exatas em direito hanafita sobre quando um sócio passivo pode exceder a sua quota de capital.',
    },
    quiz: {
      q1: {
        prompt: 'Qual é a diferença essencial entre Mudarabah e Musharakah?',
        options: {
          a: 'Na Mudarabah apenas um aporta o capital; na Musharakah ambos os sócios aportam capital',
          b: 'Mudarabah cobra juro fixo; Musharakah não',
          c: 'Musharakah proíbe partilhar lucros',
        },
        explanation: 'Mudarabah junta investidor passivo e gestor; Musharakah reúne entradas conjuntas de capital.',
      },
      q2: {
        prompt: 'Se uma Musharakah (capital 60% / 40%) perder 10.000 sem negligência, como é repartida a perda?',
        options: {
          a: 'Segundo a percentagem de lucro escolhida livremente',
          b: '6.000 por A e 4.000 por B (estritamente pelo capital)',
          c: '100% pelo gestor',
        },
        explanation: 'Em todo o fiqh maioritário, o prejuízo financeiro na Musharakah segue estritamente a quota de capital.',
      },
      q3: {
        prompt: 'Como funciona a Musharakah decrescente no financiamento habitacional islâmico?',
        options: {
          a: 'Banco e cliente são coproprietários da casa; o cliente paga renda e compra gradualmente as quotas do banco',
          b: 'O cliente nunca adquire propriedade',
          c: 'O banco empresta dinheiro a taxa variável',
        },
        explanation: 'Cada prestação combina renda pela parte restante do banco e aquisição gradual de capital.',
      },
    },
  },

  'm2-3-ijara': {
    title: 'Ijara: arrendar o uso mantendo a propriedade',
    oneLine:
      'Na Ijara, o proprietário conserva o título legal e assume riscos estruturais maiores enquanto arrenda a utilidade (usufruto) do bem mediante uma renda acordada.',
    steps: {
      s1: {
        title: 'Vender o uso, não o bem em si',
        explain:
          '{{ijara}} consiste em alugar a utilidade (usufruto) de um ativo por prazo e renda determinados. Como o locador mantém o título, o pagamento remunera o uso de um ativo real.',
        ruleCard: {
          gloss: 'Locação de usufruto ou serviços',
          ruling: 'Lícita quando o ativo, o prazo e a renda estão claramente definidos.',
        },
      },
      s2: {
        title: 'O uso circula; o título permanece ancorado',
        explain:
          'O locatário conduz o veículo e paga a renda, enquanto a propriedade permanece com o locador — ao contrário de um empréstimo em que o comprador é dono desde o primeiro dia.',
      },
      s3: {
        title: 'Quem paga se o bem avariar ou se perder?',
        explain:
          'A titularidade traz responsabilidade: o locador arca com manutenção estrutural e perda total fortuita. O locatário paga combustível corrente e danos por mau uso.',
        ruleCard: {
          gloss: 'O direito ao rendimento acompanha o encargo do risco',
          ruling: 'O locador deve suportar reparações ligadas à propriedade para justificar a renda.',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return 'Avaria estrutural / de propriedade: o dono (locador) paga o reparo; se ficar inutilizável sem culpa do locatário, a renda cessa.';
          }
          if (dmg === 'misuse') {
            return 'Mau uso / negligência do locatário: o utilizador responde pelas reparações decorrentes de descuido.';
          }
          return 'Selecione um incidente de manutenção acima para ver quem suporta o custo de reparação.';
        },
      },
      s4: {
        title: 'Ijara wa Iqtina: locação com transferência final',
        explain:
          'Bancos islâmicos costumam juntar ao arrendamento uma promessa separada de doação ou venda final ({{ijara-wa-iqtina}}). Fundir ambos numa única cláusula vinculativa gera debate.',
        ruleCard: {
          gloss: 'Locação que termina com transmissão de propriedade',
          ruling: 'Autorizada pela AAOIFI quando a transferência ocorre por ato separado de doação ou venda.',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? 'Modo locação-aquisição ativo: no fim do prazo, um ato separado de doação ou venda transfere o título ao locatário.'
            : 'Modo Ijara simples ativo: no término do contrato, o veículo regressa ao proprietário.',
      },
      s5: {
        title: 'Como os bancos ajustam rendas a longo prazo',
        explain:
          'Em arrendamentos imobiliários de 15 a 25 anos, os bancos reajustam a renda a cada 1–3 anos segundo um índice de referência — alimentando debates sobre semelhança com taxas variáveis.',
      },
    },
    interaction: {
      mode: {
        label: 'Modelo de locação',
        options: {
          plain: 'Ijara simples (regressa ao dono)',
          iqtina: 'Ijara wa Iqtina (transferência final)',
        },
      },
      damageType: {
        label: 'Testar incidente técnico',
        options: {
          none: 'Funcionamento normal',
          structural: 'Falha grave de motor / telhado',
          misuse: 'Dano por negligência do locatário',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Combinar arrendamento e transferência futura de propriedade',
        positions: [
          { school: 'AAOIFI e muitos comités atuais', view: 'Permitem {{ijara-wa-iqtina}} desde que o contrato de locação e o ato final de venda/doação sejam juridicamente independentes.' },
          { school: 'Críticos e abordagem clássica estrita', view: 'Alertam contra atar dois contratos interdependentes ou transferir na prática manutenção estrutural ao locatário.' },
        ],
      },
    ],
    classicalVsModern:
      'Classicamente a Ijara regia trabalho, habitações e animais de carga com manutenção pesada a cargo do proprietário. Bancos modernos adaptaram-na ao leasing imobiliário e de equipamentos.',
    verify: {
      'ijara-transfer': 'Requisitos exatos de redação que separam o arrendamento da transferência final na norma AAOIFI n.º 9.',
    },
    quiz: {
      q1: {
        prompt: 'Numa Ijara válida, quem suporta grandes reparações estruturais para manter o bem utilizável?',
        options: { a: 'O proprietário (locador)', b: 'Sempre o locatário, mesmo por defeitos ocultos', c: 'Nenhuma das partes' },
        explanation: 'Como mantém o título e recebe renda, o locador responde pela manutenção estrutural.',
      },
      q2: {
        prompt: 'O que distingue Ijara wa Iqtina da Ijara simples?',
        options: {
          a: 'Termina com um ato separado de doação ou venda que transfere a propriedade ao cliente',
          b: 'Proíbe cobrar renda',
          c: 'Transforma o arrendamento em empréstimo de dinheiro',
        },
        explanation: 'Ijara wa Iqtina associa a locação a uma transferência separada ao fim do contrato.',
      },
      q3: {
        prompt: 'Quando responde o locatário por danos no bem arrendado?',
        options: {
          a: 'Quando há negligência ou mau uso comprovado da sua parte',
          b: 'Nunca, em circunstância alguma',
          c: 'Sempre que variam as taxas globais de juro',
        },
        explanation: 'O locatário é depositário do bem e responde por estragos oriundos de descuido ou abuso.',
      },
    },
  },

  'm2-4-salam': {
    title: 'Salam: financiamento agrícola a termo',
    oneLine:
      'O Salam permite ao comprador pagar hoje integralmente por bens padronizados a entregar numa colheita futura — dando liquidez ao produtor sem empréstimo com juros.',
    steps: {
      s1: {
        title: 'Por que agricultores precisam de dinheiro antes da colheita',
        explain:
          'O agricultor precisa de fundos na sementeira para sementes e irrigação antes de existir colheita. Pedir com juros gera {{riba}}; vender colheita indefinida gera {{gharar}}.',
      },
      s2: {
        title: 'Pagamento integral antecipado no contrato',
        explain:
          'No {{salam}}, o comprador paga 100% do preço à vista na assinatura (regra maioritária). Em troca, o agricultor assume obrigação de entrega de um volume exato na colheita.',
        ruleCard: {
          gloss: 'Venda futura pré-paga de bens fungíveis especificados',
          ruling: 'Exceção lícita à venda do inexistente se paga à vista e especificada com rigor.',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `Pagamento inicial: ${tons} toneladas × ${price}/ton = ${(tons * price).toLocaleString()} entregues na assinatura.`;
        },
      },
      s3: {
        title: 'Especificações estritas eliminam o Gharar',
        explain:
          'Para evitar {{gharar}}, o contrato deve fixar variedade, grau de qualidade, peso ou volume exato, data e local de entrega — sobre bens fungíveis não presos a um único talhão.',
        dynamicNote: (i) =>
          i.vagueSpec
            ? 'DEFEITUOSO: com especificações vagas o contrato Salam falha por gharar excessivo!'
            : 'VÁLIDO: variedade (trigo duro vermelho), grau 1, tonelagem exata e data de entrega estão definidos.',
      },
      s4: {
        title: 'Entrega na colheita sem dívida composta',
        explain:
          'Na colheita, o produtor entrega os sacos acordados no armazém. Se a sua terra produzir menos, completa com igual grau no mercado.',
      },
      s5: {
        title: 'Salam paralelo no financiamento de mercadorias',
        explain:
          'Bancos islâmicos usam «Salam paralelo»: compram adiantado a produtores num contrato e vendem a termo equivalente num segundo contrato totalmente independente.',
      },
    },
    interaction: {
      tons: { label: 'Quantidade' },
      price: { label: 'Preço por tonelada' },
      vagueSpec: { label: 'Especificações vagas' },
    },
    schoolsDiffer: [
      {
        topic: 'O preço do Salam deve ser pago imediatamente na sessão contratual?',
        positions: [
          { school: 'Hanafita, Shafi‘ita, Hanbalita', view: 'Exigem pagamento total no ato da assinatura para não trocar dívida futura por outra dívida futura.' },
          { school: 'Malikita', view: 'Permitem pequeno atraso de até três dias (ou costume local) sem acréscimo no preço.' },
        ],
      },
    ],
    classicalVsModern:
      'Classicamente o Salam financiava tâmaras, grãos e caravanas em Medina. Hoje bancos e cooperativas agrícolas usam Salam e Salam paralelo para financiar insumos e safras.',
    quiz: {
      q1: {
        prompt: 'Como o Salam apoia um agricultor sem empréstimo com juros?',
        options: {
          a: 'O comprador paga 100% adiantado por colheitas especificadas a entregar depois',
          b: 'O agricultor toma dinheiro a 12% de juro após colher',
          c: 'Nem preço nem quantidade são combinados antes',
        },
        explanation: 'O pagamento inicial fornece liquidez hoje contra entrega futura padronizada.',
      },
      q2: {
        prompt: 'O que acontece a um contrato Salam se qualidade e quantidade ficarem vagas?',
        options: {
          a: 'Torna-se defeituoso por gharar excessivo',
          b: 'O comprador escolhe qualquer volume pelo dobro do preço',
          c: 'Nada muda',
        },
        explanation: 'Especificação precisa de tipo, qualidade, quantidade e data é obrigatória.',
      },
      q3: {
        prompt: 'Em que difere a escola malikita quanto ao pagamento inicial no Salam?',
        options: {
          a: 'Toleram até ~3 dias após assinatura enquanto outras exigem pagamento imediato',
          b: 'Proíbem totalmente o Salam',
          c: 'Permitem pagar tudo após a colheita',
        },
        explanation: 'Hanafitas, shafi‘itas e hanbalitas exigem entrega no ato; malikitas admitem curta tolerância.',
      },
    },
  },

  'm2-5-istisna': {
    title: 'Istisna’: fabrico e marcos de construção',
    oneLine:
      'O Istisna’ permite encomendar edifícios ou equipamentos fabricados à medida com pagamentos escalonados por etapas em vez de pagar tudo à cabeça.',
    steps: {
      s1: {
        title: 'Encomendar algo que ainda não existe',
        explain:
          'Ao contrário de comprar stock pronto, navios, máquinas ou imóveis precisam ser construídos por encomenda. {{istisna}} fixa plantas e especificações antes de iniciar a obra.',
        ruleCard: {
          gloss: 'Contrato de fabrico ou construção',
          ruling: 'Válido com especificações claras; pagamento à vista, por etapas ou diferido.',
        },
      },
      s2: {
        title: 'Como o Istisna’ difere do Salam',
        explain:
          'O {{salam}} exige em regra 100% à vista para bens genéricos. Desenvolvido a partir do {{istihsan}} hanafita, o {{istisna}} permite pagamentos escalonados conforme o progresso.',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Modo Istisna’ escalonado: ${m} de 4 pisos construídos (${m * 25}% libertado após vistoria).`
            : `Modo tudo adiantado (tipo Salam): 100% pago no passo 0 para ${m} de 4 pisos — maior risco de contraparte para o cliente.`;
        },
      },
      s3: {
        title: 'Inspeção por marcos e liberação gradual',
        explain:
          'Cada etapa verificada — fundações, estrutura, redes, entrega — liberta uma parcela do pagamento, reduzindo o risco de pagar antes por obra inacabada.',
      },
      s4: {
        title: 'Quem suporta risco de obra e defeitos?',
        explain:
          'Até à aceitação formal, o construtor assume risco de materiais, danos no estaleiro e defeitos. Após entrega aprovada, o risco passa ao cliente.',
      },
      s5: {
        title: 'Istisna’ paralelo em financiamento de infraestruturas',
        explain:
          'Bancos usam frequentemente {{istisna}} paralelo para hospitais, centrais ou habitação: um contrato com o empreiteiro e um segundo contrato independente com o comprador final.',
      },
    },
    interaction: {
      milestones: { label: 'Marcos da obra' },
      payMode: {
        label: 'Plano de pagamento',
        options: {
          staged: 'Marcos por avanço (Istisna’)',
          upfront: 'Tudo adiantado (tipo Salam)',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Reconhecimento clássico do Istisna’ como contrato autónomo',
        positions: [
          { school: 'Hanafita', view: 'Reconhece {{istisna}} como contrato independente válido por {{istihsan}} e costume ({{urf}}).' },
          { school: 'Malikita, Shafi‘ita, Hanbalita (clássico)', view: 'Enquadravam a encomenda em {{salam}} (pago adiantado) ou {{ijara}} (só mão de obra); muitos modernos seguem a via hanafita.' },
        ],
      },
    ],
    classicalVsModern:
      'Classicamente Istisna’ cobria artesãos, ferramentas e embarcações por encomenda. Hoje a norma AAOIFI n.º 11 regula grandes obras e sukuk al-istisna’.',
    verify: {
      'istisna-standard': 'Limites precisos para cláusulas penais por atraso na norma AAOIFI n.º 11.',
    },
    quiz: {
      q1: {
        prompt: 'Em que difere o pagamento no Istisna’ face ao Salam?',
        options: {
          a: 'Istisna’ permite pagamentos escalonados por etapas ou diferidos, enquanto o Salam exige geralmente pagamento integral à vista',
          b: 'Istisna’ proíbe pagar por 10 anos após entrega',
          c: 'Não há diferença',
        },
        explanation: 'A flexibilidade de parcelas por etapas torna o Istisna’ ideal para construção e engenharia.',
      },
      q2: {
        prompt: 'Qual escola clássica consagrou originalmente o Istisna’ como contrato distinto?',
        options: { a: 'Hanafita', b: 'Zahirita', c: 'Common Law inglês' },
        explanation: 'Juristas hanafitas validaram-no por istihsan e costume comercial.',
      },
      q3: {
        prompt: 'Antes da inspeção final e entrega, quem assume o risco de dano ou defeito na obra?',
        options: {
          a: 'O fabricante / construtor',
          b: 'O cliente antes de receber as chaves',
          c: 'A câmara municipal',
        },
        explanation: 'Enquanto não concluído e entregue, o risco permanece com o construtor.',
      },
    },
  },
};
