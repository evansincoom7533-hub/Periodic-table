export type ElementCategory = 
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export interface RealLifeUse {
  title: string;
  description: string;
  iconName: string;
}

export interface ChemicalElement {
  number: number;
  symbol: string;
  name: string;
  atomicMass: string;
  category: ElementCategory;
  period: number;
  group: number; // 1-18, or 3 for lanthanides/actinides
  electronConfiguration: string;
  electronShells: number[]; // e.g. [2, 8, 14, 2]
  phase: 'Solid' | 'Liquid' | 'Gas' | 'Synthetic';
  density: string;
  meltingPoint: string;
  boilingPoint: string;
  electronegativity: number | null;
  summary: string;
  originAndHistory?: string;
  etymology?: string;
  discoveredBy: string;
  yearDiscovered: string;
  realLifeUses: RealLifeUse[];
  funFact: string;
  glowColor: string; // TailWind color or hex accent
  accentGradient: string;
  imageUrl?: string; // Real physical specimen photo
  specimenCaption?: string; // Description of the physical sample
  scientistId?: string;
  storyId?: string;
}

export interface StorySlide {
  title: string;
  subtitle: string;
  content: string;
  highlight: string;
  year: string;
  image?: string;
}

export interface DiscoveryStory {
  id: string;
  elementSymbol: string;
  elementName: string;
  title: string;
  year: string;
  scientistName: string;
  scientistId: string;
  scientistAvatar: string;
  summary: string;
  coverImage?: string;
  method: string;
  historicalImpact: string;
  slides: StorySlide[];
}

export interface Achievement {
  year: string;
  title: string;
  description: string;
}

export interface Scientist {
  id: string;
  name: string;
  title: string;
  avatar: string;
  lifespan: string;
  nationality: string;
  elementsDiscovered: string[]; // Symbols e.g. ['Ra', 'Po']
  bio: string;
  keyContributions: string[];
  famousQuote: string;
  achievements: Achievement[];
}

export interface QuizQuestion {
  id: string;
  category: 'symbols' | 'discoveries' | 'properties' | 'real-life';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
  badgeReward?: string;
}

export interface UserBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  dateUnlocked?: string;
}

export interface UserProfile {
  name: string;
  title: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  streakDays: number;
  elementsDiscoveredCount: number;
  quizzesCompleted: number;
  badges: UserBadge[];
}

export type ScreenTab = 'home' | 'table' | 'detail' | 'story' | 'scientist' | 'quiz';
