import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

const DaysBetweenDatesCalculator: React.FC = () => {
    const [startDate, setStartDate] = useState(getTodayString());
    const [endDate, setEndDate] = useState(getTodayString());

    const calculatorInfo = CALCULATORS[CalculatorId.DaysBetweenDates];

    const calculateDays = (setResult: (result: string, calculation: string) => void) => {
        const date1 = new Date(startDate);
        const date2 = new Date(endDate);
        
        if (!isNaN(date1.getTime()) && !isNaN(date2.getTime())) {
            const diffTime = Math.abs(date2.getTime() - date1.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            const resultString = `${diffDays} days`;
            const calcStr = `From ${date1.toLocaleDateString()} to ${date2.toLocaleDateString()}`;
            setResult(resultString, calcStr);
        }
    };
    
    const DateInput = ({label, value, onChange}: {label:string, value: string, onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void}) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
            <input type="date" value={value} onChange={onChange} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition"/>
        </div>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DateInput label="Start Date" value={startDate} onChange={e => setStartDate(e.target.value)} />
                        <DateInput label="End Date" value={endDate} onChange={e => setEndDate(e.target.value)} />
                    </div>
                     <button onClick={() => calculateDays(setResult)} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95">
                        Calculate Difference
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default DaysBetweenDatesCalculator;