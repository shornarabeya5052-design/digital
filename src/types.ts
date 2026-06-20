export type LanguageType = 'bn' | 'en';

export type CalculatorMode = 'standard' | 'scientific' | 'converter';

export interface HistoryItem {
  id: string;
  formula: string;
  result: string;
  timestamp: Date;
}

export type UnitType = 'length' | 'weight' | 'temperature' | 'area' | 'data';

export interface Unit {
  value: string;
  labelEn: string;
  labelBn: string;
  factor: number; // relative to base unit, or custom converter fn
}
