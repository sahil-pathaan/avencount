import React, { useState } from 'react';
import CalculatorWrapper from '../../components/ui/CalculatorWrapper';
import { CALCULATORS } from '../../constants';
import { CalculatorId } from '../../types';

const ScientificCalculator: React.FC = () => {
    const [display, setDisplay] = useState('0');
    const [currentValue, setCurrentValue] = useState<string | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForOperand, setWaitingForOperand] = useState(true);

    const calculatorInfo = CALCULATORS[CalculatorId.Scientific];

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

    const calculate = (op: string, prev: number, next: number): number => {
        switch (op) {
            case '+': return prev + next;
            case '-': return prev - next;
            case '*': return prev * next;
            case '/': return prev / next;
            case 'xʸ': return Math.pow(prev, next);
            default: return next;
        }
    };

    const handleOperatorClick = (nextOperator: string) => {
        const inputValue = parseFloat(display);
        if (currentValue === null) {
            setCurrentValue(String(inputValue));
        } else if (operator) {
            const result = calculate(operator, parseFloat(currentValue), inputValue);
            setDisplay(String(result));
            setCurrentValue(String(result));
        }
        setWaitingForOperand(true);
        setOperator(nextOperator);
    };

    const handleUnaryOperator = (op: string, setResult: (result: string, calculation: string) => void) => {
        const value = parseFloat(display);
        let result: number;
        let calcStr = '';

        switch(op) {
            case '√':
                result = Math.sqrt(value);
                calcStr = `√(${value})`;
                break;
            case 'x²':
                result = Math.pow(value, 2);
                calcStr = `(${value})²`;
                break;
            case 'sin':
                result = Math.sin(value * Math.PI / 180); // degrees to radians
                calcStr = `sin(${value}°)`;
                break;
            case 'cos':
                result = Math.cos(value * Math.PI / 180); // degrees to radians
                calcStr = `cos(${value}°)`;
                break;
            case 'tan':
                result = Math.tan(value * Math.PI / 180); // degrees to radians
                calcStr = `tan(${value}°)`;
                break;
            case 'log':
                result = Math.log10(value);
                calcStr = `log(${value})`;
                break;
            default:
                return;
        }
        
        const resultStr = String(result);
        setDisplay(resultStr);
        setResult(resultStr, calcStr);
        setWaitingForOperand(true);
    };

    const handleEqualsClick = (setResult: (result: string, calculation: string) => void) => {
        if (operator && !waitingForOperand) {
            const calculationStr = `${currentValue} ${operator === 'xʸ' ? '^' : operator} ${display}`;
            const result = calculate(operator, parseFloat(currentValue!), parseFloat(display));
            const resultStr = String(result);
            setDisplay(resultStr);
            setResult(resultStr, calculationStr);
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
    
    const CalcButton = ({ onClick, children, className = '' } : { onClick?: () => void, children: React.ReactNode, className?: string}) => (
        <button onClick={onClick} className={`font-semibold py-3 rounded-lg transition-all duration-150 active:scale-95 text-lg ${className}`}>
            {children}
        </button>
    );

    return (
        <CalculatorWrapper title={calculatorInfo.name} description={calculatorInfo.description} calculatorKey={calculatorInfo.id}>
            {(setResult) => (
                <div className="max-w-sm mx-auto space-y-2">
                    <div className="bg-gray-100 dark:bg-slate-900 text-right p-4 rounded-lg text-4xl font-mono break-all">
                        {display}
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                        <CalcButton onClick={() => handleUnaryOperator('sin', setResult)} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">sin</CalcButton>
                        <CalcButton onClick={() => handleUnaryOperator('cos', setResult)} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">cos</CalcButton>
                        <CalcButton onClick={() => handleUnaryOperator('tan', setResult)} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">tan</CalcButton>
                        <CalcButton onClick={() => handleUnaryOperator('log', setResult)} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">log</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('xʸ')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">xʸ</CalcButton>

                        <CalcButton onClick={() => handleUnaryOperator('√', setResult)} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">√</CalcButton>
                        <CalcButton onClick={() => handleUnaryOperator('x²', setResult)} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">x²</CalcButton>
                        <CalcButton onClick={handleClearClick} className="bg-rose-500 dark:bg-rose-600 text-white hover:bg-rose-600 dark:hover:bg-rose-700">C</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('/')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700">÷</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('*')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700">×</CalcButton>
                        
                        <CalcButton onClick={() => handleDigitClick('7')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">7</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('8')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">8</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('9')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">9</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('-')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700 col-span-2">−</CalcButton>
                        
                        <CalcButton onClick={() => handleDigitClick('4')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">4</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('5')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">5</CalcButton>
                        <CalcButton onClick={() => handleDigitClick('6')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">6</CalcButton>
                        <CalcButton onClick={() => handleOperatorClick('+')} className="bg-sky-500 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-700 col-span-2">+</CalcButton>

                        <div className="col-span-3 grid grid-cols-3 gap-2">
                            <CalcButton onClick={() => handleDigitClick('1')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">1</CalcButton>
                            <CalcButton onClick={() => handleDigitClick('2')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">2</CalcButton>
                            <CalcButton onClick={() => handleDigitClick('3')} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">3</CalcButton>
                            <CalcButton onClick={() => handleDigitClick('0')} className="col-span-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">0</CalcButton>
                            <CalcButton onClick={handleDecimalClick} className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">.</CalcButton>
                        </div>
                        <CalcButton onClick={() => handleEqualsClick(setResult)} className="col-span-2 bg-emerald-500 dark:bg-emerald-600 text-white hover:bg-emerald-600 dark:hover:bg-emerald-700 text-2xl">=</CalcButton>
                    </div>
                </div>
            )}
        </CalculatorWrapper>
    );
};

export default ScientificCalculator;