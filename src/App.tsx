import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Droplets,
  Globe2,
  HelpCircle,
  Lock,
  Mountain,
  Play,
  RotateCcw,
  Sparkles,
  Trees,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { IMG_PATHS, LEVELS_DATA } from './data/levelsData';
import { StudentProgress } from './types/curriculum';
import {
  computeSummaryStats,
  isLevelUnlocked,
  loadProgress,
  resetProgress,
  saveProgress,
} from './utils/storage';
import { AtlasImage } from './components/VisualIllustrations';
import { LevelWorkspace } from './components/LevelWorkspace';
import {
  LatamChallengeGame,
  LightningSortGame,
  WhoAmIGame,
} from './components/SpecialGames';
import { FinalVictoryScreen } from './components/FinalVictoryScreen';
import { NeuronIntro } from './components/NeuronIntro';
import { playTone } from './utils/sound';

type AppView =
  | { name: 'home' }
  | { name: 'levels' }
  | { name: 'games' }
  | { name: 'progress' }
  | { name: 'level_play'; levelId: number }
  | { name: 'game_whoami' }
  | { name: 'game_blitz' }
  | { name: 'game_challenge' }
  | { name: 'final_victory' };

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>({ name: 'home' });
  const [confirmReset, setConfirmReset] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const stats = computeSummaryStats(progress, LEVELS_DATA.length);

  // Determine the next level to play for "Comenzar aventura" / "Continuar"
  const nextPlayableLevel =
    LEVELS_DATA.find((l) => isLevelUnlocked(progress, l.id) && !progress.levels[l.id]?.completed)
      ?.id ?? (stats.allCompleted ? 1 : 1);

  const navigateTo = (nextView: AppView) => {
    setConfirmReset(false);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartAdventure = () => {
    playTone('click', progress.soundEnabled);
    if (stats.allCompleted) {
      navigateTo({ name: 'levels' });
    } else {
      navigateTo({ name: 'level_play', levelId: nextPlayableLevel });
    }
  };

  const handleCompleteLevel = (
    levelId: number,
    score: number,
    correctCount: number,
    totalCount: number
  ) => {
    setProgress((prev) => {
      const existing = prev.levels[levelId];
      const bestScore = existing ? Math.max(existing.bestScore, score) : score;
      const bestCorrect = existing ? Math.max(existing.bestCorrect, correctCount) : correctCount;
      const attempts = (existing?.attempts ?? 0) + 1;

      return {
        ...prev,
        levels: {
          ...prev.levels,
          [levelId]: {
            completed: true,
            bestScore,
            bestCorrect,
            totalQuestions: totalCount,
            lastCorrect: correctCount,
            attempts,
          },
        },
      };
    });
  };

  const handleFinishWhoAmI = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      games: {
        ...prev.games,
        whoAmIBest: Math.max(prev.games.whoAmIBest, score),
      },
    }));
  };

  const handleFinishBlitz = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      games: {
        ...prev.games,
        blitzBest: Math.max(prev.games.blitzBest, score),
      },
    }));
  };

  const handleFinishChallenge = (score: number, pct: number) => {
    setProgress((prev) => ({
      ...prev,
      games: {
        ...prev.games,
        challengeBest: Math.max(prev.games.challengeBest, score),
        challengeBestPct: Math.max(prev.games.challengeBestPct, pct),
      },
    }));
  };

  const handleToggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const handleResetAll = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setConfirmReset(false);
    navigateTo({ name: 'home' });
  };

  const getLevelIcon = (id: number) => {
    switch (id) {
      case 1:
        return Globe2;
      case 2:
        return Sparkles;
      case 3:
        return Mountain;
      case 4:
        return Compass;
      case 5:
        return Droplets;
      case 6:
        return Zap;
      default:
        return Trees;
    }
  };

  const isNavActive = (section: 'home' | 'levels' | 'games' | 'progress') => {
    if (section === 'home') return view.name === 'home';
    if (section === 'levels') return view.name === 'levels' || view.name === 'level_play' || view.name === 'final_victory';
    if (section === 'games') {
      return (
        view.name === 'games' ||
        view.name === 'game_whoami' ||
        view.name === 'game_blitz' ||
        view.name === 'game_challenge'
      );
    }
    return view.name === 'progress';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF7] text-[#132A23]">
      {showIntro && <NeuronIntro onComplete={handleIntroComplete} />}
      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE7E0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo({ name: 'home' })}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#132A23] hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Exploradores de América Latina
          </button>

          {/* Zone 2: 4 single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-semibold"
          >
            {[
              { id: 'home', label: 'Inicio' },
              { id: 'levels', label: 'Niveles' },
              { id: 'games', label: 'Juegos' },
              { id: 'progress', label: 'Mi Progreso' },
            ].map((item) => {
              const active = isNavActive(item.id as 'home' | 'levels' | 'games' | 'progress');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo({ name: item.id as 'home' | 'levels' | 'games' | 'progress' })}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-emerald-700 text-emerald-900'
                      : 'border-transparent text-slate-600 hover:text-[#132A23] hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleStartAdventure}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {stats.completedCount > 0 && !stats.allCompleted
                ? `Continuar Nivel ${nextPlayableLevel}`
                : 'Comenzar aventura'}
            </button>
          </div>
        </div>

        {/* Compact mobile navigation row */}
        <nav
          aria-label="Navegación móvil"
          className="md:hidden flex items-center justify-around border-t border-[#EDF3EF] px-2 py-1.5 text-xs font-semibold"
        >
          {[
            { id: 'home', label: 'Inicio' },
            { id: 'levels', label: 'Niveles' },
            { id: 'games', label: 'Juegos' },
            { id: 'progress', label: 'Progreso' },
          ].map((item) => {
            const active = isNavActive(
              (item.id === 'progress' ? 'progress' : item.id) as
                | 'home'
                | 'levels'
                | 'games'
                | 'progress'
            );
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  navigateTo({ name: item.id as 'home' | 'levels' | 'games' | 'progress' })
                }
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-emerald-50 text-emerald-900' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* MAIN CONTENT WITH SMOOTH TRANSITIONS */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* ==================== PANTALLA PRINCIPAL ==================== */}
          {view.name === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12"
            >
              {/* Hero Split */}
              <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center bg-white rounded-3xl border border-[#DCE7E0] p-6 sm:p-10">
                  <p className="text-xs font-semibold text-emerald-800 mb-3">
                    Plataforma escolar interactiva · Geografía de América Latina
                  </p>

                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#132A23] leading-[1.1] mb-4 text-balance">
                    ¡Bienvenidos, exploradores!
                  </h1>

                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-7 max-w-xl">
                    Descubrí cuánto sabés sobre los ambientes de América Latina. Recorré 7 niveles
                    con mapas, imágenes y desafíos para aprender jugando.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <button
                      type="button"
                      onClick={handleStartAdventure}
                      className="px-7 py-4 rounded-2xl bg-emerald-700 text-white font-display font-bold text-base sm:text-lg hover:bg-emerald-800 transition-colors inline-flex items-center gap-2.5 shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      <span>Comenzar aventura</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'games' })}
                      className="px-5 py-4 rounded-2xl border border-[#CBDAD0] bg-[#F6FAF7] text-[#132A23] font-semibold text-sm sm:text-base hover:bg-emerald-50 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Zap className="w-4 h-4 text-amber-600" />
                      <span>Juegos rápidos</span>
                    </button>
                  </div>

                  {/* Clean unboxed progress summary */}
                  <div className="pt-5 border-t border-[#E6EFEA] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600">
                    <span>
                      Progreso:{' '}
                      <strong className="font-mono tabular-nums text-[#132A23]">
                        {stats.completedCount}/{LEVELS_DATA.length} niveles
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Puntaje:{' '}
                      <strong className="font-mono tabular-nums text-emerald-800">
                        {stats.totalPoints} pts
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Aciertos:{' '}
                      <strong className="font-mono tabular-nums text-sky-800">
                        {stats.accuracyPct}%
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="h-full rounded-3xl overflow-hidden border border-[#DCE7E0] bg-white p-3 flex flex-col">
                    <AtlasImage
                      src={IMG_PATHS.heroMap}
                      alt="Mapa ilustrado de los ambientes geográficos de América Latina: Cordillera de los Andes, grandes llanuras, mesetas, selva amazónica, ríos y cuencas hidrográficas"
                      className="w-full h-full object-cover rounded-xl min-h-[280px] lg:min-h-[380px]"
                    />
                  </div>
                </div>
              </div>

              {/* Full-width Student Progress Bar & KPI Strip */}
              <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#132A23]">Tu progreso de explorador</h2>
                    <p className="text-xs text-slate-600">
                      Tus puntos y niveles desbloqueados se guardan automáticamente en este dispositivo.
                    </p>
                  </div>
                  {stats.allCompleted && (
                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'final_victory' })}
                      className="px-4 py-2 rounded-xl bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold hover:bg-amber-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <Award className="w-4 h-4" />
                      <span>Ver pantalla final</span>
                    </button>
                  )}
                </div>

                <div className="h-3 w-full bg-[#E8F1EC] rounded-full overflow-hidden mb-5">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.round((stats.completedCount / LEVELS_DATA.length) * 100)}%`,
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                    <p className="text-xs text-slate-600">Puntos obtenidos</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-emerald-800 mt-1">
                      {stats.totalPoints} pts
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                    <p className="text-xs text-slate-600">Niveles completados</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-[#132A23] mt-1">
                      {stats.completedCount} / {LEVELS_DATA.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                    <p className="text-xs text-slate-600">Precisión promedio</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-sky-800 mt-1">
                      {stats.accuracyPct}%
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                    <p className="text-xs text-slate-600">Mejor Desafío Final</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-amber-800 mt-1">
                      {progress.games.challengeBest} pts
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Preview of the 7 Worlds */}
              <div>
                <div className="flex items-end justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-2xl font-bold text-[#132A23]">
                      Los 7 mundos de la aventura
                    </h2>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Completá cada nivel para desbloquear el siguiente y descubrir todo el continente.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo({ name: 'levels' })}
                    className="text-sm font-semibold text-emerald-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ver todos los niveles
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {LEVELS_DATA.map((lvl) => {
                    const unlocked = isLevelUnlocked(progress, lvl.id);
                    const rec = progress.levels[lvl.id];
                    const Icon = getLevelIcon(lvl.id);

                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => navigateTo({ name: 'level_play', levelId: lvl.id })}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                          unlocked
                            ? 'bg-white border-[#DCE7E0] hover:border-emerald-600 hover:-translate-y-0.5 cursor-pointer'
                            : 'bg-[#EEF3F0] border-[#DCE7E0] opacity-75 cursor-not-allowed'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-semibold text-slate-600">
                              Nivel {lvl.id}
                            </span>
                            {rec?.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-label="Completado" />
                            ) : !unlocked ? (
                              <Lock className="w-4 h-4 text-slate-500" aria-label="Bloqueado" />
                            ) : (
                              <Icon className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                            )}
                          </div>
                          <h3 className="font-display font-bold text-base text-[#132A23] mb-1">
                            {lvl.title}
                          </h3>
                          <p className="text-xs text-slate-600 line-clamp-2">{lvl.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-[#EDF3EF] flex items-center justify-between text-xs font-semibold">
                          {rec?.completed ? (
                            <span className="font-mono tabular-nums text-emerald-800">
                              Mejor: {rec.bestScore} pts
                            </span>
                          ) : unlocked ? (
                            <span className="text-emerald-800">Disponible</span>
                          ) : (
                            <span className="text-slate-500">Bloqueado</span>
                          )}
                          {unlocked && <ArrowRight className="w-4 h-4 text-emerald-700" />}
                        </div>
                      </button>
                    );
                  })}

                  {/* 8th grid card: Special Games Gateway */}
                  <button
                    type="button"
                    onClick={() => navigateTo({ name: 'games' })}
                    className="text-left p-5 rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 to-white hover:border-amber-500 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold text-amber-800">Zona extra</span>
                        <Trophy className="w-5 h-5 text-amber-600" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-bold text-base text-[#132A23] mb-1">
                        3 Juegos especiales
                      </h3>
                      <p className="text-xs text-slate-600">
                        ¿Quién soy?, Clasificación relámpago y Desafío de 15 preguntas.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-amber-200/70 flex items-center justify-between text-xs font-bold text-amber-900">
                      <span>Ir a jugar</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== SECCIÓN NIVELES ==================== */}
          {view.name === 'levels' && (
            <motion.div
              key="levels"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-emerald-800 mb-1">
                    Recorrido por mundos
                  </p>
                  <h1 className="text-3xl font-bold text-[#132A23]">
                    Niveles de Exploración
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    Superá cada nivel para desbloquear el siguiente. Podés repetir cualquier nivel
                    completado para mejorar tu puntaje.
                  </p>
                </div>

                {stats.allCompleted && (
                  <button
                    type="button"
                    onClick={() => navigateTo({ name: 'final_victory' })}
                    className="px-5 py-2.5 rounded-xl bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold hover:bg-amber-200 transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Ver pantalla final</span>
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {LEVELS_DATA.map((lvl) => {
                  const unlocked = isLevelUnlocked(progress, lvl.id);
                  const rec = progress.levels[lvl.id];
                  const Icon = getLevelIcon(lvl.id);

                  return (
                    <div
                      key={lvl.id}
                      className={`rounded-2xl border p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors ${
                        unlocked
                          ? 'bg-white border-[#DCE7E0]'
                          : 'bg-[#EEF3F0] border-[#DCE7E0] opacity-80'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            rec?.completed
                              ? 'bg-emerald-100 text-emerald-800'
                              : unlocked
                              ? 'bg-sky-100 text-sky-800'
                              : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          {unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                            <span className="text-emerald-800">Nivel {lvl.id}</span>
                            <span aria-hidden="true">·</span>
                            <span>{lvl.activities.length} desafíos interactivos</span>
                            {rec?.completed && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-800 font-mono tabular-nums">
                                  Mejor puntaje: {rec.bestScore}/{lvl.activities.length * 10} pts (
                                  {Math.round((rec.bestCorrect / rec.totalQuestions) * 100)}%)
                                </span>
                              </>
                            )}
                          </div>
                          <h2 className="text-lg sm:text-xl font-bold text-[#132A23]">
                            {lvl.title}
                          </h2>
                          <p className="text-sm text-slate-600 mt-1">{lvl.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {unlocked ? (
                          <button
                            type="button"
                            onClick={() => navigateTo({ name: 'level_play', levelId: lvl.id })}
                            className={`px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                              rec?.completed
                                ? 'border border-[#CBDAD0] bg-white text-[#132A23] hover:bg-emerald-50'
                                : 'bg-emerald-700 text-white hover:bg-emerald-800'
                            }`}
                          >
                            {rec?.completed ? (
                              <>
                                <RotateCcw className="w-4 h-4" />
                                <span>Repetir / Repasar</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4 fill-current" />
                                <span>Comenzar nivel</span>
                              </>
                            )}
                          </button>
                        ) : (
                          <span className="text-xs font-semibold text-slate-500 px-4 py-2 rounded-xl bg-white/70 border border-slate-200 whitespace-nowrap">
                            Completá el Nivel {lvl.id - 1} para abrir
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ==================== JUGAR NIVEL ==================== */}
          {view.name === 'level_play' && (
            <motion.div
              key={`level_${view.levelId}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <LevelWorkspace
                level={LEVELS_DATA.find((l) => l.id === view.levelId) ?? LEVELS_DATA[0]}
                totalLevels={LEVELS_DATA.length}
                soundEnabled={progress.soundEnabled}
                onCompleteLevel={handleCompleteLevel}
                onExitToMap={() => navigateTo({ name: 'levels' })}
                onGoToNextLevel={(nextId) => navigateTo({ name: 'level_play', levelId: nextId })}
                onGoToFinalScreen={() => navigateTo({ name: 'final_victory' })}
              />
            </motion.div>
          )}

          {/* ==================== JUEGOS ESPECIALES HUB ==================== */}
          {view.name === 'games' && (
            <motion.div
              key="games"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10"
            >
              <div className="mb-8">
                <p className="text-xs font-semibold text-amber-700 mb-1">
                  Desafíos especiales
                </p>
                <h1 className="text-3xl font-bold text-[#132A23]">Juegos para aprender más</h1>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  Poné a prueba tu rapidez, tu ingenio con pistas y tus conocimientos de toda
                  América Latina.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Juego 1 */}
                <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6 flex flex-col justify-between gap-6">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-emerald-800 mb-1">Juego 1</p>
                    <h2 className="text-xl font-bold text-[#132A23] mb-2">¿Quién soy?</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Leé las pistas sobre un río, relieve, recurso natural o bioma y adiviná de
                      qué se trata antes de usar todas las ayudas.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EDF3EF] flex items-center justify-between gap-3">
                    <span className="text-xs font-mono tabular-nums text-slate-600">
                      Récord: <strong>{progress.games.whoAmIBest} pts</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'game_whoami' })}
                      className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Jugar ahora
                    </button>
                  </div>
                </div>

                {/* Juego 2 */}
                <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6 flex flex-col justify-between gap-6">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                      <Zap className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-amber-800 mb-1">Juego 2</p>
                    <h2 className="text-xl font-bold text-[#132A23] mb-2">
                      Clasificación relámpago
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Tenés pocos segundos por tarjeta para decidir si cada recurso es permanente,
                      renovable, no renovable o potencial.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EDF3EF] flex items-center justify-between gap-3">
                    <span className="text-xs font-mono tabular-nums text-slate-600">
                      Récord: <strong>{progress.games.blitzBest} pts</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'game_blitz' })}
                      className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Jugar ahora
                    </button>
                  </div>
                </div>

                {/* Juego 3 */}
                <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6 flex flex-col justify-between gap-6">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mb-4">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-sky-800 mb-1">Juego 3</p>
                    <h2 className="text-xl font-bold text-[#132A23] mb-2">
                      Desafío de América Latina
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Un cuestionario de 15 preguntas aleatorias que mezcla todos los temas de los 7
                      niveles y te indica qué repasar.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EDF3EF] flex items-center justify-between gap-3">
                    <span className="text-xs font-mono tabular-nums text-slate-600">
                      Récord: <strong>{progress.games.challengeBest} pts</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo({ name: 'game_challenge' })}
                      className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Jugar ahora
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view.name === 'game_whoami' && (
            <WhoAmIGame
              key="game_whoami"
              soundEnabled={progress.soundEnabled}
              onFinish={handleFinishWhoAmI}
              onExit={() => navigateTo({ name: 'games' })}
            />
          )}

          {view.name === 'game_blitz' && (
            <LightningSortGame
              key="game_blitz"
              soundEnabled={progress.soundEnabled}
              onFinish={handleFinishBlitz}
              onExit={() => navigateTo({ name: 'games' })}
            />
          )}

          {view.name === 'game_challenge' && (
            <LatamChallengeGame
              key="game_challenge"
              soundEnabled={progress.soundEnabled}
              onFinish={handleFinishChallenge}
              onGoToLevel={(id) => navigateTo({ name: 'level_play', levelId: id })}
              onExit={() => navigateTo({ name: 'games' })}
            />
          )}

          {/* ==================== MI PROGRESO ==================== */}
          {view.name === 'progress' && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-800 mb-1">
                    Libreta de explorador
                  </p>
                  <h1 className="text-3xl font-bold text-[#132A23]">Mi Progreso y Repaso</h1>
                </div>

                <button
                  type="button"
                  onClick={handleToggleSound}
                  className="px-4 py-2 rounded-xl border border-[#CBDAD0] bg-white text-sm font-semibold text-[#132A23] hover:bg-emerald-50 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  {progress.soundEnabled ? (
                    <>
                      <Volume2 className="w-4 h-4 text-emerald-700" />
                      <span>Sonido activado</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-4 h-4 text-slate-500" />
                      <span>Sonido silenciado</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-[#DCE7E0] p-5">
                  <p className="text-xs text-slate-600">Puntaje total acumulado</p>
                  <p className="text-3xl font-bold font-mono tabular-nums text-emerald-800 mt-1">
                    {stats.totalPoints} pts
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#DCE7E0] p-5">
                  <p className="text-xs text-slate-600">Niveles completados</p>
                  <p className="text-3xl font-bold font-mono tabular-nums text-[#132A23] mt-1">
                    {stats.completedCount} / {LEVELS_DATA.length}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#DCE7E0] p-5">
                  <p className="text-xs text-slate-600">Porcentaje de aciertos</p>
                  <p className="text-3xl font-bold font-mono tabular-nums text-sky-800 mt-1">
                    {stats.accuracyPct}%
                  </p>
                </div>
              </div>

              {/* Per-level breakdown */}
              <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6">
                <h2 className="text-lg font-bold text-[#132A23] mb-4">Detalle por nivel</h2>
                <div className="divide-y divide-[#EDF3EF]">
                  {LEVELS_DATA.map((lvl) => {
                    const rec = progress.levels[lvl.id];
                    const unlocked = isLevelUnlocked(progress, lvl.id);
                    const pct = rec
                      ? Math.round((rec.bestCorrect / rec.totalQuestions) * 100)
                      : 0;

                    return (
                      <div
                        key={lvl.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-sm text-[#132A23]">
                            Nivel {lvl.id}: {lvl.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {rec?.completed
                              ? `Mejor resultado: ${rec.bestCorrect}/${rec.totalQuestions} aciertos (${pct}%) · ${rec.bestScore} pts`
                              : unlocked
                              ? 'Listo para comenzar'
                              : 'Bloqueado hasta completar el nivel anterior'}
                          </p>
                        </div>

                        {unlocked && (
                          <button
                            type="button"
                            onClick={() => navigateTo({ name: 'level_play', levelId: lvl.id })}
                            className="px-3.5 py-1.5 rounded-lg border border-[#CBDAD0] text-xs font-semibold text-[#132A23] hover:bg-emerald-50 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{rec?.completed ? 'Repasar' : 'Jugar'}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Topics to review */}
              {stats.levelsToReview.length > 0 && (
                <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5">
                  <h2 className="text-base font-bold text-amber-950 mb-2">
                    Temas recomendados para repasar
                  </h2>
                  <p className="text-sm text-amber-900 mb-3">
                    En estos niveles obtuviste menos del 80% de aciertos. ¡Volvé a jugarlos para
                    sumar más puntos!
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {stats.levelsToReview.map((id) => {
                      const lvl = LEVELS_DATA.find((l) => l.id === id);
                      if (!lvl) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => navigateTo({ name: 'level_play', levelId: id })}
                          className="px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer"
                        >
                          Nivel {id}: {lvl.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Reset Progress */}
              <div className="bg-white rounded-2xl border border-[#DCE7E0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-sm text-[#132A23]">Reiniciar aventura</p>
                  <p className="text-xs text-slate-600">
                    Borra tus puntos guardados para comenzar desde el Nivel 1.
                  </p>
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="px-4 py-2 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 cursor-pointer whitespace-nowrap"
                  >
                    Reiniciar progreso
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
                    >
                      Sí, reiniciar todo
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ==================== PANTALLA FINAL ==================== */}
          {view.name === 'final_victory' && (
            <FinalVictoryScreen
              key="final_victory"
              progress={progress}
              onPlayAgain={handleResetAll}
              onReviewTopics={() => navigateTo({ name: 'levels' })}
              onOpenLevel={(id) => navigateTo({ name: 'level_play', levelId: id })}
            />
          )}
        </AnimatePresence>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#DCE7E0] bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>Exploradores de América Latina · Ambientes, relieves, climas, hidrografía y recursos naturales</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo({ name: 'levels' })}
              className="hover:text-[#132A23] cursor-pointer"
            >
              Niveles
            </button>
            <button
              type="button"
              onClick={() => navigateTo({ name: 'games' })}
              className="hover:text-[#132A23] cursor-pointer"
            >
              Juegos
            </button>
            <button
              type="button"
              onClick={() => navigateTo({ name: 'progress' })}
              className="hover:text-[#132A23] cursor-pointer"
            >
              Mi Progreso
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
