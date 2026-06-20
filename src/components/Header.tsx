import React from 'react';
import { CalculatorMode, LanguageType } from '../types';
import { Calculator, Sparkles, RefreshCw, Languages, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  currentMode: CalculatorMode;
  setMode: (mode: CalculatorMode) => void;
  language: LanguageType;
  toggleLanguage: () => void;
  isDegree: boolean;
  setIsDegree: (deg: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  setMode,
  language,
  toggleLanguage,
  isDegree,
  setIsDegree,
}) => {
  const isBn = language === 'bn';

  const modes: { value: CalculatorMode; labelEn: string; labelBn: string; Icon: any }[] = [
    { value: 'standard', labelEn: 'Standard', labelBn: 'সাধারণ', Icon: Calculator },
    { value: 'scientific', labelEn: 'Scientific', labelBn: 'বৈজ্ঞানিক', Icon: Sparkles },
    { value: 'converter', labelEn: 'Converter', labelBn: 'রূপান্তরক', Icon: RefreshCw },
  ];

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl text-white shadow-lg shadow-cyan-500/10">
          <Calculator className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            {isBn ? 'প্রিক্যাল (PriCal)' : 'PriCal Calculator'}
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-cyan-400">
              {isBn ? 'বাংলা/EN' : 'BN/EN'}
            </span>
          </h1>
          <p className="text-xs text-slate-400">
            {isBn ? 'সহজ হিসাব এবং বৈজ্ঞানিক হিসেবের অনন্য যুগল মাধ্যম' : 'Elegant standard, scientific & unit calculator'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 self-end md:self-center">
        {/* Radian/Degree Switcher (Only visible for scientific mode) */}
        {currentMode === 'scientific' && (
          <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
            <button
              onClick={() => setIsDegree(true)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                isDegree
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isBn ? 'ডিগ্রী' : 'DEG'}
            </button>
            <button
              onClick={() => setIsDegree(false)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                !isDegree
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isBn ? 'রেডিয়ান' : 'RAD'}
            </button>
          </div>
        )}

        {/* Translation Toggle */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm rounded-lg transition-all"
        >
          <Languages className="w-4 h-4 text-cyan-400" />
          <span>{isBn ? 'English (EN)' : 'বাংলা (BN)'}</span>
        </button>

        {/* Modes Navigation */}
        <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1">
          {modes.map((mode) => {
            const IconComponent = mode.Icon;
            const isActive = currentMode === mode.value;
            return (
              <button
                key={mode.value}
                onClick={() => setMode(mode.value)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'text-cyan-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeModeTab"
                    className="absolute inset-0 bg-slate-800 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{isBn ? mode.labelBn : mode.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
