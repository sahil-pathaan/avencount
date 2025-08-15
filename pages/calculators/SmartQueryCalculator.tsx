
import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { solveWithGemini, SmartQueryResponse } from '../../services/geminiService';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const SmartQueryCalculator: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [geminiResponse, setGeminiResponse] = useState<SmartQueryResponse | null>(null);

  const calculatorInfo = CALCULATORS[CalculatorId.SmartQuery];

  const handleSubmit = async (setResult: (result: string, calculation: string) => void) => {
    if (!query) return;

    setIsLoading(true);
    setError(null);
    setGeminiResponse(null);

    const response = await solveWithGemini(query);

    setIsLoading(false);

    if (response.answer === 'Error') {
      setError(response.steps);
    } else {
      setGeminiResponse(response);
      setResult(response.answer, query);
    }
  };

  return (
    <CalculatorWrapper
      title={calculatorInfo.name}
      description={calculatorInfo.description}
      calculatorKey={calculatorInfo.id}
    >
      {(setResult) => (
        <div>
          <div className="space-y-4">
            <label htmlFor="query" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Enter your math problem in plain English:
            </label>
            <textarea
              id="query"
              rows={3}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., What is 25% of 150 plus the square root of 81?"
              className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition"
            />
            <button
              onClick={() => handleSubmit(setResult)}
              disabled={isLoading}
              className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Calculating...
                </>
              ) : (
                'Calculate with AI'
              )}
            </button>
          </div>
          {error && (
            <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-300 rounded-md">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
          {geminiResponse && (
             <div className="mt-8">
                <h2 className="text-lg font-semibold mb-2">Explanation</h2>
                <div className="bg-gray-100 dark:bg-slate-700 p-4 rounded-lg prose dark:prose-invert max-w-none">
                  <p>{geminiResponse.steps}</p>
                </div>
              </div>
          )}
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default SmartQueryCalculator;