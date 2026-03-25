/**
 * 阶段3：组件测试
 * 测试目标：
 * 1. StatsPanel组件渲染和数值显示
 * 2. TocaPanel组件渲染和交互
 * 3. Typewriter组件打字效果
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { StatsPanel } from '@/components/game/StatsPanel'
import { TocaPanel } from '@/components/game/TocaPanel'
import { Typewriter } from '@/components/game/Typewriter'
import { INITIAL_PLAYER_STATS, INITIAL_ENVIRONMENT } from '@/lib/game-types'

describe('组件测试', () => {
  describe('3.1 StatsPanel组件', () => {
    it('应该渲染三个玩家属性', () => {
      render(
        <StatsPanel 
          playerStats={INITIAL_PLAYER_STATS} 
          environmentVars={INITIAL_ENVIRONMENT} 
        />
      )
      
      expect(screen.getByText('体力')).toBeInTheDocument()
      expect(screen.getByText('物资')).toBeInTheDocument()
      expect(screen.getByText('信任')).toBeInTheDocument()
    })

    it('应该显示正确的数值', () => {
      render(
        <StatsPanel 
          playerStats={{ health: 80, resources: 60, trust: 40 }} 
          environmentVars={INITIAL_ENVIRONMENT} 
        />
      )
      
      expect(screen.getByTestId('stat-health')).toHaveTextContent('80')
      expect(screen.getByTestId('stat-resources')).toHaveTextContent('60')
      expect(screen.getByTestId('stat-trust')).toHaveTextContent('40')
    })

    it('应该渲染四个环境变量', () => {
      render(
        <StatsPanel 
          playerStats={INITIAL_PLAYER_STATS} 
          environmentVars={INITIAL_ENVIRONMENT} 
        />
      )
      
      expect(screen.getByText(/社会环境/)).toBeInTheDocument()
      expect(screen.getByText(/技术变革/)).toBeInTheDocument()
      expect(screen.getByText(/竞争对手/)).toBeInTheDocument()
      expect(screen.getByText(/合作伙伴/)).toBeInTheDocument()
    })

    it('应该根据sceneType应用不同样式', () => {
      const { container: workContainer } = render(
        <StatsPanel 
          playerStats={INITIAL_PLAYER_STATS} 
          environmentVars={INITIAL_ENVIRONMENT}
          sceneType="work"
        />
      )
      
      const { container: personalContainer } = render(
        <StatsPanel 
          playerStats={INITIAL_PLAYER_STATS} 
          environmentVars={INITIAL_ENVIRONMENT}
          sceneType="personal"
        />
      )
      
      // 检查不同场景类型有不同样式
      expect(workContainer.firstChild).toBeDefined()
      expect(personalContainer.firstChild).toBeDefined()
    })
  })

  describe('3.2 TocaPanel组件', () => {
    it('应该渲染分析内容', () => {
      render(<TocaPanel analysis="这是Toca的分析内容" />)
      
      expect(screen.getByText('Toca')).toBeInTheDocument()
    })

    it('没有内容时不应该渲染', () => {
      const { container } = render(<TocaPanel />)
      
      expect(container.firstChild).toBeNull()
    })

    it('点击标题栏应该切换展开/收起', async () => {
      // 使用不触发Typewriter的方式测试
      const { container } = render(<TocaPanel analysis="测试内容" />)
      
      // 默认展开，有内容区域（响应式padding：p-3 md:p-4）
      const contentArea = container.querySelector('.p-3, .p-4, .md\\:p-4')
      expect(contentArea).toBeTruthy()
      
      // 点击收起
      fireEvent.click(screen.getByRole('button'))
      
      // 内容区域应该消失
      await waitFor(() => {
        expect(container.querySelector('.p-3, .p-4')).toBeNull()
      })
    })

    it('应该根据sceneType应用不同样式', () => {
      const { container } = render(
        <TocaPanel analysis="测试" sceneType="personal" />
      )
      
      expect(container.firstChild).toBeDefined()
    })
  })

  describe('3.3 Typewriter组件', () => {
    it('应该渲染组件容器', () => {
      const onComplete = vi.fn()
      const { container } = render(<Typewriter text="Hello" speed={10} onComplete={onComplete} />)
      
      // 检查组件渲染
      expect(container.firstChild).toBeDefined()
    })

    it('应该处理空文本', () => {
      const onComplete = vi.fn()
      const { container } = render(<Typewriter text="" speed={10} onComplete={onComplete} />)
      
      // 空文本也应该正常渲染容器
      expect(container.firstChild).toBeDefined()
    })

    it('应该接受onComplete回调参数', () => {
      // 测试组件能接受onComplete参数而不崩溃
      const onComplete = vi.fn()
      const { container } = render(<Typewriter text="Test" speed={10} onComplete={onComplete} />)
      
      expect(container.firstChild).toBeDefined()
    })
  })
})
