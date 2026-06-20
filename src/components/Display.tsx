import React, { useRef, useEffect } from 'react';
import { LanguageType } from '../types';
import { translateDigits, formatFormula } from '../utils';

interface DisplayProps {
  formula: string;
  result: string;
  error: string | null;
  language: LanguageType;
  isDegree: boolean;
  memory: number | null;
}

export const Display: React.FC<DisplayProps> = ({
  formula,
  result,
  error,
  language,
  isDegree,
  memory,
}) => {
  const isBn = language === 'bn';
  const formulaEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll logic to follow typing and cursor
  useEffect(() => {
    if (formulaEndRef.current) {
      formulaEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
    }
  }, [formula]);

  const rawDisplayFormula = formatFormula(formula || '0', language);
  const rawDisplayResult = result ? translateDigits(result, language) : '';

  return (
    <div className="relative flex flex-col justify-end w-full min-h-[140px] px-6 py-5 bg-gradient-to-b from-slate-950 to-slate-900 rounded-2xl border border-slate-800 shadow-inner overflow-hidden select-all font-mono">
      {/* Decorative subtle LED glow effect */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      
      {/* State Indicators (memory state, deg/rad) */}
      <div className="absolute top-3 left-6 flex items-center gap-2">
        {isDegree && (
          <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-800/40 uppercase tracking-widest leading-none">
            {isBn ? 'ডিগ্রী' : 'DEG'}
          </span>
        )}
        {!isDegree && (
          <span className="text-[10px] font-bold text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/40 uppercase tracking-widest leading-none">
            {isBn ? 'রেডিয়ান' : 'RAD'}
          </span>
        )}
        {memory !== null && memory !== 0 && (
          <span className="text-[10px] font-bold text-pink-400 bg-pink-950/40 px-1.5 py-0.5 rounded border border-pink-800/40 uppercase tracking-widest leading-none">
            {isBn ? 'এম' : 'M'}
          </span>
        )}
      </div>

      {/* Formula view with horizontal scrolls */}
      <div className="w-full overflow-x-auto scrollbar-hidden mb-2 text-right">
        <div className="inline-block whitespace-nowrap text-slate-400 text-lg md:text-xl font-medium tracking-wide">
          <span>{rawDisplayFormula}</span>
          <div ref={formulaEndRef} className="inline-block w-1 h-3 mb-0.5 bg-cyan-400 animate-pulse ml-0.5" />
        </div>
      </div>

      {/* Result view */}
      <div className="w-full text-right overflow-hidden">
        {error ? (
          <span className="text-rose-500 text-xl font-medium animate-bounce block">
            {isBn ? 'ভুল রাশি' : 'Error: ' + error}
          </span>
        ) : rawDisplayResult ? (
          <div className="flex items-baseline justify-end gap-1 select-all">
            <span className="text-slate-500 text-lg font-light leading-none mr-1">=</span>
            <span className="text-3xl md:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-200 select-all tracking-tight break-all">
              {rawDisplayResult}
            </span>
          </div>
        ) : (
          <span className="text-slate-600 font-light text-2xl select-none leading-none">
            {isBn ? '০' : '0'}
          </span>
        )}
      </div>
    </div>
  );
};
