import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActivity } from '../contexts/ActivityContext';
import Toast from './Toast';
import { 
  ArrowLeft, 
  Files, 
  Search, 
  GitBranch, 
  Package, 
  X, 
  CheckCircle, 
  XCircle,
  ChevronRight,
  ChevronDown,
  Activity,
  Zap,
  Target,
  ArrowRight,
  ChevronLeft,
  Lightbulb,
  Code,
  TestTube,
  RefreshCw,
  Flame,
  Clock,
  Trophy,
  Sparkles
} from 'lucide-react';

interface MicroTask {
  id: string;
  title: string;
  description: string;
  type: 'bug' | 'todo' | 'test' | 'refactor';
  line?: number;
  file?: string;
}

const VSCodeSimulation: React.FC = () => {
  const navigate = useNavigate();
  const { addActivity, activities } = useActivity();
  const [showNudge, setShowNudge] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [currentMicroTask, setCurrentMicroTask] = useState<MicroTask | null>(null);
  const [fileTreeExpanded, setFileTreeExpanded] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [completedTasksToday, setCompletedTasksToday] = useState(0);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning'; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  // Mock micro-tasks based on code analysis
  const microTasks: MicroTask[] = [
    {
      id: '1',
      title: 'Fix unused variable',
      description: 'Remove unused `notifications` variable in Dashboard component',
      type: 'bug',
      line: 42,
      file: 'main.tsx'
    },
    {
      id: '2',
      title: 'Add error handling',
      description: 'Add try-catch block around fetchUserProfile call',
      type: 'todo',
      line: 28,
      file: 'main.tsx'
    },
    {
      id: '3',
      title: 'Write test case',
      description: 'Add unit test for fetchUserProfile function',
      type: 'test',
      file: 'main.test.tsx'
    },
    {
      id: '4',
      title: 'Extract loading component',
      description: 'Move loading div to reusable LoadingSpinner component',
      type: 'refactor',
      line: 35,
      file: 'main.tsx'
    },
    {
      id: '5',
      title: 'Add TypeScript types',
      description: 'Define proper interface for notification objects',
      type: 'todo',
      line: 15,
      file: 'main.tsx'
    }
  ];

  const [availableTasks, setAvailableTasks] = useState(microTasks);

  // Calculate today's completed tasks from activities
  useEffect(() => {
    const today = new Date().toDateString();
    const todayCompletions = activities.filter(activity => 
      activity.action === 'Micro-task completed' && 
      new Date(activity.createdAt).toDateString() === today
    ).length;
    setCompletedTasksToday(todayCompletions);
  }, [activities]);

  // Trigger nudge after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNudge(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleBack = () => {
    navigate('/simulate');
  };

  const handleAcceptNudge = () => {
    // Select first available micro-task
    const nextTask = availableTasks[0];
    setCurrentMicroTask(nextTask);
    setShowNudge(false);
    setShowSidebar(true);
    addActivity('VS Code', 'Accepted');
    
    setToast({
      message: '✅ Nudge Accepted - Opening Flow Breaker sidebar...',
      type: 'success',
      isVisible: true
    });
  };

  const handleIgnoreNudge = () => {
    addActivity('VS Code', 'Ignored');
    setShowNudge(false);
    setToast({
      message: '⚠️ Nudge Ignored in VS Code',
      type: 'warning',
      isVisible: true
    });
  };

  const handleMarkAsDone = () => {
    if (currentMicroTask) {
      // Remove completed task from available tasks
      setAvailableTasks(prev => prev.filter(task => task.id !== currentMicroTask.id));
      
      // Show confetti animation
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      
      addActivity('VS Code', 'Micro-task completed');
      setCompletedTasksToday(prev => prev + 1);
      
      // Move to next task or close sidebar if no more tasks
      const remainingTasks = availableTasks.filter(task => task.id !== currentMicroTask.id);
      if (remainingTasks.length > 0) {
        setCurrentMicroTask(remainingTasks[0]);
      } else {
        setCurrentMicroTask(null);
      }
      
      setToast({
        message: 'Nice work! Small wins = big momentum 🚀',
        type: 'success',
        isVisible: true
      });
    }
  };

  const handleSkipTask = () => {
    if (currentMicroTask) {
      // Move current task to end of list
      const remainingTasks = availableTasks.filter(task => task.id !== currentMicroTask.id);
      const skippedTask = availableTasks.find(task => task.id === currentMicroTask.id);
      
      if (skippedTask) {
        setAvailableTasks([...remainingTasks, skippedTask]);
      }
      
      // Show next task
      if (remainingTasks.length > 0) {
        setCurrentMicroTask(remainingTasks[0]);
      }
      
      addActivity('VS Code', 'Micro-task skipped');
      setToast({
        message: 'No worries, here\'s another small step 🙂',
        type: 'warning',
        isVisible: true
      });
    }
  };

  const handleQuickAction = (action: 'todos' | 'test' | 'refactor') => {
    let filteredTasks: MicroTask[] = [];
    
    switch (action) {
      case 'todos':
        filteredTasks = availableTasks.filter(task => task.type === 'todo');
        break;
      case 'test':
        filteredTasks = availableTasks.filter(task => task.type === 'test');
        break;
      case 'refactor':
        filteredTasks = availableTasks.filter(task => task.type === 'refactor');
        break;
    }
    
    if (filteredTasks.length > 0) {
      setCurrentMicroTask(filteredTasks[0]);
    }
  };

  const handleCloseToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'bug': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'todo': return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case 'test': return <TestTube className="w-4 h-4 text-green-500" />;
      case 'refactor': return <RefreshCw className="w-4 h-4 text-purple-500" />;
      default: return <Code className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'bug': return 'bg-red-100 text-red-800 border-red-200';
      case 'todo': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'test': return 'bg-green-100 text-green-800 border-green-200';
      case 'refactor': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Calculate time since last win (mock data)
  const timeSinceLastWin = Math.max(1, Math.floor(Math.random() * 30) + 5);
  const momentumStreak = Math.min(completedTasksToday + 2, 7);

  const sampleCode = `import React, { useState, useEffect } from 'react';
import { User, Settings, Bell } from 'lucide-react';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState([]); // TODO: Add proper typing
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch user data
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/user/profile');
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error('Failed to fetch user:', error);
      // TODO: Add proper error handling
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>; // TODO: Extract to component
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome back, {user?.name}</h1>
        <div className="header-actions">
          <Bell className="notification-icon" />
          <Settings className="settings-icon" />
        </div>
      </header>
      
      <main className="dashboard-content">
        {/* Dashboard content goes here */}
      </main>
    </div>
  );
};

export default Dashboard;`;

  return (
    <div className="h-screen bg-[#1e1e1e] text-white flex flex-col overflow-hidden">
      {/* Back Button - Floating */}
      <button
        onClick={handleBack}
        className="absolute top-4 left-4 z-50 flex items-center space-x-2 text-slate-300 hover:text-white bg-slate-800/80 backdrop-blur-sm px-3 py-2 rounded-lg transition-colors duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </button>

      {/* VS Code Top Bar */}
      <div className="bg-[#323233] border-b border-[#2d2d30] px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium">Flow Breaker VS Code Simulation</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center space-x-1 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Active Session</span>
            </div>
          </div>
          
          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="flex items-center space-x-1 text-slate-300 hover:text-white bg-slate-700/50 px-2 py-1 rounded transition-colors"
            title="Toggle Flow Breaker Sidebar"
          >
            <Zap className="w-4 h-4" />
            <span className="text-xs">Flow Breaker</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-12 bg-[#2c2c2c] border-r border-[#2d2d30] flex flex-col items-center py-4 space-y-4">
          <Files className="w-6 h-6 text-white cursor-pointer hover:text-blue-400 transition-colors" />
          <Search className="w-6 h-6 text-gray-400 cursor-pointer hover:text-blue-400 transition-colors" />
          <GitBranch className="w-6 h-6 text-gray-400 cursor-pointer hover:text-blue-400 transition-colors" />
          <Package className="w-6 h-6 text-gray-400 cursor-pointer hover:text-blue-400 transition-colors" />
        </div>

        {/* File Explorer */}
        <div className="w-64 bg-[#252526] border-r border-[#2d2d30] flex flex-col">
          <div className="px-4 py-2 text-xs font-semibold text-gray-300 uppercase tracking-wide border-b border-[#2d2d30]">
            Explorer
          </div>
          
          <div className="flex-1 p-2">
            <div className="space-y-1">
              <div 
                className="flex items-center space-x-1 text-sm text-gray-300 cursor-pointer hover:bg-[#2a2d2e] px-2 py-1 rounded"
                onClick={() => setFileTreeExpanded(!fileTreeExpanded)}
              >
                {fileTreeExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
                <span>flow-breaker-app</span>
              </div>
              
              {fileTreeExpanded && (
                <div className="ml-4 space-y-1">
                  <div className="flex items-center space-x-1 text-sm text-gray-400 px-2 py-1">
                    <ChevronRight className="w-4 h-4" />
                    <span>src</span>
                  </div>
                  <div className="ml-4 space-y-1">
                    <div className="text-sm text-blue-300 px-2 py-1 bg-[#094771] rounded cursor-pointer">
                      main.tsx
                    </div>
                    <div className="text-sm text-gray-400 px-2 py-1 hover:bg-[#2a2d2e] rounded cursor-pointer">
                      App.tsx
                    </div>
                    <div className="text-sm text-gray-400 px-2 py-1 hover:bg-[#2a2d2e] rounded cursor-pointer">
                      index.css
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col">
          {/* Tab Bar */}
          <div className="bg-[#2d2d30] border-b border-[#2d2d30] flex">
            <div className="flex items-center px-4 py-2 bg-[#1e1e1e] border-r border-[#2d2d30] text-sm">
              <span className="text-blue-300">main.tsx</span>
              <X className="w-4 h-4 ml-2 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 bg-[#1e1e1e] p-4 overflow-auto">
            <div className="font-mono text-sm leading-relaxed">
              <pre className="text-gray-300 whitespace-pre-wrap">
                <code>
                  {sampleCode.split('\n').map((line, index) => (
                    <div key={index} className="flex">
                      <span className="text-gray-500 w-8 text-right mr-4 select-none">
                        {index + 1}
                      </span>
                      <span 
                        className="flex-1"
                        dangerouslySetInnerHTML={{
                          __html: line
                            .replace(/import|export|from|interface|const|let|var|function|return|if|else|try|catch|finally/g, '<span class="text-purple-400">$&</span>')
                            .replace(/React|useState|useEffect/g, '<span class="text-blue-400">$&</span>')
                            .replace(/'[^']*'|"[^"]*"/g, '<span class="text-green-400">$&</span>')
                            .replace(/\/\/.*$/g, '<span class="text-gray-500">$&</span>')
                            .replace(/TODO:/g, '<span class="text-yellow-400 bg-yellow-400/20 px-1 rounded">$&</span>')
                            .replace(/\{|\}|\[|\]|\(|\)/g, '<span class="text-yellow-400">$&</span>')
                        }}
                      />
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Flow Breaker Sidebar */}
        <div className={`bg-[#252526] border-l border-[#2d2d30] transition-all duration-300 ease-in-out ${
          showSidebar ? 'w-80' : 'w-0'
        } overflow-hidden flex flex-col`}>
          {showSidebar && (
            <>
              {/* Sidebar Header */}
              <div className="px-4 py-3 border-b border-[#2d2d30] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Flow Breaker</h3>
                </div>
                <button
                  onClick={() => setShowSidebar(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Sidebar Content */}
              <div className="flex-1 overflow-auto p-4 space-y-6">
                {/* Confetti Animation */}
                {showConfetti && (
                  <div className="fixed inset-0 pointer-events-none z-50">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl animate-bounce">🎉</div>
                    </div>
                    <div className="absolute top-1/4 left-1/4 text-2xl animate-ping">✨</div>
                    <div className="absolute top-1/3 right-1/4 text-2xl animate-ping delay-100">🌟</div>
                    <div className="absolute bottom-1/3 left-1/3 text-2xl animate-ping delay-200">⭐</div>
                  </div>
                )}

                {/* Current Micro-Task */}
                {currentMicroTask && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-300 flex items-center space-x-2">
                      <Target className="w-4 h-4 text-blue-400" />
                      <span>Suggested Next Step</span>
                    </h4>
                    
                    <div className="bg-[#2d2d30] rounded-lg p-4 border border-[#464647]">
                      <div className="flex items-start space-x-3 mb-3">
                        {getTaskIcon(currentMicroTask.type)}
                        <div className="flex-1">
                          <h5 className="text-white font-medium mb-1">{currentMicroTask.title}</h5>
                          <p className="text-gray-300 text-sm mb-2">{currentMicroTask.description}</p>
                          
                          {currentMicroTask.line && (
                            <div className="flex items-center space-x-2 text-xs text-gray-400">
                              <span>{currentMicroTask.file}</span>
                              <span>•</span>
                              <span>Line {currentMicroTask.line}</span>
                            </div>
                          )}
                          
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-2 border ${getTaskTypeColor(currentMicroTask.type)}`}>
                            {currentMicroTask.type.toUpperCase()}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          onClick={handleMarkAsDone}
                          className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-2 rounded-md transition-colors duration-200"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Mark as Done ✅</span>
                        </button>
                        
                        <button
                          onClick={handleSkipTask}
                          className="flex items-center space-x-1 bg-gray-600 hover:bg-gray-700 text-white text-sm px-3 py-2 rounded-md transition-colors duration-200"
                        >
                          <ArrowRight className="w-4 h-4" />
                          <span>Skip ➡️</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-300 flex items-center space-x-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    <span>Quick Actions</span>
                  </h4>
                  
                  <div className="space-y-2">
                    <button
                      onClick={() => handleQuickAction('todos')}
                      className="w-full flex items-center space-x-2 bg-[#2d2d30] hover:bg-[#3c3c3c] text-gray-300 px-3 py-2 rounded-md transition-colors text-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-blue-400" />
                      <span>Refactor TODOs</span>
                      <span className="ml-auto text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                        {availableTasks.filter(t => t.type === 'todo').length}
                      </span>
                    </button>
                    
                    <button
                      onClick={() => handleQuickAction('test')}
                      className="w-full flex items-center space-x-2 bg-[#2d2d30] hover:bg-[#3c3c3c] text-gray-300 px-3 py-2 rounded-md transition-colors text-sm"
                    >
                      <TestTube className="w-4 h-4 text-green-400" />
                      <span>Run Small Test</span>
                      <span className="ml-auto text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">
                        {availableTasks.filter(t => t.type === 'test').length}
                      </span>
                    </button>
                    
                    <button
                      onClick={() => handleQuickAction('refactor')}
                      className="w-full flex items-center space-x-2 bg-[#2d2d30] hover:bg-[#3c3c3c] text-gray-300 px-3 py-2 rounded-md transition-colors text-sm"
                    >
                      <RefreshCw className="w-4 h-4 text-purple-400" />
                      <span>Quick Refactor</span>
                      <span className="ml-auto text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                        {availableTasks.filter(t => t.type === 'refactor').length}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Mini Progress Tracker */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-300 flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-green-400" />
                    <span>Today's Progress</span>
                  </h4>
                  
                  <div className="bg-[#2d2d30] rounded-lg p-4 border border-[#464647] space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-300">Small wins completed</span>
                      </div>
                      <span className="text-lg font-bold text-green-400">{completedTasksToday}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <span className="text-sm text-gray-300">Time since last win</span>
                      </div>
                      <span className="text-sm text-gray-400">{timeSinceLastWin} mins</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <span className="text-sm text-gray-300">Momentum streak</span>
                      </div>
                      <span className="text-sm text-orange-400">{momentumStreak} days</span>
                    </div>
                  </div>
                </div>

                {/* Encouragement */}
                {completedTasksToday > 0 && (
                  <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg p-4 border border-green-500/30">
                    <div className="flex items-center space-x-2 mb-2">
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-semibold text-white">You're on fire! 🔥</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      {completedTasksToday === 1 
                        ? "Great start! One small win leads to another." 
                        : `${completedTasksToday} wins today! You're back in flow!`}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Nudge Popup */}
      {showNudge && (
        <div className="fixed bottom-6 right-6 bg-[#2d2d30] border border-[#464647] rounded-lg shadow-2xl p-6 max-w-sm z-50 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4 text-white" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-white font-semibold mb-2">Stuck for a while?</h3>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                It seems like you've been idle. Want to break the loop and regain focus?
              </p>
              
              <div className="flex space-x-2">
                <button
                  onClick={handleAcceptNudge}
                  className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white text-sm px-3 py-2 rounded-md transition-colors duration-200"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Yes, Break It</span>
                </button>
                
                <button
                  onClick={handleIgnoreNudge}
                  className="flex items-center space-x-1 bg-gray-600 hover:bg-gray-700 text-white text-sm px-3 py-2 rounded-md transition-colors duration-200"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Ignore</span>
                </button>
              </div>
            </div>
            
            <button
              onClick={() => setShowNudge(false)}
              className="text-gray-400 hover:text-white flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={handleCloseToast}
      />
    </div>
  );
};

export default VSCodeSimulation;