import { View, StyleSheet } from 'react-native';
import { useState } from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { ThemedText } from './themed-text';
import { Agent } from '@/types/agent';

type AgentCardProps = {
  agent: Agent;
  onStatusChange: (agentId: string, newStatus: string) => void;
  zIndex: number;
  zIndexInverse: number;
};

export function AgentCard({ agent, onStatusChange, zIndex, zIndexInverse }: AgentCardProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const statusOptions = [
    { label: 'On Route', value: 'On Route' },
    { label: 'Delivered', value: 'Delivered' },
    { label: 'Idle', value: 'Idle' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Route':
        return '#3b82f6'; // Blue
      case 'Delivered':
        return '#10b981'; // Green
      case 'Idle':
        return '#f59e0b'; // Amber
      default:
        return '#6b7280'; // Gray
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'On Route':
        return '#dbeafe';
      case 'Delivered':
        return '#d1fae5';
      case 'Idle':
        return '#fef3c7';
      default:
        return '#f3f4f6';
    }
  };

  return (
    <View style={styles.agentCard}>
      <View style={styles.cardHeader}>
        <View style={styles.agentInfo}>
          <ThemedText style={styles.agentName}>{agent.name}</ThemedText>
          <ThemedText style={styles.agentId}>{agent.id}</ThemedText>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(agent.status) }]}>
          <ThemedText style={[styles.statusText, { color: getStatusColor(agent.status) }]}>
            {agent.status}
          </ThemedText>
        </View>
      </View>

      <View style={styles.timeContainer}>
        <ThemedText style={styles.timeLabel}>Last updated:</ThemedText>
        <ThemedText style={styles.timeValue}>{agent.lastUpdated}</ThemedText>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.dropdownContainer}>
        <ThemedText style={styles.dropdownLabel}>Change Status</ThemedText>
        <DropDownPicker
          open={dropdownOpen}
          value={agent.status}
          items={statusOptions}
          setOpen={setDropdownOpen}
          setValue={(callback) => {
            const newValue = typeof callback === 'function' 
              ? callback(agent.status)
              : callback;
            onStatusChange(agent.id, newValue);
          }}
          placeholder="Select status"
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropdownList}
          textStyle={styles.dropdownText}
          zIndex={zIndex}
          zIndexInverse={zIndexInverse}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  agentCard: {
    padding: 18,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  agentInfo: {
    flex: 1,
  },
  agentName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: '#111827',
    letterSpacing: 0.2,
  },
  agentId: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 8,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timeLabel: {
    fontSize: 13,
    color: '#9ca3af',
    marginRight: 6,
  },
  timeValue: {
    fontSize: 13,
    color: '#4b5563',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginBottom: 16,
  },
  dropdownContainer: {
    zIndex: 17000,
    elevation: 5,
    
  },
  dropdownLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
    color: '#374151',
    letterSpacing: 0.3,
  },
  dropdown: {
    borderColor: '#e5e7eb',
    borderWidth: 2,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    minHeight: 50,
    zIndex: 17000
  },
  dropdownList: {
    borderColor: '#e5e7eb',
    borderRadius: 12,
    backgroundColor: '#fff',
    zIndex: 16000
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
});
