import React, { useState, useEffect } from 'react';
import { LanguageType, UnitType } from '../types';
import { CONVERSION_CATEGORIES, convertUnits, translateDigits } from '../utils';
import { RefreshCw, ArrowLeftRight, Check, Type } from 'lucide-react';

interface UnitConverterProps {
  language: LanguageType;
}

export const UnitConverter: React.FC<UnitConverterProps> = ({ language }) => {
  const isBn = language === 'bn';

  // Selection states
  const [selectedCategory, setSelectedCategory] = useState<UnitType>('length');
  const [inputValue, setInputValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('');
  const [toUnit, setToUnit] = useState<string>('');
  const [outputValue, setOutputValue] = useState<number | null>(null);

  const categories = Object.keys(CONVERSION_CATEGORIES) as UnitType[];
  const currentCategoryData = CONVERSION_CATEGORIES[selectedCategory];

  // Set default units when category changes
  useEffect(() => {
    const units = currentCategoryData.units;
    if (units.length >= 2) {
      setFromUnit(units[0].value);
      setToUnit(units[1].value);
    }
  }, [selectedCategory]);

  // Handle calculation
  useEffect(() => {
    const val = parseFloat(inputValue);
    if (!isNaN(val) && fromUnit && toUnit) {
      const result = convertUnits(val, fromUnit, toUnit, selectedCategory);
      setOutputValue(result);
    } else {
      setOutputValue(null);
    }
  }, [inputValue, fromUnit, toUnit, selectedCategory]);

  // Swap function
  const handleSwap = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  // Convert output display string
  const getFormattedOutput = () => {
    if (outputValue === null || isNaN(outputValue)) return '';
    // Limit decimal points cleanly
    let formattedNum = '';
    if (Number.isInteger(outputValue)) {
      formattedNum = outputValue.toString();
    } else {
      // Maximum 6 decimal places, remove redundant trailing zeros
      formattedNum = Number(outputValue.toFixed(6)).toString();
    }
    return translateDigits(formattedNum, language);
  };

  return (
    <div className="flex flex-col bg-slate-950/60 border border-slate-800 rounded-2xl overflow-hidden shadow-xl h-full p-5 space-y-4">
      {/* Container Header */}
      <div className="flex items-center gap-2 text-slate-200 border-b border-slate-900 pb-3">
        <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin-slow" />
        <h2 className="text-sm font-semibold tracking-wide">
          {isBn ? 'ইউনিট রূপান্তরক' : 'Unit Converter'}
        </h2>
      </div>

      {/* Category Selection Tabs */}
      <div className="grid grid-cols-5 gap-1 bg-slate-950/80 p-1 border border-slate-900 rounded-xl">
        {categories.map((catKey) => {
          const isActive = selectedCategory === catKey;
          const cat = CONVERSION_CATEGORIES[catKey];
          return (
            <button
              key={catKey}
              onClick={() => setSelectedCategory(catKey)}
              className={`py-2 text-[10px] md:text-xs font-semibold rounded-lg transition-all truncate text-center cursor-pointer ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              {isBn ? cat.labelBn : cat.labelEn}
            </button>
          );
        })}
      </div>

      {/* Inputs grids */}
      <div className="space-y-4">
        {/* Source Unit and Value Input */}
        <div className="space-y-2">
          <label className="text-[11px] font-medium text-slate-500 uppercase tracking-widest pl-1">
            {isBn ? 'থেকে রূপান্তর করুন (From)' : 'Convert From'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="px-3.5 py-2.5 bg-slate-900 text-white font-mono text-sm font-medium border border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500 shadow-inner w-full"
              placeholder={isBn ? 'মান লিখুন' : 'Enter value'}
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs md:text-sm text-slate-350 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-medium scrollbar-thin cursor-pointer"
            >
              {currentCategoryData.units.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {isBn ? unit.labelBn : unit.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Buttons Node */}
        <div className="flex justify-center -my-1">
          <button
            onClick={handleSwap}
            className="p-2 bg-slate-900/90 border border-slate-800 rounded-full text-cyan-400 hover:text-white cursor-pointer hover:border-slate-750 transition-all hover:scale-105 shadow-md active:scale-95"
            title="Swap Conversion Direction"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Destination Unit Selection & Output Display */}
        <div className="space-y-2">
          <label className="text-[11px] font-medium text-slate-500 uppercase tracking-widest pl-1">
            {isBn ? 'এ রূপান্তর করুন (To)' : 'Convert To'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-cyan-300 font-mono text-sm font-semibold select-all shadow-inner break-all overflow-x-auto min-h-[46px]">
              {getFormattedOutput() || (isBn ? '০' : '0')}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs md:text-sm text-slate-350 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-medium scrollbar-thin cursor-pointer"
            >
              {currentCategoryData.units.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {isBn ? unit.labelBn : unit.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Decorative prompt highlighting dynamic calculations */}
      <div className="bg-slate-950/40 border border-slate-900/80 p-2.5 rounded-xl text-[11px] text-slate-500 font-mono leading-relaxed flex items-start gap-1">
        <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
        <span>
          {isBn
            ? 'হিসেবটি সম্পূর্ণ রিয়েল-টাইমে করা হয়েছে। যেকোনো মান দ্রুত পরিবর্তন করুন।'
            : 'Result recalculated dynamically in real-time as you enter or select units.'}
        </span>
      </div>
    </div>
  );
};
