'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Header } from './header';

export default function Calculator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(0);
  const [operation, setOperation] = useState<string | null>(null);

  const handleNumberClick = (num: string) => {
    setInput(input + num);
  };

  const handleOperation = (op: string) => {
    if (input === '') return;

    const currentValue = parseFloat(input);

    if (operation && input) {
      const prevValue = result;
      const newResult = performCalculation(prevValue, currentValue, operation);
      setResult(newResult);
      setInput('');
    } else {
      setResult(currentValue);
      setInput('');
    }

    setOperation(op);
  };

  const performCalculation = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        if (current === 0) {
          alert('Cannot divide by zero');
          return prev;
        }
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (input === '' || operation === null) return;

    const currentValue = parseFloat(input);
    const finalResult = performCalculation(result, currentValue, operation);

    setResult(finalResult);
    setInput(finalResult.toString());
    setOperation(null);
  };

  const handleResetInput = () => {
    setInput('');
  };

  const handleResetResult = () => {
    setInput('');
    setResult(0);
    setOperation(null);
  };

  const handleDecimal = () => {
    if (!input.includes('.')) {
      setInput(input === '' ? '0.' : input + '.');
    }
  };

  const displayValue = input || result.toString();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4 pt-20">
        <div className="w-full max-w-sm">
          {/* Calculator Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 space-y-6">
            {/* Result Display */}
            <div className="space-y-2">
              <label htmlFor="result" className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Result
              </label>
              <div
                id="result"
                className="w-full bg-slate-100 dark:bg-slate-900 rounded-lg p-4 text-right text-3xl font-bold text-slate-900 dark:text-slate-50 break-words"
                role="status"
                aria-live="polite"
              >
                {result}
              </div>
            </div>

            {/* Input Display */}
            <div className="space-y-2">
              <label htmlFor="input" className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Input
              </label>
              <input
                id="input"
                type="text"
                value={displayValue}
                readOnly
                className="w-full bg-slate-50 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 rounded-lg p-4 text-right text-2xl font-semibold text-slate-900 dark:text-slate-50 outline-none"
                aria-label="Calculator input display"
              />
            </div>

            {/* Calculator Buttons */}
            <div className="space-y-3">
              {/* Number Pad */}
              <div className="grid grid-cols-3 gap-2">
                {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleNumberClick(num)}
                    className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-50 font-bold py-4 px-3 rounded-lg transition-colors"
                    aria-label={`Number ${num}`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              {/* Zero and Decimal */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleNumberClick('0')}
                  className="col-span-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-50 font-bold py-4 px-3 rounded-lg transition-colors"
                  aria-label="Number 0"
                >
                  0
                </button>
                <button
                  onClick={handleDecimal}
                  className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-900 dark:text-slate-50 font-bold py-4 px-3 rounded-lg transition-colors"
                  aria-label="Decimal point"
                >
                  .
                </button>
              </div>

              {/* Operations and Special Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleOperation('+')}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-3 rounded-lg transition-colors"
                  aria-label="Add"
                >
                  +
                </button>
                <button
                  onClick={() => handleOperation('-')}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-3 rounded-lg transition-colors"
                  aria-label="Subtract"
                >
                  −
                </button>
                <button
                  onClick={() => handleOperation('×')}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-3 rounded-lg transition-colors"
                  aria-label="Multiply"
                >
                  ×
                </button>
                <button
                  onClick={() => handleOperation('÷')}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-3 rounded-lg transition-colors"
                  aria-label="Divide"
                >
                  ÷
                </button>
              </div>

              {/* Equals Button */}
              <button
                onClick={handleEquals}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-3 rounded-lg transition-colors text-lg"
                aria-label="Equals"
              >
                =
              </button>

              {/* Reset Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleResetInput}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                  aria-label="Reset input"
                >
                  <RotateCcw size={16} />
                  <span>Clear</span>
                </button>
                <button
                  onClick={handleResetResult}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                  aria-label="Reset result"
                >
                  <RotateCcw size={16} />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Help Text */}
            <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
              <p>Clear: Clears input field</p>
              <p>Reset: Clears everything</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
