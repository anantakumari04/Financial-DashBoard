import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import '../../styles/Insights.css';

export const Insights = () => {
  const { getInsights, getSummaryData } = useFinance();
  const insights = getInsights();
  const summary = getSummaryData();

  const savingsRate =
    summary.totalIncome > 0
      ? (((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100).toFixed(1)
      : 0;

  return (
    <section className="insights">
      <div className="insights-header">
        <h2>📊 Financial Insights</h2>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-icon">💡</div>
          <h3>Highest Spending Category</h3>
          <p className="insight-value">{insights.highestSpendingCategory}</p>
          <p className="insight-detail">
            {formatCurrency(insights.highestSpendingAmount)} spent
          </p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📅</div>
          <h3>Average Daily Spending</h3>
          <p className="insight-value">{formatCurrency(insights.averageDailyExpenses)}</p>
          <p className="insight-detail">per day on average</p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">💰</div>
          <h3>Savings Rate</h3>
          <p className="insight-value">{savingsRate}%</p>
          <p className="insight-detail">of income saved</p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📈</div>
          <h3>Transaction Summary</h3>
          <p className="insight-detail">
            {insights.expenseCount} expenses, {insights.incomeCount} income entries
          </p>
          <p className="insight-detail">Total: {insights.totalTransactions} transactions</p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">⏰</div>
          <h3>Monthly Average</h3>
          <p className="insight-value">
            {formatCurrency(summary.totalExpenses / 12)}
          </p>
          <p className="insight-detail">expected monthly spending</p>
        </div>

        <div className="insight-card">
          <div className="insight-icon">✨</div>
          <h3>Summary</h3>
          <p className="insight-detail">
            You have {insights.expenseCount} expenses totaling{' '}
            {formatCurrency(summary.totalExpenses)} and {insights.incomeCount} income entries
            totaling {formatCurrency(summary.totalIncome)}.
          </p>
        </div>
      </div>
    </section>
  );
};
