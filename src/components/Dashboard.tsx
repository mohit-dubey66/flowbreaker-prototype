import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useActivity } from '../contexts/ActivityContext';
import { 
  ArrowLeft, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  Zap,
  Code,
  MessageSquare,
  Target,
  Calendar,
  Flame,
  RotateCcw,
  Lightbulb,
  Trophy
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { activities } = useActivity();

  // Calculate motivational metrics
  const completedTasks = activities.filter(entry => entry.action === 'Micro-task completed').length;
  const skippedTasks = activities.filter(entry => entry.action === 'Micro-task skipped').length;
  const totalNudges = activities.filter(entry => entry.action === 'Accepted').length;
  
  // Mock average time-to-action (in minutes)
  const avgTimeToAction = Math.max(3, Math.floor(Math.random() * 8) + 4);
  const previousAvgTime = avgTimeToAction + Math.floor(Math.random() * 8) + 3;
  const timeImprovement = Math.round(((previousAvgTime - avgTimeToAction) / previousAvgTime) * 100);
  
  // Calculate momentum score (consecutive days with wins)
  const momentumScore = Math.min(completedTasks, 7); // Cap at 7 for demo
  
  // Calculate break recovery rate
  const recoveryRate = skippedTasks > 0 ? Math.round((completedTasks / (completedTasks + skippedTasks)) * 100) : 85;

  // Mock chart data for past 7 days showing completed micro-tasks
  const chartData = [
    { day: 'Mon', completed: 2, skipped: 1, date: '21 Jan' },
    { day: 'Tue', completed: 1, skipped: 0, date: '22 Jan' },
    { day: 'Wed', completed: 3, skipped: 1, date: '23 Jan' },
    { day: 'Thu', completed: 2, skipped: 0, date: '24 Jan' },
    { day: 'Fri', completed: 1, skipped: 2, date: '25 Jan' },
    { day: 'Sat', completed: 2, skipped: 0, date: '26 Jan' },
    { day: 'Sun', completed: Math.max(1, completedTasks), skipped: Math.max(0, skippedTasks), date: '27 Jan' },
  ];

  const handleBack = () => {
    navigate('/simulate');
  };

  const getSourceIcon = (source: string) => {
    return source === 'VS Code' ? (
      <Code className="w-4 h-4 text-blue-500" />
    ) : (
      <MessageSquare className="w-4 h-4 text-purple-500" />
    );
  };

  const getActionBadge = (action: string) => {
    if (action === 'Accepted') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          <Target className="w-3 h-3 mr-1" />
          Nudge Accepted
        </span>
      );
    } else if (action === 'Micro-task completed') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Small Win! 🎉
        </span>
      );
    } else if (action === 'Micro-task skipped') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          <Clock className="w-3 h-3 mr-1" />
          Skipped (No worries!)
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          <RotateCcw className="w-3 h-3 mr-1" />
          Ignored
        </span>
      );
    }
  };

  const getTaskDescription = (entry: any) => {
    if (entry.action === 'Micro-task completed') {
      const tasks = [
        'Fix console error in App.tsx',
        'Write test cases for login flow',
        'Update config settings',
        'Push latest API changes',
        'Review pull request'
      ];
      return tasks[Math.floor(Math.random() * tasks.length)];
    }
    return '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Top Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back</span>
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Flow Breaker Dashboard</h1>
                <p className="text-sm text-slate-600">Your progress at turning procrastination into small wins 🚀</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">John Doe</p>
              <p className="text-xs text-slate-500">Developer</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* KPI Cards */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Small Wins Completed */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Small Wins Completed</p>
                    <p className="text-3xl font-bold text-green-600 mt-2">{completedTasks}</p>
                    <p className="text-sm text-green-600 mt-1">this week 🎉</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              {/* Average Time-to-Action */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Avg. Time-to-Action</p>
                    <p className="text-3xl font-bold text-blue-600 mt-2">{avgTimeToAction}m</p>
                    <p className="text-sm text-green-600 mt-1">↓ {timeImprovement}% improvement</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              {/* Momentum Score */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Momentum Score</p>
                    <p className="text-3xl font-bold text-orange-600 mt-2">{momentumScore}-day</p>
                    <p className="text-sm text-orange-600 mt-1">streak 🔥</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Flame className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </div>

              {/* Break Recovery Rate */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Break Recovery Rate</p>
                    <p className="text-3xl font-bold text-purple-600 mt-2">{recoveryRate}%</p>
                    <p className="text-sm text-purple-600 mt-1">tasks recovered</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <RotateCcw className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Progress Chart and Insights Row */}
          <section className="grid lg:grid-cols-3 gap-8">
            {/* Daily Progress Chart */}
            <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Daily Progress</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="day" 
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }}
                      labelFormatter={(label, payload) => {
                        const data = payload?.[0]?.payload;
                        return data ? `${label}, ${data.date}` : label;
                      }}
                    />
                    <Bar dataKey="completed" fill="#10b981" name="Completed" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="skipped" fill="#6b7280" name="Skipped" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Procrastination Triggers */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 p-6 shadow-lg">
              <div className="flex items-center space-x-2 mb-4">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-semibold text-slate-900">Insights</h3>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-blue-800 mb-1">Peak Performance</p>
                  <p className="text-sm text-blue-700">Most progress happens in mornings</p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-sm font-medium text-purple-800 mb-1">Team Context</p>
                  <p className="text-sm text-purple-700">Slack follow-ups drive 40% of wins</p>
                </div>
                
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-sm font-medium text-orange-800 mb-1">Pattern Alert</p>
                  <p className="text-sm text-orange-700">Most delays after long meetings</p>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm font-medium text-gray-800 mb-1">Evening Dip</p>
                  <p className="text-sm text-gray-700">Lowest completion rate after 6 PM</p>
                </div>
              </div>
            </div>
          </section>

          {/* Weekly Reflection Summary */}
          <section>
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200 p-8 shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">Weekly Reflection</h3>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-6 space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-slate-800 font-medium">{completedTasks} micro-tasks completed</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <RotateCcw className="w-5 h-5 text-purple-600" />
                  <span className="text-slate-800 font-medium">{Math.max(1, Math.floor(skippedTasks * 0.7))} skips recovered</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-800 font-medium">Avg. time-to-action improved by {timeImprovement}%</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  <span className="text-slate-800 font-medium">You make most progress in mornings!</span>
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-slate-700 font-semibold">Keep this momentum alive 💪</p>
                </div>
              </div>
            </div>
          </section>

          {/* Activity Log Section */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Recent Activity</h2>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Source
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Action
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Task Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activities.map((entry, index) => (
                      <tr 
                        key={entry.id} 
                        className={`hover:bg-slate-50 transition-colors duration-150 ${
                          index === 0 ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                        }`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                          {entry.time}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {getSourceIcon(entry.source)}
                            <span className="text-sm font-medium text-slate-900">
                              {entry.source}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getActionBadge(entry.action)}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {getTaskDescription(entry)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {activities.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No activity yet</h3>
                  <p className="text-slate-500">
                    Start using the VS Code and Slack simulations to see your progress here!
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;