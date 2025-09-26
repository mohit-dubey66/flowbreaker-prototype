import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Code2, MessageSquare, Play, Zap, BarChart3 } from 'lucide-react';

const SimulationSelector: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  const handleVSCodeSimulation = () => {
    navigate('/vscode');
  };

  const handleSlackSimulation = () => {
    navigate('/slack');
  };

  const handleDashboard = () => {
    navigate('/dashboard');
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-5xl mx-auto w-full">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 mb-8 group transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg font-bold text-slate-800">Flow Breaker</h1>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            Choose Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Simulation
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience how Flow Breaker works in your favorite development tools. 
            Pick a simulation to see the magic in action.
          </p>
        </div>

        {/* Simulation Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* VS Code Simulation Card */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="text-center space-y-6">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Code2 className="w-10 h-10 text-white" />
              </div>
              
              {/* Content */}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  VS Code Simulation
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  See how Flow Breaker nudges you when you're stuck inside VS Code. 
                  Experience smart break reminders and focus tracking in action.
                </p>
              </div>
              
              {/* Features */}
              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Smart break detection</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Focus time tracking</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Gentle nudges</span>
                </div>
              </div>
              
              {/* Button */}
              <button
                onClick={handleVSCodeSimulation}
                className="group/btn w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Play className="w-4 h-4" />
                <span>Start VS Code Simulation</span>
              </button>
            </div>
          </div>

          {/* Slack Simulation Card */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="text-center space-y-6">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              
              {/* Content */}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Slack Simulation
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  See how Flow Breaker supports you inside Slack. 
                  Experience team accountability and productivity features.
                </p>
              </div>
              
              {/* Features */}
              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Team accountability</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Progress sharing</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Smart reminders</span>
                </div>
              </div>
              
              {/* Button */}
              <button
                onClick={handleSlackSimulation}
                className="group/btn w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Play className="w-4 h-4" />
                <span>Start Slack Simulation</span>
              </button>
            </div>
          </div>

          {/* Dashboard Card */}
          <div className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 lg:col-span-1 md:col-span-2">
            <div className="text-center space-y-6">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>
              
              {/* Content */}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Analytics Dashboard
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  View comprehensive analytics and insights from your Flow Breaker activity. 
                  Track progress and see how nudges improve your productivity.
                </p>
              </div>
              
              {/* Features */}
              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Activity tracking</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Performance metrics</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Progress insights</span>
                </div>
              </div>
              
              {/* Button */}
              <button
                onClick={handleDashboard}
                className="group/btn w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <BarChart3 className="w-4 h-4" />
                <span>View Dashboard</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-slate-500">
            Each simulation takes about 1-2 minutes • No data collected
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimulationSelector;