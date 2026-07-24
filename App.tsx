import React, { useState } from 'react';
import { ScreenTab, ChemicalElement, UserProfile } from './types';
import { getAllElements } from './data/periodicTableData';
import { discoveriesData } from './data/discoveriesData';
import { scientistsData } from './data/scientistsData';
import { initialUserProfile } from './data/quizData';
import { HeaderBar } from './components/HeaderBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeScreen } from './components/HomeScreen';
import { PeriodicTableScreen } from './components/PeriodicTableScreen';
import { ElementDetailScreen } from './components/ElementDetailScreen';
import { DiscoveryStoryScreen } from './components/DiscoveryStoryScreen';
import { ScientistProfileScreen } from './components/ScientistProfileScreen';
import { QuizScreen } from './components/QuizScreen';
import { MobileFrameWrapper } from './components/MobileFrameWrapper';
import { Flame, Sparkles, X, UserCheck, Trophy, Atom, Grid3X3 } from 'lucide-react';

export default function App() {
  const allElements = getAllElements();
  const [currentTab, setCurrentTab] = useState<ScreenTab>('home');
  const [viewMode, setViewMode] = useState<'frame' | 'fluid' | 'showcase'>('frame');
  const [selectedElement, setSelectedElement] = useState<ChemicalElement>(
    allElements.find(e => e.symbol === 'Ra') || allElements[0]
  );
  const [selectedStoryId, setSelectedStoryId] = useState<string>('radium-discovery');
  const [selectedScientistId, setSelectedScientistId] = useState<string>('marie-curie');
  const [profile, setProfile] = useState<UserProfile>(initialUserProfile);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  const handleSelectElement = (element: ChemicalElement) => {
    setSelectedElement(element);
    setCurrentTab('detail');
  };

  const handleSelectElementSymbol = (symbol: string) => {
    const found = allElements.find(e => e.symbol.toLowerCase() === symbol.toLowerCase());
    if (found) {
      setSelectedElement(found);
      setCurrentTab('detail');
    }
  };

  const handleNavigateToStory = (storyId: string) => {
    setSelectedStoryId(storyId);
    setCurrentTab('story');
  };

  const handleNavigateToScientist = (scientistId: string) => {
    setSelectedScientistId(scientistId);
    setCurrentTab('scientist');
  };

  const handleUpdateXp = (additionalXp: number) => {
    setProfile(prev => {
      const newXp = prev.xp + additionalXp;
      let newLevel = prev.level;
      let newNextXp = prev.nextLevelXp;

      if (newXp >= prev.nextLevelXp) {
        newLevel += 1;
        newNextXp += 1000;
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextLevelXp: newNextXp,
        quizzesCompleted: prev.quizzesCompleted + 1
      };
    });
  };

  // Render the current active screen
  const renderCurrentScreen = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeScreen
            elementOfTheDay={allElements.find(e => e.symbol === 'Ra') || allElements[0]}
            featuredStory={discoveriesData[0]}
            profile={profile}
            onNavigate={(tab, id) => {
              if (tab === 'story' && id) setSelectedStoryId(id);
              setCurrentTab(tab);
            }}
            onSelectElement={handleSelectElement}
          />
        );
      case 'table':
        return <PeriodicTableScreen onSelectElement={handleSelectElement} />;
      case 'detail':
        return (
          <ElementDetailScreen
            element={selectedElement}
            onBack={() => setCurrentTab('table')}
            onNavigateToStory={handleNavigateToStory}
            onNavigateToScientist={handleNavigateToScientist}
          />
        );
      case 'story':
        return (
          <DiscoveryStoryScreen
            initialStoryId={selectedStoryId}
            onNavigateToScientist={handleNavigateToScientist}
            onNavigateToElement={handleSelectElementSymbol}
          />
        );
      case 'scientist':
        return (
          <ScientistProfileScreen
            initialScientistId={selectedScientistId}
            onSelectElementSymbol={handleSelectElementSymbol}
          />
        );
      case 'quiz':
        return <QuizScreen profile={profile} onUpdateXp={handleUpdateXp} />;
      default:
        return null;
    }
  };

  // Render Showcase Matrix (All 6 screens displayed simultaneously)
  const renderShowcaseMatrix = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. HOME SCREEN */}
        <div className="bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-3 w-fit">
            Screen 1: Home Dashboard
          </div>
          <HomeScreen
            elementOfTheDay={allElements.find(e => e.symbol === 'Ra') || allElements[0]}
            featuredStory={discoveriesData[0]}
            profile={profile}
            onNavigate={(tab, id) => {
              if (tab === 'story' && id) setSelectedStoryId(id);
              setCurrentTab(tab);
              setViewMode('frame');
            }}
            onSelectElement={e => {
              setSelectedElement(e);
              setCurrentTab('detail');
              setViewMode('frame');
            }}
          />
        </div>

        {/* 2. PERIODIC TABLE */}
        <div className="bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-3 w-fit">
            Screen 2: Periodic Table Matrix
          </div>
          <PeriodicTableScreen
            onSelectElement={e => {
              setSelectedElement(e);
              setCurrentTab('detail');
              setViewMode('frame');
            }}
          />
        </div>

        {/* 3. ELEMENT DETAIL */}
        <div className="bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-3 w-fit">
            Screen 3: Element Detail & Orbital Shells
          </div>
          <ElementDetailScreen
            element={selectedElement}
            onBack={() => {
              setCurrentTab('table');
              setViewMode('frame');
            }}
            onNavigateToStory={id => {
              handleNavigateToStory(id);
              setViewMode('frame');
            }}
            onNavigateToScientist={id => {
              handleNavigateToScientist(id);
              setViewMode('frame');
            }}
          />
        </div>

        {/* 4. DISCOVERY STORY */}
        <div className="bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-3 w-fit">
            Screen 4: Discovery Story Deck
          </div>
          <DiscoveryStoryScreen
            initialStoryId="radium-discovery"
            onNavigateToScientist={id => {
              handleNavigateToScientist(id);
              setViewMode('frame');
            }}
            onNavigateToElement={sym => {
              handleSelectElementSymbol(sym);
              setViewMode('frame');
            }}
          />
        </div>

        {/* 5. SCIENTIST PROFILE */}
        <div className="bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-3 w-fit">
            Screen 5: Scientist Profile & Breakthroughs
          </div>
          <ScientistProfileScreen
            initialScientistId="marie-curie"
            onSelectElementSymbol={sym => {
              handleSelectElementSymbol(sym);
              setViewMode('frame');
            }}
          />
        </div>

        {/* 6. QUIZ */}
        <div className="bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-3 w-fit">
            Screen 6: Gamified Quiz Challenge
          </div>
          <QuizScreen profile={profile} onUpdateXp={handleUpdateXp} />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header Bar */}
      <HeaderBar
        profile={profile}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Container Wrapper */}
      <MobileFrameWrapper viewMode={viewMode} showcaseChildren={renderShowcaseMatrix()}>
        {viewMode !== 'showcase' && (
          <div className="flex-1 flex flex-col justify-between">
            {renderCurrentScreen()}
            <BottomNavBar currentTab={currentTab} onSelectTab={setCurrentTab} />
          </div>
        )}
      </MobileFrameWrapper>

      {/* Profile & Stats Overlay Drawer */}
      {isProfileOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl relative animate-in fade-in slide-in-from-bottom-5">
            <button
              onClick={() => setIsProfileOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-lg font-black text-white">
                  AC
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{profile.name}</h3>
                <p className="text-xs text-indigo-300 font-mono">{profile.title}</p>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-amber-400">
                    <Flame className="w-3.5 h-3.5 fill-amber-400" />
                    {profile.streakDays} Day Streak
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    Level {profile.level}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs text-slate-300 font-mono">
                <span>XP Progress:</span>
                <span className="text-cyan-400 font-bold">{profile.xp} / {profile.nextLevelXp} XP</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500"
                  style={{ width: `${(profile.xp / profile.nextLevelXp) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold mb-2">
                Unlocked Badges ({profile.badges.filter(b => b.unlocked).length})
              </h4>
              <div className="space-y-2">
                {profile.badges.map(b => (
                  <div
                    key={b.id}
                    className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${
                      b.unlocked
                        ? 'bg-indigo-950/40 border-indigo-500/30 text-slate-200'
                        : 'bg-slate-950 border-slate-900 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className={`w-4 h-4 ${b.unlocked ? 'text-amber-400' : 'text-slate-700'}`} />
                      <div>
                        <div className="font-bold">{b.name}</div>
                        <div className="text-[10px] text-slate-400">{b.description}</div>
                      </div>
                    </div>
                    {b.unlocked && <span className="text-[10px] font-mono text-emerald-400">Unlocked</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
