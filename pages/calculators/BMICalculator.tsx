
import React, { useState, useMemo } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const BMICalculator: React.FC = () => {
    const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [heightIn, setHeightIn] = useState(''); // For imperial inches

    const calculatorInfo = CALCULATORS[CalculatorId.BMI];

    const calculateBMI = (setResult: (result: string, calculation: string) => void) => {
        const h = parseFloat(height);
        const w = parseFloat(weight);

        if (units === 'metric' && h > 0 && w > 0) {
            const bmi = w / ((h / 100) ** 2);
            const calcStr = `Weight: ${w} kg, Height: ${h} cm`;
            setResult(bmi.toFixed(2), calcStr);
        } else if (units === 'imperial' && h > 0 && w > 0) {
            const hInches = (h * 12) + parseFloat(heightIn || '0');
            const bmi = (w / (hInches ** 2)) * 703;
            const calcStr = `Weight: ${w} lbs, Height: ${h}'${heightIn || 0}"`;
            setResult(bmi.toFixed(2), calcStr);
        }
    };
    
    const BmiInput = ({label, value, onChange, placeholder, unit} : {label:string, value:string, onChange: (e: React.ChangeEvent<HTMLInputElement>)=>void, placeholder: string, unit:string}) => (
        <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
            <div className="relative mt-1">
                <input
                    type="number"
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full p-2 pr-12 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition"
                />
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 dark:text-slate-400">{unit}</span>
            </div>
        </div>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Units</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                             <button onClick={() => setUnits('metric')} className={`flex-1 px-4 py-2 rounded-l-md ${units === 'metric' ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Metric</button>
                             <button onClick={() => setUnits('imperial')} className={`flex-1 px-4 py-2 rounded-r-md ${units === 'imperial' ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Imperial</button>
                        </div>
                    </div>
                    
                    {units === 'metric' ? (
                        <>
                           <BmiInput label="Height" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g., 175" unit="cm" />
                           <BmiInput label="Weight" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g., 70" unit="kg" />
                        </>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 gap-2">
                                <BmiInput label="Height" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g., 5" unit="ft" />
                                <BmiInput label=" " value={heightIn} onChange={e => setHeightIn(e.target.value)} placeholder="e.g., 9" unit="in" />
                            </div>
                            <BmiInput label="Weight" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g., 150" unit="lbs" />
                        </>
                    )}

                    <button
                        onClick={() => calculateBMI(setResult)}
                        className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 disabled:bg-slate-400 transition-all active:scale-95"
                    >
                        Calculate BMI
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default BMICalculator;