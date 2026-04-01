import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { TransactionRow } from './TransactionRow';
import '../../styles/Transactions.css';

export const TransactionList = () => {
  const { transactions } = useFinance();

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 No transactions found</p>
        <small>Try adjusting your filters or add a new transaction</small>
      </div>
    );
  }

  return (
    <div className="transactions-list">
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
