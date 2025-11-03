import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Edit2,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Ruler,
  Star,
  Trash2,
  User,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData } from '@/context/AppDataContext';

export default function ClientDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { clients, orders, deleteClient, updateClient } = useAppData();

  const client = clients.find(c => c.id === id);
  const clientOrders = orders.filter(o => o.clientId === id);

  const [selectedTab, setSelectedTab] = useState<'info' | 'measurements' | 'orders'>('info');

  if (!client) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top']}>
        <View className="flex-1 items-center justify-center p-10">
          <AlertCircle size={64} color="rgb(156, 163, 175)" />
          <Text className="text-xl font-semibold text-foreground mt-4 mb-6 font-sans">Client not found</Text>
          <Pressable className="bg-primary rounded-xl px-6 py-3" onPress={() => router.back()}>
            <Text className="text-base font-semibold text-primary-foreground font-sans">Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Client',
      'Are you sure you want to delete this client? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteClient(client.id);
            router.back();
          },
        },
      ]
    );
  };

  const toggleFavorite = () => {
    updateClient(client.id, { isFavorite: !client.isFavorite });
  };

  const totalOrders = clientOrders.length;
  const totalSpent = clientOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const pendingPayments = clientOrders.reduce((sum, order) => sum + order.pendingAmount, 0);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-row justify-between items-center p-4 bg-card border-b border-border">
        <Pressable className="w-10 h-10 items-center justify-center" onPress={() => router.back()}>
          <ArrowLeft size={24} color="rgb(23, 23, 23)" />
        </Pressable>
        <View className="flex-row gap-2">
          <Pressable className="w-10 h-10 items-center justify-center" onPress={toggleFavorite}>
            <Star
              size={24}
              color={client.isFavorite ? "rgb(245, 158, 11)" : "rgb(107, 114, 128)"}
              fill={client.isFavorite ? "rgb(245, 158, 11)" : 'transparent'}
            />
          </Pressable>
          <Pressable className="w-10 h-10 items-center justify-center" onPress={handleDelete}>
            <Trash2 size={24} color="rgb(202, 50, 20)" />
          </Pressable>
        </View>
      </View>

      <ScrollView className="pb-10">
        <View className="items-center p-6 bg-card">
          <View className="w-25 h-25 rounded-full bg-primary/20 items-center justify-center mb-4">
            <User size={48} color="rgb(79, 70, 229)" />
          </View>
          <Text className="text-2xl font-bold text-foreground mb-2 font-sans">{client.name}</Text>
          {client.isFavorite && (
            <View className="flex-row items-center gap-1.5 bg-accent px-3 py-1.5 rounded-lg">
              <Star size={14} color="rgb(245, 158, 11)" fill="rgb(245, 158, 11)" />
              <Text className="text-sm font-semibold text-accent-foreground font-sans">Favorite Client</Text>
            </View>
          )}
        </View>

        <View className="flex-row p-5 gap-3">
          <View className="flex-1 bg-card rounded-2xl p-4 items-center border border-border">
            <Package size={24} color="rgb(79, 70, 229)" />
            <Text className="text-xl font-bold text-foreground mt-2 mb-1 font-sans">{totalOrders}</Text>
            <Text className="text-xs text-muted-foreground font-sans">Orders</Text>
          </View>
          <View className="flex-1 bg-card rounded-2xl p-4 items-center border border-border">
            <Text className="text-xl font-bold text-foreground mt-2 mb-1 font-sans">{formatCurrency(totalSpent)}</Text>
            <Text className="text-xs text-muted-foreground font-sans">Total Spent</Text>
          </View>
          <View className="flex-1 bg-card rounded-2xl p-4 items-center border border-border">
            <Text className={`text-xl font-bold mt-2 mb-1 font-sans ${pendingPayments > 0 ? 'text-destructive' : 'text-chart-5'}`}>
              {formatCurrency(pendingPayments)}
            </Text>
            <Text className="text-xs text-muted-foreground font-sans">Pending</Text>
          </View>
        </View>

        <View className="flex-row px-5 mb-5 gap-2">
          <Pressable
            className={`flex-1 py-3 rounded-xl items-center border ${selectedTab === 'info' ? 'bg-primary border-primary' : 'bg-card border-border'}`}
            onPress={() => setSelectedTab('info')}
          >
            <Text className={`text-sm font-semibold font-sans ${selectedTab === 'info' ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
              Info
            </Text>
          </Pressable>
          <Pressable
            className={`flex-1 py-3 rounded-xl items-center border ${selectedTab === 'measurements' ? 'bg-primary border-primary' : 'bg-card border-border'}`}
            onPress={() => setSelectedTab('measurements')}
          >
            <Text className={`text-sm font-semibold font-sans ${selectedTab === 'measurements' ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
              Measurements
            </Text>
          </Pressable>
          <Pressable
            className={`flex-1 py-3 rounded-xl items-center border ${selectedTab === 'orders' ? 'bg-primary border-primary' : 'bg-card border-border'}`}
            onPress={() => setSelectedTab('orders')}
          >
            <Text className={`text-sm font-semibold font-sans ${selectedTab === 'orders' ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
              Orders
            </Text>
          </Pressable>
        </View>

        {selectedTab === 'info' && (
          <View className="px-5">
            <View className="bg-card rounded-2xl p-4 border border-border mb-4">
              <View className="flex-row py-3 border-b border-border/50">
                <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                  <Phone size={20} color="rgb(79, 70, 229)" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm text-muted-foreground mb-1 font-sans">Mobile Number</Text>
                  <Text className="text-base font-medium text-foreground font-sans">{client.mobileNumber}</Text>
                </View>
              </View>

              {client.whatsappNumber && (
                <View className="flex-row py-3 border-b border-border/50">
                  <View className="w-10 h-10 rounded-lg bg-chart-5/10 items-center justify-center mr-3">
                    <MessageCircle size={20} color="rgb(16, 185, 129)" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm text-muted-foreground mb-1 font-sans">WhatsApp</Text>
                    <Text className="text-base font-medium text-foreground font-sans">{client.whatsappNumber}</Text>
                  </View>
                </View>
              )}

              {client.email && (
                <View className="flex-row py-3 border-b border-border/50">
                  <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                    <Mail size={20} color="rgb(79, 70, 229)" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm text-muted-foreground mb-1 font-sans">Email</Text>
                    <Text className="text-base font-medium text-foreground font-sans">{client.email}</Text>
                  </View>
                </View>
              )}

              <View className="flex-row py-3 border-b border-border/50">
                <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                  <MapPin size={20} color="rgb(79, 70, 229)" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm text-muted-foreground mb-1 font-sans">Address</Text>
                  <Text className="text-base font-medium text-foreground font-sans">{client.address}</Text>
                </View>
              </View>

              <View className="flex-row py-3 border-b border-border/50">
                <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                  <Calendar size={20} color="rgb(79, 70, 229)" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm text-muted-foreground mb-1 font-sans">First Visit</Text>
                  <Text className="text-base font-medium text-foreground font-sans">{formatDate(client.firstMeetDate)}</Text>
                </View>
              </View>

              <View className="flex-row py-3">
                <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                  <Calendar size={20} color="rgb(79, 70, 229)" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm text-muted-foreground mb-1 font-sans">Last Visit</Text>
                  <Text className="text-base font-medium text-foreground font-sans">{formatDate(client.lastMeetDate)}</Text>
                </View>
              </View>
            </View>

            {client.notes && (
              <View className="bg-card rounded-2xl p-4 border border-border mb-4">
                <Text className="text-lg font-semibold text-foreground mb-2 font-sans">Notes</Text>
                <Text className="text-sm text-muted-foreground leading-5 font-sans">{client.notes}</Text>
              </View>
            )}

            <Pressable className="flex-row bg-primary rounded-xl p-4 items-center justify-center gap-2" onPress={() => Alert.alert('Edit', 'Edit functionality coming soon')}>
              <Edit2 size={20} color="rgb(255, 255, 255)" />
              <Text className="text-base font-semibold text-primary-foreground font-sans">Edit Client</Text>
            </Pressable>
          </View>
        )}

        {selectedTab === 'measurements' && (
          <View className="px-5">
            <View className="items-center justify-center py-15">
              <Ruler size={64} color="rgb(156, 163, 175)" />
              <Text className="text-xl font-semibold text-foreground mt-4 mb-2 font-sans">No measurements available</Text>
              <Text className="text-sm text-muted-foreground text-center font-sans">
                Edit client to add measurements
              </Text>
            </View>
          </View>
        )}

        {selectedTab === 'orders' && (
          <View className="px-5">
            {clientOrders.length > 0 ? (
              clientOrders.map(order => (
                <Pressable
                  key={order.id}
                  className="bg-card rounded-2xl p-4 mb-3 border border-border"
                  onPress={() => router.push(`/main/orders/${order.id}` as any)}
                >
                  <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-sm text-muted-foreground font-sans">{formatDate(order.orderDate)}</Text>
                    <View className="px-2.5 py-1 rounded-md" style={{ backgroundColor: getStatusColor(order.status) + '20' }}>
                      <Text className="text-xs font-semibold font-sans" style={{ color: getStatusColor(order.status) }}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                  <Text className="text-2xl font-bold text-foreground mb-1 font-sans">{formatCurrency(order.totalAmount)}</Text>
                  {order.pendingAmount > 0 && (
                    <Text className="text-sm text-destructive mb-2 font-sans">
                      Pending: {formatCurrency(order.pendingAmount)}
                    </Text>
                  )}
                  <Text className="text-sm text-muted-foreground font-sans">Delivery: {formatDate(order.deliveryDate)}</Text>
                </Pressable>
              ))
            ) : (
              <View className="items-center justify-center py-15">
                <Package size={64} color="rgb(156, 163, 175)" />
                <Text className="text-xl font-semibold text-foreground mt-4 mb-2 font-sans">No orders yet</Text>
                <Text className="text-sm text-muted-foreground text-center font-sans">
                  This client has not placed any orders
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'completed':
    case 'delivered':
      return 'rgb(16, 185, 129)';
    case 'processing':
      return 'rgb(245, 158, 11)';
    case 'pending':
      return 'rgb(107, 114, 128)';
    default:
      return 'rgb(107, 114, 128)';
  }
}