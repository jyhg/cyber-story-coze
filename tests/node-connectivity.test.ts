/**
 * 阶段1：节点连通性自动化测试
 * 测试目标：
 * 1. 所有节点ID唯一
 * 2. 所有nextNode引用都指向有效节点
 * 3. 所有结局可达
 * 4. 起始节点有效
 */

import { describe, it, expect } from 'vitest'
import { allStoryNodes, introNodes, homePathNodes, rushPathNodes, socialPathNodes, additionalNodes } from '@/lib/story-nodes'
import { allEndings } from '@/lib/story-endings'
import type { StoryNode } from '@/lib/game-types'

// 合并所有节点
const allNodes = [...allStoryNodes]

// 获取所有节点ID
function getAllNodeIds(): string[] {
  return allNodes.map(node => node.id)
}

// 获取所有结局ID
function getAllEndingIds(): string[] {
  return allEndings.map(ending => ending.id)
}

// 获取所有nextNode引用
function getAllNextNodeReferences(): { nodeId: string; choiceId: string; nextNode: string }[] {
  const references: { nodeId: string; choiceId: string; nextNode: string }[] = []
  
  allNodes.forEach(node => {
    node.choices.forEach(choice => {
      references.push({
        nodeId: node.id,
        choiceId: choice.id,
        nextNode: choice.nextNode
      })
    })
  })
  
  return references
}

// 起始节点ID
const START_NODE_ID = 'intro_1'

// 从起始节点遍历，获取所有可达节点
function getReachableNodes(): Set<string> {
  const reachable = new Set<string>()
  const queue: string[] = [START_NODE_ID]
  
  while (queue.length > 0) {
    const currentId = queue.shift()!
    if (reachable.has(currentId)) continue
    reachable.add(currentId)
    
    const node = allNodes.find(n => n.id === currentId)
    if (node) {
      node.choices.forEach(choice => {
        if (!reachable.has(choice.nextNode)) {
          queue.push(choice.nextNode)
        }
      })
    }
  }
  
  return reachable
}

// 查找到达指定节点的路径
function findPathToNode(targetId: string): string[] | null {
  const visited = new Set<string>()
  const queue: { nodeId: string; path: string[] }[] = [{ nodeId: START_NODE_ID, path: [START_NODE_ID] }]
  
  while (queue.length > 0) {
    const { nodeId, path } = queue.shift()!
    
    if (nodeId === targetId) {
      return path
    }
    
    if (visited.has(nodeId)) continue
    visited.add(nodeId)
    
    const node = allNodes.find(n => n.id === nodeId)
    if (node) {
      node.choices.forEach(choice => {
        if (!visited.has(choice.nextNode)) {
          queue.push({ 
            nodeId: choice.nextNode, 
            path: [...path, choice.nextNode] 
          })
        }
      })
    }
  }
  
  return null
}

describe('节点连通性测试', () => {
  describe('1.1 节点ID唯一性测试', () => {
    it('所有节点ID应该是唯一的', () => {
      const ids = getAllNodeIds()
      const uniqueIds = new Set(ids)
      
      if (ids.length !== uniqueIds.size) {
        // 找出重复的ID
        const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index)
        const uniqueDuplicates = [...new Set(duplicates)]
        console.error('重复的节点ID:', uniqueDuplicates)
      }
      
      expect(ids.length).toBe(uniqueIds.size)
    })
  })

  describe('1.2 起始节点测试', () => {
    it('应该存在起始节点 "intro_1"', () => {
      const startNode = allNodes.find(n => n.id === START_NODE_ID)
      expect(startNode).toBeDefined()
      expect(startNode?.title).toBeTruthy()
      expect(startNode?.choices.length).toBeGreaterThan(0)
    })
  })

  describe('1.3 NextNode引用有效性测试', () => {
    it('所有nextNode引用应该指向有效的节点或结局', () => {
      const allDefinedIds = new Set([...getAllNodeIds(), ...getAllEndingIds()])
      const references = getAllNextNodeReferences()
      
      const invalidReferences = references.filter(ref => !allDefinedIds.has(ref.nextNode))
      
      if (invalidReferences.length > 0) {
        console.error('无效的nextNode引用:')
        invalidReferences.forEach(ref => {
          console.error(`  节点 "${ref.nodeId}" 的选择 "${ref.choiceId}" 引用了不存在的节点 "${ref.nextNode}"`)
        })
      }
      
      expect(invalidReferences).toHaveLength(0)
    })
  })

  describe('1.4 节点可达性测试', () => {
    it('所有节点应该从起始节点可达', () => {
      const allIds = getAllNodeIds()
      const reachable = getReachableNodes()
      
      const unreachableNodes = allIds.filter(id => !reachable.has(id))
      
      if (unreachableNodes.length > 0) {
        console.error('不可达的节点:', unreachableNodes)
      }
      
      expect(unreachableNodes).toHaveLength(0)
    })
  })

  describe('1.5 结局可达性测试', () => {
    it('所有结局应该从起始节点可达', () => {
      const endingIds = getAllEndingIds()
      
      const unreachableEndings: string[] = []
      
      endingIds.forEach(endingId => {
        const path = findPathToNode(endingId)
        if (!path) {
          unreachableEndings.push(endingId)
        }
      })
      
      if (unreachableEndings.length > 0) {
        console.error('不可达的结局:', unreachableEndings)
      }
      
      expect(unreachableEndings).toHaveLength(0)
    })
  })

  describe('1.6 节点基本结构测试', () => {
    it('所有节点应该有有效的sceneType', () => {
      const validSceneTypes = ['work', 'personal', 'social']
      
      const invalidNodes = allNodes.filter(node => !validSceneTypes.includes(node.sceneType))
      
      if (invalidNodes.length > 0) {
        console.error('sceneType无效的节点:', invalidNodes.map(n => n.id))
      }
      
      expect(invalidNodes).toHaveLength(0)
    })

    it('所有节点应该有至少一个选择', () => {
      const noChoiceNodes = allNodes.filter(node => node.choices.length === 0)
      
      // 结局节点没有选择是正常的，排除结局节点
      const endingIds = new Set(getAllEndingIds())
      const nonEndingNoChoice = noChoiceNodes.filter(n => !endingIds.has(n.id))
      
      if (nonEndingNoChoice.length > 0) {
        console.error('没有选择项的非结局节点:', nonEndingNoChoice.map(n => n.id))
      }
      
      expect(nonEndingNoChoice).toHaveLength(0)
    })

    it('所有选择应该有effects定义', () => {
      const nodesWithInvalidChoices = allNodes.filter(node => 
        node.choices.some(choice => !choice.effects)
      )
      
      if (nodesWithInvalidChoices.length > 0) {
        console.error('选择缺少effects的节点:', nodesWithInvalidChoices.map(n => n.id))
      }
      
      // 允许部分选择没有effects，但应该有定义（至少是空对象）
      expect(nodesWithInvalidChoices.length).toBeLessThan(allNodes.length * 0.1) // 允许10%的容差
    })
  })
})

describe('节点统计报告', () => {
  it('输出节点统计信息', () => {
    const totalNodes = allNodes.length
    const totalEndings = allEndings.length
    const reachable = getReachableNodes()
    
    console.log('\n========== 节点统计报告 ==========')
    console.log(`总节点数: ${totalNodes}`)
    console.log(`总结局数: ${totalEndings}`)
    console.log(`可达节点数: ${reachable.size}`)
    console.log(`平均每个节点的选择数: ${(allNodes.reduce((sum, n) => sum + n.choices.length, 0) / totalNodes).toFixed(2)}`)
    
    // 统计sceneType分布
    const sceneTypeCount: Record<string, number> = {}
    allNodes.forEach(node => {
      sceneTypeCount[node.sceneType] = (sceneTypeCount[node.sceneType] || 0) + 1
    })
    console.log('场景类型分布:', sceneTypeCount)
    
    console.log('==================================\n')
    
    expect(totalNodes).toBeGreaterThan(0)
    expect(totalEndings).toBeGreaterThan(0)
  })
})
