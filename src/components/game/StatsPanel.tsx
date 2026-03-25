"use client";

import { PlayerStats, EnvironmentVars } from '@/lib/game-types';
import { Progress } from '@/components/ui/progress';

interface StatsPanelProps {
  playerStats: PlayerStats;
  environmentVars: EnvironmentVars;
  sceneType?: 'work' | 'personal' | 'mixed';
}

export function StatsPanel({ playerStats, environmentVars, sceneType = 'mixed' }: StatsPanelProps) {
  // 根据场景类型决定显示风格
  const isWork = sceneType === 'work';
  const isPersonal = sceneType === 'personal';

  return (
    <div 
      data-testid="stats-panel"
      className={`rounded-lg p-3 md:p-4 ${
        isWork 
          ? 'bg-gray-900/80 border border-cyan-500/30' 
          : isPersonal 
            ? 'bg-amber-950/30 border border-amber-500/30'
            : 'bg-gray-900/60 border border-gray-700/50'
      }`}>
      {/* 玩家属性 */}
      <div className="mb-3 md:mb-4">
        <h3 className={`text-xs font-bold mb-2 md:mb-3 ${
          isPersonal ? 'text-amber-300' : 'text-cyan-300'
        }`}>
          {isPersonal ? '◈ 个人状态' : '◆ 个人属性'}
        </h3>
        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {/* 体力 */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-red-400 flex items-center gap-1">
                <span>❤️</span>
                <span className="font-mono">体力</span>
              </span>
              <span data-testid="stat-health" className="text-red-300 font-bold font-mono">{playerStats.health}</span>
            </div>
            <Progress 
              value={playerStats.health} 
              className="h-1.5 bg-gray-800"
            />
          </div>

          {/* 物资 */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-amber-400 flex items-center gap-1">
                <span>💰</span>
                <span className="font-mono">物资</span>
              </span>
              <span data-testid="stat-resources" className="text-amber-300 font-bold font-mono">{playerStats.resources}</span>
            </div>
            <Progress 
              value={playerStats.resources} 
              className="h-1.5 bg-gray-800"
            />
          </div>

          {/* 信任 */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-green-400 flex items-center gap-1">
                <span>🤝</span>
                <span className="font-mono">信任</span>
              </span>
              <span data-testid="stat-trust" className="text-green-300 font-bold font-mono">{playerStats.trust}</span>
            </div>
            <Progress 
              value={playerStats.trust} 
              className="h-1.5 bg-gray-800"
            />
          </div>
        </div>
      </div>

      {/* 环境变量 */}
      <div>
        <h3 className={`text-xs font-bold mb-2 md:mb-3 ${
          isWork ? 'text-purple-300' : 'text-gray-400'
        }`}>
          {isWork ? '◆ 外部环境' : '◈ 环境因素'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 md:gap-2">
          {/* 社会环境 */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-blue-400">🌐 社会环境</span>
            <Progress 
              value={environmentVars.socialEnv} 
              className="h-1 flex-1 bg-gray-800"
            />
            <span className="text-blue-300 font-mono w-8 text-right">{environmentVars.socialEnv}</span>
          </div>

          {/* 技术变革 */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-purple-400">⚡ 技术变革</span>
            <Progress 
              value={environmentVars.techChange} 
              className="h-1 flex-1 bg-gray-800"
            />
            <span className="text-purple-300 font-mono w-8 text-right">{environmentVars.techChange}</span>
          </div>

          {/* 竞争对手 */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-orange-400">👥 竞争对手</span>
            <Progress 
              value={environmentVars.competitors} 
              className="h-1 flex-1 bg-gray-800"
            />
            <span className="text-orange-300 font-mono w-8 text-right">{environmentVars.competitors}</span>
          </div>

          {/* 合作伙伴 */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-cyan-400">🤲 合作伙伴</span>
            <Progress 
              value={environmentVars.partners} 
              className="h-1 flex-1 bg-gray-800"
            />
            <span className="text-cyan-300 font-mono w-8 text-right">{environmentVars.partners}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
