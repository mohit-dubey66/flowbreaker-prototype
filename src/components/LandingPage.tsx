import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code, MessageCircle, Zap, Target } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSimulateClick = () => {
    navigate('/simulate');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Logo/Brand */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Flow Breaker</h1>
        </div>

        {/* Main Header */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Flow Breaker – Beat Procrastination{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Where It Starts
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Smart nudges inside VS Code & Slack to help developers break procrastination loops.
          </p>
        </div>

        {/* Feature Preview */}
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto my-12">
          <div className="flex items-center space-x-3 p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-slate-200">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-slate-800">VS Code Integration</h3>
              <p className="text-sm text-slate-600">Smart nudges in your editor</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-slate-200">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-slate-800">Slack Support</h3>
              <p className="text-sm text-slate-600">Team accountability features</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-8">
          <button
            onClick={handleSimulateClick}
            className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <Target className="w-5 h-5" />
            <span>Simulate MVP</span>
            <span className="text-xl">🚀</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <p className="text-sm text-slate-500 mt-4">
            No signup required • Interactive demo • 2-minute experience
          </p>
        </div>

        {/* Bottom accent */}
        <div className="pt-12">
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto"></div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;