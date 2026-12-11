import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const PT_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: 'Zakat: limiar do Nisab e distribuição',
    oneLine:
      'A zakat é uma contribuição anual obrigatória de 2,5 % sobre poupanças líquidas e estoques comerciais mantidos acima de um limiar (nisab) por um ano lunar (hawl), destinada a oito categorias.',
    steps: {
      s1: {
        title: 'Um dever obrigatório, não simples esmola facultativa',
        explain:
          'A {{zakat}} é uma obrigação patrimonial no islão concebida para fazer circular riqueza ociosa e apoiar os vulneráveis em vez de entesourar.',
        ruleCard: {
          gloss: 'Contribuição anual obrigatória sobre património elegível',
          ruling: 'Obrigatória a 2,5 % sobre dinheiro e estoque acima do nisab após um ano lunar.',
        },
      },
      s2: {
        title: 'Passo 1: Verificar o limiar do Nisab',
        explain:
          'Apenas o património líquido acima do {{nisab}} é tributado. Classicamente equivale a cerca de 85 g de ouro ou 595 g de prata após deduzir dívidas imediatas.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? 'nisab de ouro' : 'nisab de prata';
          return `Património líquido tributável: $${z.net.toLocaleString()} face ao ${stdLabel} (~$${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Acima do nisab.' : 'Abaixo do nisab — zakat devida = 0.'}`;
        },
      },
      s3: {
        title: 'Passo 2: Um ano lunar completo (Hawl)',
        explain:
          'Os ativos devem permanecer acima do {{nisab}} durante um ano lunar ({{hawl}}). Habitação própria, ferramentas de trabalho e regras agrícolas ou pecuárias seguem regimes próprios.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return 'Hawl NÃO cumprido: 0 zakat devida antes de completar um ano lunar acima do nisab.';
          return z.aboveNisab
            ? `Hawl cumprido e limiar atingido: 2,5 % devidos = $${z.due.toLocaleString()}.`
            : 'Hawl cumprido, mas património líquido abaixo do nisab: 0 zakat devida.';
        },
      },
      s4: {
        title: 'Passo 3: 2,5 % seguem para oito canais',
        explain:
          'Quando devida, a alíquota de 2,5 % abastece oito categorias corânicas: pobres, necessitados, coletores, corações a conciliar, libertação de cativos, endividados, causas públicas/espirituais e viajantes em apuros.',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `Distribuindo $${z.due.toLocaleString()} pelos oito canais (~$${Math.round(z.due / 8).toLocaleString()} por canal como ilustração).`
            : 'Sem valor devido com estes números — ultrapasse o nisab e ative o hawl para ver a partilha.';
        },
      },
      s5: {
        title: 'Ativos modernos: ações, reforma e joalharia',
        explain:
          'Normas atuais aplicam 2,5 % a saldos bancários e criptoativos, e ao valor de mercado em ações negociadas ou cerca de 25–30 % de ativos zakatáveis em ações de longo prazo.',
      },
    },
    interaction: {
      cash: { label: 'Dinheiro e poupanças' },
      goldSilver: { label: 'Ouro / prata' },
      tradeStock: { label: 'Stock comercial' },
      debts: { label: 'Dívidas exigíveis' },
      hawl: { label: 'Mantido 1 ano lunar (Hawl)' },
      nisabStd: {
        label: 'Padrão do Nisab',
        options: { silver: 'Prata (~595 g)', gold: 'Ouro (~85 g)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Referência Ouro vs. Prata para o nisab de poupança',
        positions: [
          { school: 'Hanafita e eruditos focados em amparo social', view: 'Adotam o {{nisab}} de prata mais baixo (~595 g) para ampliar recursos destinados aos necessitados.' },
          { school: 'Muitos conselhos modernos', view: 'Usam o {{nisab}} de ouro (~85 g) como referência mais estável de capacidade financeira atual.' },
        ],
      },
      {
        topic: 'Joalharia pessoal de ouro e prata usada regularmente',
        positions: [
          { school: 'Malikita, Shafi‘ita, Hanbalita', view: 'Isentam joias pessoais usadas habitualmente como adorno.' },
          { school: 'Hanafita', view: 'Incluem joias de ouro e prata acima do {{nisab}} no cálculo anual.' },
        ],
      },
    ],
    classicalVsModern:
      'Historicamente a zakat passava pelo Bayt al-Mal e distribuição local. Hoje alguns Estados cobram-na por lei (Arábia Saudita, Paquistão, Malásia), enquanto na maioria dos países cada pessoa calcula e entrega diretamente ou via instituições.',
    verify: {
      'nisab-values': 'Equivalências exatas em gramas (~85 g ouro / ~595 g prata) e conversão pela cotação atual.',
      'debt-deduction': 'Divergências entre escolas sobre dedução de dívidas de longo prazo frente a prestações correntes.',
      'quran-9-60': 'Citação exata de Alcorão 9:60 com as oito categorias beneficiárias.',
    },
    quiz: {
      q1: {
        prompt: 'Qual é a taxa anual padrão da zakat sobre dinheiro, ouro/prata e estoque comercial?',
        options: { a: '2,5 %', b: '20 %', c: '10 % sobre todos os salários pessoais' },
        explanation: 'Dinheiro e mercadorias acima do nisab após um ano pagam 2,5 % (agricultura e gado seguem tabelas próprias).',
      },
      q2: {
        prompt: 'Quando NÃO há zakat devida mesmo com 4.000 $ em dinheiro?',
        options: {
          a: 'Se o património líquido estiver abaixo do nisab escolhido ou não completou um ano lunar (hawl)',
          b: 'Sempre que a pessoa morar numa cidade',
          c: 'Dinheiro nunca paga zakat',
        },
        explanation: 'Ambas as condições — superar o nisab e mantê-lo por um ano lunar completo — são necessárias.',
      },
      q3: {
        prompt: 'Quantas categorias beneficiárias são especificadas para receber zakat?',
        options: {
          a: 'Duas categorias',
          b: 'Oito categorias (pobres, necessitados, endividados, viajantes em apuros, etc.)',
          c: 'Orçamentos rodoviários gerais sem restrição',
        },
        explanation: 'O direito clássico restringe a destinação da zakat a essas oito categorias específicas.',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Waqf: fundações beneficentes perpétuas',
    oneLine:
      'Um waqf vincula permanentemente um capital produtivo em fideicomisso para que seus rendimentos anuais financiem escolas, hospitais ou serviços cívicos por gerações.',
    steps: {
      s1: {
        title: 'Proteger o principal, gastar apenas o fruto',
        explain:
          'O {{waqf}} separa o património perpétuo do rendimento recorrente. Uma vez instituídos, terras, lojas ou pomares não podem ser vendidos, herdados nem confiscados.',
        ruleCard: {
          gloss: 'Fideicomisso filantrópico perpétuo',
          ruling: 'O principal fica preservado; o rendimento líquido financia a finalidade escolhida pelo instituidor.',
        },
      },
      s2: {
        title: 'Como cidades históricas financiavam serviços públicos',
        explain:
          'Nas cidades islâmicas clássicas, mercadores e governantes dotavam mercados, fazendas e banhos para manter hospitais gratuitos, refeitórios, bibliotecas e universidades como al-Qarawiyyin e al-Azhar.',
      },
      s3: {
        title: 'Doação única vs. Waqf em 100 anos',
        explain:
          'Uma doação comum esgota o valor de imediato. Um {{waqf}} produz renda anual contínua (ex. 5 %/ano) e ultrapassa o impacto acumulado da doação simples após 20 anos.',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `Doação única no ano ${yr}: 100.000 $ gastos de uma vez no ano 1; principal restante = 0 $, impacto total = 100.000 $.`;
          }
          return `Waqf no ano ${yr}: os 100.000 $ de capital continuam intactos; a 5 %/ano, o financiamento acumulado chega a $${waqfTotal.toLocaleString()}.`;
        },
      },
      s4: {
        title: 'Administradores (Mutawallis) e rigidez das cartas',
        explain:
          'Um administrador ({{mutawalli}}) gere o ativo e garante primeiro a manutenção antes de distribuir excedentes. Classicamente a escritura era quase imutável — protegendo contra confiscos, mas limitando ajustes.',
      },
      s5: {
        title: 'Waqf vs. fundações modernas',
        explain:
          'Fundações modernas têm personalidade jurídica e realocam carteiras livremente. Leis atuais adaptam o {{waqf}} — via waqf monetário e Sukuk al-Waqf — para recuperar essa flexibilidade.',
      },
    },
    interaction: {
      years: { label: 'Horizonte temporal' },
      model: {
        label: 'Modelo',
        options: { waqf: 'Waqf (capital preservado)', donation: 'Doação única (gasta uma vez)' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Um waqf é imediatamente irrevogável e o «waqf monetário» é lícito?',
        positions: [
          { school: 'Abu Hanifa vs. discípulos e maioria', view: 'Abu Hanifa aceitou inicialmente revogação antes da morte; Abu Yusuf, al-Shaybani e a maioria malikita/shafi‘ita/hanbalita julgaram irrevogável desde a declaração.' },
          { school: 'Hanafitas otomanos e conselhos atuais vs. restrição inicial', view: 'Obras antigas restringiam waqf a imóveis, enquanto tribunais otomanos e conselhos modernos admitem waqf monetário mantendo o capital.' },
        ],
      },
    ],
    classicalVsModern:
      'No auge otomano, waqfs custeavam ampla parte de escolas, hospitais e aquedutos fora do orçamento fiscal. Nos séculos XIX–XX muitos Estados nacionalizaram-nos; hoje fundos waqf monetários renovam essa tradição.',
    verify: {
      'hanafi-irrevocability': 'Detalhes do debate hanafita inicial entre Abu Hanifa e os seus dois principais discípulos.',
      'waqf-universities': 'Datas de fundação e escrituras antigas de al-Qarawiyyin (859) e al-Azhar (970).',
    },
    quiz: {
      q1: {
        prompt: 'O que acontece ao ativo principal (pomar ou prédio) dentro de um waqf?',
        options: {
          a: 'É preservado perpetuamente em fideicomisso e apenas a renda gerada é gasta',
          b: 'É vendido no primeiro ano e gasto logo em seguida',
          c: 'É repartido anualmente entre primos distantes',
        },
        explanation: 'O waqf mantém o capital inalienável e distribui os rendimentos regulares ao objeto instituído.',
      },
      q2: {
        prompt: 'Que dilema a rigidez das escrituras clássicas de waqf criou ao longo dos séculos?',
        options: {
          a: 'Protegia os bens contra confisco, mas dificultava realocar recursos para novas necessidades urbanas',
          b: 'Proibia construir escolas',
          c: 'Cobrava juros ao fundador',
        },
        explanation: 'A inalterabilidade protegia contra expropriações mas limitava adaptações económicas.',
      },
      q3: {
        prompt: 'Quem gere um waqf e assegura a manutenção antes de distribuir rendimentos?',
        options: { a: 'O mutawalli (administrador)', b: 'Um corretor de bolsa', c: 'O comprador de uma Murabaha' },
        explanation: 'O mutawalli administra o fundo, financia a conservação do ativo e distribui o excedente.',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Mirath: quotas hereditárias fixas (‘Ilm al-Fara’id)',
    oneLine:
      'O direito sucessório islâmico limita o testamento livre a um terço para não herdeiros e divide o restante segundo frações corânicas fixas entre cônjuges, pais e filhos.',
    steps: {
      s1: {
        title: 'Dívidas e legados vêm antes dos herdeiros',
        explain:
          'Antes de partilhar uma herança ({{mirath}}), pagam-se despesas funerárias e dívidas. Um testamento ({{wasiyyah}}) pode legar até um terço (1/3) a não herdeiros; acima disso exige acordo dos herdeiros.',
        ruleCard: {
          gloss: 'Legado facultativo limitado a um terço',
          ruling: 'Teto de 1/3 do espólio líquido para não herdeiros; legar a um herdeiro exige consenso dos demais.',
        },
      },
      s2: {
        title: 'Cônjuges e pais recebem frações fixas',
        explain:
          'Cônjuges e genitores têm quotas fixas ({{faraid}}) conforme haja descendentes: marido 1/2 (ou 1/4 com filhos), esposa 1/4 (ou 1/8) e mãe 1/3 (ou 1/6).',
      },
      s3: {
        title: 'Os filhos e a proporção 2:1',
        explain:
          'Sem filhos varões, uma filha única recebe 1/2 e duas ou mais filhas partilham 2/3. Havendo filhos varões, filhos e filhas dividem o saldo na razão 2:1 — ligada historicamente ao dever masculino de sustento familiar.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return '‘Awl aplicado: a soma das quotas fixas excedeu 100 %, pelo que todas as frações foram reduzidas proporcionalmente.';
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return 'Este caso requer revisão especialista (Radd, Umariyyatayn, irmãos/avós ou seleção vazia).';
          }
          const labels: Record<string, string> = {
            husband: 'Marido',
            wife: 'Esposa',
            mother: 'Mãe',
            father: 'Pai',
            sons: 'Filhos',
            daughters: 'Filhas',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label}: ${s.fractionLabel} ($${s.amount.toLocaleString()})`)
            .join(' | ');
        },
      },
      s4: {
        title: 'Quando as quotas ultrapassam 100 %: ‘Awl',
        explain:
          'Por vezes as quotas fixas somam mais de 100 % — ex. marido (1/4), duas filhas (2/3), mãe (1/6) e pai (1/6) = 15/12. Pelo {{awl}}, a maioria reduz cada fração proporcionalmente.',
        ruleCard: {
          gloss: 'Redução proporcional quando as quotas excedem 1',
          ruling: 'O consenso sunita maioritário ajusta todas as frações fixas na mesma proporção.',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '‘Awl ativo! Cada quota fixa é reduzida proporcionalmente para totalizar 100 %.';
          return 'Experimente ativar Marido + Mãe + Pai com Filhos = 0 e Filhas = 2 para acionar ‘Awl ao vivo!';
        },
      },
      s5: {
        title: 'Casos complexos exigem um especialista',
        explain:
          'Sobras sem residuário ({{radd}}), cônjuge + ambos os pais sem filhos (Umariyyatayn) ou irmãos/avós seguem regras finas; esta ferramenta sinaliza esses casos sem improvisar.',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? 'Este caso está assinalado para análise por um jurista especialista em direito sucessório.'
            : 'Experimente ativar Marido + 1 Filha (sem filhos varões) para ver o alerta de Radd.';
        },
      },
    },
    interaction: {
      estate: { label: 'Espólio líquido' },
      wasiyyah: { label: 'Testamento (≤ 1/3)' },
      husband: { label: 'Marido' },
      wife: { label: 'Esposa' },
      mother: { label: 'Mãe' },
      father: { label: 'Pai' },
      sons: { label: 'Filhos' },
      daughters: { label: 'Filhas' },
      outOfScope: { label: 'Irmãos / avós / casos debatidos' },
    },
    schoolsDiffer: [
      {
        topic: 'Redução proporcional (‘Awl) e retorno de saldo (Radd)',
        positions: [
          { school: 'Maioria sunita', view: 'Aplica {{awl}} proporcional quando as quotas excedem 1 e aplica {{radd}} aos herdeiros necessários (excluindo ou restringindo o cônjuge).' },
          { school: 'Relato atribuído a Ibn Abbas e escola ja‘farita', view: 'A jurisprudência ja‘farita rejeita {{awl}} e deduz eventual redução de herdeiros específicos (filhas, irmãs) e não de cônjuges ou pais.' },
        ],
      },
      {
        topic: 'Razão 2:1 entre filhos de igual grau',
        positions: [
          { school: 'Fundamento clássico', view: 'Associa a quota dupla masculina ao dever vinculativo de {{nafaqah}} (sustento familiar), enquanto a mulher guarda seus bens para si.' },
          { school: 'Debates modernos', view: 'Juristas e reformadores debatem mudanças nos papéis económicos; muitos Estados mantêm as quotas fixas ou usam doações em vida.' },
        ],
      },
    ],
    classicalVsModern:
      'Na maioria dos países de maioria muçulmana — mesmo com códigos comerciais seculares — tribunais de família aplicam versões codificadas das quotas corânicas, garantindo pelo menos dois terços do espólio aos familiares.',
    verify: {
      'wasiyyah-consent': 'Nuances entre escolas sobre quando os herdeiros aprovam legados acima de 1/3.',
      'umariyyatayn-scope': 'Os dois casos Umariyyatayn (cônjuge + pai + mãe sem filhos), onde a mãe recebe 1/3 do saldo.',
      'awl-ibn-abbas': 'Relatos históricos atribuindo a rejeição do ‘awl ao Companheiro Ibn Abbas.',
    },
    quiz: {
      q1: {
        prompt: 'Que fração máxima do espólio líquido pode normalmente ser deixada por testamento (wasiyyah) a um não herdeiro sem acordo dos herdeiros?',
        options: { a: 'Até um terço (1/3)', b: '100 % a qualquer instituição', c: '0 % — testamentos são proibidos' },
        explanation: 'Os legados após dívidas são limitados a 1/3 para proteger as quotas familiares obrigatórias.',
      },
      q2: {
        prompt: 'Quando as quotas fixas ultrapassam 100 % (ex. marido + 2 filhas + ambos os pais), que mecanismo usa a maioria sunita?',
        options: {
          a: '‘Awl — reduzir todas as quotas fixas proporcionalmente',
          b: 'Pedir empréstimo bancário',
          c: 'Dar tudo ao filho mais novo',
        },
        explanation: 'O ‘awl amplia o denominador comum ajustando todas as frações para 100 %.',
      },
      q3: {
        prompt: 'O que acontece se apenas uma esposa e um filho único sobreviverem (sem testamento nem dívidas)?',
        options: {
          a: 'A esposa recebe 1/8 e o filho recebe os restantes 7/8 como residuário',
          b: 'A esposa recebe 1/2 e o filho 1/2',
          c: 'O Estado confisca os bens',
        },
        explanation: 'Existindo descendentes, a esposa recebe 1/8 e o filho herda o remanescente de 7/8.',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Bayt al-Mal: o tesouro público histórico',
    oneLine:
      'A teoria fiscal islâmica clássica separava receitas públicas em contas distintas — isolando a zakat vinculada aos pobres dos impostos fundiários, alfândegas e receitas gerais.',
    steps: {
      s1: {
        title: 'Fideicomisso público, não bolsa do governante',
        explain:
          'O {{bayt-al-mal}} («Casa da Riqueza») funcionava como tesouro público. Os juristas frisavam que o dinheiro pertencia à comunidade, vedando aos governantes tratá-lo como bem privado.',
        ruleCard: {
          gloss: 'A tesouraria pública clássica',
          ruling: 'Gerida como fideicomisso comunitário de contas separadas em vez de cofre pessoal do governante.',
        },
      },
      s2: {
        title: 'Caixas separadas por origem da receita',
        explain:
          'Em vez de um fundo único misturado, juristas separavam {{zakat}} (restrita a oito categorias) de receitas gerais como {{kharaj}}, {{fay}}, {{ushr}} e {{jizya}}.',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Canal Zakat: 2,5 % sobre muçulmanos abastados, legalmente restrito a 8 categorias em conta segregada.',
            kharaj: 'Fay’ e Kharaj: impostos agrícolas fundiários e terras públicas para pagar juízes, exército, irrigação e estradas.',
            ushr: '‘Ushr: dízimo agrícola de 5–10 % (conforme irrigação) e direitos aduaneiros comerciais.',
            jizya: 'Jizya: capitação histórica escalonada sobre homens adultos não muçulmanos aptos, ligada à isenção militar e proteção (taxas variavam conforme a época).',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: 'Livros contabilísticos paralelos (Jarida)',
        explain:
          'Escrivães fiscais abássidas mantinham registos detalhados confrontando entradas e despesas para coibir desvios.',
      },
      s4: {
        title: 'Para onde iam as receitas gerais?',
        explain:
          'Enquanto a {{zakat}} se destinava a pobres e endividados, fundos gerais financiavam salários de juízes ({{qadi}}), mestres, tropas, estalagens de caravanas, poços e pontes.',
      },
      s5: {
        title: 'Teoria clássica vs. prática fiscal das dinastias',
        explain:
          'Na prática, dinastias posteriores contornaram por vezes esses limites impondo portagens extracanónicas ({{mukus}}) ou arrendamento fiscal em guerras.',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? 'Lente orçamental moderna: a maioria dos Estados centraliza impostos e dívida num tesouro único, ao passo que o Bayt al-Mal segregava contas.'
            : 'Lente clássica vinculada: a separação impedia desviar verba de zakat para gastos de corte ou guerras.',
      },
    },
    interaction: {
      channel: {
        label: 'Inspecionar canal de receita',
        options: {
          zakat: 'Zakat (tributo 2,5 %)',
          kharaj: 'Kharaj e Fay’ (rendas fundiárias)',
          ushr: '‘Ushr (dízimo agrícola / aduana)',
          jizya: 'Jizya (imposto histórico de proteção)',
        },
      },
      viewMode: {
        label: 'Ângulo comparativo',
        options: { classical: 'Contas clássicas segregadas', modern: 'Orçamento estatal unificado moderno' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Separação rigorosa entre Zakat e receitas gerais Kharaj/Fay',
        positions: [
          { school: 'Shafi‘ita e Hanbalita (ex. al-Mawardi)', view: 'Exigiam subtesourarias separadas para que a {{zakat}} nunca se misturasse com fundos administrativos.' },
          { school: 'Flexibilidade administrativa (Siyasah)', view: 'Tolerava empréstimos internos temporários em défices urgentes com obrigação de reposição — ponto debatido.' },
        ],
      },
    ],
    classicalVsModern:
      'O Bayt al-Mal reunia assistência social, obras públicas e fundos religiosos vinculados. Estados modernos centralizam impostos e dívida em ministérios das Finanças unificados, por vezes com agências de zakat paralelas.',
    verify: {
      'jizya-variation': 'Taxas históricas e isenções regionais da jizya nos períodos omíada, abássida e otomano.',
    },
    quiz: {
      q1: {
        prompt: 'Por que os juristas separavam Zakat de Kharaj no Bayt al-Mal?',
        options: {
          a: 'Porque a Zakat é restrita por lei a oito categorias e não pode custear palácios',
          b: 'Porque a Zakat era paga apenas em sal',
          c: 'Para deixar governantes gastarem Zakat em luxos',
        },
        explanation: 'A vinculação estrita impedia desviar recursos dos pobres para despesas militares ou da corte.',
      },
      q2: {
        prompt: 'O que era o Kharaj nos sistemas fiscais históricos?',
        options: {
          a: 'Um imposto fundiário sobre terras agrícolas',
          b: 'Uma multa de atraso no aluguer automóvel',
          c: 'Uma coima por publicidade enganosa',
        },
        explanation: 'O Kharaj constituía receita agrícola essencial para financiar serviços públicos.',
      },
      q3: {
        prompt: 'Por que os juristas criticavam os chamados «mukus»?',
        options: {
          a: 'Como portagens e taxas arbitrárias extracanónicas que pesavam sobre mercadores e pobres',
          b: 'Como pesos oficiais de latão',
          c: 'Como albergues gratuitos para viajantes',
        },
        explanation: 'Os juristas censuravam os mukus por serem cobranças fora das categorias legítimas.',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: 'Sukuk vs. obrigação convencional',
    oneLine:
      'Em princípio, os sukuk representam quotas indivisas de propriedade num ativo real e nos seus fluxos, enquanto obrigações tradicionais são puros títulos de dívida com juros.',
    steps: {
      s1: {
        title: 'Por que obrigações levantam objeção de riba',
        explain:
          'Uma obrigação comum é um título de dívida negociável: investidores emprestam dinheiro em troca de juros fixos ou variáveis até ao vencimento — o que a maioria classifica como {{riba}}.',
        ruleCard: {
          gloss: 'Certificados de propriedade proporcional de ativos',
          ruling: 'Lícitos quando lastreados em propriedade ou usufruto de ativos reais e não em dívida pura.',
        },
      },
      s2: {
        title: 'Quotas de propriedade, não simples notas promissórias',
        explain:
          '{{sukuk}} (singular: {{sakk}}) são emitidos via veículo dedicado (SPV) que adquire ou arrenda um ativo tangível. Cada certificado representa fração indivisa desse ativo.',
      },
      s3: {
        title: 'Como os retornos regressam aos investidores',
        explain:
          'Num {{sukuk}} al-{{ijara}}, o emitente arrenda de volta o ativo e paga rendas à SPV, que as distribui aos detentores em vez de juros de empréstimo.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `Obrigação convencional com choque de -${drop}%: o emitente continua a dever 100 % do cupão e capital independentemente do desempenho do ativo.`;
          }
          if (inst === 'sukuk-based') {
            return `Sukuk baseado em crédito («asset-based») a -${drop}%: uma promessa de recompra ao par torna o fluxo semelhante a dívida salvo incumprimento.`;
          }
          return `Verdadeiro sukuk lastreado em ativo («asset-backed») a -${drop}%: o rendimento dos investidores cai para ${payout} % acompanhando o ativo real.`;
        },
      },
      s4: {
        title: 'O que acontece se os fluxos do ativo caírem?',
        explain:
          'Teste o controlo de choque: num {{sukuk}} realmente lastreado em ativo, investidores partilham alta e queda. Uma obrigação mantém exigência fixa.',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return 'Sem choque aplicado (0 %). Mova o controlo de queda de fluxo para comparar a absorção do risco.';
          return inst === 'bond'
            ? `Choque -${drop}%: obrigacionistas exigem cupão integral; o emitente absorve toda a perda até à insolvência.`
            : inst === 'sukuk-based'
            ? `Choque -${drop}%: promessas de recompra tentam proteger investidores ao par — foco do debate jurídico.`
            : `Choque -${drop}%: detentores de sukuk asset-backed assumem a quebra proporcional e têm recurso real sobre o ativo.`;
        },
      },
      s5: {
        title: 'Regras de negociação no mercado secundário',
        explain:
          'Segundo normas maioritárias, {{sukuk}} de ativos tangíveis ou participações negociam-se livremente a preço de mercado. {{sukuk}} de pura dívida ({{murabaha}}) ficam normalmente limitados ao valor nominal.',
      },
      s6: {
        title: 'O debate «asset-backed» vs. «asset-based»',
        explain:
          'Críticos observam que muitos {{sukuk}} usam promessas de recompra ao par, imitando obrigações. Em 2008 Taqi Usmani criticou publicamente essas garantias ao valor nominal.',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? 'Vê-se uma estrutura asset-based: o investidor depende sobretudo do crédito do emitente e não da posse do ativo.'
            : 'Mude para «Sukuk Asset-Based» para ver como compromissos de recompra esbatem a diferença face à obrigação.',
      },
    },
    interaction: {
      instrument: {
        label: 'Estrutura do instrumento',
        options: {
          'sukuk-backed': 'Sukuk Asset-Backed',
          'sukuk-based': 'Sukuk Asset-Based',
          bond: 'Obrigação convencional',
        },
      },
      cashFlowDrop: { label: 'Queda de receitas do ativo' },
    },
    schoolsDiffer: [
      {
        topic: 'Licitude de promessas de recompra ao valor nominal em Sukuk',
        positions: [
          { school: 'Diretiva AAOIFI 2008 (após crítica de Taqi Usmani)', view: 'Proibiu recompras garantidas ao par em sukuk Mudarabah/Musharakah, exigindo saída a valor de mercado ou líquido.' },
          { school: 'Prática anterior e alguns conselhos locais', view: 'Aceitaram compromissos fixos de compra em certas estruturas {{ijara}} para oferecer previsibilidade próxima de obrigações.' },
        ],
      },
    ],
    classicalVsModern:
      'Mercadores clássicos usavam títulos sakk em papel; os sukuk modernos desde os anos 1990–2000 adaptam fideicomissos e SPVs a emissões soberanas e empresariais, como ilustrado em litígios como Nakheel ou Dana Gas.',
    verify: {
      'aaoifi-ss17': 'Numeração exata e estado de revisão atual da norma AAOIFI n.º 17 sobre sukuk de investimento.',
      'usmani-2008': 'Estimativa de Taqi Usmani em 2008 sobre a parcela de sukuk de mercado então não conformes à partilha de risco.',
      'sukuk-disputes': 'Pormenores judiciais dos casos Nakheel (2009), East Cameron e Dana Gas (2017–2018).',
    },
    quiz: {
      q1: {
        prompt: 'O que representa um certificado clássico de sukuk lastreado em ativo (asset-backed)?',
        options: {
          a: 'Uma fração indivisa de propriedade ou usufruto de um ativo real',
          b: 'Um empréstimo puro de dinheiro a juro fixo',
          c: 'Um bilhete de lotaria sobre leilões do Tesouro',
        },
        explanation: 'Os sukuk vinculam direitos do investidor à propriedade ou arrendamento de um ativo real.',
      },
      q2: {
        prompt: 'Por que Taqi Usmani criticou muitos sukuk de mercado em 2008?',
        options: {
          a: 'Porque compromissos de recompra ao par garantiam na prática o capital como em obrigações',
          b: 'Porque sukuk nunca podem ser usados em imóveis',
          c: 'Porque certificados em papel são proibidos no direito hanafita',
        },
        explanation: 'Garantir o valor nominal em sukuk participativos esvaziava a partilha de risco.',
      },
      q3: {
        prompt: 'Que sukuk não podem ser negociados livremente acima ou abaixo do par no mercado secundário?',
        options: {
          a: 'Sukuk que representam apenas recebíveis de dívida (ex. pura dívida Murabaha)',
          b: 'Sukuk Ijara sobre imóveis tangíveis',
          c: 'Sukuk participativos em fábricas',
        },
        explanation: 'Negociar títulos de pura dívida com desconto ou ágio viola restrições ao comércio de dívidas.',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Takaful: partilha mútua de riscos',
    oneLine:
      'O takaful substitui a compra comercial de incerteza por um fundo mútuo financiado por contribuições solidárias (tabarru’), cujo excedente pertence aos participantes e não a acionistas.',
    steps: {
      s1: {
        title: 'Por que juristas questionaram o seguro convencional',
        explain:
          'Muitos juristas consideram que apólices comerciais envolvem {{gharar}} (indemnização ligada a evento incerto) e {{maysir}} (a seguradora lucra se não houver sinistro).',
        ruleCard: {
          gloss: 'Garantia cooperativa mútua',
          ruling: 'Aprovada por conselhos maioritários através de fundo de tabarru’ e mandato claro do operador.',
        },
      },
      s2: {
        title: 'As contribuições entram como tabarru’ (doação mútua)',
        explain:
          'No {{takaful}}, membros contribuem a título de {{tabarru}} para um fundo comum de risco que pertence coletivamente aos participantes.',
      },
      s3: {
        title: 'Um operador gere mediante comissão explícita (Wakala)',
        explain:
          'Um operador administra subscrições e sinistros por contrato de mandato ({{wakala}}) mediante taxa acordada — ou partilha {{mudarabah}} sobre aplicações — sem possuir o fundo.',
      },
      s4: {
        title: 'Para onde vai o excedente em anos de baixos sinistros?',
        explain:
          'Reduza a taxa de sinistros: no {{takaful}}, o excedente fica no fundo comum ou retorna aos participantes; no seguro convencional vira lucro de acionistas.',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `Sinistros (${claims} %) superam prémios líquidos: a seguradora recorre às reservas dos acionistas.`
              : `Sinistros (${claims} %) esgotam o fundo: o operador adianta um empréstimo sem juros (Qard Hasan) de ${deficit} %, reembolsado por excedentes futuros.`;
          }
          return isConv
            ? `Modelo convencional a ${claims} % sinistros: ${surplus} % de excedente torna-se lucro comercial da seguradora.`
            : `Modelo Takaful a ${claims} % sinistros: ${fee} % taxa Wakala; ${surplus} % de excedente fica no fundo / regressa aos participantes.`;
        },
      },
      s5: {
        title: 'O que acontece se os sinistros excederem o fundo?',
        explain:
          'Suba sinistros para 90 %+: se o fundo esgotar, o operador costuma fornecer um empréstimo sem juros ({{qard}}) reembolsável depois com excedentes futuros.',
      },
      s6: {
        title: 'Nem todos os eruditos discordam do seguro convencional',
        explain:
          'Embora OCI e {{aaoifi}} prefiram o {{takaful}}, uma minoria — como Mustafa al-Zarqa — sustentou que o seguro moderno regulado constitui cooperação social lícita.',
      },
    },
    interaction: {
      model: {
        label: 'Modelo de seguro',
        options: { takaful: 'Takaful (Fundo mútuo)', conventional: 'Seguradora convencional' },
      },
      claimRate: { label: 'Sinistros anuais pagos' },
    },
    schoolsDiffer: [
      {
        topic: 'Licitude do seguro comercial convencional vs. Takaful',
        positions: [
          { school: 'Academia OCI e maioria AAOIFI', view: 'Reprovam seguro comercial de prémio fixo por {{gharar}}, {{maysir}} e reservas a juros, defendendo {{takaful}}.' },
          { school: 'Juristas minoritários (ex. Mustafa al-Zarqa)', view: 'Argumentam que o seguro estatístico moderno mutualiza riscos reais em escala social longe do jogo.' },
        ],
      },
    ],
    classicalVsModern:
      'Sociedades pré-modernas usavam solidariedade de grupo (‘aqila) e caixas de guildas. O Takaful moderno surgiu no Sudão (1979) e Malásia (1984), hoje regulado por padrões AAOIFI e IFSB.',
    verify: {
      'takaful-models': 'Distribuição dos modelos Wakala, Mudarabah e híbridos na Malásia, Golfo e Sudão.',
      'conventional-minority': 'Pareceres de autores como Mustafa al-Zarqa e Dar al-Ifta do Egito sobre seguro regulado.',
    },
    quiz: {
      q1: {
        prompt: 'No Takaful, a que título os participantes pagam contribuições ao fundo comum?',
        options: {
          a: 'Como tabarru’ (doação / compromisso solidário) num fundo comum de participantes',
          b: 'Como empréstimo com juros garantidos à seguradora',
          c: 'Como compra de ações do operador',
        },
        explanation: 'Enquadrar como tabarru’ retira a troca onerosa de incerteza (gharar) do contrato.',
      },
      q2: {
        prompt: 'Num esquema Wakala puro, a quem pertence o excedente técnico após sinistros e taxas?',
        options: { a: 'Ao fundo comum / participantes', b: 'Ao regulador pessoalmente', c: 'Apenas ao banco depositário' },
        explanation: 'O excedente pertence aos participantes e não é distribuído aos acionistas.',
      },
      q3: {
        prompt: 'Como o operador Takaful cobre um défice temporário num ano de sinistros elevados?',
        options: {
          a: 'Através de um empréstimo sem juros (Qard Hasan) reembolsado em excedentes futuros',
          b: 'Cobrando juros compostos aos segurados',
          c: 'Cancelando todas as participações de sinistro',
        },
        explanation: 'As normas AAOIFI preveem uma linha Qard Hasan sem juros.',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: 'Por dentro de um banco islâmico e governação',
    oneLine:
      'Um banco islâmico separa contas correntes garantidas de cofres de investimento com partilha de risco, filtra operações num Conselho de Supervisão Sharia e purifica receitas impróprias.',
    steps: {
      s1: {
        title: 'A supervisão fica acima da gestão executiva',
        explain:
          'Cada banco islâmico licenciado nomeia um Conselho de Supervisão Sharia (SSB) independente — tipicamente 3–5 eruditos — para aprovar contratos e auditar operações.',
        ruleCard: {
          gloss: 'Conselho independente de auditoria sharia',
          ruling: 'Exigido para aprovar produtos previamente e verificar a sua execução anual.',
        },
      },
      s2: {
        title: 'Dois filtros antes de aplicar fundos',
        explain:
          'Os recursos passam dois crivos: exclusão de setores proibidos (álcool, jogos, armas, crédito com juros) e limites de endividamento para ações.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Crivo AAOIFI: dívida com juros ≤ 30 % da capitalização e toda receita acessória impura (< 5 %) deve ser purificada em caridade.'
            : 'Ative «Sobreposição AAOIFI» para ver os limiares quantitativos padrão nos principais índices islâmicos.',
      },
      s3: {
        title: 'Dois cofres de depósito muito distintos',
        explain:
          'Contas correntes ficam no cofre {{qard}} (100 % capital garantido, 0 % rendimento). Contas de investimento entram no cofre {{mudarabah}}: partilham lucros e assumem risco.',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'O SSB revê cada modelo contratual antes do lançamento e assina um parecer anual independente.',
            screening: 'O portal bloqueia indústrias proibidas e empresas sobre-endividadas antes do investimento.',
            deposits: 'Conta corrente = Qard (capital protegido, 0 % retorno). Conta investimento = Mudarabah (lucro partilhado, risco de capital).',
            audit: 'Se uma agência inverter a ordem contratual (vender antes de possuir), o lucro sai pela calha de purificação para caridade.',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: 'Auditoria anual sharia e purificação',
        explain:
          'Em revisões anuais, se uma agência quebrou a sequência ou recebeu juro incidental, essa verba segue para um fundo caritativo de purificação — nunca para acionistas.',
      },
      s5: {
        title: 'Padrões variáveis entre jurisdições',
        explain:
          '{{aaoifi}} (Barém) e {{ifsb}} (Malásia) ditam normas globais, mas a governação varia: conselho central único na Malásia versus conselhos por banco no Golfo ou Reino Unido.',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'Normas AAOIFI exigem SSBs independentes, revisão interna sharia e divulgação anual transparente.'
            : 'Críticos apontam potencial conflito de interesses quando bancos pagam o seu próprio SSB — defendendo conselhos centrais.',
      },
    },
    interaction: {
      department: {
        label: 'Inspecionar área',
        options: {
          ssb: 'Conselho Sharia (SSB)',
          screening: 'Portal de triagem',
          deposits: 'Ambos os cofres de depósito',
          audit: 'Calha de purificação',
        },
      },
      aaoifiOverlay: {
        label: 'Camada norma AAOIFI',
        options: { off: 'Vista padrão', on: 'Limiares AAOIFI' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Triagem acionista de empresas mistas (limites 30 % dívida / < 5 % receita)',
        positions: [
          { school: 'AAOIFI e grandes índices (S&P / Dow Jones / FTSE Sharia)', view: 'Permitem investir abaixo de ~30–33 % de dívida com juros exigindo purificar receitas acessórias (< 5 %).' },
          { school: 'Juristas puristas estritos', view: 'Consideram ilícito deter ações de qualquer empresa que pague ou receba juros.' },
        ],
      },
    ],
    classicalVsModern:
      'Mercadores clássicos atuavam sem bancos centrais nem reserva fracionária. Bancos islâmicos modernos surgiram nos anos 1960–1970 (Mit Ghamr, Dubai Islamic Bank) dentro de sistemas bancários nacionais.',
    verify: {
      'ssb-mandate': 'Exigências legais e dimensões de SSBs no Barém, EAU, Malásia e Reino Unido.',
      'aaoifi-ratios': 'Rácios exatos da triagem AAOIFI (30 % dívida com juros / < 5 % receita impura) e variantes de índices.',
      'jurisdiction-variation': 'Conselho Consultivo Sharia centralizado na Malásia vs. conselhos próprios por instituição.',
    },
    quiz: {
      q1: {
        prompt: 'Segundo regras de governação, o que acontece se uma auditoria apurar lucro de contrato mal sequenciado?',
        options: {
          a: 'O ganho impuro é encaminhado para fundo beneficente de purificação e não distribuído a acionistas',
          b: 'O lucro é duplicado como bónus',
          c: 'Cobra-se multa composta ao cliente',
        },
        explanation: 'A purificação remove receitas não conformes dos resultados distribuíveis do banco.',
      },
      q2: {
        prompt: 'Como diferem contas correntes e contas de investimento Mudarabah num banco islâmico?',
        options: {
          a: 'Contas correntes usam Qard garantido (0 % retorno); contas Mudarabah partilham lucros e risco',
          b: 'Contas correntes pagam juros compostos fixos',
          c: 'Contas de investimento garantem retorno fixo por lei',
        },
        explanation: 'Garantir capital e retorno fixo em conjunto transformaria o depósito num empréstimo com juros.',
      },
      q3: {
        prompt: 'Qual é o papel principal da AAOIFI (fundada no Barém em 1991)?',
        options: {
          a: 'Emitir normas sharia, contabilísticas e de governação para finanças islâmicas',
          b: 'Cunhar dinares de ouro para todos os países',
          c: 'Funcionar como tribunal penal global',
        },
        explanation: 'A AAOIFI harmoniza contabilidade, auditoria e padrões contratuais internacionalmente.',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: 'Umar II e as reformas do Tesouro (717–720)',
    oneLine:
      'As crónicas relatam que o califa omíada Umar ibn Abd al-Aziz revogou confiscos de elites, aboliu taxas irregulares a convertidos e destinou excedentes de zakat a dívidas, casamentos e resgate de cativos.',
    steps: {
      s1: {
        title: '717: Devolução de bens apropriados ao Tesouro público',
        explain:
          'Umar ibn Abd al-Aziz (r. 717–720) iniciou o breve governo revogando concessões de terras e rendas da elite omíada, restituindo-as a proprietários ou ao {{bayt-al-mal}}.',
        ruleCard: {
          gloss: 'Restauração da integridade fiscal pública',
          ruling: 'Crónicas clássicas destacam Umar II por conter extrações arbitrárias.',
        },
      },
      s2: {
        title: '718: Fim da jizya sobre convertidos e portagens mukus',
        explain:
          'Os relatos referem que Umar II cessou a cobrança de {{jizya}} sobre novos convertidos não árabes, aboliu taxas de mercado {{mukus}} e proibiu comércio privado a governadores.',
      },
      s3: {
        title: '719: Relatos provinciais de excedente de zakat',
        explain:
          'Historiadores antigos como Ibn Abd al-Hakam e Ibn Sa‘d registam cartas do Norte de África e Iraque indicando que os fundos de {{zakat}} superavam as necessidades locais imediatas.',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `Ressalva historiográfica (${yr}): historiadores observam que as crónicas refletem relatos morais exemplares e não censos modernos; o sucessor Yazid II restabeleceu vários tributos após 720.`;
          }
          const byYear: Record<number, string> = {
            717: '717: Reformas iniciais — devolução de herdades de elite ao Tesouro; corte drástico nos gastos da corte.',
            718: '718: Abolição de portagens mukus; isenção de jizya a convertidos; travagem de campanhas dispendiosas.',
            719: '719: Tesourarias do Norte de África e Iraque reportam sobra de zakat; verba aplicada em dívidas e casamentos.',
            720: '720: Fundos para libertar cativos; tradição tardia narra grão espalhado nos montes para aves (anedota).',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720: Dívidas, casamentos e resgate de cativos',
        explain:
          'As crónicas contam que Umar II ordenou quitar dívidas de devedores honestos, apoiar o {{nikah}} de jovens e libertar cativos — todas categorias reconhecidas da {{zakat}}.',
      },
      s5: {
        title: 'A tradição do grão nas montanhas (anedota)',
        explain:
          'Um relato célebre conta que ordenou espalhar grão nos cumes para que as aves não passassem fome. Historiadores leem-no como anedota moral e não registo contabilístico.',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? 'Leitura crítica: após a morte de Umar II em 720 (cerca de 2,5 anos de reinado), sucessores reintroduziram mukus e ocorreram fomes.'
            : 'Leitura das crónicas: deslize o ano (717–720) para acompanhar a ligação entre saneamento fiscal e redistribuição.',
      },
    },
    interaction: {
      year: { label: 'Cronologia do reinado' },
      viewPerspective: {
        label: 'Lente histórica',
        options: { reforms: 'Reformas nas crónicas', caveats: 'Ressalvas historiográficas' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'O modelo redistributivo de Umar II é replicável diretamente hoje?',
        positions: [
          { school: 'Historiadores económicos islâmicos clássicos', view: 'Destacam anticorrupção, fim de taxas regressivas ({{mukus}}) e gestão ativa da {{zakat}} como princípios aplicáveis.' },
          { school: 'Historiadores económicos modernos', view: 'Sublinham o contexto agrário pré-industrial, o tom hagiográfico das crónicas e a reversão rápida após 720.' },
        ],
      },
    ],
    classicalVsModern:
      'Umar II geria um império agrário sem banco central nem orçamentos parlamentares, assente em decretos califais diretos logo revertidos após a sua morte.',
    verify: {
      'umar-estates': 'Números das crónicas sobre a redução voluntária de rendimentos pessoais de Umar II (frequentemente citada de ~40.000 para ~200 dinares).',
      'convert-tax': 'Aplicação regional e resistências ao decreto que aboliu a jizya sobre convertidos mawali.',
      'chronicle-surplus': 'Texto exato e abrangência geográfica (Basra vs. Norte de África) em Ibn Abd al-Hakam e Abu Ubayd.',
      'grain-anecdote': 'Cadeia de transmissão tardia do relato do grão nos montes para as aves.',
    },
    quiz: {
      q1: {
        prompt: 'Como classificam os historiadores o relato de Umar II espalhando grão nos montes para as aves?',
        options: {
          a: 'Como uma célebre anedota moral e não estatística económica auditada',
          b: 'Como relatório agrícola de banco central moderno',
          c: 'Como condição comercial de Murabaha',
        },
        explanation: 'A história crítica distingue éditos fiscais documentados de relatos edificantes.',
      },
      q2: {
        prompt: 'Que injustiça tributária sobre convertidos não árabes (mawali) Umar II aboliu?',
        options: {
          a: 'Continuar a cobrar-lhes a jizya após a conversão',
          b: 'Isentar mercadores de recibos escritos',
          c: 'Exigir zakat duas vezes por mês',
        },
        explanation: 'Vários governadores mantinham o tributo pessoal sobre convertidos; Umar II restaurou igualdade fiscal.',
      },
      q3: {
        prompt: 'Quando sobrou zakat após atender necessidades locais diretas, onde ordenou Umar II aplicá-la?',
        options: {
          a: 'Quitar dívidas, apoiar casamentos e libertar cativos',
          b: 'Erguer palácios luxuosos em Damasco',
          c: 'Emprestar a 15 % de juro anual',
        },
        explanation: 'Aliviar devedores e resgatar cativos são canais corânicos explícitos da zakat.',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: 'Rotas comerciais da Idade de Ouro e crédito',
    oneLine:
      'Entre os séculos VIII e XIII, mercadores muçulmanos e inter-religiosos ligaram Espanha à China usando ordens escritas (sakk, suftaja), parcerias e infraestruturas waqf.',
    steps: {
      s1: {
        title: 'Comerciar sem carregar ouro pesado',
        explain:
          'Transportar dinares de ouro e dirhams de prata por mares e desertos atraía assaltos e naufrágios. Mercadores recorriam a cambistas ({{sarraf}}) e ordens escritas.',
        ruleCard: {
          gloss: 'Ordens de pagamento escritas e letras de câmbio',
          ruling: 'Lícitas quando a taxa remunera transferência ou câmbio sem juros ocultos de empréstimo.',
        },
      },
      s2: {
        title: 'O Sakk (ancestral da palavra «cheque»)',
        explain:
          'Um {{sakk}} (plural: {{sukuk}}) era uma ordem escrita de pagamento contra apresentação. No século XI, o viajante Nasir Khusraw descreveu mercadores em Basra pagando com papel em vez de moeda metálica.',
      },
      s3: {
        title: 'A Suftaja (ordem de crédito entre cidades)',
        explain:
          'Com uma {{suftaja}}, o mercador depositava valores numa cidade (ex. Cairo) e levantava o equivalente noutra (Bagdade ou Córdova) mediante taxa de transferência.',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return 'Debate de influência: historiadores comparam qirad/suftaja islâmicos à commenda e letras europeias — entre influência direta e desenvolvimento paralelo.';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: 'Córdova e Fez: Universidade al-Qarawiyyin (fundada em 859) além de hospitais, banhos e bibliotecas custeados por waqf.',
              cairo: 'Cairo: al-Azhar (fundada em 970), hospitais bimaristan e tribunais do Qadi e Mazalim.',
              baghdad: 'Bagdade e Basra: Bayt al-Hikma, registos fiscais duplos (Jarida) e casas de câmbio sarraf.',
              east: 'Samarcanda e Rota da Seda: caravançarás (khans) financiados por waqf oferecendo abrigo gratuito e segurança.',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: 'Polo Córdova / Magrebe: expedições marítimas em qirad/mudarabah ligando têxteis e azeite andaluzes ao Egito.',
            cairo: 'Polo Cairo: arquivos da Geniza (ss. X–XIII) revelam mercadores judeus e muçulmanos partilhando suftaja e sociedades.',
            baghdad: 'Polo Bagdade / Basra: relatos dos ss. X–XI documentam casas sarraf e ordens de pagamento sakk.',
            east: 'Corredor Samarcanda / Cantão: caravanas e barcos transportando seda, porcelana e notas de crédito.',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: 'Redes inter-religiosas na Geniza do Cairo',
        explain:
          'Manuscritos da Geniza do Cairo mostram mercadores judeus, muçulmanos e cristãos colaborando pelo Mediterrâneo através de {{mudarabah}} conjuntas, vales de crédito e tribunais comerciais.',
      },
      s5: {
        title: 'Universidades e rotas mantidas por Waqf',
        explain:
          'Mude para a camada «Waqf e Instituições»: fundações {{waqf}} sustentavam estalagens de rota, pontes, hospitais e grandes centros académicos como al-Qarawiyyin (859) e al-Azhar (970).',
      },
      s6: {
        title: 'Por que o crescimento divergiu mais tarde',
        explain:
          'Historiadores citam vários fatores após o século XIII: invasões mongóis de 1258, rotas oceânicas após 1498 e rigidez dos {{waqf}} ou dissolução de sociedades por morte.',
      },
    },
    interaction: {
      hub: {
        label: 'Escolher polo comercial',
        options: {
          cordoba: 'Córdova e Fez',
          cairo: 'Cairo (Geniza)',
          baghdad: 'Bagdade e Basra',
          east: 'Samarcanda → Oriente',
        },
      },
      layer: {
        label: 'Camada do mapa',
        options: {
          instruments: 'Instrumentos de crédito',
          institutions: 'Waqf e Instituições',
          debates: 'Debates históricos',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Licitude da Suftaja quando a operação poupa risco ao credor',
        positions: [
          { school: 'Hanbalita (Ibn Taymiyya) e alguns malikitas', view: 'Permitiam {{suftaja}} quando ambas as partes ganhavam segurança na rota sem juros encobertos.' },
          { school: 'Cautela shafi‘ita e hanafita inicial', view: 'Temiam vantagem usurária num empréstimo por eliminar risco de transporte, preferindo enquadrá-la como serviço de câmbio.' },
        ],
      },
    ],
    classicalVsModern:
      'Redes da Idade de Ouro dependiam de reputação pessoal, papéis sakk/suftaja e tribunais religiosos sem sociedades anónimas perpétuas; Estados modernos adotaram depois direito societário ao lado da banca islâmica.',
    verify: {
      'sakk-sources': 'Relatos dos ss. IX–XI sobre transferências sakk/sukuk entre Iraque e Ásia Oriental (incluindo Nasir Khusraw).',
      'suftaja-debate': 'Distinções clássicas entre suftaja vista como empréstimo vantajoso ou serviço cambial.',
      'geniza-records': 'Documentos comerciais da Geniza do Cairo (ss. X–XIII) estudados por S.D. Goitein e Jessica Goldberg.',
      'waqf-dates': 'Datas de fundação e cartas iniciais de al-Qarawiyyin (859) e al-Azhar (970).',
      'divergence-theories': 'Debates historiográficos sobre influências na Europa e causas de divergência económica após 1500.',
    },
    quiz: {
      q1: {
        prompt: 'Como a Suftaja auxiliava historicamente mercadores de longa distância?',
        options: {
          a: 'Permitia depositar fundos numa cidade e levantar equivalente noutra sem transportar metais pesados',
          b: 'Garantia 20 % de juros compostos sobre reservas em ouro',
          c: 'Dispensava mercadorias de inspeção de qualidade',
        },
        explanation: 'A Suftaja atuava como letra de câmbio interurbana reduzindo riscos de saque.',
      },
      q2: {
        prompt: 'Que ligação linguística une os títulos da Idade de Ouro à banca moderna?',
        options: {
          a: 'A palavra árabe sakk (ordem escrita de pagamento) é amplamente associada à origem de «cheque»',
          b: 'A palavra hipoteca vem de mudarabah',
          c: 'A palavra inflação vem de waqf',
        },
        explanation: 'O termo sakk entrou no léxico comercial europeu medieval originando o cheque.',
      },
      q3: {
        prompt: 'Que limitação institucional apontam economistas como Timur Kuran ao crescimento de grandes empresas duradouras?',
        options: {
          a: 'As sociedades dissolviam-se à morte de um sócio e os waqfs dificultavam realocar capital',
          b: 'O direito islâmico proibia contratos escritos e registos',
          c: 'A propriedade privada era ilegal para mercadores',
        },
        explanation: 'Apesar da forte tutela da propriedade privada, a dissolução automática por óbito travava corporações multigeracionais.',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: 'O Muhtasib: fiscalização clássica de mercados',
    oneLine:
      'Sob a doutrina da hisba, o muhtasib patrulhava bazares conferindo pesos, travando açambarcamento e fraude alimentar e zelando pela segurança pública junto aos tribunais do qadi.',
    steps: {
      s1: {
        title: 'Vigilância proativa nas ruas vs. espera por processo',
        explain:
          'O {{qadi}} (juiz) aguardava normalmente uma queixa formal. Já o {{muhtasib}} exercia a {{hisba}} — inspecionando proativamente mercados contra fraudes, perigos e cartéis.',
        ruleCard: {
          gloss: 'Inspetor de mercados e guardião da ordem pública',
          ruling: 'Cargo administrativo clássico unindo metrologia, higiene alimentar e combate a monopólios.',
        },
      },
      s2: {
        title: 'Pesos aferidos e revelação de defeitos',
        explain:
          'Manuais de {{hisba}} exigiam pesos carimbados de ferro ou latão — jamais pedras fáceis de lascar — e obrigavam vendedores a declarar defeitos ocultos.',
      },
      s3: {
        title: 'Açambarcamento (Ihtikar) e tetos de emergência',
        explain:
          'Juristas preferiam preços livres de mercado, mas proibiam o {{ihtikar}} (retenção especulativa de víveres essenciais em escassez). Juristas como Ibn Taymiyya permitiam ao {{muhtasib}} fixar tetos justos contra cartéis.',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: 'Balança viciada: o Muhtasib confere na hora com padrões de latão aferidos, confisca a balança e ordena restituição.',
              q: 'Tribunal do Qadi: julga indemnizações civis contestadas exigindo audição formal de testemunhas.',
            },
            hoarding: {
              m: 'Açambarcamento de grão (Ihtikar): em crise, o Muhtasib ordena venda forçada das reservas a preço justo cobrindo o custo.',
              q: 'Tribunal do Qadi: decide litígios complexos de propriedade ou quebra contratual entre mercadores.',
            },
            adulteration: {
              m: 'Leite diluído / fármacos adulterados: inspeções surpresa, destruição de géneros adulterados e interdição a reincidentes.',
              q: 'Tribunal do Qadi: aprecia pedidos formais de reparação por lesão ao consumidor.',
            },
            'unsafe-building': {
              m: 'Muro em ruína / viela bloqueada: o Muhtasib exige escoramento imediato ou desobstrução do risco público.',
              q: 'Tribunal do Qadi: decide divisas prediais vizinhas e responsabilidade civil em desabamentos.',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: 'Saúde alimentar e segurança das vias públicas',
        explain:
          'Teste as queixas abaixo: manuais de {{hisba}} abrangiam higiene de padeiros, qualificação de boticários, proteção de alimentos e reparo de muros salientes sobre becos.',
      },
      s5: {
        title: 'Onde parava o Muhtasib e começavam Qadi e Mazalim',
        explain:
          'O {{muhtasib}} atuava em infrações manifestas e indiscutidas — nunca em litígios complexos nem abusos de governadores. Factos controvertidos iam ao {{qadi}}; queixas contra autoridades às cortes de {{mazalim}}.',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? 'Foro Qadi selecionado: processo formal com ónus da prova no autor e juramento do réu; confissões extorquidas vetadas.'
            : 'Foro Muhtasib selecionado: resposta rápida e preventiva para infrações evidentes de mercado ou segurança.',
      },
    },
    interaction: {
      complaint: {
        label: 'Queixa de mercado',
        options: {
          'short-weight': 'Balança com peso curto',
          hoarding: 'Açambarcamento de grão (Ihtikar)',
          adulteration: 'Alimentos adulterados',
          'unsafe-building': 'Muro saliente inseguro',
        },
      },
      forum: {
        label: 'Instância competente',
        options: { muhtasib: 'Muhtasib (Hisba)', qadi: 'Tribunal do Qadi' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Quando podem autoridades impor controlo de preços (Tas’ir)?',
        positions: [
          { school: 'Cautela shafi‘ita e maioria inicial', view: 'Desaprovavam tabelamento em mercado competitivo, citando a recusa profética de fixar preços em Medina.' },
          { school: 'Hanbalita (Ibn Taymiyya / Ibn al-Qayyim) e equidade malikita', view: 'Autorizavam e até exigiam ao {{muhtasib}} fixar tetos justos diante de monopólios ou escassez manipulada.' },
        ],
      },
    ],
    classicalVsModern:
      'O muhtasib reunia papéis hoje divididos entre inspeção sanitária, metrologia, concorrência e defesa do consumidor. Estados modernos confiam tais atribuições a agências estatutárias.',
    verify: {
      'hisba-manuals': 'Normas específicas de fiscalização de ofícios em tratados medievais (al-Shayzari, Ibn al-Ukhuwwa, al-Mawardi).',
      'tasir-debate': 'Nuances entre escolas hanafita, malikita, shafi‘ita e hanbalita sobre controlos de preços em emergência (tas’ir).',
    },
    quiz: {
      q1: {
        prompt: 'Como diferia a autoridade do Muhtasib da do Qadi?',
        options: {
          a: 'O Muhtasib patrulhava proativamente infrações evidentes, enquanto o Qadi julgava ações formais contestadas',
          b: 'O Muhtasib tratava só tratados internacionais de guerra',
          c: 'O Qadi pesava o pão toda manhã nas bancas',
        },
        explanation: 'A hisba cobria fiscalização preventiva de abusos óbvios; o qadi decidia litígios contenciosos.',
      },
      q2: {
        prompt: 'O que é o Ihtikar no direito comercial clássico?',
        options: {
          a: 'Açambarcar víveres essenciais em períodos de escassez para inflacionar preços',
          b: 'Carimbar pesos certificados de latão',
          c: 'Redigir contratos escritos de comércio longínquo',
        },
        explanation: 'Ihtikar (retenção especulativa de bens básicos) era proibido e sujeito a venda compulsória.',
      },
      q3: {
        prompt: 'Onde os cidadãos levavam queixas contra governadores ou cobradores abusivos?',
        options: { a: 'Mazalim (Tribunais de agravos)', b: 'Uma guilda local de especiarias', c: 'Uma seguradora privada' },
        explanation: 'As cortes de Mazalim apreciavam recursos administrativos contra agentes do Estado.',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: 'Quadro comparativo de sete domínios estatais',
    oneLine:
      'Comparar a jurisprudência clássica da sharia com os sistemas civil e common law modernos em sete domínios revela desenhos distintos — sem existir um código universal único da sharia.',
    steps: {
      s1: {
        title: 'Não existe um código universal único da sharia',
        explain:
          'Historicamente a {{sharia}} não era uma constituição promulgada por parlamento. Juristas independentes elaboravam o {{fiqh}}, surgindo apenas codificações parciais posteriores (como a {{majalla}} de 1877, Fatawa Alamgiri ou {{aaoifi}}).',
        ruleCard: {
          gloss: 'Governação política dentro dos limites da lei',
          ruling: 'A teoria clássica equilibrava balizas textuais e gestão pública; nenhum código único universal existe.',
        },
      },
      s2: {
        title: 'Salas 1 e 2: Constituição e metodologia jurídica',
        explain:
          'Na doutrina clássica (ex. al-Mawardi), legitimidade assentava na {{bayah}} e na lei deduzida por eruditos via {{usul-al-fiqh}} e {{maqasid}}. Estados modernos ancoram soberania em parlamentos e tribunais supremos.',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: 'Sharia clássica: governante vinculado à lei dos juristas; bay‘ah condicional; siyasah shar‘iyyah para decretos administrativos.',
              modern: 'Estado moderno: constituição escrita, parlamento eleito, fiscalização judicial constitucional.',
            },
            methodology: {
              sharia: 'Sharia clássica: Alcorão, Suna, Ijma, Qiyas e máximas Qawa‘id («a dificuldade traz facilidade»).',
              modern: 'Estado moderno: interpretação legislativa, alteração estatutária e precedente (common law) ou códigos civis.',
            },
            commercial: {
              sharia: 'Comercial: contratos livres de riba, gharar e maysir; sociedades (mudarabah/musharakah), salam, istisna’ e waqf.',
              modern: 'Comercial: liberdade contratual estatutária, personalidade societária, responsabilidade limitada e crédito a juros.',
            },
            criminal: {
              sharia: 'Penal: Hudud (provas estritas, suspensas por dúvida shubhah), Qisas/Diyya (indemnização ou perdão familiar), Ta‘zir.',
              modern: 'Penal: acusação pelo ministério público; julgamento por juiz ou júri; prisão como pena principal.',
            },
            family: {
              sharia: 'Família: casamento contratual (nikah), mahr exclusivo, separação de bens, nafaqah devida pelo marido, quotas fixas (mirath).',
              modern: 'Família: comunhão de bens ou partilha equitativa, pensão fixada pelo tribunal, ampla liberdade testamentária.',
            },
            international: {
              sharia: 'Internacional (Siyar, ex. al-Shaybani): respeito a tratados, imunidade de enviados, proteção de não combatentes.',
              modern: 'Internacional: Carta da ONU, Convenções de Genebra, tratados bilaterais e tribunais internacionais.',
            },
            finance: {
              sharia: 'Finanças: partilha de risco lastreada em ativos, sem venda de pura dívida; bancos islâmicos regulados (AAOIFI/IFSB).',
              modern: 'Finanças: moeda fiduciária, reserva fracionária, taxas diretoras de bancos centrais, obrigações e derivados.',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: 'Salas 3 e 7: Comércio, sociedades e finanças',
        explain:
          'O {{fiqh}} clássico vedava {{riba}} e {{gharar}}, apoiando-se em sociedades pessoais e {{waqf}} em vez de sociedades perpétuas de responsabilidade limitada. Sistemas modernos usam moeda fiduciária e sociedades anónimas.',
      },
      s4: {
        title: 'Sala 4: Categorias penais e limiares probatórios elevados',
        explain:
          'O direito penal clássico distinguia {{hudud}} (penas estritas suspensas ante qualquer dúvida {{shubhah}}), {{qisas}}/{{diyya}} (escolha familiar entre indemnização, perdão ou talião) e {{tazir}} (discricionário). A maioria dos Estados hoje não aplica hudud.',
      },
      s5: {
        title: 'Sala 5: Contratos familiares e separação patrimonial',
        explain:
          'Clássicamente {{nikah}} é contrato com separação de bens que impõe {{mahr}} e {{nafaqah}} ao marido e quotas fixas de {{mirath}}. Códigos seculares tendem a adotar comunhão de bens e liberdade testamentária.',
      },
      s6: {
        title: 'Sala 6: Direito internacional (Siyar) e processo',
        explain:
          'O {{siyar}} clássico (al-Shaybani, séc. VIII) regia tratados, emissários e não combatentes; tribunais do {{qadi}} punham o ónus da prova no autor, rejeitavam confissão forçada e julgavam sem júri.',
      },
      s7: {
        title: 'Testar um caso em ambos os sistemas',
        explain:
          'Escolha um caso no seletor abaixo (litígio contratual, furto ou herança) para comparar o rito clássico do {{fiqh}} frente ao tribunal moderno.',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': 'Litígio contratual: o Qadi clássico confere livre consentimento, objeto/preço claros (sem gharar/riba), prova do autor e juramento do réu. O tribunal moderno apura formação do contrato e perdas e danos.',
            'theft-case': 'Acusação de furto: classicamente hadd exige valor mínimo e guarda segura sem qualquer dúvida (shubhah por pobreza ou necessidade leva a ta‘zir/restituição); código moderno processa como crime estatal.',
            'inheritance-case': 'Sucessão: fara’id fixam dois terços ou mais em frações legais (wasiyyah ≤ 1/3 a não herdeiros). Civil/common law moderno segue amplamente o testamento salvo legítimas.',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: 'Escolher sala estatal',
        options: {
          constitution: '1. Constituição e Governação',
          methodology: '2. Metodologia e Máximas',
          commercial: '3. Comércio e Contratos',
          criminal: '4. Penal e Processo',
          family: '5. Família e Sucessões',
          international: '6. Internacional (Siyar)',
          finance: '7. Finanças e Moeda',
        },
      },
      side: {
        label: 'Face do mural comparativo',
        options: {
          both: 'Lado a lado',
          sharia: 'Sharia clássica',
          modern: 'Civil / Common Law moderno',
        },
      },
      casePreset: {
        label: 'Simulador de caso',
        options: {
          'contract-dispute': 'Caso: Litígio contratual',
          'theft-case': 'Caso: Acusação de furto',
          'inheritance-case': 'Caso: Partilha de herança',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Extensão do poder administrativo do governante (Siyasah Shar‘iyyah)',
        positions: [
          { school: 'Al-Mawardi e constitucionalistas clássicos', view: 'Preservaram a primazia doutrinal de juristas independentes; o governante atua dentro de limites revelados via {{bayah}} e {{mazalim}}.' },
          { school: 'Ibn Taymiyya e Ibn Qayyim (Siyasah pragmática)', view: 'Permitiram margem administrativa, probatória e de {{tazir}} mais flexível quando serve ao bem público comprovado ({{maslahah}}).' },
          { school: 'Estados-nação codificados modernos', view: 'Concentram legislação em parlamentos ou decretos reais convertendo parcelas de {{fiqh}} em leis nacionais uniformes.' },
        ],
      },
    ],
    classicalVsModern:
      'A mudança estrutural central é institucional: antigamente eruditos independentes produziam doutrina fora de parlamentos, enquanto Estados modernos monopolizam codificação, polícia e prisões.',
    verify: {
      'no-universal-code': 'Alcance e datas de codificações parciais históricas (Majalla 1877, Fatawa Alamgiri séc. XVII, AAOIFI 1991+, códigos sauditas 2022–2023).',
      'majalla-articles': 'Número exato de artigos da Majalla otomana (habitualmente citado como 1.851 artigos).',
      'hudud-variation': 'Aplicação efetiva vs. não aplicação atual de penas hudud clássicas em países de maioria muçulmana.',
      'diyya-reference': 'Padrões clássicos de compensação diyya (ex. 100 camelos) e equivalentes estatutários modernos.',
    },
    quiz: {
      q1: {
        prompt: 'Existe uma única constituição universal codificada da «sharia» a reger todos os países muçulmanos?',
        options: {
          a: 'Não — a sharia funcionou como tradição jurisprudencial plural, com apenas codificações parciais ou nacionais',
          b: 'Sim — um código parlamentar uniforme vigora em cada país desde o ano 700',
          c: 'Sim — a AAOIFI redige todos os códigos penais do mundo',
        },
        explanation: 'Existem codificações parciais (Majalla 1877) e leis nacionais distintas, nunca um código universal único.',
      },
      q2: {
        prompt: 'No direito penal islâmico clássico, qual é o papel da Shubhah (dúvida jurídica ou factual)?',
        options: {
          a: 'Qualquer dúvida suspende a aplicação das penas fixas hudud',
          b: 'A dúvida duplica automaticamente o tempo de prisão',
          c: 'A dúvida transfere heranças ao Tesouro',
        },
        explanation: 'Máximas clássicas instruíam juízes a afastar penas hudud sempre que houvesse dúvida.',
      },
      q3: {
        prompt: 'Como o direito clássico tratava o homicídio (Qisas/Diyya) de forma distinta dos códigos penais seculares?',
        options: {
          a: 'Tratava-o largamente como direito privado da família da vítima (compensação, perdão ou talião), não só acusação estatal',
          b: 'Dependia exclusivamente de júris de 12 cidadãos',
          c: 'Proibia qualquer indemnização financeira',
        },
        explanation: 'Qisas e Diyya conferiam aos herdeiros da vítima papel central de perdão ou compensação.',
      },
    },
  },

  'm6-2-country-lens': {
    title: 'Lente por país: como Estados modernos hibridam sistemas',
    oneLine:
      'Estados contemporâneos não copiam a sharia clássica em bloco; posicionam família, finanças/comércio e direito penal em pontos distintos entre codificação religiosa e direito secular.',
    steps: {
      s1: {
        title: 'Por que um rótulo único («sharia» vs. «secular») engana',
        explain:
          'Um rótulo global oculta a divisão por áreas. Um país secular pode acolher mercados globais de {{sukuk}}; outro combina códigos civis europeus com tribunais familiares de {{fiqh}} codificado.',
        ruleCard: {
          gloss: 'Adaptação estatal domínio a domínio',
          ruling: 'Estados modernos variam acentuadamente entre direito familiar, finanças e direito penal.',
        },
      },
      s2: {
        title: 'Centros financeiros duais vs. códigos comerciais estatutários',
        explain:
          'Malásia, Barém, EAU e Arábia Saudita regulam bancos islâmicos junto aos convencionais, enquanto Londres acolhe um centro de {{sukuk}} sob direito comercial inglês.',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: 'Malásia: sistema dual — direito civil, comercial e penal federal (common law) ao lado de tribunais familiares Syariah estaduais e Conselho Sharia central no Bank Negara.',
            'saudi-arabia': 'Arábia Saudita: amplo enquadramento sharia combinado com decretos reais e códigos 2022–2023 de Transações Civis e Estatuto Pessoal; grande setor bancário dual.',
            egypt: 'Egito: códigos civil e penal de inspiração francesa aliados ao estatuto pessoal codificado muçulmano/cristão para família e heranças, mais bancos islâmicos licenciados.',
            turkey: 'Turquia: códigos civil, familiar e penal seculares desde os anos 1920, permitindo ao mesmo tempo «bancos participativos» regulados sob contratos islâmicos.',
            'uk-finance': 'Reino Unido: common law secular no penal, civil e família, garantindo paridade fiscal a sukuk/banca islâmica e arbitragem religiosa voluntária enquadrada.',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: 'O estatuto pessoal (família) é o mais preservado',
        explain:
          'Em muitos países muçulmanos (Egito, Jordânia, Marrocos, Malásia, Indonésia), comércio e penal seguem modelos civis ou common law, enquanto {{nikah}}, divórcio e {{mirath}} seguem regras religiosas codificadas.',
      },
      s4: {
        title: 'O direito penal exibe as maiores diferenças',
        explain:
          'A maioria dos Estados de maioria muçulmana aplica códigos penais seculares em vez de {{hudud}} ou {{qisas}} clássicos; apenas uma minoria incorpora normas penais religiosas codificadas.',
      },
      s5: {
        title: 'O Estado-nação deslocou a fonte da lei',
        explain:
          'Compare os cinco perfis: sejam seculares ou referenciados à sharia, Estados modernos codificam via parlamentos e ministérios — ao contrário da era clássica dos juristas independentes de {{madhhab}}.',
      },
    },
    interaction: {
      country: {
        label: 'Perfil de país',
        options: {
          malaysia: 'Malásia (Sistema dual)',
          'saudi-arabia': 'Arábia Saudita (Sharia + Códigos)',
          egypt: 'Egito (Civil + Estatuto pessoal)',
          turkey: 'Turquia (Secular + Banca participativa)',
          'uk-finance': 'Reino Unido (Secular + Hub financeiro islâmico)',
        },
      },
      focusDomain: {
        label: 'Destacar domínio',
        options: {
          all: 'Todos os 3 domínios',
          finance: 'Foco Finanças',
          family: 'Foco Família',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Como harmonizar finanças islâmicas com a legislação nacional',
        positions: [
          { school: 'Modelo estatutário centralizado (ex. Malásia)', view: 'Coloca um único Conselho Sharia central no banco central para que bancos e tribunais sigam doutrina uniforme.' },
          { school: 'Modelo de padrões de mercado / juntas próprias (Golfo e Reino Unido)', view: 'Apoia-se na {{aaoifi}} ou em conselhos sharia por banco sob direito comercial local ou inglês.' },
        ],
      },
    ],
    classicalVsModern:
      'Antes da era moderna, a autoridade dividia-se entre eruditos independentes e tribunais estatais mazalim/siyasah. Nos séculos XIX–XX os Estados-nação absorveram o direito em códigos nacionais muito variados.',
    verify: {
      'uk-malaysia-hubs': 'Leis fiscais britânicas para finanças islâmicas e competências duais Syariah/Civil na Malásia.',
      'personal-status-codes': 'Reformas recentes nas leis de estatuto pessoal e transações civis do Egito, Marrocos e Arábia Saudita (2022–2024).',
      'criminal-classification': 'Fronteiras estatutárias exatas entre jurisdição penal Syariah e federal na Malásia, Arábia Saudita, Egito e Turquia.',
    },
    quiz: {
      q1: {
        prompt: 'Que área jurídica permanece com mais frequência regida por normas religiosas codificadas em Estados mistos como Egito ou Malásia?',
        options: {
          a: 'Direito de família e sucessões (casamento, divórcio, mirath)',
          b: 'Tratados aduaneiros e de aviação',
          c: 'Código da estrada',
        },
        explanation: 'O estatuto pessoal mantém-se amplamente religioso mesmo quando o direito comercial segue modelos europeus.',
      },
      q2: {
        prompt: 'Como países seculares como Turquia ou Reino Unido lidam com finanças islâmicas?',
        options: {
          a: 'Mantêm leis estatais seculares enquanto autorizam bancos participativos ou sukuk regulados no direito comercial',
          b: 'Substituem os seus tribunais penais por cortes clássicas de qadis',
          c: 'Proíbem por lei a emissão de sukuk',
        },
        explanation: 'Estes quadros comerciais acolhem contratos islâmicos sem alterar o direito público geral.',
      },
      q3: {
        prompt: 'Que mudança estrutural mais distingue Estados modernos com referência sharia do direito abássida clássico?',
        options: {
          a: 'Parlamentos e Estados centralizados codificam hoje leis nacionais em vez de deixar o direito aos eruditos independentes',
          b: 'Estados modernos aboliram toda lei escrita',
          c: 'Juristas independentes aprovam hoje todos os orçamentos fiscais',
        },
        explanation: 'A codificação estatal transferiu a autoridade normativa de juristas descentralizados para instituições estatais.',
      },
    },
  },
};
