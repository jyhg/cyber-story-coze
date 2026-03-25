import { 
  CharacterBackground, 
  PlayerStats, 
  EnvironmentVars,
  INITIAL_PLAYER_STATS,
  INITIAL_ENVIRONMENT,
  AGE_CONFIG,
  SKILL_TYPES,
  FAMILY_CONFIG,
  LAYOFF_REASONS
} from './game-types';

// 随机选择数组中的一个元素
function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// 随机数范围
function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 生成随机角色背景
export function generateRandomBackground(): CharacterBackground {
  const ages: Array<'young' | 'middle' | 'senior'> = ['young', 'middle', 'senior'];
  const families: Array<'single' | 'married' | 'parent'> = ['single', 'married', 'parent'];
  
  const age = randomChoice(ages);
  const skill = randomChoice(SKILL_TYPES);
  const family = randomChoice(families);
  const layoffReason = randomChoice(LAYOFF_REASONS);

  return {
    age,
    skill: skill.label,
    family,
    layoffReason
  };
}

// 根据背景计算初始数值
export function calculateInitialStats(background: CharacterBackground): {
  playerStats: PlayerStats;
  environmentVars: EnvironmentVars;
} {
  // 获取配置
  const ageConfig = AGE_CONFIG[background.age];
  const skillConfig = SKILL_TYPES.find(s => s.label === background.skill) || SKILL_TYPES[0];
  const familyConfig = FAMILY_CONFIG[background.family];

  // 计算玩家属性
  const playerStats: PlayerStats = {
    health: INITIAL_PLAYER_STATS.health + (ageConfig.healthMod || 0) + (skillConfig.healthMod || 0) + (familyConfig.healthMod || 0) + randomInRange(-5, 5),
    resources: INITIAL_PLAYER_STATS.resources + (skillConfig.resourcesMod || 0) + (familyConfig.resourcesMod || 0) + randomInRange(-10, 10),
    trust: INITIAL_PLAYER_STATS.trust + (skillConfig.trustMod || 0) + (familyConfig.trustMod || 0) + randomInRange(-5, 5)
  };

  // 计算环境变量
  const environmentVars: EnvironmentVars = {
    socialEnv: INITIAL_ENVIRONMENT.socialEnv + (skillConfig.socialMod || 0) + randomInRange(-5, 10),
    techChange: INITIAL_ENVIRONMENT.techChange + (skillConfig.techMod || 0) + randomInRange(-5, 10),
    competitors: INITIAL_ENVIRONMENT.competitors + (skillConfig.competitorsMod || 0) + randomInRange(-10, 10),
    partners: INITIAL_ENVIRONMENT.partners + (skillConfig.partnersMod || 0) + (familyConfig.trustMod || 0) + randomInRange(-5, 10)
  };

  // 确保数值在0-100范围内
  const clamp = (value: number) => Math.max(0, Math.min(100, value));

  return {
    playerStats: {
      health: clamp(playerStats.health),
      resources: clamp(playerStats.resources),
      trust: clamp(playerStats.trust)
    },
    environmentVars: {
      socialEnv: clamp(environmentVars.socialEnv),
      techChange: clamp(environmentVars.techChange),
      competitors: clamp(environmentVars.competitors),
      partners: clamp(environmentVars.partners)
    }
  };
}

// 生成开局描述文本
export function generateIntroText(background: CharacterBackground): string {
  const ageConfig = AGE_CONFIG[background.age];
  const familyConfig = FAMILY_CONFIG[background.family];
  
  const ageText = ageConfig.label;
  const familyText = familyConfig.label;

  return `你叫Tom，${ageText}，${familyText}。你的专业是${background.skill}。

${background.layoffReason}

这一天，你失去了工作，也失去了生活的重心。但你有Toca——你的私人AI助手，它说可以帮你重新找到方向。

"Tom，"Toca的声音响起，"让我们开始吧。首先，分析一下你的处境..."`;
}
