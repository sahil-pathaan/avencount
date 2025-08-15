
import React, { useState } from 'react';
import useCalculationHistory from '../../hooks/useCalculationHistory';
import { ClipboardIcon, ClipboardCheckIcon, TrashIcon } from '../icons';

interface CalculatorWrapperProps {
  title: string;
  description: string;
  children: (setResult: (result: string, calculation: string) => void) => React.ReactNode;
  calculatorKey: string;
}

const CalculatorWrapper: React.FC<CalculatorWrapperProps> = ({ title, description, children, calculatorKey }) => {
  const [result, setResultState] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const { history, addHistoryItem, clearHistory } = useCalculationHistory(`calc-history-${calculatorKey}`);

  const handleSetResult = (newResult: string, calculation: string) => {
    setResultState(newResult);
    if(newResult && calculation) {
      addHistoryItem({ calculation, result: newResult });
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2 text-sky-700 dark:text-sky-400">{title}</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">{description}</p>
        
        <div>{children(handleSetResult)}</div>

        {result !== null && (
          <div className="mt-8 animated animate-fade-in">
            <h2 className="text-lg font-semibold mb-2">Result</h2>
            <div className="relative bg-gray-100 dark:bg-slate-700 p-4 rounded-lg text-2xl font-mono text-sky-800 dark:text-sky-300">
              {result}
              <button onClick={handleCopy} className="absolute top-2 right-2 p-2 text-slate-500 hover:text-sky-600 dark:hover:text-sky-400 rounded-md transition-colors">
                {isCopied ? <ClipboardCheckIcon className="h-6 w-6 text-green-500" /> : <ClipboardIcon className="h-6 w-6" />}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">History</h2>
            {history.length > 0 && (
                <button onClick={clearHistory} className="text-sm text-slate-500 hover:text-red-500 flex items-center gap-1 transition-colors">
                    <TrashIcon className="h-4 w-4"/>
                    Clear
                </button>
            )}
        </div>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-slate-400 dark:text-slate-500 italic text-center mt-4">No history yet.</p>
          ) : (
            history.map((item) => (
              <div key={item.id} className="bg-gray-50 dark:bg-slate-700/50 p-3 rounded-md text-sm animated animate-fade-in">
                <p className="text-slate-500 dark:text-slate-400 truncate">{item.calculation}</p>
                <p className="font-semibold text-slate-700 dark:text-slate-200">{item.result}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CalculatorWrapper;