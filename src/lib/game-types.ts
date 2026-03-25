// ============================================
// 核心类型定义
// ============================================

// 玩家属性（可直接控制/消耗）
export interface PlayerStats {
  health: number;      // 体力：身心健康状态 (0-100)
  resources: number;   // 物资：经济资源 (0-100)
  trust: number;       // 信任：人际关系质量 (0-100)
}

// 外部环境变量（只能间接影响）
export interface EnvironmentVars {
  socialEnv: number;       // 社会环境：就业市场、政策环境 (0-100)
  techChange: number;      // 技术变革：AI发展速度 (0-100)
  competitors: number;     // 竞争对手：其他求职者强度 (0-100)
  partners: number;        // 合作伙伴：可用的人脉资源 (0-100)
}

// 完整游戏状态
export interface GameStats {
  player: PlayerStats;
  environment: EnvironmentVars;
}

// 初始值
export const INITIAL_PLAYER_STATS: PlayerStats = {
  health: 80,
  resources: 60,
  trust: 50
};

export const INITIAL_ENVIRONMENT: EnvironmentVars = {
  socialEnv: 50,
  techChange: 60,
  competitors: 50,
  partners: 40
};

// ============================================
// 角色背景（随机开局）
// ============================================

export interface CharacterBackground {
  age: 'young' | 'middle' | 'senior';     // 年龄段
  skill: string;                           // 技能类型
  family: 'single' | 'married' | 'parent'; // 家庭状况
  layoffReason: string;                    // 失业原因
}

// 年龄段配置
export const AGE_CONFIG = {
  young: { label: '25-30岁', healthMod: 10, adaptBonus: 15 },
  middle: { label: '35-40岁', healthMod: 0, adaptBonus: 0 },
  senior: { label: '45-55岁', healthMod: -10, adaptBonus: -10 }
};

// 技能类型定义
interface SkillType {
  id: string;
  label: string;
  techMod: number;
  socialMod: number;
  trustMod: number;
  resourcesMod: number;
  healthMod: number;
  competitorsMod: number;
  partnersMod: number;
  adaptBonus?: number;
}

// 技能类型
export const SKILL_TYPES: SkillType[] = [
  { id: 'tech', label: '技术开发', techMod: 20, socialMod: -10, trustMod: 0, resourcesMod: 0, healthMod: 0, competitorsMod: 0, partnersMod: 0 },
  { id: 'marketing', label: '市场营销', trustMod: 15, techMod: -15, socialMod: 0, resourcesMod: 0, healthMod: 0, competitorsMod: 0, partnersMod: 0 },
  { id: 'finance', label: '财务金融', resourcesMod: 20, trustMod: -10, techMod: 0, socialMod: 0, healthMod: 0, competitorsMod: 0, partnersMod: 0 },
  { id: 'design', label: '创意设计', competitorsMod: 5, adaptBonus: 10, techMod: 0, socialMod: 0, trustMod: 0, resourcesMod: 0, healthMod: 0, partnersMod: 0 },
  { id: 'management', label: '企业管理', partnersMod: 20, techMod: -20, socialMod: 0, trustMod: 0, resourcesMod: 0, healthMod: 0, competitorsMod: 0 },
  { id: 'education', label: '教育培训', trustMod: 20, resourcesMod: -15, techMod: 0, socialMod: 0, healthMod: 0, competitorsMod: 0, partnersMod: 0 },
  { id: 'sales', label: '销售业务', trustMod: 15, healthMod: -10, techMod: 0, socialMod: 0, resourcesMod: 0, competitorsMod: 0, partnersMod: 0 }
];

// 家庭状况
export const FAMILY_CONFIG: Record<string, { label: string; resourcesMod: number; healthMod: number; trustMod: number }> = {
  single: { label: '单身', resourcesMod: 10, healthMod: 5, trustMod: 0 },
  married: { label: '已婚', trustMod: 10, resourcesMod: -10, healthMod: 0 },
  parent: { label: '有孩子', resourcesMod: -20, trustMod: 15, healthMod: -10 }
};

// 失业原因
export const LAYOFF_REASONS = [
  '公司被AI自动化系统收购，整个部门被裁撤',
  '你负责的工作被AI Agent完全替代',
  '公司业务转型，你的技能不再被需要',
  '经济下行，公司大规模裁员',
  '公司破产倒闭',
  '你的岗位被外包给更低成本的团队',
  'AI决策系统判定你的岗位"性价比不足"',
  '公司引入智能办公系统，中层管理被精简',
  '你的工作被AI+远程外包的组合方案取代',
  '行业整体萎缩，你是被波及的众多人员之一'
];

// ============================================
// 故事节点
// ============================================

export type SceneType = 'work' | 'personal' | 'mixed';  // 场景类型（决定视觉风格）

export interface Choice {
  id: string;
  text: string;
  nextNode: string;
  effects: {
    player?: Partial<PlayerStats>;
    environment?: Partial<EnvironmentVars>;
  };
  tocaComment?: string;  // Toca的建议
  requiredStats?: Partial<PlayerStats & EnvironmentVars>;  // 选择该选项的最低要求
}

export interface StoryNode {
  id: string;
  title: string;
  content: string;
  sceneType: SceneType;
  choices: Choice[];
  tocaAnalysis?: string;  // Toca的主动分析
  isEnding?: boolean;
  endingType?: EndingCategory;
}

// ============================================
// 结局系统
// ============================================

export type EndingLevel = 'failure' | 'mediocre' | 'success' | 'brilliant';
export type EndingDimension = 'personal' | 'social' | 'tech' | 'moral';

export interface EndingCategory {
  level: EndingLevel;
  dimension: EndingDimension;
}

export interface Ending extends StoryNode {
  isEnding: true;
  endingType: EndingCategory;
  summary: string;  // 结局总结
  statsSnapshot: GameStats;  // 最终数值
}

// 结局分类
export const ENDING_LEVELS: Record<EndingLevel, { label: string; color: string }> = {
  failure: { label: '失败', color: 'text-red-400' },
  mediocre: { label: '平庸', color: 'text-yellow-400' },
  success: { label: '成功', color: 'text-green-400' },
  brilliant: { label: '辉煌', color: 'text-purple-400' }
};

export const ENDING_DIMENSIONS: Record<EndingDimension, { label: string; description: string }> = {
  personal: { label: '个人幸福', description: '你找到了内心的平静和满足' },
  social: { label: '社会影响', description: '你的选择影响了更多人' },
  tech: { label: '技术变革', description: '你在技术浪潮中找到了位置' },
  moral: { label: '道德抉择', description: '你为某些东西做出了牺牲' }
};

// ============================================
// 存档系统
// ============================================

export interface SaveSlot {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  currentNodeId: string;
  stats: GameStats;
  history: string[];  // 历史选择
  background: CharacterBackground;
}

export interface UserData {
  id: string;
  email: string;
  createdAt: number;
  saves: SaveSlot[];
}

// ============================================
// 游戏状态
// ============================================

export interface GameState {
  isStarted: boolean;
  currentNodeId: string;
  stats: GameStats;
  history: string[];
  background: CharacterBackground | null;
  currentSaveId: string | null;
}

export const INITIAL_GAME_STATE: GameState = {
  isStarted: false,
  currentNodeId: '',
  stats: {
    player: { ...INITIAL_PLAYER_STATS },
    environment: { ...INITIAL_ENVIRONMENT }
  },
  history: [],
  background: null,
  currentSaveId: null
};
