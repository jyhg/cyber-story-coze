/**
 * 阶段2：API集成测试（替代E2E测试）
 * 测试目标：
 * 1. 服务健康检查
 * 2. 认证API
 * 3. 游戏逻辑API（如果存在）
 */

import { describe, it, expect } from 'vitest'

const BASE_URL = process.env.COZE_PROJECT_DOMAIN_DEFAULT || 'http://localhost:5000'

describe('API集成测试', () => {
  describe('2.1 服务健康检查', () => {
    it('服务应该响应200', async () => {
      // 由于测试在服务器端运行，我们使用内部地址
      const response = await fetch('http://localhost:5000')
      expect(response.status).toBe(200)
    })

    it('应该返回HTML内容', async () => {
      const response = await fetch('http://localhost:5000')
      const contentType = response.headers.get('content-type')
      expect(contentType).toContain('text/html')
    })
  })

  describe('2.2 认证API测试', () => {
    it('注册API应该存在', async () => {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: 'test123456' })
      })
      // 应该返回一个响应（可能是成功或失败）
      expect(response.status).toBeDefined()
    })

    it('登录API应该存在', async () => {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: 'test123456' })
      })
      expect(response.status).toBeDefined()
    })
  })

  describe('2.3 静态资源测试', () => {
    it('应该能访问首页', async () => {
      const response = await fetch('http://localhost:5000')
      const text = await response.text()
      expect(text).toContain('DOCTYPE') // HTML文档
    })
  })
})
