import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import '../../styles/RoleSelector.css';

export const RoleSelector = () => {
  const { userRole, changeUserRole } = useFinance();

  return (
    <div className="role-selector">
      <label htmlFor="role">Current Role:</label>
      <select
        id="role"
        value={userRole}
        onChange={(e) => changeUserRole(e.target.value)}
        className="role-dropdown"
      >
        <option value="viewer">Viewer (Read Only)</option>
        <option value="admin">Admin (Full Access)</option>
      </select>
      <span className="role-badge">{userRole === 'admin' ? '👑 Admin' : '👁️ Viewer'}</span>
    </div>
  );
};
