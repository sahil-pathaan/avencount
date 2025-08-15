import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const GST_RATES = [5, 12, 18, 28];

const GSTCalculator: React.FC = () => {
    const [amount, setAmount] = useState('1000');
    const [rate, setRate] = useState('18');
    const [type, setType] = useState<'exclusive' | 'inclusive'>('exclusive');

    const calculatorInfo = CALCULATORS[CalculatorId.GST];

    const calculateGST = (setResult: (result: string, calculation: string) => void) => {
        const baseAmount = parseFloat(amount);
        const gstRate = parseFloat(rate) / 100;

        if (isNaN(baseAmount) || isNaN(gstRate)) return;

        let gstAmount: number, finalAmount: number;
        
        if (type === 'exclusive') {
            gstAmount = baseAmount * gstRate;
            finalAmount = baseAmount + gstAmount;
        } else { // inclusive
            finalAmount = baseAmount;
            gstAmount = (baseAmount * gstRate) / (1 + gstRate);
        }
        
        const resultString = `GST: ${gstAmount.toFixed(2)} | Total: ${finalAmount.toFixed(2)}`;
        const calcStr = `Amount: ${amount}, Rate: ${rate}%, Type: ${type}`;
        setResult(resultString, calcStr);
    };

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Amount</label>
                        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">GST Rate (%)</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                            {GST_RATES.map(r => (
                                <button key={r} onClick={() => setRate(String(r))} className={`flex-1 px-4 py-2 first:rounded-l-md last:rounded-r-md ${rate === String(r) ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                                    {r}%
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Calculation Type</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                             <button onClick={() => setType('exclusive')} className={`flex-1 px-4 py-2 rounded-l-md ${type === 'exclusive' ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Exclusive (Add GST)</button>
                             <button onClick={() => setType('inclusive')} className={`flex-1 px-4 py-2 rounded-r-md ${type === 'inclusive' ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Inclusive (Remove GST)</button>
                        </div>
                    </div>
                    <button onClick={() => calculateGST(setResult)} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95">
                        Calculate GST
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default GSTCalculator;