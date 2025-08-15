import React, { useState, useEffect } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

type Category = 'length' | 'weight' | 'temperature';

const CONVERSION_FACTORS = {
    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        mile: 1609.34,
        foot: 0.3048,
        inch: 0.0254,
    },
    weight: {
        kilogram: 1,
        gram: 0.001,
        pound: 0.453592,
        ounce: 0.0283495,
    },
    temperature: {
        celsius: (c: number) => c,
        fahrenheit: (f: number) => (f - 32) * 5/9,
        kelvin: (k: number) => k - 273.15,
    }
};

const CONVERSION_UNITS = {
    length: ['meter', 'kilometer', 'centimeter', 'mile', 'foot', 'inch'],
    weight: ['kilogram', 'gram', 'pound', 'ounce'],
    temperature: ['celsius', 'fahrenheit', 'kelvin'],
};

const UnitConverter: React.FC = () => {
    const [category, setCategory] = useState<Category>('length');
    const [fromUnit, setFromUnit] = useState<string>('meter');
    const [toUnit, setToUnit] = useState<string>('kilometer');
    const [inputValue, setInputValue] = useState('1');

    const calculatorInfo = CALCULATORS[CalculatorId.UnitConverter];

    const convert = (setResult: (result: string, calculation: string) => void) => {
        const inputNum = parseFloat(inputValue);
        if (isNaN(inputNum)) return;
        
        let resultValue: number;
        if (category === 'temperature') {
            const toCelsius = CONVERSION_FACTORS.temperature[fromUnit as keyof typeof CONVERSION_FACTORS.temperature](inputNum);
            const tempConversions = {
                celsius: (c: number) => c,
                fahrenheit: (c: number) => (c * 9/5) + 32,
                kelvin: (c: number) => c + 273.15,
            };
            resultValue = tempConversions[toUnit as keyof typeof tempConversions](toCelsius);
        } else {
            const factors = CONVERSION_FACTORS[category];
            const baseValue = inputNum * factors[fromUnit as keyof typeof factors];
            resultValue = baseValue / factors[toUnit as keyof typeof factors];
        }

        const calcStr = `${inputValue} ${fromUnit} → ${toUnit}`;
        setResult(resultValue.toFixed(4), calcStr);
    };

    useEffect(() => {
        const units = CONVERSION_UNITS[category];
        setFromUnit(units[0]);
        setToUnit(units[1]);
    }, [category]);
    
    const Select = ({label, value, onChange, options}: {label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: string[]}) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">{label}</label>
            <select value={value} onChange={onChange} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition">
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        </div>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <Select label="Category" value={category} onChange={e => setCategory(e.target.value as Category)} options={Object.keys(CONVERSION_UNITS)} />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div className="md:col-span-1">
                             <Select label="From" value={fromUnit} onChange={e => setFromUnit(e.target.value)} options={CONVERSION_UNITS[category]} />
                        </div>
                        <div className="md:col-span-1">
                             <Select label="To" value={toUnit} onChange={e => setToUnit(e.target.value)} options={CONVERSION_UNITS[category]} />
                        </div>
                        <div className="md:col-span-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Value</label>
                            <input type="number" value={inputValue} onChange={e => setInputValue(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition" />
                        </div>
                    </div>
                     <button
                        onClick={() => convert(setResult)}
                        className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95"
                    >
                        Convert
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default UnitConverter;