import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BLITZ_ITEMS,
  CHALLENGE_QUESTION_BANK,
  WHO_AM_I_QUESTIONS,
} from '../data/gamesData';
import { BlitzItem, ChallengeQuestion, WhoAmIQuestion } from '../types/curriculum';
import { playTone } from '../utils/sound';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ============================================================================
   JUEGO 1: ¿QUIÉN SOY?
   ============================================================================ */
interface WhoAmIGameProps {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onExit: () => void;
}

export const WhoAmIGame: React.FC<WhoAmIGameProps> = ({
  soundEnabled,
  onFinish,
  onExit,
}) => {
  const [deck, setDeck] = useState<WhoAmIQuestion[]>(() =>
    shuffleArray(WHO_AM_I_QUESTIONS).slice(0, 6)
  );
  const [index, setIndex] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  const handleAnswer = (optIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    const right = optIdx === current.correctIndex;
    playTone(right ? 'correct' : 'wrong', soundEnabled);
    if (right) {
      setScore((s) => s + 10);
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < deck.length) {
      setIndex((i) => i + 1);
      setRevealedClues(1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      playTone('victory', soundEnabled);
      onFinish(score);
    }
  };

  const handleRestart = () => {
    setDeck(shuffleArray(WHO_AM_I_QUESTIONS).slice(0, 6));
    setIndex(0);
    setRevealedClues(1);
    setSelectedIdx(null);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#DCE7E0]">
        <button
          type="button"
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl border border-[#CBDAD0] bg-white text-sm font-semibold text-[#132A23] hover:bg-emerald-50 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Juegos</span>
        </button>
        <div className="text-right">
          <p className="text-xs font-semibold text-emerald-800">Juego 1 · Adivinanza</p>
          <h1 className="text-xl sm:text-2xl font-bold text-[#132A23]">¿Quién soy?</h1>
        </div>
      </div>

      {!finished ? (
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-[#DCE7E0] p-6 sm:p-8"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-5">
            <span>
              Tarjeta {index + 1} de {deck.length} · Tema: {current.topic}
            </span>
            <span className="font-mono tabular-nums text-emerald-800 font-bold">
              {score} pts
            </span>
          </div>

          <div className="space-y-3 mb-6">
            {current.clues.slice(0, revealedClues).map((clue, cIdx) => (
              <div
                key={cIdx}
                className="p-4 rounded-xl bg-[#F4F9F6] border border-[#DCE7E0] flex items-start gap-3"
              >
                <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-amber-800">Pista {cIdx + 1}</p>
                  <p className="text-sm sm:text-base font-medium text-[#132A23] mt-0.5">{clue}</p>
                </div>
              </div>
            ))}
          </div>

          {selectedIdx === null && revealedClues < 3 && (
            <div className="mb-6">
              <button
                type="button"
                onClick={() => {
                  playTone('click', soundEnabled);
                  setRevealedClues((r) => Math.min(3, r + 1));
                }}
                className="px-4 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-950 text-xs sm:text-sm font-semibold hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Revelar pista {revealedClues + 1} de 3
              </button>
            </div>
          )}

          <p className="text-sm font-semibold text-slate-700 mb-3">Elegí tu respuesta:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {current.options.map((opt, oIdx) => {
              const isSelected = selectedIdx === oIdx;
              const isCorrect = oIdx === current.correctIndex;
              let btnStyle =
                'bg-[#F9FCFA] border-[#DCE7E0] text-[#132A23] hover:border-emerald-600 hover:bg-emerald-50/60';
              if (selectedIdx !== null) {
                if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedIdx !== null}
                  onClick={() => handleAnswer(oIdx)}
                  className={`p-4 rounded-xl border-2 text-left text-sm sm:text-base font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {selectedIdx !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />}
                  {selectedIdx !== null && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {selectedIdx !== null && (
            <div
              className={`mt-6 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                selectedIdx === current.correctIndex
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="text-sm">
                <p className="font-bold">
                  {selectedIdx === current.correctIndex ? '¡Adivinaste! +10 puntos' : 'No era esa opción · 0 puntos'}
                </p>
                <p className="mt-1">{current.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#132A23] text-white text-sm font-semibold hover:bg-emerald-900 inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>{index + 1 < deck.length ? 'Siguiente' : 'Ver resultado'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#DCE7E0] p-8 text-center">
          <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-[#132A23] mb-2">¡Ronda completada!</h2>
          <p className="text-slate-600 mb-6">
            Acertaste <span className="font-bold tabular-nums">{correctCount} de {deck.length}</span> tarjetas misteriosas y sumaste{' '}
            <span className="font-bold font-mono tabular-nums text-emerald-800">{score} puntos</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Jugar otra ronda</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-2.5 rounded-xl border border-[#CBDAD0] bg-white text-[#132A23] font-semibold text-sm hover:bg-emerald-50 cursor-pointer"
            >
              Volver a juegos
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

/* ============================================================================
   JUEGO 2: CLASIFICACIÓN RELÁMPAGO
   ============================================================================ */
interface LightningSortGameProps {
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onExit: () => void;
}

const SECONDS_PER_CARD = 10;

const BLITZ_CATEGORIES: { id: BlitzItem['categoryId']; label: string; hint: string }[] = [
  { id: 'permanente', label: 'Permanentes', hint: 'No se agotan' },
  { id: 'renovable', label: 'Renovables', hint: 'Se regeneran' },
  { id: 'no_renovable', label: 'No renovables', hint: 'Formación muy lenta' },
  { id: 'potencial', label: 'Potenciales', hint: 'Sin tecnología aún' },
];

export const LightningSortGame: React.FC<LightningSortGameProps> = ({
  soundEnabled,
  onFinish,
  onExit,
}) => {
  const [deck, setDeck] = useState<BlitzItem[]>(() => shuffleArray(BLITZ_ITEMS).slice(0, 10));
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_CARD);
  const [chosenCat, setChosenCat] = useState<BlitzItem['categoryId'] | 'timeout' | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  useEffect(() => {
    if (finished || chosenCat !== null) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setChosenCat('timeout');
          playTone('wrong', soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [index, finished, chosenCat, soundEnabled]);

  const handlePickCategory = (catId: BlitzItem['categoryId']) => {
    if (chosenCat !== null || finished) return;
    setChosenCat(catId);
    const right = catId === current.categoryId;
    playTone(right ? 'correct' : 'wrong', soundEnabled);
    if (right) {
      setScore((s) => s + 10);
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < deck.length) {
      setIndex((i) => i + 1);
      setTimeLeft(SECONDS_PER_CARD);
      setChosenCat(null);
    } else {
      setFinished(true);
      playTone('victory', soundEnabled);
      onFinish(score);
    }
  };

  const handleRestart = () => {
    setDeck(shuffleArray(BLITZ_ITEMS).slice(0, 10));
    setIndex(0);
    setTimeLeft(SECONDS_PER_CARD);
    setChosenCat(null);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#DCE7E0]">
        <button
          type="button"
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl border border-[#CBDAD0] bg-white text-sm font-semibold text-[#132A23] hover:bg-emerald-50 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Juegos</span>
        </button>
        <div className="text-right">
          <p className="text-xs font-semibold text-amber-700">Juego 2 · Contrarreloj</p>
          <h1 className="text-xl sm:text-2xl font-bold text-[#132A23]">Clasificación relámpago</h1>
        </div>
      </div>

      {!finished ? (
        <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-4">
            <span>
              Elemento {index + 1} de {deck.length}
            </span>
            <span className="font-mono tabular-nums text-emerald-800 font-bold">
              {score} pts
            </span>
          </div>

          {/* Countdown bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Tiempo para clasificar</span>
              </span>
              <span
                className={`font-mono tabular-nums font-bold ${
                  timeLeft <= 3 ? 'text-rose-600' : 'text-[#132A23]'
                }`}
              >
                {timeLeft} s
              </span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  timeLeft <= 3 ? 'bg-rose-500' : 'bg-amber-500'
                }`}
                style={{ width: `${(timeLeft / SECONDS_PER_CARD) * 100}%` }}
              />
            </div>
          </div>

          {/* Active Resource Card */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.18 }}
            className="p-6 rounded-2xl bg-[#F4F9F6] border border-[#DCE7E0] text-center mb-6"
          >
            <Zap className="w-7 h-7 text-amber-600 mx-auto mb-2" aria-hidden="true" />
            <p className="text-xs font-semibold text-slate-500 mb-1">Recurso natural</p>
            <h2 className="text-2xl font-bold text-[#132A23]">{current.label}</h2>
          </motion.div>

          {/* 4 Category Buttons */}
          <div className="grid sm:grid-cols-2 gap-3">
            {BLITZ_CATEGORIES.map((cat) => {
              const isSelected = chosenCat === cat.id;
              const isCorrect = current.categoryId === cat.id;
              let btnStyle =
                'bg-white border-[#CBDAD0] text-[#132A23] hover:border-emerald-600 hover:bg-emerald-50/50';
              if (chosenCat !== null) {
                if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }

              return (
                <button
                  key={cat.id}
                  type="button"
                  disabled={chosenCat !== null}
                  onClick={() => handlePickCategory(cat.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <p className="font-display font-bold text-base">{cat.label}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{cat.hint}</p>
                </button>
              );
            })}
          </div>

          {chosenCat !== null && (
            <div
              className={`mt-6 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                chosenCat === current.categoryId
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="text-sm">
                <p className="font-bold">
                  {chosenCat === current.categoryId
                    ? '¡Rápido y correcto! +10 puntos'
                    : chosenCat === 'timeout'
                    ? '¡Se acabó el tiempo! 0 puntos'
                    : 'Categoría incorrecta · 0 puntos'}
                </p>
                <p className="mt-1">{current.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#132A23] text-white text-sm font-semibold hover:bg-emerald-900 inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>{index + 1 < deck.length ? 'Siguiente' : 'Ver puntaje'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#DCE7E0] p-8 text-center">
          <Zap className="w-12 h-12 text-amber-500 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-[#132A23] mb-2">¡Clasificación completada!</h2>
          <p className="text-slate-600 mb-6">
            Clasificaste correctamente{' '}
            <span className="font-bold tabular-nums">{correctCount} de {deck.length}</span> recursos y sumaste{' '}
            <span className="font-bold font-mono tabular-nums text-emerald-800">{score} puntos</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Jugar de nuevo</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-2.5 rounded-xl border border-[#CBDAD0] bg-white text-[#132A23] font-semibold text-sm hover:bg-emerald-50 cursor-pointer"
            >
              Volver a juegos
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

/* ============================================================================
   JUEGO 3: DESAFÍO DE AMÉRICA LATINA (15 PREGUNTAS ALEATORIAS)
   ============================================================================ */
interface LatamChallengeGameProps {
  soundEnabled: boolean;
  onFinish: (score: number, pct: number) => void;
  onGoToLevel: (levelId: number) => void;
  onExit: () => void;
}

export const LatamChallengeGame: React.FC<LatamChallengeGameProps> = ({
  soundEnabled,
  onFinish,
  onGoToLevel,
  onExit,
}) => {
  const [questions, setQuestions] = useState<ChallengeQuestion[]>(() =>
    shuffleArray(CHALLENGE_QUESTION_BANK).slice(0, 15)
  );
  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [missedLevels, setMissedLevels] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const progressPct = finished ? 100 : Math.round((index / questions.length) * 100);

  const handleSelect = (optIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    const right = optIdx === current.correctIndex;
    playTone(right ? 'correct' : 'wrong', soundEnabled);
    if (right) {
      setScore((s) => s + 10);
      setCorrectCount((c) => c + 1);
    } else {
      setMissedLevels((prev) => ({
        ...prev,
        [current.levelId]: current.levelTitle,
      }));
    }
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelectedIdx(null);
    } else {
      const pct = Math.round((correctCount / questions.length) * 100);
      setFinished(true);
      playTone('victory', soundEnabled);
      onFinish(score, pct);
    }
  };

  const handleRestart = () => {
    setQuestions(shuffleArray(CHALLENGE_QUESTION_BANK).slice(0, 15));
    setIndex(0);
    setSelectedIdx(null);
    setScore(0);
    setCorrectCount(0);
    setMissedLevels({});
    setFinished(false);
  };

  const missedList = Object.entries(missedLevels).map(([id, title]) => ({
    id: Number(id),
    title,
  }));

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#DCE7E0]">
        <button
          type="button"
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl border border-[#CBDAD0] bg-white text-sm font-semibold text-[#132A23] hover:bg-emerald-50 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Juegos</span>
        </button>
        <div className="text-right">
          <p className="text-xs font-semibold text-sky-800">Juego 3 · 15 preguntas aleatorias</p>
          <h1 className="text-xl sm:text-2xl font-bold text-[#132A23]">
            Desafío de América Latina
          </h1>
        </div>
      </div>

      {!finished ? (
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-[#DCE7E0] p-6 sm:p-8"
        >
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>
                Pregunta {index + 1} de {questions.length} · {current.levelTitle}
              </span>
              <span className="font-mono tabular-nums text-emerald-800 font-bold">
                {score} pts
              </span>
            </div>
            <div className="h-2 bg-[#E8F1EC] rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <h2 className="text-xl font-bold text-[#132A23] leading-snug mb-5 text-balance">
            {current.question}
          </h2>

          <div className="grid gap-3">
            {current.options.map((opt, oIdx) => {
              const isSelected = selectedIdx === oIdx;
              const isCorrect = oIdx === current.correctIndex;
              let btnStyle =
                'bg-[#F9FCFA] border-[#DCE7E0] text-[#132A23] hover:border-sky-600 hover:bg-sky-50/50';
              if (selectedIdx !== null) {
                if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={selectedIdx !== null}
                  onClick={() => handleSelect(oIdx)}
                  className={`p-4 rounded-xl border-2 text-left text-sm sm:text-base font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {selectedIdx !== null && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  )}
                  {selectedIdx !== null && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedIdx !== null && (
            <div
              className={`mt-6 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                selectedIdx === current.correctIndex
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5 text-sm">
                <HelpCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    {selectedIdx === current.correctIndex
                      ? '¡Correcto! +10 puntos'
                      : 'Respuesta incorrecta · 0 puntos'}
                  </p>
                  <p className="mt-1">{current.explanation}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#132A23] text-white text-sm font-semibold hover:bg-emerald-900 inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>{index + 1 < questions.length ? 'Siguiente' : 'Ver resultados'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#DCE7E0] p-6 sm:p-8">
          <div className="text-center mb-6">
            <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-[#132A23]">¡Desafío finalizado!</h2>
            <p className="text-sm text-slate-600 mt-1">
              Mezclaste preguntas de todos los ambientes y recursos de América Latina.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6 text-center">
            <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
              <p className="text-xs text-slate-600">Puntaje</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-emerald-800 mt-1">
                {score}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
              <p className="text-xs text-slate-600">Aciertos</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#132A23] mt-1">
                {correctCount}/15
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
              <p className="text-xs text-slate-600">Porcentaje</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-sky-800 mt-1">
                {Math.round((correctCount / 15) * 100)}%
              </p>
            </div>
          </div>

          {missedList.length > 0 && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6">
              <p className="text-sm font-bold text-amber-950 mb-2">
                Temas sugeridos para repasar:
              </p>
              <div className="flex flex-wrap gap-2">
                {missedList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onGoToLevel(item.id)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer"
                  >
                    Nivel {item.id}: {item.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Nuevo desafío aleatorio</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-2.5 rounded-xl border border-[#CBDAD0] bg-white text-[#132A23] font-semibold text-sm hover:bg-emerald-50 cursor-pointer"
            >
              Volver a juegos
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
