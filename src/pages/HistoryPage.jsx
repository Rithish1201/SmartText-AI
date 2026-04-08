import HistoryComponent from '../components/History';
import { useNavigate } from 'react-router-dom';

export default function HistoryPage() {
  const navigate = useNavigate();

  const handleReload = (originalText) => {
    // Store in sessionStorage so the Cleaner page can pick it up
    sessionStorage.setItem('smarttext_reload', originalText);
    navigate('/cleaner');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <HistoryComponent onReload={handleReload} />
    </div>
  );
}
