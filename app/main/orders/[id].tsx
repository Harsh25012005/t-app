import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Clock,
  DollarSign,
  MapPin,
  Package,
  Phone,
  User,
} from 'lucide-react-native';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData } from '@/context/AppDataContext';

export default function OrderDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { orders, clients, updateOrder } = useAppData();

  const order = orders.find(o => o.id === id);
  const client = order ? clients.find(c => c.id === order.clientId) : null;

  if (!order) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top']}>
        <View className="flex-1 items-center justify-center p-10">
          <AlertCircle size={64} color="rgb(156, 163, 175)" />
          <Text className="text-xl font-semibold text-foreground mt-4 mb-6 font-sans">Order not found</Text>
          <Pressable className="bg-primary rounded-xl px-6 py-3" onPress={() => router.back()}>
            <Text className="text-base font-semibold text-white font-sans">Go Back</Text>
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'delivered':
        return 'rgb(16, 185, 129)'; // success color
      case 'processing':
        return 'rgb(245, 158, 11)'; // warning color
      case 'pending':
        return 'rgb(107, 114, 128)'; // muted color
      default:
        return 'rgb(107, 114, 128)';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const handleStatusUpdate = () => {
    const statusOptions = [
      { text: 'Pending', value: 'pending' as const },
      { text: 'Processing', value: 'processing' as const },
      { text: 'Completed', value: 'completed' as const },
      { text: 'Delivered', value: 'delivered' as const },
    ];

    Alert.alert(
      'Update Status',
      'Select new order status',
      [
        ...statusOptions.map(option => ({
          text: option.text,
          onPress: () => updateOrder(order.id, { status: option.value }),
        })),
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const daysUntilDelivery = Math.ceil(
    (new Date(order.deliveryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-row items-center justify-between p-4 bg-card border-b border-border">
        <Pressable className="w-10 h-10 items-center justify-center" onPress={() => router.back()}>
          <ArrowLeft size={24} color="rgb(23, 23, 23)" />
        </Pressable>
        <Text className="text-lg font-semibold text-foreground font-sans">Order Details</Text>
        <View className="w-10 h-10" />
      </View>

      <ScrollView contentContainerClassName="p-5 pb-10">
        <View className="flex-row justify-between items-center mb-5">
          <View className="flex-row items-center gap-2">
            <View 
              className="px-4 py-2 rounded-lg"
              style={{ backgroundColor: getStatusColor(order.status) + '20' }}
            >
              <Text 
                className="text-sm font-semibold font-sans"
                style={{ color: getStatusColor(order.status) }}
              >
                {getStatusLabel(order.status)}
              </Text>
            </View>
            {order.priority === 'urgent' && (
              <View className="bg-destructive/20 px-3 py-1.5 rounded-lg">
                <Text className="text-xs font-bold text-destructive font-sans">URGENT</Text>
              </View>
            )}
          </View>
          <Pressable className="bg-primary px-4 py-2.5 rounded-lg" onPress={handleStatusUpdate}>
            <Text className="text-sm font-semibold text-white font-sans">Update Status</Text>
          </Pressable>
        </View>

        <View className="bg-card rounded-2xl p-4 mb-5 border border-border">
          <View className="flex-row items-center gap-3">
            <Clock size={24} color="rgb(79, 70, 229)" />
            <View className="flex-1">
              <Text className="text-[13px] text-muted-foreground mb-1 font-sans">Delivery Date</Text>
              <Text className="text-lg font-semibold text-foreground font-sans">{formatDate(order.deliveryDate)}</Text>
            </View>
          </View>
          {daysUntilDelivery >= 0 && order.status !== 'completed' && order.status !== 'delivered' && (
            <View 
              className="mt-3 p-2.5 rounded-lg"
              style={{ backgroundColor: daysUntilDelivery <= 2 ? 'rgb(202, 50, 20)' + '20' : 'rgb(245, 158, 11)' + '20' }}
            >
              <Text 
                className="text-[13px] font-semibold text-center font-sans"
                style={{ color: daysUntilDelivery <= 2 ? 'rgb(202, 50, 20)' : 'rgb(245, 158, 11)' }}
              >
                {daysUntilDelivery === 0 ? 'Due today!' : `${daysUntilDelivery} days remaining`}
              </Text>
            </View>
          )}
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Client Information</Text>
          <Pressable
            className="flex-row items-center bg-card rounded-2xl p-4 border border-border"
            onPress={() => client && router.push(`/main/clients/${client.id}` as any)}
          >
            <View className="w-14 h-14 rounded-xl bg-primary/20 items-center justify-center mr-3">
              <User size={28} color="rgb(79, 70, 229)" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-foreground mb-1.5 font-sans">{order.clientName}</Text>
              <View className="flex-row items-center gap-1.5 mb-1">
                <Phone size={14} color="rgb(107, 114, 128)" />
                <Text className="text-[13px] text-muted-foreground font-sans">{order.clientMobile}</Text>
              </View>
              {client?.address && (
                <View className="flex-row items-center gap-1.5">
                  <MapPin size={14} color="rgb(107, 114, 128)" />
                  <Text className="text-[13px] text-muted-foreground font-sans" numberOfLines={1}>
                    {client.address}
                  </Text>
                </View>
              )}
            </View>
            <ChevronRight size={20} color="rgb(107, 114, 128)" />
          </Pressable>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Order Items</Text>
          {order.items.map((item, index) => (
            <View key={item.id} className="bg-card rounded-2xl p-4 mb-3 border border-border">
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center gap-1.5 bg-primary/20 px-3 py-1.5 rounded-lg">
                  <Package size={16} color="rgb(79, 70, 229)" />
                  <Text className="text-[13px] font-semibold text-primary font-sans">
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </Text>
                </View>
                <Text className="text-[13px] text-muted-foreground font-sans">Item {index + 1}</Text>
              </View>

              <View className="gap-2 mb-3">
                <View className="flex-row justify-between items-center">
                  <Text className="text-sm text-muted-foreground font-sans">Cloth Type:</Text>
                  <Text className="text-sm font-medium text-foreground font-sans">{item.clothType}</Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <Text className="text-sm text-muted-foreground font-sans">Quantity:</Text>
                  <Text className="text-sm font-medium text-foreground font-sans">{item.quantity} piece(s)</Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <Text className="text-sm text-muted-foreground font-sans">Price per piece:</Text>
                  <Text className="text-sm font-medium text-foreground font-sans">{formatCurrency(item.price)}</Text>
                </View>
              </View>

              <View className="flex-row justify-between items-center pt-3 border-t border-border/50">
                <Text className="text-sm font-medium text-muted-foreground font-sans">Item Total</Text>
                <Text className="text-lg font-bold text-foreground font-sans">{formatCurrency(item.price * item.quantity)}</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Payment Details</Text>
          <View className="bg-card rounded-2xl p-4 border border-border">
            <View className="flex-row justify-between items-center py-2">
              <Text className="text-sm text-muted-foreground font-sans">Total Amount</Text>
              <Text className="text-base font-semibold text-foreground font-sans">{formatCurrency(order.totalAmount)}</Text>
            </View>
            <View className="flex-row justify-between items-center py-2">
              <Text className="text-sm text-muted-foreground font-sans">Advance Paid</Text>
              <Text className="text-base font-semibold text-chart-5 font-sans">
                {formatCurrency(order.advancePayment)}
              </Text>
            </View>
            <View className="flex-row justify-between items-center pt-3 mt-1 border-t border-border/50">
              <Text className="text-base font-semibold text-foreground font-sans">Pending Amount</Text>
              <Text 
                className="text-[22px] font-bold font-sans"
                style={{ color: order.pendingAmount > 0 ? 'rgb(202, 50, 20)' : 'rgb(16, 185, 129)' }}
              >
                {formatCurrency(order.pendingAmount)}
              </Text>
            </View>

            {order.paymentMode && (
              <View className="flex-row items-center gap-1.5 mt-3 pt-3 border-t border-border/50">
                <DollarSign size={16} color="rgb(107, 114, 128)" />
                <Text className="text-[13px] text-muted-foreground font-sans">
                  Payment Mode: {order.paymentMode.toUpperCase()}
                </Text>
              </View>
            )}
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Order Timeline</Text>
          <View className="bg-card rounded-2xl p-4 border border-border">
            <View className="flex-row items-start py-2">
              <View className="w-3 h-3 rounded-full bg-primary mr-3 mt-1" />
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1 font-sans">Order Placed</Text>
                <Text className="text-[13px] text-muted-foreground font-sans">{formatDate(order.orderDate)}</Text>
              </View>
            </View>
            <View className="flex-row items-start py-2">
              <View 
                className="w-3 h-3 rounded-full mr-3 mt-1"
                style={{ backgroundColor: order.status === 'delivered' ? 'rgb(16, 185, 129)' : 'rgb(223, 223, 223)' }}
              />
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1 font-sans">Expected Delivery</Text>
                <Text className="text-[13px] text-muted-foreground font-sans">{formatDate(order.deliveryDate)}</Text>
              </View>
            </View>
          </View>
        </View>

        {order.notes && (
          <View className="mb-6">
            <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Notes</Text>
            <View className="bg-card rounded-2xl p-4 border border-border">
              <Text className="text-sm text-muted-foreground leading-5 font-sans">{order.notes}</Text>
            </View>
          </View>
        )}

        <View className="gap-3 mt-2">
          {order.pendingAmount > 0 && (
            <Pressable
              className="bg-primary rounded-xl p-4 items-center"
              onPress={() => Alert.alert('Add Payment', 'Payment functionality coming soon')}
            >
              <Text className="text-base font-semibold text-white font-sans">Add Payment</Text>
            </Pressable>
          )}
          <Pressable
            className="bg-transparent border border-primary rounded-xl p-4 items-center"
            onPress={() => Alert.alert('Generate Invoice', 'Invoice generation coming soon')}
          >
            <Text className="text-base font-semibold text-primary font-sans">
              Generate Invoice
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}