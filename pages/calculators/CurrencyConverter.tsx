import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

// Static rates relative to USD
const RATES: { [key: string]: number } = {
    "USD": 1,
    "EUR": 0.92,
    "JPY": 157.24,
    "GBP": 0.79,
    "AUD": 1.50,
    "CAD": 1.37,
    "CHF": 0.90,
    "CNY": 7.25,
    "INR": 83.54,
};
const CURRENCIES = Object.keys(RATES);

const CurrencyConverter: React.FC = () => {
    const [amount, setAmount] = useState('100');
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    
    const calculatorInfo = CALCULATORS[CalculatorId.CurrencyConverter];
    
    const convert = (setResult: (result: string, calculation: string) => void) => {
        const inputAmount = parseFloat(amount);
        if (isNaN(inputAmount)) return;

        const amountInUSD = inputAmount / RATES[fromCurrency];
        const convertedAmount = amountInUSD * RATES[toCurrency];
        
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: toCurrency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        const calcStr = `${amount} ${fromCurrency} to ${toCurrency}`;
        setResult(formatter.format(convertedAmount), calcStr);
    };

    const SelectCurrency = ({label, value, onChange}: {label:string, value:string, onChange: (e: React.ChangeEvent<HTMLSelectElement>)=>void}) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
            <select value={value} onChange={onChange} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition">
                {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Amount</label>
                            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition"/>
                        </div>
                        <div/>
                        <SelectCurrency label="From" value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} />
                        <SelectCurrency label="To" value={toCurrency} onChange={e => setToCurrency(e.target.value)} />
                    </div>
                    <button onClick={() => convert(setResult)} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95">
                        Convert
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default CurrencyConverter;