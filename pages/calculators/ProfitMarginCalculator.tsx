import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const ProfitMarginCalculator: React.FC = () => {
    const [cost, setCost] = useState('');
    const [sellingPrice, setSellingPrice] = useState('');

    const calculatorInfo = CALCULATORS[CalculatorId.ProfitMargin];

    const calculateMargin = (setResult: (result: string, calculation: string) => void) => {
        const c = parseFloat(cost);
        const sp = parseFloat(sellingPrice);

        if (c > 0 && sp > 0) {
            const profit = sp - c;
            const margin = (profit / sp) * 100;

            const resultString = `Profit: ${profit.toFixed(2)} | Margin: ${margin.toFixed(2)}%`;
            const calcStr = `Cost: ${c}, Selling Price: ${sp}`;
            setResult(resultString, calcStr);
        }
    };
    
    const Input = ({label, value, onChange}: {label:string, value:string, onChange:(e:React.ChangeEvent<HTMLInputElement>) => void}) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
            <input type="number" value={value} onChange={onChange} placeholder="0.00" className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition" />
        </div>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <Input label="Cost Price" value={cost} onChange={e => setCost(e.target.value)} />
                    <Input label="Selling Price" value={sellingPrice} onChange={e => setSellingPrice(e.target.value)} />
                    <button onClick={() => calculateMargin(setResult)} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95">
                        Calculate Margin
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default ProfitMarginCalculator;