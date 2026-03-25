"use client";

import { GameStats } from '@/lib/game-data';
import { Progress } from '@/components/ui/progress';

interface StatsBarProps {
  stats: GameStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      {/* 体力值 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-red-400 font-mono flex items-center gap-2">
            <span className="text-lg">❤️</span> 体力
          </span>
          <span className="text-red-300 font-bold">{stats.health}/100</span>
        </div>
        <Progress 
          value={stats.health} 
          className="h-3 bg-gray-800 border border-red-900/50"
        />
        <style jsx global>{`
          .progress-bar > div > div {
            background: linear-gradient(90deg, #ef4444, #f87171) !important;
            box-shadow: 0 0 10px rgba(239, 68, 68, 0.5);
          }
        `}</style>
      </div>

      {/* 物资值 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-amber-400 font-mono flex items-center gap-2">
            <span className="text-lg">🎒</span> 物资
          </span>
          <span className="text-amber-300 font-bold">{stats.supplies}/100</span>
        </div>
        <Progress 
          value={stats.supplies} 
          className="h-3 bg-gray-800 border border-amber-900/50"
        />
        <style jsx global>{`
          .progress-bar-supplies > div > div {
            background: linear-gradient(90deg, #f59e0b, #fbbf24) !important;
            box-shadow: 0 0 10px rgba(245, 158, 11, 0.5);
          }
        `}</style>
      </div>

      {/* 信任值 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-cyan-400 font-mono flex items-center gap-2">
            <span className="text-lg">🤝</span> 信任
          </span>
          <span className="text-cyan-300 font-bold">{stats.trust}/100</span>
        </div>
        <Progress 
          value={stats.trust} 
          className="h-3 bg-gray-800 border border-cyan-900/50"
        />
        <style jsx global>{`
          .progress-bar-trust > div > div {
            background: linear-gradient(90deg, #06b6d4, #22d3ee) !important;
            box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
          }
        `}</style>
      </div>
    </div>
  );
}
