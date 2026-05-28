import { HarvestingProvider } from './context/HarvestingContext';
import { Layout } from './components/Layout';
import { Harvesting } from './pages/Harvesting';

function App() {
  return (
    <HarvestingProvider>
      <Layout>
        <Harvesting />
      </Layout>
    </HarvestingProvider>
  );
}

export default App;
