import React from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, CheckCircle2, RotateCcw } from 'lucide-react';
import { LEVELS_DATA, IMG_PATHS } from '../data/levelsData';
import { StudentProgress } from '../types/curriculum';
import { computeSummaryStats } from '../utils/storage';
import { AtlasImage } from './VisualIllustrations';

interface FinalVictoryScreenProps {
  progress: StudentProgress;
  onPlayAgain: () => void;
  onReviewTopics: () => void;
  onOpenLevel: (levelId: number) => void;
}

export const FinalVictoryScreen: React.FC<FinalVictoryScreenProps> = ({
  progress,
  onPlayAgain,
  onReviewTopics,
  onOpenLevel,
}) => {
  const stats = computeSummaryStats(progress, LEVELS_DATA.length);
  const reviewLevels = LEVELS_DATA.filter((l) => stats.levelsToReview.includes(l.id));

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl border border-[#DCE7E0] overflow-hidden"
      >
        <div className="grid md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-[#E9F5EE] p-6 flex flex-col justify-center">
            <AtlasImage
              src={IMG_PATHS.heroMap}
              alt="Mapa ilustrado de los ambientes geográficos de América Latina: Cordillera de los Andes, llanuras, mesetas, selva amazónica, ríos y cuencas hidrográficas"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 mb-2">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Aventura completada</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#132A23] leading-tight mb-3 text-balance">
              ¡Felicitaciones, explorador! Completaste tu aventura por América Latina
            </h1>

            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Recorriste todos los ambientes, relieves, recursos naturales, cuencas hidrográficas,
              climas y biomas del continente.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                <p className="text-[11px] font-medium text-slate-600">Puntaje final</p>
                <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-800 mt-0.5">
                  {stats.totalPoints}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                <p className="text-[11px] font-medium text-slate-600">Respuestas correctas</p>
                <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-sky-800 mt-0.5">
                  {stats.accuracyPct}%
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6FAF7] border border-[#DCE7E0]">
                <p className="text-[11px] font-medium text-slate-600">Niveles</p>
                <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[#132A23] mt-0.5">
                  {stats.completedCount}/{LEVELS_DATA.length}
                </p>
              </div>
            </div>

            {/* Topics to review */}
            {reviewLevels.length > 0 ? (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6">
                <p className="text-xs font-bold text-amber-950 mb-2">
                  Temas recomendados para repasar y mejorar tu puntaje:
                </p>
                <div className="flex flex-wrap gap-2">
                  {reviewLevels.map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => onOpenLevel(lvl.id)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer"
                    >
                      Nivel {lvl.id}: {lvl.title}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 mb-6 flex items-center gap-2.5 text-sm font-medium text-emerald-950">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>¡Dominaste todos los temas con más de 80% de aciertos!</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onPlayAgain}
                className="px-5 py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Volver a jugar</span>
              </button>
              <button
                type="button"
                onClick={onReviewTopics}
                className="px-5 py-3 rounded-xl border border-[#CBDAD0] bg-white text-[#132A23] font-semibold text-sm hover:bg-emerald-50 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>Repasar los temas</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
