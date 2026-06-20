import React from 'react';
import { CalculatorMode, LanguageType } from '../types';
import { Delete, HelpCircle, CornerDownLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface KeypadProps {
  mode: CalculatorMode;
  language: LanguageType;
  onKeyPress: (key: string) => void;
}

export const Keypad: React.FC<KeypadProps> = ({
  mode,
  language,
  onKeyPress,
}) => {
  const isBn = language === 'bn';

  // Digital number labels translator
  const getDigitLabel = (num: string) => {
    if (!isBn) return num;
    const digitMap: Record<string, string> = {
      '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
      '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯',
      '.': '.',
    };
    return digitMap[num] || num;
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Grid container based on standard/scientific active status */}
      <div className={`grid gap-2.5 ${mode === 'scientific' ? 'grid-cols-5 md:grid-cols-7' : 'grid-cols-4'}`}>
        
        {/* SCIENTIFIC PANEL - Displayed only if scientific is active */}
        {mode === 'scientific' && (
          <>
            {/* Row 1 Scientific */}
            <button
              onClick={() => onKeyPress('MC')}
              className="col-span-1 py-3 text-xs font-bold font-mono text-amber-500 bg-slate-900/60 rounded-xl hover:bg-slate-800 border border-slate-800/60 transition-all hover:border-slate-700/80 active:scale-95"
              title="Clear Memory"
            >
              MC
            </button>
            <button
              onClick={() => onKeyPress('MR')}
              className="col-span-1 py-3 text-xs font-bold font-mono text-amber-500 bg-slate-900/60 rounded-xl hover:bg-slate-800 border border-slate-800/60 transition-all hover:border-slate-700/80 active:scale-95"
              title="Recall Memory"
            >
              MR
            </button>
            
            {/* Row 2 Scientific */}
            <button
              onClick={() => onKeyPress('sin')}
              className="py-3 text-xs font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
            >
              <span className="block">{isBn ? 'সাইন' : 'sin'}</span>
            </button>
            <button
              onClick={() => onKeyPress('cos')}
              className="py-3 text-xs font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
            >
              <span className="block">{isBn ? 'কস' : 'cos'}</span>
            </button>
            <button
              onClick={() => onKeyPress('tan')}
              className="py-3 text-xs font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
            >
              <span className="block">{isBn ? 'ট্যান' : 'tan'}</span>
            </button>

            {/* Row 3 Scientific */}
            <button
              onClick={() => onKeyPress('log')}
              className="py-3 text-xs font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Base 10 Logarithm"
            >
              log
            </button>
            <button
              onClick={() => onKeyPress('ln')}
              className="py-3 text-xs font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Natural Logarithm"
            >
              ln
            </button>
            <button
              onClick={() => onKeyPress('sqrt')}
              className="py-3 text-sm font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Square Root"
            >
              √
            </button>

            {/* Row 4 Scientific */}
            <button
              onClick={() => onKeyPress('pi')}
              className="py-3 text-sm font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Pi Constant"
            >
              π
            </button>
            <button
              onClick={() => onKeyPress('e')}
              className="py-3 text-sm font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Euler Constant"
            >
              e
            </button>
            <button
              onClick={() => onKeyPress('^')}
              className="py-3 text-sm font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Power operation"
            >
              x<sup>y</sup>
            </button>

            {/* Row 5 Scientific */}
            <button
              onClick={() => onKeyPress('(')}
              className="py-3 text-sm font-bold font-mono text-slate-300 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
            >
              (
            </button>
            <button
              onClick={() => onKeyPress(')')}
              className="py-3 text-sm font-bold font-mono text-slate-300 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
            >
              )
            </button>
            <button
              onClick={() => onKeyPress('!')}
              className="py-3 text-sm font-bold font-mono text-cyan-400 bg-slate-900/80 rounded-xl hover:bg-slate-850 border border-slate-800/70 transition-all hover:border-slate-700 active:scale-95"
              title="Factorial"
            >
              x!
            </button>
          </>
        )}

        {/* STANDARD KEYPAD PANEL - Integrated layout */}
        {/* Row 1 Standard - Clear operations */}
        <button
          onClick={() => onKeyPress('AC')}
          className={`py-3.5 text-xs font-bold rounded-xl transition-all border shadow-sm active:scale-95 cursor-pointer ${
            mode === 'scientific' ? 'col-span-1' : 'col-span-1'
          } bg-rose-950/40 text-rose-300 border-rose-900/40 hover:bg-rose-900/50 hover:border-rose-800`}
        >
          {isBn ? 'মুছুন' : 'AC'}
        </button>

        <button
          onClick={() => onKeyPress('DEL')}
          className="py-3.5 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700/60 transition-all hover:border-slate-600 active:scale-95 cursor-pointer"
          title="Delete Last Character"
        >
          <Delete className="w-4 h-4" />
        </button>

        {/* Modulo / Percentage key */}
        <button
          onClick={() => onKeyPress('%')}
          className="py-3.5 text-sm font-bold font-mono bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700/60 transition-all hover:border-slate-600 active:scale-95 cursor-pointer"
        >
          %
        </button>

        {/* Division key */}
        <button
          onClick={() => onKeyPress('/')}
          className="py-3.5 text-lg font-bold font-mono bg-cyan-950/40 border border-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40 hover:border-cyan-800 transition-all active:scale-95 cursor-pointer"
        >
          ÷
        </button>

        {/* Row 2 - Numbers 7, 8, 9 & Multiply */}
        <button
          onClick={() => onKeyPress('7')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('7')}
        </button>
        <button
          onClick={() => onKeyPress('8')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('8')}
        </button>
        <button
          onClick={() => onKeyPress('9')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('9')}
        </button>
        <button
          onClick={() => onKeyPress('*')}
          className="py-3.5 text-lg font-bold font-mono bg-cyan-950/40 border border-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40 hover:border-cyan-800 transition-all active:scale-95 cursor-pointer"
        >
          ×
        </button>

        {/* Row 3 - Numbers 4, 5, 6 & Subtract */}
        <button
          onClick={() => onKeyPress('4')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('4')}
        </button>
        <button
          onClick={() => onKeyPress('5')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('5')}
        </button>
        <button
          onClick={() => onKeyPress('6')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('6')}
        </button>
        <button
          onClick={() => onKeyPress('-')}
          className="py-3.5 text-lg font-bold font-mono bg-cyan-950/40 border border-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40 hover:border-cyan-800 transition-all active:scale-95 cursor-pointer"
        >
          -
        </button>

        {/* Row 4 - Numbers 1, 2, 3 & Add */}
        <button
          onClick={() => onKeyPress('1')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('1')}
        </button>
        <button
          onClick={() => onKeyPress('2')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('2')}
        </button>
        <button
          onClick={() => onKeyPress('3')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('3')}
        </button>
        <button
          onClick={() => onKeyPress('+')}
          className="py-3.5 text-lg font-bold font-mono bg-cyan-950/40 border border-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40 hover:border-cyan-800 transition-all active:scale-95 cursor-pointer"
        >
          +
        </button>

        {/* Row 5 - Number 0, Decimal, Equals */}
        <button
          onClick={() => onKeyPress('0')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('0')}
        </button>
        <button
          onClick={() => onKeyPress('.')}
          className="py-3.5 text-base font-semibold font-mono bg-slate-900 hover:bg-slate-850 text-white border border-slate-800/80 rounded-xl transition-all hover:border-slate-700 shadow-sm active:scale-95 cursor-pointer"
        >
          {getDigitLabel('.')}
        </button>

        {/* Equals button */}
        <button
          onClick={() => onKeyPress('=')}
          className={`${
            mode === 'scientific' ? 'col-span-1 md:col-span-1' : 'col-span-2'
          } py-3.5 flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-lg font-bold border border-cyan-400/20 shadow-md shadow-cyan-500/10 hover:shadow-cyan-400/20 active:scale-95 transition-all cursor-pointer`}
          title="Calculate Result"
        >
          <CornerDownLeft className="w-5 h-5" />
        </button>

      </div>

      {/* Auxiliary memory buttons in scientific row */}
      {mode === 'scientific' && (
        <div className="flex justify-between items-center bg-slate-900/40 border border-slate-800/60 p-2 rounded-xl text-xs">
          <span className="text-slate-500 font-medium pl-1">{isBn ? 'মেমোরি টুলস' : 'Memory Tools'}:</span>
          <div className="flex gap-2">
            <button
              onClick={() => onKeyPress('M+')}
              className="px-2.5 py-1 font-bold font-mono text-slate-400 hover:text-cyan-400 transition-all active:scale-90"
              title="Add to memory"
            >
              M+
            </button>
            <button
              onClick={() => onKeyPress('M-')}
              className="px-2.5 py-1 font-bold font-mono text-slate-400 hover:text-cyan-400 transition-all active:scale-90"
              title="Subtract from memory"
            >
              M-
            </button>
            <button
              onClick={() => onKeyPress('MC')}
              className="px-2.5 py-1 font-bold font-mono text-slate-400 hover:text-rose-400 transition-all active:scale-90"
              title="Clear memory"
            >
              MC
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
