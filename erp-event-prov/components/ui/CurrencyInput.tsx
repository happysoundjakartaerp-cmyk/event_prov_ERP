
import React, { useState, useEffect } from 'react';

interface CurrencyInputProps {
  id: string;
  value: number;
  onValueChange: (value: number) => void;
  placeholder?: string;
  label?: string;
  readOnly?: boolean;
}

const formatCurrency = (value: number): string => {
  if (isNaN(value)) return '0';
  return new Intl.NumberFormat('id-ID').format(value);
};

const parseCurrency = (value: string): number => {
  return Number(value.replace(/[^0-9]/g, ''));
};

const CurrencyInput: React.FC<CurrencyInputProps> = ({ id, value, onValueChange, placeholder, label, readOnly = false }) => {
  const [displayValue, setDisplayValue] = useState(formatCurrency(value));

  useEffect(() => {
    setDisplayValue(formatCurrency(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (readOnly) return;
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    
    // Update local state with formatted string immediately for real-time feel
    setDisplayValue(formatCurrency(numericValue));
    
    // Send numeric value to parent
    onValueChange(numericValue);
  };
  
  const handleBlur = () => {
     setDisplayValue(formatCurrency(value));
  }

  return (
    <div className="space-y-1">
      {label && <label htmlFor={id} className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">{label}</label>}
      <div className={`relative rounded-xl shadow-sm border p-0.5 overflow-hidden transition-all ${readOnly ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-800 bg-zinc-950 focus-within:border-emerald-500/50'}`}>
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <span className={`font-mono text-xs font-black ${readOnly ? 'text-zinc-600' : 'text-emerald-500'}`}>Rp.</span>
        </div>
        <input
          type="text"
          id={id}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          readOnly={readOnly}
          placeholder={placeholder || "0"}
          className={`block w-full rounded-lg border-none bg-transparent pl-11 sm:text-sm p-2 transition-all focus:ring-0 font-mono ${readOnly ? 'text-zinc-500 cursor-not-allowed' : 'text-zinc-100 font-bold'}`}
          inputMode="numeric"
        />
      </div>
    </div>
  );
};

export default CurrencyInput;
