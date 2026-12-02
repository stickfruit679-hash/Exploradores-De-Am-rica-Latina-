import React, { useState } from 'react';
import { Compass, Droplets, Mountain, Sun, Trees, Wind } from 'lucide-react';
import { MapRegionTarget } from '../types/curriculum';

interface AtlasImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export const AtlasImage: React.FC<AtlasImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  caption,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50 border border-[#DCE7E0]">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 p-8 text-center min-h-[220px] bg-gradient-to-br from-emerald-100/70 via-sky-100/70 to-amber-100/60">
          <Compass className="w-10 h-10 text-emerald-700" aria-hidden="true" />
          <p className="text-sm font-medium text-emerald-950">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="px-4 py-2 text-xs text-slate-600 bg-white/95 border-t border-[#DCE7E0]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

interface InteractiveLatamMapProps {
  mode: 'reliefs' | 'hydro';
  regions: MapRegionTarget[];
  selectedId: string | null;
  targetId?: string;
  showResult?: boolean;
  onSelectRegion: (id: string) => void;
}

export const InteractiveLatamMap: React.FC<InteractiveLatamMapProps> = ({
  mode,
  regions,
  selectedId,
  targetId,
  showResult = false,
  onSelectRegion,
}) => {
  return (
    <div className="relative w-full max-w-[520px] mx-auto rounded-2xl border border-[#DCE7E0] bg-gradient-to-b from-[#DDF1FA] via-[#E5F5FC] to-[#CFEAF6] p-3 sm:p-4 overflow-hidden">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Mapa interactivo de América Latina"
      >
        {/* Subtle ocean wave lines */}
        <path d="M 8 22 Q 13 20 18 22" stroke="#9BD0E8" strokeWidth="0.6" fill="none" strokeLinecap="round" />
        <path d="M 78 24 Q 84 22 90 24" stroke="#9BD0E8" strokeWidth="0.6" fill="none" strokeLinecap="round" />
        <path d="M 12 72 Q 18 70 24 72" stroke="#9BD0E8" strokeWidth="0.6" fill="none" strokeLinecap="round" />
        <path d="M 76 78 Q 82 76 88 78" stroke="#9BD0E8" strokeWidth="0.6" fill="none" strokeLinecap="round" />

        {/* Equator reference line */}
        <line x1="0" y1="40" x2="100" y2="40" stroke="#7CC0DF" strokeWidth="0.45" strokeDasharray="1.5 1.5" />
        <text x="5" y="38.5" fontSize="2.7" fill="#0369A1" fontWeight="600">
          Ecuador (0°)
        </text>

        {/* Simplified stylized Latin America landmass: Mexico/Central America + South America */}
        <path
          d="M 10 6 L 28 7 L 31 15 L 26 20 L 33 25 L 38 28 L 41 26 L 47 24 L 58 26 L 67 31 L 79 39 L 86 45 L 82 55 L 74 63 L 65 69 L 58 75 L 52 84 L 47 93 L 43 92 L 41 82 L 39 70 L 36 58 L 32 45 L 34 36 L 38 30 L 31 27 L 23 22 L 17 15 L 10 12 Z"
          fill={mode === 'reliefs' ? '#E9E2C8' : '#E7F3E8'}
          stroke="#5F8D77"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Caribbean islands */}
        <path d="M 35 19 Q 41 17 46 20" stroke="#5F8D77" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M 48 20.5 Q 51 20.5 53 21.5" stroke="#5F8D77" strokeWidth="1.1" fill="none" strokeLinecap="round" />

        {/* Relief layer features */}
        {mode === 'reliefs' && (
          <g>
            {/* Andes range along west coast */}
            <path
              d="M 38 31 L 34 40 L 36 50 L 39 62 L 40 76 L 43 90"
              stroke="#9A5B25"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.35"
            />
            <polygon points="36,34 38,30 40,34" fill="#A16207" />
            <polygon points="34,46 36,41 38,46" fill="#A16207" />
            <polygon points="37,59 39,54 41,59" fill="#A16207" />
            <polygon points="39,73 41,68 43,73" fill="#A16207" />
            <polygon points="41,85 43,81 45,85" fill="#A16207" />

            {/* Llanura Amazónica green basin */}
            <ellipse cx="56" cy="44" rx="14" ry="8" fill="#4ADE80" opacity="0.45" />

            {/* Macizo de Guayana */}
            <polygon points="50,31 53,28 60,28 63,32 52,33" fill="#B45309" opacity="0.45" />

            {/* Sierras y Mesetas de Brasil */}
            <ellipse cx="73" cy="51" rx="9" ry="10" fill="#D97706" opacity="0.35" />

            {/* Meseta Patagónica */}
            <polygon points="43,75 51,75 49,89 44,90" fill="#CA8A04" opacity="0.45" />
          </g>
        )}

        {/* Hydrography layer features */}
        {mode === 'hydro' && (
          <g fill="none" strokeLinecap="round">
            {/* Grande & Colorado rivers in North America */}
            <path d="M 18 8 Q 21 12 20 16" stroke="#0284C7" strokeWidth="1.2" />
            <path d="M 21 8 Q 25 11 28 15" stroke="#0284C7" strokeWidth="1.2" />

            {/* Orinoco */}
            <path d="M 44 31 Q 50 28 56 28" stroke="#0284C7" strokeWidth="1.5" />

            {/* Amazonas + tributaries */}
            <path d="M 38 44 Q 50 42 66 40" stroke="#0369A1" strokeWidth="2.3" />
            <path d="M 43 38 L 50 42" stroke="#0EA5E9" strokeWidth="1" />
            <path d="M 46 50 L 54 42" stroke="#0EA5E9" strokeWidth="1" />
            <path d="M 55 51 L 60 41" stroke="#0EA5E9" strokeWidth="1" />

            {/* Cuenca del Río de la Plata */}
            <path d="M 60 56 Q 60 66 59 73" stroke="#0284C7" strokeWidth="1.8" />
            <path d="M 53 60 L 59 69" stroke="#0EA5E9" strokeWidth="1" />
            <path d="M 65 62 L 60 70" stroke="#0EA5E9" strokeWidth="1" />
          </g>
        )}

        {/* Interactive Hotspot Pins */}
        {regions.map((region) => {
          const isSelected = selectedId === region.id;
          const isTarget = targetId === region.id;

          let fillColor = '#FFFFFF';
          let strokeColor = '#0F766E';
          let ringColor = 'transparent';

          if (showResult) {
            if (isTarget) {
              fillColor = '#059669';
              strokeColor = '#064E3B';
              ringColor = '#A7F3D0';
            } else if (isSelected && !isTarget) {
              fillColor = '#DC2626';
              strokeColor = '#7F1D1D';
              ringColor = '#FECACA';
            }
          } else if (isSelected) {
            fillColor = '#0284C7';
            strokeColor = '#0C4A6E';
            ringColor = '#BAE6FD';
          }

          return (
            <g
              key={region.id}
              className="cursor-pointer group"
              onClick={() => onSelectRegion(region.id)}
              role="button"
              tabIndex={0}
              aria-label={region.label}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectRegion(region.id);
                }
              }}
            >
              <circle cx={region.x} cy={region.y} r="5.5" fill={ringColor} opacity="0.85" />
              <circle
                cx={region.x}
                cy={region.y}
                r="3.2"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth="0.9"
                className="transition-transform duration-150 group-hover:scale-110"
              />
              <circle
                cx={region.x}
                cy={region.y}
                r="1"
                fill={showResult && (isTarget || isSelected) ? '#FFFFFF' : strokeColor}
              />
            </g>
          );
        })}
      </svg>

      {/* Accessible Legend / Quick Click List below SVG so students also see region names clearly if needed */}
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {regions.map((region, idx) => {
          const isSelected = selectedId === region.id;
          const isTarget = targetId === region.id;
          let btnStyle =
            'bg-white text-slate-800 border-[#CBDAD0] hover:border-emerald-600 hover:bg-emerald-50';

          if (showResult) {
            if (isTarget) {
              btnStyle = 'bg-emerald-600 text-white border-emerald-700';
            } else if (isSelected) {
              btnStyle = 'bg-rose-600 text-white border-rose-700';
            } else {
              btnStyle = 'bg-white/70 text-slate-400 border-slate-200';
            }
          } else if (isSelected) {
            btnStyle = 'bg-sky-600 text-white border-sky-700';
          }

          return (
            <button
              key={region.id}
              type="button"
              disabled={showResult}
              onClick={() => onSelectRegion(region.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${btnStyle}`}
            >
              {idx + 1}. {showResult ? region.label : `Zona ${idx + 1}`}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface ConceptDiagramProps {
  visualType: 'society' | 'resources' | 'reliefs' | 'economy' | 'hydro' | 'climate' | 'biomes';
}

export const ConceptDiagram: React.FC<ConceptDiagramProps> = ({ visualType }) => {
  if (visualType === 'climate') {
    return (
      <div className="rounded-xl border border-[#DCE7E0] bg-gradient-to-b from-sky-50 to-emerald-50/60 p-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-white rounded-lg p-3 border border-[#E2ECE5]">
            <Sun className="w-6 h-6 text-amber-500 mx-auto mb-1.5" aria-hidden="true" />
            <p className="text-xs font-bold text-slate-900">1. Latitud</p>
            <p className="text-[11px] text-slate-600 mt-1">Más calor cerca del Ecuador.</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-[#E2ECE5]">
            <Mountain className="w-6 h-6 text-sky-700 mx-auto mb-1.5" aria-hidden="true" />
            <p className="text-xs font-bold text-slate-900">2. Altitud</p>
            <p className="text-[11px] text-slate-600 mt-1">Frío en cimas como el Chimborazo.</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-[#E2ECE5]">
            <Wind className="w-6 h-6 text-teal-700 mx-auto mb-1.5" aria-hidden="true" />
            <p className="text-xs font-bold text-slate-900">3. Barreras</p>
            <p className="text-[11px] text-slate-600 mt-1">Los Andes frenan vientos húmedos.</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-[#E2ECE5]">
            <Droplets className="w-6 h-6 text-blue-600 mx-auto mb-1.5" aria-hidden="true" />
            <p className="text-xs font-bold text-slate-900">4. Evaporación</p>
            <p className="text-[11px] text-slate-600 mt-1">Humedad y lluvias del Atlántico.</p>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'hydro') {
    return (
      <div className="rounded-xl border border-[#DCE7E0] bg-gradient-to-r from-sky-50 via-cyan-50 to-emerald-50 p-4">
        <svg viewBox="0 0 320 96" className="w-full h-24" aria-label="Esquema de cuenca hidrográfica y afluentes">
          <path d="M 10 80 L 45 25 L 80 80 Z" fill="#A78B71" opacity="0.65" />
          <path d="M 35 40 L 45 25 L 55 40 Z" fill="#FFFFFF" />
          <path d="M 48 40 Q 90 55 140 52 Q 210 50 300 56" stroke="#0284C7" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M 90 18 Q 115 35 135 51" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 155 82 Q 175 68 195 52" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="15" y="16" fontSize="10" fill="#0F172A" fontWeight="600">Deshielo andino</text>
          <text x="108" y="16" fontSize="10" fill="#0369A1" fontWeight="600">Afluente</text>
          <text x="210" y="42" fontSize="10" fill="#0C4A6E" fontWeight="700">Río principal</text>
          <text x="135" y="91" fontSize="10" fill="#0369A1" fontWeight="600">Afluente</text>
        </svg>
      </div>
    );
  }

  if (visualType === 'resources') {
    return (
      <div className="rounded-xl border border-[#DCE7E0] bg-[#EFF6F1] p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        <div className="bg-white rounded-lg p-2.5 border border-[#DCE7E0]">
          <Sun className="w-5 h-5 text-sky-600 mx-auto mb-1" aria-hidden="true" />
          <p className="text-xs font-bold text-slate-900">Permanentes</p>
          <p className="text-[11px] text-slate-600">Sol, viento, mareas</p>
        </div>
        <div className="bg-white rounded-lg p-2.5 border border-[#DCE7E0]">
          <Trees className="w-5 h-5 text-emerald-600 mx-auto mb-1" aria-hidden="true" />
          <p className="text-xs font-bold text-slate-900">Renovables</p>
          <p className="text-[11px] text-slate-600">Bosques, ríos, animales</p>
        </div>
        <div className="bg-white rounded-lg p-2.5 border border-[#DCE7E0]">
          <Mountain className="w-5 h-5 text-amber-700 mx-auto mb-1" aria-hidden="true" />
          <p className="text-xs font-bold text-slate-900">No renovables</p>
          <p className="text-[11px] text-slate-600">Petróleo, oro, suelo</p>
        </div>
        <div className="bg-white rounded-lg p-2.5 border border-[#DCE7E0]">
          <Compass className="w-5 h-5 text-teal-700 mx-auto mb-1" aria-hidden="true" />
          <p className="text-xs font-bold text-slate-900">Potenciales</p>
          <p className="text-[11px] text-slate-600">Sin tecnología aún</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#DCE7E0] bg-gradient-to-r from-emerald-50 to-sky-50 p-4 flex items-center justify-around gap-4 text-center">
      <div>
        <Trees className="w-7 h-7 text-emerald-700 mx-auto mb-1" aria-hidden="true" />
        <p className="text-xs font-semibold text-slate-800">Naturaleza</p>
      </div>
      <div className="text-emerald-700 font-bold text-lg" aria-hidden="true">⇄</div>
      <div>
        <Mountain className="w-7 h-7 text-amber-700 mx-auto mb-1" aria-hidden="true" />
        <p className="text-xs font-semibold text-slate-800">Relieves y recursos</p>
      </div>
      <div className="text-sky-700 font-bold text-lg" aria-hidden="true">⇄</div>
      <div>
        <Compass className="w-7 h-7 text-sky-700 mx-auto mb-1" aria-hidden="true" />
        <p className="text-xs font-semibold text-slate-800">Sociedad</p>
      </div>
    </div>
  );
};
