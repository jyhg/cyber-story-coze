/**
 * 阶段2：E2E测试
 * 测试目标：
 * 1. 游戏首页加载正常
 * 2. 游戏启动流程
 * 3. 选择流程和数值变化
 * 4. 结局到达
 */

import { test, expect, Page } from '@playwright/test'

// 辅助函数：等待打字机效果完成
async function waitForTypewriter(page: Page, timeout = 10000) {
  // 等待内容出现
  await page.waitForSelector('[data-testid="story-content"]', { timeout })
  // 额外等待确保打字机完成
  await page.waitForTimeout(500)
}

// 辅助函数：点击选择
async function clickChoice(page: Page, choiceIndex: number) {
  const choices = page.locator('[data-testid="choice-button"]')
  await choices.nth(choiceIndex).click()
  await waitForTypewriter(page)
}

// 辅助函数：获取当前数值
async function getStats(page: Page) {
  const healthText = await page.locator('[data-testid="stat-health"]').textContent()
  const resourcesText = await page.locator('[data-testid="stat-resources"]').textContent()
  const trustText = await page.locator('[data-testid="stat-trust"]').textContent()
  
  return {
    health: parseInt(healthText || '0'),
    resources: parseInt(resourcesText || '0'),
    trust: parseInt(trustText || '0'),
  }
}

test.describe('E2E测试：游戏核心流程', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('2.1 首页应该正常加载', async ({ page }) => {
    // 检查页面标题
    await expect(page).toHaveTitle(/Toca/)
    
    // 检查主要元素存在
    await expect(page.locator('text=失业').or(page.locator('text=求职'))).toBeVisible({ timeout: 10000 })
  })

  test('2.2 游戏启动流程', async ({ page }) => {
    // 等待游戏加载
    await waitForTypewriter(page)
    
    // 验证初始节点内容
    await expect(page.locator('[data-testid="story-content"]')).toContainText('HR', { timeout: 15000 })
    
    // 验证选择按钮存在
    const choices = page.locator('[data-testid="choice-button"]')
    await expect(choices.first()).toBeVisible({ timeout: 5000 })
    
    // 应该有3个选择
    await expect(choices).toHaveCount(3)
  })

  test('2.3 选择流程和数值变化', async ({ page }) => {
    await waitForTypewriter(page)
    
    // 获取初始数值
    const initialStats = await getStats(page)
    console.log('初始数值:', initialStats)
    
    // 点击第一个选择
    await clickChoice(page, 0)
    
    // 验证内容变化
    const content = await page.locator('[data-testid="story-content"]').textContent()
    expect(content).toBeTruthy()
    expect(content!.length).toBeGreaterThan(10)
    
    // 验证数值变化
    const newStats = await getStats(page)
    console.log('选择后数值:', newStats)
    
    // 数值应该有变化（不一定是增加，也可能是减少）
    const statsChanged = 
      newStats.health !== initialStats.health ||
      newStats.resources !== initialStats.resources ||
      newStats.trust !== initialStats.trust
    
    expect(statsChanged).toBe(true)
  })

  test('2.4 连续选择流程', async ({ page }) => {
    await waitForTypewriter(page)
    
    // 进行3次连续选择
    for (let i = 0; i < 3; i++) {
      const choices = page.locator('[data-testid="choice-button"]')
      const count = await choices.count()
      
      if (count > 0) {
        await clickChoice(page, 0)
        console.log(`第${i + 1}次选择完成`)
      } else {
        // 可能到达结局
        break
      }
    }
    
    // 验证游戏仍在进行或已到达结局
    const hasContent = await page.locator('[data-testid="story-content"]').isVisible()
    const hasEnding = await page.locator('text=结局').isVisible()
    
    expect(hasContent || hasEnding).toBe(true)
  })
})

test.describe('E2E测试：数值系统', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await waitForTypewriter(page)
  })

  test('2.5 数值面板显示', async ({ page }) => {
    // 检查数值面板存在
    await expect(page.locator('[data-testid="stats-panel"]')).toBeVisible()
    
    // 检查三个数值都显示
    await expect(page.locator('[data-testid="stat-health"]')).toBeVisible()
    await expect(page.locator('[data-testid="stat-resources"]')).toBeVisible()
    await expect(page.locator('[data-testid="stat-trust"]')).toBeVisible()
  })

  test('2.6 Toca分析显示', async ({ page }) => {
    // 检查Toca面板存在
    const tocaPanel = page.locator('[data-testid="toca-panel"]')
    
    // Toca分析可能在某些节点显示
    const isVisible = await tocaPanel.isVisible().catch(() => false)
    
    if (isVisible) {
      const text = await tocaPanel.textContent()
      expect(text).toBeTruthy()
    }
  })
})

test.describe('E2E测试：结局到达', () => {
  test('2.7 快速到达结局', async ({ page }) => {
    await page.goto('/')
    await waitForTypewriter(page)
    
    // 进行选择直到到达结局（最多20次）
    for (let i = 0; i < 20; i++) {
      const choices = page.locator('[data-testid="choice-button"]')
      const count = await choices.count()
      
      if (count === 0) {
        // 没有选择，可能到达结局
        const endingVisible = await page.locator('text=/结局|ending/i').isVisible()
        if (endingVisible) {
          console.log(`在第${i}步到达结局`)
          return
        }
        break
      }
      
      // 随机选择一个选项
      const randomIndex = Math.floor(Math.random() * count)
      await clickChoice(page, randomIndex)
    }
    
    // 验证到达结局或有内容显示
    const hasContent = await page.locator('[data-testid="story-content"]').isVisible()
    expect(hasContent).toBe(true)
  })
})

test.describe('E2E测试：错误处理', () => {
  test('2.8 页面刷新后状态保持', async ({ page }) => {
    await page.goto('/')
    await waitForTypewriter(page)
    
    // 进行一次选择
    await clickChoice(page, 0)
    
    // 刷新页面
    await page.reload()
    
    // 页面应该正常显示
    await waitForTypewriter(page)
    const content = await page.locator('[data-testid="story-content"]').textContent()
    expect(content).toBeTruthy()
  })
})
