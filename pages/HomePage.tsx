import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CALCULATORS, CATEGORIES } from '../constants';
import { CalculatorInfo, Category } from '../types';

const CalculatorCard: React.FC<{ calculator: CalculatorInfo; style: React.CSSProperties }> = ({ calculator, style }) => {
  const Icon = calculator.icon;
  return (
    <Link
      to={calculator.path}
      style={style}
      className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 hover:scale-105 transition-all duration-300 flex flex-col p-6 animated animate-fade-in-up"
    >
      <div className="flex-shrink-0 flex items-center gap-4">
        <div className="bg-sky-100 dark:bg-sky-900/50 p-3 rounded-lg">
          <Icon className="h-6 w-6 text-sky-600 dark:text-sky-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{calculator.name}</h3>
      </div>
      <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm flex-grow">{calculator.description}</p>
    </Link>
  );
};

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCalculators = useMemo(() => {
    const allCalculators = Object.values(CALCULATORS);
    if (!searchQuery) {
      return allCalculators;
    }
    return allCalculators.filter((calc) =>
      calc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);
  
  const calculatorsByCategory = useMemo(() => {
    return filteredCalculators.reduce((acc, calc) => {
      (acc[calc.category] = acc[calc.category] || []).push(calc);
      return acc;
    }, {} as Record<Category, CalculatorInfo[]>);
  }, [filteredCalculators]);


  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animated animate-fade-in-down" style={{ animationDelay: '100ms' }}>
          Welcome to <span className="text-sky-600 dark:text-sky-400">AvenCount</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 animated animate-fade-in-down" style={{ animationDelay: '200ms' }}>
          Your one-stop destination for a wide range of powerful and easy-to-use calculators. Find the tool you need instantly.
        </p>
        <div className="max-w-xl mx-auto animated animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <input
            type="text"
            placeholder="Search for a calculator..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-5 py-3 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow"
          />
        </div>
      </section>

      {/* Calculators Section */}
      <section className="py-12">
        {CATEGORIES.map((category) => (
          calculatorsByCategory[category] && calculatorsByCategory[category].length > 0 && (
            <div key={category} className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-slate-700 dark:text-slate-200">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {calculatorsByCategory[category].map((calc, index) => (
                  <CalculatorCard key={calc.id} calculator={calc} style={{ animationDelay: `${index * 75}ms` }} />
                ))}
              </div>
            </div>
          )
        ))}
        {filteredCalculators.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-400 mt-8">No calculators found for your search.</p>
        )}
      </section>
    </div>
  );
};

export default HomePage;