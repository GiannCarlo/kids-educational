import type { Level } from '../types';

export interface LevelMeta {
  id: Level;
  label: string;
  name: string;
  emoji: string;
  color: string;
  gradient: string;
  description: string;
}

export const LEVEL_META: LevelMeta[] = [
  {
    id: 1,
    label: 'Level 1',
    name: 'Letters & Colors',
    emoji: '🌈',
    color: '#43a047',
    gradient: 'linear-gradient(135deg, #43a047, #8bc34a)',
    description: 'A is for Apple · What color is grass?',
  },
  {
    id: 2,
    label: 'Level 2',
    name: 'Basic Math',
    emoji: '➕',
    color: '#1e88e5',
    gradient: 'linear-gradient(135deg, #1e88e5, #00acc1)',
    description: 'Addition & Subtraction with small numbers',
  },
  {
    id: 3,
    label: 'Level 3',
    name: 'Times Tables',
    emoji: '✖️',
    color: '#f57c00',
    gradient: 'linear-gradient(135deg, #f57c00, #ef5350)',
    description: 'Multiplication & Division',
  },
  {
    id: 4,
    label: 'Level 4',
    name: 'Big Numbers',
    emoji: '🔢',
    color: '#8e24aa',
    gradient: 'linear-gradient(135deg, #8e24aa, #5e35b1)',
    description: 'Larger operations · harder equations',
  },
];
