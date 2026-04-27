import React from 'react';

interface StepInputProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  unit?: string;
}

export const StepInput: React.FC<StepInputProps> = ({
  label,
  value,
  onChange,
  placeholder = '0',
  unit = '',
}) => {
  return (
    <div className="step-input">
      <label>{label}</label>
      <div className="input-wrapper">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={label}
        />
        {unit && <span className="unit">{unit}</span>}
      </div>
    </div>
  );
};
