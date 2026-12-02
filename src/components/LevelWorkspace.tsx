import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Droplets,
  Gamepad2,
  Mountain,
  RotateCcw,
  Sun,
  Wind,
} from 'lucide-react';
import { LevelData } from '../types/curriculum';
import { ActivityPlayer } from './ActivityPlayer';
import { AtlasImage, ConceptDiagram } from './VisualIllustrations';
import { playTone } from '../utils/sound';

interface LevelWorkspaceProps {
  level: LevelData;
  totalLevels: number;
  soundEnabled: boolean;
  allLevelsCompletedAfterThis?: boolean;
  onCompleteLevel: (levelId: number, score: number, correctCount: number, totalCount: number) => void;
  onExitToMap: () => void;
  onGoToNextLevel: (nextLevelId: number) => void;
  onGoToFinalScreen: () => void;
}

export const LevelWorkspace: React.FC<LevelWorkspaceProps> = ({
  level,
  totalLevels,
  soundEnabled,
  onCompleteLevel,
  onExitToMap,
  onGoToNextLevel,
  onGoToFinalScreen,
}) => {
  const [mode, setMode] = useState<'play' | 'study'>('study');
  const [activityIdx, setActivityIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // Interactive 4-factor climate explorer state for Level 6
  const [selectedClimateFactor, setSelectedClimateFactor] = useState<
    'latitud' | 'altitud' | 'barreras' | 'evaporacion'
  >('latitud');

  const totalActivities = level.activities.length;
  const currentActivity = level.activities[activityIdx];
  const progressPct = finished
    ? 100
    : Math.round((activityIdx / totalActivities) * 100);

  const handleResult = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (activityIdx + 1 < totalActivities) {
      setActivityIdx((prev) => prev + 1);
    } else {
      setFinished(true);
      playTone('victory', soundEnabled);
      onCompleteLevel(level.id, score, correctCount, totalActivities);
    }
  };

  const handleReplay = () => {
    setActivityIdx(0);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
    setMode('play');
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Top Level Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#DCE7E0]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExitToMap}
            className="px-3.5 py-2 rounded-xl border border-[#CBDAD0] bg-white text-sm font-semibold text-[#132A23] hover:bg-emerald-50 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Niveles</span>
          </button>
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Nivel {level.id} de {totalLevels}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#132A23] leading-tight">
              {level.title}
            </h1>
          </div>
        </div>

        {/* Mode Switcher */}
        {!finished && (
          <div className="flex items-center gap-1 p-1 bg-[#E8F1EC] rounded-xl border border-[#DCE7E0]">
            <button
              type="button"
              onClick={() => setMode('study')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'study'
                  ? 'bg-white text-[#132A23] shadow-sm'
                  : 'text-slate-600 hover:text-[#132A23]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Cuaderno de campo</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('play')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'play'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#132A23]'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Desafíos ({totalActivities})</span>
            </button>
          </div>
        )}
      </div>

      {/* Progress & Points Strip */}
      <div className="mb-6 bg-white rounded-xl border border-[#DCE7E0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
            <span>Progreso del nivel</span>
            <span className="font-mono tabular-nums">
              {finished ? totalActivities : activityIdx} / {totalActivities} desafíos · {progressPct}%
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#E8F1EC] rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-6 sm:pl-6 sm:border-l border-[#E6EFEA] shrink-0">
          <div>
            <p className="text-[11px] font-medium text-slate-500">Puntaje del intento</p>
            <p className="text-lg font-bold font-mono tabular-nums text-emerald-800">
              {score} pts
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Aciertos</p>
            <p className="text-lg font-bold font-mono tabular-nums text-[#132A23]">
              {correctCount}/{totalActivities}
            </p>
          </div>
        </div>
      </div>

      {/* STUDY MODE ("Cuaderno de campo") */}
      {!finished && mode === 'study' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#ECF6F0] border border-[#CBE0D3] rounded-2xl p-5">
            <div>
              <h2 className="text-lg font-bold text-[#132A23]">
                Explorá los conceptos clave antes de jugar
              </h2>
              <p className="text-sm text-slate-700 mt-0.5">
                {level.subtitle} Cuando estés listo, pasá a los desafíos interactivos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playTone('click', soundEnabled);
                setMode('play');
              }}
              className="px-5 py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>Comenzar desafíos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {level.exploreCards.map((card, index) => (
              <article
                key={card.id}
                className="bg-white rounded-2xl border border-[#DCE7E0] p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold text-emerald-800 mb-1">
                    0{index + 1}. Idea principal
                  </p>
                  <h3 className="text-lg font-bold text-[#132A23] mb-2">{card.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{card.summary}</p>
                </div>

                {card.image ? (
                  <AtlasImage
                    src={card.image}
                    alt={card.title}
                    className="w-full aspect-[4/3] object-cover"
                  />
                ) : card.visualType ? (
                  <ConceptDiagram visualType={card.visualType} />
                ) : null}

                <p className="text-xs text-slate-600 pt-2 border-t border-[#EDF3EF]">
                  <span className="font-semibold text-[#132A23]">Ejemplo: </span>
                  {card.example}
                </p>
              </article>
            ))}
          </div>

          {/* Interactive Climate 4-Factors Explorer inside Level 6 Study Mode */}
          {level.id === 6 && (
            <div className="bg-white rounded-2xl border border-[#DCE7E0] p-5 sm:p-6">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-[#132A23]">
                  Explorador de los cuatro factores del clima
                </h3>
                <p className="text-sm text-slate-600">
                  Tocá cada factor para ver cómo actúa y cuál es su ejemplo en América Latina.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                {[
                  { id: 'latitud', label: '1. Latitud', Icon: Sun },
                  { id: 'altitud', label: '2. Altitud', Icon: Mountain },
                  { id: 'barreras', label: '3. Barreras montañosas', Icon: Wind },
                  { id: 'evaporacion', label: '4. Evaporación', Icon: Droplets },
                ].map(({ id, label, Icon }) => {
                  const active = selectedClimateFactor === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        setSelectedClimateFactor(
                          id as 'latitud' | 'altitud' | 'barreras' | 'evaporacion'
                        )
                      }
                      className={`p-3 rounded-xl border text-left transition-colors flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-emerald-700 text-white border-emerald-800'
                          : 'bg-[#F6FAF7] text-[#132A23] border-[#DCE7E0] hover:bg-emerald-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-xs sm:text-sm font-semibold">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#DCE7E0] bg-gradient-to-r from-sky-50 to-emerald-50 p-5 flex items-center justify-between gap-4">
                {selectedClimateFactor === 'latitud' && (
                  <div>
                    <p className="text-sm font-bold text-[#132A23]">Factor 1: Latitud</p>
                    <p className="text-sm text-slate-700 mt-1">
                      Ejemplo: el calor cerca del Ecuador en las zonas bajas de América Latina.
                    </p>
                  </div>
                )}
                {selectedClimateFactor === 'altitud' && (
                  <div>
                    <p className="text-sm font-bold text-[#132A23]">Factor 2: Altitud</p>
                    <p className="text-sm text-slate-700 mt-1">
                      Ejemplo: el frío de altura en el volcán Chimborazo, aun estando cerca del Ecuador.
                    </p>
                  </div>
                )}
                {selectedClimateFactor === 'barreras' && (
                  <div>
                    <p className="text-sm font-bold text-[#132A23]">Factor 3: Barreras montañosas</p>
                    <p className="text-sm text-slate-700 mt-1">
                      Ejemplo: la influencia de la Cordillera de los Andes sobre los vientos.
                    </p>
                  </div>
                )}
                {selectedClimateFactor === 'evaporacion' && (
                  <div>
                    <p className="text-sm font-bold text-[#132A23]">Factor 4: Evaporación</p>
                    <p className="text-sm text-slate-700 mt-1">
                      Ejemplo: la humedad proveniente del océano Atlántico y las lluvias abundantes en América Central y el norte de Sudamérica.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                playTone('click', soundEnabled);
                setMode('play');
              }}
              className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Ir a los desafíos del Nivel {level.id}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {/* PLAY MODE */}
      {!finished && mode === 'play' && (
        <ActivityPlayer
          activity={currentActivity}
          soundEnabled={soundEnabled}
          isLast={activityIdx + 1 === totalActivities}
          onResult={handleResult}
          onNext={handleNext}
        />
      )}

      {/* LEVEL COMPLETE SUMMARY */}
      {finished && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl border border-[#DCE7E0] p-6 sm:p-10 text-center max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-5">
            <Award className="w-9 h-9" aria-hidden="true" />
          </div>

          <p className="text-xs font-semibold text-emerald-800 mb-1">
            Nivel {level.id} completado
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#132A23] mb-3 text-balance">
            {correctCount === totalActivities
              ? '¡Exploración perfecta!'
              : correctCount >= Math.ceil(totalActivities * 0.65)
              ? '¡Muy buen trabajo, explorador!'
              : '¡Completaste el recorrido!'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-6">
            {correctCount < Math.ceil(totalActivities * 0.8)
              ? 'Podés repasar el Cuaderno de campo y volver a intentar para superar tu puntaje.'
              : 'Ya desbloqueaste la siguiente etapa de tu aventura por América Latina.'}
          </p>

          <div className="grid grid-cols-3 gap-3 mb-8 text-center">
            <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
              <p className="text-xs text-slate-600">Puntaje</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-emerald-800 mt-1">
                {score}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
              <p className="text-xs text-slate-600">Correctas</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#132A23] mt-1">
                {correctCount}/{totalActivities}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
              <p className="text-xs text-slate-600">Precisión</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-sky-800 mt-1">
                {Math.round((correctCount / totalActivities) * 100)}%
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReplay}
              className="px-5 py-3 rounded-xl border border-[#CBDAD0] bg-white text-[#132A23] font-semibold text-sm hover:bg-emerald-50 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repetir nivel</span>
            </button>

            {level.id < totalLevels ? (
              <button
                type="button"
                onClick={() => onGoToNextLevel(level.id + 1)}
                className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Ir al Nivel {level.id + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoToFinalScreen}
                className="px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Ver resumen final</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </section>
  );
};
