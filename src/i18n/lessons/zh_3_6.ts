import type { LessonTranslation } from '../types';
import { calculateMirath } from '../../lib/mirath';
import { mirathInputFromInteraction } from '../../lessons/m3-3-mirath';
import { computeZakat } from '../../lessons/m3-1-zakat';

export const ZH_LESSONS_3_6: Record<string, LessonTranslation> = {
  'm3-1-zakat': {
    title: '天课（Zakat）：起征点 Nisab 与八大用途',
    oneLine:
      '天课是对超过起征门槛（Nisab）并持有满一个太阴年（Hawl）的净储蓄与商业存货征收的每年 2.5% 法定捐税，定向分配给八类受助对象。',
    steps: {
      s1: {
        title: '法定宗教义务，而非普通自愿施舍',
        explain:
          '{{zakat}} 是伊斯兰教中的财产义务，旨在促使闲置储蓄流动并扶助弱势群体，而非让财富沉淀囤积。',
        ruleCard: {
          gloss: '针对合资格净资产的年度法定捐税',
          ruling: '超过 Nisab 门槛并持有一太阴年后的现金与贸易存货须按 2.5% 缴纳。',
        },
      },
      s2: {
        title: '第1步：核查起征点（Nisab）',
        explain:
          '仅对超出 {{nisab}} 的净资产课征。古典标准折合约 85 克黄金或 595 克白银，计算前需扣除近期到期债务。',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          const stdLabel = z.nisabStd === 'gold' ? '黄金 Nisab' : '白银 Nisab';
          return `可计税净资产：$${z.net.toLocaleString()}，对比${stdLabel}（约 $${z.nisabValue.toLocaleString()}）。${z.aboveNisab ? '已超过起征点。' : '低于起征点——应缴天课 = 0。'}`;
        },
      },
      s3: {
        title: '第2步：持有满一个太阴年（Hawl）',
        explain:
          '资产须在 {{nisab}} 以上维持整整一个太阴年（{{hawl}}）。自住房、生产工具以及农牧产品适用单独计算规则。',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          if (!z.hawl) return '尚未满一太阴年（Hawl）：满一年前应缴天课为 0。';
          return z.aboveNisab
            ? `已满 Hawl 且高于门槛：应缴 2.5% = $${z.due.toLocaleString()}。`
            : '虽满一年但净资产低于 Nisab：应缴天课为 0。';
        },
      },
      s4: {
        title: '第3步：2.5% 流入八大法定渠道',
        explain:
          '一旦达到起征条件，2.5% 的天课拨入《古兰经》规定的八类对象：赤贫者、贫民、天课工作人员、待凝聚人心者、赎身释奴、负债无力偿还者、公益/宗教事业及流落困境的旅客。',
        dynamicNote: (i) => {
          const z = computeZakat(i);
          return z.due > 0
            ? `将 $${z.due.toLocaleString()} 分配至八大渠道（示意均分每项约 $${Math.round(z.due / 8).toLocaleString()}）。`
            : '当前数额无需缴纳天课——提高净资产超过 Nisab 并勾选满一年即可查看分配。';
        },
      },
      s5: {
        title: '现代资产：股票、养老金与首饰',
        explain:
          '当代准则对银行存款与加密资产按 2.5% 计征；短线交易股票按市值计算，而长期投资股票常按公司净可征资产约 25–30% 的比例估算。',
      },
    },
    interaction: {
      cash: { label: '现金与储蓄' },
      goldSilver: { label: '黄金 / 白银' },
      tradeStock: { label: '商业存货' },
      debts: { label: '到期应还债务' },
      hawl: { label: '持有满 1 个太阴年（Hawl）' },
      nisabStd: {
        label: 'Nisab 基准标准',
        options: { silver: '白银（约 595 克）', gold: '黄金（约 85 克）' },
      },
    },
    schoolsDiffer: [
      {
        topic: '储蓄起征点采用黄金还是白银标准',
        positions: [
          { school: '哈乃斐派及重社会救助的学者', view: '倾向选用较低的白银 {{nisab}}（约 595 克），以便募集更多资金扶助穷人。' },
          { school: '许多现代教法委员会', view: '选用黄金 {{nisab}}（约 85 克），认为其在当代更能稳定反映实质富裕程度。' },
        ],
      },
      {
        topic: '日常佩戴的个人金银首饰',
        positions: [
          { school: '马立克、沙菲仪、罕百里派', view: '通常对日常习惯佩戴的个人首饰予以免征。' },
          { school: '哈乃斐派', view: '将超过 {{nisab}} 的金银首饰全部计入年度天课核算。' },
        ],
      },
    ],
    classicalVsModern:
      '古典时期天课多经由国库（Bayt al-Mal）与地方分发；现代仅有少数国家由法律强制征缴（如沙特、巴基斯坦、马来西亚），多数国家由个人自行核算并直接发放或委托慈善机构。',
    verify: {
      'nisab-values': '约 85 克黄金 / 约 595 克白银的精确克重折算与实时市价。',
      'debt-deduction': '各学派对扣除长期贷款总额还是仅扣除当期应付分期的不同意见。',
      'quran-9-60': '《古兰经》第 9 章第 60 节列明八类受助者的确切经文引述。',
    },
    quiz: {
      q1: {
        prompt: '现金、金银及商业存货的标准年度天课税率是多少？',
        options: { a: '2.5%', b: '20%', c: '对全部个人工资征收 10%' },
        explanation: '超过 Nisab 并满一年的货币和商业存货税率为 2.5%（农牧业适用不同比例）。',
      },
      q2: {
        prompt: '即使手头有 4,000 美元现金，在哪种情况下仍无需缴纳天课？',
        options: {
          a: '净资产低于所选 Nisab 标准，或尚未连续持有满一个太阴年（Hawl）',
          b: '只要此人居住在城市里',
          c: '现金永远不需要交天课',
        },
        explanation: '净资产超门槛与满一太阴年（Hawl）两项条件缺一不可。',
      },
      q3: {
        prompt: '天课资金法定分配给多少类受助群体？',
        options: {
          a: '两类群体',
          b: '八类群体（赤贫者、贫民、负债者、困境旅人等）',
          c: '无限制用于一般公路建设预算',
        },
        explanation: '古典教法明确将天课用途限定于上述八类特定群体。',
      },
    },
  },

  'm3-2-waqf': {
    title: 'Waqf：永久性公益慈善信托',
    oneLine:
      'Waqf 将生息资产永久锁定在慈善信托中，使其每年的净收益跨代持续资助学校、医院与公共服务。',
    steps: {
      s1: {
        title: '保全本金，只动用收益',
        explain:
          '{{waqf}} 将永久本金与周期性收益相分离。土地、商铺或果园一经设立为 Waqf，便不可再被出售、继承或充公。',
        ruleCard: {
          gloss: '永久性慈善公益信托基金',
          ruling: '原始本金永久保全；净收益专项用于设立人指定的公益宗旨。',
        },
      },
      s2: {
        title: '历史上的城市如何资助公共服务',
        explain:
          '古典伊斯兰城市中，商人与统治者捐赠集市、农场与浴场作为资产，长期维持免费医院、施粥所、图书馆以及卡鲁因大学、爱资哈尔大学等学府。',
      },
      s3: {
        title: '百年对比：一次性捐款 vs Waqf',
        explain:
          '一次性捐款会立刻花光本金。而 {{waqf}} 年年产生收益（例如年化 5%），约 20 年后累计投入便会反超同等本金的一次性捐赠。',
        dynamicNote: (i) => {
          const yr = Number(i.years ?? 40);
          const mode = String(i.model ?? 'waqf');
          const waqfTotal = Math.round(100000 * 0.05 * yr);
          if (mode === 'donation') {
            return `第 ${yr} 年一次性捐款：100,000 美元在第 1 年即花光；剩余本金 = 0 美元，累计贡献 = 100,000 美元。`;
          }
          return `第 ${yr} 年 Waqf 模式：100,000 美元本金完好保留；按年化 5% 计算，累计资助总额达 $${waqfTotal.toLocaleString()}。`;
        },
      },
      s4: {
        title: '受托管理人（Mutawalli）与章程僵化',
        explain:
          '受托管理人（{{mutawalli}}）负责打理资产，并优先支付维护修缮费用后再分配盈余。古典捐赠契约几乎不可更改——虽保护资产免遭侵吞，却也限制了日后灵活调整。',
      },
      s5: {
        title: 'Waqf 与现代基金会及法人机构对比',
        explain:
          '现代慈善基金会拥有独立法人地位，可自由调整投资组合。当代立法通过现金 Waqf 与 Waqf 伊斯兰债券（Sukuk al-Waqf）来重获这种运营灵活性。',
      },
    },
    interaction: {
      years: { label: '时间跨度' },
      model: {
        label: '慈善模式',
        options: { waqf: 'Waqf（本金永续保全）', donation: '一次性捐款（一次花完）' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Waqf 是否立时不可撤销，以及“现金 Waqf”是否合法',
        positions: [
          { school: '艾布·哈尼法 vs 其门徒与多数派', view: '艾布·哈尼法早期认为生前可撤销；阿布·优素福、舍巴尼及马立克、沙菲仪、罕百里主流均裁定一经宣告即不可撤销。' },
          { school: '奥斯曼哈乃斐派与当代委员会 vs 早期局限', view: '早期文献常把 Waqf 限于不动产，而奥斯曼法庭及当代学者在保全本金前提下认可现金 Waqf。' },
        ],
      },
    ],
    classicalVsModern:
      '奥斯曼鼎盛时期，Waqf 承担了国家财政之外极大部分学校、医院与供水工程。19–20 世纪许多国家将其收归国有；如今现金 Waqf 基金正重新激活去中心化公益。',
    verify: {
      'hanafi-irrevocability': '艾布·哈尼法与其两位大弟子之间关于 Waqf 不可撤销性的早期争论细节。',
      'waqf-universities': '卡鲁因大学（859 年）与爱资哈尔大学（970 年）的创校年代与早期 Waqf 契约。',
    },
    quiz: {
      q1: {
        prompt: 'Waqf 中的核心资产（例如果园或大楼）会如何处理？',
        options: {
          a: '作为信托本金永久保全，仅将产生的收益用于公益支出',
          b: '第一年就卖掉并全部花光',
          c: '每年在远房亲戚间均分',
        },
        explanation: 'Waqf 锁定本金不可转让，仅将定期收益拨付指定公益用途。',
      },
      q2: {
        prompt: '数百年来古典 Waqf 契约的不可更改性带来了什么两难权衡？',
        options: {
          a: '既保护资产免遭政府没收，也使资金难以随城市新需求重新配置',
          b: '完全禁止修建学校',
          c: '向捐赠人收取利息',
        },
        explanation: '绝对刚性防住了强权侵夺，但有时束缚了经济适应与转型。',
      },
      q3: {
        prompt: '谁负责管理 Waqf 并在分配盈余前安排资产维修保养？',
        options: { a: 'Mutawalli（受托管理人）', b: '证券交易所经纪人', c: 'Murabaha 买方' },
        explanation: 'Mutawalli 履行受托管理职责，先保修缮再发收益。',
      },
    },
  },

  'm3-3-mirath': {
    title: 'Mirath（遗产继承）：固定法定份额（‘Ilm al-Fara’id）',
    oneLine:
      '伊斯兰继承法将给非继承人的遗嘱自由赠与限制在三分之一以内，其余遗产按《古兰经》固定分数在配偶、父母与子女间分配。',
    steps: {
      s1: {
        title: '债务与遗嘱优先于继承人分割',
        explain:
          '分割遗产（{{mirath}}）前须先支付丧葬费并清偿债务。遗嘱（{{wasiyyah}}）最多可将净遗产的三分之一（1/3）留给非继承人；超出部分需全体继承人同意。',
        ruleCard: {
          gloss: '上限为三分之一的自愿遗嘱赠与',
          ruling: '对非继承人限额为净遗产 1/3；向法定继承人额外遗赠须经其他继承人同意。',
        },
      },
      s2: {
        title: '配偶与父母获得固定法定份额',
        explain:
          '配偶与双亲依照是否有子女而获固定分数（{{faraid}}）：丈夫得 1/2（有子女则为 1/4），妻子得 1/4（或 1/8），母亲得 1/3（或 1/6）。',
      },
      s3: {
        title: '子女分配与 2:1 比例',
        explain:
          '若无儿子，独生女得 1/2，两名及以上女儿共分 2/3。若有儿子，儿子与女儿按 2:1 分取剩余份额——古典法将其与男性承担家庭法定供养（Nafaqah）义务相联系。',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.status === 'awl') {
            return '已触发比例核减（‘Awl）：固定份额总和超过 100%，各份额均已按比例缩减。';
          }
          if (res.status === 'needs-scholar' || res.status === 'invalid') {
            return '该情形需交由继承法学者复核（如 Radd 余数返还、Umariyyatayn、兄弟姐妹/祖父母或未选继承人）。';
          }
          const labels: Record<string, string> = {
            husband: '丈夫',
            wife: '妻子',
            mother: '母亲',
            father: '父亲',
            sons: '儿子',
            daughters: '女儿',
          };
          return res.shares
            .map((s) => `${labels[s.id] ?? s.label}：${s.fractionLabel}（$${s.amount.toLocaleString()}）`)
            .join(' | ');
        },
      },
      s4: {
        title: '当固定份额之和超过 100%：比例核减（‘Awl）',
        explain:
          '有时固定份额相加会大于 100%——例如丈夫（1/4）+ 两女（2/3）+ 母亲（1/6）+ 父亲（1/6）= 15/12。依据 {{awl}} 原则，多数派将所有固定份额按比例调低。',
        ruleCard: {
          gloss: '当固定分数总和超过 1 时的等比缩减',
          ruling: '逊尼派主流共识按同一比例同比下调所有固定份额。',
        },
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          if (res.isAwl) return '‘Awl 已激活！每项固定份额已按比例下调，使总计恰好等于 100%。';
          return '尝试选择 丈夫 + 母亲 + 父亲，并将 儿子 = 0、女儿 = 2，即可实时触发 ‘Awl 计算！';
        },
      },
      s5: {
        title: '复杂边缘案例交由专职学者研判',
        explain:
          '存在无剩余继承人的盈余（{{radd}}）、配偶 + 父母无子女（Umariyyatayn）或兄弟姐妹/祖父母并存等情形均有精细规则；本工具会明确提示而非臆测。',
        dynamicNote: (i) => {
          const res = calculateMirath(mirathInputFromInteraction(i));
          return res.notice
            ? '此案例已标记需交由继承法专业学者审查。'
            : '尝试勾选 丈夫 + 1 个女儿（无儿子），观察系统如何自动标注 Radd 情形。';
        },
      },
    },
    interaction: {
      estate: { label: '净遗产额' },
      wasiyyah: { label: '遗嘱（≤ 1/3）' },
      husband: { label: '丈夫' },
      wife: { label: '妻子' },
      mother: { label: '母亲' },
      father: { label: '父亲' },
      sons: { label: '儿子人数' },
      daughters: { label: '女儿人数' },
      outOfScope: { label: '兄弟姐妹 / 祖父母 / 争议情形' },
    },
    schoolsDiffer: [
      {
        topic: '比例核减（‘Awl）与剩余返还（Radd）',
        positions: [
          { school: '逊尼派多数', view: '份额超 1 时对各固定份额等比适用 {{awl}}；存在余数时向法定份额人适用 {{radd}}（配偶除外或受限）。' },
          { school: '伊本·阿巴斯传述与贾法里学派', view: '什叶派贾法里法学不采用 {{awl}}，而是从特定继承人（如女儿、姐妹）而非配偶或父母份额中扣减差额。' },
        ],
      },
      {
        topic: '同顺位子女的 2:1 分配比例',
        positions: [
          { school: '古典法理阐释', view: '将男子的双倍份额与其具强制约束力的家庭赡养抚养义务（{{nafaqah}}）挂钩，而女性个人财产无需承担家庭开支。' },
          { school: '当代讨论', view: '当代学者与改革者探讨现代家庭经济角色变化；多数穆斯林国家仍保留《古兰经》份额或配合生前赠与调整。' },
        ],
      },
    ],
    classicalVsModern:
      '即便在实行世俗商法典的多数穆斯林为主国家，家庭法庭仍适用成文化版本的《古兰经》继承份额，为近亲属保留至少三分之二的遗产。',
    verify: {
      'wasiyyah-consent': '各学派对继承人何时批准超过 1/3 遗赠的不同程序细节。',
      'umariyyatayn-scope': '两宗 Umariyyatayn 案例（配偶 + 父母无子女）中母亲获剩余财产 1/3 的细则。',
      'awl-ibn-abbas': '将反对 ‘Awl 归于圣门弟子伊本·阿巴斯的历史传述。',
    },
    quiz: {
      q1: {
        prompt: '在未经继承人同意的情况下，遗嘱（Wasiyyah）通常最多可将净遗产的多少留给非继承人？',
        options: { a: '最多三分之一（1/3）', b: '100% 全部捐给任意机构', c: '0%——完全禁止立遗嘱' },
        explanation: '偿债之后的遗嘱自由上限为 1/3，旨在保障近亲属法定继承权。',
      },
      q2: {
        prompt: '当固定法定份额总和超过 100%（如丈夫 + 2 女 + 父母）时，逊尼派主流使用什么机制？',
        options: {
          a: '‘Awl——按比例同比缩减全部固定份额',
          b: '向银行贷款补足差额',
          c: '全部归最小的孩子',
        },
        explanation: '‘Awl 通过扩大公分母，使各分数比例之和恰好调回 100%。',
      },
      q3: {
        prompt: '若逝者仅留下一位妻子和一名独生子（无遗嘱与债务），如何分配？',
        options: {
          a: '妻子获 1/8，儿子作为剩余继承人获得其余 7/8',
          b: '妻子 1/2，儿子 1/2',
          c: '全部收归国有',
        },
        explanation: '有直系后代时妻子得 1/8，独子继承剩余全部 7/8。',
      },
    },
  },

  'm3-4-bayt-al-mal': {
    title: 'Bayt al-Mal：历史上的伊斯兰公共国库',
    oneLine:
      '古典伊斯兰财政理论将国家收入分账管理——把专用于救济贫困的 Zakat 与土地税、关税和一般财政收入严格区分。',
    steps: {
      s1: {
        title: '公共信托基金，而非君主私囊',
        explain:
          '{{bayt-al-mal}}（“财富之家”）相当于国家公共财政。法学家反复强调库款属于全体民众，禁止统治者将其当作私人金库挥霍。',
        ruleCard: {
          gloss: '古典公共国库机构',
          ruling: '按分账受托公共基金运作，严别于君主私人财库。',
        },
      },
      s2: {
        title: '按收入来源分设专户账簿',
        explain:
          '法学家不主张把所有税款混为一池，而是把 {{zakat}}（限八类人群专用）与 {{kharaj}}、{{fay}}、{{ushr}}、{{jizya}} 等一般公共税收严格分开记账。',
        dynamicNote: (i) => {
          const ch = String(i.channel ?? 'zakat');
          const map: Record<string, string> = {
            zakat: 'Zakat 专户：向富裕穆斯林征收的 2.5% 天课，法定专款专用于 8 类群体并独立入账。',
            kharaj: 'Fay’ 与 Kharaj 专户：农地赋税与公地收益，用于支付法官、国防、水利与道路。',
            ushr: '‘Ushr 专户：5–10% 农业什一税（视灌溉方式而定）及商路关税。',
            jizya: 'Jizya 专户：历史上对免服兵役且受保护的成年非穆斯林健康男子分档征收的人头税（税率随时代地区而异）。',
          };
          return map[ch] ?? map.zakat;
        },
      },
      s3: {
        title: '复式对照账簿（Jarida）',
        explain:
          '阿拔斯王朝财政书记官编制精细账册核对收支明细，以减少侵占与贪腐空间。',
      },
      s4: {
        title: '一般财政收入流向何处？',
        explain:
          '{{zakat}} 专用于扶贫与解困，一般国库收入则支付法官（{{qadi}}）、教师与士兵薪俸，并修建商队驿站、水井和桥梁。',
      },
      s5: {
        title: '古典法理理想 vs 王朝财政现实',
        explain:
          '在现实历史中，后世王朝常绕开这些限制，例如开征法外集市苛捐（{{mukus}}）或在战时实行包税制。',
        dynamicNote: (i) =>
          i.viewMode === 'modern'
            ? '现代预算视角：当今绝大多数国家将所得税与增值税归入统一财政池，而古典 Bayt al-Mal 实行专款分账。'
            : '古典专账视角：分设账户有效防止执政者将扶贫的 Zakat 挪用至宫廷或战争开支。',
      },
    },
    interaction: {
      channel: {
        label: '查看收入渠道',
        options: {
          zakat: 'Zakat（2.5% 法定捐税）',
          kharaj: 'Kharaj 与 Fay’（土地收益）',
          ushr: '‘Ushr（农业税 / 关税）',
          jizya: 'Jizya（历史保护税）',
        },
      },
      viewMode: {
        label: '对比视角',
        options: { classical: '古典专款分账户', modern: '现代统一国家预算' },
      },
    },
    schoolsDiffer: [
      {
        topic: 'Zakat 与一般 Kharaj/Fay 资金的隔离严格度',
        positions: [
          { school: '沙菲仪派与罕百里派（如马瓦尔迪）', view: '坚持独立分库管理，确保 {{zakat}} 绝不与一般行政经费混同。' },
          { school: '务实行政考量（Siyasah）', view: '容许危机赤字时在各账户间临时拆借但须事后归还——学界对此存在争论。' },
        ],
      },
    ],
    classicalVsModern:
      'Bayt al-Mal 集社会保障、公共工程与宗教专款库于一身。现代国家则由统一财政部统筹一般税收与国债，部分国家另设专门天课管理局。',
    verify: {
      'jizya-variation': '倭马亚、阿拔斯与奥斯曼时期 Jizya 的历史税率与地区免税细节。',
    },
    quiz: {
      q1: {
        prompt: '为何古典法学家在 Bayt al-Mal 中把 Zakat 与 Kharaj 严格分开记账？',
        options: {
          a: '因为 Zakat 法定仅限八大用途，绝不可用于一般宫廷建造',
          b: '因为 Zakat 只能用食盐缴纳',
          c: '为了方便君主用 Zakat 建豪华行宫',
        },
        explanation: '分账制度防止原本指定给穷人的款项被挪作他用。',
      },
      q2: {
        prompt: '历史税制中的 Kharaj 指什么？',
        options: {
          a: '对农用土地征收的土地税',
          b: '租车逾期滞纳金',
          c: '虚假广告罚款',
        },
        explanation: 'Kharaj 是支持公共事业的主要农业税源。',
      },
      q3: {
        prompt: '为何法学家强烈批评被称为“Mukus”的税费？',
        options: {
          a: '认为其属于加重商人及穷人负担的任意法外集市苛捐',
          b: '指官方铸造的标准黄铜砝码',
          c: '指免费的旅人驿站',
        },
        explanation: '学者将 Mukus 视为缺乏教法依据的苛捐杂税。',
      },
    },
  },

  'm4-1-sukuk-vs-bond': {
    title: '伊斯兰债券（Sukuk）vs 传统债券',
    oneLine:
      '原则上 Sukuk 代表对真实底层资产及其现金流的按份所有权凭证，而传统债券则是纯粹的生息债务凭证。',
    steps: {
      s1: {
        title: '为何传统债券会触及 Riba 问题',
        explain:
          '传统债券是可交易的借款凭据：投资者借出现金，换取到期前固定或浮动的利息回报——多数派学者将其归入 {{riba}}。',
        ruleCard: {
          gloss: '资产按份所有权凭证',
          ruling: '只要依托真实资产所有权或用益权、而非单纯借贷债权，即属合法。',
        },
      },
      s2: {
        title: '资产份额凭证，而非纯粹借据',
        explain:
          '{{sukuk}}（单数：{{sakk}}）通常经由特殊目的载体（SPV）购入或租入实体资产后发行。每张凭证代表该实体资产不可分割的一部分份额。',
      },
      s3: {
        title: '收益如何分配给投资者',
        explain:
          '在租赁型 {{sukuk}}（Sukuk al-{{ijara}}）中，发行人回租资产并向 SPV 支付租金，再由 SPV 转付给持有人，以此取代贷款利息。',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          const payout = 100 - drop;
          if (inst === 'bond') {
            return `传统债券（现金流冲击 -${drop}%）：无论底层项目盈亏，发行人仍欠付 100% 票息与本金。`;
          }
          if (inst === 'sukuk-based') {
            return `信用挂钩型（Asset-Based）Sukuk（-${drop}%）：平价回购承诺使实际支付表现与传统债券高度相似（除非违约）。`;
          }
          return `真正资产支持型（Asset-Backed）Sukuk（-${drop}%）：持有人收益同步降至 ${payout}%，随实体资产现金流真实浮动。`;
        },
      },
      s4: {
        title: '若资产现金流下滑会发生什么？',
        explain:
          '拖动现金流下降滑块：在真正的资产支持型 {{sukuk}} 中，投资者共担上下波动；而传统债券维持固定偿付债权。',
        dynamicNote: (i) => {
          const inst = String(i.instrument ?? 'sukuk-backed');
          const drop = Number(i.cashFlowDrop ?? 0);
          if (drop === 0) return '当前无冲击（0%）。滑动现金流下降滑块，对比三者的风险吸收机制。';
          return inst === 'bond'
            ? `冲击 -${drop}%：债券持有人仍索取全额固定票息；发行人独自承受全部亏损直至破产。`
            : inst === 'sukuk-based'
            ? `冲击 -${drop}%：平价回购承诺试图保护本金——这正是当代教法争议的核心焦点。`
            : `冲击 -${drop}%：资产支持型 Sukuk 持有人按比例承受收益下降，并保有对实体资产的真实追索权。`;
        },
      },
      s5: {
        title: '二级市场转让交易规则',
        explain:
          '依主流标准，代表实体资产或股权份额的 {{sukuk}} 可按市价自由转让。而仅代表纯货币债权的 {{sukuk}}（如纯 {{murabaha}} 应收账款）一般不得折溢价买卖。',
      },
      s6: {
        title: '“Asset-Backed”与“Asset-Based”之争',
        explain:
          '批评者指出许多 {{sukuk}} 附带平价回购承诺，实质模仿传统债券。2008 年塔基·乌斯马尼公开批评了这类平价保本安排。',
        dynamicNote: (i) =>
          i.instrument === 'sukuk-based'
            ? '当前展示 Asset-Based 结构：投资者实质依赖发行人主体信用，而非真正享有对底层资产的处置权。'
            : '切换至“Asset-Based Sukuk”，观察平价回购条款如何模糊它与传统债券的界限。',
      },
    },
    interaction: {
      instrument: {
        label: '工具结构类型',
        options: {
          'sukuk-backed': '资产支持型 Sukuk（Asset-Backed）',
          'sukuk-based': '信用依托型 Sukuk（Asset-Based）',
          bond: '传统生息债券',
        },
      },
      cashFlowDrop: { label: '资产现金流下跌幅度' },
    },
    schoolsDiffer: [
      {
        topic: 'Sukuk 中承诺按面值回购是否合法',
        positions: [
          { school: 'AAOIFI 2008 年指引（乌斯马尼批评之后）', view: '禁止 Mudarabah/Musharakah Sukuk 预先保证按面值回购，要求按市价或净资产价值退出。' },
          { school: '早期实务及部分地区委员会', view: '曾在某些 {{ijara}} 结构中允许固定价格购买承诺，以提供近似债券的可预测性。' },
        ],
      },
    ],
    classicalVsModern:
      '古典商人使用纸质 Sakk 付款指令；1990–2000 年代兴起的现代 Sukuk 则借助信托与 SPV 服务主权及企业融资，纳赫勒（Nakheel）和达纳天然气（Dana Gas）违约案曾考验其结构效力。',
    verify: {
      'aaoifi-ss17': 'AAOIFI 关于投资型 Sukuk 第 17 号教法标准的确切编号与最新修订状况。',
      'usmani-2008': '2008 年塔基·乌斯马尼对当时市场 Sukuk 不符合风险共担比例的估算来源。',
      'sukuk-disputes': 'Nakheel（2009）、East Cameron 及 Dana Gas（2017–2018）重组争议案件的司法细节。',
    },
    quiz: {
      q1: {
        prompt: '古典资产支持型（Asset-Backed）Sukuk 凭证代表什么？',
        options: {
          a: '对某项真实底层资产所有权或用益权不可分割的按份权益',
          b: '一笔固定利率的纯现金借贷',
          c: '一张国库拍卖抽奖券',
        },
        explanation: 'Sukuk 将投资者权利与真实资产所有权或租赁收益权绑定。',
      },
      q2: {
        prompt: '2008 年塔基·乌斯马尼为何批评市场上许多 Sukuk？',
        options: {
          a: '因为按面值强制回购承诺实质上像传统债券一样担保了本金',
          b: '因为 Sukuk 绝不能用于房地产项目',
          c: '因为哈乃斐派禁止任何纸质凭证',
        },
        explanation: '在合伙型 Sukuk 中提前保证面值兑付，削弱了核心的风险共担原则。',
      },
      q3: {
        prompt: '哪类 Sukuk 在二级市场上不能自由折价或溢价交易？',
        options: {
          a: '仅代表纯货币应收债权的 Sukuk（例如纯 Murabaha 应收款）',
          b: '基于有形实物资产的 Ijara Sukuk',
          c: '代表工厂股权的合伙型 Sukuk',
        },
        explanation: '折价或溢价买卖纯粹货币债权触及伊斯兰法对债务买卖的严格限制。',
      },
    },
  },

  'm4-2-takaful': {
    title: 'Takaful（伊斯兰互助保险）：共同分担风险',
    oneLine:
      'Takaful 用基于互助赠与（Tabarru’）的共同风险池取代商业保险中的风险买卖，赔付后盈余归参与成员所有而非公司股东。',
    steps: {
      s1: {
        title: '为何法学家对传统商业保险存疑',
        explain:
          '许多法学家认为传统保单含 {{gharar}}（赔付取决于不确定意外事件）以及 {{maysir}}（若不出险则保险公司净赚保费）。',
        ruleCard: {
          gloss: '合作式互助风险保障',
          ruling: '获多数委员会认可，前提是采用 Tabarru’ 互助资金池与透明管理委托。',
        },
      },
      s2: {
        title: '保费作为 Tabarru’（互助捐助）注入共同池',
        explain:
          '在 {{takaful}} 中，参与者将其供款作为 {{tabarru}} 汇入共同风险保障池，该资金池集体归全体参保人所有。',
      },
      s3: {
        title: '运营方凭明确委托费（Wakala）管理运营',
        explain:
          '独立运营机构依代理委托契约（{{wakala}}）按明确费率负责核保理赔——或按 {{mudarabah}} 分成投资收益——但自身并不拥有风险池本金。',
      },
      s4: {
        title: '低赔付年份的结余归谁？',
        explain:
          '调低赔付率滑块：在 {{takaful}} 中结余留在互助池或退还参保人；而在传统商业保险中结余转为股东利润。',
        dynamicNote: (i) => {
          const claims = Number(i.claimRate ?? 50);
          const isConv = i.model === 'conventional';
          const fee = 15;
          const surplus = Math.max(0, 100 - fee - claims);
          const deficit = Math.max(0, claims + fee - 100);
          if (deficit > 0) {
            return isConv
              ? `赔付（${claims}%）超出净保费：传统保险公司动用股东资本金兜底。`
              : `赔付（${claims}%）耗尽风险池：运营方提供无息垫款（Qard Hasan）填补 ${deficit}% 缺口，日后从未来池结余偿还。`;
          }
          return isConv
            ? `传统模式（赔付 ${claims}%）：${surplus}% 的结余成为保险公司的商业利润。`
            : `Takaful 模式（赔付 ${claims}%）：扣除 ${fee}% Wakala 管理费后，${surplus}% 结余保留在互助池 / 分配回参保人。`;
        },
      },
      s5: {
        title: '若赔付超出资金池容量怎么办？',
        explain:
          '把赔付拉高至 90%+：当互助池资金不足时，运营方通常提供一笔无息借款（{{qard}}）先行理赔，日后再由未来年份盈余归还。',
      },
      s6: {
        title: '并非所有学者都否定传统商业保险',
        explain:
          '尽管 OIC 与 {{aaoifi}} 推崇 {{takaful}}，但穆斯塔法·扎尔卡等少数知名法学家主张受严格监管的现代保险本质上属于合法社会互助合作。',
      },
    },
    interaction: {
      model: {
        label: '保障模式',
        options: { takaful: 'Takaful（互助风险池）', conventional: '传统商业保险公司' },
      },
      claimRate: { label: '年度实际赔付比例' },
    },
    schoolsDiffer: [
      {
        topic: '传统商业保险 vs Takaful 的教法合规性',
        positions: [
          { school: 'OIC 教法学会与 AAOIFI 多数派', view: '因涉及 {{gharar}}、{{maysir}} 及生息准备金而否定定额商业保险，推动以 {{takaful}} 替代。' },
          { school: '少数派法学家（如穆斯塔法·扎尔卡）', view: '认为基于精算统计的现代监管保险是在大规模社群内分摊真实灾难，不同于赌博。' },
        ],
      },
    ],
    classicalVsModern:
      '前现代社会依靠宗族互助（‘Aqila）与行会互保基金。现代 Takaful 于 1979 年在苏丹、1984 年在马来西亚起步，如今受 AAOIFI 与 IFSB 国际标准规范。',
    verify: {
      'takaful-models': 'Wakala、Mudarabah 与混合模式在马来西亚、海湾国家及苏丹的分布情况。',
      'conventional-minority': '穆斯塔法·扎尔卡及埃及宗教裁决机构就受监管保险发表的具体论点。',
    },
    quiz: {
      q1: {
        prompt: '在 Takaful 中，参保人是以何种性质向共同基金缴纳款项？',
        options: {
          a: '作为注入全体参与者风险池的互助捐助（Tabarru’）',
          b: '作为向保险公司提供的固定计息贷款',
          c: '作为购买运营机构股票',
        },
        explanation: '采用 Tabarru’ 性质消除了有偿商业合同中买卖不确定性的 Gharar 问题。',
      },
      q2: {
        prompt: '在纯 Wakala Takaful 结构下，扣除赔付与管理费后的核保盈余归谁？',
        options: { a: '归共同基金池 / 全体参保人', b: '归监管官员个人', c: '仅归托管银行' },
        explanation: '核保结余归属参保大众，而非作为股东红利派发。',
      },
      q3: {
        prompt: '在理赔异常高企的年份出现资金缺口时，Takaful 运营方如何应对？',
        options: {
          a: '提供无息垫款（Qard Hasan），日后以未来盈余清偿',
          b: '向投保人加收复利罚息',
          c: '单方面注销已申报理赔',
        },
        explanation: 'AAOIFI 规则规定通过无息 Qard Hasan 机制补充流动性。',
      },
    },
  },

  'm4-3-islamic-bank-structure': {
    title: '伊斯兰银行内部架构与治理机制',
    oneLine:
      '伊斯兰银行将保本活期账户与共担风险的投资金库严格分账，经由独立教法监督委员会筛选投资，并将不合规收益净化捐赠给慈善机构。',
    steps: {
      s1: {
        title: '教法监督居于高管运营之上',
        explain:
          '每家持牌伊斯兰银行均设立独立教法监督委员会（SSB，通常 3–5 位学者），在产品上线前审批契约文本并在年终审计执行情况。',
        ruleCard: {
          gloss: '独立教法审查与合规董事会',
          ruling: '产品上市前须获批，且每年需对其实际履约进行独立审查。',
        },
      },
      s2: {
        title: '资金投向前的两道筛选闸门',
        explain:
          '资金投入前经过双重筛查：首先剔除禁止行业（烟酒、博彩、军火、生息放贷），其次对股票标的核查负债率上限。',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'AAOIFI 标准叠层：有息债务占市值须 ≤ 30%，且任何微量非合规附带收入（< 5%）须捐赠净化。'
            : '开启“AAOIFI 标准叠层”即可查看全球伊斯兰股指通行的定量财务门槛。',
      },
      s3: {
        title: '两类截然不同的存款金库',
        explain:
          '活期往来账户存入 {{qard}} 金库（100% 本金保障，0% 收益）。投资账户存入 {{mudarabah}} 金库：共享投资盈利，理论上也承担本金损失风险。',
        dynamicNote: (i) => {
          const dept = String(i.department ?? 'ssb');
          const notes: Record<string, string> = {
            ssb: 'SSB 在每一类契约发售前逐项审查条款设计，并签署独立的年度教法合规报告。',
            screening: '筛选闸门在配置资金前拦截禁止行业及高带息负债公司。',
            deposits: '往来账户 = Qard（本金受保、0 回报）。投资账户 = Mudarabah（利润分成、本金依规共担风险）。',
            audit: '若某分支机构弄错契约顺序（先卖后买），所得利润将经净化通道全额划拨慈善用途。',
          };
          return notes[dept] ?? notes.ssb;
        },
      },
      s4: {
        title: '年度教法审计与不净收益净化',
        explain:
          '若年度内审发现操作顺序失误或产生意外附带利息，该笔款项必须拨入慈善净化基金——绝不得并入股东利润。',
      },
      s5: {
        title: '不同法域下的治理模式差异',
        explain:
          '{{aaoifi}}（巴林）与 {{ifsb}}（马来西亚）制定国际标准，但各国监管不同：马来西亚设央行统一最高教法理事会，而海湾国家与英国多由各银行聘任独立 SSB。',
        dynamicNote: (i) =>
          i.aaoifiOverlay === 'on'
            ? 'AAOIFI 治理准则强制要求 SSB 独立性、专职内部教法稽核及充分信息披露。'
            : '批评者指出银行自聘并付薪给 SSB 可能产生利益冲突——因而更赞成集中式的国家级教法理事会。',
      },
    },
    interaction: {
      department: {
        label: '查看部门职能',
        options: {
          ssb: '教法监督委员会（SSB）',
          screening: '合规筛选闸门',
          deposits: '双存款金库',
          audit: '公益净化通道',
        },
      },
      aaoifiOverlay: {
        label: 'AAOIFI 标准叠层',
        options: { off: '标准视图', on: '显示 AAOIFI 阈值' },
      },
    },
    schoolsDiffer: [
      {
        topic: '混合型上市公司股票筛查（30% 负债 / <5% 杂项收入门槛）',
        positions: [
          { school: 'AAOIFI 与主流指数（标普 / 道琼斯 / 富时伊斯兰指数）', view: '允许投资有息债务低于 ~30–33% 的公司，并要求将少量非合规收入（< 5%）捐出净化。' },
          { school: '严格纯洁派法学家', view: '主张只要一家企业支付或收取任何利息，即不得持有其股票。' },
        ],
      },
    ],
    classicalVsModern:
      '古典商人时代不存在中央银行与部分准备金制度；现代伊斯兰银行自 1960–1970 年代（埃及 Mit Ghamr 储蓄银行、迪拜伊斯兰银行）起，在国家银行业监管体系内发展起来。',
    verify: {
      'ssb-mandate': '巴林、阿联酋、马来西亚及英国关于 SSB 的法定成员人数与资质要求。',
      'aaoifi-ratios': 'AAOIFI 股票筛查精确比率（30% 带息债务 / < 5% 非合规收入）及不同指数细则差异。',
      'jurisdiction-variation': '马来西亚集中式 Sharia Advisory Council 与分银行设委员会模式的比较。',
    },
    quiz: {
      q1: {
        prompt: '依治理规范，若年度审计发现一笔利润来自步骤颠倒的合约，应如何处理？',
        options: {
          a: '将瑕疵利润划入慈善净化基金，不得分配给股东',
          b: '将该利润翻倍作为奖金发放',
          c: '向客户追收复利违约金',
        },
        explanation: '收益净化机制把不合规所得从银行可分配盈余中剔除。',
      },
      q2: {
        prompt: '伊斯兰银行的往来活期账户与 Mudarabah 投资账户有何区别？',
        options: {
          a: '活期账户采用保本 Qard（0% 回报）；Mudarabah 账户共享盈利并共担风险',
          b: '活期账户支付固定复利',
          c: '投资账户由法律保证固定高收益',
        },
        explanation: '同时保证本金安全与固定收益会使存款变质为生息贷款。',
      },
      q3: {
        prompt: '1991 年成立于巴林的 AAOIFI 主要职责是什么？',
        options: {
          a: '为全球伊斯兰金融机构制定教法、会计、审计与治理标准',
          b: '为所有国家统一铸造金币',
          c: '充当全球最高刑事法院',
        },
        explanation: 'AAOIFI 致力于在国际层面统一伊斯兰金融的合同准则与财务报告标准。',
      },
    },
  },

  'm5-1-umar-ii-and-the-treasury': {
    title: '欧麦尔二世与国库财政改革（717–720 年）',
    oneLine:
      '历史编年史记载，倭马亚哈里发欧麦尔·本·阿卜杜勒-阿齐兹收回权贵侵占资产、取消对新皈依者的非法征税，并将地方天课结余用于代人还债、助婚与赎俘。',
    steps: {
      s1: {
        title: '717 年：将侵占资产归还公共国库',
        explain:
          '欧麦尔二世（717–720 年在位）即位伊始便撤销赐予倭马亚贵族的采邑与俸禄，把财产归还原主或 {{bayt-al-mal}}。',
        ruleCard: {
          gloss: '重塑公共国库廉政秩序',
          ruling: '古典史籍普遍赞誉欧麦尔二世刹住权贵任意搜刮之风。',
        },
      },
      s2: {
        title: '718 年：取消向新皈依者继续征收 Jizya 与集市杂税 Mukus',
        explain:
          '史料记述欧麦尔二世停止向非阿拉伯裔新穆斯林继续征收 {{jizya}}，废除法外集市税 {{mukus}}，并禁止总督私自经商牟利。',
      },
      s3: {
        title: '719 年：各省据报出现天课结余',
        explain:
          '伊本·阿卜杜勒-哈克姆与伊本·萨阿德等早期史家记载，北非与伊拉克官员上书称当地 {{zakat}} 资金已超过眼前赤贫救济需求。',
        dynamicNote: (i) => {
          const yr = Number(i.year ?? 719);
          const caveats = i.viewPerspective === 'caveats';
          if (caveats) {
            return `史学审慎提示（${yr} 年）：现代历史学家指出相关记载属于道德垂范式叙事，并非现代普查统计；720 年继任者耶齐德二世迅速恢复了多项旧税。`;
          }
          const byYear: Record<number, string> = {
            717: '717 年：登基初政——收回贵族庄园入国库，大幅削减宫廷排场开支。',
            718: '718 年：废止法外杂税 Mukus；豁免新皈依者 Jizya；叫停耗资巨大的对外征战。',
            719: '719 年：北非与伊拉克报称天课盈余；资金转向帮扶负债者与青年成婚。',
            720: '720 年：拨款赎买释放俘虏；晚近流传记载曾派人在山头撒谷喂鸟（史学视作道德典故）。',
          };
          return byYear[yr] ?? byYear[719];
        },
      },
      s4: {
        title: '719–720 年：清偿债务、助婚与赎放战俘',
        explain:
          '编年史称欧麦尔二世下令替诚实无力偿还的债务人还债、资助贫寒青年完成 {{nikah}} 婚事并赎买释放俘虏——这些皆属法定的 {{zakat}} 使用渠道。',
      },
      s5: {
        title: '山顶撒谷喂鸟的传闻（典故辨析）',
        explain:
          '民间广传欧麦尔二世令人在山巅撒谷以免飞鸟饥饿。严肃历史学家通常将其视作体现仁政理想的道德故事，而非严谨财政账目。',
        dynamicNote: (i) =>
          i.viewPerspective === 'caveats'
            ? '批判视角：欧麦尔二世仅执政约两年半即于 720 年去世，继任者很快重启 Mukus 税收，后世亦发生过饥荒。'
            : '编年史视角：拖动年份滑块（717–720），观察财政整顿与社会救济之间的衔接过程。',
      },
    },
    interaction: {
      year: { label: '执政时间轴' },
      viewPerspective: {
        label: '史学视角',
        options: { reforms: '编年史改革记述', caveats: '史料批判与局限' },
      },
    },
    schoolsDiffer: [
      {
        topic: '欧麦尔二世的再分配模式能否直接复制到当代经济体？',
        positions: [
          { school: '古典取向的伊斯兰经济史学者', view: '强调反腐清廉、废除累退杂税（{{mukus}}）及积极统筹 {{zakat}} 具有普遍借鉴原则。' },
          { school: '现代经济史学家', view: '指出这些记述出自前工业农耕帝国的颂圣文风，且 720 年后改革迅速回潮，不可脱离制度条件照搬。' },
        ],
      },
    ],
    classicalVsModern:
      '欧麦尔二世治理的是没有央行与议会预算的前现代农业帝国，依赖哈里发直接政令推行改革，因此在他逝世后不久即被废止。',
    verify: {
      'umar-estates': '史籍记述欧麦尔二世自减私人俸禄的具体数字（常引从约 40,000 第纳尔降至约 200）。',
      'convert-tax': '豁免马瓦里（Mawali）新皈依者 Jizya 政令在各省的执行情况与阻力。',
      'chronicle-surplus': '伊本·阿卜杜勒-哈克姆与阿布·欧拜德著作中有关盈余地点的精确措辞（巴士拉 vs 北非）。',
      'grain-anecdote': '“山头撒谷喂鸟”传说的传述谱系与成文年代考证。',
    },
    quiz: {
      q1: {
        prompt: '历史学者如何看待“欧麦尔二世令人在山头撒谷喂鸟”这一记述？',
        options: {
          a: '视作著名的道德仁政典故，而非经过审计的经济统计数据',
          b: '视作现代中央银行农业统计报表',
          c: '视作 Murabaha 贸易条款',
        },
        explanation: '严谨史学将有文献佐证的税制法令与后世教化性传闻区分开来。',
      },
      q2: {
        prompt: '欧麦尔二世废除了针对非阿拉伯裔新穆斯林（Mawali）的哪项不公征税？',
        options: {
          a: '废除在他们皈依伊斯兰后仍继续征收的 Jizya 人头税',
          b: '免除商人开具收据',
          c: '要求每月征收两次天课',
        },
        explanation: '当时多位省长仍对新皈依者继续收费，欧麦尔二世下令恢复赋税平等。',
      },
      q3: {
        prompt: '据史籍记载，当地方救济直接贫困后仍有天课结余时，欧麦尔二世指示用于何处？',
        options: {
          a: '代还债务、资助婚姻以及赎放俘虏',
          b: '在大马士革修建奢华行宫',
          c: '按年利率 15% 对外放贷',
        },
        explanation: '助人解债与赎放奴俘均明确位列法定天课八类用途之中。',
      },
    },
  },

  'm5-2-golden-age-trade-routes': {
    title: '黄金时代商路与跨区域信用工具',
    oneLine:
      '8 至 13 世纪期间，穆斯林及多元宗教商业网络借助书面支付指令（Sakk、Suftaja）、合伙契约与 Waqf 基础设施，把贸易版图从西班牙延伸至中国。',
    steps: {
      s1: {
        title: '无需长途押运沉重金银的贸易',
        explain:
          '跨越戈壁与远海携带金第纳尔与银迪拉姆极易遭遇劫掠或沉船。商人们依托钱庄兑换商（{{sarraf}}）与书面支付凭证结算。',
        ruleCard: {
          gloss: '书面支付指令与异地汇票',
          ruling: '只要手续费对应真实运送或兑换成本、不含隐性借贷利息即属合法。',
        },
      },
      s2: {
        title: 'Sakk（现代“支票 Cheque”一词的词源）',
        explain:
          '{{sakk}}（复数：{{sukuk}}）是凭票见付的书面指令。11 世纪波斯旅人纳西尔·胡斯劳曾记述巴士拉商人如何普遍用纸质票据而非沉重金属货币结账。',
      },
      s3: {
        title: 'Suftaja（跨城市异地汇兑票据）',
        explain:
          '凭借 {{suftaja}}，商人可在一座城市（如开罗）存入资金，并在另一座城市（如巴格达或科尔多瓦）凭票按约取款，只需支付汇兑手续费。',
        dynamicNote: (i) => {
          const hub = String(i.hub ?? 'baghdad');
          const layer = String(i.layer ?? 'instruments');
          if (layer === 'debates') {
            return '制度影响之辩：历史学者常对比伊斯兰 Qirad/Suftaja 与欧洲 Commenda 及汇票制度——探讨究竟是跨文化借鉴还是各自独立演化。';
          }
          if (layer === 'institutions') {
            const instMap: Record<string, string> = {
              cordoba: '科尔多瓦与非斯：卡鲁因大学（公元 859 年创立）及由 Waqf 供养的医院、公共浴室与图书馆。',
              cairo: '开罗：爱资哈尔（公元 970 年创立）、Bimaristan 免费医院及卡迪/冤情（Mazalim）法庭。',
              baghdad: '巴格达与巴士拉：智慧宫（Bayt al-Hikma）、复式税账（Jarida）与 Sarraf 钱庄柜台。',
              east: '撒马尔罕与丝绸之路：Waqf 基金修建的商旅驿站（Khan）为过往商队提供免费食宿与安保。',
            };
            return instMap[hub] ?? instMap.baghdad;
          }
          const instrmMap: Record<string, string> = {
            cordoba: '科尔多瓦 / 马格里布枢纽：以 Qirad/Mudarabah 海洋合伙连接安达卢斯纺织品、橄榄油与埃及市场。',
            cairo: '开罗枢纽：开罗藏经库文献（10–13 世纪）记录了犹太与穆斯林商人共同使用 Suftaja 与跨海合伙。',
            baghdad: '巴格达 / 巴士拉枢纽：10–11 世纪文献充分证实了 Sarraf 兑换业与 Sakk 票据结算。',
            east: '撒马尔罕 / 广州走廊：陆路驼队与印度洋帆船载运丝绸、瓷器与异地信用票据。',
          };
          return instrmMap[hub] ?? instrmMap.baghdad;
        },
      },
      s4: {
        title: '开罗藏经库（Geniza）中的跨宗教商业网络',
        explain:
          '开罗犹太会堂藏经库文书生动展现了犹太人、穆斯林与基督徒商人如何横跨地中海，通过联合 {{mudarabah}}、信用票据与商业法庭紧密协作。',
      },
      s5: {
        title: 'Waqf 资助的高校与沿途驿站',
        explain:
          '切换至“Waqf 与机构”图层：{{waqf}} 基金常年维持沿途商站、桥梁、医院以及卡鲁因（859）和爱资哈尔（970）等高等学府。',
      },
      s6: {
        title: '为何中世纪之后经济增速出现分流',
        explain:
          '史学界探讨 13–17 世纪以后分流的多重因素：1258 年蒙古西征破坏、1498 年后大西洋新航路兴起，以及 {{waqf}} 章程僵化和“合伙人去世即解体”机制对大型永续企业的限制。',
      },
    },
    interaction: {
      hub: {
        label: '选择贸易枢纽',
        options: {
          cordoba: '科尔多瓦与非斯',
          cairo: '开罗（Geniza）',
          baghdad: '巴格达与巴士拉',
          east: '撒马尔罕 → 东方',
        },
      },
      layer: {
        label: '地图信息图层',
        options: {
          instruments: '信用金融工具',
          institutions: 'Waqf 与机构',
          debates: '历史学术争议',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: '当免除运输风险使债权人获益时，Suftaja 是否合法',
        positions: [
          { school: '罕百里派（伊本·泰米叶）与部分马立克派', view: '只要双方均受益于路途安全且无隐含利息，即许可使用 {{suftaja}}。' },
          { school: '早期沙菲仪派与哈乃斐派谨慎态度', view: '担忧纯粹借贷省去押运风险可能构成变相利息，更倾向将其定性为专门的外汇兑换服务。' },
        ],
      },
    ],
    classicalVsModern:
      '黄金时代商网依靠个人信誉、Sakk/Suftaja 票据及宗教法庭运转，尚无现代永续股份有限责任公司；现代各国此后在发展伊斯兰金融的同时也普遍引入现代公司法。',
    verify: {
      'sakk-sources': '9–11 世纪文献关于伊拉克至东亚之间 Sakk/Sukuk 结算的原始记载（包括纳西尔·胡斯劳游记）。',
      'suftaja-debate': '古典各派在“附带好处贷款”与“货币兑换服务”之间界定 Suftaja 的细则差异。',
      'geniza-records': 'S.D. Goitein 与 Jessica Goldberg 研究整理的开罗 Geniza 商业文书（10–13 世纪）。',
      'waqf-dates': '卡鲁因大学（859）与爱资哈尔（970）的创设年份及早期信托性质。',
      'divergence-theories': '关于 Qirad/Suftaja 对欧洲影响及 1500 年后经济大分流原因的史学讨论。',
    },
    quiz: {
      q1: {
        prompt: 'Suftaja 历史上如何帮助长途跨国商人？',
        options: {
          a: '允许在一座城市存钱而在另一座城市取款，无需携带沉重金银',
          b: '保证黄金储备享有 20% 复利',
          c: '免除货物的一切质量查验',
        },
        explanation: 'Suftaja 作为跨城汇兑指令大大降低了旅途被劫风险。',
      },
      q2: {
        prompt: '黄金时代的商业文书与现代银行之间存在哪项语言学渊源？',
        options: {
          a: '阿拉伯语 Sakk（书面付款指令）普遍被视为英语“Cheque（支票）”的词源',
          b: 'Mortgage（抵押）一词源自 Mudarabah',
          c: 'Inflation（通胀）一词源自 Waqf',
        },
        explanation: 'Sakk 随中世纪地中海贸易进入欧洲商法词汇并演变为支票一词。',
      },
      q3: {
        prompt: '经济学家铁木尔·库兰等指出，哪项制度因素可能制约了古典晚期大型永续企业的壮大？',
        options: {
          a: '传统合伙在一名合伙人去世后即告解散，且 Waqf 章程较难重新调配资本',
          b: '伊斯兰法禁止书写商业合同与账本',
          c: '商人拥有私有财产属于非法',
        },
        explanation: '尽管私有产权受充分保护，身故即自动解散合伙的规则不利于跨代巨型法人公司积累。',
      },
    },
  },

  'm5-3-the-muhtasib': {
    title: '市场监督官（Muhtasib）：古典市场监管',
    oneLine:
      '依据 Hisba 制度，Muhtasib 主动巡查集市核验秤具、制止囤积居奇与食品掺假，并与卡迪法庭分工维护公共安全。',
    steps: {
      s1: {
        title: '主动巡市执法 vs 坐堂待诉审判',
        explain:
          '{{qadi}}（法官）原则上遵循不告不理、等待原告起诉；而 {{muhtasib}} 执行 {{hisba}} 职权，主动巡逻市场查处欺诈、安全隐患与垄断哄抬。',
        ruleCard: {
          gloss: '集市稽查官与公共秩序守护者',
          ruling: '集计量检定、食品卫生安全与反垄断执法于一体的古典行政职位。',
        },
      },
      s2: {
        title: '标准官印砝码与瑕疵强制披露',
        explain:
          '{{hisba}} 手册要求商贩使用带官印的铁制或黄铜砝码——严禁用易磨损的石块——并强制卖家如实披露隐蔽缺陷。',
      },
      s3: {
        title: '囤积居奇（Ihtikar）与紧急限价',
        explain:
          '古典法学家尊崇自由竞争定价，但严禁灾荒时期恶意囤积必需品（{{ihtikar}}）。伊本·泰米叶等学者还允许 {{muhtasib}} 在卡特尔垄断时实施公道限价。',
        dynamicNote: (i) => {
          const comp = String(i.complaint ?? 'short-weight');
          const forum = String(i.forum ?? 'muhtasib');
          const details: Record<string, { m: string; q: string }> = {
            'short-weight': {
              m: '短斤少两秤具：Muhtasib 现场用标准黄铜砝码核对，当场没收伪秤并责令退赔。',
              q: '卡迪法庭：审理需要传唤正式证人取证的争议民事赔偿案。',
            },
            hoarding: {
              m: '恶意囤粮（Ihtikar）：饥荒紧缺时，Muhtasib 强制令其按公允市价售出存粮，只返还合理成本利润。',
              q: '卡迪法庭：裁断商人之间复杂的产权归属或违约纠纷。',
            },
            adulteration: {
              m: '牛奶掺水 / 假药掺杂：突击抽检，销毁掺假货品，并对累犯禁止继续营业。',
              q: '卡迪法庭：受理买方因有毒伪劣商品受伤提起的正式人身赔偿诉讼。',
            },
            'unsafe-building': {
              m: '危墙摇摇欲坠 / 堵塞街巷：Muhtasib 立即下令加固拆除或清理公共道路隐患。',
              q: '卡迪法庭：判决邻里地产疆界争端与倒塌事故的民事赔偿责任。',
            },
          };
          const entry = details[comp] ?? details['short-weight'];
          return forum === 'qadi' ? entry.q : entry.m;
        },
      },
      s4: {
        title: '食品卫生与街道市政安全',
        explain:
          '测试下方投诉案例：{{hisba}} 规范覆盖面包师卫生、药剂师资质考核、熟食防尘遮盖以及临街危墙修缮。',
      },
      s5: {
        title: 'Muhtasib 的职权边界与卡迪、冤情法庭（Mazalim）',
        explain:
          '{{muhtasib}} 仅处理事实确凿无争议的现行违法——既无权审理疑难诉讼，也不能弹劾省长高官。事实争议归 {{qadi}}，控告官吏滥权则上诉至 {{mazalim}} 法庭。',
        dynamicNote: (i) =>
          i.forum === 'qadi'
            ? '当前选择卡迪法庭：实行正式诉讼程序，由原告举证、被告发誓；古典教法明令禁止刑讯逼供。'
            : '当前选择 Muhtasib：对事实清楚的市场欺诈与街巷安全隐患迅速实施主动纠正。',
      },
    },
    interaction: {
      complaint: {
        label: '市场投诉情景',
        options: {
          'short-weight': '短斤少两作弊秤',
          hoarding: '囤积粮食（Ihtikar）',
          adulteration: '食品掺假',
          'unsafe-building': '临街危险悬墙',
        },
      },
      forum: {
        label: '管辖裁决机构',
        options: { muhtasib: 'Muhtasib（Hisba 市场稽查）', qadi: '卡迪法庭（正式审判）' },
      },
    },
    schoolsDiffer: [
      {
        topic: '官府何时有权干预并设定最高限价（Tas’ir）',
        positions: [
          { school: '沙菲仪派与早期多数派', view: '在市场正常竞争供给时反对官方限价，援引先知在麦地那拒绝人为规定粮价的先例。' },
          { school: '罕百里派（伊本·泰米叶 / 伊本·盖伊姆）与马立克派衡平观', view: '当面对垄断合谋或人为断供时，允许乃至要求 {{muhtasib}} 制定公允最高限价。' },
        ],
      },
    ],
    classicalVsModern:
      'Muhtasib 昔日身兼多职，对应现代分散在食药监局、计量检定局、反垄断执法局及消保部门的职能；现代国家将其分设由专门法定机构履行。',
    verify: {
      'hisba-manuals': '中世纪经典指南（如谢扎里、伊本·乌胡瓦、马瓦尔迪著作）中对各行各业的具体稽查细则。',
      'tasir-debate': '哈乃斐、马立克、沙菲仪与罕百里四派对非常时期政府限价（Tas’ir）的细微学理分歧。',
    },
    quiz: {
      q1: {
        prompt: 'Muhtasib 的职权与 Qadi（法官）相比有何主要区别？',
        options: {
          a: 'Muhtasib 主动巡市查处明显市场违法；Qadi 则审理存在争议的正式诉讼',
          b: 'Muhtasib 只负责签署国际战争条约',
          c: 'Qadi 每天清晨亲自在摊位称量面包',
        },
        explanation: 'Hisba 负责显性违法的预防性巡查，Qadi 负责裁决争讼案件。',
      },
      q2: {
        prompt: '古典商法中的“Ihtikar”指什么行为？',
        options: {
          a: '在短缺时期恶意囤积基本生活必需品以人为抬高物价',
          b: '为标准黄铜砝码盖上官方印章',
          c: '为远程贸易起草书面契约',
        },
        explanation: 'Ihtikar（投机性囤积紧缺必需品）历来受到禁止并可被强制平价出售。',
      },
      q3: {
        prompt: '当民众遭遇总督或税吏欺压滥权时，通常向哪个机构申诉？',
        options: { a: '冤情法庭（Mazalim Courts）', b: '当地香料行会', c: '私人保险交易所' },
        explanation: 'Mazalim 法庭专门受理并纠正国家公职人员的行政越权与不公。',
      },
    },
  },

  'm6-1-seven-domain-board': {
    title: '七大国家制度领域对比全景板',
    oneLine:
      '将古典沙里亚法学与现代大陆法系、英美普通法置于七个国家治理领域中并排比较，可见结构差异鲜明——而历史上从未存在过一部放之四海而皆准的“沙里亚法典”。',
    steps: {
      s1: {
        title: '世界上并不存在单一通用的“沙里亚法典”',
        explain:
          '历史上 {{sharia}} 并非议会颁布的一部成文宪法。独立法学家各抒己见形成 {{fiqh}}，直到近代才出现局部成文化汇编（如 1877 年奥斯曼 {{majalla}}、奥朗则布《法塔瓦·阿兰吉尔》或 {{aaoifi}} 标准）。',
        ruleCard: {
          gloss: '在法律界限内的政务治理',
          ruling: '古典理论在文本底线与务实行政之间取得平衡；全球并无单一通用法典。',
        },
      },
      s2: {
        title: '第 1 与第 2 室：宪政主权与法律方法论',
        explain:
          '古典学说（如马瓦尔迪）将合法性寄托于效忠契约（{{bayah}}）以及学者依托 {{usul-al-fiqh}} 与 {{maqasid}} 推演出的法律。现代国家则把主权置于成文宪法、议会与最高法院。',
        dynamicNote: (i) => {
          const d = String(i.domain ?? 'constitution');
          const side = String(i.side ?? 'both');
          const table: Record<string, { sharia: string; modern: string }> = {
            constitution: {
              sharia: '古典沙里亚：执政者受学者法约束；附条件效忠（Bay‘ah）；行政法令须符合 Siyasah Shar‘iyyah。',
              modern: '现代国家：成文宪法、民选议会以及最高法院合宪性审查。',
            },
            methodology: {
              sharia: '古典沙里亚：《古兰经》、圣行、Ijma、Qiyas 以及 Qawa‘id 法谚（如“困难带来便利”）。',
              modern: '现代国家：立法机关释法、成文法修订及判例法（普通法）或民法典体系。',
            },
            commercial: {
              sharia: '商事：排除 Riba、Gharar 与 Maysir 的契约；Mudarabah/Musharakah 合伙、Salam、Istisna’ 与 Waqf。',
              modern: '商事：成文法契约自由、公司法人独立人格、有限责任制度与生息商业信贷。',
            },
            criminal: {
              sharia: '刑事：Hudud（举证严苛，逢疑 Shubhah 即免）、Qisas/Diyya（被害方家属可选择赔偿、宽恕或对等惩罚）、Ta‘zir。',
              modern: '刑事：国家公诉机关提起公诉；法官或陪审团审理；以监禁作为核心主刑。',
            },
            family: {
              sharia: '家庭：契约婚姻（Nikah）、妻子专属聘礼 Mahr、夫妻分别财产制、丈夫承担 Nafaqah 供养、固定继承份额（Mirath）。',
              modern: '家庭：婚内共同财产或衡平分割、法院裁定赡养费、较广泛的遗嘱自由。',
            },
            international: {
              sharia: '国际法（Siyar，如舍巴尼）：严守条约、使节外交豁免、战时保护非战斗人员。',
              modern: '国际法：《联合国宪章》、《日内瓦公约》、双边条约及国际司法法院。',
            },
            finance: {
              sharia: '金融：资产支持的共担风险机制，禁止纯债务买卖；受监管的伊斯兰银行（AAOIFI/IFSB）。',
              modern: '金融：信用法币、部分准备金银行、央行基准利率、传统债券与衍生品市场。',
            },
          };
          const row = table[d] ?? table.constitution;
          if (side === 'sharia') return row.sharia;
          if (side === 'modern') return row.modern;
          return `${row.sharia} | ${row.modern}`;
        },
      },
      s3: {
        title: '第 3 与第 7 室：商业、企业组织与金融',
        explain:
          '古典 {{fiqh}} 禁止 {{riba}} 与 {{gharar}}，依托自然人合伙与 {{waqf}} 而非永续有限责任股份公司；现代经济则依托法币信用与公司法人制度。',
      },
      s4: {
        title: '第 4 室：刑事分类与极高的举证门槛',
        explain:
          '古典刑法区分 {{hudud}}（严苛固定刑，但一遇任何法律或事实疑点 {{shubhah}} 即中止）、{{qisas}}/{{diyya}}（被害人亲属可主张赔款、宽恕或对等）及 {{tazir}}（酌定惩戒）。如今多数国家不实施古典 Hudud 刑罚。',
      },
      s5: {
        title: '第 5 室：家庭契约与夫妻分别财产制',
        explain:
          '古典教法将 {{nikah}} 视为保留各自财产权的民事契约，同时规定丈夫须支付 {{mahr}} 并承担 {{nafaqah}}，遗产则依 {{mirath}} 固定分数分配；世俗法典更常见夫妻共有财产与自由立遗嘱。',
      },
      s6: {
        title: '第 6 室：国际法（Siyar）与诉讼程序',
        explain:
          '古典 {{siyar}}（8 世纪舍巴尼）系统规范条约、使者豁免与平民保护；{{qadi}} 法庭实行原告举证、被告起誓，排斥刑讯口供且不设陪审团。',
      },
      s7: {
        title: '在两套体制下模拟审理同一案件',
        explain:
          '点击下方预设案件（合同纠纷、盗窃指控或遗产分配），对比古典 {{fiqh}} 与现代世俗法庭的审理路径。',
        dynamicNote: (i) => {
          const preset = String(i.casePreset ?? 'contract-dispute');
          const cases: Record<string, string> = {
            'contract-dispute': '合同纠纷：古典卡迪审查自由合意、标的与价格是否清晰（无 Gharar/Riba）、原告证词与被告誓言；现代法院审查要约承诺成立与违约损害赔偿。',
            'theft-case': '盗窃指控：古典法须满足最低金额、妥善保管且毫无任何疑点方适用 Hadd（若因贫困或急需则属 Shubhah，改处 Ta‘zir 或返还）；现代刑法一概按国家公诉罪名起诉。',
            'inheritance-case': '遗产案：Fara’id 按固定分数分配净遗产的三分之二以上（给非继承人的 Wasiyyah ≤ 1/3）；现代民法/普通法则主要遵从书面遗嘱并兼顾特留份限制。',
          };
          return cases[preset] ?? cases['contract-dispute'];
        },
      },
    },
    interaction: {
      domain: {
        label: '选择治理领域',
        options: {
          constitution: '1. 宪政与国家治理',
          methodology: '2. 法律方法论与法谚',
          commercial: '3. 商事与契约',
          criminal: '4. 刑事与诉讼程序',
          family: '5. 家庭与继承',
          international: '6. 国际法（Siyar）',
          finance: '7. 金融与货币',
        },
      },
      side: {
        label: '对比墙视角',
        options: {
          both: '左右并排对照',
          sharia: '古典沙里亚',
          modern: '现代民法 / 普通法',
        },
      },
      casePreset: {
        label: '模拟案例测试',
        options: {
          'contract-dispute': '案例：合同违约纠纷',
          'theft-case': '案例：盗窃罪指控',
          'inheritance-case': '案例：遗产分割案件',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: '执政者行政立法权的范围（Siyasah Shar‘iyyah）',
        positions: [
          { school: '马瓦尔迪与古典宪政派', view: '坚持独立学者的教义主导地位，君主须借 {{bayah}} 与 {{mazalim}} 在启示法度边界内施政。' },
          { school: '伊本·泰米叶与伊本·盖伊姆（务实 Siyasah）', view: '当确有充分公共利益（{{maslahah}}）依据时，赋予行政管理、证据采信与 {{tazir}} 更大灵活裁量空间。' },
          { school: '现代成文化民族国家', view: '将立法权集中于议会或王室法令，把部分 {{fiqh}} 规则转化为统一的国家制定法。' },
        ],
      },
    ],
    classicalVsModern:
      '最根本的结构转折在于制度载体：古典时期独立学者在议会之外产出教法学说；现代无论世俗还是标榜沙里亚的国家，均由中央国家机器垄断法典编纂、警务与监狱。',
    verify: {
      'no-universal-code': '历史上各局部法典的适用范围与年份（1877 年 Majalla、17 世纪 Fatawa Alamgiri、1991 年起 AAOIFI、2022–2023 年沙特新法典）。',
      'majalla-articles': '奥斯曼《马杰莱》法典的确切条款总数（学界通常引为 1,851 条）。',
      'hudud-variation': '当代各穆斯林为主国家对古典 Hudud 刑罚实际适用与不适用的具体情况。',
      'diyya-reference': '古典 Diyya 赔偿基准（如 100 头骆驼）及现代各国法定折算标准。',
    },
    quiz: {
      q1: {
        prompt: '是否存在一部通行所有穆斯林国家的单一“全球沙里亚法典”？',
        options: {
          a: '不存在——历史上沙里亚作为多元法学传统运行，仅有部分或国别性的成文化法典',
          b: '存在——自公元 700 年起所有国家共用同一部议会法典',
          c: '存在——AAOIFI 制定全世界的刑事法典',
        },
        explanation: '仅存在奥斯曼 Majalla（1877）等局部法典和各不相同的现代国别法律，并无统一全球法典。',
      },
      q2: {
        prompt: '在古典伊斯兰刑法中，Shubhah（法律或事实疑点）起什么作用？',
        options: {
          a: '任何合理疑点都会中止适用固定重刑 Hudud',
          b: '疑点会自动将监禁刑期翻倍',
          c: '疑点会把遗产自动转归国库',
        },
        explanation: '古典司法格言要求法官一旦发现任何疑点即须排除 Hudud 刑罚的适用。',
      },
      q3: {
        prompt: '古典法律对杀人伤害案件（Qisas/Diyya）的处理与现代世俗刑法有何主要不同？',
        options: {
          a: '很大程度上视作被害人家属享有的私法权利（可选择赔偿、宽恕或对等追究），而不仅是国家单方公诉',
          b: '完全依赖 12 名普通公民组成的陪审团',
          c: '严禁任何经济赔偿和解',
        },
        explanation: 'Qisas 与 Diyya 赋予被害人继承人在宽恕、收受赔款或追诉上的核心决定权。',
      },
    },
  },

  'm6-2-country-lens': {
    title: '国别透视镜：现代国家如何混合不同法系',
    oneLine:
      '当代国家并非全盘照搬古典沙里亚，而是把家庭法、金融商法与刑法分别安置在宗教成文化与世俗立法的不同坐标上。',
    steps: {
      s1: {
        title: '为何单一标签（“沙里亚国家” vs “世俗国家”）容易误导',
        explain:
          '笼统标签掩盖了按部门划分的现实。一个世俗国家可以成为全球 {{sukuk}} 中心；另一国则将欧洲式民法典与成文化的 {{fiqh}} 家庭法庭并用。',
        ruleCard: {
          gloss: '按法律领域分别调适的现代国家实践',
          ruling: '现代各国在家庭法、金融商法与刑法之间往往存在显著制度落差。',
        },
      },
      s2: {
        title: '双轨金融中心 vs 世俗商事法典',
        explain:
          '马来西亚、巴林、阿联酋和沙特允许伊斯兰银行与传统银行并行运营；而伦敦则在英国商法框架内建成了发达的 {{sukuk}} 国际枢纽。',
        dynamicNote: (i) => {
          const c = String(i.country ?? 'malaysia');
          const notes: Record<string, string> = {
            malaysia: '马来西亚：双轨制——联邦民商法与刑法源自普通法，同时各州设伊斯兰（Syariah）家庭法庭，国家银行设有全国统一教法咨询理事会。',
            'saudi-arabia': '沙特阿拉伯：以广义沙里亚为宪法框架，结合王室法令及 2022–2023 年《民事交易法》《个人身份法》新法典；拥有庞大双轨银行业。',
            egypt: '埃及：民法与刑法借鉴法国法典传统，家庭与继承适用成文化穆斯林/基督徒个人身份法，并允许合规持牌伊斯兰银行。',
            turkey: '土耳其：自 1920 年代起全面采用世俗民法、家庭法与刑法，同时允许依法开展伊斯兰金融合约的“参与银行”运作。',
            'uk-finance': '英国：刑事、民事与家庭领域实行世俗普通法，同时在税务上给予 Sukuk 与伊斯兰按揭平等待遇并承认自愿宗教仲裁。',
          };
          return notes[c] ?? notes.malaysia;
        },
      },
      s3: {
        title: '个人身份（家庭）法最常得以保留',
        explain:
          '在埃及、约旦、摩洛哥、马来西亚、印度尼西亚等多国，商贸与刑事多效仿大陆法或普通法，而 {{nikah}}、离婚与 {{mirath}} 仍适用成文化宗教法规。',
      },
      s4: {
        title: '刑法领域呈现最大的跨国差异',
        explain:
          '绝大多数穆斯林为主国家适用世俗刑法典而非古典 {{hudud}} 或 {{qisas}}；仅少数国家将部分宗教刑事条款纳入成文刑法。',
      },
      s5: {
        title: '民族国家改变了法律的权威源头',
        explain:
          '对比五个国家切片可见：无论标榜世俗抑或参照沙里亚，现代国家均通过议会与部委编纂成文法——这与古典时期独立 {{madhhab}} 法学家的造法机制截然不同。',
      },
    },
    interaction: {
      country: {
        label: '国别切片档案',
        options: {
          malaysia: '马来西亚（双轨制）',
          'saudi-arabia': '沙特阿拉伯（沙里亚 + 新近成文法典）',
          egypt: '埃及（大陆民法 + 宗教身份法）',
          turkey: '土耳其（世俗体制 + 参与银行）',
          'uk-finance': '英国（世俗法 + 伊斯兰金融枢纽）',
        },
      },
      focusDomain: {
        label: '突出查看领域',
        options: {
          all: '全部 3 个领域',
          finance: '聚焦金融',
          family: '聚焦家庭',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: '如何协调伊斯兰金融与本国普通立法',
        positions: [
          { school: '中央法定统一模式（如马来西亚）', view: '在中央银行下设唯一的国家级教法咨询理事会，确保全国银行与法院执行统一教法口径。' },
          { school: '市场标准 / 各自设会模式（海湾国家与英国）', view: '依托 {{aaoifi}} 国际准则或各家银行自设教法委员会，在当地或英国商法合同框架下运行。' },
        ],
      },
    ],
    classicalVsModern:
      '前现代时期司法权威分散于独立学者群与国家 Mazalim/Siyasah 法庭之间；19–20 世纪民族国家兴起后，将法律全面收归各不相同的国别成文法典。',
    verify: {
      'uk-malaysia-hubs': '英国对伊斯兰金融的税收平权立法细节及马来西亚联邦/州 Syariah 管辖边界。',
      'personal-status-codes': '埃及、摩洛哥与沙特阿拉伯 2022–2024 年间个人身份法与民事法典的最近修订情况。',
      'criminal-classification': '马来西亚、沙特、埃及与土耳其各自伊斯兰刑事管辖与联邦刑法的精确界线。',
    },
    quiz: {
      q1: {
        prompt: '在埃及或马来西亚等混合法制国家中，哪一领域最常保留成文化宗教规则？',
        options: {
          a: '家庭与继承法（婚姻、离婚、Mirath）',
          b: '海关关税与民航国际条约',
          c: '道路交通法规',
        },
        explanation: '即使商法借鉴欧洲法系，个人身份与家庭事务仍大多保留宗教规范。',
      },
      q2: {
        prompt: '土耳其或英国等世俗国家如何对待伊斯兰金融？',
        options: {
          a: '维持世俗国家法律不变，同时在商事框架内合法准入参与银行或 Sukuk 产品',
          b: '用古典卡迪法庭取代现行刑事法院',
          c: '在法律上全面禁止发行 Sukuk',
        },
        explanation: '世俗商法体制可在不改变一般公法的前提下兼容合规伊斯兰金融合约。',
      },
      q3: {
        prompt: '现代参照沙里亚的国家与古典阿拔斯时代法制最关键的结构性差异是什么？',
        options: {
          a: '如今由中央国家与议会将其编纂为全国成文法典，而非由独立法学家群体主导解释',
          b: '现代国家废除了一切成文法律',
          c: '独立法学家如今负责投票表决所有国家财政预算',
        },
        explanation: '国家成文化把立法权威从分散的古典学者转移到了现代国家机关手中。',
      },
    },
  },
};
