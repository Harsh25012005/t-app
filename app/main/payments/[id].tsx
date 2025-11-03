import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  ChevronRight,
  CreditCard,
  DollarSign,
  FileText,
  Package,
  User,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData } from '@/context/AppDataContext';

export default function PaymentDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { payments, orders, clients } = useAppData();

  const payment = payments.find(p => p.id === id);
  const order = payment ? orders.find(o => o.id === payment.orderId) : null;
  const client = payment ? clients.find(c => c.id === payment.clientId) : null;

  if (!payment) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top']}>
        <View className="flex-1 items-center justify-center p-10">
          <AlertCircle size={64} color="rgb(156, 163, 175)" />
          <Text className="text-xl font-semibold text-foreground mt-4 mb-6 font-sans">Payment not found</Text>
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
      month: 'long',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-row items-center justify-between p-4 bg-card border-b border-border">
        <Pressable className="w-10 h-10 items-center justify-center" onPress={() => router.back()}>
          <ArrowLeft size={24} color="rgb(23, 23, 23)" />
        </Pressable>
        <Text className="text-lg font-semibold text-foreground font-sans">Payment Details</Text>
        <View className="w-10 h-10" />
      </View>

      <ScrollView contentContainerClassName="p-5 pb-10">
        <View className="bg-card rounded-[20px] p-8 items-center mb-6 border border-border">
          <View className="w-16 h-16 rounded-full bg-chart-5/20 items-center justify-center mb-4">
            <CreditCard size={32} color="rgb(16, 185, 129)" />
          </View>
          <Text className="text-sm text-muted-foreground mb-2 font-sans">Amount Paid</Text>
          <Text className="text-4xl font-bold text-chart-5 mb-4 font-sans">{formatCurrency(payment.amount)}</Text>
          <View className="flex-row items-center gap-1.5 bg-primary/20 px-4 py-2 rounded-lg">
            <DollarSign size={16} color="rgb(79, 70, 229)" />
            <Text className="text-[13px] font-semibold text-primary font-sans">{payment.paymentMode.toUpperCase()}</Text>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Payment Information</Text>
          <View className="bg-card rounded-2xl p-4 border border-border">
            <View className="flex-row items-center py-3 border-b border-border/50">
              <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                <Calendar size={20} color="rgb(79, 70, 229)" />
              </View>
              <View className="flex-1">
                <Text className="text-[13px] text-muted-foreground mb-1 font-sans">Payment Date</Text>
                <Text className="text-[15px] font-medium text-foreground font-sans">{formatDate(payment.paymentDate)}</Text>
              </View>
            </View>

            <View className="flex-row items-center py-3">
              <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center mr-3">
                <FileText size={20} color="rgb(79, 70, 229)" />
              </View>
              <View className="flex-1">
                <Text className="text-[13px] text-muted-foreground mb-1 font-sans">Transaction ID</Text>
                <Text className="text-[15px] font-medium text-foreground font-sans">#{payment.id.substring(0, 8).toUpperCase()}</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Client Details</Text>
          <Pressable
            className="flex-row items-center bg-card rounded-2xl p-4 border border-border mb-3"
            onPress={() => client && router.push(`/main/clients/${client.id}` as any)}
          >
            <View className="w-12 h-12 rounded-xl bg-primary/20 items-center justify-center mr-3">
              <User size={24} color="rgb(79, 70, 229)" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-foreground mb-1 font-sans">{payment.clientName}</Text>
              <Text className="text-[13px] text-muted-foreground font-sans">View client profile</Text>
            </View>
            <ChevronRight size={20} color="rgb(107, 114, 128)" />
          </Pressable>
        </View>

        {order && (
          <View className="mb-6">
            <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Order Details</Text>
            <Pressable
              className="flex-row items-center bg-card rounded-2xl p-4 border border-border mb-3"
              onPress={() => router.push(`/main/orders/${order.id}` as any)}
            >
              <View className="w-12 h-12 rounded-xl bg-primary/20 items-center justify-center mr-3">
                <Package size={24} color="rgb(79, 70, 229)" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-foreground mb-1 font-sans">Order #{order.id.substring(0, 8).toUpperCase()}</Text>
                <Text className="text-[13px] text-muted-foreground font-sans">
                  {order.items.length} item(s) • {formatCurrency(order.totalAmount)}
                </Text>
                {order.pendingAmount > 0 && (
                  <Text className="text-[13px] text-destructive mt-1 font-sans">
                    Pending: {formatCurrency(order.pendingAmount)}
                  </Text>
                )}
              </View>
              <ChevronRight size={20} color="rgb(107, 114, 128)" />
            </Pressable>

            <View className="bg-card rounded-2xl p-4 border border-border">
              <View className="flex-row justify-between items-center py-2">
                <Text className="text-sm text-muted-foreground font-sans">Total Order Amount</Text>
                <Text className="text-[15px] font-semibold text-foreground font-sans">{formatCurrency(order.totalAmount)}</Text>
              </View>
              <View className="flex-row justify-between items-center py-2">
                <Text className="text-sm text-muted-foreground font-sans">Total Paid</Text>
                <Text className="text-[15px] font-semibold text-chart-5 font-sans">
                  {formatCurrency(order.advancePayment)}
                </Text>
              </View>
              <View className="flex-row justify-between items-center pt-3 mt-1 border-t border-border/50">
                <Text className="text-base font-semibold text-foreground font-sans">Remaining Balance</Text>
                <Text 
                  className="text-xl font-bold font-sans"
                  style={{ color: order.pendingAmount > 0 ? 'rgb(202, 50, 20)' : 'rgb(16, 185, 129)' }}
                >
                  {formatCurrency(order.pendingAmount)}
                </Text>
              </View>
            </View>
          </View>
        )}

        {payment.notes && (
          <View className="mb-6">
            <Text className="text-lg font-semibold text-foreground mb-3 font-sans">Notes</Text>
            <View className="bg-card rounded-2xl p-4 border border-border">
              <Text className="text-sm text-muted-foreground leading-5 font-sans">{payment.notes}</Text>
            </View>
          </View>
        )}

        <View className="bg-primary/10 rounded-2xl p-5 border border-primary/30">
          <View className="flex-row items-center gap-2 mb-3">
            <FileText size={20} color="rgb(79, 70, 229)" />
            <Text className="text-base font-semibold text-foreground font-sans">Payment Receipt</Text>
          </View>
          <Text className="text-sm text-muted-foreground leading-5 font-sans">
            This is a digital payment receipt for the amount of {formatCurrency(payment.amount)} paid
            by {payment.clientName} on {formatDate(payment.paymentDate)}.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}