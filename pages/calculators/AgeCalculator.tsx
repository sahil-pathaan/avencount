
import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const AgeCalculator: React.FC = () => {
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState<{ years: number; months: number; days: number } | null>(null);

  const calculatorInfo = CALCULATORS[CalculatorId.Age];

  const calculateAge = (setResult: (result: string, calculation: string) => void) => {
    if (!birthDate) return;
    const today = new Date();
    const birth = new Date(birthDate);

    if (birth > today) {
        setResult("Cannot be born in the future!", `Date: ${birthDate}`);
        setAge(null);
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setAge({ years, months, days });
    const resultString = `${years} years, ${months} months, ${days} days`;
    setResult(resultString, `Born on: ${birth.toLocaleDateString()}`);
  };

  return (
    <CalculatorWrapper
      title={calculatorInfo.name}
      description={calculatorInfo.description}
      calculatorKey={calculatorInfo.id}
    >
      {(setResult) => (
        <div className="space-y-4">
          <div>
            <label htmlFor="birthdate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Your Date of Birth
            </label>
            <input
              type="date"
              id="birthdate"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition"
            />
          </div>
          <button
            onClick={() => calculateAge(setResult)}
            className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95"
          >
            Calculate Age
          </button>
          
          {age && (
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div className="bg-sky-100 dark:bg-sky-900/50 p-4 rounded-lg">
                    <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">{age.years}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Years</p>
                </div>
                 <div className="bg-sky-100 dark:bg-sky-900/50 p-4 rounded-lg">
                    <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">{age.months}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Months</p>
                </div>
                 <div className="bg-sky-100 dark:bg-sky-900/50 p-4 rounded-lg">
                    <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">{age.days}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Days</p>
                </div>
            </div>
          )}
        </div>
      )}
    </CalculatorWrapper>
  );
};

export default AgeCalculator;