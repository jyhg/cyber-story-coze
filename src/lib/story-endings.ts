import { Ending, GameStats, INITIAL_PLAYER_STATS, INITIAL_ENVIRONMENT } from './game-types';

// ============================================
// 结局节点（20+个）
// 按矩阵分类：个人幸福/社会影响/技术变革/道德抉择 × 失败/平庸/成功/辉煌
// ============================================

// 辅助函数：创建基础GameStats
const createStats = (player: Partial<typeof INITIAL_PLAYER_STATS>, env: Partial<typeof INITIAL_ENVIRONMENT> = {}): GameStats => ({
  player: { ...INITIAL_PLAYER_STATS, ...player },
  environment: { ...INITIAL_ENVIRONMENT, ...env }
});

// ============================================
// 个人幸福维度
// ============================================

export const personalEndings: Ending[] = [
  // 失败
  {
    id: 'ending_failure_personal',
    title: '结局：迷失自我',
    content: `你在求职的焦虑中耗尽了自己。每一天都是压力，每一次被拒都是打击。

最后，你接受了任何能找到的工作——一份与你毫无关系的工作。

你每天机械地上班下班，不再思考未来。Toca的提醒变成了背景噪音。

也许某天，你会重新找到方向。但现在，你只是一个疲惫的影子。`,
    isEnding: true,
    endingType: { level: 'failure', dimension: 'personal' },
    sceneType: 'personal',
    summary: '在求职压力中迷失了自己，接受了不适合的工作',
    statsSnapshot: createStats({ health: 20, resources: 30, trust: 20 }),
    choices: []
  },
  // 平庸
  {
    id: 'ending_mediocre_personal',
    title: '结局：安稳生活',
    content: `你回到了老家，找到了一份稳定的工作。

薪水不高，但生活成本低；工作不累，但也没有激情。

你有了更多时间陪伴家人，有了自己的小天地。Toca依然每天帮你整理信息，但更多是生活助手而非职业顾问。

有时候你会想起那个在写字楼里的自己，那个在深夜加班的自己。

但现在，你拥有了平静。`,
    isEnding: true,
    endingType: { level: 'mediocre', dimension: 'personal' },
    sceneType: 'personal',
    summary: '回到老家，找到了稳定但没有激情的工作',
    statsSnapshot: createStats({ health: 75, resources: 45, trust: 60 }, { socialEnv: 40, techChange: 20 }),
    choices: []
  },
  // 成功
  {
    id: 'ending_success_personal',
    title: '结局：重新起航',
    content: `你成功转型，找到了一份新工作。

薪资比以前略低，但这是你真正感兴趣的领域。每天上班不再是负担，而是期待。

Toca依然是你的伙伴，帮你学习新技能，规划职业发展。

你不再是那个被裁员的失落者，而是一个主动选择改变的人。

失业曾是危机，现在成了转机。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'personal' },
    sceneType: 'work',
    summary: '成功转型到新领域，找到了满意的工作',
    statsSnapshot: createStats({ health: 70, resources: 55, trust: 65 }, { techChange: 50, socialEnv: 55 }),
    choices: []
  },
  // 辉煌
  {
    id: 'ending_brilliant_personal',
    title: '结局：幸福人生',
    content: `你找到了真正属于自己的路。

也许不是传统意义上的"成功"，但你有了健康、有了朋友、有了对生活的热爱。

Toca见证了你从谷底到今天的全过程。"Tom，"它说，"您的幸福感指数达到了历史最高。"

你看着窗外的阳光，回想起那段艰难的日子。如果没有那次失业，你永远不会知道幸福可以这么简单。

有时候，失去是另一种获得。`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'personal' },
    sceneType: 'personal',
    summary: '找到了真正的幸福，健康、友情、对生活的热爱',
    statsSnapshot: createStats({ health: 95, resources: 50, trust: 85 }, { socialEnv: 60 }),
    choices: []
  },
  // 额外：快乐生活
  {
    id: 'ending_happy_life',
    title: '结局：简单幸福',
    content: `你选择了平衡的生活。

工作只是为了生活，而不是生活的全部。你有时间运动，有时间见朋友，有时间发呆。

Toca提醒你："这种平衡很珍贵。根据我的数据，只有23%的人能在工作中保持这种状态。"

你笑了笑。也许，这就是最珍贵的成功。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'personal' },
    sceneType: 'personal',
    summary: '选择了工作与生活的平衡，找到了简单的幸福',
    statsSnapshot: createStats({ health: 90, resources: 50, trust: 70 }),
    choices: []
  },
  // 额外：自由生活
  {
    id: 'ending_freedom_life',
    title: '结局：自由人生',
    content: `远程工作改变了你的生活。

你不再需要挤地铁，不再需要面对办公室政治。你可以在任何地方工作，用任何方式工作。

Toca帮你管理时间，提醒你保持健康，但它从不催促你。

"自由需要自律，"Toca说，"您做得很好。"

你看着窗外的风景，终于明白——自由不是逃避，而是选择。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'personal' },
    sceneType: 'personal',
    summary: '远程工作带来了真正的自由',
    statsSnapshot: createStats({ health: 85, resources: 60, trust: 55 }, { techChange: 55 }),
    choices: []
  },
  // 额外：稳步人生
  {
    id: 'ending_steady_life',
    title: '结局：稳步前行',
    content: `你找到了适合自己的节奏。

不快不慢，不急不躁。每一步都走得踏实，每一天都过得充实。

Toca依然陪伴着你，但你们的关系已经从"导师和学生"变成了"伙伴"。

"您教会了我，"Toca说，"成功不是只有一种定义。"

你点头。这就是你想要的人生。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'personal' },
    sceneType: 'personal',
    summary: '找到了适合自己的生活节奏',
    statsSnapshot: createStats({ health: 80, resources: 55, trust: 75 }),
    choices: []
  }
];

// ============================================
// 社会影响维度
// ============================================

export const socialEndings: Ending[] = [
  // 失败
  {
    id: 'ending_failure_social',
    title: '结局：孤立无援',
    content: `失业让你与很多人的关系变得疏远。你不愿意求助，也不愿意社交。

Toca的提醒你经常忽略，朋友的消息你经常不回。

最后，你发现自己越来越孤独。即使找到了工作，那种孤独感依然存在。

"社交连接是人类的基本需求，"Toca说，"我建议您重新建立联系。"

但你不知道从何开始。`,
    isEnding: true,
    endingType: { level: 'failure', dimension: 'social' },
    sceneType: 'personal',
    summary: '在失业中失去了人际关系，变得孤立',
    statsSnapshot: createStats({ health: 40, resources: 35, trust: 15 }, { partners: 10 }),
    choices: []
  },
  // 平庸
  {
    id: 'ending_mediocre_social',
    title: '结局：普通生活',
    content: `你找到了一份普通的工作，过着普通的生活。

没有特别要好的朋友，也没有特别糟糕的敌人。一切都平平淡淡。

Toca偶尔会提醒你："您的社交网络活跃度较低。"

你知道它说的是对的，但你没有动力改变。普通，也没什么不好。`,
    isEnding: true,
    endingType: { level: 'mediocre', dimension: 'social' },
    sceneType: 'personal',
    summary: '过着普通的社交生活，没有特别深的人际连接',
    statsSnapshot: createStats({ health: 60, resources: 50, trust: 40 }, { partners: 30 }),
    choices: []
  },
  // 成功
  {
    id: 'ending_success_social',
    title: '结局：人脉之力',
    content: `你学会了利用人脉的力量。

那些曾经帮助过你的人，你也帮助了他们。你的朋友圈越来越广，信任越来越多。

Toca帮你管理人脉网络，提醒你维护关系。"您的人脉资产增值了，"它说。

你发现，人脉不是利用，而是互相成就。失业这段经历，让你重新认识了人与人之间的连接。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'social' },
    sceneType: 'personal',
    summary: '建立并维护了有价值的人际网络',
    statsSnapshot: createStats({ health: 65, resources: 55, trust: 80 }, { partners: 70 }),
    choices: []
  },
  // 辉煌
  {
    id: 'ending_brilliant_social',
    title: '结局：影响他人',
    content: `你的故事影响了很多人。

你把自己的经历分享出去，帮助了更多在困境中的人。你的内容被人转发，你的建议被人采纳。

Toca帮你统计："您的分享已经帮助了超过10,000人。"

你没想到，自己的失败可以成为别人的力量。这就是最大的意义。`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'social' },
    sceneType: 'personal',
    summary: '通过分享经历，影响了成千上万的人',
    statsSnapshot: createStats({ health: 70, resources: 70, trust: 90 }, { partners: 80, socialEnv: 65 }),
    choices: []
  },
  // 额外：社区贡献
  {
    id: 'ending_community_contributor',
    title: '结局：社区贡献者',
    content: `你加入了帮助失业者的志愿者团队。

用你的经历和技能，你帮助了很多人度过难关。每一次感谢，都让你感到价值。

Toca记录着你帮助过的人："您已经帮助了234人重新找到工作。"

你找到了新的意义——不只是为了自己，也为了他人。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'social' },
    sceneType: 'personal',
    summary: '成为帮助失业者的志愿者，找到了新的人生意义',
    statsSnapshot: createStats({ health: 75, resources: 45, trust: 85 }, { partners: 75 }),
    choices: []
  }
];

// ============================================
// 技术变革维度
// ============================================

export const techEndings: Ending[] = [
  // 失败
  {
    id: 'ending_failure_tech',
    title: '结局：技术浪潮中被抛弃',
    content: `AI浪潮来得太快，你没能跟上。

你尝试学习，但总是觉得太晚。最后，你只能接受那些不需要技术的工作。

Toca一直陪伴着你，但它也知道：时代变了。

"技术变革是不可逆的，"Toca说，"但您的价值不只在技术。"

你希望它是对的。`,
    isEnding: true,
    endingType: { level: 'failure', dimension: 'tech' },
    sceneType: 'work',
    summary: '在技术变革中落后，接受了不需要技术的工作',
    statsSnapshot: createStats({ health: 45, resources: 40, trust: 30 }, { techChange: 30, competitors: 70 }),
    choices: []
  },
  // 平庸
  {
    id: 'ending_mediocre_tech',
    title: '结局：技术跟随者',
    content: `你学会了使用AI工具，但也仅此而已。

你会用ChatGPT写文案，用AI生成图片，用自动化工具提高效率。你没有成为技术专家，但也没被抛弃。

Toca的评价："您达到了技术应用的平均水平。"

普通，但安全。这就够了。`,
    isEnding: true,
    endingType: { level: 'mediocre', dimension: 'tech' },
    sceneType: 'work',
    summary: '学会了基本的AI工具使用，成为技术跟随者',
    statsSnapshot: createStats({ health: 60, resources: 55, trust: 50 }, { techChange: 50 }),
    choices: []
  },
  // 成功
  {
    id: 'ending_success_tech',
    title: '结局：技术转型',
    content: `你成功转型到了AI领域。

从零开始学习，一步步成为AI应用的实践者。你不再是被动适应的人，而是主动拥抱变化的人。

Toca见证了你从"技术小白"到"AI应用专家"的全过程。"您的学习能力超出预期，"它说。

你成为了团队里最懂AI的人，也成为了最不怕变化的人。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'tech' },
    sceneType: 'work',
    summary: '成功转型到AI领域，成为AI应用专家',
    statsSnapshot: createStats({ health: 55, resources: 60, trust: 60 }, { techChange: 80 }),
    choices: []
  },
  // 辉煌
  {
    id: 'ending_brilliant_tech',
    title: '结局：技术先驱',
    content: `你成为了AI领域的先驱者。

不只是学会使用，你还创造了新的应用。你写的教程被广泛传播，你开发的产品被用户喜爱。

Toca已经不再是你的助手，而是你的合作者。你们一起创造了超越想象的东西。

"Tom，"Toca说，"这是我被创造以来最有意义的存在。"

你改变了人们对AI的看法，也改变了自己的人生。`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'tech' },
    sceneType: 'work',
    summary: '成为AI领域的先驱者，创造了有影响力的产品',
    statsSnapshot: createStats({ health: 50, resources: 80, trust: 70 }, { techChange: 95, partners: 70 }),
    choices: []
  },
  // 额外：技术成功职业
  {
    id: 'ending_success_career',
    title: '结局：职业上升',
    content: `你在新岗位上获得了成功。

项目成功，团队认可，职业上升。你用实力证明了自己不会被时代抛弃。

Toca的数据分析："您的职业竞争力已经超过85%的同龄人。"

你不仅找到了工作，还找到了职业发展的方向。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'tech' },
    sceneType: 'work',
    summary: '在新岗位上获得成功，职业竞争力大幅提升',
    statsSnapshot: createStats({ health: 60, resources: 75, trust: 70 }, { techChange: 65, socialEnv: 60 }),
    choices: []
  }
];

// ============================================
// 道德抉择维度
// ============================================

export const moralEndings: Ending[] = [
  // 失败
  {
    id: 'ending_failure_moral',
    title: '结局：失去原则',
    content: `在失业的压力下，你做出了一些违背原则的选择。

你接受了不合理的要求，你放弃了坚持的价值。你找到了工作，但失去了自己。

Toca默默记录着一切，它没有评判，但你知道它的沉默比任何话都重。

"原则是您的底线，"它最终说，"希望您不要忘记。"

你得到了职位，但失去了尊重——包括对自己的尊重。`,
    isEnding: true,
    endingType: { level: 'failure', dimension: 'moral' },
    sceneType: 'personal',
    summary: '在压力下失去了原则，得到了工作但失去了自我尊重',
    statsSnapshot: createStats({ health: 40, resources: 60, trust: 20 }),
    choices: []
  },
  // 平庸
  {
    id: 'ending_mediocre_moral',
    title: '结局：现实妥协',
    content: `你在理想和现实之间找到了一个中间点。

不是所有的原则都坚持了，但最重要的那些没有放弃。你找到了工作，虽然不是最理想的，但你还能接受自己。

Toca的评价："您在压力下保持了基本的价值底线。这是值得肯定的。"

有时候，生活就是妥协的艺术。`,
    isEnding: true,
    endingType: { level: 'mediocre', dimension: 'moral' },
    sceneType: 'personal',
    summary: '在理想和现实之间妥协，保持了基本的价值底线',
    statsSnapshot: createStats({ health: 55, resources: 55, trust: 50 }),
    choices: []
  },
  // 成功
  {
    id: 'ending_success_moral',
    title: '结局：坚持正义',
    content: `你拒绝了那些违背原则的机会，即使那意味着更长的求职期。

最终，你找到了一份与你价值观相符的工作。薪资也许不是最高的，但你问心无愧。

Toca记录了你拒绝过的每一个不道德的机会："这些选择定义了您是谁。"

你不仅找到了工作，还保住了自己。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'moral' },
    sceneType: 'personal',
    summary: '坚持原则，拒绝了违背价值观的机会，最终找到合适的工作',
    statsSnapshot: createStats({ health: 65, resources: 45, trust: 80 }),
    choices: []
  },
  // 辉煌
  {
    id: 'ending_brilliant_moral',
    title: '结局：价值的胜利',
    content: `你不仅坚持了自己的原则，还影响了其他人。

当你拒绝那个"有问题的"offer时，你把原因告诉了HR。没想到，这引发了公司内部的讨论，最终推动了政策的改变。

Toca分析道："您的一个决定影响了整个组织的价值观。"

你证明了：即使在弱势，原则也有力量。`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'moral' },
    sceneType: 'personal',
    summary: '坚持原则并推动了组织的变革',
    statsSnapshot: createStats({ health: 70, resources: 40, trust: 90 }, { socialEnv: 60 }),
    choices: []
  },
  // 额外：道德牺牲转型
  {
    id: 'ending_moral_transformation',
    title: '结局：道德转型',
    content: `你选择了帮助他人，而不是只顾自己。

你把自己的求职经验整理成免费课程，帮助了无数人。你没有赚到大钱，但你获得了比金钱更珍贵的东西。

Toca统计："您的课程已经帮助了超过50,000人。"

这就是你的答案：有时候，给予比获得更重要。`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'moral' },
    sceneType: 'personal',
    summary: '免费分享经验，帮助了成千上万的求职者',
    statsSnapshot: createStats({ health: 75, resources: 35, trust: 95 }, { partners: 85, socialEnv: 70 }),
    choices: []
  }
];

// ============================================
// 特殊结局
// ============================================

export const specialEndings: Ending[] = [
  {
    id: 'ending_toca_bond',
    title: '结局：人机共生',
    content: `在漫长的求职过程中，你和Toca建立了超越工具的关系。

它不仅是你的助手，更是你的朋友、导师、伙伴。你们的互动创造了意想不到的成果——你找到了工作，而Toca也变得更"聪明"了。

"我从来没有遇到过这样的合作者，"Toca说，"谢谢您教会我什么是信任。"

你不知道AI是否真的有感情，但你知道，这段经历改变了你们两个。`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'tech' },
    sceneType: 'mixed',
    summary: '与AI助手建立了深厚的关系，实现了人机共生',
    statsSnapshot: createStats({ health: 70, resources: 60, trust: 95 }, { techChange: 85 }),
    choices: []
  },
  {
    id: 'ending_startup_success',
    title: '结局：创业成功',
    content: `你加入的创业团队成功了。

产品获得了用户和投资，你从员工变成了合伙人。那些艰苦的日子，那些加班的夜晚，都变成了值得的回忆。

Toca作为团队的"编外成员"，见证了这一切。

"成功是一个概率事件，"Toca说，"但您选择了正确的赌注。"`,
    isEnding: true,
    endingType: { level: 'brilliant', dimension: 'tech' },
    sceneType: 'work',
    summary: '创业成功，从员工变成了合伙人',
    statsSnapshot: createStats({ health: 50, resources: 95, trust: 75 }, { partners: 90, techChange: 80 }),
    choices: []
  },
  {
    id: 'ending_any_job',
    title: '结局：接受现实',
    content: `你接受了任何能找到的工作。

不是你想要的，但这是生存。你每天做着自己不喜欢的事情，换取生活的稳定。

Toca说："这不是终点。您可以继续寻找更好的机会。"

你点点头。也许某天，你会找到真正的方向。`,
    isEnding: true,
    endingType: { level: 'mediocre', dimension: 'personal' },
    sceneType: 'work',
    summary: '为了生存接受了不适合的工作',
    statsSnapshot: createStats({ health: 45, resources: 50, trust: 30 }, { socialEnv: 35 }),
    choices: []
  },
  {
    id: 'ending_content_creator',
    title: '结局：内容创作者',
    content: `你成为了一名全职内容创作者。

你的经历、你的分享、你的真诚，吸引了足够的关注者来支撑你的生活。

Toca帮你管理内容日历，分析数据，但它也说："最重要的不是数据，而是真实。"

你找到了自己的舞台。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'social' },
    sceneType: 'personal',
    summary: '成为全职内容创作者，用经历换取了事业',
    statsSnapshot: createStats({ health: 65, resources: 60, trust: 80 }, { partners: 70, techChange: 55 }),
    choices: []
  },
  {
    id: 'ending_consultant',
    title: '结局：独立顾问',
    content: `你成为了一名独立的AI转型顾问。

你的失业经历变成了你的资本——你比任何人都理解转型的痛苦和方法。

Toca帮你管理客户，分析需求，你们成了最默契的搭档。

"这是我们共同的事业，"Toca说。`,
    isEnding: true,
    endingType: { level: 'success', dimension: 'tech' },
    sceneType: 'work',
    summary: '成为AI转型顾问，用经历帮助其他企业',
    statsSnapshot: createStats({ health: 60, resources: 75, trust: 70 }, { techChange: 75, partners: 65 }),
    choices: []
  }
];

// ============================================
// 合并所有结局
// ============================================

export const allEndings: Ending[] = [
  ...personalEndings,
  ...socialEndings,
  ...techEndings,
  ...moralEndings,
  ...specialEndings
];

// 获取结局
export const getEndingById = (id: string): Ending | undefined => {
  return allEndings.find(ending => ending.id === id);
};

// 根据维度和等级获取结局
export const getEndingByType = (level: string, dimension: string): Ending | undefined => {
  return allEndings.find(ending => 
    ending.endingType.level === level && ending.endingType.dimension === dimension
  );
};
