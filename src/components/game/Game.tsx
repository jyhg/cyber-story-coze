"use client";

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Typewriter } from './Typewriter';
import { StatsPanel } from './StatsPanel';
import { TocaPanel } from './TocaPanel';
import { 
  GameStats, 
  PlayerStats, 
  EnvironmentVars,
  CharacterBackground,
  StoryNode,
  Choice,
  INITIAL_PLAYER_STATS,
  INITIAL_ENVIRONMENT
} from '@/lib/game-types';
import { getNodeById } from '@/lib/story-nodes';
import { getEndingById } from '@/lib/story-endings';
import { generateRandomBackground, calculateInitialStats, generateIntroText } from '@/lib/game-utils';

// 游戏状态
type GamePhase = 'start' | 'intro' | 'playing' | 'ending';

// 本地存储键
const STORAGE_KEY = 'tom_game_state';
const USER_KEY = 'tom_game_user';

export function Game() {
  const [phase, setPhase] = useState<GamePhase>('start');
  const [background, setBackground] = useState<CharacterBackground | null>(null);
  const [playerStats, setPlayerStats] = useState<PlayerStats>(INITIAL_PLAYER_STATS);
  const [environmentVars, setEnvironmentVars] = useState<EnvironmentVars>(INITIAL_ENVIRONMENT);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const [user, setUser] = useState<{ email: string; token: string } | null>(null);
  
  // 登录表单状态
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [authError, setAuthError] = useState('');

  // 初始化：从本地存储恢复状态
  useEffect(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse saved user');
      }
    }
  }, []);

  // 处理登录/注册
  const handleAuth = async () => {
    setAuthError('');
    
    if (!email || !password) {
      setAuthError('请填写邮箱和密码');
      return;
    }

    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.error || '操作失败');
        return;
      }

      setUser({ email: data.user.email, token: data.token });
      localStorage.setItem(USER_KEY, JSON.stringify({ email: data.user.email, token: data.token }));
    } catch (e) {
      setAuthError('网络错误，请重试');
    }
  };

  // 开始新游戏
  const startNewGame = useCallback(() => {
    const bg = generateRandomBackground();
    const stats = calculateInitialStats(bg);
    
    setBackground(bg);
    setPlayerStats(stats.playerStats);
    setEnvironmentVars(stats.environmentVars);
    setHistory([]);
    setPhase('intro');
    setIsTyping(true);
  }, []);

  // 继续游戏（从存档）
  const continueGame = useCallback(() => {
    // TODO: 实现存档加载
    startNewGame();
  }, [startNewGame]);

  // 从介绍进入游戏
  const startPlaying = useCallback(() => {
    const firstNode = getNodeById('intro_1');
    if (firstNode) {
      setCurrentNode(firstNode);
      setHistory(['intro_1']);
      setPhase('playing');
      setIsTyping(true);
    }
  }, []);

  // 处理选择
  const handleChoice = useCallback((choice: Choice) => {
    // 应用效果
    if (choice.effects.player) {
      setPlayerStats(prev => ({
        health: Math.max(0, Math.min(100, prev.health + (choice.effects.player?.health || 0))),
        resources: Math.max(0, Math.min(100, prev.resources + (choice.effects.player?.resources || 0))),
        trust: Math.max(0, Math.min(100, prev.trust + (choice.effects.player?.trust || 0)))
      }));
    }
    if (choice.effects.environment) {
      setEnvironmentVars(prev => ({
        socialEnv: Math.max(0, Math.min(100, prev.socialEnv + (choice.effects.environment?.socialEnv || 0))),
        techChange: Math.max(0, Math.min(100, prev.techChange + (choice.effects.environment?.techChange || 0))),
        competitors: Math.max(0, Math.min(100, prev.competitors + (choice.effects.environment?.competitors || 0))),
        partners: Math.max(0, Math.min(100, prev.partners + (choice.effects.environment?.partners || 0)))
      }));
    }

    // 检查是否是结局节点
    const endingNode = getEndingById(choice.nextNode);
    if (endingNode) {
      setCurrentNode(endingNode);
      setHistory(prev => [...prev, choice.nextNode]);
      setPhase('ending');
      setIsTyping(true);
      return;
    }

    // 获取下一个节点
    const nextNode = getNodeById(choice.nextNode);
    if (nextNode) {
      setCurrentNode(nextNode);
      setHistory(prev => [...prev, choice.nextNode]);
      setIsTyping(true);
    }
  }, []);

  // 重新开始
  const restart = useCallback(() => {
    setPhase('start');
    setCurrentNode(null);
    setHistory([]);
    setBackground(null);
    setPlayerStats(INITIAL_PLAYER_STATS);
    setEnvironmentVars(INITIAL_ENVIRONMENT);
  }, []);

  // 登出
  const handleLogout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
  }, []);

  // ================== 渲染 ==================

  // 开始界面
  if (phase === 'start') {
    return (
      <div className="min-h-screen flex items-center justify-center p-3 md:p-4 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%), 
                               radial-gradient(circle at 80% 50%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)`
            }}
          />
        </div>

        <Card className="relative max-w-md w-full bg-gray-900/80 backdrop-blur-xl border-purple-500/30 shadow-[0_0_50px_rgba(139,92,246,0.2)]">
          <CardHeader className="text-center space-y-1 md:space-y-2">
            <div className="text-4xl md:text-5xl mb-1 md:mb-2">🌆</div>
            <CardTitle className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-cyan-400 to-amber-400 bg-clip-text text-transparent">
              失业模拟器
            </CardTitle>
            <p className="text-gray-400 text-xs md:text-sm font-mono">TOM'S JOURNEY — 2030</p>
          </CardHeader>
          <CardContent className="space-y-3 md:space-y-4">
            {!user ? (
              <>
                <div className="space-y-2 md:space-y-3">
                  <input
                    type="email"
                    placeholder="邮箱"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:border-purple-500 focus:outline-none text-base"
                  />
                  <input
                    type="password"
                    placeholder="密码（至少6位）"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:border-purple-500 focus:outline-none text-base"
                  />
                </div>
                {authError && (
                  <p className="text-red-400 text-sm text-center">{authError}</p>
                )}
                <Button
                  onClick={handleAuth}
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 py-5 md:py-6 text-base"
                >
                  {isRegister ? '注册' : '登录'}
                </Button>
                <p className="text-center text-gray-500 text-sm">
                  {isRegister ? '已有账号？' : '没有账号？'}
                  <button
                    onClick={() => { setIsRegister(!isRegister); setAuthError(''); }}
                    className="text-purple-400 hover:text-purple-300 ml-1"
                  >
                    {isRegister ? '登录' : '注册'}
                  </button>
                </p>
              </>
            ) : (
              <>
                <p className="text-gray-400 text-sm text-center">
                  欢迎，<span className="text-purple-400">{user.email}</span>
                </p>
                <Button
                  onClick={startNewGame}
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 py-5 md:py-6 text-base md:text-lg font-bold"
                >
                  开始新游戏
                </Button>
                <Button
                  onClick={continueGame}
                  variant="outline"
                  className="w-full border-purple-500/50 text-purple-300 hover:bg-purple-500/10"
                >
                  继续游戏
                </Button>
                <button
                  onClick={handleLogout}
                  className="w-full text-gray-500 text-sm hover:text-gray-400"
                >
                  退出登录
                </button>
              </>
            )}
            <div className="pt-4 border-t border-gray-700/50 text-center">
              <p className="text-xs text-gray-500 font-mono">
                60个故事节点 · 20+种结局 · 7项数值维度
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 介绍界面（随机开局）
  if (phase === 'intro' && background) {
    const introText = generateIntroText(background);
    const stats = calculateInitialStats(background);

    return (
      <div className="min-h-screen p-4 bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900">
        <div className="max-w-4xl mx-auto pt-8">
          {/* 状态栏 */}
          <StatsPanel 
            playerStats={stats.playerStats} 
            environmentVars={stats.environmentVars}
            sceneType="mixed"
          />

          {/* 主内容 */}
          <Card className="mt-6 bg-gray-900/70 backdrop-blur-xl border-purple-500/20 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
            <CardHeader>
              <CardTitle className="text-xl font-bold bg-gradient-to-r from-amber-400 to-purple-400 bg-clip-text text-transparent font-mono">
                序章：你的故事
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 角色信息 */}
              <div className="p-4 rounded-lg bg-amber-950/30 border border-amber-500/30">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-amber-400">年龄段</span>
                    <p className="text-gray-200 font-mono">{background.age === 'young' ? '25-30岁' : background.age === 'middle' ? '35-40岁' : '45-55岁'}</p>
                  </div>
                  <div>
                    <span className="text-amber-400">专业技能</span>
                    <p className="text-gray-200 font-mono">{background.skill}</p>
                  </div>
                  <div>
                    <span className="text-amber-400">家庭状况</span>
                    <p className="text-gray-200 font-mono">{background.family === 'single' ? '单身' : background.family === 'married' ? '已婚' : '有孩子'}</p>
                  </div>
                  <div>
                    <span className="text-amber-400">失业原因</span>
                    <p className="text-gray-200 font-mono text-xs leading-tight">{background.layoffReason.substring(0, 20)}...</p>
                  </div>
                </div>
              </div>

              {/* 介绍文本 */}
              <div className="min-h-[150px] text-gray-300 font-mono text-sm md:text-base">
                {isTyping ? (
                  <Typewriter
                    text={introText}
                    speed={20}
                    onComplete={() => setIsTyping(false)}
                  />
                ) : (
                  <p className="whitespace-pre-line">{introText}</p>
                )}
              </div>

              {/* 开始按钮 */}
              {!isTyping && (
                <div className="pt-4 border-t border-purple-500/10">
                  <Button
                    onClick={startPlaying}
                    className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 py-4 font-bold"
                  >
                    开始你的旅程
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // 结局界面
  if (phase === 'ending' && currentNode) {
    const ending = currentNode as StoryNode & {
      endingType?: { level: 'failure' | 'mediocre' | 'success' | 'brilliant'; dimension: 'personal' | 'social' | 'tech' | 'moral' };
      summary?: string;
    };
    
    const levelColors: Record<string, string> = {
      failure: 'from-red-600 to-orange-600',
      mediocre: 'from-yellow-600 to-amber-600',
      success: 'from-green-600 to-cyan-600',
      brilliant: 'from-purple-600 to-pink-600'
    };
    const levelLabels: Record<string, string> = {
      failure: '失败',
      mediocre: '平庸',
      success: '成功',
      brilliant: '辉煌'
    };
    const dimensionLabels: Record<string, string> = {
      personal: '个人幸福',
      social: '社会影响',
      tech: '技术变革',
      moral: '道德抉择'
    };

    const level = ending.endingType?.level || 'mediocre';
    const dimension = ending.endingType?.dimension || 'personal';

    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <Card className="max-w-2xl w-full bg-gray-900/80 backdrop-blur-xl border-purple-500/30 shadow-[0_0_50px_rgba(139,92,246,0.3)]">
          <CardHeader className="text-center space-y-4">
            <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold bg-gradient-to-r ${levelColors[level]} text-white`}>
              {levelLabels[level]}结局
            </div>
            <CardTitle className="text-2xl font-bold text-purple-400 font-mono">
              {currentNode.title}
            </CardTitle>
            <p className="text-gray-400 text-sm">
              维度：{dimensionLabels[dimension]}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-gray-300 font-mono text-sm leading-relaxed whitespace-pre-line">
              {isTyping ? (
                <Typewriter
                  text={currentNode.content}
                  speed={15}
                  onComplete={() => setIsTyping(false)}
                />
              ) : (
                currentNode.content
              )}
            </div>

            {!isTyping && (
              <>
                {/* 最终数值 */}
                <div className="p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                  <h4 className="text-sm font-bold text-gray-400 mb-2">最终状态</h4>
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>体力: <span className="text-red-400">{playerStats.health}</span></div>
                    <div>物资: <span className="text-amber-400">{playerStats.resources}</span></div>
                    <div>信任: <span className="text-green-400">{playerStats.trust}</span></div>
                  </div>
                </div>

                {/* 总结 */}
                {ending.summary && (
                  <p className="text-center text-gray-400 text-sm italic">
                    "{ending.summary}"
                  </p>
                )}

                <Button
                  onClick={restart}
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 py-4 font-bold"
                >
                  再来一次
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // 游戏主界面
  if (phase === 'playing' && currentNode) {
    const isWorkScene = currentNode.sceneType === 'work';
    const isPersonalScene = currentNode.sceneType === 'personal';

    return (
      <div className={`min-h-screen p-3 md:p-4 ${
        isPersonalScene 
          ? 'bg-gradient-to-br from-amber-950/50 via-gray-900 to-gray-900' 
          : 'bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900'
      }`}>
        <div className="max-w-4xl mx-auto pt-2 md:pt-4">
          {/* 状态栏 */}
          <StatsPanel 
            playerStats={playerStats} 
            environmentVars={environmentVars}
            sceneType={currentNode.sceneType}
          />

          {/* Toca面板 */}
          {(currentNode.tocaAnalysis || currentNode.choices[0]?.tocaComment) && (
            <div className="mt-3 md:mt-4">
              <TocaPanel 
                analysis={currentNode.tocaAnalysis}
                sceneType={currentNode.sceneType}
              />
            </div>
          )}

          {/* 主内容 */}
          <Card className={`mt-4 md:mt-6 backdrop-blur-xl shadow-[0_0_30px_rgba(139,92,246,0.15)] ${
            isPersonalScene 
              ? 'bg-amber-950/30 border-amber-500/30' 
              : 'bg-gray-900/70 border-purple-500/20'
          }`}>
            <CardHeader className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <CardTitle className={`text-lg md:text-xl font-bold font-mono ${
                  isPersonalScene 
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent'
                }`}>
                  {currentNode.title}
                </CardTitle>
                <span className="text-xs text-gray-500 font-mono">
                  步骤 {history.length}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 故事内容 */}
              <div 
                data-testid="story-content"
                className={`min-h-[120px] font-mono text-sm md:text-base leading-relaxed ${
                  isPersonalScene ? 'text-amber-100/80' : 'text-gray-300'
                }`}
              >
                {isTyping ? (
                  <Typewriter
                    text={currentNode.content}
                    speed={20}
                    onComplete={() => setIsTyping(false)}
                  />
                ) : (
                  <p className="whitespace-pre-line">{currentNode.content}</p>
                )}
              </div>

              {/* 选项 */}
              {!isTyping && currentNode.choices.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-700/50">
                  {currentNode.choices.map((choice, index) => (
                    <Button
                      key={choice.id}
                      data-testid="choice-button"
                      onClick={() => handleChoice(choice)}
                      variant="outline"
                      className={`w-full justify-start text-left h-auto py-4 px-5 font-mono text-sm transition-all duration-300 ${
                        isPersonalScene
                          ? 'bg-amber-950/50 border-amber-500/30 hover:border-amber-500/60 hover:bg-amber-900/30 text-amber-100'
                          : 'bg-gray-800/50 border-purple-500/30 hover:border-purple-500/60 hover:bg-purple-900/30 text-gray-200'
                      }`}
                    >
                      <span className="text-purple-400 mr-3 font-bold">{index + 1}.</span>
                      <span className="flex-1">{choice.text}</span>
                      {/* 效果预览 */}
                      {(choice.effects.player || choice.effects.environment) && (
                        <span className="ml-2 text-xs opacity-70 flex gap-2 flex-wrap">
                          {choice.effects.player?.health !== undefined && choice.effects.player.health !== 0 && (
                            <span className={choice.effects.player.health > 0 ? 'text-green-400' : 'text-red-400'}>
                              ❤️{choice.effects.player.health > 0 ? '+' : ''}{choice.effects.player.health}
                            </span>
                          )}
                          {choice.effects.player?.resources !== undefined && choice.effects.player.resources !== 0 && (
                            <span className={choice.effects.player.resources > 0 ? 'text-amber-400' : 'text-red-400'}>
                              💰{choice.effects.player.resources > 0 ? '+' : ''}{choice.effects.player.resources}
                            </span>
                          )}
                          {choice.effects.player?.trust !== undefined && choice.effects.player.trust !== 0 && (
                            <span className={choice.effects.player.trust > 0 ? 'text-green-400' : 'text-red-400'}>
                              🤝{choice.effects.player.trust > 0 ? '+' : ''}{choice.effects.player.trust}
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
            <span className="text-purple-500/50">◆</span> 失业模拟器 TOM'S JOURNEY <span className="text-cyan-500/50">◆</span> 2030
          </div>
        </div>
      </div>
    );
  }

  return null;
}
