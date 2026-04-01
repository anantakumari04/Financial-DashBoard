import { FinanceProvider } from './context/FinanceContext';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Common/Header';
import { RoleSelector } from './components/Common/RoleSelector';
import { Dashboard } from './components/Dashboard/Dashboard';
import { Transactions } from './components/Transactions/Transactions';
import { Insights } from './components/Insights/Insights';
import './styles/App.css';

function App() {
  return (
    <ThemeProvider>
      <FinanceProvider>
        <div className="app">
          <Header />
          <div className="app-content">
            <RoleSelector />
            <Dashboard />
            <Transactions />
            <Insights />
          </div>
        </div>
      </FinanceProvider>
    </ThemeProvider>
  );
}

export default App;
