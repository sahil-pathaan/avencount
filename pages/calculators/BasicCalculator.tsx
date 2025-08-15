
import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const BasicCalculator: React.FC = () => {
    const [display, setDisplay] = useState('0');
    const [currentValue, setCurrentValue] = useState<string | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForOperand, setWaitingForOperand] = useState(true);

    const calculatorInfo = CALCULATORS[CalculatorId.Basic];

    const handleDigitClick = (digit: string) => {
        if (waitingForOperand) {
            setDisplay(digit);
            setWaitingForOperand(false);
        } else {
            setDisplay(display === '0' ? digit : display + digit);
        }
    };
    
    const handleDecimalClick = () => {
        if (!display.includes('.')) {
            setDisplay(display + '.');
            setWaitingForOperand(false);
        }
    };

    const handleOperatorClick = (nextOperator: string) => {
        const inputValue = parseFloat(display);
        if (currentValue === null) {
            setCurrentValue(inputValue.toString());
        } else if (operator) {
            const result = calculate();
            setDisplay(String(result));
            setCurrentValue(String(result));
        }
        setWaitingForOperand(true);
        setOperator(nextOperator);
    };

    const calculate = () => {
        if (currentValue === null || operator === null) return parseFloat(display);
        const prevValue = parseFloat(currentValue);
        const nextValue = parseFloat(display);
        switch (operator) {
            case '+': return prevValue + nextValue;
            case '-': return prevValue - nextValue;
            case '*': return prevValue * nextValue;
            case '/': return prevValue / nextValue;
            default: return nextValue;
        }
    };

    const handleEqualsClick = (setResult: (result: string, calculation: string) => void) => {
        if (operator && !waitingForOperand) {
            const calculationStr = `${currentValue} ${operator} ${display}`;
            const result = calculate();
            setDisplay(String(result));
            setResult(String(result), calculationStr);
            setCurrentValue(null);
            setOperator(null);
            setWaitingForOperand(true);
        }
    };

    const handleClearClick = () => {
        setDisplay('0');
        setCurrentValue(null);
        setOperator(null);
        setWaitingForOperand(true);
    };
    
    const CalcButton = ({ onClick, children, className = '' } : { onClick: () => void, children: React.ReactNode, className?: string}) => (
        <button onClick={onClick} className={`font-semibold py-4 rounded-lg transition-all duration-150 active:scale-95 text-xl ${className}`}>
            {children}
        </button>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="max-w-xs mx-auto space-y-2">
                    <div className="bg-gray-100 dark:bg-slate-900 text-right p-4 rounded-lg text-4xl font-mono break-all">
                        {display}
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        <CalcButton onClick={handleClearClick} className="col-span-2 bg-rose-500 dark:bg-rose-600 text-white hover:bg-rose-600 dark:hover:bg-rose-700">C</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('/')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700">÷</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('*')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700">×</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('7')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">7</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('8')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">8</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('9')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">9</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('-')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700">−</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('4')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">4</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('5')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">5</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('6')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">6</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('+')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700">+</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('1')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">1</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('2')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">2</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('3')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">3</CalcButton>
                        <CalcButton onClick={() => handleEqualsClick(setResult)} className="row-span-2 bg-emerald-500 dark:bg-emerald-600 text-white hover:bg-emerald-600 dark:hover:bg-emerald-700">=</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('0')} className="col-span-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">0</CalcButton>
                        <CalcButton onClick={handleDecimalClick} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">.</CalcButton>
                    </div>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default BasicCalculator;