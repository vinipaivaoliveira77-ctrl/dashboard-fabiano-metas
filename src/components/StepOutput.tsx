import React from 'react';

interface StepOutputProps {
  label: string;
  value: string | number | null;
  unit?: string;
}

export const StepOutput: React.FC<StepOutputProps> = ({
  label,
  value,
  unit = '',
}) => {
  const displayValue = value === null || value === undefined ? '—' : value;

  return (
    <div className="step-output">
      <label>{label}</label>
      <div className="output-value">
        <span>{displayValue}</span>
        {unit && <span className="unit">{unit}</span>}
      </div>
    </div>
  );
};
