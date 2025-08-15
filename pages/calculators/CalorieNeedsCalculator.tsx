import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const ACTIVITY_LEVELS = {
    'Sedentary (little or no exercise)': 1.2,
    'Lightly active (light exercise/sports 1-3 days/week)': 1.375,
    'Moderately active (moderate exercise/sports 3-5 days/week)': 1.55,
    'Very active (hard exercise/sports 6-7 days a week)': 1.725,
    'Extra active (very hard exercise/physical job & exercise)': 1.9,
};

const CalorieNeedsCalculator: React.FC = () => {
    const [age, setAge] = useState('25');
    const [gender, setGender] = useState<'male' | 'female'>('male');
    const [weight, setWeight] = useState('70'); // kg
    const [height, setHeight] = useState('175'); // cm
    const [activity, setActivity] = useState('1.2');

    const calculatorInfo = CALCULATORS[CalculatorId.CalorieNeeds];

    const calculateCalories = (setResult: (result: string, calculation: string) => void) => {
        const ageN = parseInt(age);
        const weightN = parseFloat(weight);
        const heightN = parseFloat(height);
        const activityN = parseFloat(activity);

        if (ageN > 0 && weightN > 0 && heightN > 0) {
            let bmr: number;
            if (gender === 'male') {
                bmr = 10 * weightN + 6.25 * heightN - 5 * ageN + 5;
            } else {
                bmr = 10 * weightN + 6.25 * heightN - 5 * ageN - 161;
            }
            const dailyNeeds = bmr * activityN;
            
            const resultString = `${dailyNeeds.toFixed(0)} kcal/day`;
            const calcStr = `${ageN}yo ${gender}, ${weightN}kg, ${heightN}cm`;
            setResult(resultString, calcStr);
        }
    };
    
    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Age</label>
                            <input type="number" value={age} onChange={e => setAge(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700" />
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Gender</label>
                             <select value={gender} onChange={e => setGender(e.target.value as 'male'|'female')} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700">
                                 <option value="male">Male</option>
                                 <option value="female">Female</option>
                             </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Weight (kg)</label>
                            <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Height (cm)</label>
                            <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700" />
                        </div>
                    </div>
                     <div>
                         <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Activity Level</label>
                         <select value={activity} onChange={e => setActivity(e.target.value)} className="mt-1 w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700">
                             {Object.entries(ACTIVITY_LEVELS).map(([label, value]) => (
                                 <option key={value} value={value}>{label}</option>
                             ))}
                         </select>
                    </div>
                    <button onClick={() => calculateCalories(setResult)} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 transition-all active:scale-95">
                        Calculate
                    </button>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default CalorieNeedsCalculator;