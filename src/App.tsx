import { useState, useEffect } from 'react';
import { CalculatorMode, LanguageType, HistoryItem } from './types';
import { Header } from './components/Header';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { HistorySidebar } from './components/HistorySidebar';
import { UnitConverter } from './components/UnitConverter';
import { evaluateExpression } from './utils';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, AlertCircle, BookOpen } from 'lucide-react';

export default function App() {
  // Main states
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [language, setLanguage] = useState<LanguageType>('bn');
  const [formula, setFormula] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isDegree, setIsDegree] = useState<boolean>(true);
  const [memory, setMemory] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isFreshCalculation, setIsFreshCalculation] = useState<boolean>(false);

  const isBn = language === 'bn';

  // Load history & memory from localStorage on mount
  useEffect(() => {
    const storedHistory = localStorage.getItem('calc_history');
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error('Failed to parse history from localStorage', e);
      }
    }

    const storedMemory = localStorage.getItem('calc_memory');
    if (storedMemory) {
      const parsedMem = parseFloat(storedMemory);
      if (!isNaN(parsedMem)) setMemory(parsedMem);
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
    localStorage.setItem('calc_history', JSON.stringify(newHistory));
  };

  // Save memory to localStorage
  const saveMemory = (newMem: number | null) => {
    setMemory(newMem);
    if (newMem !== null) {
      localStorage.setItem('calc_memory', newMem.toString());
    } else {
      localStorage.removeItem('calc_memory');
    }
  };

  // Translate toggle
  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  // Backspace dynamic keyword removal
  const handleBackspace = () => {
    setError(null);
    if (!formula) return;

    const keywords = ['sin(', 'cos(', 'tan(', 'log(', 'ln(', 'sqrt('];
    let matched = false;

    for (const keyword of keywords) {
      if (formula.endsWith(keyword)) {
        setFormula(prev => prev.slice(0, -keyword.length));
        matched = true;
        break;
      }
    }

    if (!matched) {
      setFormula(prev => prev.slice(0, -1));
    }
    setResult('');
  };

  // Perform express syntax calculation (using custom recursive descent parse engine)
  const calculateResult = () => {
    if (!formula) return;
    setError(null);

    const evaluation = evaluateExpression(formula, isDegree);
    if (evaluation.success && evaluation.result !== undefined) {
      // Valid evaluation
      setResult(evaluation.result);
      setIsFreshCalculation(true);

      // Create new history record
      const newHistoryItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        formula,
        result: evaluation.result,
        timestamp: new Date(),
      };

      const updatedHistory = [newHistoryItem, ...history].slice(0, 50); // limit to last 50
      saveHistory(updatedHistory);
    } else {
      // Mathematical logic or format error
      setError(evaluation.error || 'Syntax Error');
      setResult('');
    }
  };

  // Process core key presses
  const handleKeyPress = (key: string) => {
    setError(null);

    // AC reset handler
    if (key === 'AC') {
      setFormula('');
      setResult('');
      setError(null);
      setIsFreshCalculation(false);
      return;
    }

    // DEL backspace handler
    if (key === 'DEL') {
      handleBackspace();
      return;
    }

    // Mathematical evaluation handler
    if (key === '=') {
      calculateResult();
      return;
    }

    // Memory operations
    if (['MC', 'MR', 'M+', 'M-'].includes(key)) {
      if (key === 'MC') {
        saveMemory(null);
      } else if (key === 'MR') {
        if (memory !== null) {
          // If fresh calculation had completed, replace; else append
          if (isFreshCalculation) {
            setFormula(memory.toString());
            setIsFreshCalculation(false);
          } else {
            setFormula(prev => prev + memory.toString());
          }
        }
      } else if (key === 'M+' || key === 'M-') {
        // Evaluate active expression to add/subtract result
        const targetExpr = formula || '0';
        const evalRes = evaluateExpression(targetExpr, isDegree);
        if (evalRes.success && evalRes.result) {
          const numValue = parseFloat(evalRes.result);
          if (!isNaN(numValue)) {
            const currentMem = memory || 0;
            const updatedMem = key === 'M+' ? currentMem + numValue : currentMem - numValue;
            saveMemory(updatedMem);
          }
        } else {
          setError(evalRes.error || 'Invalid calculation for memory');
        }
      }
      return;
    }

    // Decide whether to overwrite active formula based on fresh calc trigger
    const isOperator = ['+', '-', '*', '/', '%', '^', '!'].includes(key);

    if (isFreshCalculation) {
      if (isOperator) {
        // Chain operations to the last computed result
        setFormula(result + key);
      } else {
        // Start fresh
        if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt'].includes(key)) {
          setFormula(key + '(');
        } else {
          setFormula(key);
        }
      }
      setIsFreshCalculation(false);
      setResult('');
      return;
    }

    // Normal appends
    if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt'].includes(key)) {
      setFormula(prev => prev + key + '(');
    } else {
      setFormula(prev => prev + key);
    }
  };

  // Keyboard Event Binding
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing on target form inputs (to prevent double capture in UnitConverter)
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      const key = e.key;
      if (key >= '0' && key <= '9') {
        handleKeyPress(key);
      } else if (key === '.') {
        handleKeyPress('.');
      } else if (key === '+') {
        handleKeyPress('+');
      } else if (key === '-') {
        handleKeyPress('-');
      } else if (key === '*') {
        handleKeyPress('*');
      } else if (key === '/') {
        handleKeyPress('/');
      } else if (key === '%') {
        handleKeyPress('%');
      } else if (key === '^') {
        handleKeyPress('^');
      } else if (key === '(') {
        handleKeyPress('(');
      } else if (key === ')') {
        handleKeyPress(')');
      } else if (key === '!') {
        handleKeyPress('!');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleKeyPress('=');
      } else if (key === 'Backspace') {
        handleKeyPress('DEL');
      } else if (key === 'Escape') {
        handleKeyPress('AC');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [formula, result, isFreshCalculation, isDegree, memory, history]);

  // Calculations history controls
  const handleClearHistory = () => {
    saveHistory([]);
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    saveHistory(updated);
  };

  const handleSelectHistoryFormula = (histFormula: string) => {
    setFormula(histFormula);
    setResult('');
    setError(null);
    setIsFreshCalculation(false);
  };

  const handleSelectHistoryResult = (histResult: string) => {
    // If starting fresh replace; otherwise append to current cursor
    if (isFreshCalculation) {
      setFormula(histResult);
      setIsFreshCalculation(false);
    } else {
      setFormula(prev => prev + histResult);
    }
    setResult('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="max-w-7xl w-full mx-auto p-4 md:p-8 flex-1 flex flex-col justify-start gap-6">
        
        {/* Navigation & Configurations Header */}
        <Header
          currentMode={mode}
          setMode={setMode}
          language={language}
          toggleLanguage={toggleLanguage}
          isDegree={isDegree}
          setIsDegree={setIsDegree}
        />

        {/* Bento Grid Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
          
          {/* Main Column: Calculator Body (Left side column span 7/12) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-5 md:p-6 shadow-2xl flex flex-col gap-5 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full filter blur-[100px] -z-10" />
              
              {/* Display panel */}
              <Display
                formula={formula}
                result={result}
                error={error}
                language={language}
                isDegree={isDegree}
                memory={memory}
              />

              {/* Dynamic Interactive Keypad */}
              <Keypad
                mode={mode === 'converter' ? 'standard' : mode}
                language={language}
                onKeyPress={handleKeyPress}
              />
            </div>

            {/* Quick Helper Tips box */}
            <div className="bg-slate-900/30 border border-slate-800/40 p-4 rounded-2xl flex gap-3 text-xs leading-relaxed text-slate-400">
              <BookOpen className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-200 block mb-0.5">
                  {isBn ? 'প্রো-টিপস এবং কিবোর্ড শর্টকাট' : 'Pro-Tips & Keyboard Shortcuts'}
                </span>
                <span>
                  {isBn
                    ? 'ক্যালকুলেটরটি চালাতে কিবোর্ডের ১-৯, +, -, *, /, এবং এন্টার বোতাম চাপুন। অল-ক্লিয়ার করতে এসকেপ (Esc) চাপুন। বৈজ্ঞানিক হিসেবের জন্য উপরে মোড পরিবর্তন করুন।'
                    : 'Use numerical keys, math signs, and Enter (=) to control from your computer hardware keyboard, and Esc (Escape) to reset. Switch modes above for advanced operations.'}
                </span>
              </div>
            </div>
          </div>

          {/* Sidebar Area: Multi-utility converter & Log (Right side span 5/12) */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full">
            <AnimatePresence mode="wait">
              {mode === 'converter' ? (
                <motion.div
                  key="converter-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="h-full"
                >
                  <UnitConverter language={language} />
                </motion.div>
              ) : (
                <motion.div
                  key="history-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="h-full"
                >
                  <HistorySidebar
                    history={history}
                    onClearAll={handleClearHistory}
                    onDeleteItem={handleDeleteHistoryItem}
                    onSelectFormula={handleSelectHistoryFormula}
                    onSelectResult={handleSelectHistoryResult}
                    language={language}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
      
      {/* Footer footer decoration */}
      <footer className="py-6 border-t border-slate-900/60 text-center font-mono text-[10px] text-slate-600">
        <span>
          {isBn
            ? 'প্রিক্যল (PriCal) ডিজিটাল ক্যালকুলেটর • সর্বস্বত্ব সংরক্ষিত'
            : 'PriCal Bilingual Scientific Calculator • All Rights Reserved 2026'}
        </span>
      </footer>
    </div>
  );
}
