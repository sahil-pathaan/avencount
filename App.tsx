import React from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import SmartQueryCalculator from './pages/calculators/SmartQueryCalculator';
import BasicCalculator from './pages/calculators/BasicCalculator';
import BMICalculator from './pages/calculators/BMICalculator';
import AgeCalculator from './pages/calculators/AgeCalculator';
import ScientificCalculator from './pages/calculators/ScientificCalculator';
import UnitConverter from './pages/calculators/UnitConverter';
import CurrencyConverter from './pages/calculators/CurrencyConverter';
import EMICalculator from './pages/calculators/EMICalculator';
import GSTCalculator from './pages/calculators/GSTCalculator';
import ProfitMarginCalculator from './pages/calculators/ProfitMarginCalculator';
import CalorieNeedsCalculator from './pages/calculators/CalorieNeedsCalculator';
import DaysBetweenDatesCalculator from './pages/calculators/DaysBetweenDatesCalculator';
import { CALCULATORS } from './constants';
import { CalculatorId } from './types';

const AppLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow container mx-auto px-4 py-8">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path={CALCULATORS[CalculatorId.SmartQuery].path} element={<SmartQueryCalculator />} />
            <Route path={CALCULATORS[CalculatorId.Basic].path} element={<BasicCalculator />} />
            <Route path={CALCULATORS[CalculatorId.BMI].path} element={<BMICalculator />} />
            <Route path={CALCULATORS[CalculatorId.Age].path} element={<AgeCalculator />} />
            <Route path={CALCULATORS[CalculatorId.Scientific].path} element={<ScientificCalculator />} />
            <Route path={CALCULATORS[CalculatorId.UnitConverter].path} element={<UnitConverter />} />
            <Route path={CALCULATORS[CalculatorId.CurrencyConverter].path} element={<CurrencyConverter />} />
            <Route path={CALCULATORS[CalculatorId.EMI].path} element={<EMICalculator />} />
            <Route path={CALCULATORS[CalculatorId.GST].path} element={<GSTCalculator />} />
            <Route path={CALCULATORS[CalculatorId.ProfitMargin].path} element={<ProfitMarginCalculator />} />
            <Route path={CALCULATORS[CalculatorId.CalorieNeeds].path} element={<CalorieNeedsCalculator />} />
            <Route path={CALCULATORS[CalculatorId.DaysBetweenDates].path} element={<DaysBetweenDatesCalculator />} />
          </Route>
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;
