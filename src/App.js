import React from 'react';
import PlanetaryClock from './components/PlanetaryClock';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

function App() {
  return (
    <div className="App">
      <ErrorBoundary>
        <PlanetaryClock />
      </ErrorBoundary>
    </div>
  );
}

export default App;
