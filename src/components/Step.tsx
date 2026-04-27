import React from 'react';

interface StepProps {
  number: number;
  title: string;
  children: React.ReactNode;
}

export const Step: React.FC<StepProps> = ({ number, title, children }) => {
  return (
    <div className="step-container">
      <div className="step-header">
        <span className="step-number">{number}</span>
        <h3>{title}</h3>
      </div>
      <div className="step-content">{children}</div>
      {number < 6 && <div className="step-arrow">↓</div>}
    </div>
  );
};
