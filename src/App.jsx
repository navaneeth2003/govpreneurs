import { useState, useCallback } from 'react';
import EditLayout from './components/EditLayout';
import PreviewLayout from './components/PreviewLayout';
import Toast from './components/Toast';
import GlobalSidebar from './components/GlobalSidebar';
import './App.css';

export const contractData = {
  name: "Security Services for Federal Building — GSA Region 7",
  agency: "General Services Administration (GSA)",
  solicitationId: "GSA-R7-26-001",
  naics: "561612 (Security Guard Services)",
  deadline: "April 15, 2026 at 14:00 EST",
  value: "Estimated $2.4M",
  company: "SafeGuard Security LLC",
  matchQuality: 87,
  sectionsComplete: 3,
  totalSections: 5
};

export const initialFlags = [
  {
    id: 1, type: 'upload', title: "Bonding certificate missing",
    description: "FAR 28.301 requires proof of bonding for this contract. Upload your certificate to continue.", resolved: false
  },
  {
    id: 2, type: 'draft', title: "No subcontracting plan found",
    description: "Section H.4 requires one for contracts over $750K. Upload an existing plan or draft one with AI.", resolved: false
  },
  {
    id: 3, type: 'compliance', title: "Wage determination compliance required",
    description: "FAR 52.222-41 requires wage determination compliance. This must be reviewed by a compliance specialist.", resolved: false
  }
];

function App() {
  const [mode, setMode] = useState('edit');
  const [flags, setFlags] = useState(initialFlags);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  return (
    <div className="global-app-container">
      <GlobalSidebar />
      <div className="global-main-content">
        {mode === 'edit' ? (
          <EditLayout flags={flags} setFlags={setFlags} setMode={setMode} contract={contractData} addToast={addToast} />
        ) : (
          <PreviewLayout flags={flags} setFlags={setFlags} setMode={setMode} contract={contractData} addToast={addToast} />
        )}
      </div>
      <div className="toast-container">
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} />
        ))}
      </div>
    </div>
  );
}

export default App;
