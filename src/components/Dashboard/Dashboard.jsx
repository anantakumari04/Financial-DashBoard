import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { SummaryCard } from '../Common/SummaryCard';
import { BalanceTrendChart } from './BalanceTrendChart';
import { SpendingBreakdownChart } from './SpendingBreakdownChart';
import '../../styles/Dashboard.css';

export const Dashboard = () => {
  const { getSummaryData } = useFinance();
  const summary = getSummaryData();

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <SummaryCard
          title="Total Balance"
          amount={summary.totalBalance}
          icon="💵"
          color="#4CAF50"
          trend="↑ 12% from last month"
        />
        <SummaryCard
          title="Total Income"
          amount={summary.totalIncome}
          icon="📈"
          color="#2196F3"
        />
        <SummaryCard
          title="Total Expenses"
          amount={summary.totalExpenses}
          icon="📉"
          color="#FF5722"
        />
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-container">
          <h3>Balance Trend (12 Months)</h3>
          <BalanceTrendChart />
        </div>
        <div className="chart-container">
          <h3>Spending Breakdown</h3>
          <SpendingBreakdownChart />
        </div>
      </div>
    </section>
  );
};
