import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ActivityProvider } from './contexts/ActivityContext';
import LandingPage from './components/LandingPage';
import SimulationSelector from './components/SimulationSelector';
import VSCodeSimulation from './components/VSCodeSimulation';
import SlackSimulation from './components/SlackSimulation';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <ActivityProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/simulate" element={<SimulationSelector />} />
            <Route path="/vscode" element={<VSCodeSimulation />} />
            <Route path="/slack" element={<SlackSimulation />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </Router>
    </ActivityProvider>
  );
}

export default App;