import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { TransactionList } from './TransactionList';
import { TransactionFilters } from './TransactionFilters';
import { AddTransactionForm } from './AddTransactionForm';
import '../../styles/Transactions.css';

export const Transactions = () => {
  const { userRole, rolePermissions } = useFinance();
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <section className="transactions">
      <div className="transactions-header">
        <h2>Transactions</h2>
        {rolePermissions.canAdd && (
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? '✕ Cancel' : '+ Add Transaction'}
          </button>
        )}
      </div>

      {showAddForm && rolePermissions.canAdd && (
        <AddTransactionForm onClose={() => setShowAddForm(false)} />
      )}

      <TransactionFilters />
      <TransactionList />
    </section>
  );
};
