import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const EMICalculator: React.FC = () => {
    const [principal, setPrincipal] = useState('100000');
    const [rate, setRate] = useState('8.5');
    const [tenure, setTenure] = useState('5'); // in years

    const calculatorInfo = CALCULATORS[CalculatorId.EMI];

    const calculateEMI = (setResult: (result: string, calculation: string) => void) => {
        const p = parseFloat(principal);
        const r = parseFloat(rate) / 12 / 100; // monthly rate
        const n = parseFloat(tenure) * 12; // months

        if (p > 0 && r > 0 && n > 0) {
            const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const totalPayable = emi * n;
            const totalInterest = totalPayable - p;
            
            const resultString = `EMI: ${emi.toFixed(2)}/month | Total Interest: ${totalInterest.toFixed(2)}`;
            const calcStr = `Loan: ${p}, Rate: ${rate}%, Tenure: ${tenure} years`;
            setResult(resultString, calcStr);
        }
    };

    const Input = ({label, value, onChange, unit}: {label:string, value:string, onChange:(e:React.ChangeEvent<HTMLInputElement>) => void, unit:string}) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
            <div className="relative mt-1">
                <input type="number" value={value} onChange={onChange} className="w-full p-2 pr-12 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition" />
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 dark:text-slate-400">{unit}</span>
            </div>
        </div>
    );
    
    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <Input label="Loan Amount" value={principal} onChange={e => setPrincipal(e.target.value)} unit="₹" />
                    <Input label="Annual Interest Rate" value={rate} onChange={e => setRate(e.target.value)} unit="%" />
                    <Input label="Loan Tenure" value={tenure} onChange={e => setTenure(e.target.value)} unit="Years" />
                    <button onClick={() => calculateEMI(setResult)} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95">
                        Calculate EMI
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default EMICalculator;