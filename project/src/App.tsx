import { useState } from 'react';
import Navigation from './components/Navigation';
import PredictionPage from './components/PredictionPage';
import DatasetExplorer from './components/DatasetExplorer';
import ModelComparison from './components/ModelComparison';

function App() {
  const [currentPage, setCurrentPage] = useState('prediction');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />

      {currentPage === 'prediction' && <PredictionPage />}
      {currentPage === 'explorer' && <DatasetExplorer />}
      {currentPage === 'comparison' && <ModelComparison />}

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <span className="text-2xl">🌸</span>
            <h3 className="text-xl font-bold">Iris Machine Learning Dashboard</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Built with React, TypeScript, and Tailwind CSS
          </p>
          <p className="text-gray-500 text-xs mt-2">© 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
