
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';

interface Option {
  value: string;
  label: string;
  description?: string;
}

interface SearchableSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ options, value, onChange, placeholder = "Cari...", label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);

  const filteredOptions = options.filter(opt => 
    opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    opt.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-1 relative" ref={containerRef}>
      {label && <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest">{label}</label>}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm flex justify-between items-center cursor-pointer hover:border-zinc-700 transition-all focus-within:border-emerald-500"
      >
        <span className={selectedOption ? "text-zinc-100 font-bold" : "text-zinc-600"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <Icon name="ChevronDown" className={`w-4 h-4 text-zinc-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
          <div className="p-2 border-b border-zinc-800 bg-zinc-950/50">
            <div className="relative">
              <Icon name="ShoppingCart" className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
              <input 
                autoFocus
                type="text"
                className="w-full bg-zinc-900 border-none rounded-lg py-2 pl-9 pr-3 text-xs text-white focus:ring-1 focus:ring-emerald-500 outline-none"
                placeholder="Ketik untuk mencari..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div 
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`px-4 py-3 cursor-pointer transition-colors flex flex-col ${value === opt.value ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-zinc-800 text-zinc-300'}`}
                >
                  <span className="font-bold text-xs">{opt.label}</span>
                  {opt.description && <span className="text-[10px] text-zinc-500 mt-0.5">{opt.description}</span>}
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-zinc-600 text-xs font-mono uppercase tracking-widest">
                Data Tidak Ditemukan
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchableSelect;
