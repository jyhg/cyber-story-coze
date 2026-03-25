/**
 * 阶段4：单元测试
 * 测试目标：
 * 1. 数值计算逻辑
 * 2. 节点查找逻辑
 * 3. 随机开局生成逻辑
 * 4. 效果应用逻辑
 */

import { describe, it, expect } from 'vitest'
import { getNodeById, allStoryNodes } from '@/lib/story-nodes'
import { getEndingById, allEndings } from '@/lib/story-endings'
import { 
  INITIAL_PLAYER_STATS, 
  INITIAL_ENVIRONMENT,
  type PlayerStats,
  type EnvironmentVars,
  type Choice
} from '@/lib/game-types'
import { generateRandomBackground, calculateInitialStats, generateIntroText } from '@/lib/game-utils'

describe('单元测试', () => {
  describe('4.1 节点查找逻辑', () => {
    it('应该能找到存在的节点', () => {
      const node = getNodeById('intro_1')
      expect(node).toBeDefined()
      expect(node?.id).toBe('intro_1')
      expect(node?.title).toBeTruthy()
      expect(node?.choices.length).toBeGreaterThan(0)
    })

    it('应该返回undefined对于不存在的节点', () => {
      const node = getNodeById('non_existent_node')
      expect(node).toBeUndefined()
    })

    it('所有节点应该有有效的结构', () => {
      allStoryNodes.forEach(node => {
        expect(node.id).toBeTruthy()
        expect(node.title).toBeTruthy()
        expect(node.content).toBeTruthy()
        expect(node.sceneType).toMatch(/^(work|personal|social)$/)
        expect(Array.isArray(node.choices)).toBe(true)
      })
    })
  })

  describe('4.2 结局查找逻辑', () => {
    it('应该能找到存在的结局', () => {
      const ending = getEndingById('ending_success_personal')
      expect(ending).toBeDefined()
      expect(ending?.id).toBe('ending_success_personal')
      expect(ending?.isEnding).toBe(true)
    })

    it('应该返回undefined对于不存在的结局', () => {
      const ending = getEndingById('non_existent_ending')
      expect(ending).toBeUndefined()
    })

    it('所有结局应该有有效的结构', () => {
      allEndings.forEach(ending => {
        expect(ending.id).toBeTruthy()
        expect(ending.title).toBeTruthy()
        expect(ending.content).toBeTruthy()
        expect(ending.isEnding).toBe(true)
        expect(ending.endingType).toBeDefined()
        expect(ending.endingType.level).toMatch(/^(failure|mediocre|success|brilliant)$/)
        expect(ending.endingType.dimension).toMatch(/^(personal|social|tech|moral)$/)
      })
    })
  })

  describe('4.3 随机开局生成逻辑', () => {
    it('应该生成有效的角色背景', () => {
      const background = generateRandomBackground()
      
      expect(background).toBeDefined()
      expect(['young', 'middle', 'senior']).toContain(background.age)
      expect(background.skill).toBeTruthy()
      expect(['single', 'married', 'parent']).toContain(background.family)
      expect(background.layoffReason).toBeTruthy()
    })

    it('应该生成有效的初始数值', () => {
      const background = generateRandomBackground()
      const stats = calculateInitialStats(background)
      
      expect(stats.playerStats).toBeDefined()
      expect(stats.environmentVars).toBeDefined()
      
      // 检查数值范围
      expect(stats.playerStats.health).toBeGreaterThanOrEqual(0)
      expect(stats.playerStats.health).toBeLessThanOrEqual(100)
      expect(stats.playerStats.resources).toBeGreaterThanOrEqual(0)
      expect(stats.playerStats.resources).toBeLessThanOrEqual(100)
      expect(stats.playerStats.trust).toBeGreaterThanOrEqual(0)
      expect(stats.playerStats.trust).toBeLessThanOrEqual(100)
    })

    it('应该生成有效的介绍文本', () => {
      const background = generateRandomBackground()
      const introText = generateIntroText(background)
      
      expect(introText).toBeTruthy()
      expect(introText.length).toBeGreaterThan(50)
    })

    it('多次生成应该产生不同的背景', () => {
      const backgrounds = new Set()
      
      for (let i = 0; i < 10; i++) {
        const bg = generateRandomBackground()
        backgrounds.add(JSON.stringify(bg))
      }
      
      // 10次生成应该有多样性（不太可能全部相同）
      expect(backgrounds.size).toBeGreaterThan(1)
    })
  })

  describe('4.4 效果应用逻辑', () => {
    // 模拟效果应用函数
    function applyEffects(
      currentStats: { player: PlayerStats; environment: EnvironmentVars },
      effects: Choice['effects']
    ): { player: PlayerStats; environment: EnvironmentVars } {
      const newStats = {
        player: { ...currentStats.player },
        environment: { ...currentStats.environment }
      }
      
      if (effects.player) {
        if (effects.player.health !== undefined) {
          newStats.player.health = Math.max(0, Math.min(100, 
            newStats.player.health + effects.player.health
          ))
        }
        if (effects.player.resources !== undefined) {
          newStats.player.resources = Math.max(0, Math.min(100, 
            newStats.player.resources + effects.player.resources
          ))
        }
        if (effects.player.trust !== undefined) {
          newStats.player.trust = Math.max(0, Math.min(100, 
            newStats.player.trust + effects.player.trust
          ))
        }
      }
      
      if (effects.environment) {
        Object.assign(newStats.environment, effects.environment)
      }
      
      return newStats
    }

    it('应该正确应用正向效果', () => {
      const initial = {
        player: { health: 50, resources: 50, trust: 50 },
        environment: INITIAL_ENVIRONMENT
      }
      
      const result = applyEffects(initial, {
        player: { health: 10, resources: 10, trust: 10 }
      })
      
      expect(result.player.health).toBe(60)
      expect(result.player.resources).toBe(60)
      expect(result.player.trust).toBe(60)
    })

    it('应该正确应用负向效果', () => {
      const initial = {
        player: { health: 50, resources: 50, trust: 50 },
        environment: INITIAL_ENVIRONMENT
      }
      
      const result = applyEffects(initial, {
        player: { health: -20, resources: -10, trust: -5 }
      })
      
      expect(result.player.health).toBe(30)
      expect(result.player.resources).toBe(40)
      expect(result.player.trust).toBe(45)
    })

    it('数值不应该低于0', () => {
      const initial = {
        player: { health: 10, resources: 10, trust: 10 },
        environment: INITIAL_ENVIRONMENT
      }
      
      const result = applyEffects(initial, {
        player: { health: -50, resources: -50, trust: -50 }
      })
      
      expect(result.player.health).toBe(0)
      expect(result.player.resources).toBe(0)
      expect(result.player.trust).toBe(0)
    })

    it('数值不应该高于100', () => {
      const initial = {
        player: { health: 90, resources: 90, trust: 90 },
        environment: INITIAL_ENVIRONMENT
      }
      
      const result = applyEffects(initial, {
        player: { health: 50, resources: 50, trust: 50 }
      })
      
      expect(result.player.health).toBe(100)
      expect(result.player.resources).toBe(100)
      expect(result.player.trust).toBe(100)
    })

    it('应该正确应用环境效果', () => {
      const initial = {
        player: INITIAL_PLAYER_STATS,
        environment: { ...INITIAL_ENVIRONMENT, socialEnv: 50, techChange: 30 }
      }
      
      const result = applyEffects(initial, {
        environment: { socialEnv: 10, techChange: 20 }
      })
      
      // 环境效果使用Object.assign，会覆盖原值
      expect(result.environment.socialEnv).toBe(10)
      expect(result.environment.techChange).toBe(20)
    })
  })

  describe('4.5 数据一致性检查', () => {
    it('所有选择应该引用有效的节点或结局', () => {
      const nodeIds = new Set(allStoryNodes.map(n => n.id))
      const endingIds = new Set(allEndings.map(e => e.id))
      
      let invalidReferences = 0
      
      allStoryNodes.forEach(node => {
        node.choices.forEach(choice => {
          if (!nodeIds.has(choice.nextNode) && !endingIds.has(choice.nextNode)) {
            invalidReferences++
          }
        })
      })
      
      expect(invalidReferences).toBe(0)
    })

    it('初始数值应该在合理范围', () => {
      expect(INITIAL_PLAYER_STATS.health).toBeGreaterThanOrEqual(0)
      expect(INITIAL_PLAYER_STATS.health).toBeLessThanOrEqual(100)
      expect(INITIAL_PLAYER_STATS.resources).toBeGreaterThanOrEqual(0)
      expect(INITIAL_PLAYER_STATS.resources).toBeLessThanOrEqual(100)
      expect(INITIAL_PLAYER_STATS.trust).toBeGreaterThanOrEqual(0)
      expect(INITIAL_PLAYER_STATS.trust).toBeLessThanOrEqual(100)
    })

    it('环境变量初始值应该在合理范围', () => {
      Object.values(INITIAL_ENVIRONMENT).forEach(value => {
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(100)
      })
    })
  })
})
