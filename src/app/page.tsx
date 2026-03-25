import type { Metadata } from 'next';
import { Game } from '@/components/game/Game';

export const metadata: Metadata = {
  title: '失业模拟器 - TOM\'S JOURNEY',
  description: '2030年，AI大规模替代人类岗位。你扮演Tom，在AI助手Toca的帮助下，重新找到自己的方向。',
};

export default function Home() {
  return <Game />;
}
