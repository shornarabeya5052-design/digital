import { UnitType, Unit } from './types';

// Digit mappings
const EN_TO_BN_MAP: { [key: string]: string } = {
  '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
  '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯',
  '.': '.',
};

const BN_TO_EN_MAP: { [key: string]: string } = {
  '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
  '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9',
};

// Operator display mappings
const MATH_TO_DISPLAY_EN: { [key: string]: string } = {
  '*': '×',
  '/': '÷',
  'sin': 'sin',
  'cos': 'cos',
  'tan': 'tan',
  'log': 'log',
  'ln': 'ln',
  'sqrt': '√',
  'pi': 'π',
};

const MATH_TO_DISPLAY_BN: { [key: string]: string } = {
  '*': '×',
  '/': '÷',
  'sin': 'সাইন',
  'cos': 'কস',
  'tan': 'ট্যান',
  'log': 'লগ',
  'ln': 'এলএন',
  'sqrt': 'বর্গমূল',
  'pi': 'π',
};

export function translateDigits(str: string, toLang: 'bn' | 'en'): string {
  if (!str) return '';
  let result = '';
  const map = toLang === 'bn' ? EN_TO_BN_MAP : BN_TO_EN_MAP;
  
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    result += map[char] !== undefined ? map[char] : char;
  }
  return result;
}

export function formatFormula(expr: string, lang: 'bn' | 'en'): string {
  if (!expr) return '';
  
  // Replace backend math terms with readable math formats
  let formatted = expr
    .replace(/\*/g, ' × ')
    .replace(/\//g, ' ÷ ')
    .replace(/\+/g, ' + ')
    .replace(/-/g, ' - ')
    .replace(/\^/g, ' ^ ');

  if (lang === 'bn') {
    // Translate standard numbers to BN numbers
    formatted = translateDigits(formatted, 'bn');
    // Translate text terms
    formatted = formatted
      .replace(/sin/g, 'সাইন')
      .replace(/cos/g, 'কস')
      .replace(/tan/g, 'ট্যান')
      .replace(/log/g, 'লগ')
      .replace(/ln/g, 'এলএন')
      .replace(/sqrt/g, 'বর্গমূল')
      .replace(/pi/g, 'π');
  }
  
  return formatted.trim().replace(/\s+/g, ' ');
}

// Factorial calculation
export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= Math.min(n, 150); i++) {
    res *= i;
  }
  return n > 150 ? Infinity : res;
}

/**
 * A safe recursive descent parser for mathematical expressions.
 * Fully supports PEDMAS, degrees/radians, and standard scientific formulas.
 */
export class MathParser {
  private pos = 0;
  private tokens: string[] = [];
  private isDegree = false;

  constructor(expression: string, isDegree = false) {
    this.isDegree = isDegree;
    this.tokenize(expression);
  }

  private tokenize(expr: string) {
    // Standardize representation
    let clean = expr
      .replace(/\s+/g, '')
      .replace(/pi/gi, 'p') // single letter representation for constants
      .replace(/e/gi, 'e')
      .replace(/×/g, '*')
      .replace(/÷/g, '/');

    const regex = /([0-9.]+|sin|cos|tan|log|ln|sqrt|[+\-*/%^()!pe])/g;
    this.tokens = clean.match(regex) || [];
  }

  private peek(): string {
    return this.pos < this.tokens.length ? this.tokens[this.pos] : '';
  }

  private consume(expected?: string): string {
    const token = this.peek();
    if (expected && token !== expected) {
      throw new Error(`Expected "${expected}" but got "${token}"`);
    }
    this.pos++;
    return token;
  }

  public parse(): number {
    this.pos = 0;
    if (this.tokens.length === 0) return 0;
    const result = this.parseExpression();
    if (this.pos < this.tokens.length) {
      throw new Error('Unexpected tokens at end of expression');
    }
    return result;
  }

  // Expression = Term (('+' | '-') Term)*
  private parseExpression(): number {
    let value = this.parseTerm();
    while (true) {
      const token = this.peek();
      if (token === '+' || token === '-') {
        this.consume();
        const nextValue = this.parseTerm();
        if (token === '+') value += nextValue;
        else value -= nextValue;
      } else {
        break;
      }
    }
    return value;
  }

  // Term = Factor (('*' | '/' | '%') Factor)*
  private parseTerm(): number {
    let value = this.parseExponent();
    while (true) {
      const token = this.peek();
      if (token === '*' || token === '/' || token === '%') {
        this.consume();
        const nextValue = this.parseExponent();
        if (token === '*') value *= nextValue;
        else if (token === '/') {
          if (nextValue === 0) throw new Error('Division by Zero');
          value /= nextValue;
        } else {
          value = value % nextValue;
        }
      } else {
        break;
      }
    }
    return value;
  }

  // Exponent = Factor ('^' Factor)*
  private parseExponent(): number {
    let value = this.parseFactor();
    while (true) {
      const token = this.peek();
      if (token === '^') {
        this.consume();
        const nextValue = this.parseFactor();
        value = Math.pow(value, nextValue);
      } else {
        break;
      }
    }
    return value;
  }

  // Factor = ('+' | '-')? Primary ('!')?
  private parseFactor(): number {
    const token = this.peek();
    let sign = 1;
    if (token === '+' || token === '-') {
      this.consume();
      if (token === '-') sign = -1;
    }

    let value = this.parsePrimary();
    value = sign * value;

    // Handle factorial postfix
    while (this.peek() === '!') {
      this.consume();
      value = factorial(value);
      if (isNaN(value)) throw new Error('Invalid factorial operand');
    }

    return value;
  }

  // Primary = Number | Constant | '(' Expression ')' | Function '(' Expression ')'
  private parsePrimary(): number {
    const token = this.peek();
    if (!token) throw new Error('Unexpected end of mathematical expression');

    // Is number
    if (/^[0-9.]+$/.test(token)) {
      this.consume();
      const val = parseFloat(token);
      if (isNaN(val)) throw new Error('Invalid number format');
      return val;
    }

    // Is constant
    if (token === 'p') {
      this.consume();
      return Math.PI;
    }
    if (token === 'e') {
      this.consume();
      return Math.E;
    }

    // Is parenthesis
    if (token === '(') {
      this.consume();
      const value = this.parseExpression();
      this.consume(')');
      return value;
    }

    // Is function
    if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt'].includes(token)) {
      this.consume();
      
      // Functions are expected to have parentheses: func(expr)
      const hasBrace = this.peek() === '(';
      if (hasBrace) {
        this.consume('(');
      }
      
      let arg = this.parseExpression();
      
      if (hasBrace) {
        this.consume(')');
      }

      switch (token) {
        case 'sin': {
          const rad = this.isDegree ? (arg * Math.PI) / 180 : arg;
          return Math.sin(rad);
        }
        case 'cos': {
          const rad = this.isDegree ? (arg * Math.PI) / 180 : arg;
          return Math.cos(rad);
        }
        case 'tan': {
          const rad = this.isDegree ? (arg * Math.PI) / 180 : arg;
          // Check for tan(90) infinity
          if (this.isDegree && Math.abs(arg % 180) === 90) {
            throw new Error('Undefined (Tan 90)');
          }
          return Math.tan(rad);
        }
        case 'log': {
          if (arg <= 0) throw new Error('Invalid Log domain');
          return Math.log10(arg);
        }
        case 'ln': {
          if (arg <= 0) throw new Error('Invalid Ln domain');
          return Math.log(arg);
        }
        case 'sqrt': {
          if (arg < 0) throw new Error('Negative Square Root');
          return Math.sqrt(arg);
        }
        default:
          throw new Error(`Unknown function: ${token}`);
      }
    }

    throw new Error(`Unexpected token "${token}"`);
  }
}

export function evaluateExpression(expr: string, isDegree = false): { success: boolean; result?: string; error?: string } {
  try {
    const parser = new MathParser(expr, isDegree);
    const numericResult = parser.parse();
    
    if (isNaN(numericResult)) {
      return { success: false, error: 'Incomputable error' };
    }
    
    // Format to avoid extreme decimals (precision handling back to user)
    let finalStr = '';
    if (!Number.isInteger(numericResult)) {
      // 10 significant figures limit
      const rounded = Number(numericResult.toPrecision(10));
      // Remove trailing decimals if they are dot-zeroes
      finalStr = rounded.toString();
    } else {
      finalStr = numericResult.toString();
    }

    return { success: true, result: finalStr };
  } catch (err: any) {
    return { success: false, error: err.message || 'Error' };
  }
}

// Unit Converters Data Map
export const CONVERSION_CATEGORIES: Record<UnitType, { labelEn: string; labelBn: string; baseUnit: string; units: Unit[] }> = {
  length: {
    labelEn: 'Length',
    labelBn: 'দৈর্ঘ্য',
    baseUnit: 'm',
    units: [
      { value: 'mm', labelEn: 'Millimeter (mm)', labelBn: 'মিলিমিটার (মিমি)', factor: 0.001 },
      { value: 'cm', labelEn: 'Centimeter (cm)', labelBn: 'সেন্টিমিটার (সেমি)', factor: 0.01 },
      { value: 'm', labelEn: 'Meter (m)', labelBn: 'মিটার (মি)', factor: 1 },
      { value: 'km', labelEn: 'Kilometer (km)', labelBn: 'কিলোমিটার (কিমি)', factor: 1000 },
      { value: 'in', labelEn: 'Inch (in)', labelBn: 'ইঞ্চি', factor: 0.0254 },
      { value: 'ft', labelEn: 'Foot (ft)', labelBn: 'ফুট', factor: 0.3048 },
      { value: 'yd', labelEn: 'Yard (yd)', labelBn: 'গজ', factor: 0.9144 },
      { value: 'mile', labelEn: 'Mile (mi)', labelBn: 'মাইল', factor: 1609.344 }
    ]
  },
  weight: {
    labelEn: 'Weight / Mass',
    labelBn: 'ওজন / ভর',
    baseUnit: 'kg',
    units: [
      { value: 'mg', labelEn: 'Milligram (mg)', labelBn: 'মিলিগ্রাম (মিগ্রা)', factor: 0.000001 },
      { value: 'g', labelEn: 'Gram (g)', labelBn: 'গ্রাম (গ্রাম)', factor: 0.001 },
      { value: 'kg', labelEn: 'Kilogram (kg)', labelBn: 'কেজি (কিলোগ্রাম)', factor: 1 },
      { value: 'lb', labelEn: 'Pound (lb)', labelBn: 'পাউন্ড', factor: 0.45359237 },
      { value: 'oz', labelEn: 'Ounce (oz)', labelBn: 'আউন্স', factor: 0.02834952 },
      { value: 'ton', labelEn: 'Metric Ton (t)', labelBn: 'মেট্রিক টন', factor: 1000 }
    ]
  },
  temperature: {
    labelEn: 'Temperature',
    labelBn: 'তাপমাত্রা',
    baseUnit: 'C',
    units: [
      { value: 'C', labelEn: 'Celsius (°C)', labelBn: 'সেলসিয়াস (°সে.)', factor: 1 },
      { value: 'F', labelEn: 'Fahrenheit (°F)', labelBn: 'ফারেনহাইট (°ফা.)', factor: 1 }, // Custom conversion logic needed
      { value: 'K', labelEn: 'Kelvin (K)', labelBn: 'কেলভিন (কে.)', factor: 1 }      // Custom conversion logic needed
    ]
  },
  area: {
    labelEn: 'Area',
    labelBn: 'ক্ষেত্রফল',
    baseUnit: 'sqm',
    units: [
      { value: 'sqcm', labelEn: 'Sq. Centimeter (cm²)', labelBn: 'বর্গ সেন্টিমিটার', factor: 0.0001 },
      { value: 'sqm', labelEn: 'Sq. Meter (m²)', labelBn: 'বর্গমিটার', factor: 1 },
      { value: 'hectare', labelEn: 'Hectare (ha)', labelBn: 'হেক্টর', factor: 10000 },
      { value: 'acre', labelEn: 'Acre (ac)', labelBn: 'একর', factor: 4046.85642 },
      { value: 'sqft', labelEn: 'Sq. Foot (ft²)', labelBn: 'বর্গফুট', factor: 0.092903 },
      { value: 'bigha', labelEn: 'Bigha (বিঘা)', labelBn: 'বিঘা', factor: 1337.8 }, // local unit
      { value: 'katha', labelEn: 'Katha (কাঠা)', labelBn: 'কাঠা', factor: 66.89 }  // local unit
    ]
  },
  data: {
    labelEn: 'Digital Storage',
    labelBn: 'ডিজিটাল স্টোরেজ',
    baseUnit: 'MB',
    units: [
      { value: 'B', labelEn: 'Bytes (B)', labelBn: 'বাইট', factor: 0.000001 },
      { value: 'KB', labelEn: 'Kilobytes (KB)', labelBn: 'কিলোবাইট', factor: 0.001 },
      { value: 'MB', labelEn: 'Megabytes (MB)', labelBn: 'মেগাবাইট', factor: 1 },
      { value: 'GB', labelEn: 'Gigabytes (GB)', labelBn: 'গিগাবাইট', factor: 1000 },
      { value: 'TB', labelEn: 'Terabytes (TB)', labelBn: 'টেরাবাইট', factor: 1000000 }
    ]
  }
};

export function convertUnits(value: number, fromUnit: string, toUnit: string, category: UnitType): number {
  if (isNaN(value)) return NaN;
  
  if (category === 'temperature') {
    // Custom logic for Temperature since it isn't multiplicative
    let celsiusVal = value;
    if (fromUnit === 'F') {
      celsiusVal = ((value - 32) * 5) / 9;
    } else if (fromUnit === 'K') {
      celsiusVal = value - 273.15;
    }

    if (toUnit === 'C') return celsiusVal;
    if (toUnit === 'F') return (celsiusVal * 9) / 5 + 32;
    if (toUnit === 'K') return celsiusVal + 273.15;
    return value;
  }

  // Multiplicative logic for other categories
  const catData = CONVERSION_CATEGORIES[category];
  const from = catData.units.find(u => u.value === fromUnit);
  const to = catData.units.find(u => u.value === toUnit);

  if (!from || !to) return value;

  // Convert to base unit first, then to target unit
  const baseValue = value * from.factor;
  const result = baseValue / to.factor;

  return result;
}
