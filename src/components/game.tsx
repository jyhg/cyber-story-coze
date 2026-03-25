"use client";

import { useState, useCallback, useEffect } from 'react';
import { GameNode, GameStats, INITIAL_STATS, getGameNode, applyEffects, isGameOver, getEndingTitle } from '@/lib/game-data';
import { Typewriter } from '@/components/typewriter';
import { StatsBar } from '@/components/stats-bar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function Game() {
  const [currentNode, setCurrentNode] = useState<GameNode | null>(null);
  const [stats, setStats] = useState<GameStats>(INITIAL_STATS);
  const [isTyping, setIsTyping] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const node = getGameNode(1);
    if (node) {
      setCurrentNode(node);
      setHistory([1]);
    }
  }, []);

  useEffect(() => {
    setFadeIn(true);
    const timer = setTimeout(() => setFadeIn(false), 500);
    return () => clearTimeout(timer);
  }, [currentNode?.id]);

  const handleChoice = useCallback((choice: { nextNode: number; effects: { health?: number; supplies?: number; trust?: number } }) => {
    const newStats = applyEffects(stats, choice.effects);
    setStats(newStats);

    if (isGameOver(newStats)) {
      setGameOver(true);
      return;
    }

    const nextNode = getGameNode(choice.nextNode);
    if (nextNode) {
      setCurrentNode(nextNode);
      setHistory(prev => [...prev, choice.nextNode]);
      setIsTyping(true);
    }
  }, [stats]);

  const restartGame = useCallback(() => {
    const node = getGameNode(1);
    if (node) {
      setCurrentNode(node);
      setStats(INITIAL_STATS);
      setHistory([1]);
      setGameOver(false);
      setIsTyping(true);
      setGameStarted(true);
    }
  }, []);

  const startGame = useCallback(() => {
    setGameStarted(true);
    setIsTyping(true);
  }, []);

  // 开始界面
  if (!gameStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* 网格背景 */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}
          />
          {/* 光晕效果 */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        
        <Card className="relative max-w-2xl w-full bg-gray-900/80 backdrop-blur-xl border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.3)]">
          <CardHeader className="text-center space-y-4">
            <div className="text-6xl mb-4">🌃</div>
            <CardTitle className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              霓虹猎人
            </CardTitle>
            <p className="text-cyan-300/80 font-mono text-sm tracking-wider">
              NEON HUNTER — 2077
            </p>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <div className="space-y-3 text-gray-300 font-mono">
              <p className="text-sm">在2077年的霓虹城中，一块神秘的AI芯片「普罗米修斯」失踪了...</p>
              <p className="text-sm text-cyan-400">你的选择将决定人类与AI的未来</p>
            </div>
            
            <div className="pt-4 space-y-3">
              <Button 
                onClick={startGame}
                className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold py-6 text-lg shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all duration-300"
              >
                开始冒险
              </Button>
              <p className="text-xs text-gray-500 font-mono">
                15个故事节点 · 4种不同结局 · 3项数值管理
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 游戏结束界面（数值归零）
  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900">
        <Card className="max-w-lg w-full bg-gray-900/80 backdrop-blur-xl border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.3)]">
          <CardHeader className="text-center space-y-4">
            <div className="text-6xl">💀</div>
            <CardTitle className="text-3xl font-bold text-red-400">
              任务失败
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p className="text-gray-300 font-mono text-sm">
              {stats.health <= 0 && "你的体力耗尽，倒在了霓虹城的暗巷中..."}
              {stats.supplies <= 0 && "物资耗尽，你无法在残酷的城市中生存..."}
            </p>
            <div className="pt-4">
              <Button 
                onClick={restartGame}
                className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold py-4 px-8 shadow-[0_0_20px_rgba(239,68,68,0.4)]"
              >
                重新开始
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 结局界面
  if (currentNode?.isEnding) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
        </div>
        
        <Card className="relative max-w-2xl w-full bg-gray-900/80 backdrop-blur-xl border-purple-500/30 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
          <CardHeader className="text-center space-y-4">
            <div className="text-5xl mb-2">
              {currentNode.endingType === 'survival' && '🌟'}
              {currentNode.endingType === 'redemption' && '✨'}
              {currentNode.endingType === 'destruction' && '💀'}
            </div>
            <CardTitle className="text-2xl font-bold text-purple-400">
              {getEndingTitle(currentNode.endingType || '')}
            </CardTitle>
            <p className="text-lg text-cyan-300 font-mono">
              {currentNode.title}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-gray-300 font-mono text-sm leading-relaxed whitespace-pre-line">
              {currentNode.content}
            </div>
            
            <div className="pt-4 border-t border-purple-500/20">
              <p className="text-xs text-gray-500 mb-4 text-center font-mono">
                最终状态：体力 {stats.health} | 物资 {stats.supplies} | 信任 {stats.trust}
              </p>
              <Button 
                onClick={restartGame}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                再来一次
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 游戏主界面
  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 网格背景 */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        {/* 动态光晕 */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto pt-4">
        {/* 顶部状态栏 */}
        <div className="mb-6">
          <StatsBar stats={stats} />
        </div>

        {/* 主内容区 */}
        <Card className={`bg-gray-900/70 backdrop-blur-xl border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-opacity duration-500 ${fadeIn ? 'opacity-0' : 'opacity-100'}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-mono">
                {currentNode?.title}
              </CardTitle>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                <span>节点 {currentNode?.id}</span>
                <span className="text-cyan-500">|</span>
                <span>进度 {Math.round((history.length / 15) * 100)}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* 故事内容 */}
            <div className="min-h-[150px] text-gray-300 font-mono text-sm md:text-base leading-relaxed">
              {isTyping ? (
                <Typewriter 
                  text={currentNode?.content || ''} 
                  speed={25}
                  onComplete={() => setIsTyping(false)}
                />
              ) : (
                <p className="whitespace-pre-line">{currentNode?.content}</p>
              )}
            </div>

            {/* 选项按钮 */}
            {!isTyping && currentNode?.choices && currentNode.choices.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-cyan-500/10">
                {currentNode.choices.map((choice, index) => (
                  <Button
                    key={index}
                    onClick={() => handleChoice(choice)}
                    className="w-full justify-start text-left h-auto py-4 px-5 bg-gradient-to-r from-gray-800 to-gray-800/50 hover:from-cyan-900/50 hover:to-purple-900/50 border border-cyan-500/20 hover:border-cyan-500/50 text-gray-200 hover:text-cyan-300 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
                  >
                    <span className="text-cyan-400 mr-3 font-bold">{index + 1}.</span>
                    <span className="flex-1">{choice.text}</span>
                    {(choice.effects.health || choice.effects.supplies || choice.effects.trust) && (
                      <span className="ml-2 text-xs opacity-70 flex gap-2">
                        {choice.effects.health && choice.effects.health !== 0 && (
                          <span className={choice.effects.health > 0 ? 'text-green-400' : 'text-red-400'}>
                            ❤️{choice.effects.health > 0 ? '+' : ''}{choice.effects.health}
                          </span>
                        )}
                        {choice.effects.supplies && choice.effects.supplies !== 0 && (
                          <span className={choice.effects.supplies > 0 ? 'text-amber-400' : 'text-red-400'}>
                            🎒{choice.effects.supplies > 0 ? '+' : ''}{choice.effects.supplies}
                          </span>
                        )}
                        {choice.effects.trust && choice.effects.trust !== 0 && (
                          <span className={choice.effects.trust > 0 ? 'text-cyan-400' : 'text-red-400'}>
                            🤝{choice.effects.trust > 0 ? '+' : ''}{choice.effects.trust}
                          </span>
                        )}
                      </span>
                    )}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 底部装饰 */}
        <div className="mt-4 text-center text-xs text-gray-600 font-mono">
          <span className="text-cyan-500/50">◈</span> 霓虹猎人 NEON HUNTER 2077 <span className="text-purple-500/50">◈</span>
        </div>
      </div>
    </div>
  );
}
