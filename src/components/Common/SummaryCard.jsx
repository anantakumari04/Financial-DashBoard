import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import '../../styles/SummaryCard.css';

export const SummaryCard = ({ title, amount, icon, color, trend }) => {
  return (
    <div className="summary-card" style={{ borderLeftColor: color }}>
      <div className="summary-card-header">
        <span className="summary-icon" style={{ backgroundColor: `${color}20` }}>
          {icon}
        </span>
        <h3>{title}</h3>
      </div>
      <div className="summary-card-body">
        <p className="amount" style={{ color }}>
          {formatCurrency(amount)}
        </p>
        {trend && <span className="trend">{trend}</span>}
      </div>
    </div>
  );
};
