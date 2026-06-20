import React from 'react';
import { HistoryItem, LanguageType } from '../types';
import { Trash2, History, RotateCcw, Copy, Calendar } from 'lucide-react';
import { translateDigits, formatFormula } from '../utils';

interface HistorySidebarProps {
  history: HistoryItem[];
  onClearAll: () => void;
  onDeleteItem: (id: string) => void;
  onSelectFormula: (formula: string) => void;
  onSelectResult: (result: string) => void;
  language: LanguageType;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  history,
  onClearAll,
  onDeleteItem,
  onSelectFormula,
  onSelectResult,
  language,
}) => {
  const isBn = language === 'bn';

  return (
    <div className="flex flex-col h-full bg-slate-950/60 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      {/* Title & Actions Bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-2 text-slate-200">
          <History className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-wide">
            {isBn ? 'হিসাবের ইতিহাস' : 'Calculation History'}
          </h2>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/30 hover:border-rose-800/60 rounded-md transition-all cursor-pointer"
            title="Clear all history"
          >
            <Trash2 className="w-3 h-3" />
            <span>{isBn ? 'সব মুছুন' : 'Clear'}</span>
          </button>
        )}
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[300px] md:max-h-[380px] scrollbar-thin">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center px-4">
            <div className="p-3 bg-slate-900/50 rounded-full border border-slate-800/80 mb-3">
              <History className="w-5 h-5 text-slate-600" />
            </div>
            <p className="text-xs font-medium text-slate-400">
              {isBn ? 'কোন হিসাব জমা নেই' : 'No calculations yet'}
            </p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-[180px]">
              {isBn
                ? 'আপনার সফল হিসেবগুলো পরবর্তীতে ব্যবহারের জন্য এখানে সংরক্ষিত হবে।'
                : 'Formulas and results will be recorded here for fast reuse.'}
            </p>
          </div>
        ) : (
          history.map((item) => {
            const formattedFormula = formatFormula(item.formula, language);
            const formattedResult = translateDigits(item.result, language);
            const rawTime = new Date(item.timestamp);
            const formattedTime = rawTime.toLocaleTimeString(isBn ? 'bn-BD' : 'en-US', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            });

            return (
              <div
                key={item.id}
                className="group relative flex flex-col gap-2.5 p-3.5 bg-slate-900/40 hover:bg-slate-900 border border-slate-800/80 rounded-xl hover:border-slate-700/60 shadow-sm transition-all"
              >
                {/* Individual delete item */}
                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="absolute top-2 right-2 p-1 text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
                  title="Remove from history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* Formula rendering */}
                <div className="pr-5">
                  <span className="block font-mono text-xs text-slate-400 font-medium break-all select-all">
                    {formattedFormula}
                  </span>
                </div>

                {/* Result Actions / Inline flex */}
                <div className="flex items-center justify-between gap-2 border-t border-slate-800/60 pt-2 text-right">
                  <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-all">
                    {/* Action: Use full formula */}
                    <button
                      onClick={() => onSelectFormula(item.formula)}
                      className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-cyan-400 hover:text-white bg-cyan-950/20 hover:bg-cyan-900/40 border border-cyan-900/40 rounded transition-all cursor-pointer"
                      title="Load entire formula"
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                      <span>{isBn ? 'সূত্র লোড করুন' : 'Formula'}</span>
                    </button>
                    {/* Action: Copy result */}
                    <button
                      onClick={() => onSelectResult(item.result)}
                      className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-teal-400 hover:text-white bg-teal-950/20 hover:bg-teal-900/40 border border-teal-900/40 rounded transition-all cursor-pointer"
                      title="Inject result to display"
                    >
                      <Copy className="w-2.5 h-2.5" />
                      <span>{isBn ? 'ফল লোড করুন' : 'Result'}</span>
                    </button>
                  </div>

                  <span className="font-mono text-sm font-semibold text-cyan-200">
                    {formattedResult}
                  </span>
                </div>

                {/* Timestamp watermark */}
                <div className="flex items-center gap-1 text-[10px] text-slate-600 mt-1 leading-none font-mono">
                  <Calendar className="w-2.5 h-2.5" />
                  <span>{formattedTime}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
