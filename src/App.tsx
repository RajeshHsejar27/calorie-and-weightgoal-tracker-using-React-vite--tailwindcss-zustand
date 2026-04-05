import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { DayLogDetail } from './pages/DayLogDetail';
import { Progress } from './pages/Progress';
import { Settings } from './pages/Settings';
import { useStore } from './store/useStore';

function App() {
  const { currentPage, selectedDayLogId } = useStore();

  const renderPage = () => {
    if (currentPage === 'home' && selectedDayLogId) {
      return <DayLogDetail />;
    }

    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'progress':
        return <Progress />;
      case 'settings':
        return <Settings />;
      default:
        return <Home />;
    }
  };

  return (
    <Layout>
      {renderPage()}
    </Layout>
  );
}

export default App;
