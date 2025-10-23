export type Agent = {
  id: string;
  name: string;
  status: string;
  lastUpdated: string;
  timestamp: string;
};

export type AgentStatus = 'On Route' | 'Delivered' | 'Idle';
