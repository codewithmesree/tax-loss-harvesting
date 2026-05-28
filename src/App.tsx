import { useState } from 'react';
import { HarvestingProvider } from './context/HarvestingContext';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { Harvesting } from './pages/Harvesting';
import type { TabType } from './components/Sidebar';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  return (
    <HarvestingProvider>
      <Layout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'harvesting' && <Harvesting />}
      </Layout>
    </HarvestingProvider>
  );
}

export default App;
