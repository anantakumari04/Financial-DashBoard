// Format currency - Default to INR (Indian Rupees)
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Get remaining days in month
export const getDaysInMonth = () => {
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return lastDay.getDate();
};

// Calculate percentage
export const calculatePercentage = (part, whole) => {
  return whole === 0 ? 0 : ((part / whole) * 100).toFixed(1);
};

// Get transaction type badge color
export const getTypeColor = (type) => {
  return type === 'income' ? '#4CAF50' : '#FF6B6B';
};

// Get transaction type label
export const getTypeLabel = (type) => {
  return type === 'income' ? 'Income' : 'Expense';
};

// Format amount with sign
export const formatAmountWithSign = (amount, type) => {
  const sign = type === 'income' ? '+' : '-';
  return `${sign}${formatCurrency(amount)}`;
};
