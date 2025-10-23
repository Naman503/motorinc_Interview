import { View, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { ThemedText } from './themed-text';

type AgentFilterProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  resultsCount: number;
  totalCount: number;
};

export function AgentFilter({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  resultsCount,
  totalCount,
}: AgentFilterProps) {
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);

  const filterOptions = [
    { label: 'All Statuses', value: 'All' },
    { label: 'On Route', value: 'On Route' },
    { label: 'Delivered', value: 'Delivered' },
    { label: 'Idle', value: 'Idle' },
  ];

  return (
    <View style={styles.filterSection}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or agent ID..."
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholderTextColor="#999"
        />
      </View>

      {/* Status Filter */}
      <View style={styles.filterContainer}>
        <ThemedText style={styles.filterLabel}>Filter by Status:</ThemedText>
        <DropDownPicker
          open={filterDropdownOpen}
          value={statusFilter}
          items={filterOptions}
          setOpen={setFilterDropdownOpen}
          setValue={(callback) => {
            const newValue = typeof callback === 'function' 
              ? callback(statusFilter)
              : callback;
            onStatusFilterChange(newValue);
          }}
          style={styles.filterDropdown}
          dropDownContainerStyle={styles.filterDropdownList}
          zIndex={3000}
          zIndexInverse={2000}
        />
      </View>

      {/* Results Count */}
      <ThemedText style={styles.resultsCount}>
        Showing {resultsCount} of {totalCount} agents
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  filterSection: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 5000
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    height: 52,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#f9fafb',
    color: '#111827',
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
    color: '#374151',
    letterSpacing: 0.3,
  },
  filterDropdown: {
    borderColor: '#e5e7eb',
    borderWidth: 2,
    borderRadius: 12,
    height: 52,
    backgroundColor: '#f9fafb',
  },
  filterDropdownList: {
    borderColor: '#e5e7eb',
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
  },
  resultsCount: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
