"use client";

import { useState, useEffect } from 'react';
import { Typewriter } from './Typewriter';

interface TocaPanelProps {
  analysis?: string;
  comment?: string;
  sceneType?: 'work' | 'personal' | 'mixed';
}

export function TocaPanel({ analysis, comment, sceneType = 'mixed' }: TocaPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  // 合并分析内容
  const content = analysis || comment || '';
  
  if (!content) return null;

  // 根据场景类型决定风格
  const isPersonal = sceneType === 'personal';
  const isWork = sceneType === 'work';

  return (
    <div 
      data-testid="toca-panel"
      className={`
      rounded-lg overflow-hidden transition-all duration-300
      ${isPersonal 
        ? 'bg-gradient-to-b from-amber-950/50 to-amber-950/30 border border-amber-500/30' 
        : 'bg-gradient-to-b from-purple-950/50 to-gray-900/50 border border-purple-500/30'
      }
    `}>
      {/* 标题栏 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          w-full px-3 md:px-4 py-2 flex items-center justify-between
          ${isPersonal ? 'bg-amber-900/30 hover:bg-amber-900/50' : 'bg-purple-900/30 hover:bg-purple-900/50'}
          transition-colors
        `}
      >
        <div className="flex items-center gap-1.5 md:gap-2">
          <div className={`
            w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-xs
            ${isPersonal ? 'bg-amber-500/20 text-amber-300' : 'bg-purple-500/20 text-purple-300'}
          `}>
            🤖
          </div>
          <span className={`font-bold text-sm ${isPersonal ? 'text-amber-300' : 'text-purple-300'}`}>
            Toca
          </span>
          <span className="text-xs text-gray-500 font-mono hidden sm:inline">
            AI 助手
          </span>
        </div>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* 内容区 */}
      {isExpanded && (
        <div className="p-3 md:p-4">
          <div className={`
            text-sm leading-relaxed
            ${isPersonal ? 'text-amber-100/80' : 'text-purple-100/80'}
          `}>
            <Typewriter 
              text={content}
              speed={15}
            />
          </div>
          
          {/* 提示 */}
          <div className="mt-2 md:mt-3 pt-2 border-t border-gray-700/50">
            <span className="text-xs text-gray-500 font-mono">
              💡 这是 Toca 的分析建议，最终决策权在你
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
