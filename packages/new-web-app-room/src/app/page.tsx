'use client';

import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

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
      'flex items-center justify-center rounded-2xl text-lg font-medium transition-all active:scale-95 border border-white/5 shadow-sm backdrop-blur-sm';

    const variantClasses: Record<string, string> = {
      default:
        'bg-white/5 hover:bg-white/10 text-white shadow-[0_10px_25px_rgba(0,0,0,0.4)]',
      operation:
        operation === children
          ? 'bg-amber-400 text-black shadow-[0_10px_30px_rgba(251,191,36,0.6)]'
          : 'bg-gradient-to-br from-amber-400 to-orange-500 text-black hover:from-amber-300 hover:to-orange-400 shadow-[0_10px_30px_rgba(248,180,52,0.7)]',
      equals:
        'bg-gradient-to-br from-emerald-400 to-cyan-500 text-black hover:from-emerald-300 hover:to-cyan-400 shadow-[0_10px_30px_rgba(34,197,94,0.6)]',
      clear:
        'bg-white/10 hover:bg-white/20 text-amber-300 shadow-[0_10px_20px_rgba(0,0,0,0.5)]',
      ghost:
        'bg-transparent hover:bg-white/5 text-white/70 shadow-none border-white/10',
    };

    return (
      <button
        onClick={onClick}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      >
        <span className="drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]">{children}</span>
      </button>
    );
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex items-center justify-center px-4 py-8 overflow-hidden">
      {/* Background aurora and particles */}
      <div className="pointer-events-none absolute inset-0 bg-aurora-layer-1" />
      <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-80 bg-aurora-layer-2" />
      <div className="pointer-events-none absolute inset-0 mix-blend-soft-light bg-aurora-layer-3" />
      <div className="pointer-events-none absolute inset-0 bg-particles" />

      {/* Subtle vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />

      {/* Calculator card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex items-center justify-between gap-4 px-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/70 border border-white/10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Calculator • Live</span>
          </div>
          <div className="text-right text-xs text-white/50 leading-tight">
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              Test App
            </div>
            <div className="font-semibold text-white/80">Neon Glass UI</div>
          </div>
        </div>

        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-black/60 p-5 shadow-[0_25px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[1px] rounded-3xl bg-[radial-gradient(circle_at_top,rgba(248,250,252,0.2),transparent_55%)]" />

          {/* Inner content */}
          <div className="relative z-10 flex flex-col gap-4">
            {/* Display */}
            <div className="rounded-2xl bg-black/60 px-4 py-5 border border-white/10 shadow-[inset_0_0_40px_rgba(0,0,0,0.9)] flex flex-col items-end gap-1 min-h-[92px]">
              <span className="text-xs uppercase tracking-[0.3em] text-white/30">
                Result
              </span>
              <div className="w-full overflow-hidden text-ellipsis text-right font-light text-5xl tabular-nums tracking-tight">
                {display}
              </div>
            </div>

            {/* Mode row */}
            <div className="flex items-center justify-between text-[11px] text-white/50 px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                <span>Standard</span>
              </div>
              <div className="flex items-center gap-1 text-white/40">
                <span className="h-4 w-4 rounded-full border border-white/15 flex items-center justify-center text-[9px]">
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

