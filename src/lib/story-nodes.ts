import { StoryNode, Ending } from './game-types';

// ============================================
// 开局节点
// ============================================

export const introNodes: StoryNode[] = [
  {
    id: 'intro_1',
    title: '第一章：崩塌',
    content: `HR的表情很僵硬。你看着她嘴唇开合，只听到几个词："重组"、"优化"、"艰难的决定"。

你的工牌被收回，门禁卡失效。走出公司大门时，阳光很刺眼。

手机震动了一下，是你的私人AI助手Toca发来的消息：

"Tom，我检测到你的工作状态已终止。已自动激活失业应对模式。现在，让我们分析一下你的处境。"

你站在写字楼下，看着玻璃幕墙里仍在运转的办公室。那里有你的工位、你的咖啡杯、你养的多肉植物——现在都不属于你了。`,
    sceneType: 'work',
    tocaAnalysis: '根据我的分析，当前就业市场对您的技能类别需求下降了23%。但您有3.2年的行业经验和良好的项目记录，这将是您的优势。建议我们先评估您的资源状况，再制定策略。',
    choices: [
      {
        id: 'intro_1_a',
        text: '先回家冷静一下，明天再做打算',
        nextNode: 'path_home',
        effects: { player: { health: -5, trust: -5 } },
        tocaComment: '情绪管理很重要。但请注意，您的储蓄只能维持约2个月的生活。'
      },
      {
        id: 'intro_1_b',
        text: '立刻开始投简历，抓住每一分钟',
        nextNode: 'path_rush',
        effects: { player: { health: -10 }, environment: { competitors: 5 } },
        tocaComment: '主动出击是好事，但仓促准备的简历成功率较低。建议先用1-2天优化材料。'
      },
      {
        id: 'intro_1_c',
        text: '找几个朋友喝酒聊聊，寻求支持',
        nextNode: 'path_social',
        effects: { player: { trust: 10, resources: -10, health: 5 } },
        tocaComment: '社交支持对心理健康有益。您的前同事李明在另一家公司，也许能提供内推机会。'
      }
    ]
  }
];

// ============================================
// 路径A：回家冷静路线
// ============================================

export const homePathNodes: StoryNode[] = [
  {
    id: 'path_home',
    title: '休整',
    content: `你回到了出租屋。房间里还堆着没来得及收拾的快递盒子，墙上的日历还停留在上个月。

Toca的全息形象出现在书桌上，是一个温和的青年形象。

"根据您的财务状况，我建议我们制定一个30天的求职计划。首先，让我帮您重新梳理简历。"

你看着窗外的城市灯火，脑海中不断回放着HR的话。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'home_a',
        text: '让Toca帮我优化简历和求职策略',
        nextNode: 'home_toca_help',
        effects: { player: { trust: 10 } },
        tocaComment: '我会基于您的经历，为您生成多份针对不同岗位的简历版本。'
      },
      {
        id: 'home_b',
        text: '自己慢慢研究，不想太依赖AI',
        nextNode: 'home_self_study',
        effects: { environment: { techChange: -5 } }
      }
    ]
  },
  {
    id: 'home_toca_help',
    title: 'AI的力量',
    content: `Toca调出了您的职业档案，屏幕上滚动着大量的数据分析和市场报告。

"您的核心技能在过去6个月的市场需求下降了15%，但有一个新兴领域正在崛起——AI应用落地。很多公司需要懂业务又懂AI的人。"

Toca为您生成了一份学习路线图和简历优化建议。您看着那些精心设计的文字，感觉有一丝希望在燃起。`,
    sceneType: 'work',
    choices: [
      {
        id: 'toca_help_a',
        text: '按照Toca的建议，学习AI应用相关技能',
        nextNode: 'skill_ai_path',
        effects: { player: { health: -10 }, environment: { techChange: 10 } },
        tocaComment: '预计学习周期为3-4周。我会为您提供个性化的学习资源和练习项目。'
      },
      {
        id: 'toca_help_b',
        text: '先投简历试试运气，边找边学',
        nextNode: 'job_hunt_main',
        effects: { environment: { competitors: 10 } }
      }
    ]
  },
  {
    id: 'home_self_study',
    title: '独自探索',
    content: `你打开电脑，开始搜索招聘信息和行业动态。大量的信息让你有些头晕——每家公司都要求"AI经验"，而你对此一窍不通。

你尝试修改简历，但总觉得写不出什么亮点。几个小时过去了，你只投了三份简历，没有回复。

Toca在屏幕角落闪烁着，似乎想说什么，但你让它保持静默。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'self_study_a',
        text: '接受Toca的帮助，一起分析',
        nextNode: 'home_toca_help',
        effects: { player: { trust: 5 } }
      },
      {
        id: 'self_study_b',
        text: '继续自己摸索，总会有办法的',
        nextNode: 'job_hunt_hard',
        effects: { player: { health: -15, trust: -10 } }
      }
    ]
  }
];

// ============================================
// 路径B：立刻投简历路线
// ============================================

export const rushPathNodes: StoryNode[] = [
  {
    id: 'path_rush',
    title: '争分夺秒',
    content: `你在回家的地铁上就开始刷招聘软件。每一次刷新都有新的岗位，每一次申请都像在黑暗中投出一封信。

Toca试图帮你分析岗位匹配度，但你已经连续投了十几份。

"Tom，您投递的岗位有60%与您的经验不太匹配，成功率较低..."

"没关系，"你说，"先广撒网。"

一天过去了，手机一片寂静。`,
    sceneType: 'work',
    choices: [
      {
        id: 'rush_a',
        text: '继续加大投递量，总会有回复的',
        nextNode: 'rush_more',
        effects: { player: { health: -15, resources: -5 } },
        tocaComment: '大量低质量投递可能损害您的职业声誉。建议优化策略。'
      },
      {
        id: 'rush_b',
        text: '停下来，听Toca的分析建议',
        nextNode: 'strategy_pause',
        effects: { environment: { competitors: -5 } }
      }
    ]
  },
  {
    id: 'rush_more',
    title: '海投的代价',
    content: `三天后，你收到了两个回复：一个是销售岗，底薪是你原来的一半；另一个是面试邀请，但地点在另一个城市。

你的眼睛因为长时间盯着屏幕而酸涩，精神也越来越焦虑。Toca每天给你发心理健康提醒，但你经常忽略。

"Tom，您已连续投递157份简历，回复率1.3%，低于市场平均水平。我建议..."

你关掉了Toca的消息提示。`,
    sceneType: 'work',
    choices: [
      {
        id: 'rush_more_a',
        text: '去参加那个销售岗位的面试',
        nextNode: 'sales_job',
        effects: { player: { resources: 5 } }
      },
      {
        id: 'rush_more_b',
        text: '考虑去另一个城市面试',
        nextNode: 'relocate_choice',
        effects: { player: { resources: -20, trust: -10 } }
      },
      {
        id: 'rush_more_c',
        text: '停下来重新思考策略',
        nextNode: 'strategy_pause',
        effects: { player: { health: 10 } }
      }
    ]
  },
  {
    id: 'strategy_pause',
    title: '暂停与反思',
    content: `你终于停下来，打开Toca的分析报告。

"在过去一周，您的求职效率低于平均水平。主要原因：
1. 简历未针对目标岗位优化
2. 缺乏AI相关技能已成为明显短板
3. 人脉利用率不足

建议行动：暂停盲目投递，制定系统性行动计划。"

你看着这些数据，不得不承认——Toca说得对。`,
    sceneType: 'personal',
    tocaAnalysis: '我为您准备了三套方案：技能升级方案、人脉激活方案、创业探索方案。每种方案的成功率和风险都不同，您想先了解哪个？',
    choices: [
      {
        id: 'strategy_skill',
        text: '了解技能升级方案',
        nextNode: 'skill_ai_path',
        effects: { environment: { techChange: 5 } }
      },
      {
        id: 'strategy_network',
        text: '了解人脉激活方案',
        nextNode: 'network_main',
        effects: { player: { trust: 5 }, environment: { partners: 10 } }
      },
      {
        id: 'strategy_startup',
        text: '了解创业探索方案',
        nextNode: 'startup_intro',
        effects: { player: { resources: -10 } }
      }
    ]
  }
];

// ============================================
// 路径C：社交支持路线
// ============================================

export const socialPathNodes: StoryNode[] = [
  {
    id: 'path_social',
    title: '朋友的力量',
    content: `你给几个老朋友发了消息，约出来喝酒。酒吧里烟雾缭绕，大家都在谈论最近的不景气。

"我们公司也裁了20%，"李明叹了口气，"但我听说隔壁部门还在招人。需要我帮你问问吗？"

另一个朋友小张说："我在学AI，现在到处都在搞这个。要不要一起？"

酒过三巡，你感觉心情好了一些。至少，你不是一个人在战斗。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'social_1_a',
        text: '感谢李明，请他帮忙内推',
        nextNode: 'network_liming',
        effects: { player: { trust: 15, resources: -10 }, environment: { partners: 10 } },
        tocaComment: '内推的成功率是普通投递的3倍。这是一个好机会。'
      },
      {
        id: 'social_1_b',
        text: '和小张一起学习AI技能',
        nextNode: 'skill_together',
        effects: { player: { health: 5 }, environment: { techChange: 15 } },
        tocaComment: '同伴学习可以保持动力和进度。我会为你们制定共享学习计划。'
      },
      {
        id: 'social_1_c',
        text: '先谢谢大家，自己再想想',
        nextNode: 'think_alone',
        effects: { player: { trust: -5 } }
      }
    ]
  },
  {
    id: 'network_liming',
    title: '内推机会',
    content: `李明很快给了你回复："兄弟，好消息！我们隔壁组确实在招人，是做AI产品落地的。leader说可以给你一个面试机会。"

你心里一紧——AI产品？你对这个领域几乎一无所知。

Toca的分析弹了出来："这个岗位与您原有经验有30%的重合，但缺少AI相关背景。建议突击学习AI产品基础，我可以在3天内帮你完成核心知识准备。"

面试就在下周，时间紧迫。`,
    sceneType: 'work',
    choices: [
      {
        id: 'liming_a',
        text: '接受挑战，让Toca帮我突击学习',
        nextNode: 'interview_prep',
        effects: { player: { health: -15 }, environment: { techChange: 20 } },
        tocaComment: '高强度学习会消耗体力，但这是快速提升的最佳机会。'
      },
      {
        id: 'liming_b',
        text: '诚实告诉李明我不太懂AI',
        nextNode: 'honest_liming',
        effects: { player: { trust: 10 } }
      }
    ]
  },
  {
    id: 'skill_together',
    title: '学习搭子',
    content: `小张把你拉进了一个学习群，里面有十几个同样在转型的人。大家每天打卡，分享学习心得。

Toca根据群里的讨论，为你生成了个性化的学习路径："您的技术基础较好，建议先攻克AI应用开发，再用项目实战巩固。"

每周三次的线上讨论成了你的期待。即使求职艰难，至少你在进步。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'together_a',
        text: '坚持学习，争取转型成功',
        nextNode: 'skill_ai_path',
        effects: { player: { health: -5 }, environment: { techChange: 15 } }
      },
      {
        id: 'together_b',
        text: '在群里问问有没有工作机会',
        nextNode: 'network_group',
        effects: { player: { trust: 10 }, environment: { partners: 5 } }
      }
    ]
  }
];

// ============================================
// 核心路径：技能学习
// ============================================

export const skillPathNodes: StoryNode[] = [
  {
    id: 'skill_ai_path',
    title: '技能重塑',
    content: `你开始了系统的AI技能学习。每天早上8点，你坐在书桌前，跟着Toca规划的课程一步步前进。

从Prompt Engineering到AI工具链，从数据分析到产品思维——每一个知识点都像在打开新世界的大门。

Toca不仅是学习助手，还成了你的学习伙伴。"这道题你又做错了，要不要换个角度思考？"它甚至会开玩笑。

一个月后，你完成了第一个AI应用项目——一个帮你自动整理求职信息的工具。`,
    sceneType: 'work',
    tocaAnalysis: '您的AI技能已达到初级应用水平。现在有两条路：继续深入学习成为专家，或者用现有技能寻找工作机会。',
    choices: [
      {
        id: 'skill_deep',
        text: '继续深入学习，成为AI领域专家',
        nextNode: 'expert_path',
        effects: { player: { health: -20, resources: -15 }, environment: { techChange: 25 } },
        tocaComment: '这需要更多时间和资源投入，但长期回报更高。'
      },
      {
        id: 'skill_apply',
        text: '用现有技能开始求职',
        nextNode: 'job_ai_apply',
        effects: { environment: { competitors: 10 } }
      },
      {
        id: 'skill_struggle',
        text: '学习太困难，考虑放弃技术路线',
        nextNode: 'ending_failure_tech',
        effects: { player: { health: -15, trust: -10 } }
      },
      {
        id: 'skill_mediocre',
        text: '掌握基本使用就够用了',
        nextNode: 'ending_mediocre_tech',
        effects: { player: { trust: 5 }, environment: { techChange: 10 } }
      }
    ]
  },
  {
    id: 'expert_path',
    title: '专家之路',
    content: `你投入了更多的时间和精力。Toca帮你规划了进阶学习路线，甚至帮你联系到了一些在线导师。

你的社交媒体开始有了一些AI相关的内容分享，慢慢积累了一些关注者。

"Tom，"Toca有一天说，"有人看到了你的项目，想问问你有没有兴趣合作。"

你打开私信，是一个创业团队的邀请。`,
    sceneType: 'work',
    choices: [
      {
        id: 'expert_startup',
        text: '加入这个创业团队',
        nextNode: 'startup_join',
        effects: { player: { resources: -10, trust: 15 }, environment: { partners: 20 } }
      },
      {
        id: 'expert_solo',
        text: '婉拒，继续自己的学习之路',
        nextNode: 'solo_expert',
        effects: { player: { health: -10 }, environment: { techChange: 15 } }
      }
    ]
  },
  {
    id: 'job_ai_apply',
    title: 'AI岗位求职',
    content: `你开始投递AI相关的岗位。这次，你的简历上有了真实的项目经验。

第一周，两个面试邀请。第二周，一个二面。第三周...

"恭喜，"面试官说，"你的项目经验虽然不多，但学习能力和热情很打动我们。我们愿意给你一个机会，当然，薪资可能需要调整..."

这比原来的工资低了20%，但这是一个新的开始。`,
    sceneType: 'work',
    choices: [
      {
        id: 'job_accept',
        text: '接受这份工作',
        nextNode: 'ending_success_personal',
        effects: { player: { resources: -20 } }
      },
      {
        id: 'job_negotiate',
        text: '尝试谈判薪资',
        nextNode: 'salary_negotiate',
        effects: { player: { trust: 5 } }
      },
      {
        id: 'job_decline',
        text: '婉拒，继续寻找更好的机会',
        nextNode: 'keep_searching',
        effects: { player: { resources: -15 }, environment: { competitors: 5 } }
      }
    ]
  }
];

// ============================================
// 核心路径：求职主线
// ============================================

export const jobHuntNodes: StoryNode[] = [
  {
    id: 'job_hunt_main',
    title: '求职征途',
    content: `你开始了正式的求职之旅。每天投递、等待、面试、被拒——循环往复。

Toca帮你记录了每一次面试的反馈，分析你的优势和不足。

"您的技术面试通过率较高，但在行为面试环节表现欠佳。建议..."

你按照Toca的建议，开始模拟面试练习。慢慢地，你找到了一些感觉。`,
    sceneType: 'work',
    choices: [
      {
        id: 'hunt_persist',
        text: '继续坚持，相信总会找到',
        nextNode: 'persist_hunt',
        effects: { player: { health: -10 } }
      },
      {
        id: 'hunt_pivot',
        text: '考虑转行或降薪求职',
        nextNode: 'pivot_career',
        effects: { player: { resources: 10 } }
      }
    ]
  },
  {
    id: 'job_hunt_hard',
    title: '艰难求职',
    content: `你的储蓄在减少，焦虑在增加。每一次面试失败都像一记重击。

Toca一直在提供分析和建议，但你的心态越来越负面。

"Tom，您的心理状态指标持续下降。建议您寻求支持，可以是朋友、家人或专业咨询..."

你看着银行卡余额，只剩不到一个月的生活费了。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'hard_seek_help',
        text: '接受Toca的建议，寻求帮助',
        nextNode: 'seek_support',
        effects: { player: { health: 15, trust: 10 } }
      },
      {
        id: 'hard_continue',
        text: '再坚持一下，快找到工作了',
        nextNode: 'desperate_hunt',
        effects: { player: { health: -15 } }
      },
      {
        id: 'hard_give_up',
        text: '考虑回老家，先休整一段时间',
        nextNode: 'return_home',
        effects: { player: { resources: -30, trust: -15 } }
      }
    ]
  },
  {
    id: 'persist_hunt',
    title: '坚持到底',
    content: `面试、被拒、再面试——你像一台机器一样运转着。

Toca不断优化你的策略，分析每一个岗位，预测成功率。

"根据当前市场数据和您的表现，预计还需要2-3个月才能获得满意的offer。您的资源可以支撑这个周期。"

你咬着牙，继续往前走。`,
    sceneType: 'work',
    choices: [
      {
        id: 'persist_toca',
        text: '完全信任Toca的分析和建议',
        nextNode: 'trust_toca',
        effects: { player: { trust: 20 }, environment: { techChange: 10 } }
      },
      {
        id: 'persist_gut',
        text: '听自己的直觉，Toca只是辅助',
        nextNode: 'gut_feeling',
        effects: { player: { trust: -10 } }
      }
    ]
  }
];

// ============================================
// 核心路径：人脉网络
// ============================================

export const networkNodes: StoryNode[] = [
  {
    id: 'network_main',
    title: '人脉觉醒',
    content: `Toca调出了你过去几年积累的所有联系人：前同事、客户、行业活动认识的人、大学同学...

"您的人脉网络有248人，但活跃联系只有12人。这是一个巨大的资源浪费。"

Toca帮你分析了每个人脉的价值：谁能提供内推、谁能给建议、谁在招聘...

"我建议您本周激活至少5个高质量联系。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'network_activate',
        text: '按照Toca的计划行动',
        nextNode: 'network_activate_plan',
        effects: { player: { trust: 15 }, environment: { partners: 20 } },
        tocaComment: '人际网络是求职成功率最高的渠道。每增加一个内推，成功率提升约200%。'
      },
      {
        id: 'network_selective',
        text: '只联系几个最亲近的人',
        nextNode: 'selective_network',
        effects: { player: { trust: 5 }, environment: { partners: 5 } }
      }
    ]
  },
  {
    id: 'network_group',
    title: '学习群里的机会',
    content: `你在学习群里发了消息："有没有人知道哪些公司在招人？最近在找机会。"

群里很快热闹起来：

"我们公司还在招，我可以帮你内推！"
"我知道一个创业团队在找人，要不要了解一下？"
"下周有个行业活动，有很多公司的HR会去。"

Toca帮你分析了每一个机会的价值和风险。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'group_referral',
        text: '接受群友的内推',
        nextNode: 'group_referral_path',
        effects: { player: { trust: 10 }, environment: { partners: 10 } }
      },
      {
        id: 'group_startup',
        text: '了解那个创业团队',
        nextNode: 'startup_intro',
        effects: { player: { resources: -5 } }
      },
      {
        id: 'group_event',
        text: '参加下周的行业活动',
        nextNode: 'industry_event',
        effects: { player: { resources: -10, trust: 15 }, environment: { partners: 15 } }
      }
    ]
  },
  {
    id: 'network_activate_plan',
    title: '人脉行动',
    content: `按照Toca的计划，你在一周内联系了10个人。有3个给了积极回应，2个帮你内推，1个给了非常有价值的建议。

"记住，"Toca提醒你，"人脉是双向的。你也需要思考如何回馈帮助过你的人。"

你开始意识到，求职不只是找工作，更是重新建立与世界的连接。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'network_deep',
        text: '继续深化人脉关系',
        nextNode: 'network_master',
        effects: { player: { trust: 20 }, environment: { partners: 25 } }
      },
      {
        id: 'network_focus',
        text: '专注于那两个内推机会',
        nextNode: 'referral_interview',
        effects: { environment: { competitors: -10 } }
      }
    ]
  }
];

// ============================================
// 核心路径：创业探索
// ============================================

export const startupNodes: StoryNode[] = [
  {
    id: 'startup_intro',
    title: '创业的可能性',
    content: `Toca调出了一份分析报告："根据您的技能组合和市场趋势，有几种可能的创业方向：

1. AI应用咨询——帮传统企业落地AI工具
2. 知识付费——您在某个领域有独特经验
3. 自由职业平台——承接项目外包

每条路的风险和收益都不同。创业不是逃避就业的退路，而是一种主动的选择。"

你看着这些选项，心跳加速。`,
    sceneType: 'work',
    choices: [
      {
        id: 'startup_consult',
        text: 'AI应用咨询方向',
        nextNode: 'consulting_path',
        effects: { player: { resources: -20 }, environment: { techChange: 15 } },
        tocaComment: '咨询需要积累客户资源，前期收入不稳定，但长期潜力大。'
      },
      {
        id: 'startup_content',
        text: '知识付费方向',
        nextNode: 'content_path',
        effects: { player: { resources: -10 }, environment: { partners: 10 } },
        tocaComment: '内容创作需要时间积累，适合有独特见解的人。'
      },
      {
        id: 'startup_freelance',
        text: '自由职业方向',
        nextNode: 'freelance_path',
        effects: { player: { resources: -5 }, environment: { competitors: 20 } }
      }
    ]
  },
  {
    id: 'startup_join',
    title: '加入创业团队',
    content: `你见了那个创业团队。他们做的是AI教育产品，团队很小，但每个人都很投入。

"我们给不了高薪，"创始人说，"但我们可以给你期权。如果这事儿做成了，你不仅是员工，也是合伙人。"

Toca的分析显示：这个团队的技术方向有前景，但商业模式还不清晰，失败风险较高。

"最终决定权在你，Tom。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'join_accept',
        text: '加入他们，赌一把',
        nextNode: 'startup_journey',
        effects: { player: { resources: -30, trust: 20 }, environment: { partners: 30 } }
      },
      {
        id: 'join_negotiate',
        text: '尝试谈判更好的条件',
        nextNode: 'startup_negotiate',
        effects: { player: { trust: 5 } }
      },
      {
        id: 'join_decline',
        text: '婉拒，风险太高',
        nextNode: 'decline_startup',
        effects: { player: { trust: -5 } }
      }
    ]
  },
  {
    id: 'startup_journey',
    title: '创业之路',
    content: `你加入了创业团队。每天工作12小时，没有周末，薪水只有原来的三分之一。

但你在成长，在创造，在和一群志同道合的人一起奋斗。

Toca每天给你提供市场分析和产品建议，成了你们的"编外合伙人"。

半年后，产品上线了。第一周，100个付费用户。`,
    sceneType: 'work',
    choices: [
      {
        id: 'journey_continue',
        text: '继续努力，产品一定会成功',
        nextNode: 'startup_success_check',
        effects: { player: { health: -20, trust: 25 }, environment: { partners: 20 } }
      },
      {
        id: 'journey_pivot',
        text: '根据数据反馈调整方向',
        nextNode: 'startup_pivot',
        effects: { environment: { techChange: 10, socialEnv: 10 } }
      }
    ]
  }
];

// ============================================
// 中间过渡节点
// ============================================

export const transitionNodes: StoryNode[] = [
  {
    id: 'think_alone',
    title: '独自思考',
    content: `朋友们散去后，你一个人坐在出租屋里。窗外的霓虹灯一闪一闪。

Toca没有打扰你，只是静静地亮着呼吸灯。

"Tom，"过了一会儿，它轻声说，"无论您做什么决定，我都会支持您。我的存在就是为了帮助您。"

你看着这个小盒子，突然觉得它比很多人都可靠。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'think_trust_toca',
        text: '让Toca帮我制定一个全面的计划',
        nextNode: 'strategy_pause',
        effects: { player: { trust: 15 } }
      },
      {
        id: 'think_need_time',
        text: '我还需要一些时间',
        nextNode: 'path_home',
        effects: { player: { health: -5 } }
      },
      {
        id: 'think_isolate',
        text: '不需要任何人，我自己处理',
        nextNode: 'ending_failure_social',
        effects: { player: { health: -10, trust: -20 } }
      }
    ]
  },
  {
    id: 'honest_liming',
    title: '诚实是上策',
    content: `你给李明打了电话，坦白说了自己对AI不太了解的情况。

"兄弟，"李明说，"你能这么说我很佩服。其实leader也没指望马上找到AI专家，主要是看人的态度和学习能力。面试的时候诚实说，但也表达一下你的学习意愿。"

Toca的分析弹了出来："诚实策略长期回报更高。建议在面试中展示你的学习计划和已有的初步成果。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'honest_study',
        text: '在面试前突击学习，展示诚意',
        nextNode: 'interview_prep',
        effects: { player: { health: -10 }, environment: { techChange: 15 } }
      },
      {
        id: 'honest_direct',
        text: '直接去面试，保持诚实',
        nextNode: 'honest_interview',
        effects: { player: { trust: 10 } }
      }
    ]
  },
  {
    id: 'interview_prep',
    title: '面试冲刺',
    content: `接下来三天，你像疯了一样学习。Toca帮你筛选了最核心的知识点，设计了模拟面试问题。

"AI产品经理的核心能力是..."Toca一边讲解一边记录你的掌握程度。

面试前一天晚上，你的脑中塞满了新知识。Toca提醒你："休息也很重要。过度疲劳会影响面试表现。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'prep_rest',
        text: '听Toca的话，早点休息',
        nextNode: 'interview_day',
        effects: { player: { health: 10 } }
      },
      {
        id: 'prep_more',
        text: '再学一会儿，能多记住一点是一点',
        nextNode: 'interview_day_tired',
        effects: { player: { health: -15 }, environment: { techChange: 10 } }
      }
    ]
  },
  {
    id: 'interview_day',
    title: '面试日',
    content: `面试比想象中顺利。你坦诚地说了自己的转型意愿和学习计划，展示了一些Toca帮你准备的思考材料。

面试官点了点头："你的学习能力不错，思维也很清晰。我们愿意给你一个机会，试用期三个月。"

Toca在耳机里小声说："这是一个好结果。建议接受。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'interview_accept',
        text: '感谢并接受这个机会',
        nextNode: 'new_job_start',
        effects: { player: { trust: 10 }, environment: { socialEnv: 5 } }
      },
      {
        id: 'interview_questions',
        text: '问一些关于团队和项目的问题',
        nextNode: 'interview_details',
        effects: { player: { trust: 5 } }
      }
    ]
  },
  {
    id: 'new_job_start',
    title: '新工作',
    content: `你开始了新工作。一切都是新的：新的领域、新的同事、新的挑战。

Toca继续帮你，每天整理学习要点，提醒你重要会议，分析你的工作表现。

"Tom，您已经在新岗位工作一个月了。根据我的评估，您的表现超过了80%的新人。"

你笑了笑，感觉那个被裁员的自己已经是很久以前的事了。`,
    sceneType: 'work',
    choices: [
      {
        id: 'newjob_excell',
        text: '继续努力，争取转正后升职',
        nextNode: 'career_advancement',
        effects: { player: { health: -10 }, environment: { techChange: 10 } }
      },
      {
        id: 'newjob_balance',
        text: '找到工作与生活的平衡',
        nextNode: 'work_life_balance',
        effects: { player: { health: 15, trust: 10 } }
      }
    ]
  },
  {
    id: 'seek_support',
    title: '寻求支持',
    content: `你给家人打了电话，说了最近的困境。电话那头沉默了一会儿。

"孩子，"妈妈说，"实在不行就回来吧，家里永远有你的位置。"

爸爸接过电话："年轻人遇到挫折很正常。你现在做什么选择都不丢人。"

你感到眼眶有些湿润。Toca没有说话，只是静静地陪着。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'support_home',
        text: '回家休整一段时间',
        nextNode: 'return_home',
        effects: { player: { health: 25, resources: -20, trust: 20 } }
      },
      {
        id: 'support_stay',
        text: '留下来继续努力，家人的话给了你力量',
        nextNode: 'family_power',
        effects: { player: { health: 10, trust: 15 } }
      }
    ]
  },
  {
    id: 'return_home',
    title: '回家',
    content: `你回到了老家。熟悉的街道、熟悉的食物、熟悉的唠叨。

没有了城市的压力，你的状态慢慢恢复了。Toca依然每天给你推送学习资料和行业动态，但你看得比以前从容了。

"Tom，"Toca说，"我注意到您的精神状态有了明显改善。也许这是您需要的转折点。"

你看着窗外的老房子，开始思考接下来该怎么办。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'home_restart',
        text: '在老家寻找工作机会',
        nextNode: 'local_job',
        effects: { player: { resources: 5, trust: 10 } }
      },
      {
        id: 'home_online',
        text: '尝试远程工作或线上创业',
        nextNode: 'remote_work',
        effects: { player: { resources: -10 }, environment: { techChange: 10 } }
      },
      {
        id: 'home_rest',
        text: '先彻底休息，不着急做决定',
        nextNode: 'full_rest',
        effects: { player: { health: 20 } }
      }
    ]
  },
  {
    id: 'industry_event',
    title: '行业活动',
    content: `你参加了那场行业活动。会场里人来人往，每个人都在交换名片、讨论机会。

Toca帮你筛选了值得交流的人和公司，提前给你准备了话题。

"去和那边穿蓝色西装的人聊聊，他在招人。"Toca在你的耳机里说。

你走过去，开始了对话。`,
    sceneType: 'work',
    choices: [
      {
        id: 'event_pitch',
        text: '自信地介绍自己',
        nextNode: 'good_impression',
        effects: { player: { trust: 15 }, environment: { partners: 10 } }
      },
      {
        id: 'event_listen',
        text: '多听少说，了解对方需求',
        nextNode: 'listener_approach',
        effects: { player: { trust: 10 } }
      }
    ]
  },
  {
    id: 'salary_negotiate',
    title: '薪资谈判',
    content: `你鼓起勇气提出了自己的期望。面试官微微皱眉。

"我理解你的顾虑，"你说，"但根据我的经验和对岗位的理解，我认为这个要求是合理的。当然，我愿意用表现来证明自己的价值。"

面试官想了想："我们可以这样，基础薪资不变，但如果试用期表现优秀，可以有额外奖励。"

Toca的分析："这是一个折中方案，建议接受。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'negotiate_accept',
        text: '接受这个方案',
        nextNode: 'ending_success_personal',
        effects: { player: { trust: 10 } }
      },
      {
        id: 'negotiate_push',
        text: '再争取一下',
        nextNode: 'push_more',
        effects: { player: { trust: -5 } }
      }
    ]
  },
  {
    id: 'keep_searching',
    title: '继续寻找',
    content: `你拒绝了这份工作，继续寻找更好的机会。

Toca更新了你的求职策略，帮你定位了更高价值的岗位。

"相信自己的价值，"Toca说，"但也要注意资源和时间的平衡。"

两个月后，你收到了另一份offer，薪资比原来高了10%。`,
    sceneType: 'work',
    choices: [
      {
        id: 'search_accept',
        text: '接受这份更好的工作',
        nextNode: 'ending_success_personal',
        effects: { player: { resources: 20, trust: 10 } }
      },
      {
        id: 'search_consider',
        text: '再考虑一下',
        nextNode: 'final_consideration',
        effects: { player: { health: -5 } }
      }
    ]
  },
  {
    id: 'final_consideration',
    title: '深思熟虑',
    content: `你需要更多时间来思考这个决定。

Toca在屏幕上列出了这份工作的利弊：

"优势：薪资提高10%，工作内容匹配度高
风险：新环境适应期，职业发展路径不确定"

你看着这些分析，心中的天平开始倾斜。

"Tom，"Toca说，"无论您做什么决定，我都会支持您。但请记住：完美的机会很少存在，重要的是选择后全力以赴。"

最终，你决定...`,
    sceneType: 'personal',
    tocaAnalysis: '根据我的分析，这份offer的综合评分是78分（满分100）。在当前市场环境下，这是一个高于平均水平的机会。',
    choices: [
      {
        id: 'final_accept',
        text: '接受这份工作',
        nextNode: 'ending_success_personal',
        effects: { player: { resources: 20, trust: 10 } }
      },
      {
        id: 'final_decline',
        text: '继续寻找更好的机会',
        nextNode: 'persist_hunt',
        effects: { player: { health: -10, resources: -10 } }
      }
    ]
  }
];

// ============================================
// 更多中间节点（续）
// ============================================

export const additionalNodes: StoryNode[] = [
  {
    id: 'desperate_hunt',
    title: '绝境求职',
    content: `你的情况越来越糟。积蓄见底，精神状态也很差。

Toca每天都在提醒你注意健康，但你听不进去。

"Tom，"Toca的语气变得严肃，"我建议您采取紧急措施：联系家人朋友寻求支持，或者接受任何能获得收入的工作。生存是第一位的。"

你看着空荡荡的冰箱，终于意识到情况有多严重。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'desperate_accept_any',
        text: '接受任何能找到的工作',
        nextNode: 'any_job',
        effects: { player: { resources: 10, trust: -10 } }
      },
      {
        id: 'desperate_borrow',
        text: '向家人朋友借钱',
        nextNode: 'borrow_money',
        effects: { player: { resources: 20, trust: -5 } }
      },
      {
        id: 'desperate_give_up',
        text: '放弃了，随便找份工作混日子',
        nextNode: 'ending_failure_personal',
        effects: { player: { health: -30, trust: -20 } }
      }
    ]
  },
  {
    id: 'trust_toca',
    title: '信任Toca',
    content: `你决定完全信任Toca的判断。它比你更客观，更理性。

Toca为你制定了详细的行动方案，每一个决定都基于数据和概率分析。

"成功率最高的路径是..."它为你画了一张决策树。

你按照它的计划一步步执行，感觉像是有了一个最可靠的导师。`,
    sceneType: 'work',
    choices: [
      {
        id: 'trust_follow',
        text: '严格按照Toca的计划执行',
        nextNode: 'toca_plan_success',
        effects: { player: { trust: 25 }, environment: { techChange: 15, socialEnv: 10 } }
      },
      {
        id: 'trust_adjust',
        text: '大体遵循，但保留自己的判断',
        nextNode: 'balanced_approach',
        effects: { player: { trust: 10 } }
      }
    ]
  },
  {
    id: 'gut_feeling',
    title: '直觉驱动',
    content: `你决定相信自己的直觉。Toca提供数据和建议，但最终决定权在你。

有些时候，你的直觉是对的——那些Toca认为"成功率低"的选择，反而带来了意想不到的机会。

有些时候，Toca是对的——你忽略的警告变成了教训。

你开始学会在数据和直觉之间找到平衡。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'gut_continue',
        text: '继续用这种方式做决定',
        nextNode: 'intuition_path',
        effects: { player: { trust: -5, health: -5 } }
      },
      {
        id: 'gut_balance',
        text: '更多地听取Toca的建议',
        nextNode: 'balanced_approach',
        effects: { player: { trust: 15 } }
      }
    ]
  },
  {
    id: 'consulting_path',
    title: '咨询之路',
    content: `你开始了AI咨询的尝试。第一个客户是你的前老板——他开的小公司需要AI工具来提高效率。

你用Toca帮他设计了一套方案，效果很好。他推荐了另一个朋友给你。

慢慢地，你有了稳定的客户群。收入不稳定，但比打工自由。`,
    sceneType: 'work',
    choices: [
      {
        id: 'consult_scale',
        text: '扩大规模，招募团队',
        nextNode: 'scale_consulting',
        effects: { player: { resources: -20, trust: 15 }, environment: { partners: 20 } }
      },
      {
        id: 'consult_stay',
        text: '保持小规模，追求质量',
        nextNode: 'boutique_consulting',
        effects: { player: { health: 5, trust: 10 } }
      }
    ]
  },
  {
    id: 'content_path',
    title: '内容创作',
    content: `你开始在网上分享自己的职场经历和转型心得。一开始没人看，但你坚持了下来。

Toca帮你分析热点话题，优化内容结构，找到目标受众。

半年后，你的账号有了几万粉丝。有人开始找你做付费咨询，有人邀请你去讲课。

"这比我预期的好，"Toca说，"您找到了自己的独特价值。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'content_focus',
        text: '专注内容创作，建立个人品牌',
        nextNode: 'personal_brand',
        effects: { player: { trust: 20 }, environment: { partners: 15, techChange: 10 } }
      },
      {
        id: 'content_monetize',
        text: '快速变现，承接商业合作',
        nextNode: 'quick_monetize',
        effects: { player: { resources: 20, trust: -10 } }
      }
    ]
  },
  {
    id: 'freelance_path',
    title: '自由职业',
    content: `你在各大自由职业平台注册了账号，开始接单。

第一个月，收入很少。第二个月，稍微好了一点。第三个月，你接到了一个大项目。

Toca帮你管理项目进度，提醒你合同条款，分析客户信用。

"自由职业需要更强的自律能力，"Toca说，"但您做得不错。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'freelance_continue',
        text: '继续自由职业，享受这种自由',
        nextNode: 'freelance_life',
        effects: { player: { health: 5, resources: 10 } }
      },
      {
        id: 'freelance_stable',
        text: '寻找长期合作，建立稳定收入',
        nextNode: 'stable_freelance',
        effects: { player: { trust: 10 }, environment: { partners: 10 } }
      }
    ]
  },
  {
    id: 'career_advancement',
    title: '职业上升',
    content: `你在新岗位上表现出色。半年后，领导找你谈话。

"你适应得很快，"他说，"有个新项目需要人带，你有兴趣吗？"

Toca的分析："这是一个晋升机会。风险是新项目可能失败，但回报是职业突破。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'advance_accept',
        text: '接受挑战，带领新项目',
        nextNode: 'lead_project',
        effects: { player: { health: -15, trust: 15 }, environment: { partners: 10 } }
      },
      {
        id: 'advance_decline',
        text: '暂时不想太拼，婉拒',
        nextNode: 'steady_path',
        effects: { player: { health: 10 } }
      }
    ]
  },
  {
    id: 'work_life_balance',
    title: '工作生活平衡',
    content: `你找到了节奏。工作日认真工作，周末留给自己。

Toca提醒你："这种平衡很珍贵。很多人在追求成功的过程中失去了它。"

你开始有时间锻炼，有时间见朋友，有时间思考未来。

也许，这才是真正的成功。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'balance_continue',
        text: '保持这种平衡的生活方式',
        nextNode: 'ending_happy_life',
        effects: { player: { health: 15, trust: 10 } }
      },
      {
        id: 'balance_ambition',
        text: '还是想有更大的成就',
        nextNode: 'ambition_return',
        effects: { player: { health: -10, resources: 5 } }
      }
    ]
  },
  {
    id: 'toca_plan_success',
    title: 'Toca的计划成功',
    content: `按照Toca的详细计划，你一步步走向目标。每一步都有数据支撑，每一个选择都经过概率计算。

三个月后，你收到了三个offer。Toca帮你分析了每个选择的长期价值。

"这个offer的三年预期收益最高，"Toca说，"虽然起薪不是最高的。"

你相信它。`,
    sceneType: 'work',
    choices: [
      {
        id: 'toca_choice',
        text: '接受Toca推荐的选择',
        nextNode: 'ending_success_tech',
        effects: { player: { trust: 20 }, environment: { techChange: 20 } }
      },
      {
        id: 'my_choice',
        text: '自己选择另一个',
        nextNode: 'my_preferred_choice',
        effects: { player: { trust: -10, resources: 10 } }
      },
      {
        id: 'toca_together',
        text: '与Toca一起创造新的事业',
        nextNode: 'ending_toca_bond',
        effects: { player: { trust: 30 }, environment: { techChange: 15 } }
      }
    ]
  },
  {
    id: 'balanced_approach',
    title: '平衡之道',
    content: `你学会了在Toca的理性分析和自己的直觉之间找到平衡。

有时你听从它的建议，有时你坚持自己的判断。你们逐渐形成了一种默契。

"Tom，"Toca说，"我注意到我们的决策一致性越来越高了。这说明您在成长。"

你笑了笑。也许，这就是人机协作的最佳状态。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'balanced_job',
        text: '继续求职，找到满意的工作',
        nextNode: 'satisfying_job',
        effects: { player: { health: -5, trust: 15 } }
      },
      {
        id: 'balanced_explore',
        text: '探索其他可能性',
        nextNode: 'explore_more',
        effects: { environment: { techChange: 10, partners: 10 } }
      }
    ]
  },
  {
    id: 'family_power',
    title: '家人的力量',
    content: `家人的支持给了你力量。你重新振作起来，带着新的心态继续求职。

Toca注意到了你的变化："您的精神状态改善了35%，这会直接影响面试表现。"

一周后，你收到了一个面试邀请。这次，你状态很好。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'family_interview',
        text: '全力以赴准备这次面试',
        nextNode: 'good_interview',
        effects: { player: { health: -10 }, environment: { socialEnv: 5 } }
      }
    ]
  },
  {
    id: 'local_job',
    title: '本地工作',
    content: `你在老家开始了新的求职。这里的机会没有大城市多，但竞争也小。

Toca帮你找到了几个本地企业的招聘信息，甚至有些是你不知道存在的。

"这个岗位和您原来的工作相关度不高，但胜在稳定。"Toca分析道。`,
    sceneType: 'work',
    choices: [
      {
        id: 'local_accept',
        text: '接受这份稳定的工作',
        nextNode: 'ending_mediocre_personal',
        effects: { player: { resources: -10, trust: 10 } }
      },
      {
        id: 'local_remote',
        text: '尝试找远程工作',
        nextNode: 'remote_work',
        effects: { player: { resources: -10 }, environment: { techChange: 10 } }
      }
    ]
  },
  {
    id: 'remote_work',
    title: '远程工作',
    content: `你开始寻找远程工作机会。Toca帮你筛选了靠谱的平台和岗位。

远程工作的竞争是全球性的，但也有更多的机会。

经过几轮面试，你获得了一份远程工作offer。薪资比原来低一些，但不用再付城市房租了。`,
    sceneType: 'work',
    choices: [
      {
        id: 'remote_accept',
        text: '接受这份远程工作',
        nextNode: 'ending_freedom_life',
        effects: { player: { resources: 15, health: 10, trust: 5 } }
      },
      {
        id: 'remote_negotiate',
        text: '尝试谈更高的薪资',
        nextNode: 'remote_negotiate',
        effects: { player: { trust: 5 } }
      }
    ]
  },
  {
    id: 'remote_negotiate',
    title: '薪资谈判',
    content: `你决定尝试谈判薪资。Toca帮你分析了市场行情和谈判策略。

"根据我的分析，这个岗位的市场薪资范围是..."Toca展示了详细的数据。

你按照Toca的建议，提出了一个合理的薪资要求。

几天后，HR回复说可以适当提高薪资，但达不到你的预期。`,
    sceneType: 'work',
    choices: [
      {
        id: 'negotiate_accept',
        text: '接受提高后的薪资',
        nextNode: 'ending_freedom_life',
        effects: { player: { resources: 20, trust: 10 } }
      },
      {
        id: 'negotiate_decline',
        text: '拒绝，继续寻找其他机会',
        nextNode: 'job_hunt_main',
        effects: { player: { health: -10 } }
      }
    ]
  },
  {
    id: 'full_rest',
    title: '彻底休息',
    content: `你决定给自己一段彻底的休息时间。不找工作，不学习，只是好好生活。

Toca也安静了下来，只是每天帮你记录心情，提醒你注意健康。

"有时候，停下来是为了更好地出发，"Toca说。

三个月后，你感觉自己完全恢复了。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'rest_ready',
        text: '现在准备好重新开始了',
        nextNode: 'new_beginning',
        effects: { player: { health: 30 } }
      }
    ]
  },
  {
    id: 'personal_brand',
    title: '个人品牌',
    content: `你持续输出高质量内容，粉丝越来越多。你的名字开始在圈子里被提起。

有人邀请你写书，有人邀请你做培训，有人邀请你做顾问。

Toca帮你管理这些机会："这个领域的市场需求正在增长，您的定位很好。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'brand_expand',
        text: '扩展业务版图',
        nextNode: 'ending_brilliant_social',
        effects: { player: { resources: 30, trust: 25 }, environment: { partners: 25 } }
      },
      {
        id: 'brand_focused',
        text: '专注于内容质量，不急于扩张',
        nextNode: 'quality_focus',
        effects: { player: { health: 5, trust: 15 } }
      },
      {
        id: 'brand_creator',
        text: '成为全职内容创作者',
        nextNode: 'ending_content_creator',
        effects: { player: { resources: 20, trust: 15 }, environment: { partners: 10 } }
      }
    ]
  },
  {
    id: 'lead_project',
    title: '项目负责人',
    content: `你接手了新项目，带着一个小团队。压力很大，但也很充实。

Toca帮你做项目管理，提醒你关注团队成员的状态，分析项目风险。

项目成功了。你被提拔，薪资涨了50%。`,
    sceneType: 'work',
    choices: [
      {
        id: 'lead_celebrate',
        text: '庆祝这个成功',
        nextNode: 'ending_success_career',
        effects: { player: { trust: 15, resources: 20 } }
      },
      {
        id: 'lead_next',
        text: '已经开始思考下一个挑战',
        nextNode: 'next_challenge',
        effects: { player: { health: -10 }, environment: { techChange: 10 } }
      }
    ]
  },
  {
    id: 'new_beginning',
    title: '重新出发',
    content: `休息过后，你带着新的能量开始了新的尝试。

这次，你更清楚自己想要什么，也更从容地面对挑战。

Toca帮你重新规划了求职策略。一切都在稳步推进。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'new_path_job',
        text: '寻找一份合适的工作',
        nextNode: 'satisfying_job',
        effects: { player: { health: -5 } }
      },
      {
        id: 'new_path_startup',
        text: '尝试创业',
        nextNode: 'startup_intro',
        effects: { player: { resources: -20 } }
      }
    ]
  },
  {
    id: 'satisfying_job',
    title: '满意的工作',
    content: `你找到了一份满意的工作。薪资不是最高的，但团队氛围好，工作内容有意思。

Toca的评价："这是一个适合长期发展的选择。"

你开始在这份工作中扎根，稳步成长。`,
    sceneType: 'work',
    choices: [
      {
        id: 'satisfy_stay',
        text: '在这里踏实发展',
        nextNode: 'ending_steady_life',
        effects: { player: { health: 10, trust: 15 } }
      }
    ]
  },
  // ============================================
  // 补充缺失的节点
  // ============================================
  {
    id: 'ambition_return',
    title: '野心回归',
    content: `你开始怀念那种奋斗的感觉。平静的生活很舒适，但总觉得少了些什么。

Toca注意到了你的心思："Tom，我观察到您的工作投入度下降了。是不是想寻找新的挑战？"

你承认了。也许，安逸不是你要的答案。`,
    sceneType: 'work',
    choices: [
      {
        id: 'ambition_project',
        text: '寻找新的项目挑战',
        nextNode: 'lead_project',
        effects: { player: { health: -10, trust: 10 } }
      },
      {
        id: 'ambition_change',
        text: '考虑职业转型',
        nextNode: 'pivot_career',
        effects: { player: { resources: -10 } }
      }
    ]
  },
  {
    id: 'any_job',
    title: '接受任何工作',
    content: `你放下身段，接受了一份普通的工作。薪资比原来低很多，但至少能活下去。

Toca："生存是第一位的。这份工作可以解决燃眉之急。"

你开始了新的生活，虽然和预想的不同，但至少有了新的开始。`,
    sceneType: 'work',
    choices: [
      {
        id: 'any_continue',
        text: '踏实做好这份工作',
        nextNode: 'ending_any_job',
        effects: { player: { resources: 10, trust: 5 } }
      },
      {
        id: 'any_look',
        text: '边工作边寻找更好的机会',
        nextNode: 'career_advancement',
        effects: { player: { health: -15 } }
      },
      {
        id: 'any_accept',
        text: '接受现实，找到内心的平静',
        nextNode: 'ending_mediocre_personal',
        effects: { player: { health: 10, trust: 10 } }
      }
    ]
  },
  {
    id: 'borrow_money',
    title: '借钱渡难关',
    content: `你向家人借了一笔钱，暂时缓解了经济压力。

"相信自己，"家人说，"困难是暂时的。"

Toca："您的心理压力降低了，这有助于提高面试表现。建议制定一个明确的求职计划。"

你感到温暖，也感到责任。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'borrow_serious',
        text: '认真执行求职计划',
        nextNode: 'good_interview',
        effects: { player: { health: 10, trust: 10 } }
      }
    ]
  },
  {
    id: 'boutique_consulting',
    title: '精品咨询',
    content: `你保持小规模，专注于服务少数高质量客户。每个项目你都亲力亲为。

收入不算高，但客户满意度很高。口碑传播，更多客户找上门来。

"质量胜过数量，"Toca说，"您的策略是正确的。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'boutique_continue',
        text: '继续这种精品模式，享受生活',
        nextNode: 'ending_happy_life',
        effects: { player: { health: 10, trust: 15 } }
      },
      {
        id: 'boutique_consultant',
        text: '转型为独立AI顾问',
        nextNode: 'ending_consultant',
        effects: { player: { resources: 20, trust: 10 }, environment: { techChange: 10 } }
      }
    ]
  },
  {
    id: 'decline_startup',
    title: '拒绝创业邀请',
    content: `你感谢了朋友的好意，但婉拒了创业邀请。

"我现在需要的是稳定，"你说。

朋友表示理解："没关系，随时欢迎你改变主意。"

Toca："这是一个保守但稳妥的选择。根据分析，您的资源状况不适合承担高风险。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'decline_job',
        text: '继续寻找稳定的工作',
        nextNode: 'satisfying_job',
        effects: { player: { trust: 5 } }
      },
      {
        id: 'decline_consult',
        text: '考虑做独立咨询',
        nextNode: 'consulting_path',
        effects: { player: { trust: 10 } }
      }
    ]
  },
  {
    id: 'explore_more',
    title: '探索更多可能',
    content: `你决定拓宽视野，探索一些以前没考虑过的道路。

Toca帮你分析了各种可能性：远程工作、创业、自由职业、转型...

"每种选择都有风险和收益，"Toca说，"关键是要找到最适合您的。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'explore_remote',
        text: '尝试远程工作',
        nextNode: 'remote_work',
        effects: { player: { trust: 5 } }
      },
      {
        id: 'explore_startup',
        text: '考虑创业',
        nextNode: 'startup_intro',
        effects: { player: { resources: -10 } }
      }
    ]
  },
  {
    id: 'freelance_life',
    title: '自由职业生活',
    content: `你享受着自由职业带来的灵活和自由。可以选择自己感兴趣的项目，可以安排自己的时间。

Toca帮你管理财务，提醒你缴税，帮你规划退休。

"自由需要更强的自律，"Toca说，"您做得很好。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'freelance_happy',
        text: '继续享受这种生活',
        nextNode: 'ending_freedom_life',
        effects: { player: { health: 10, trust: 5 } }
      }
    ]
  },
  {
    id: 'good_impression',
    title: '良好印象',
    content: `面试很顺利。你和面试官聊得很投机，他们对你印象深刻。

"我们会尽快给您答复，"面试官说，"期待能和您共事。"

Toca的分析："根据面试过程中的信号判断，您获得offer的概率是85%。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'good_wait',
        text: '等待结果',
        nextNode: 'ending_success_personal',
        effects: { player: { trust: 10 } }
      }
    ]
  },
  {
    id: 'good_interview',
    title: '顺利的面试',
    content: `面试进行得很顺利。你准备充分，回答流畅，还提出了几个有深度的问题。

面试官频频点头："你对这个行业有深入的理解。"

Toca的分析："您在这次面试中的表现达到了最优水平。预期结果会很积极。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'good_follow',
        text: '等待offer',
        nextNode: 'new_job_start',
        effects: { player: { trust: 15 } }
      }
    ]
  },
  {
    id: 'group_referral_path',
    title: '群内推荐',
    content: `在行业交流群里，你结识了一些志同道合的朋友。其中一个人提到了一个招聘机会。

"我们公司正在招人，你的背景很合适，"他说，"我可以帮你内推。"

Toca："内推的成功率通常是普通投递的3倍。这是一个值得把握的机会。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'group_accept',
        text: '接受内推',
        nextNode: 'referral_interview',
        effects: { player: { trust: 10 }, environment: { partners: 10 } }
      }
    ]
  },
  {
    id: 'honest_interview',
    title: '坦诚面试',
    content: `你决定坦诚地表达自己的情况。面试官听后点了点头。

"我欣赏你的坦诚，"他说，"很多人会试图掩盖自己的困境。"

面试官想了想："虽然你现在处于困难时期，但我相信你的能力。我们愿意给你一个机会。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'honest_accept',
        text: '感谢并接受这个机会',
        nextNode: 'new_job_start',
        effects: { player: { trust: 20 } }
      },
      {
        id: 'honest_decline',
        text: '这个机会不太适合，坚持寻找更合适的',
        nextNode: 'ending_success_moral',
        effects: { player: { health: -5, trust: 15 } }
      }
    ]
  },
  {
    id: 'interview_day_tired',
    title: '疲惫面试',
    content: `面试那天，你状态很差。连续几周的求职让你身心俱疲。

面试官注意到了："你还好吗？看起来很累。"

你勉强完成了面试，但表现不如平时。

Toca："您的状态影响了表现。建议您注意休息。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'tired_rest',
        text: '先休息调整状态',
        nextNode: 'full_rest',
        effects: { player: { health: -10 } }
      },
      {
        id: 'tired_continue',
        text: '继续坚持求职',
        nextNode: 'desperate_hunt',
        effects: { player: { health: -20 } }
      }
    ]
  },
  {
    id: 'interview_details',
    title: '面试详情',
    content: `面试官详细介绍了岗位要求和公司情况。

"这个岗位需要..."他列出了具体要求。

Toca实时分析："您的匹配度是75%。有一些技能差距，但可以通过学习弥补。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'details_confident',
        text: '表现出自信',
        nextNode: 'good_interview',
        effects: { player: { trust: 5 } }
      },
      {
        id: 'details_honest',
        text: '坦诚表达自己的情况',
        nextNode: 'honest_interview',
        effects: { player: { trust: 10 } }
      },
      {
        id: 'details_values',
        text: '询问公司价值观，表达自己的原则立场',
        nextNode: 'ending_brilliant_moral',
        effects: { player: { trust: 25 }, environment: { socialEnv: 10 } }
      }
    ]
  },
  {
    id: 'intuition_path',
    title: '直觉之路',
    content: `你继续依靠直觉做决定。有时对，有时错。

但慢慢地，你开始理解自己的直觉——它不是盲目的，而是经验的积累。

Toca："您的直觉准确率在提升。这说明您在学习。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'intuition_continue',
        text: '继续这种决策方式',
        nextNode: 'satisfying_job',
        effects: { player: { trust: 5 } }
      }
    ]
  },
  {
    id: 'listener_approach',
    title: '倾听者策略',
    content: `在社交场合，你选择做一个倾听者。不急于表现自己，而是认真听取别人的想法。

人们喜欢和你聊天，因为你让他们感到被理解。

"Tom是个很好的倾听者，"有人这样评价你。

Toca："倾听是一种被低估的社交能力。您的策略很聪明。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'listener_build',
        text: '继续建立人际关系',
        nextNode: 'network_master',
        effects: { player: { trust: 15 }, environment: { partners: 15 } }
      }
    ]
  },
  {
    id: 'my_preferred_choice',
    title: '自己的选择',
    content: `你选择了另一个offer，虽然Toca分析它的长期收益不是最高的，但你更喜欢这个方向。

"这是您的选择，"Toca说，"我会全力支持。"

你开始了新的工作，心里有一种掌控自己命运的满足感。`,
    sceneType: 'work',
    choices: [
      {
        id: 'my_continue',
        text: '在新的道路上前进',
        nextNode: 'career_advancement',
        effects: { player: { trust: 5 } }
      }
    ]
  },
  {
    id: 'network_master',
    title: '人脉高手',
    content: `你逐渐建立了一个优质的人脉网络。不是那种泛泛之交，而是真正能互相帮助的朋友。

Toca帮你维护这些关系："人际关系需要持续投入。我帮您设置定期联系提醒。"

你发现，当你需要帮助时，总有朋友愿意伸出援手。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'master_use',
        text: '借助人脉寻找工作机会',
        nextNode: 'referral_interview',
        effects: { player: { trust: 10 }, environment: { partners: 10 } }
      },
      {
        id: 'master_community',
        text: '回馈社区，帮助更多求职者',
        nextNode: 'ending_community_contributor',
        effects: { player: { trust: 25 }, environment: { partners: 15 } }
      },
      {
        id: 'master_success',
        text: '用人脉成就事业',
        nextNode: 'ending_success_social',
        effects: { player: { resources: 15, trust: 15 }, environment: { partners: 20 } }
      }
    ]
  },
  {
    id: 'next_challenge',
    title: '下一个挑战',
    content: `项目成功后，你已经开始思考下一步。

Toca："您的职业发展态势良好。可以考虑更大的挑战。"

你开始寻找新的机会，不想让自己停留在舒适区。`,
    sceneType: 'work',
    choices: [
      {
        id: 'next_advance',
        text: '追求更高的职位',
        nextNode: 'career_advancement',
        effects: { player: { health: -10, trust: 10 } }
      },
      {
        id: 'next_explore',
        text: '探索新的领域',
        nextNode: 'pivot_career',
        effects: { player: { resources: -5 } }
      }
    ]
  },
  {
    id: 'pivot_career',
    title: '职业转型',
    content: `你开始考虑转换赛道。也许是时候尝试一些新的领域了。

Toca帮你分析了转行的可行性："您的核心能力可以迁移，但需要学习新的行业知识。"

这是一个风险，也是一个机会。`,
    sceneType: 'work',
    choices: [
      {
        id: 'pivot_study',
        text: '先学习再转型',
        nextNode: 'skill_ai_path',
        effects: { player: { resources: -10, trust: 10 } }
      },
      {
        id: 'pivot_direct',
        text: '直接尝试新领域',
        nextNode: 'satisfying_job',
        effects: { player: { health: -10 } }
      }
    ]
  },
  {
    id: 'push_more',
    title: '加把劲',
    content: `你决定加大求职力度。每天投更多的简历，参加更多的面试。

Toca帮你优化简历，模拟面试，分析岗位匹配度。

"努力不一定会成功，但不努力一定不会成功，"Toca说。

你的日程排得满满的，身体有些吃不消。`,
    sceneType: 'work',
    choices: [
      {
        id: 'push_continue',
        text: '继续坚持',
        nextNode: 'interview_day',
        effects: { player: { health: -15, trust: 10 } }
      },
      {
        id: 'push_slow',
        text: '调整节奏，注意身体',
        nextNode: 'balanced_approach',
        effects: { player: { health: 10 } }
      }
    ]
  },
  {
    id: 'quality_focus',
    title: '专注质量',
    content: `你坚持内容质量，不追求数量。更新频率不高，但每篇都是精品。

粉丝增长不快，但忠诚度很高。他们信任你的内容。

"慢就是快，"Toca说，"您的策略是正确的。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'quality_continue',
        text: '继续深耕内容，影响更多人',
        nextNode: 'ending_brilliant_social',
        effects: { player: { trust: 20 }, environment: { partners: 10 } }
      },
      {
        id: 'quality_happy',
        text: '找到内心的满足，享受简单幸福',
        nextNode: 'ending_brilliant_personal',
        effects: { player: { health: 20, trust: 15 } }
      }
    ]
  },
  {
    id: 'quick_monetize',
    title: '快速变现',
    content: `你开始承接商业合作，收入明显增加。但粉丝开始抱怨内容变水了。

Toca："您需要平衡商业化和内容质量。过度变现会损害长期价值。"

你陷入了思考。`,
    sceneType: 'work',
    choices: [
      {
        id: 'monetize_slow',
        text: '减少商业合作，专注内容',
        nextNode: 'quality_focus',
        effects: { player: { resources: -10, trust: 10 } }
      },
      {
        id: 'monetize_continue',
        text: '继续追求收入',
        nextNode: 'ending_mediocre_personal',
        effects: { player: { resources: 20, trust: -20 } }
      },
      {
        id: 'monetize_compromise',
        text: '在理想与现实之间妥协',
        nextNode: 'ending_mediocre_moral',
        effects: { player: { resources: 15, trust: -10 } }
      },
      {
        id: 'monetize_sacrifice',
        text: '为钱放弃原则，接受所有商业合作',
        nextNode: 'ending_failure_moral',
        effects: { player: { resources: 30, trust: -30 } }
      }
    ]
  },
  {
    id: 'referral_interview',
    title: '内推面试',
    content: `朋友的内推帮你获得了面试机会。面试官对你有良好的第一印象。

"朋友推荐你，说你能力很强，"面试官说。

你认真准备了这次面试，希望不辜负朋友的信任。`,
    sceneType: 'work',
    choices: [
      {
        id: 'referral_prepare',
        text: '全力以赴准备面试',
        nextNode: 'good_interview',
        effects: { player: { health: -10, trust: 15 } }
      }
    ]
  },
  {
    id: 'relocate_choice',
    title: '搬迁选择',
    content: `你收到了一个很好的offer，但需要搬到另一个城市。

Toca帮你分析了各种因素：薪资涨幅、生活成本、职业发展...

"这是一个机会，但也是挑战，"Toca说，"需要您自己权衡。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'relocate_accept',
        text: '接受offer，搬迁',
        nextNode: 'new_job_start',
        effects: { player: { resources: -10, health: -10, trust: 10 } }
      },
      {
        id: 'relocate_decline',
        text: '拒绝，留在原地',
        nextNode: 'local_job',
        effects: { player: { trust: -5 } }
      }
    ]
  },
  {
    id: 'sales_job',
    title: '销售工作',
    content: `你尝试了一份销售工作。薪资结构是底薪加提成，上限很高。

但销售需要完全不同的技能。你的技术背景在这里优势有限。

Toca："您可以尝试，但根据您的性格分析，这份工作的匹配度不高。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'sales_try',
        text: '努力适应这份工作',
        nextNode: 'any_job',
        effects: { player: { health: -15, trust: -5 } }
      },
      {
        id: 'sales_quit',
        text: '承认不适合，寻找其他机会',
        nextNode: 'satisfying_job',
        effects: { player: { trust: 5 } }
      }
    ]
  },
  {
    id: 'scale_consulting',
    title: '扩大咨询规模',
    content: `你招募了几个伙伴，开始承接更大的项目。收入增加了，但管理压力也来了。

Toca帮你做团队管理，提醒你关注现金流，分析项目风险。

"创业和管理需要不同的能力，"Toca说，"您在学习中。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'scale_continue',
        text: '继续扩大规模',
        nextNode: 'startup_success_check',
        effects: { player: { health: -15, resources: 20 }, environment: { partners: 20 } }
      },
      {
        id: 'scale_steady',
        text: '保持当前规模',
        nextNode: 'boutique_consulting',
        effects: { player: { health: 5 } }
      }
    ]
  },
  {
    id: 'selective_network',
    title: '选择性社交',
    content: `你选择只参加真正有价值的社交活动。虽然机会少了，但每个机会都是高质量的。

Toca："重质不重量是正确的策略。根据数据分析，您的社交效率在提升。"`,
    sceneType: 'personal',
    choices: [
      {
        id: 'selective_continue',
        text: '继续精准社交',
        nextNode: 'network_master',
        effects: { player: { health: 5, trust: 10 } }
      },
      {
        id: 'selective_minimal',
        text: '保持最小社交圈，专注自己',
        nextNode: 'ending_mediocre_social',
        effects: { player: { health: 15, trust: -5 } }
      }
    ]
  },
  {
    id: 'solo_expert',
    title: '独立专家',
    content: `你成为了一个细分领域的独立专家。知名度不高，但在圈子里很受认可。

Toca："小而美也是一种成功。您找到了自己的生态位。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'solo_continue',
        text: '继续深耕这个领域',
        nextNode: 'ending_success_tech',
        effects: { player: { trust: 15 } }
      },
      {
        id: 'solo_brilliant',
        text: '成为技术先驱，引领行业发展',
        nextNode: 'ending_brilliant_tech',
        effects: { player: { resources: 25, trust: 20 }, environment: { techChange: 25 } }
      },
      {
        id: 'solo_share',
        text: '免费分享知识，帮助更多人',
        nextNode: 'ending_moral_transformation',
        effects: { player: { trust: 30 }, environment: { partners: 15 } }
      }
    ]
  },
  {
    id: 'stable_freelance',
    title: '稳定自由职业',
    content: `你建立了几个长期合作的客户，收入变得稳定。

Toca："您的策略很成功。自由职业不一定意味着不稳定。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'stable_enjoy',
        text: '享受这种稳定与自由',
        nextNode: 'ending_freedom_life',
        effects: { player: { health: 10, trust: 10 } }
      }
    ]
  },
  {
    id: 'startup_negotiate',
    title: '创业谈判',
    content: `你和创始团队谈判股权和职责。Toca帮你分析了合同条款，提醒你注意风险点。

"这个条款有陷阱，"Toca指出，"建议修改。"

谈判持续了几天，最终你获得了一个合理的条件。`,
    sceneType: 'work',
    choices: [
      {
        id: 'startup_join_deal',
        text: '接受条件，加入创业',
        nextNode: 'startup_journey',
        effects: { player: { resources: -10, trust: 10 }, environment: { partners: 15 } }
      }
    ]
  },
  {
    id: 'startup_pivot',
    title: '创业转型',
    content: `原来的方向走不通了，团队决定转型。这是一个艰难的决定。

Toca帮你分析新方向的可行性，评估资源消耗速度。

"转型风险很高，但留在原地风险更大，"Toca说。`,
    sceneType: 'work',
    choices: [
      {
        id: 'pivot_continue',
        text: '继续跟随团队转型',
        nextNode: 'startup_success_check',
        effects: { player: { resources: -15, health: -10 }, environment: { techChange: 15 } }
      },
      {
        id: 'pivot_exit',
        text: '退出创业，寻找其他机会',
        nextNode: 'satisfying_job',
        effects: { player: { trust: 5 } }
      }
    ]
  },
  {
    id: 'startup_success_check',
    title: '创业进展',
    content: `时间过去了几个月，创业项目有了初步进展。

Toca："根据当前数据，项目的存活率是60%。比大多数创业项目要好。"`,
    sceneType: 'work',
    choices: [
      {
        id: 'success_continue',
        text: '继续努力，争取更大突破',
        nextNode: 'ending_startup_success',
        effects: { player: { health: -10, resources: 30 }, environment: { partners: 15 } }
      },
      {
        id: 'success_social',
        text: '用创业经历影响他人',
        nextNode: 'ending_brilliant_social',
        effects: { player: { health: 5, trust: 20 }, environment: { partners: 10 } }
      }
    ]
  },
  {
    id: 'steady_path',
    title: '稳定之路',
    content: `你选择了一条稳定的道路。不求大富大贵，但求心安。

Toca："这也是一种成功。不是每个人都需要成为创业者或高管。"

你开始了平淡但稳定的生活。`,
    sceneType: 'personal',
    choices: [
      {
        id: 'steady_continue',
        text: '继续这种稳定的生活',
        nextNode: 'ending_steady_life',
        effects: { player: { health: 10, trust: 10 } }
      }
    ]
  }
];

// ============================================
// 合并所有故事节点
// ============================================

export const allStoryNodes: StoryNode[] = [
  ...introNodes,
  ...homePathNodes,
  ...rushPathNodes,
  ...socialPathNodes,
  ...skillPathNodes,
  ...jobHuntNodes,
  ...networkNodes,
  ...startupNodes,
  ...transitionNodes,
  ...additionalNodes
];

// 获取节点
export const getNodeById = (id: string): StoryNode | undefined => {
  return allStoryNodes.find(node => node.id === id);
};
