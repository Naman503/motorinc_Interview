import { View, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';

type EmptyStateProps = {
  message?: string;
};

export function EmptyState({ message = 'No agents found' }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <ThemedText style={styles.icon}>🔍</ThemedText>
      </View>
      <ThemedText style={styles.message}>{message}</ThemedText>
      <ThemedText style={styles.subtitle}>
        Try adjusting your search or filters
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 40,
  },
  message: {
    fontSize: 20,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#9ca3af',
    textAlign: 'center',
  },
});
