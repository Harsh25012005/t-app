import { useRouter } from 'expo-router';
import { Plus, User } from 'lucide-react-native';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomTabBar from '@/components/BottomTabBar';
import { useAppData } from '@/context/AppDataContext';
import { Client } from '@/types';

export default function ClientsScreen() {
  const router = useRouter();
  const { clients } = useAppData();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short',
      year: 'numeric'
    });
  };

  const renderClient = ({ item }: { item: Client }) => (
    <Pressable
      style={styles.clientCard}
      onPress={() => router.push(`/main/clients/${item.id}` as any)}
    >
      <View style={styles.clientIcon}>
        <User size={24} color="#4F46E5" />
      </View>
      <View style={styles.clientInfo}>
        <View style={styles.clientHeader}>
          <Text style={styles.clientName}>{item.name}</Text>
          {item.isFavorite && <Text style={styles.favoriteIcon}>★</Text>}
        </View>
        <Text style={styles.clientPhone}>{item.mobileNumber}</Text>
        <Text style={styles.clientAddress} numberOfLines={1}>{item.address}</Text>
        <Text style={styles.clientDate}>Last visit: {formatDate(item.lastMeetDate)}</Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Clients</Text>
        <Pressable
          style={styles.addButton}
          onPress={() => router.push('/main/clients/add' as any)}
        >
          <Plus size={24} color="#FFFFFF" />
        </Pressable>
      </View>

      <FlatList
        data={clients}
        renderItem={renderClient}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <User size={64} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No clients found</Text>
            <Text style={styles.emptySubtitle}>Add your first client to get started</Text>
          </View>
        }
      />

      <BottomTabBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: 24,
    paddingTop: 0,
  },
  clientCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  clientIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  clientInfo: {
    flex: 1,
  },
  clientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    flex: 1,
  },
  favoriteIcon: {
    fontSize: 18,
    color: '#F59E0B',
  },
  clientPhone: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  clientAddress: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  clientDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 280,
  },
});