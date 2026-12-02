import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  GripVertical,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LevelActivity } from '../types/curriculum';
import { AtlasImage, InteractiveLatamMap } from './VisualIllustrations';
import { playTone } from '../utils/sound';

interface ActivityPlayerProps {
  activity: LevelActivity;
  soundEnabled: boolean;
  isLast: boolean;
  onResult: (isCorrect: boolean) => void;
  onNext: () => void;
}

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ActivityPlayer: React.FC<ActivityPlayerProps> = ({
  activity,
  soundEnabled,
  isLast,
  onResult,
  onNext,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Choice & True/False state
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [selectedTF, setSelectedTF] = useState<boolean | null>(null);

  // Classify state: itemId -> categoryId
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [activeClassifyItem, setActiveClassifyItem] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);

  // Fill blank state: array of chosen words per blank index
  const [blankAnswers, setBlankAnswers] = useState<(string | null)[]>([]);

  // Match state: pairId -> rightId
  const [matchConnections, setMatchConnections] = useState<Record<string, string>>({});
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);

  // Map select state
  const [selectedMapRegion, setSelectedMapRegion] = useState<string | null>(null);

  // Reset state whenever activity changes
  useEffect(() => {
    setSubmitted(false);
    setIsCorrect(false);
    setSelectedChoice(null);
    setSelectedTF(null);
    setAssignments({});
    setActiveClassifyItem(null);
    setDraggedItemId(null);
    setMatchConnections({});
    setActiveLeftId(null);
    setSelectedMapRegion(null);
    if (activity.type === 'fill_blank') {
      setBlankAnswers(Array(activity.correctWords.length).fill(null));
    } else {
      setBlankAnswers([]);
    }
  }, [activity]);

  const shuffledWordBank = useMemo(() => {
    if (activity.type !== 'fill_blank') return [];
    const all = [...activity.correctWords, ...activity.distractorWords];
    return deterministicShuffle(all, activity.id);
  }, [activity]);

  const shuffledRightMatches = useMemo(() => {
    if (activity.type !== 'match') return [];
    return deterministicShuffle(
      activity.pairs.map((p) => ({ id: p.id, text: p.right })),
      activity.id + '_right'
    );
  }, [activity]);

  const shuffledClassifyItems = useMemo(() => {
    if (activity.type !== 'classify') return [];
    return deterministicShuffle(activity.items, activity.id + '_items');
  }, [activity]);

  const finishAttempt = (correct: boolean) => {
    setIsCorrect(correct);
    setSubmitted(true);
    playTone(correct ? 'correct' : 'wrong', soundEnabled);
    onResult(correct);
  };

  const handleChoiceSelect = (idx: number) => {
    if (submitted || activity.type !== 'choice') return;
    setSelectedChoice(idx);
    finishAttempt(idx === activity.correctIndex);
  };

  const handleTFSelect = (val: boolean) => {
    if (submitted || activity.type !== 'true_false') return;
    setSelectedTF(val);
    finishAttempt(val === activity.isTrue);
  };

  const handleAssignItem = (itemId: string, categoryId: string) => {
    if (submitted) return;
    playTone('click', soundEnabled);
    setAssignments((prev) => ({ ...prev, [itemId]: categoryId }));
    setActiveClassifyItem(null);
    setDraggedItemId(null);
  };

  const handleRemoveAssigned = (itemId: string) => {
    if (submitted) return;
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const checkClassify = () => {
    if (activity.type !== 'classify' || submitted) return;
    const allRight = activity.items.every((item) => assignments[item.id] === item.categoryId);
    finishAttempt(allRight);
  };

  const handlePickWord = (word: string) => {
    if (submitted || activity.type !== 'fill_blank') return;
    const firstEmpty = blankAnswers.findIndex((w) => w === null);
    if (firstEmpty === -1) return;
    playTone('click', soundEnabled);
    setBlankAnswers((prev) => {
      const next = [...prev];
      next[firstEmpty] = word;
      return next;
    });
  };

  const handleClearBlank = (index: number) => {
    if (submitted || activity.type !== 'fill_blank') return;
    setBlankAnswers((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  };

  const checkFillBlank = () => {
    if (activity.type !== 'fill_blank' || submitted) return;
    const allRight = activity.correctWords.every((word, idx) => blankAnswers[idx] === word);
    finishAttempt(allRight);
  };

  const handleMatchLeftClick = (leftId: string) => {
    if (submitted) return;
    playTone('click', soundEnabled);
    setActiveLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleMatchRightClick = (rightId: string) => {
    if (submitted || !activeLeftId) return;
    playTone('click', soundEnabled);
    setMatchConnections((prev) => {
      const next = { ...prev };
      // Ensure rightId is not assigned to two different lefts
      for (const key of Object.keys(next)) {
        if (next[key] === rightId) {
          delete next[key];
        }
      }
      next[activeLeftId] = rightId;
      return next;
    });
    setActiveLeftId(null);
  };

  const checkMatch = () => {
    if (activity.type !== 'match' || submitted) return;
    const allRight = activity.pairs.every((p) => matchConnections[p.id] === p.id);
    finishAttempt(allRight);
  };

  const checkMapSelect = () => {
    if (activity.type !== 'map_select' || submitted || !selectedMapRegion) return;
    finishAttempt(selectedMapRegion === activity.targetId);
  };

  const getActivityTypeLabel = (type: LevelActivity['type']) => {
    switch (type) {
      case 'choice':
        return 'Elegir la respuesta correcta';
      case 'true_false':
        return 'Verdadero o falso';
      case 'classify':
        return 'Clasificar en grupos';
      case 'fill_blank':
        return 'Completar la oración';
      case 'match':
        return 'Relacionar parejas';
      case 'map_select':
        return 'Ubicar en el mapa';
    }
  };

  return (
    <motion.div
      key={activity.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-2xl border border-[#DCE7E0] p-5 sm:p-8"
    >
      {/* Clean unboxed activity kicker */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="text-xs font-semibold text-emerald-800 tracking-wide">
          {getActivityTypeLabel(activity.type)}
        </span>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          +10 pts por acierto
        </span>
      </div>

      {/* CHOICE ACTIVITY */}
      {activity.type === 'choice' && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-snug mb-5 text-balance">
            {activity.prompt}
          </h3>

          <div className={activity.image ? 'grid lg:grid-cols-12 gap-6 items-start' : ''}>
            {activity.image && (
              <div className="lg:col-span-5">
                <AtlasImage
                  src={activity.image}
                  alt={activity.imageCaption || activity.prompt}
                  caption={activity.imageCaption}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            )}

            <div className={`${activity.image ? 'lg:col-span-7' : ''} grid gap-3`}>
              {activity.options.map((opt, idx) => {
                const isSelected = selectedChoice === idx;
                const isCorrectOpt = idx === activity.correctIndex;
                let style =
                  'bg-[#F9FCFA] border-[#DCE7E0] text-[#132A23] hover:border-emerald-600 hover:bg-emerald-50/60';

                if (submitted) {
                  if (isCorrectOpt) {
                    style = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                  } else if (isSelected) {
                    style = 'bg-rose-50 border-rose-500 text-rose-950';
                  } else {
                    style = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleChoiceSelect(idx)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${style}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-white border border-current/20 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 tabular-nums">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-relaxed flex-1">
                      {opt}
                    </span>
                    {submitted && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-label="Correcta" />
                    )}
                    {submitted && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-label="Incorrecta" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TRUE / FALSE ACTIVITY */}
      {activity.type === 'true_false' && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-snug mb-6 text-balance">
            {activity.statement}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            {[
              { label: 'Verdadero', value: true },
              { label: 'Falso', value: false },
            ].map((btn) => {
              const isSelected = selectedTF === btn.value;
              const isCorrectVal = activity.isTrue === btn.value;
              let cardClass =
                'bg-[#F9FCFA] border-[#DCE7E0] text-[#132A23] hover:border-emerald-600 hover:bg-emerald-50/50';

              if (submitted) {
                if (isCorrectVal) {
                  cardClass = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                } else if (isSelected) {
                  cardClass = 'bg-rose-50 border-rose-500 text-rose-950';
                } else {
                  cardClass = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={btn.label}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleTFSelect(btn.value)}
                  className={`p-5 rounded-xl border-2 font-display text-lg font-bold flex items-center justify-between transition-all cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${cardClass}`}
                >
                  <span>{btn.label}</span>
                  {submitted && isCorrectVal && <CheckCircle2 className="w-6 h-6 text-emerald-700" />}
                  {submitted && isSelected && !isCorrectVal && <XCircle className="w-6 h-6 text-rose-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* CLASSIFY (DRAG & DROP OR CLICK-TO-PLACE) */}
      {activity.type === 'classify' && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-snug mb-2 text-balance">
            {activity.prompt}
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Arrastrá cada tarjeta a su grupo o tocá una tarjeta y luego elegí su categoría.
          </p>

          {/* Unassigned tray */}
          <div className="mb-5 p-4 rounded-xl bg-[#F4F9F6] border border-[#DCE7E0] min-h-[76px]">
            <p className="text-xs font-semibold text-slate-600 mb-2.5">
              Elementos por clasificar ({shuffledClassifyItems.filter((i) => !assignments[i.id]).length})
            </p>
            <div className="flex flex-wrap gap-2.5">
              {shuffledClassifyItems
                .filter((item) => !assignments[item.id])
                .map((item) => {
                  const isActive = activeClassifyItem === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      draggable={!submitted}
                      onDragStart={() => setDraggedItemId(item.id)}
                      onClick={() => {
                        if (submitted) return;
                        playTone('click', soundEnabled);
                        setActiveClassifyItem((prev) => (prev === item.id ? null : item.id));
                      }}
                      className={`px-3.5 py-2.5 rounded-xl border text-sm font-medium flex items-center gap-2 transition-all cursor-grab active:cursor-grabbing ${
                        isActive
                          ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                          : 'bg-white text-[#132A23] border-[#CBDAD0] hover:border-emerald-600'
                      }`}
                    >
                      <GripVertical className="w-4 h-4 opacity-50 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              {shuffledClassifyItems.every((i) => assignments[i.id]) && (
                <span className="text-sm text-emerald-800 font-medium py-1">
                  Todos los elementos fueron ubicados. ¡Comprobá tu respuesta!
                </span>
              )}
            </div>
          </div>

          {/* Target category bins */}
          <div
            className={`grid gap-4 ${
              activity.categories.length === 4
                ? 'sm:grid-cols-2 lg:grid-cols-4'
                : activity.categories.length === 3
                ? 'sm:grid-cols-3'
                : 'sm:grid-cols-2'
            }`}
          >
            {activity.categories.map((cat) => {
              const itemsInCat = shuffledClassifyItems.filter((i) => assignments[i.id] === cat.id);
              const canDropClick = Boolean(activeClassifyItem) && !submitted;

              return (
                <div
                  key={cat.id}
                  onDragOver={(e) => {
                    if (!submitted) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedItemId && !submitted) {
                      handleAssignItem(draggedItemId, cat.id);
                    }
                  }}
                  onClick={() => {
                    if (activeClassifyItem && !submitted) {
                      handleAssignItem(activeClassifyItem, cat.id);
                    }
                  }}
                  className={`rounded-xl border-2 p-4 min-h-[160px] flex flex-col transition-colors ${
                    canDropClick
                      ? 'border-emerald-500 bg-emerald-50/50 cursor-pointer'
                      : 'border-[#DCE7E0] bg-[#FAFCFB]'
                  }`}
                >
                  <div className="pb-2.5 mb-3 border-b border-[#E6EFEA]">
                    <p className="font-display font-bold text-base text-[#132A23]">{cat.label}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{cat.description}</p>
                  </div>

                  <div className="flex flex-col gap-2 flex-1">
                    {itemsInCat.map((item) => {
                      const itemRight = item.categoryId === cat.id;
                      let pillStyle = 'bg-white border-[#CBDAD0] text-[#132A23] hover:border-rose-400';
                      if (submitted) {
                        pillStyle = itemRight
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                          : 'bg-rose-50 border-rose-500 text-rose-950';
                      }

                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={submitted}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveAssigned(item.id);
                          }}
                          title={submitted ? undefined : 'Tocá para devolver a la bandeja'}
                          className={`text-left px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors ${pillStyle}`}
                        >
                          <span>{item.label}</span>
                          {submitted ? (
                            itemRight ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )
                          ) : (
                            <span className="text-[11px] text-slate-400 shrink-0">Quitar</span>
                          )}
                        </button>
                      );
                    })}
                    {itemsInCat.length === 0 && (
                      <p className="text-xs text-slate-400 italic my-auto text-center py-4">
                        {canDropClick ? 'Tocá acá para ubicar' : 'Soltá elementos aquí'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setAssignments({})}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar tarjetas
              </button>
              <button
                type="button"
                disabled={Object.keys(assignments).length < activity.items.length}
                onClick={checkClassify}
                className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Comprobar clasificación
              </button>
            </div>
          )}
        </div>
      )}

      {/* FILL IN THE BLANKS */}
      {activity.type === 'fill_blank' && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-snug mb-2 text-balance">
            {activity.prompt}
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Tocá las palabras del banco en orden para completar los espacios vacíos.
          </p>

          <div className="p-5 sm:p-6 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0] text-base sm:text-lg leading-loose text-[#132A23] mb-6">
            {activity.sentenceParts.map((part, idx) => {
              const hasBlankAfter = idx < activity.correctWords.length;
              const chosenWord = blankAnswers[idx];
              const expectedWord = activity.correctWords[idx];
              const wordCorrect = chosenWord === expectedWord;

              return (
                <React.Fragment key={idx}>
                  <span>{part}</span>
                  {hasBlankAfter && (
                    <button
                      type="button"
                      disabled={submitted || !chosenWord}
                      onClick={() => handleClearBlank(idx)}
                      className={`inline-flex items-center gap-1.5 mx-1.5 px-3 py-1 rounded-lg border-2 font-semibold text-sm sm:text-base align-baseline transition-colors ${
                        submitted
                          ? wordCorrect
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                            : 'bg-rose-50 border-rose-500 text-rose-900'
                          : chosenWord
                          ? 'bg-white border-emerald-600 text-emerald-900 hover:bg-rose-50 cursor-pointer'
                          : 'bg-white border-dashed border-slate-400 text-slate-400 min-w-[110px] justify-center'
                      }`}
                    >
                      <span>{chosenWord || '______'}</span>
                      {submitted && !wordCorrect && (
                        <span className="text-xs text-emerald-800 font-bold">({expectedWord})</span>
                      )}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-600 mb-2.5">Banco de palabras</p>
            <div className="flex flex-wrap gap-2.5">
              {shuffledWordBank.map((word) => {
                const usedCount = blankAnswers.filter((w) => w === word).length;
                const totalInBank = shuffledWordBank.filter((w) => w === word).length;
                const isUsedUp = usedCount >= totalInBank;

                return (
                  <button
                    key={word}
                    type="button"
                    disabled={submitted || isUsedUp}
                    onClick={() => handlePickWord(word)}
                    className={`px-4 py-2 rounded-xl border text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                      isUsedUp
                        ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-white border-[#CBDAD0] text-[#132A23] hover:border-emerald-600 hover:bg-emerald-50 cursor-pointer'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          {!submitted && (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setBlankAnswers(Array(activity.correctWords.length).fill(null))}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Limpiar espacios
              </button>
              <button
                type="button"
                disabled={blankAnswers.some((w) => w === null)}
                onClick={checkFillBlank}
                className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Comprobar oración
              </button>
            </div>
          )}
        </div>
      )}

      {/* MATCH PAIRS */}
      {activity.type === 'match' && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-snug mb-2 text-balance">
            {activity.prompt}
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Seleccioná un elemento de la columna izquierda y luego tocá su pareja en la columna derecha.
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-600">Columna A</p>
              {activity.pairs.map((pair, idx) => {
                const connectedRightId = matchConnections[pair.id];
                const isSelected = activeLeftId === pair.id;
                const pairRight = connectedRightId === pair.id;

                let cardStyle = 'bg-[#F9FCFA] border-[#DCE7E0] text-[#132A23] hover:border-emerald-600';
                if (submitted) {
                  cardStyle = pairRight
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                    : 'bg-rose-50 border-rose-500 text-rose-950';
                } else if (isSelected) {
                  cardStyle = 'bg-sky-50 border-sky-600 text-sky-950 ring-2 ring-sky-200';
                } else if (connectedRightId) {
                  cardStyle = 'bg-emerald-50/70 border-emerald-500 text-[#132A23]';
                }

                const connectedIdx = shuffledRightMatches.findIndex((r) => r.id === connectedRightId);

                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleMatchLeftClick(pair.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cardStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-white border border-[#CBDAD0] flex items-center justify-center text-xs font-bold shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-semibold">{pair.left}</span>
                    </div>
                    {connectedIdx !== -1 && (
                      <span className="text-xs font-mono font-bold text-emerald-800 shrink-0">
                        → {String.fromCharCode(65 + connectedIdx)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-600">Columna B</p>
              {shuffledRightMatches.map((item, rIdx) => {
                const linkedLeftIndex = activity.pairs.findIndex(
                  (p) => matchConnections[p.id] === item.id
                );
                const isLinked = linkedLeftIndex !== -1;
                const linkedLeftPair = isLinked ? activity.pairs[linkedLeftIndex] : null;
                const isCorrectLink = linkedLeftPair?.id === item.id;

                let cardStyle = activeLeftId
                  ? 'bg-white border-sky-300 text-[#132A23] hover:border-sky-600 hover:bg-sky-50/50'
                  : 'bg-[#F9FCFA] border-[#DCE7E0] text-[#132A23]';

                if (submitted) {
                  cardStyle = isCorrectLink
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                    : 'bg-rose-50 border-rose-500 text-rose-950';
                } else if (isLinked) {
                  cardStyle = 'bg-emerald-50/60 border-emerald-500 text-[#132A23]';
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={submitted || (!activeLeftId && !isLinked)}
                    onClick={() => handleMatchRightClick(item.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cardStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-white border border-[#CBDAD0] flex items-center justify-center text-xs font-bold shrink-0">
                        {String.fromCharCode(65 + rIdx)}
                      </span>
                      <span className="text-sm font-medium">{item.text}</span>
                    </div>
                    {isLinked && (
                      <span className="text-xs font-mono font-bold text-emerald-800 shrink-0">
                        #{linkedLeftIndex + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {!submitted && (
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setMatchConnections({});
                  setActiveLeftId(null);
                }}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar uniones
              </button>
              <button
                type="button"
                disabled={Object.keys(matchConnections).length < activity.pairs.length}
                onClick={checkMatch}
                className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Comprobar parejas
              </button>
            </div>
          )}
        </div>
      )}

      {/* MAP SELECT */}
      {activity.type === 'map_select' && (
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-snug mb-2 text-balance">
            {activity.prompt}
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Tocá un punto del mapa (o su botón numerado debajo) para marcar la ubicación correcta.
          </p>

          <InteractiveLatamMap
            mode={activity.mapMode}
            regions={activity.regions}
            selectedId={selectedMapRegion}
            targetId={activity.targetId}
            showResult={submitted}
            onSelectRegion={(id) => {
              if (!submitted) {
                playTone('click', soundEnabled);
                setSelectedMapRegion(id);
              }
            }}
          />

          {!submitted && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                disabled={!selectedMapRegion}
                onClick={checkMapSelect}
                className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                Confirmar ubicación
              </button>
            </div>
          )}
        </div>
      )}

      {/* FEEDBACK & EXPLANATION BANNER */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className={`mt-6 p-5 rounded-xl border ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <HelpCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-display font-bold text-base">
                  {isCorrect ? '¡Excelente! +10 puntos' : 'Seguí aprendiendo · 0 puntos'}
                </p>
                <p className="text-sm mt-1 leading-relaxed">{activity.explanation}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl bg-[#132A23] text-white font-semibold text-sm hover:bg-emerald-900 transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>{isLast ? 'Ver resultado del nivel' : 'Siguiente desafío'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
