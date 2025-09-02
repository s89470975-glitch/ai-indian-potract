
import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface RadioSelectorProps {
  heading: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

export const RadioSelector: React.FC<RadioSelectorProps> = ({ heading, options, value, onChange }) => {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-gray-300 mb-2">
        {heading}
      </legend>
      <div className="space-y-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 border
              ${value === option.value
                ? 'bg-purple-600/20 border-purple-500 text-white'
                : 'bg-gray-700/50 border-gray-600 hover:bg-gray-700/80 text-gray-300'
              }`}
          >
            <input
              type="radio"
              name={heading}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="sr-only" 
            />
            <span className="flex-grow text-sm">{option.label}</span>
             <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ml-3 flex items-center justify-center
                ${value === option.value ? 'border-purple-400' : 'border-gray-500'}`}
              >
               {value === option.value && <div className="w-2 h-2 rounded-full bg-purple-400"></div>}
             </div>
          </label>
        ))}
      </div>
    </fieldset>
  );
};
