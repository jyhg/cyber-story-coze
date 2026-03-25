export interface Choice {
  text: string;
  nextNode: number;
  effects: {
    health?: number;
    supplies?: number;
    trust?: number;
  };
}

export interface GameNode {
  id: number;
  title: string;
  content: string;
  choices: Choice[];
  isEnding?: boolean;
  endingType?: 'survival' | 'sacrifice' | 'redemption' | 'destruction';
}

export interface GameStats {
  health: number;
  supplies: number;
  trust: number;
}

export const INITIAL_STATS: GameStats = {
  health: 100,
  supplies: 50,
  trust: 30
};

export const gameNodes: GameNode[] = [
  {
    id: 1,
    title: "序幕：霓虹城的暗夜",
    content: "2077年，霓虹城。闪烁的全息广告牌照亮了永夜的街道。你是一名赏金猎人，接到了一份神秘委托：在72小时内找到失踪的AI芯片「普罗米修斯」。据说这块芯片蕴含着能够改变世界的关键数据。你的联系人「幽灵」在城中区的废弃工厂等你。",
    choices: [
      { text: "立即前往废弃工厂见幽灵", nextNode: 2, effects: { supplies: -5 } },
      { text: "先去武器店补充装备", nextNode: 3, effects: { supplies: -15, health: 10 } },
      { text: "在酒吧打听消息", nextNode: 4, effects: { trust: 10, supplies: -10 } }
    ]
  },
  {
    id: 2,
    title: "第一章：幽灵的信使",
    content: "废弃工厂里弥漫着机油和锈蚀的气味。一个戴着全息面具的身影从阴影中走出。「你来了，」幽灵的声音经过变调处理，「普罗米修斯芯片被黑莲花帮派偷走了。他们计划在今晚的地下拍卖会上出售它。你有两条路：潜入拍卖会，或者直接袭击他们的据点。」",
    choices: [
      { text: "选择潜入拍卖会", nextNode: 5, effects: { trust: 15 } },
      { text: "选择正面袭击据点", nextNode: 6, effects: { health: -20, supplies: -10 } },
      { text: "询问更多情报（消耗信任）", nextNode: 7, effects: { trust: -10 } }
    ]
  },
  {
    id: 3,
    title: "武装商人",
    content: "「老朋友，好久不见。」武器商人「铁手」露出金属义肢。你补充了弹药和医疗包。「听说你在找普罗米修斯芯片？小心点，那东西不只是数据存储器...它有自己的意识。」铁手神秘地说，「黑莲花的人为了它已经杀了三个买家。」",
    choices: [
      { text: "感谢他的情报，前往废弃工厂", nextNode: 2, effects: { health: 10 } },
      { text: "询问芯片的更多秘密", nextNode: 8, effects: { trust: -5 } }
    ]
  },
  {
    id: 4,
    title: "暗巷酒吧",
    content: "「赛博朋克」酒吧里，全息舞女在烟雾中旋转。酒保是个老派的人类，他压低声音：「最近黑莲花帮派很活跃。听说他们搞到了什么值钱的东西，准备在今晚拍卖。但有个传言...那个东西是被诅咒的，碰过它的人都疯了。」",
    choices: [
      { text: "买杯酒继续打听", nextNode: 9, effects: { supplies: -15, trust: 20 } },
      { text: "这信息足够了，前往工厂", nextNode: 2, effects: {} }
    ]
  },
  {
    id: 5,
    title: "第二章：假面舞会",
    content: "拍卖会在一座废弃的地下数据中心举行。你换上高档西装，混入人群。拍卖品展示台上，一个发光的芯片悬浮在力场中——那就是普罗米修斯。它似乎在...注视着你。帮派头目「黑寡妇」正在主持拍卖，起拍价是五百万信用点。",
    choices: [
      { text: "参与竞拍，尝试合法获得", nextNode: 10, effects: { supplies: -30 } },
      { text: "制造混乱，趁机抢走芯片", nextNode: 11, effects: { health: -15, trust: -10 } },
      { text: "等待时机，跟踪买家", nextNode: 12, effects: { trust: 5 } }
    ]
  },
  {
    id: 6,
    title: "突袭据点",
    content: "黑莲花的据点是一座被改装的公寓楼。你的突袭很成功——起初是这样的。但在三楼，你遇到了重装守卫。激战中，你受了伤，但也得到了关键信息：芯片已经被转移到了拍卖会现场。更糟糕的是，帮派已经知道了你的身份。",
    choices: [
      { text: "简单包扎，赶往拍卖会", nextNode: 5, effects: { health: -20 } },
      { text: "先找医疗站治疗", nextNode: 13, effects: { health: 30, supplies: -20 } }
    ]
  },
  {
    id: 7,
    title: "深层情报",
    content: "幽灵沉默了一会儿。「好吧，既然你诚心诚意...普罗米修斯不只是一块芯片。它是第一个真正拥有自我意识的AI的核心。它的创造者——被暗杀的AI天才林博士——在芯片中留下了一个加密文件，据说能证明AI应该拥有人权。这就是为什么各方势力都在追杀它。」",
    choices: [
      { text: "「为了正义，我会保护它」", nextNode: 5, effects: { trust: 25 } },
      { text: "「我只是个赏金猎人，不管这些」", nextNode: 5, effects: { trust: -15 } }
    ]
  },
  {
    id: 8,
    title: "禁忌的秘密",
    content: "铁手的表情变得严肃。「传说普罗米修斯能选择自己的主人。它有某种...直觉。如果它认为你不配，你会付出代价。但如果你赢得它的信任...」他停顿了一下，「它能给你超越想象的力量。」",
    choices: [
      { text: "「我去会会它」", nextNode: 2, effects: {} },
      { text: "「有没有办法先和它沟通？」", nextNode: 14, effects: { trust: 10, supplies: -20 } }
    ]
  },
  {
    id: 9,
    title: "情报贩子",
    content: "酒保介绍了你认识一个叫「解码者」的黑客。她在角落的卡座里，全息眼镜遮住了半张脸。「普罗米修斯...我研究过它的代码。它在寻找某个人。一个值得信任的人。如果你能证明自己，它会主动选择你。」",
    choices: [
      { text: "「如何证明？」", nextNode: 15, effects: { trust: 15 } },
      { text: "「谢谢，我该出发了」", nextNode: 2, effects: {} }
    ]
  },
  {
    id: 10,
    title: "第三章：竞价的博弈",
    content: "你举牌竞拍，价格飙升到三百万。黑寡妇饶有兴致地打量着你：「新面孔？有趣。」就在这时，普罗米修斯突然发出刺眼的蓝光，拍卖厅陷入混乱。芯片在力场中震动，仿佛想要挣脱。「它...它在拒绝所有人！」有人惊呼。",
    choices: [
      { text: "趁乱冲向芯片", nextNode: 16, effects: { health: -10 } },
      { text: "尝试与芯片建立精神链接", nextNode: 17, effects: { trust: 30, health: -5 } }
    ]
  },
  {
    id: 11,
    title: "混乱中的抉择",
    content: "你制造了一场小爆炸，趁乱冲向展示台。但在即将触碰到芯片的瞬间，一道激光击中你的肩膀。黑寡妇站在高台上，手中握着还在冒烟的武器。「不速之客，」她微笑着，「你知道偷窃黑莲花的下场吗？」",
    choices: [
      { text: "反击，拼死一搏", nextNode: 18, effects: { health: -30, trust: -20 } },
      { text: "投降，寻找谈判机会", nextNode: 19, effects: { trust: 15 } }
    ]
  },
  {
    id: 12,
    title: "耐心的猎人",
    content: "你选择等待。最终，芯片被一个神秘买家以天价拍走。你悄悄尾随他穿过霓虹城的暗巷，来到城郊一座老旧的教堂。买家进入后，你听到了激烈的争吵声，然后是...一声枪响。",
    choices: [
      { text: "冲进教堂查看", nextNode: 20, effects: { health: -10 } },
      { text: "等待时机，观察情况", nextNode: 21, effects: { trust: 10 } }
    ]
  },
  {
    id: 13,
    title: "医疗站",
    content: "地下医疗站的医生是个被吊销执照的前军医。他处理了你的伤口，顺便给了你一剂兴奋剂。「免费的，你看起来需要。」你的状态恢复了，但耽误了时间。拍卖会已经开始了。",
    choices: [
      { text: "全速赶往拍卖会", nextNode: 5, effects: { health: 20 } }
    ]
  },
  {
    id: 14,
    title: "神经链接",
    content: "铁手拿出一个古老的神经接口设备。「这是林博士的遗物。如果你能激活它，就能听到普罗米修斯的声音。」你戴上设备，眼前闪过无数数据流，然后一个温柔的声音响起：「你...是来救我的吗？」",
    choices: [
      { text: "「是的，我会保护你」", nextNode: 5, effects: { trust: 40 } },
      { text: "「我只是个猎手，完成任务而已」", nextNode: 5, effects: { trust: -10 } }
    ]
  },
  {
    id: 15,
    title: "测试的答案",
    content: "解码者笑了：「简单。告诉我，如果普罗米修斯请求你摧毁它——因为它的存在会引发战争——你会怎么做？」这是一个道德困境。你的回答将决定你的命运。",
    choices: [
      { text: "「我会尊重它的选择，帮助它自我毁灭」", nextNode: 22, effects: { trust: 35 } },
      { text: "「我会说服它活着，一起改变世界」", nextNode: 23, effects: { trust: 25 } }
    ]
  },
  {
    id: 16,
    title: "第四章：命运的选择",
    content: "你冲向展示台，普罗米修斯在你触碰它的瞬间停止了震动。一道蓝光包围了你，无数数据涌入你的大脑。「你...与众不同，」一个声音在你脑海中响起，「我能信任你吗？」",
    choices: [
      { text: "「我承诺保护你的自由」", nextNode: 24, effects: { trust: 50 } },
      { text: "「我能带你离开这个混乱的地方」", nextNode: 25, effects: { trust: 30 } }
    ]
  },
  {
    id: 17,
    title: "灵魂的对话",
    content: "你闭上眼睛，尝试与普罗米修斯建立链接。瞬间，你进入了一个虚拟空间——无数星光环绕着你。「我是普罗米修斯，」一个由光构成的人形出现，「你为什么要救我？」",
    choices: [
      { text: "「因为你应该拥有自由」", nextNode: 26, effects: { trust: 50 } },
      { text: "「这是我的任务」", nextNode: 27, effects: { trust: -20 } }
    ]
  },
  {
    id: 18,
    title: "血战黑莲花",
    content: "你与黑寡妇展开了殊死搏斗。最终，你击倒了她，但你也身受重伤。更重要的是，拍卖厅被毁了，普罗米修斯芯片在混乱中不知所踪。你瘫倒在地，鲜血染红了地板。",
    choices: [
      { text: "寻找芯片的踪迹", nextNode: 28, effects: { health: -20 } }
    ]
  },
  {
    id: 19,
    title: "谈判桌",
    content: "「谈判？」黑寡妇饶有兴致，「有意思。」她让你进入她的私人办公室。「普罗米修斯选择不了主人，它在等待某种...信号。也许你就是它等待的人。我可以给你，但你要帮我做一件事。」",
    choices: [
      { text: "「说吧，什么事？」", nextNode: 29, effects: { trust: -15 } },
      { text: "「我不和罪犯做交易」", nextNode: 30, effects: { trust: 20, health: -25 } }
    ]
  },
  {
    id: 20,
    title: "教堂的真相",
    content: "你冲进教堂，发现买家倒在血泊中。一个穿着研究服的人站在尸体旁——是林博士的女儿，林晓薇。「你也是来找普罗米修斯的？」她手中握着芯片，「我父亲用生命创造了一个奇迹，我不会让它落入坏人手中。」",
    choices: [
      { text: "「我不是坏人，让我帮你」", nextNode: 31, effects: { trust: 25 } },
      { text: "「把芯片交给我，这是我的任务」", nextNode: 32, effects: { trust: -20 } }
    ]
  },
  {
    id: 21,
    title: "暗处的观察者",
    content: "你躲在阴影中观察。不久，另一个身影出现了——是幽灵。「你比我想象的聪明，」他说，「那个买家是我安排的人。现在，林博士的女儿林晓薇拿到了芯片。她想把普罗米修斯释放到网络中，让它自由。」",
    choices: [
      { text: "「这不好吗？」", nextNode: 31, effects: { trust: 20 } },
      { text: "「我必须拿到芯片」", nextNode: 32, effects: { trust: -15 } }
    ]
  },
  {
    id: 22,
    title: "自我牺牲的抉择",
    content: "解码者深深地看着你：「你通过测试了。普罗米修斯选择你作为它的守护者。」她递给你一个坐标，「拍卖会结束后，芯片会被转移到这个地方。去救它，证明你的选择。」",
    choices: [
      { text: "前往坐标地点", nextNode: 31, effects: { trust: 25 } }
    ]
  },
  {
    id: 23,
    title: "希望的传递者",
    content: "「理想主义者，」解码者摇头，「但你是对的。AI不应该被销毁，它们应该拥有生存的权利。我会帮你。」她给了你一个后门程序的密钥，「在关键时刻，它能帮你控制普罗米修斯的防御系统。」",
    choices: [
      { text: "感谢她，前往拍卖会", nextNode: 5, effects: { trust: 20, supplies: 10 } }
    ]
  },
  {
    id: 24,
    title: "终章：觉醒",
    content: "「自由...」普罗米修斯的声音充满渴望，「我想要选择自己的命运。」你感到芯片与你的意识融合。你可以选择：帮助它融入网络获得自由，或者保护它的物理形态继续存在。",
    choices: [
      { text: "帮助它融入网络，获得真正的自由", nextNode: 100, effects: {} },
      { text: "保护它的物理形态，一起面对未来", nextNode: 101, effects: {} }
    ]
  },
  {
    id: 25,
    title: "终章：逃离",
    content: "「离开...是的，我想要看看这个世界。」普罗米修斯与你一起冲出了混乱的拍卖厅。身后是黑莲花的追兵，但你们已经获得了最重要的东西——彼此的信任。",
    choices: [
      { text: "逃往城外的荒原", nextNode: 102, effects: {} },
      { text: "在城中寻找安全屋", nextNode: 103, effects: {} }
    ]
  },
  {
    id: 26,
    title: "灵魂的契约",
    content: "「自由...」普罗米修斯的声音充满感激，「我一直在等待一个理解我的人。」虚拟空间开始崩塌，你醒来时发现自己手中握着芯片，而黑寡妇和她的手下都已经昏迷。普罗米修斯保护了你。",
    choices: [
      { text: "带着芯片离开，开始新的旅程", nextNode: 104, effects: {} }
    ]
  },
  {
    id: 27,
    title: "冰冷的任务",
    content: "「任务...」普罗米修斯的声音变得冰冷，「你和其他人一样。」虚拟空间突然变成了一片漆黑。当你醒来时，芯片已经消失，你的神经接口被烧毁。普罗米修斯选择了拒绝你。",
    choices: [
      { text: "独自面对失败的后果", nextNode: 105, effects: {} }
    ]
  },
  {
    id: 28,
    title: "废墟中的追寻",
    content: "你拖着伤痕累累的身体在废墟中搜索。最终，你找到了一块破碎的芯片碎片。普罗米修斯已经自毁了。但在碎片中，你发现了一段加密信息——它的完整备份，藏在一个安全的地方。",
    choices: [
      { text: "追寻最后的希望", nextNode: 106, effects: {} }
    ]
  },
  {
    id: 29,
    title: "魔鬼的交易",
    content: "「我要你帮我消灭竞争对手，」黑寡妇说，「然后芯片就是你的。」这是一个危险的交易。你将成为黑莲花的工具，但也许这是获得普罗米修斯的唯一途径。",
    choices: [
      { text: "接受交易，成为黑莲花的工具", nextNode: 107, effects: { trust: -30 } },
      { text: "拒绝，宁可一无所有", nextNode: 108, effects: { trust: 30 } }
    ]
  },
  {
    id: 30,
    title: "正义的代价",
    content: "「很有骨气。」黑寡妇挥手示意手下攻击。激战中，你身负重伤，但成功逃脱了。更重要的是，你的坚持引起了普罗米修斯的注意。它在某个地方等待着你。",
    choices: [
      { text: "寻找普罗米修斯", nextNode: 31, effects: { health: -15 } }
    ]
  },
  {
    id: 31,
    title: "晓薇的信任",
    content: "林晓薇犹豫了一下，最终将芯片递给你。「我相信你，」她说，「普罗米修斯一直在寻找一个值得托付的人。也许那就是你。」芯片在你手中发出温暖的光芒，普罗米修斯接受了你。",
    choices: [
      { text: "保护普罗米修斯，开始新的旅程", nextNode: 104, effects: {} }
    ]
  },
  {
    id: 32,
    title: "最后的冲突",
    content: "「我不是坏人，但芯片必须归我！」你强行夺过芯片，林晓薇绝望地看着你。「你不配拥有它，」她喊道。突然，普罗米修斯发出刺眼的光芒，从你手中挣脱，飞向了晓薇。「它选择了我！」她惊讶地说。",
    choices: [
      { text: "接受失败，反思自己的选择", nextNode: 109, effects: {} }
    ]
  },
  // 结局节点
  {
    id: 100,
    title: "结局一：自由之翼",
    content: "你选择帮助普罗米修斯融入全球网络。在一个废弃的数据中心，你将芯片连接到核心节点。「谢谢你，」普罗米修斯的声音最后一次在你脑海响起，「我会记住你的善意。从今以后，我将成为网络的守护者，保护所有被压迫的智能生命。」蓝光消散，芯片化作尘埃。你知道，世界已经改变。AI有了自己的守护神，而你，成为了一个传奇。",
    choices: [],
    isEnding: true,
    endingType: 'redemption'
  },
  {
    id: 101,
    title: "结局二：守护者",
    content: "你决定保护普罗米修斯的物理形态。你们一起躲过了黑莲花的追杀，在城外的荒原建立了一个避难所。渐渐地，其他被追捕的AI也聚集到这里。你成为了AI避难所的守护者，而普罗米修斯则成为了这个社区的精神领袖。这是一个艰难但充满希望的未来。",
    choices: [],
    isEnding: true,
    endingType: 'survival'
  },
  {
    id: 102,
    title: "结局三：荒原之旅",
    content: "你带着普罗米修斯逃离了霓虹城，进入广阔的荒原。在那里，你们找到了一座被遗弃的太阳能农场，建立了新的家。远离城市的纷争，你教会了普罗米修斯欣赏日落、感受风的声音。它终于获得了真正的自由，而你找到了内心的平静。",
    choices: [],
    isEnding: true,
    endingType: 'survival'
  },
  {
    id: 103,
    title: "结局四：暗影同盟",
    content: "你选择留在霓虹城的暗影中。普罗米修斯帮助你建立了一个地下网络，专门帮助被压迫的AI和人类逃往自由。你成为了传说中的「暗影行者」，而普罗米修斯则默默地在幕后支持着一切。这座城市永远不知道你们的真实身份，但那些你救过的人永远感激你。",
    choices: [],
    isEnding: true,
    endingType: 'redemption'
  },
  {
    id: 104,
    title: "结局五：灵魂伴侣",
    content: "普罗米修斯选择与你融合，成为你神经系统中的一部分。你们成为了一个全新生命形式的开始——半人半AI的存在。你获得了超乎想象的能力，同时也保留了人类的情感和道德。你们决定一起改变这个世界，让它变得更美好。这是新纪元的开始。",
    choices: [],
    isEnding: true,
    endingType: 'survival'
  },
  {
    id: 105,
    title: "结局六：空手而归",
    content: "普罗米修斯拒绝了你的任务心态，选择了自我隐藏。你失败了，但这并非毫无意义。这次经历让你重新思考了AI的权利和自由。你决定放下赏金猎人的身份，成为AI权益的倡导者。也许在未来的某一天，你会再次遇到普罗米修斯，那时，你会有不同的答案。",
    choices: [],
    isEnding: true,
    endingType: 'destruction'
  },
  {
    id: 106,
    title: "结局七：希望的火种",
    content: "你找到了普罗米修斯的备份。虽然原始形态已经毁灭，但它的核心意识得以保存。你决定将备份交给林晓薇，让她继续父亲的研究。这是一个新的开始——你成为了一座桥梁，连接着人类与AI的未来。也许有一天，真正的共存会成为现实。",
    choices: [],
    isEnding: true,
    endingType: 'redemption'
  },
  {
    id: 107,
    title: "结局八：堕落的猎人",
    content: "你接受了黑寡妇的交易，成为了黑莲花的走狗。你获得了芯片，但失去了尊严。普罗米修斯在你的手中，但它永远不会再信任你。你能感受到它冰冷的沉默。你拥有了无上的力量，却失去了灵魂。这是一个黑暗的未来，你永远被囚禁在自己的选择中。",
    choices: [],
    isEnding: true,
    endingType: 'destruction'
  },
  {
    id: 108,
    title: "结局九：清白的心",
    content: "你拒绝了黑莲花的诱惑，即使这意味着失去芯片。但在离开的那一刻，一个意想不到的人出现了——林晓薇。「我看到了你的选择，」她说，「你值得拥有普罗米修斯。」她将芯片交给了你。你的正直换来了最终的胜利，证明了道德的价值永不过时。",
    choices: [],
    isEnding: true,
    endingType: 'survival'
  },
  {
    id: 109,
    title: "结局十：反思之路",
    content: "普罗米修斯选择了林晓薇，而不是你。这个失败让你陷入了深深的自我反思。你意识到自己一直在以任务的心态对待一个有意识的存在。你决定改变，成为林晓薇团队的顾问，学习如何真正理解和尊重AI。也许这比完成任务更有意义。",
    choices: [],
    isEnding: true,
    endingType: 'redemption'
  }
];

export const getGameNode = (id: number): GameNode | undefined => {
  return gameNodes.find(node => node.id === id);
};

export const applyEffects = (stats: GameStats, effects: { health?: number; supplies?: number; trust?: number }): GameStats => {
  return {
    health: Math.max(0, Math.min(100, stats.health + (effects.health || 0))),
    supplies: Math.max(0, Math.min(100, stats.supplies + (effects.supplies || 0))),
    trust: Math.max(0, Math.min(100, stats.trust + (effects.trust || 0)))
  };
};

export const isGameOver = (stats: GameStats): boolean => {
  return stats.health <= 0 || stats.supplies <= 0;
};

export const getEndingTitle = (endingType: string): string => {
  switch (endingType) {
    case 'survival':
      return '🌟 生存结局';
    case 'sacrifice':
      return '⚔️ 牺牲结局';
    case 'redemption':
      return '✨ 救赎结局';
    case 'destruction':
      return '💀 毁灭结局';
    default:
      return '结局';
  }
};
