"use client";

import { useState } from 'react';
import { History as HistoryIcon, Delete } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Display } from './display';
import { CalculatorButton } from './calculator-button';
import { History } from './history';

export function Calculator() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [overwrite, setOverwrite] = useState(true);

  const calculate = () => {
    if (!previousValue || !operator || !currentValue) return;

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;

    switch (operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '×':
        result = prev * current;
        break;
      case '÷':
        if (current === 0) {
          result = "Error";
        } else {
          result = prev / current;
        }
        break;
      default:
        return;
    }
    
    const calculationStr = `${previousValue} ${operator} ${currentValue} = ${result}`;
    setHistory(prevHistory => [...prevHistory, calculationStr]);

    const resultStr = String(result);
    setCurrentValue(resultStr);
    setPreviousValue(null);
    setOperator(null);
    setOverwrite(true);
  };

  const handleNumberClick = (num: string) => {
    if (overwrite) {
        setCurrentValue(num);
        setOverwrite(false);
    } else {
        if (currentValue === '0' && num !== '.') {
            setCurrentValue(num);
        } else if (num === '.' && currentValue.includes('.')) {
            return;
        }
        else {
            setCurrentValue(prev => prev + num);
        }
    }
  };

  const handleOperatorClick = (op: string) => {
    if (previousValue && !overwrite) {
        calculate();
        setPreviousValue(currentValue);
    } else {
        setPreviousValue(currentValue);
    }
    setOperator(op);
    setOverwrite(true);
  };

  const handleFunctionClick = (func: string) => {
    const current = parseFloat(currentValue);
    let newValue: number | string = current;
  
    switch (func) {
      case 'C':
        setCurrentValue('0');
        setPreviousValue(null);
        setOperator(null);
        setOverwrite(true);
        return;
      case '⌫':
        if (overwrite) {
          setCurrentValue('0');
          setOverwrite(true);
        } else {
          setCurrentValue(currentValue.length > 1 ? currentValue.slice(0, -1) : '0');
        }
        return;
      case '+/-':
        newValue = current * -1;
        break;
      case '%':
        newValue = current / 100;
        break;
      case '√':
        newValue = Math.sqrt(current);
        break;
      case 'x²':
        newValue = Math.pow(current, 2);
        break;
    }

    if (Number.isNaN(newValue) || !Number.isFinite(newValue)) {
        setCurrentValue("Error");
    } else {
        setCurrentValue(String(newValue));
    }

    setOverwrite(true);
  };
  

  const buttonLayout = [
    { label: 'C', type: 'function', style: 'muted' },
    { label: '+/-', type: 'function', style: 'muted' },
    { label: '%', type: 'function', style: 'muted' },
    { label: '÷', type: 'operator', style: 'primary' },
    { label: '7', type: 'number', style: 'secondary' },
    { label: '8', type: 'number', style: 'secondary' },
    { label: '9', type: 'number', style: 'secondary' },
    { label: '×', type: 'operator', style: 'primary' },
    { label: '4', type: 'number', style: 'secondary' },
    { label: '5', type: 'number', style: 'secondary' },
    { label: '6', type: 'number', style: 'secondary' },
    { label: '-', type: 'operator', style: 'primary' },
    { label: '1', type: 'number', style: 'secondary' },
    { label: '2', type: 'number', style: 'secondary' },
    { label: '3', type: 'number', style: 'secondary' },
    { label: '+', type: 'operator', style: 'primary' },
    { label: 'x²', type: 'function', style: 'muted' },
    { label: '0', type: 'number', style: 'secondary' },
    { label: '.', type: 'number', style: 'secondary' },
    { label: '=', type: 'equals', style: 'gradient' },
  ];
  
  const functionButtons = ['C', '+/-', '%', '√', 'x²'];

  return (
    <Card className="w-full max-w-sm rounded-2xl shadow-lg overflow-hidden">
      <CardContent className="p-2 sm:p-4 space-y-2 sm:space-y-4">
        <div className="flex justify-between items-center px-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <HistoryIcon className="h-5 w-5 text-muted-foreground" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <History history={history} clearHistory={() => setHistory([])} />
            </SheetContent>
          </Sheet>
          <Button variant="ghost" size="icon" onClick={() => handleFunctionClick('⌫')}>
             <Delete className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
        
        <Display value={currentValue} />
        
        <div className="grid grid-cols-4 gap-2">
            {buttonLayout.map((btn) => (
                <CalculatorButton
                    key={btn.label}
                    label={btn.label}
                    onClick={() => {
                        if (btn.type === 'number') handleNumberClick(btn.label);
                        else if (btn.type === 'operator') handleOperatorClick(btn.label);
                        else if (btn.type === 'equals') calculate();
                        else if (btn.type === 'function') handleFunctionClick(btn.label);
                    }}
                    variant={btn.style as any}
                    className={btn.label === '0' ? 'col-span-1' : ''}
                />
            ))}
             <CalculatorButton label="√" onClick={() => handleFunctionClick('√')} variant="muted" />

        </div>
      </CardContent>
    </Card>
  );
}
