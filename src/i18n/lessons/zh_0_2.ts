import type { LessonTranslation } from '../types';

export const ZH_LESSONS_0_2: Record<string, LessonTranslation> = {
  'm0-2-usul-al-fiqh': {
    title: '教法学原理（Usul al-Fiqh）：法学家如何推理论证',
    oneLine:
      '当遇到新问题时，法学家会将其依次放入分层审查通道：根本经典文本、学者共识、类比推理以及各学派各有侧重的辅助方法。',
    steps: {
      s1: {
        title: '一个新问题进入审查通道',
        explain:
          '社会不断产生新的契约与工具。法学家借助 {{usul-al-fiqh}}——一套结构化的法律推理方法论——来一致地分析前所未见的新情况。',
        ruleCard: {
          gloss: '伊斯兰法学的方法论与渊源体系',
          ruling: '提供有序规则，使学者能从文本渊源推导出具体法律裁决。',
        },
      },
      s2: {
        title: '第1步：查考《古兰经》',
        explain:
          '法学家首先查核 {{quran}} 中是否包含明确命令、禁止或一般原则——例如信守契约或禁止 {{riba}}。',
      },
      s3: {
        title: '第2步：查考先知圣行（Sunnah）',
        explain:
          '随后考察 {{sunnah}}（先知穆罕默德传述的言行实践），观察一般原则在具体情境中是如何落地的。',
      },
      s4: {
        title: '第3步：核对学者共识（Ijma）',
        explain:
          '若文本未直接裁定该具体情形，法学家会检索 {{ijma}}——历史上已形成并被认可具约束力的学者共识议题。',
      },
      s5: {
        title: '第4步：类比推理（Qiyas）',
        explain:
          '对于真正全新的情况，法学家运用 {{qiyas}}：识别既有规定背后的核心法理原因（‘illa），并将其类比延伸至新事物。',
        ruleCard: {
          gloss: '基于共同法理原因的类比推理',
          ruling: '逊尼派主流学派普遍采纳；什叶派贾法里学派赋予理性（‘aql）更大权重。',
        },
      },
      s6: {
        title: '各学派权重不同的辅助方法',
        explain:
          '当类比显得僵化或尚无明文时，各学派会运用 {{istihsan}}（衡平优选）、{{maslahah-mursalah}}（公共利益）、{{urf}}（商业惯例）或 {{sadd-al-dharai}}（堵塞流弊）。',
        dynamicNote: (i) => {
          const q = String(i.question ?? 'wallet');
          const school = String(i.school ?? 'hanafi');
          const qMap: Record<string, string> = {
            wallet: '测试问题：“法学家如何评估数字钱包？”——通常通过类比（Qiyas）比照货币保管/代理（Wakala）与商业惯例（‘Urf）加以分析。',
            company: '测试问题：“公司是否具有独立法人人格？”——古典合伙通常依附自然人；现代法学家借由公共利益（Maslahah），将有限责任与 Waqf 或 Bayt al-Mal 相类比。',
            mortgage: '测试问题：“先租后买住房融资如何审查？”——重点核查是否含利息（Riba）、过度不确定性（Gharar）、产权转移时点及是否变相借贷。',
          };
          const sMap: Record<string, string> = {
            hanafi: '哈乃斐派重点运用 Istihsan（衡平优选）与商业惯例（‘Urf）。',
            maliki: '马立克派重视 Maslahah Mursalah（公共利益）、堵塞流弊（Sadd al-Dhara’i’）与麦地那先贤实践。',
            shafii: '沙菲仪派严守《法学纲要》（al-Risala）的严谨类比（Qiyas）与明确文本依据。',
            hanbali: '罕百里派以传述文本为先，同时在不违禁的前提下承认广泛的契约自由与 Maslahah。',
          };
          return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
        },
      },
    },
    interaction: {
      question: {
        label: '测试问题',
        options: {
          wallet: '数字钱包属于货币吗？',
          company: '公司具有法人资格吗？',
          mortgage: '先租后买房贷如何审查？',
        },
      },
      school: {
        label: '学派视角',
        options: { hanafi: '哈乃斐派', maliki: '马立克派', shafii: '沙菲仪派', hanbali: '罕百里派' },
      },
    },
    schoolsDiffer: [
      {
        topic: '四大基本渊源之外的辅助工具',
        positions: [
          { school: '哈乃斐派', view: '注重 {{istihsan}}（在严苛类比与更公平结果之间择优）并高度重视商业惯例（{{urf}}）。' },
          { school: '马立克派', view: '突出 {{maslahah-mursalah}}（无明文反证的公益）、{{sadd-al-dharai}} 与 {{amal-ahl-al-madina}}。' },
          { school: '沙菲仪派', view: '拒斥主观性强的 Istihsan；坚持严格 {{qiyas}} 与 {{istishab}}（既有状态延续推定）。' },
          { school: '罕百里派', view: '文本优先，同时认定只要无明确禁令，当事人即可自由约定新条款。' },
        ],
      },
    ],
    classicalVsModern:
      '古典时期，法学家个体循此四步通道独立研判并发布教法意见（Fatwa）。如今，伊斯兰合作组织国际教法学会与 AAOIFI 等集体理事会汇聚法学家与经济学家，将该流程应用于现代金融与科技。',
    verify: {
      'school-tools': '同一学派内部学者对 Istihsan 与 Maslahah Mursalah 具体适用边界的细微差异。',
    },
    quiz: {
      q1: {
        prompt: '在古典逊尼派教法学原理中，四大根本渊源的基础顺序是什么？',
        options: {
          a: '类比 → 共识 → 圣行 → 古兰经',
          b: '古兰经 → 圣行 → 共识 → 类比',
          c: '惯例 → 国家立法 → 古兰经 → 类比',
        },
        explanation: '法学家先查《古兰经》，继而《圣行》，再看学者共识（Ijma），最后作类比推理（Qiyas）。',
      },
      q2: {
        prompt: '当严苛类比导致显失公平时，哪个方法尤其与哈乃斐派选择更公正裁决的做法相关？',
        options: { a: '衡平优选（Istihsan）', b: '支付凭证（Sakk）', c: '汇兑契约（Hawala）' },
        explanation: 'Istihsan（教法优选）允许在公正原则或更强证据要求下偏离表面类比。',
      },
      q3: {
        prompt: '“Maslahah Mursalah”指什么？',
        options: {
          a: '刑法中的固定刑罚',
          b: '特定文本既未明令要求也未明文禁止的公共利益',
          c: '一种农田灌溉租赁合同',
        },
        explanation: 'Maslahah Mursalah 指无专门明文规定但符合公共福祉的考量，马立克派尤为常用。',
      },
    },
  },

  'm0-3-maqasid': {
    title: '沙里亚宗旨（Maqasid al-Shariah）：五大核心目标',
    oneLine:
      '安萨里与沙提比等古典法学家指出，教法规范旨在分三个优先层级保护五项普遍人类根本利益。',
    steps: {
      s1: {
        title: '为何既看规则也看根本宗旨？',
        explain:
          '安萨里与随后的沙提比系统阐述了 {{maqasid}}（法律的更高宗旨），指出立法目的在于维护人类福祉、消除伤害。',
        ruleCard: {
          gloss: '法律的高层次根本目的',
          ruling: '一切正当法律规则皆服务于保护人类利益并预防损害。',
        },
      },
      s2: {
        title: '保护信仰（Din）与生命（Nafs）',
        explain:
          '核心内环保护良知信仰（Din）与人类生命（Nafs）——因此危急必需（{{daruriyyat}}）在生死关头可凌驾次要限制。',
      },
      s3: {
        title: '保护理智（Aql）',
        explain:
          '第三环守护人类理性与清醒判断（Aql），这既解释了为何禁止致醉物，也体现了鼓励求知与严格举证的精神。',
      },
      s4: {
        title: '保护家庭谱系（Nasl）与财产（Mal）',
        explain:
          '外环通过明确婚约保护家庭血脉（Nasl），并通过交易公平、{{zakat}} 及禁止盗窃与 {{riba}} 保护财产权（Mal）。',
        ruleCard: {
          gloss: '五大不可或缺的根本需要',
          ruling: '凡破坏此五项根本之一的举措，皆违背法律宗旨。',
        },
      },
      s5: {
        title: '三大优先层级与法学格言',
        explain:
          '法学家区分必需级（{{daruriyyat}}）、需要级（{{hajiyyat}}，减轻困难）与改善级（{{tahsiniyyat}}）。伊本·阿舒尔等现代学者还主张纳入正义与自由。',
        dynamicNote: (i) => {
          const tier = String(i.tier ?? 'daruriyyat');
          const map: Record<string, string> = {
            daruriyyat: '必需级（Daruriyyat）：生存底线规则——禁止杀人、保护基本财产、挽救生命。',
            hajiyyat: '需要级（Hajiyyat）：消除困难规则——如预付远期契约 Salam 或旅行减负规则。',
            tahsiniyyat: '改善级（Tahsiniyyat）：道德与礼仪——商誉礼貌、整洁市场、反对浪费。',
          };
          const itemLabels: Record<string, string> = {
            'ban-riba': '禁止利息（Riba）',
            'nikah-contract': '婚姻契约与亲子谱系',
            'ban-intoxicants': '保护清醒判断力',
            'emergency-food': '绝境求生豁免禁用食物',
          };
          const targetLabels: Record<string, string> = {
            nafs: '生命（Nafs）',
            aql: '理智（Aql）',
            nasl: '家庭（Nasl）',
            mal: '财产（Mal）',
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
              ? `${cardName}：与${tName}匹配！`
              : `${cardName}：已放入${tName}（主要对应${expName}）。`;
          });
          return `${map[tier] ?? map.daruriyyat}${feedback.length ? ' ' + feedback.join(' ') : ' 将规则卡片拖入对应圆环，检验其核心保护目标。'}`;
        },
      },
    },
    interaction: {
      tier: {
        label: '优先层级',
        options: { daruriyyat: '必需级', hajiyyat: '需要级', tahsiniyyat: '改善级' },
      },
      assign: {
        label: '将每项规则匹配到保护圆环',
        items: {
          'ban-riba': '禁止利息（Riba）',
          'nikah-contract': '婚姻与谱系',
          'ban-intoxicants': '保护心智清明',
          'emergency-food': '求生时食用禁忌食物',
        },
        targets: {
          nafs: '生命（Nafs）',
          aql: '理智（Aql）',
          nasl: '家庭（Nasl）',
          mal: '财产（Mal）',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: '在传统五项之外拓展 Maqasid',
        positions: [
          { school: '古典共识（安萨里 / 沙提比）', view: '围绕信仰、生命、理智、家庭、财产五项核心保护，按 {{daruriyyat}}、{{hajiyyat}}、{{tahsiniyyat}} 分层。' },
          { school: '当代宗旨学派思想家（如伊本·阿舒尔）', view: '主张在传统五项基础上明确纳入社会正义、人类尊严与自由。' },
        ],
      },
    ],
    classicalVsModern:
      '古典时期，Maqasid 与“损害须予消除”、“困难带来便利”等法学格言一起作为释法指南针；当代伊斯兰金融与生命伦理理事会常据其评估全新问题。',
    verify: {
      'modern-maqasid': '伊本·阿舒尔及当代 Maqasid 研究中关于正义与自由的具体分类细节。',
    },
    quiz: {
      q1: {
        prompt: '哪两位古典法学家最著名地系统阐述了五大 Maqasid？',
        options: { a: '安萨里（al-Ghazali）与沙提比（al-Shatibi）', b: '马格里齐与迪斯雷利', c: '伊本·白图泰与亚当·斯密' },
        explanation: '安萨里在《al-Mustasfa》及沙提比在《al-Muwafaqat》中体系化地总结了五大保护目标与三个层级。',
      },
      q2: {
        prompt: '以下哪一项不属于古典五大核心宗旨？',
        options: { a: '财产（Mal）', b: '理智（Aql）', c: '产业垄断' },
        explanation: '古典五大宗旨是信仰（Din）、生命（Nafs）、理智（Aql）、家庭（Nasl）和财产（Mal）。',
      },
      q3: {
        prompt: '依据“困难带来便利”格言，哪一层级允许在救命急迫下突破次要限制？',
        options: { a: '改善级（Tahsiniyyat）', b: '必需级（Daruriyyat）', c: '任意礼节' },
        explanation: '保全生命属于最高优先级的必需级（Daruriyyat），在生死危难时优先于常规细则。',
      },
    },
  },

  'm1-1-riba': {
    title: 'Riba（利息/暴利）：债务滚雪球 vs 风险共担',
    oneLine:
      '古典伊斯兰法禁止借贷中的固定利息（Riba），并将融资引向有真实资产支撑的贸易或风险共担的合伙模式。',
    steps: {
      s1: {
        title: 'Riba 是什么意思？',
        explain:
          '{{riba}} 字面意为“增长”或“额外附加”，指借贷合同中约定的保底回报，或同类基础货物不对等的现货交换。',
        ruleCard: {
          gloss: '债务附加增长或不对等易货盈余',
          ruling: '所有主要法学派古典共识均严格禁止。',
        },
      },
      s2: {
        title: '延期利息（Riba al-Nasi’ah）：为延长时间加价',
        explain:
          '{{riba-al-nasiah}} 指仅仅因为延长 {{qard}}（借贷）归还期限而收取额外费用。无论借款人成败，债务都单向增长。',
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const yrs = Number(i.years ?? 5);
          const rate = Number(i.rate ?? 10);
          const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
          return `复利债务藤蔓：${amt.toLocaleString()} 按 ${rate}% 年率借 ${yrs} 年后增至 ${owed.toLocaleString()}，无视项目实际盈亏。`;
        },
      },
      s3: {
        title: '超额交换（Riba al-Fadl）：同类商品不对等现货交易',
        explain:
          '{{riba-al-fadl}} 禁止同一种基础货物（古典列举金、银、小麦、大麦、椰枣、盐）作数量不对等的现货对换，以防变相隐性放贷。',
      },
      s4: {
        title: '法学家为何反对——以及常规经济学的观点',
        explain:
          '古典法学家认为货币是交换媒介，不应在不承担真实经营或产权风险的情况下钱生钱。常规经济学家则指出利息用于补偿时间偏好、机会成本与通胀。',
      },
      s5: {
        title: '替代方案：利润与亏损共担',
        explain:
          '教法不鼓励固定利息放贷，而是引导转向 {{mudarabah}}、{{musharakah}} 或实体资产买卖——让回报与真实经济产出挂钩。',
        ruleCard: {
          gloss: '正当收益伴随相应风险责任',
          ruling: '资本回报须与资产所有权或实际商业经营风险相连方为合法。',
        },
        dynamicNote: (i) => {
          const amt = Number(i.amount ?? 10000);
          const share = Number(i.profitShare ?? 60);
          const out = Number(i.outcome ?? 20);
          const pnl = Math.round((amt * out) / 100);
          if (pnl >= 0) {
            return `共享果园（结果 ${out}%）：总利润 ${pnl.toLocaleString()}。投资者分得 ${Math.round((pnl * share) / 100).toLocaleString()}（${share}%）；经营者分得 ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}。`;
          }
          return `共享果园（结果 ${out}%）：${Math.abs(pnl).toLocaleString()} 的财务亏损由资本承担；经营者损失其未获报酬的劳动。`;
        },
      },
      s6: {
        title: '现代关于银行利息的争论',
        explain:
          '伊斯兰合作组织教法学会等权威机构认定常规银行利息属于 {{riba}}。少数当代学者及部分历史宗教裁决（如埃及某些早期裁决）曾认为受监管的银行存款收益有所不同。',
      },
    },
    interaction: {
      amount: { label: '本金' },
      years: { label: '年数' },
      rate: { label: '利率' },
      profitShare: { label: '投资者分润比例' },
      outcome: { label: '项目盈亏表现' },
    },
    schoolsDiffer: [
      {
        topic: 'Riba al-Fadl 是否延伸至古典六种物品之外',
        positions: [
          { school: '哈乃斐派与罕百里派', view: '凡按重量/体积计量且属同一品类的商品均可类推适用该规则。' },
          { school: '马立克派与沙菲仪派', view: '将该类比专门限缩于货币（金银及法币）与主要可储粮食。' },
        ],
      },
      {
        topic: '现代银行存贷款利息',
        positions: [
          { school: '主流理事会（OIC 学会、AAOIFI）', view: '明确将生息银行贷款与定期存款视为 {{riba-al-nasiah}}。' },
          { school: '少数意见 / 部分历史机构裁决', view: '部分教法学家（如历史上埃及关于国家储蓄凭证的个别裁决）将受监管回报与前伊斯兰时期掠夺性高利贷相区分。' },
        ],
      },
    ],
    classicalVsModern:
      '古典法学家处理的是商品易货与金币（第纳尔）、银币（迪拉姆）借贷。当代学者围绕信用法币、通胀指数化与现代商业银行利率展开讨论，伊斯兰金融业总体建立在禁息原则之上。',
    verify: {
      'quran-riba-refs': '具体章句索引（通常援引《古兰经》2:275-280 与 3:130）及确切措辞。',
      'bank-interest-debate': '埃及机构就银行利息发布裁决的具体历史年表与适用范围。',
    },
    quiz: {
      q1: {
        prompt: 'Riba al-Nasi’ah 与 Riba al-Fadl 有何区别？',
        options: {
          a: 'Nasi’ah 是因延期还款而收取额外债务利息；Fadl 是同类基础物品的不对等现货交换',
          b: 'Nasi’ah 仅限黄金；Fadl 仅限纸币',
          c: '两者都指慈善捐款',
        },
        explanation: 'Nasi’ah 关乎债务时间加价，而 Fadl 针对同类商品即期交易的不均等。',
      },
      q2: {
        prompt: '若一家企业亏损 20%（非因疏忽），有息贷款与分润合伙有何不同？',
        options: {
          a: '两种情况下借款人都必须偿还本金加利息',
          b: '有息贷款仍需全额还本付息；分润合伙中财务亏损由出资资本承担',
          c: '分润合伙中经营者要向投资者缴纳罚金',
        },
        explanation: '借贷锁定固定还款，而合伙模式使盈亏直接对应真实经营结果。',
      },
      q3: {
        prompt: '国际主流伊斯兰法学机构如何界定常规银行利息？',
        options: {
          a: '一致批准为合法',
          b: '主流归类为被禁止的 Riba，但学界内部也存在少数不同观点',
          c: '强制每家银行收取 5% 利息',
        },
        explanation: 'OIC 学会与 AAOIFI 将其界定为 Riba，同时客观记录少数派讨论。',
      },
    },
  },

  'm1-2-gharar': {
    title: 'Gharar：契约中的过度不确定性',
    oneLine:
      '伊斯兰契约法认定因标的、价格或交付存在重大不确定性（Gharar）的商业协议无效，但允许日常交易中不可避免的轻微模糊。',
    steps: {
      s1: {
        title: 'Gharar 是什么意思？',
        explain:
          '{{gharar}} 指交易契约中的隐患、盲目或过度模糊——例如卖方甚至不知道标的是什么、是否存在或能否交货就达成买卖。',
        ruleCard: {
          gloss: '契约中过度的不确定性',
          ruling: '重大 Gharar 使有偿交换契约失效；轻微 Gharar 予以宽容。',
        },
      },
      s2: {
        title: '不确定性的三大来源',
        explain:
          '法学家在确认买卖前核查三点：标的是否清晰？价格是否明确？交付是否在卖方控制之下？',
      },
      s3: {
        title: '古典被禁止的典型案例',
        explain:
          '法学典籍将“尚在海里的鱼”、未说明规格的未来庄稼或“不透明封闭盒子里的未知物品”列为重大 {{gharar}}。',
        dynamicNote: (i) => {
          const c = String(i.contract ?? 'fish');
          const u = String(i.unknown ?? 'subject');
          const uLabels: Record<string, string> = {
            none: '无未知项',
            subject: '标的未知',
            price: '价格未知',
            delivery: '交付未知',
          };
          if (c === 'fish') return '买卖尚在海里的鱼：存在与交付皆未知 → 存在瑕疵（重大 Gharar）。';
          if (c === 'crop') return '买卖未种出的模糊庄稼 → 存在瑕疵（重大 Gharar）。';
          if (c === 'car') return `汽车买卖（${u === 'none' ? '规格完整 → 有效' : `${uLabels[u] ?? u} → 存在瑕疵`}）。`;
          if (c === 'rental') return '固定月租包含波动的水费使用 → 允许（不可避免的轻微 Gharar）。';
          return '标准 Salam 远期契约（品级、重量与交货日明确）→ 有效例外。';
        },
      },
      s4: {
        title: '轻微 Gharar 可被容忍',
        explain:
          '伊斯兰法保持务实：古典学者容忍不可避免的细微不确定性（Gharar Yasir），如租房时无需精确计量租客喝了多少滴水。',
        ruleCard: {
          gloss: '不可避免的轻微不确定性',
          ruling: '予以容忍，以便日常集市贸易与租赁得以顺利运转。',
        },
      },
      s5: {
        title: '合法远期契约：Salam 与 Istisna’',
        explain:
          '尚未收割或制造的物品可通过 {{salam}}（全额预付标准化农产品）或 {{istisna}}（定制制造工程）成交，因为精确规格消除了盲目不确定性。',
      },
    },
    interaction: {
      contract: {
        label: '契约示例',
        options: {
          fish: '海里未捕到的鱼',
          crop: '未界定规格的未来庄稼',
          car: '汽车买卖（可自定义测试）',
          rental: '房屋租赁 + 微量用水',
          salam: '明确规格的 Salam 预售',
        },
      },
      unknown: {
        label: '哪项元素未知？',
        options: { none: '全部明确', subject: '标的物', price: '价格', delivery: '交付' },
      },
    },
    schoolsDiffer: [
      {
        topic: '轻微 Gharar 与重大 Gharar 的划界严格度',
        positions: [
          { school: '马立克派', view: '在附带条款与无偿赠与（Hibah）中往往允许存在一定程度的轻微不确定性。' },
          { school: '沙菲仪派与罕百里派', view: '对有偿买卖订立时标的与价格的明确知晓提出更严苛的形式标准。' },
        ],
      },
    ],
    classicalVsModern:
      '古典文献分析市场中未出生的牲畜或未过秤的果园交易。现代学者将 Gharar 标准应用于金融衍生品、期权、商业保险及数字盲盒。',
    quiz: {
      q1: {
        prompt: '为避免买卖中出现过度 Gharar，哪三个要素必须清楚明确？',
        options: {
          a: '交易标的、成交价格与实际交付能力',
          b: '墨水颜色、星期几与买方年龄',
          c: '银行网点、税号与货币符号',
        },
        explanation: '法学家查核标的是否界定清晰、价格是否明确以及卖方能否实际交付。',
      },
      q2: {
        prompt: '伊斯兰法如何处理不可避免的细微不确定性（例如租房期间具体用水量）？',
        options: {
          a: '宣告一切租赁合同无效',
          b: '视为轻微 Gharar（Gharar Yasir）予以容忍',
          c: '把租金自动变为 Riba',
        },
        explanation: '轻微 Gharar 获得容忍，以免阻碍正常日常生活贸易。',
      },
      q3: {
        prompt: '为何 Salam 远期合同在作物尚未收获时仍属有效？',
        options: {
          a: '对品种、等级、数量与交付日的严密约定消除了过度不确定性',
          b: '因为远期合同不受任何契约规则限制',
          c: '因为价格在收割后再决定',
        },
        explanation: '签约全额付款结合严密标准化规格控制了不确定性风险。',
      },
    },
  },

  'm1-3-maysir': {
    title: 'Maysir：零和博弈 vs 创造价值',
    oneLine:
      '伊斯兰法禁止 Maysir——即一方纯靠运气赢取另一方输掉之财富、而不产生任何真实经济价值的零和赌博。',
    steps: {
      s1: {
        title: 'Maysir 是什么意思？',
        explain:
          '{{maysir}} 源自阿拉伯语中抽签赌博与不劳而获的词根，指财富完全凭借随机输赢在参与者间转移的赌局。',
        ruleCard: {
          gloss: '赌博或零和博弈游戏',
          ruling: '凡收益纯粹取决于偶然机会时，古典法学共识一致禁止。',
        },
      },
      s2: {
        title: '为何区分零和转移与商业冒险',
        explain:
          '在赌局中社会总财富从不增加——赢家所得正是输家所失。而在真实贸易或 {{mudarabah}} 中，风险伴随着有用商品或服务的创造。',
        dynamicNote: (i) => {
          const mode = String(i.mode ?? 'wager');
          const hasAsset = Boolean(i.realAsset);
          if (mode === 'venture' || hasAsset) {
            return '已关联实体项目 / 真实资产：总价值随劳动与商品流通而增长——从零和赌池转为价值创造链条。';
          }
          return '赌博模式：3 名参与者各出 100；1 人拿走 300，其余 2 人各亏损 100。社会净创造价值 = 0。';
        },
      },
      s3: {
        title: '如何把彩池转化为生产链',
        explain:
          '将资金与真实资产或服务结合——如运送小麦、制造货物或互助共济分摊损失（{{takaful}}）——整套经济结构便产生质变。',
        ruleCard: {
          gloss: '立足实体经济的交换',
          ruling: '只要与真实商品、服务或生产性事业相连接，商业风险即是允许的。',
        },
      },
      s4: {
        title: '纯投机 vs 商业对冲',
        explain:
          '任何商人都要面对价格波动风险。法学家严格区分“持有真实存货的经营风险”与“毫无交割意图、纯粹押注价差的金融对赌”。',
      },
      s5: {
        title: '当代争议案例',
        explain:
          '当代学者常依据 {{maysir}} 与 {{gharar}} 原则，对金融衍生品（期货、期权）、传统商业保险、彩票及游戏数字盲盒展开辩论。',
        ruleCard: {
          gloss: '当代金融衍生与风险合约',
          ruling: '争议颇多；主流机构排斥纯投机性衍生品，并以互助 Takaful 替代传统保险。',
        },
      },
    },
    interaction: {
      mode: {
        label: '资金结构',
        options: { wager: '零和赌局', venture: '实体生产事业' },
      },
      realAsset: { label: '关联真实资产 / 服务' },
    },
    schoolsDiffer: [
      {
        topic: '传统商业保险与现代金融衍生品',
        positions: [
          {
            school: '多数伊斯兰金融委员会（OIC 教法学会、AAOIFI）',
            view: '认定商业保险与纯现金结算衍生品含有 {{gharar}} 与 {{maysir}}，提倡改用 {{takaful}}。',
          },
          {
            school: '少数派法学家',
            view: '认为受监管的现代保险利用大数法则在全社会分散真实风险、服务公益（{{maslahah}}），不同于娱乐性赌博。',
          },
        ],
      },
    ],
    classicalVsModern:
      '古典关于 Maysir 的规则主要针对骰子、抽箭占卜等赌博方式。今天同样的分析框架被用于股票期权、大宗期货、加密资产投机与电子游戏随机抽奖盒。',
    verify: {
      'quran-maysir-refs': '关于 Maysir 的确切《古兰经》经文出处（通常援引 2:219 与 5:90-91）。',
      'modern-maysir-cases': '各国宗教裁决针对电子游戏盲盒及套期保值互换合约的不同立场。',
    },
    quiz: {
      q1: {
        prompt: '伊斯兰法学中 Maysir 的核心特征是什么？',
        options: {
          a: '一方纯凭运气以另一方的损失为代价获利，且不创造真实经济价值',
          b: '任何利润存在波动的商业活动',
          c: '基于真实交货商品的固定加价',
        },
        explanation: 'Maysir 是靠运气的零和输赢游戏，不同于生产性商业冒险。',
      },
      q2: {
        prompt: '多数伊斯兰金融委员会如何对待传统商业保险？',
        options: {
          a: '因涉及 Gharar/Maysir 而提出质疑并推广互助 Takaful，不过少数学者允许',
          b: '所有学者一致宣布为强制义务',
          c: '现代教法学从不讨论保险',
        },
        explanation: '学界尚有分歧：大型委员会偏重互助 Takaful，少数法学家认可规范保险。',
      },
      q3: {
        prompt: '是什么让公共资金池成为正当商业而非赌博？',
        options: {
          a: '颜色更鲜艳的骰子',
          b: '将资金绑定到真实商品、服务或互助合作保障',
          c: '对参与者隐瞒规则',
        },
        explanation: '植根实体经济或互助共济将其与零和赌博根本区分开来。',
      },
    },
  },

  'm1-4-contract-validity-gate': {
    title: '契约效力审查闸门',
    oneLine:
      '伊斯兰商法以广泛的契约自由为起点，通过四道闸门检验每项协议：无利息（Riba）、无过度不确定性（Gharar）、无零和赌博（Maysir）且双方合意合法。',
    steps: {
      s1: {
        title: '契约自由是默认原则',
        explain:
          '常见误解以为伊斯兰法只准许寥寥几种古代固定合同。事实上多数法学家主张“交易默认合法”，只要不触犯明确禁令即可。',
        ruleCard: {
          gloss: '民事交易默认合法原则',
          ruling: '只要避开核心禁令与不公，新型商业合同同样有效。',
        },
      },
      s2: {
        title: '第一关：无 Riba',
        explain:
          '第一道检查：合同是否包含借贷（{{qard}}）利息或逾期复利罚息？若有，第一盏指示灯立刻亮红。',
      },
      s3: {
        title: '第二关：无过度 Gharar',
        explain:
          '第二道检查：标的物、价格和交货条件是否足够明确？细微模糊可通过；重大含混则触发 {{gharar}} 警报。',
      },
      s4: {
        title: '第三关：无 Maysir',
        explain:
          '第三道检查：交易是否对应真实的货物/服务交换，还是只是一方赢取另一方损失的纯赌博（{{maysir}}）？',
      },
      s5: {
        title: '第四关：标的合法与双方自愿合意',
        explain:
          '最后一道检查：双方必须在无胁迫欺诈下自由同意，且标的物本身须合法（排除赃物或违禁品）。',
        dynamicNote: (i) => {
          const preset = String(i.preset ?? 'clean-sale');
          const notes: Record<string, string> = {
            'clean-sale': '预设方案：现货购买笔记本电脑——价格明确、货即刻交付、双方合意。顺利通过全部 4 道闸门！',
            'interest-loan': '预设方案：12% 利息现金贷款——在第一关被拦截（Riba）。',
            'mystery-box': '预设方案：密封盲盒——在第二关被拦截（过度 Gharar：标的未知）。',
            'lottery-ticket': '预设方案：现金抽奖券——在第三关（Maysir）与第二关（Gharar）被拦截。',
            'late-compound': '预设方案：赊销附加逾期复利违约金——在第一关被拦截（债务产生 Riba）。',
            'valid-salam': '预设方案：明确规格的小麦 Salam 预售——凭借严密规格与全额预付顺利通过全部 4 关！',
          };
          if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
            const fails = [
              i.hasRiba && 'Riba（利息）',
              i.hasGharar && 'Gharar（模糊）',
              i.hasMaysir && 'Maysir（赌博）',
              i.unlawful && '标的违法 / 胁迫',
            ].filter(Boolean);
            return `手动调整生效中——已拦截于：${fails.join('、')}。`;
          }
          return notes[preset] ?? notes['clean-sale'];
        },
      },
    },
    interaction: {
      preset: {
        label: '预设契约模板',
        options: {
          'clean-sale': '1. 现货电脑买卖（合法）',
          'interest-loan': '2. 12% 利率贷款（触发 Riba）',
          'mystery-box': '3. 密封未知盲盒（触发 Gharar）',
          'lottery-ticket': '4. 现金彩票（触发 Maysir）',
          'late-compound': '5. 赊账 + 复利滞纳金（Riba）',
          'valid-salam': '6. 明确规格 Salam 农产品（合法）',
        },
      },
      hasRiba: { label: '附加利息 / 逾期滞纳利息' },
      hasGharar: { label: '隐去商品具体规格' },
      hasMaysir: { label: '将收益变为纯随机中奖' },
      unlawful: { label: '存在胁迫 / 违禁标的' },
    },
    schoolsDiffer: [
      {
        topic: '附加特别条款时契约自由的宽严程度',
        positions: [
          { school: '罕百里派（如伊本·泰米叶）', view: '立场最为开放：当事人约定的一切附加条件均属有效，除非有明确经文禁止。' },
          { school: '扎希里派（历史上）', view: '最严格立场：仅允许经文中明确列举的特定附加条款。' },
          { school: '哈乃斐、马立克、沙菲仪派', view: '持折中立场，允许不违背合同本质且不引入 {{riba}}/{{gharar}} 的附加条款。' },
        ],
      },
    ],
    classicalVsModern:
      '古典卡迪（法官）法庭把存在严重瑕疵的合同判为自始无效（Batil），或移除瑕疵条款予以补正（Fasid，尤见于哈乃斐派）。现代伊斯兰银行借助教法委员会审核与 AAOIFI 规则自动执行这些闸门。',
    quiz: {
      q1: {
        prompt: '多数法学家认为商业契约的默认出发点是什么？',
        options: {
          a: '默认合法，除非触犯特定禁令（如 Riba 或过度 Gharar）',
          b: '凡公元 900 年前不存在的现代合约一律非法',
          c: '仅允许不用货币的以物易物',
        },
        explanation: '主流教法原则肯定广泛契约自由，只需规避利息、过度模糊、赌博与胁迫。',
      },
      q2: {
        prompt: '哪一道闸门会拦截“买下不透明封闭箱内未知物品”的交易？',
        options: { a: '第二关：过度 Gharar', b: '第一关：延期 Riba', c: '都不会——盲盒能通过所有关口' },
        explanation: '交易未界定清的标的物构成过度不确定性（Gharar）。',
      },
      q3: {
        prompt: '除了无 Riba、无 Gharar 和无 Maysir，第四关还要检查什么？',
        options: {
          a: '双方真实自愿合意以及标的合法性',
          b: '买方必须是商业银行',
          c: '价格每年必须翻倍',
        },
        explanation: '有效契约需要自由合意与合法、可交付的标的物。',
      },
    },
  },

  'm2-2-mudarabah-musharakah': {
    title: 'Mudarabah（隐名合伙）与 Musharakah（共同出资合伙）',
    oneLine:
      '伊斯兰合伙法区分纯资本出资合伙（Mudarabah）与联合出资合营（Musharakah），利润按约定比例分成，亏损则按出资份额承担。',
    steps: {
      s1: {
        title: '两种古典股权融资结构',
        explain:
          '在没有生息贷款的前提下，伊斯兰商贸依靠合伙机制：{{mudarabah}}（出资人 + 经营管理人）与 {{musharakah}}（共同出资联合企业）。',
        ruleCard: {
          gloss: '出资—管理合伙与共同出资合营',
          ruling: '取代商业生息贷款的合法股权融资路径。',
        },
      },
      s2: {
        title: '谁提供启动资金？',
        explain:
          '在 {{mudarabah}} 中，仅合伙人 A（{{rabb-al-mal}}）投入 100,000 本金，B（{{mudarib}}）负责经营。在 {{musharakah}} 中双方共同出资（如 60,000 与 40,000）。',
      },
      s3: {
        title: '利润按约定百分比分成',
        explain:
          '两种合同都严禁保证固定回报数额。合伙人只能就实际利润约定分成比例——例如 60/40。',
        dynamicNote: (i) => {
          const type = String(i.kind ?? 'mudarabah');
          const ratio = Number(i.ratio ?? 60);
          const out = Number(i.outcome ?? 25);
          const pnl = (100000 * out) / 100;
          const label = type === 'mudarabah' ? 'Mudarabah' : 'Musharakah';
          if (pnl >= 0) {
            return `${label}（+${out}%）：净利润 ${pnl.toLocaleString()} 按 ${ratio}%（${Math.round((pnl * ratio) / 100).toLocaleString()}）归 A，${100 - ratio}%（${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}）归 B。`;
          }
          return `${label}（亏损 ${out}%）：${type === 'mudarabah' ? '合伙人 A 承担 100% 财务亏损；B 损失其未获报酬的劳动付出。' : Math.abs(pnl).toLocaleString() + ' 的亏损严格按 60/40 出资比例分担（60k / 40k）。'}`;
        },
      },
      s4: {
        title: '亏损追随资本所有权比例',
        explain:
          '只要不存在故意失职，一切财务损失必须严格按出资份额承担：{{mudarabah}} 由出资方承担 100%，{{musharakah}} 则按资本比例（如 60/40）分摊。',
      },
      s5: {
        title: '现代房贷中的“递减式 Musharakah”',
        explain:
          '现代伊斯兰银行将 {{musharakah}} 改造为“递减合伙（Diminishing Musharakah）”用于住房按揭：银行与客户共同持有房产，客户支付租金并逐步买回银行股权。',
      },
    },
    interaction: {
      kind: {
        label: '合伙类型',
        options: {
          mudarabah: 'Mudarabah（出资 100% / 0%）',
          musharakah: 'Musharakah（出资 60% / 40%）',
        },
      },
      ratio: { label: '合伙人 A 的分润比例' },
      outcome: { label: '项目经营结果' },
    },
    schoolsDiffer: [
      {
        topic: 'Musharakah 中的分润比例能否与出资比例不同？',
        positions: [
          { school: '哈乃斐派与罕百里派', view: '允许分润比例不同于出资比例（例如一方承担额外管理工作），但亏损必须始终按出资比例分担。' },
          { school: '马立克派与沙菲仪派', view: '一般要求利润分配与亏损分担都严格与资本出资比例一致。' },
        ],
      },
    ],
    classicalVsModern:
      'Mudarabah 与 Musharakah 曾支撑起丝绸之路商队与地中海远洋贸易。现代银行由于对中小企业监管成本高，在商业贷款中应用较少，而广泛将递减式 Musharakah 用于住房与项目融资。',
    verify: {
      'hanafi-profit-ratio': '哈乃斐派法理中关于不参与管理合伙人分润比例上限的具体条件。',
    },
    quiz: {
      q1: {
        prompt: 'Mudarabah 与 Musharakah 最核心的区别是什么？',
        options: {
          a: 'Mudarabah 仅由一方出资而另一方经营；Musharakah 则由双方共同出资',
          b: 'Mudarabah 收取固定利息；Musharakah 不收',
          c: 'Musharakah 禁止分配利润',
        },
        explanation: 'Mudarabah 结合纯出资方与管理方，而 Musharakah 是双方联合出资合营。',
      },
      q2: {
        prompt: '如果一家出资比例 60%/40% 的 Musharakah 非因疏忽亏损 10,000，损失如何分摊？',
        options: {
          a: '按任意约定的分润百分比',
          b: 'A 承担 6,000，B 承担 4,000（严格按出资比例）',
          c: '100% 由经营经理承担',
        },
        explanation: '各主流学派一致规定 Musharakah 财务损失严格追随出资份额。',
      },
      q3: {
        prompt: '递减式 Musharakah 如何应用于伊斯兰住房融资？',
        options: {
          a: '银行与客户共同持有产权；客户一边付租金一边逐期买下银行剩余产权份额',
          b: '客户永远无法获得产权',
          c: '银行以浮动利率直接发放现金贷款',
        },
        explanation: '每期付款包含银行持股部分的租金以及回购银行份额的本金款项。',
      },
    },
  },

  'm2-3-ijara': {
    title: 'Ijara：在保留所有权的前提下出租使用权',
    oneLine:
      '在 Ijara（租赁）中，资产所有者保留法定产权并承担重大结构性风险，同时按约定租金让渡资产的有效使用权（用益权）。',
    steps: {
      s1: {
        title: '出售使用权，而非出售物品本身',
        explain:
          '{{ijara}} 是将某项资产的使用效用（用益权）按明确期限与租金出租。由于出租方始终拥有资产所有权，租金回报源自真实资产的提供使用。',
        ruleCard: {
          gloss: '资产用益权或劳务的租赁',
          ruling: '只要资产、租期与租金明确界定即属合法。',
        },
      },
      s2: {
        title: '使用权流转；产权稳固留存',
        explain:
          '承租人驾驶车辆并按期支付租金，而所有权仍归出租方——这与贷款买车（借款人第一天即获所有权）截然不同。',
      },
      s3: {
        title: '若发生故障或损毁，由谁承担费用？',
        explain:
          '产权伴随责任：出租方承担重大结构维修与意外全损风险；承租方支付日常燃油耗材及因自身过失导致的损坏维修。',
        ruleCard: {
          gloss: '收益权紧随风险责任',
          ruling: '出租方必须承担产权相关的基础维修，租金方具正当性。',
        },
        dynamicNote: (i) => {
          const dmg = String(i.damageType ?? 'none');
          if (dmg === 'structural') {
            return '结构性 / 产权归属故障：由所有权人（出租方）承担维修费；若非承租人过错导致资产彻底无法使用，租金停止计收。';
          }
          if (dmg === 'misuse') {
            return '承租人使用不当 / 疏忽：由承租人负责赔偿维修，因为损害源自其看管失当。';
          }
          return '点击上方选择维护事件，查看维修责任由哪一方承担。';
        },
      },
      s4: {
        title: 'Ijara wa Iqtina：附带期满过户的融资租赁',
        explain:
          '伊斯兰银行常将租赁与另一份独立的期末赠与或出售承诺相结合（{{ijara-wa-iqtina}}）。若将两者强行捆绑进同一有约束力合同，在学理上存在争议。',
        ruleCard: {
          gloss: '期满转移所有权的租赁安排',
          ruling: 'AAOIFI 允许该模式，但要求最终过户须通过独立赠与或买卖文书完成。',
        },
        dynamicNote: (i) =>
          i.mode === 'iqtina'
            ? '先租后买模式开启：租期届满时，通过独立赠与或低价买卖文书把产权转给承租方。'
            : '单纯 Ijara 模式开启：租约到期后，车辆交还给所有权人。',
      },
      s5: {
        title: '银行如何在长租约中调整租金',
        explain:
          '在 15–25 年的长期不动产租赁中，银行常每隔 1–3 年参照基准指数重设下期租金——这也引发学界关于其是否过于贴近浮动利率贷款的讨论。',
      },
    },
    interaction: {
      mode: {
        label: '租赁模式',
        options: {
          plain: '单纯 Ijara（期满归还）',
          iqtina: 'Ijara wa Iqtina（期满过户）',
        },
      },
      damageType: {
        label: '测试故障事件',
        options: {
          none: '正常运行',
          structural: '发动机 / 屋顶重大结构故障',
          misuse: '承租人疏忽损坏',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: '将租赁与未来产权过户相结合',
        positions: [
          { school: 'AAOIFI 与多数当代委员会', view: '只要租赁合同与最终买卖/赠与行为在法律上彼此独立，即允许 {{ijara-wa-iqtina}}。' },
          { school: '批评学者与严守古典派', view: '警告切勿将两份合同强行绑定成“一约二卖”，或把结构性维修变相转嫁给承租人。' },
        ],
      },
    ],
    classicalVsModern:
      '古典时期 Ijara 涵盖雇佣劳务、房屋与驮畜租赁，大修义务严归主人。现代银行将其转化为设备与住房长期融资租赁。',
    verify: {
      'ijara-transfer': 'AAOIFI 第 9 号准则中关于分离租约与期末产权转让文书的具体起草条件。',
    },
    quiz: {
      q1: {
        prompt: '在合法的 Ijara 中，谁承担维持资产正常可用的重大结构维修？',
        options: { a: '所有权人（出租方）', b: '永远由承租人承担（即便隐藏缺陷）', c: '双方都不承担' },
        explanation: '既然出租方保留所有权并收取租金，就须承担基础结构性维护责任。',
      },
      q2: {
        prompt: 'Ijara wa Iqtina 与单纯 Ijara 的区别何在？',
        options: {
          a: '期满时附带独立的赠与或买卖契约，将产权转移给客户',
          b: '禁止收取租金',
          c: '将租约变为现金贷款',
        },
        explanation: 'Ijara wa Iqtina 在租约结束时配合独立过户文件让渡所有权。',
      },
      q3: {
        prompt: '承租人在什么情况下需要对租赁资产的损坏承担责任？',
        options: {
          a: '经证实存在个人疏忽或不当使用时',
          b: '任何情况下都绝不承担',
          c: '只要全球利率发生变动',
        },
        explanation: '承租人为资产受托保管人，须对因过失或滥用导致的损害负责。',
      },
    },
  },

  'm2-4-salam': {
    title: 'Salam：农业预付远期融资',
    oneLine:
      'Salam 允许买方今天全额付款购买未来收获的标准化商品——在不采用生息贷款的情况下为农户提供营运资金。',
    steps: {
      s1: {
        title: '为何农户在收获前急需现金',
        explain:
          '农民在播种季购买种子与灌溉就需要现金，而此时作物尚未长成。若借钱付息则触犯 {{riba}}；若把未成形且无标准的作物直接卖掉又触犯 {{gharar}}。',
      },
      s2: {
        title: '签约时全额预付货款',
        explain:
          '在 {{salam}} 中，买方在签约当场支付 100% 现金（主流学派规则）；作为交换，农户承诺在未来收获季交付精确数量与规格的谷物。',
        ruleCard: {
          gloss: '针对明确标准化商品的预付远期买卖',
          ruling: '只要当场付清价款且规格极度严密，即可作为“买卖未有之物”的合法例外。',
        },
        dynamicNote: (i) => {
          const tons = Number(i.tons ?? 10);
          const price = Number(i.price ?? 300);
          return `签约即付金额：${tons} 吨 × 每吨 ${price} = ${(tons * price).toLocaleString()} 当场全额交付农户。`;
        },
      },
      s3: {
        title: '严密规格消除 Gharar',
        explain:
          '为消除 {{gharar}}，契约必须载明作物品种、品质等级、精确重量、交付日期与地点——且标的必须是可替代标准品，不得绑定到某块特定田地的收成。',
        dynamicNote: (i) =>
          i.vagueSpec
            ? '无效预警：由于品质或数量规定模糊，该 Salam 契约因过度 Gharar 而无效！'
            : '合规有效：品种（硬红冬麦）、一等品级、精确吨数与交货日全部锁定。',
      },
      s4: {
        title: '收获期履约交付，不滚算利息',
        explain:
          '收割季到来时，农户把约定袋数的粮食运抵仓库。若自家农田减产，他从公开市场购齐同等级谷物补足交货。',
      },
      s5: {
        title: '大宗商品融资中的“平行 Salam”',
        explain:
          '伊斯兰银行常运用“平行 Salam”：第一份合同向农户预购粮食，再通过另一份完全独立的合同把同等标准货物远期转售给第三方买主。',
      },
    },
    interaction: {
      tons: { label: '交货数量' },
      price: { label: '每吨价格' },
      vagueSpec: { label: '模糊规格' },
    },
    schoolsDiffer: [
      {
        topic: 'Salam 价款是否必须在签约当场全额交付？',
        positions: [
          { school: '哈乃斐、沙菲仪、罕百里派', view: '坚持签约会席上全额付款，避免演变成为“以未来债务交换另一未来债务”。' },
          { school: '马立克派', view: '允许不超过约三天的短暂宽限（或依当地惯例），且不得因此加价。' },
        ],
      },
    ],
    classicalVsModern:
      '古典时期 Salam 广泛用于麦地那的椰枣、谷物与商队物资预购。当代农业银行与大宗商品融资通过 Salam 及平行 Salam 解决农资周转难题。',
    quiz: {
      q1: {
        prompt: 'Salam 如何不通过利息贷款便帮助农户筹资？',
        options: {
          a: '买方今天全额预付货款，购入未来按标准交付的农产品',
          b: '农户收获后按 12% 利率借入现金',
          c: '事先既不定价也不定数量',
        },
        explanation: '全额预付款使农户立即获得周转现金，换取未来的标准化实物交付。',
      },
      q2: {
        prompt: '如果一份 Salam 合同对质量与数量写得含糊不清，会怎样？',
        options: {
          a: '因构成过度 Gharar 而无效',
          b: '买方可以按两倍价格任选任意数量',
          c: '没有任何影响',
        },
        explanation: '精确写明品种、等级、数量和交货日期是核心前提。',
      },
      q3: {
        prompt: '马立克派在 Salam 首付款时间上与另外三大逊尼派有何区别？',
        options: {
          a: '马立克派允许签约后约 3 天内的短暂延迟，而其他三派要求当场即付',
          b: '马立克派完全禁止 Salam',
          c: '马立克派允许全部收获后再付款',
        },
        explanation: '哈乃斐、沙菲仪与罕百里派要求会席即付，马立克派容许数日短延迟。',
      },
    },
  },

  'm2-5-istisna': {
    title: 'Istisna’：定制制造与工程进度节点付款',
    oneLine:
      'Istisna’ 允许订购尚未建成的定制建筑或机器设备，并按工程施工节点分期支付，而不必像 Salam 那样一次性全额预付。',
    steps: {
      s1: {
        title: '订制一件尚未存在的产品',
        explain:
          '不同于现成库存买卖，船舶、机械或大楼必须按图纸定制建设。{{istisna}} 在动工前便先锁定工程设计蓝图与详细规格。',
        ruleCard: {
          gloss: '定制制造或建设承包契约',
          ruling: '只要规格明确即属有效；货款可一次性支付、按进度分期或延期结算。',
        },
      },
      s2: {
        title: 'Istisna’ 与 Salam 的差异',
        explain:
          '{{salam}} 通常要求针对标准化物资当场预付 100%。源自哈乃斐派 {{istihsan}} 的 {{istisna}} 则允许随工程进度分期付款。',
        dynamicNote: (i) => {
          const pay = String(i.payMode ?? 'staged');
          const m = Number(i.milestones ?? 2);
          return pay === 'staged'
            ? `Istisna’ 节点分期模式：已完成 4 层中的 ${m} 层（验收后拨付 ${m * 25}% 工程款）。`
            : `全额预付模式（类 Salam）：第 0 步即预付 100% 资金对应 ${m}/4 层进度——客户面临的对手方风险较高。`;
        },
      },
      s3: {
        title: '节点验收与分步放款',
        explain:
          '每完成一道验收节点——地基、主体结构、管线机电、竣工交付——才拨付对应阶段款项，降低买方预付后遭遇烂尾的风险。',
      },
      s4: {
        title: '谁承担在建风险与工程缺陷责任？',
        explain:
          '在正式验收交接之前，制造方/承建商承担施工现场意外、材料损毁与质量缺陷责任。客户验收接管后，风险方才转移。',
      },
      s5: {
        title: '基础设施融资中的“平行 Istisna’”',
        explain:
          '银行常使用平行 {{istisna}} 为医院、电厂或住宅项目融资：先与承建商签订一份合同，再另行与最终买方签订独立互不关联的合同。',
      },
    },
    interaction: {
      milestones: { label: '工程施工节点' },
      payMode: {
        label: '付款安排',
        options: {
          staged: '按节点分期（Istisna’）',
          upfront: '全额预付（类似 Salam）',
        },
      },
    },
    schoolsDiffer: [
      {
        topic: '古典法学是否承认 Istisna’ 为独立契约类型',
        positions: [
          { school: '哈乃斐派', view: '依据 {{istihsan}} 与工商业惯例（{{urf}}）承认 {{istisna}} 为独立有效的契约。' },
          { school: '马立克、沙菲仪、罕百里派（古典）', view: '古典时期多将定制归入 {{salam}}（全额预付）或 {{ijara}}（纯雇工）；当今许多学者与银行则采纳哈乃斐框架。' },
        ],
      },
    ],
    classicalVsModern:
      '古典时代 Istisna’ 用于铁匠工具、定制船只等手工业订单。现代 AAOIFI 第 11 号准则全面规范了大型基建承建与 Istisna’ 伊斯兰债券（Sukuk al-Istisna’）。',
    verify: {
      'istisna-standard': 'AAOIFI 第 11 号准则中关于逾期罚金条款的具体限制。',
    },
    quiz: {
      q1: {
        prompt: 'Istisna’ 的付款方式与 Salam 有何不同？',
        options: {
          a: 'Istisna’ 允许按施工节点分期或延期付款，而 Salam 一般要求签约全额预付',
          b: 'Istisna’ 禁止在交货后 10 年内付款',
          c: '两者毫无区别',
        },
        explanation: '分期与灵活节点结算使 Istisna’ 更贴合建筑与重型制造业。',
      },
      q2: {
        prompt: '最初在古典法理学中将 Istisna’ 确立为独立契约的是哪一学派？',
        options: { a: '哈乃斐派', b: '扎希里派', c: '英国普通法' },
        explanation: '哈乃斐法学家基于 Istihsan 与行业惯例确认了其独立地位。',
      },
      q3: {
        prompt: '在最终验收与交付之前，施工损坏或质量缺陷的风险由谁承担？',
        options: {
          a: '制造商 / 承建方',
          b: '尚未收房的最终买方',
          c: '当地市政府',
        },
        explanation: '工程尚未完工交付前，物权与履约风险归于承建商。',
      },
    },
  },
};
