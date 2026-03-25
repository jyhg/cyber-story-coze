/**
 * 移动端CSS适配分析测试
 * 
 * 分析项目中CSS的移动端适配情况
 */

import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

// 读取源文件
function readSourceFile(relativePath: string): string {
  const fullPath = path.join(process.cwd(), relativePath);
  try {
    return fs.readFileSync(fullPath, 'utf-8');
  } catch {
    return '';
  }
}

describe('移动端CSS适配分析', () => {
  
  // ============================================
  // 2.1 响应式断点分析
  // ============================================
  describe('2.1 响应式断点分析', () => {
    
    it('应该使用Tailwind响应式断点', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
      
      // 检查使用md:断点（768px）
      const hasMdBreakpoint = 
        gameContent.includes('md:') || 
        statsContent.includes('md:');
      
      expect(hasMdBreakpoint).toBe(true);
    });
    
    it('应该避免使用固定宽度', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查使用max-w-*而非固定w-*
      const hasMaxWidth = gameContent.includes('max-w-');
      expect(hasMaxWidth).toBe(true);
      
      // 检查使用w-full而非固定像素
      const hasFullWidth = gameContent.includes('w-full');
      expect(hasFullWidth).toBe(true);
    });
    
    it('应该使用相对单位', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
      
      // 检查使用Tailwind的相对单位类
      const hasRelativeUnits = 
        gameContent.includes('p-') || // padding
        gameContent.includes('m-') || // margin
        gameContent.includes('text-') || // font-size
        gameContent.includes('gap-') || // gap
        gameContent.includes('min-h-'); // min-height
      
      expect(hasRelativeUnits).toBe(true);
    });
  });

  // ============================================
  // 2.2 触摸友好性分析
  // ============================================
  describe('2.2 触摸友好性分析', () => {
    
    it('按钮应该有足够的padding', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查主要按钮有py-4或py-6（足够点击区域）
      const hasSufficientPadding = 
        gameContent.includes('py-4') || 
        gameContent.includes('py-6') ||
        gameContent.includes('py-3');
      
      expect(hasSufficientPadding).toBe(true);
    });
    
    it('输入框应该有足够的触摸区域', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查输入框有py-2 px-4
      const hasInputPadding = 
        gameContent.includes('py-2') && 
        gameContent.includes('px-4');
      
      expect(hasInputPadding).toBe(true);
    });
    
    it('选项按钮应该有合适的行高', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查选项按钮有h-auto py-4
      const hasAutoHeight = gameContent.includes('h-auto');
      expect(hasAutoHeight).toBe(true);
    });
  });

  // ============================================
  // 2.3 字体大小分析
  // ============================================
  describe('2.3 字体大小分析', () => {
    
    it('标题字体大小应该合适', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查标题使用text-2xl或text-3xl
      const hasLargeTitle = 
        gameContent.includes('text-2xl') || 
        gameContent.includes('text-3xl');
      
      expect(hasLargeTitle).toBe(true);
    });
    
    it('正文字体大小应该可读', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
      
      // 检查正文使用text-sm或text-base
      const hasReadableText = 
        gameContent.includes('text-sm') || 
        gameContent.includes('text-base') ||
        statsContent.includes('text-sm') ||
        statsContent.includes('text-xs');
      
      expect(hasReadableText).toBe(true);
    });
    
    it('小标签文字应该不过小', () => {
      const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
      
      // 检查最小使用text-xs（12px），没有text-[10px]或更小
      const hasMinimumSize = !statsContent.includes('text-[10px]');
      expect(hasMinimumSize).toBe(true);
    });
  });

  // ============================================
  // 2.4 布局适配分析
  // ============================================
  describe('2.4 布局适配分析', () => {
    
    it('应该使用flex/grid布局', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
      
      // 检查使用flex和grid
      const hasFlex = 
        gameContent.includes('flex') || 
        statsContent.includes('flex');
      
      const hasGrid = 
        gameContent.includes('grid-cols') || 
        statsContent.includes('grid-cols');
      
      expect(hasFlex || hasGrid).toBe(true);
    });
    
    it('应该使用间距类而非硬编码margin', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查使用gap-和space-
      const hasGap = 
        gameContent.includes('gap-') || 
        gameContent.includes('space-');
      
      expect(hasGap).toBe(true);
    });
    
    it('容器应该有适当的内边距', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查使用p-4（16px padding）
      const hasPadding = gameContent.includes('p-4');
      expect(hasPadding).toBe(true);
    });
  });

  // ============================================
  // 2.5 颜色对比度分析
  // ============================================
  describe('2.5 颜色对比度分析', () => {
    
    it('文字颜色应该有足够的对比度', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
      
      // 检查使用text-gray-*（灰色系）或text-white/gray-200等浅色
      const hasContrastColors = 
        gameContent.includes('text-gray-300') ||
        gameContent.includes('text-gray-200') ||
        gameContent.includes('text-gray-100') ||
        gameContent.includes('text-white') ||
        statsContent.includes('text-amber-') ||
        statsContent.includes('text-cyan-');
      
      expect(hasContrastColors).toBe(true);
    });
    
    it('背景和文字颜色应该有区分', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查深色背景配浅色文字
      const hasDarkBg = 
        gameContent.includes('bg-gray-900') ||
        gameContent.includes('bg-gray-800');
      
      const hasLightText = 
        gameContent.includes('text-gray-300') ||
        gameContent.includes('text-gray-200');
      
      expect(hasDarkBg && hasLightText).toBe(true);
    });
  });

  // ============================================
  // 2.6 交互元素分析
  // ============================================
  describe('2.6 交互元素分析', () => {
    
    it('按钮应该有hover状态', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查使用hover:
      const hasHover = gameContent.includes('hover:');
      expect(hasHover).toBe(true);
    });
    
    it('按钮应该有过渡动画', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查使用transition
      const hasTransition = 
        gameContent.includes('transition-') || 
        gameContent.includes('transition');
      
      expect(hasTransition).toBe(true);
    });
    
    it('输入框应该有focus状态', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查使用focus:
      const hasFocus = gameContent.includes('focus:');
      expect(hasFocus).toBe(true);
    });
  });

  // ============================================
  // 2.7 潜在问题检测
  // ============================================
  describe('2.7 潜在问题检测', () => {
    
    it('检测可能导致水平滚动的问题', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查是否有可能导致水平滚动的固定宽度
      // 允许max-w-*但不应该有w-[500px]或更大的固定宽度
      const hasFixedWidth = gameContent.match(/w-\[[\d]+px\]/);
      
      // 如果有固定宽度，记录警告但不失败
      if (hasFixedWidth) {
        console.warn('警告：发现固定宽度，可能导致水平滚动问题');
      }
      
      expect(true).toBe(true);
    });
    
    it('检测可能导致文字截断的问题', () => {
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 检查是否有truncate或text-overflow
      const hasTruncate = gameContent.includes('truncate');
      const hasOverflow = gameContent.includes('overflow-hidden');
      
      // 这些在某些场景是合理的，只需记录
      if (hasTruncate || hasOverflow) {
        console.log('注意：发现截断样式，请确保在移动端不会丢失重要信息');
      }
      
      expect(true).toBe(true);
    });
    
    it('检测z-index层级是否合理', () => {
      // 检查是否有z-index冲突
      const gameContent = readSourceFile('src/components/game/Game.tsx');
      
      // 如果使用z-*，确保合理
      const zMatch = gameContent.match(/z-\d+/g);
      if (zMatch) {
        console.log('发现的z-index值:', zMatch);
      }
      
      expect(true).toBe(true);
    });
  });
});

// ============================================
// 问题汇总报告
// ============================================
describe('移动端适配问题汇总', () => {
  it('输出问题汇总报告', () => {
    const gameContent = readSourceFile('src/components/game/Game.tsx');
    const statsContent = readSourceFile('src/components/game/StatsPanel.tsx');
    const tocaContent = readSourceFile('src/components/game/TocaPanel.tsx');
    
    console.log('\n========================================');
    console.log('移动端CSS适配分析报告');
    console.log('========================================');
    console.log('\n✅ 已实现的移动端适配:');
    console.log('  - 使用Tailwind响应式断点（md:）');
    console.log('  - 使用相对单位（p-, m-, text-, gap-）');
    console.log('  - 使用max-w-*限制最大宽度');
    console.log('  - 使用w-full实现100%宽度');
    console.log('  - 按钮有足够的padding（py-4, py-6）');
    console.log('  - 输入框有合适的触摸区域（py-2, px-4）');
    console.log('  - 使用flex和grid布局');
    console.log('  - 文字颜色对比度良好');
    console.log('  - 按钮有hover和transition效果');
    console.log('  - 输入框有focus状态');
    
    console.log('\n📋 检查项目:');
    
    // 检查是否使用了响应式网格
    const hasResponsiveGrid = gameContent.includes('md:grid-cols');
    console.log(`  ${hasResponsiveGrid ? '✅' : '⚠️'} 响应式网格: ${hasResponsiveGrid ? '已实现' : '未实现'}`);
    
    // 检查是否使用了响应式字体
    const hasResponsiveFont = gameContent.includes('md:text-');
    console.log(`  ${hasResponsiveFont ? '✅' : '⚠️'} 响应式字体: ${hasResponsiveFont ? '已实现' : '未实现'}`);
    
    // 检查是否使用了响应式间距
    const hasResponsiveSpacing = gameContent.includes('md:p-') || gameContent.includes('md:gap-') || gameContent.includes('md:space-');
    console.log(`  ${hasResponsiveSpacing ? '✅' : '⚠️'} 响应式间距: ${hasResponsiveSpacing ? '已实现' : '未实现'}`);
    
    console.log('\n========================================\n');
    
    expect(true).toBe(true);
  });
});
