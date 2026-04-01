import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate, getTypeColor } from '../../utils/formatters';
import '../../styles/Transactions.css';

export const TransactionRow = ({ transaction }) => {
  const { deleteTransaction, rolePermissions } = useFinance();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(transaction.id);
    }
  };

  return (
    <tr className="transaction-row">
      <td>{formatDate(transaction.date)}</td>
      <td>{transaction.description}</td>
      <td>
        <span className="category-badge">{transaction.category}</span>
      </td>
      <td>
        <span
          className="type-badge"
          style={{ backgroundColor: getTypeColor(transaction.type) }}
        >
          {transaction.type === 'income' ? 'Income' : 'Expense'}
        </span>
      </td>
      <td
        className="amount"
        style={{ color: transaction.type === 'income' ? '#4CAF50' : '#FF5722' }}
      >
        {transaction.type === 'income' ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </td>
      <td>
        {rolePermissions.canDelete && (
          <button
            className="btn btn-danger btn-sm"
            onClick={handleDelete}
            title="Delete transaction"
          >
            🗑️
          </button>
        )}
      </td>
    </tr>
  );
};
