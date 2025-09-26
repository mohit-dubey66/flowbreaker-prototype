import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActivity } from '../contexts/ActivityContext';
import Toast from './Toast';
import { ArrowLeft, Hash, Users, Bell, Search, MoreVertical, Zap, CheckCircle, XCircle, Activity, X, ArrowRight, Clock, Calendar, ChevronRight, Target, TrendingUp, Lightbulb, Sparkles, Trophy, MessageCircle, GitCommitVertical as GitCommit, TestTube } from 'lucide-react';

interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isBot?: boolean;
  buttons?: Array<{
    id: string;
    text: string;
    type: 'accept' | 'ignore' | 'done' | 'skip' | 'plan';
  }>;
}

interface SchedulingModalProps {
  isOpen: boolean;
  task: string;
  onClose: () => void;
  onSchedule: (timeframe: string) => void;
}

const SchedulingModal: React.FC<SchedulingModalProps> = ({ isOpen, task, onClose, onSchedule }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('Today PM');

  if (!isOpen) return null;

  const timeframes = ['Today PM', 'Tomorrow', 'Next Week'];

  const handleSchedule = () => {
    onSchedule(selectedTimeframe);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Schedule Task</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-gray-600 mb-4">
          When would you like to work on: <span className="font-medium">"{task}"</span>?
        </p>
        
        <div className="space-y-2 mb-6">
          {timeframes.map((timeframe) => (
            <label key={timeframe} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="timeframe"
                value={timeframe}
                checked={selectedTimeframe === timeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="text-blue-600"
              />
              <span className="text-gray-700">{timeframe}</span>
            </label>
          ))}
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={handleSchedule}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Schedule Task
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const SlackSimulation: React.FC = () => {
  const navigate = useNavigate();
  const { addActivity, activities } = useActivity();
  const [messages, setMessages] = useState<Message[]>([]);
  const [nudgeSent, setNudgeSent] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [currentSuggestedTask, setCurrentSuggestedTask] = useState('');
  const [showSchedulingModal, setShowSchedulingModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [completedTasksToday, setCompletedTasksToday] = useState(0);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning'; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  // Mock chat history - these would be the recent messages that inform task suggestions
  const mockChatHistory = [
    {
      id: 'history-1',
      sender: 'Alice',
      avatar: 'A',
      content: 'Did you push the latest API changes?',
      timestamp: '9:45 AM'
    },
    {
      id: 'history-2',
      sender: 'PM',
      avatar: 'PM',
      content: 'Reminder → We need test cases for login flow.',
      timestamp: '10:12 AM'
    },
    {
      id: 'history-3',
      sender: 'Bob',
      avatar: 'B',
      content: 'Can you update the config by today?',
      timestamp: '10:28 AM'
    }
  ];

  // Task suggestions mapped to chat history
  const taskSuggestions = [
    'Write test cases for the login flow',
    'Push the latest API changes',
    'Update the config file'
  ];

  // Calculate today's completed tasks from activities
  useEffect(() => {
    const today = new Date().toDateString();
    const todayCompletions = activities.filter(activity => 
      activity.action === 'Micro-task completed' && 
      activity.source === 'Slack' &&
      new Date(activity.createdAt).toDateString() === today
    ).length;
    setCompletedTasksToday(todayCompletions);
  }, [activities]);

  // Load initial chat history
  useEffect(() => {
    setMessages(mockChatHistory);
  }, []);

  // Send initial nudge after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!nudgeSent) {
        const nudgeMessage: Message = {
          id: 'nudge-1',
          sender: 'Flow Breaker Bot',
          avatar: '⚡',
          content: `Hey John 👋 You've been quiet for a bit.\nWant me to help you break the loop with a quick win?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isBot: true,
          buttons: [
            { id: 'accept', text: '✅ Accept', type: 'accept' },
            { id: 'ignore', text: '❌ Ignore', type: 'ignore' }
          ]
        };
        
        setMessages(prev => [...prev, nudgeMessage]);
        setNudgeSent(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [nudgeSent]);

  const handleBack = () => {
    navigate('/simulate');
  };

  const handleButtonClick = (messageId: string, buttonType: 'accept' | 'ignore' | 'done' | 'skip' | 'plan') => {
    // Remove buttons from the original message
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, buttons: undefined } : msg
    ));

    if (buttonType === 'accept') {
      // Analyze mock chat history and suggest a task
      const randomTask = taskSuggestions[Math.floor(Math.random() * taskSuggestions.length)];
      setCurrentSuggestedTask(randomTask);

      const analysisMessage: Message = {
        id: `analysis-${Date.now()}`,
        sender: 'Flow Breaker Bot',
        avatar: '⚡',
        content: `I noticed a few pending items from your team:\n👉 How about starting with "${randomTask}"?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isBot: true,
        buttons: [
          { id: 'done', text: 'Mark as Done ✅', type: 'done' },
          { id: 'skip', text: 'Skip for Now ➡️', type: 'skip' },
          { id: 'plan', text: 'Plan for Later 🕒', type: 'plan' }
        ]
      };

      setMessages(prev => [...prev, analysisMessage]);
      setShowSidebar(true);
      addActivity('Slack', 'Accepted');
      
      setToast({
        message: '✅ Nudge Accepted - Opening Flow Breaker sidebar...',
        type: 'success',
        isVisible: true
      });

    } else if (buttonType === 'ignore') {
      const responseMessage: Message = {
        id: `response-${Date.now()}`,
        sender: 'Flow Breaker Bot',
        avatar: '⚡',
        content: "No worries, I'll check back later 🙂",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isBot: true
      };

      setMessages(prev => [...prev, responseMessage]);
      addActivity('Slack', 'Ignored');
      
      setToast({
        message: '⚠️ Nudge Ignored in Slack',
        type: 'warning',
        isVisible: true
      });

    } else if (buttonType === 'done') {
      const completionMessage: Message = {
        id: `completion-${Date.now()}`,
        sender: 'Flow Breaker Bot',
        avatar: '⚡',
        content: `Great! Logging that you completed "${currentSuggestedTask}" 🚀`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isBot: true
      };

      setMessages(prev => [...prev, completionMessage]);
      
      // Show confetti animation
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      
      addActivity('Slack', 'Micro-task completed');
      setCompletedTasksToday(prev => prev + 1);
      
      setToast({
        message: `🚀 Task completed: ${currentSuggestedTask}`,
        type: 'success',
        isVisible: true
      });

    } else if (buttonType === 'skip') {
      // Rotate to another task
      const remainingTasks = taskSuggestions.filter(task => task !== currentSuggestedTask);
      const nextTask = remainingTasks[Math.floor(Math.random() * remainingTasks.length)];
      setCurrentSuggestedTask(nextTask);

      const skipMessage: Message = {
        id: `skip-${Date.now()}`,
        sender: 'Flow Breaker Bot',
        avatar: '⚡',
        content: `Got it, how about "${nextTask}" instead? 🙂`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isBot: true
      };

      setMessages(prev => [...prev, skipMessage]);
      addActivity('Slack', 'Micro-task skipped');
      
      setToast({
        message: '⚠️ Task skipped, showing another option',
        type: 'warning',
        isVisible: true
      });

    } else if (buttonType === 'plan') {
      setShowSchedulingModal(true);
    }
  };

  const handleScheduleTask = (timeframe: string) => {
    const scheduleMessage: Message = {
      id: `schedule-${Date.now()}`,
      sender: 'Flow Breaker Bot',
      avatar: '⚡',
      content: `Scheduled "${currentSuggestedTask}" for ${timeframe} 🗓️`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isBot: true
    };

    setMessages(prev => [...prev, scheduleMessage]);
    addActivity('Slack', 'Micro-task completed'); // Using completed for scheduled tasks in this prototype
    
    setToast({
      message: `📅 Task scheduled for ${timeframe}`,
      type: 'success',
      isVisible: true
    });
  };

  const handleCloseToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const channels = [
    { name: 'general', active: false },
    { name: 'project-alpha', active: false },
    { name: 'focus-bot', active: true }
  ];

  const getMessageAvatar = (sender: string, avatar: string) => {
    if (sender === 'Flow Breaker Bot') {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
          {avatar}
        </div>
      );
    }
    
    const colors = {
      'Alice': 'from-pink-500 to-rose-500',
      'PM': 'from-green-500 to-emerald-500',
      'Bob': 'from-orange-500 to-amber-500'
    };
    
    const colorClass = colors[sender as keyof typeof colors] || 'from-gray-500 to-slate-500';
    
    return (
      <div className={`w-10 h-10 bg-gradient-to-r ${colorClass} rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0`}>
        {avatar}
      </div>
    );
  };

  // Mock Slack-specific metrics
  const avgResponseTime = Math.max(3, Math.floor(Math.random() * 12) + 5);
  const recoveryRate = Math.max(75, Math.floor(Math.random() * 25) + 75);
  const slackTasksCompleted = activities.filter(a => a.source === 'Slack' && a.action === 'Micro-task completed').length;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden relative">
      {/* Back Button - Floating */}
      <button
        onClick={handleBack}
        className="absolute top-4 left-4 z-50 flex items-center space-x-2 text-white bg-black/20 backdrop-blur-sm px-3 py-2 rounded-lg transition-colors duration-200 hover:bg-black/30"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </button>

      {/* Slack Header */}
      <div className="bg-gradient-to-r from-[#3F0E40] to-[#611F69] text-white px-6 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-bold">Flow Breaker Slack Simulation</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <Search className="w-5 h-5 text-purple-200 hover:text-white cursor-pointer transition-colors" />
          <Bell className="w-5 h-5 text-purple-200 hover:text-white cursor-pointer transition-colors" />
          
          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="flex items-center space-x-1 text-purple-200 hover:text-white bg-purple-700/50 px-2 py-1 rounded transition-colors"
            title="Toggle Flow Breaker Sidebar"
          >
            <Zap className="w-4 h-4" />
            <span className="text-xs">Flow Breaker</span>
          </button>
          
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-semibold">
            JD
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-[#3F0E40] text-white flex flex-col">
          {/* Workspace Header */}
          <div className="px-4 py-4 border-b border-purple-600/30">
            <h2 className="font-bold text-lg">Dev Team Workspace</h2>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-purple-200">John Doe</span>
            </div>
          </div>

          {/* Channels */}
          <div className="flex-1 px-4 py-4">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-purple-200 mb-2">Channels</h3>
              <div className="space-y-1">
                {channels.map((channel) => (
                  <div
                    key={channel.name}
                    className={`flex items-center space-x-2 px-2 py-1 rounded cursor-pointer transition-colors ${
                      channel.active 
                        ? 'bg-blue-600 text-white' 
                        : 'text-purple-200 hover:bg-purple-700/50'
                    }`}
                  >
                    <Hash className="w-4 h-4" />
                    <span className="text-sm">{channel.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-purple-200 mb-2">Direct Messages</h3>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 px-2 py-1 text-purple-200 hover:bg-purple-700/50 rounded cursor-pointer transition-colors">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm">Flow Breaker Bot</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Channel Header */}
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Hash className="w-5 h-5 text-gray-600" />
              <h2 className="font-bold text-lg text-gray-900">focus-bot</h2>
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <Users className="w-4 h-4" />
                <span>5</span>
              </div>
            </div>
            <MoreVertical className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-auto px-6 py-4">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Welcome to #focus-bot</h3>
                <p className="text-gray-600 max-w-md">
                  This is where Flow Breaker will send you personalized nudges to help break procrastination loops.
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  Loading recent team activity...
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="flex items-start space-x-3">
                    {getMessageAvatar(message.sender, message.avatar)}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-gray-900">{message.sender}</span>
                        {message.isBot && (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-medium">
                            BOT
                          </span>
                        )}
                        <span className="text-sm text-gray-500">{message.timestamp}</span>
                      </div>
                      
                      <div className="text-gray-800 whitespace-pre-line mb-3">
                        {message.content}
                      </div>
                      
                      {message.buttons && (
                        <div className="flex flex-wrap gap-2">
                          {message.buttons.map((button) => (
                            <button
                              key={button.id}
                              onClick={() => handleButtonClick(message.id, button.type)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                button.type === 'accept' || button.type === 'done'
                                  ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                  : button.type === 'plan'
                                  ? 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {button.text}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-gray-50 rounded-lg px-4 py-3 text-gray-500">
                Message #focus-bot...
              </div>
            </div>
          </div>
        </div>

        {/* Flow Breaker Sidebar */}
        <div className={`bg-white border-l border-gray-200 transition-all duration-300 ease-in-out ${
          showSidebar ? 'w-80' : 'w-0'
        } overflow-hidden flex flex-col shadow-lg`}>
          {showSidebar && (
            <>
              {/* Confetti Animation */}
              {showConfetti && (
                <div className="absolute inset-0 pointer-events-none z-50">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl animate-bounce">🎉</div>
                  </div>
                  <div className="absolute top-1/4 left-1/4 text-2xl animate-ping">✨</div>
                  <div className="absolute top-1/3 right-1/4 text-2xl animate-ping delay-100">🌟</div>
                  <div className="absolute bottom-1/3 left-1/3 text-2xl animate-ping delay-200">⭐</div>
                </div>
              )}

              {/* Sidebar Header */}
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900">Flow Breaker</h3>
                </div>
                <button
                  onClick={() => setShowSidebar(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Sidebar Content */}
              <div className="flex-1 overflow-auto p-4 space-y-6">
                {/* Task Extraction from Chat History */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span>Recent Team Messages</span>
                  </h4>
                  
                  <div className="space-y-2">
                    {mockChatHistory.map((msg) => (
                      <div key={msg.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs font-medium text-gray-600">{msg.sender}</span>
                          <span className="text-xs text-gray-400">{msg.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-800">{msg.content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Current Task Suggestion */}
                {currentSuggestedTask && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                      <Target className="w-4 h-4 text-green-500" />
                      <span>Flow Breaker Suggests</span>
                    </h4>
                    
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                      <div className="flex items-start space-x-3 mb-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Target className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-2">👉 Start with:</p>
                          <h5 className="font-medium text-gray-900 mb-3">{currentSuggestedTask}</h5>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleButtonClick('sidebar-task', 'done')}
                          className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-2 rounded-md transition-colors"
                        >
                          <CheckCircle className="w-3 h-3" />
                          <span>Mark as Done ✅</span>
                        </button>
                        
                        <button
                          onClick={() => setShowSchedulingModal(true)}
                          className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-2 rounded-md transition-colors"
                        >
                          <Clock className="w-3 h-3" />
                          <span>Plan for Later 🕒</span>
                        </button>
                        
                        <button
                          onClick={() => handleButtonClick('sidebar-task', 'skip')}
                          className="flex items-center space-x-1 bg-gray-600 hover:bg-gray-700 text-white text-xs px-3 py-2 rounded-md transition-colors"
                        >
                          <ArrowRight className="w-3 h-3" />
                          <span>Skip ➡️</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <Lightbulb className="w-4 h-4 text-yellow-500" />
                    <span>Quick Actions</span>
                  </h4>
                  
                  <div className="space-y-2">
                    <button className="w-full flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-md transition-colors text-sm">
                      <GitCommit className="w-4 h-4 text-blue-500" />
                      <span>Check Pending PRs</span>
                      <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">2</span>
                    </button>
                    
                    <button className="w-full flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-md transition-colors text-sm">
                      <TestTube className="w-4 h-4 text-green-500" />
                      <span>Review Test Cases</span>
                      <span className="ml-auto text-xs bg-green-100 text-green-600 px-2 py-1 rounded">1</span>
                    </button>
                    
                    <button className="w-full flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 text-gray-700 px-3 py-2 rounded-md transition-colors text-sm">
                      <MessageCircle className="w-4 h-4 text-purple-500" />
                      <span>Follow Up Messages</span>
                      <span className="ml-auto text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">3</span>
                    </button>
                  </div>
                </div>

                {/* Mini Progress Tracker */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span>Slack Progress</span>
                  </h4>
                  
                  <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-600">Slack tasks completed</span>
                      </div>
                      <span className="text-lg font-bold text-green-600">{slackTasksCompleted}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-600">Average response time</span>
                      </div>
                      <span className="text-sm text-gray-700">{avgResponseTime} mins</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Activity className="w-4 h-4 text-purple-500" />
                        <span className="text-sm text-gray-600">Recovery rate</span>
                      </div>
                      <span className="text-sm text-purple-600">{recoveryRate}%</span>
                    </div>
                  </div>
                </div>

                {/* Motivation & Rewards */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                    <span>Motivation</span>
                  </h4>
                  
                  {completedTasksToday > 0 ? (
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-semibold text-gray-900">You nailed it! 🎉</span>
                      </div>
                      <p className="text-sm text-gray-700">
                        Team will thank you! Progress &gt; perfection 💡
                      </p>
                    </div>
                  ) : (
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Lightbulb className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-semibold text-gray-900">Ready to start? 🚀</span>
                      </div>
                      <p className="text-sm text-gray-700">
                        One small step = big momentum! Your team is counting on you.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Scheduling Modal */}
      {showSchedulingModal && (
        <SchedulingModal
          isOpen={showSchedulingModal}
          task={currentSuggestedTask}
          onClose={() => setShowSchedulingModal(false)}
          onSchedule={handleScheduleTask}
        />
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

export default SlackSimulation;