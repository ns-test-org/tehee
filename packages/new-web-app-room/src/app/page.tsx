'use client';

import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const performCalculation = (firstValue: number, secondValue: number, op: string) => {
    switch (op) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return secondValue === 0 ? NaN : firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const handleOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const newValue = performCalculation(previousValue, inputValue, operation);
      setDisplay(Number.isNaN(newValue) ? 'Error' : String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = performCalculation(previousValue, inputValue, operation);
      setDisplay(Number.isNaN(newValue) ? 'Error' : String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const handlePercentage = () => {
    const value = parseFloat(display);
    if (!Number.isNaN(value)) {
      setDisplay(String(value / 100));
      setWaitingForOperand(true);
    }
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    if (!Number.isNaN(value)) {
      setDisplay(String(value * -1));
    }
  };

  const Button = ({
    children,
    onClick,
    className = '',
    variant = 'default',
  }: {
    children: React.ReactNode;
    onClick: () => void;
    className?: string;
    variant?: 'default' | 'operation' | 'equals' | 'clear' | 'ghost';
  }) => {
    const baseClasses =
      'flex items-center justify-center rounded-2xl text-lg font-medium transition-all active:scale-95 border shadow-sm backdrop-blur-sm';

    const darkVariantClasses: Record<string, string> = {
      default:
        'bg-white/5 hover:bg-white/10 text-white shadow-[0_10px_25px_rgba(0,0,0,0.4)] border-white/5',
      operation:
        operation === children
          ? 'bg-amber-400 text-black shadow-[0_10px_30px_rgba(251,191,36,0.6)] border-amber-500'
          : 'bg-gradient-to-br from-amber-400 to-orange-500 text-black hover:from-amber-300 hover:to-orange-400 shadow-[0_10px_30px_rgba(248,180,52,0.7)] border-orange-600',
      equals:
        'bg-gradient-to-br from-emerald-400 to-cyan-500 text-black hover:from-emerald-300 hover:to-cyan-400 shadow-[0_10px_30px_rgba(34,197,94,0.6)] border-cyan-600',
      clear:
        'bg-white/10 hover:bg-white/20 text-amber-300 shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-white/10',
      ghost:
        'bg-transparent hover:bg-white/5 text-white/70 shadow-none border-white/10',
    };

    const lightVariantClasses: Record<string, string> = {
      default:
        'bg-white hover:bg-gray-50 text-gray-900 shadow-md border-gray-200',
      operation:
        operation === children
          ? 'bg-indigo-500 text-white shadow-lg border-indigo-600'
          : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white hover:from-indigo-400 hover:to-purple-500 shadow-lg border-purple-700',
      equals:
        'bg-gradient-to-br from-emerald-500 to-teal-600 text-white hover:from-emerald-400 hover:to-teal-500 shadow-lg border-teal-700',
      clear:
        'bg-red-50 hover:bg-red-100 text-red-600 shadow-md border-red-200',
      ghost:
        'bg-gray-50 hover:bg-gray-100 text-gray-600 shadow-sm border-gray-200',
    };

    const variantClasses = isDarkMode ? darkVariantClasses : lightVariantClasses;

    return (
      <button
        onClick={onClick}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      >
        <span className={isDarkMode ? 'drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]' : ''}>{children}</span>
      </button>
    );
  };

  return (
    <div className={`relative min-h-screen flex items-center justify-center px-4 py-8 overflow-hidden transition-colors duration-500 ${
      isDarkMode ? 'bg-black text-white' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900'
    }`}>
      {/* Background aurora and particles - only in dark mode */}
      {isDarkMode && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-aurora-layer-1" />
          <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-80 bg-aurora-layer-2" />
          <div className="pointer-events-none absolute inset-0 mix-blend-soft-light bg-aurora-layer-3" />
          <div className="pointer-events-none absolute inset-0 bg-particles" />
          {/* Subtle vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />
        </>
      )}
      
      {/* Light mode background pattern */}
      {!isDarkMode && (
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.15),transparent_50%)]" />
        </div>
      )}

      {/* Calculator card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex items-center justify-between gap-4 px-1">
          <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium border backdrop-blur-md shadow-lg ${
            isDarkMode 
              ? 'bg-white/5 text-white/70 border-white/10' 
              : 'bg-white/80 text-gray-700 border-gray-200'
          }`}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Calculator • Live</span>
          </div>
          
          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border backdrop-blur-md shadow-lg transition-all hover:scale-105 active:scale-95 ${
              isDarkMode 
                ? 'bg-white/10 text-white/90 border-white/20 hover:bg-white/15' 
                : 'bg-white/90 text-gray-700 border-gray-300 hover:bg-white'
            }`}
          >
            {isDarkMode ? (
              <>
                <span className="text-base">☀️</span>
                <span>Light</span>
              </>
            ) : (
              <>
                <span className="text-base">🌙</span>
                <span>Dark</span>
              </>
            )}
          </button>
        </div>

        <div className={`relative rounded-3xl border p-5 backdrop-blur-2xl transition-all duration-500 ${
          isDarkMode 
            ? 'border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-black/60 shadow-[0_25px_80px_rgba(0,0,0,0.85)]' 
            : 'border-gray-200 bg-white/70 shadow-[0_25px_80px_rgba(99,102,241,0.15)]'
        }`}>
          {/* Glow ring */}
          <div className={`pointer-events-none absolute -inset-[1px] rounded-3xl ${
            isDarkMode 
              ? 'bg-[radial-gradient(circle_at_top,rgba(248,250,252,0.2),transparent_55%)]' 
              : 'bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.1),transparent_55%)]'
          }`} />

          {/* Inner content */}
          <div className="relative z-10 flex flex-col gap-4">
            {/* Display */}
            <div className={`rounded-2xl px-4 py-5 border flex flex-col items-end gap-1 min-h-[92px] transition-all duration-500 ${
              isDarkMode 
                ? 'bg-black/60 border-white/10 shadow-[inset_0_0_40px_rgba(0,0,0,0.9)]' 
                : 'bg-gradient-to-br from-indigo-50 to-purple-50 border-gray-200 shadow-[inset_0_2px_20px_rgba(99,102,241,0.1)]'
            }`}>
              <span className={`text-xs uppercase tracking-[0.3em] ${
                isDarkMode ? 'text-white/30' : 'text-gray-400'
              }`}>
                Result
              </span>
              <div className={`w-full overflow-hidden text-ellipsis text-right font-light text-5xl tabular-nums tracking-tight ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {display}
              </div>
            </div>

            {/* Mode row */}
            <div className={`flex items-center justify-between text-[11px] px-1 ${
              isDarkMode ? 'text-white/50' : 'text-gray-500'
            }`}>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                <span>Standard</span>
              </div>
              <div className={`flex items-center gap-1 ${
                isDarkMode ? 'text-white/40' : 'text-gray-400'
              }`}>
                <span className={`h-4 w-4 rounded-full border flex items-center justify-center text-[9px] ${
                  isDarkMode ? 'border-white/15' : 'border-gray-300'
                }`}>
                  ?
                </span>
                <span>Tap buttons to calculate</span>
              </div>
            </div>

            {/* Buttons Grid */}
            <div className="grid grid-cols-4 gap-2.5 mt-1">
              {/* Row 1 */}
              <Button onClick={handleClear} variant="clear">
                AC
              </Button>
              <Button onClick={handleToggleSign} variant="ghost">
                ±
              </Button>
              <Button onClick={handlePercentage} variant="ghost">
                %
              </Button>
              <Button onClick={() => handleOperation('÷')} variant="operation">
                ÷
              </Button>

              {/* Row 2 */}
              <Button onClick={() => handleNumber('7')}>7</Button>
              <Button onClick={() => handleNumber('8')}>8</Button>
              <Button onClick={() => handleNumber('9')}>9</Button>
              <Button onClick={() => handleOperation('×')} variant="operation">
                ×
              </Button>

              {/* Row 3 */}
              <Button onClick={() => handleNumber('4')}>4</Button>
              <Button onClick={() => handleNumber('5')}>5</Button>
              <Button onClick={() => handleNumber('6')}>6</Button>
              <Button onClick={() => handleOperation('-')} variant="operation">
                −
              </Button>

              {/* Row 4 */}
              <Button onClick={() => handleNumber('1')}>1</Button>
              <Button onClick={() => handleNumber('2')}>2</Button>
              <Button onClick={() => handleNumber('3')}>3</Button>
              <Button onClick={() => handleOperation('+')} variant="operation">
                +
              </Button>

              {/* Row 5 */}
              <Button
                onClick={() => handleNumber('0')}
                className="col-span-2 justify-start pl-6"
              >
                0
              </Button>
              <Button onClick={handleDecimal}>.</Button>
              <Button onClick={handleEquals} variant="equals">
                =
              </Button>
            </div>
          </div>
        </div>

        {/* Subtext */}
        <div className="mt-4 flex items-center justify-between text-[11px] text-white/40 px-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded-full bg-black/40 px-2 border border-white/10 backdrop-blur">
              <span className="mr-1 h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
              Test calculator UI
            </span>
          </div>
          <span>Supports + − × ÷, %, ±, and decimals</span>
        </div>
      </div>
    </div>
  );
}








