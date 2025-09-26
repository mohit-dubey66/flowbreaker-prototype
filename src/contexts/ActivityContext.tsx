import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Activity {
  id: string;
  timestamp: string;
  time: string;
  source: 'VS Code' | 'Slack';
  action: 'Accepted' | 'Ignored' | 'Micro-task completed' | 'Micro-task skipped';
  createdAt: Date;
}

interface ActivityContextType {
  activities: Activity[];
  addActivity: (source: 'VS Code' | 'Slack', action: 'Accepted' | 'Ignored' | 'Micro-task completed' | 'Micro-task skipped') => void;
  clearActivities: () => void;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export const useActivity = () => {
  const context = useContext(ActivityContext);
  if (context === undefined) {
    throw new Error('useActivity must be used within an ActivityProvider');
  }
  return context;
};

interface ActivityProviderProps {
  children: ReactNode;
}

export const ActivityProvider: React.FC<ActivityProviderProps> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>([
    // Initial mock data to show some history
    {
      id: '1',
      timestamp: new Date('2025-01-27T10:45:00').toISOString(),
      time: '10:45 AM',
      source: 'VS Code',
      action: 'Accepted',
      createdAt: new Date('2025-01-27T10:45:00')
    },
    {
      id: '2',
      timestamp: new Date('2025-01-27T11:15:00').toISOString(),
      time: '11:15 AM',
      source: 'Slack',
      action: 'Ignored',
      createdAt: new Date('2025-01-27T11:15:00')
    },
    {
      id: '3',
      timestamp: new Date('2025-01-27T11:40:00').toISOString(),
      time: '11:40 AM',
      source: 'VS Code',
      action: 'Accepted',
      createdAt: new Date('2025-01-27T11:40:00')
    },
    {
      id: '4',
      timestamp: new Date('2025-01-27T12:20:00').toISOString(),
      time: '12:20 PM',
      source: 'Slack',
      action: 'Accepted',
      createdAt: new Date('2025-01-27T12:20:00')
    },
    {
      id: '5',
      timestamp: new Date('2025-01-27T14:15:00').toISOString(),
      time: '2:15 PM',
      source: 'VS Code',
      action: 'Accepted',
      createdAt: new Date('2025-01-27T14:15:00')
    }
  ]);

  const addActivity = (source: 'VS Code' | 'Slack', action: 'Accepted' | 'Ignored' | 'Micro-task completed' | 'Micro-task skipped') => {
    const now = new Date();
    const newActivity: Activity = {
      id: Date.now().toString(),
      timestamp: now.toISOString(),
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source,
      action,
      createdAt: now
    };

    setActivities(prev => [newActivity, ...prev]);
  };

  const clearActivities = () => {
    setActivities([]);
  };

  return (
    <ActivityContext.Provider value={{ activities, addActivity, clearActivities }}>
      {children}
    </ActivityContext.Provider>
  );
};