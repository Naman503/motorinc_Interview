import { StyleSheet } from 'react-native';
import { useState, useMemo } from 'react';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';

import { ThemedView } from '@/components/themed-view';
import { AgentCard } from '@/components/agent-card';
import { AgentFilter } from '@/components/agent-filter';
import { EmptyState } from '@/components/empty-state';
import deliveryAgentsData from '@/scripts/api';
import { Agent } from '@/types/agent';

export default function ModalScreen() {
  // State for agents data
  const [agents, setAgents] = useState<Agent[]>(deliveryAgentsData);
  
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const handleStatusChange = (agentId: string, newStatus: string) => {
    // Update the agents state with new status
    setAgents(prevAgents => 
      prevAgents.map(agent => 
        agent.id === agentId 
          ? { 
              ...agent, 
              status: newStatus, 
              lastUpdated: 'Just now',
              timestamp: new Date().toISOString()
            }
          : agent
      )
    );
    
    // Simulate API call
    console.log(`Updating agent ${agentId} status to ${newStatus}`);
  };

  // Filter and search logic
  const filteredAgents = useMemo(() => {
    return agents.filter(agent => {
      // Apply status filter
      const matchesStatus = statusFilter === 'All' || agent.status === statusFilter;
      
      // Apply search query (search by name or agent ID)
      const matchesSearch = searchQuery === '' || 
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesStatus && matchesSearch;
    });
  }, [agents, statusFilter, searchQuery]);

  return (
      <GestureHandlerRootView style={{ flex: 1 }}>


    <ThemedView style={styles.container}>
      {/* Filter Section */}
      <AgentFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        resultsCount={filteredAgents.length}
        totalCount={agents.length}
      />

      {/* Agents List */}
      <FlatList
        data={filteredAgents}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <AgentCard
            agent={item}
            onStatusChange={handleStatusChange}
            zIndex={2000}
            zIndexInverse={filteredAgents.length - index}
          />
        )}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={filteredAgents.length === 0 ? styles.emptyListContent : styles.listContent}
      />
    </ThemedView>
          </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
    marginTop: 40
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyListContent: {
    flexGrow: 1,
  },
});
