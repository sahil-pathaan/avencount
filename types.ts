import React from 'react';

export enum Category {
  AI = 'AI',
  General = 'General',
  Finance = 'Finance',
  Health = 'Health',
  DateTime = 'Date & Time',
  Converters = 'Converters',
}

export enum CalculatorId {
  SmartQuery = 'smart-query',
  Basic = 'basic',
  Scientific = 'scientific',
  UnitConverter = 'unit-converter',
  CurrencyConverter = 'currency-converter',
  EMI = 'emi',
  GST = 'gst',
  ProfitMargin = 'profit-margin',
  BMI = 'bmi',
  CalorieNeeds = 'calorie-needs',
  Age = 'age',
  DaysBetweenDates = 'days-between-dates',
}

export interface CalculatorInfo {
  id: CalculatorId;
  path: string;
  name: string;
  description: string;
  category: Category;
  icon: React.FC<{ className?: string }>;
}

export interface HistoryItem {
    id: string;
    calculation: string;
    result: string;
}
