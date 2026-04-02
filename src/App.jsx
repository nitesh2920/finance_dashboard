import { FinanceProvider } from './context/FinanceContext';
import { DashboardContent } from './components/layout/DashboardContent';
import './index.css'; 

function App() {
  return (
    <FinanceProvider>
      <DashboardContent />
    </FinanceProvider>
  );
}

export default App;
