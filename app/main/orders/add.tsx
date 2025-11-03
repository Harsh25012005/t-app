import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  DollarSign,
  Minus,
  Plus,
  Search,
  Trash2,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData } from '@/context/AppDataContext';
import { Client, Order, OrderItem } from '@/types';

type NewOrderItem = Omit<OrderItem, 'id'>;

export default function AddOrderScreen() {
  const router = useRouter();
  const { clients, addOrder, addPayment } = useAppData();

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showClientPicker, setShowClientPicker] = useState(false);
  const [clientSearchQuery, setClientSearchQuery] = useState('');

  const [orderItems, setOrderItems] = useState<NewOrderItem[]>([]);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [advancePayment, setAdvancePayment] = useState('');
  const [paymentMode, setPaymentMode] = useState<'cash' | 'upi' | 'card'>('cash');
  const [priority, setPriority] = useState<'normal' | 'urgent'>('normal');
  const [notes, setNotes] = useState('');

  const filteredClients = clients.filter(
    client =>
      client.name.toLowerCase().includes(clientSearchQuery.toLowerCase()) ||
      client.mobileNumber.includes(clientSearchQuery)
  );

  const addItem = () => {
    const newItem: NewOrderItem = {
      type: 'shirt',
      clothType: '',
      quantity: 1,
      price: 0,
    };
    setOrderItems([...orderItems, newItem]);
  };

  const updateItem = (index: number, updates: Partial<NewOrderItem>) => {
    const updated = [...orderItems];
    updated[index] = { ...updated[index], ...updates };
    setOrderItems(updated);
  };

  const removeItem = (index: number) => {
    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const advanceAmount = parseFloat(advancePayment) || 0;
  const pendingAmount = totalAmount - advanceAmount;

  const handleSave = () => {
    if (!selectedClient) {
      Alert.alert('Error', 'Please select a client');
      return;
    }

    if (orderItems.length === 0) {
      Alert.alert('Error', 'Please add at least one item');
      return;
    }

    if (!deliveryDate) {
      Alert.alert('Error', 'Please select a delivery date');
      return;
    }

    const hasInvalidItems = orderItems.some(item => !item.clothType || item.price <= 0);
    if (hasInvalidItems) {
      Alert.alert('Error', 'Please fill all item details');
      return;
    }

    if (advanceAmount > totalAmount) {
      Alert.alert('Error', 'Advance payment cannot be more than total amount');
      return;
    }

    const newOrder: Order = {
      id: Date.now().toString(),
      clientId: selectedClient.id,
      clientName: selectedClient.name,
      clientMobile: selectedClient.mobileNumber,
      items: orderItems.map((item, index) => ({
        ...item,
        id: `${Date.now()}_${index}`,
      })),
      totalAmount,
      advancePayment: advanceAmount,
      pendingAmount,
      deliveryDate,
      orderDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      priority,
      paymentMode,
      notes,
    };

    addOrder(newOrder);

    if (advanceAmount > 0) {
      const payment = {
        id: Date.now().toString(),
        orderId: newOrder.id,
        clientId: selectedClient.id,
        clientName: selectedClient.name,
        amount: advanceAmount,
        paymentMode,
        paymentDate: new Date().toISOString().split('T')[0],
        notes: 'Advance payment',
      };
      addPayment(payment);
    }

    Alert.alert('Success', 'Order created successfully', [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-row items-center justify-between p-4 bg-card border-b border-border">
        <Pressable className="w-10 h-10 items-center justify-center" onPress={() => router.back()}>
          <ArrowLeft size={24} color="rgb(23, 23, 23)" />
        </Pressable>
        <Text className="text-lg font-semibold text-foreground font-sans">Create Order</Text>
        <Pressable className="w-10 h-10 rounded-xl bg-primary items-center justify-center" onPress={handleSave}>
          <Check size={24} color="#FFFFFF" />
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="p-5 pb-10">
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4 font-sans">Client Details</Text>
          <Pressable
            className="flex-row items-center justify-between bg-card border border-border rounded-xl p-4"
            onPress={() => setShowClientPicker(true)}
          >
            <View className="flex-1">
              <Text className={selectedClient ? "text-base font-medium text-foreground mb-1 font-sans" : "text-base text-text-light font-sans"}>
                {selectedClient ? selectedClient.name : 'Select Client'}
              </Text>
              {selectedClient && (
                <Text className="text-sm text-muted-foreground font-sans">{selectedClient.mobileNumber}</Text>
              )}
            </View>
            <ChevronRight size={20} color="rgb(107, 114, 128)" />
          </Pressable>
        </View>

        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-foreground font-sans">Order Items</Text>
            <Pressable className="flex-row items-center gap-1.5 bg-primary px-3 py-2 rounded-lg" onPress={addItem}>
              <Plus size={18} color="#FFFFFF" />
              <Text className="text-sm font-semibold text-white font-sans">Add Item</Text>
            </Pressable>
          </View>

          {orderItems.map((item, index) => (
            <View key={index} className="bg-card rounded-2xl p-4 mb-3 border border-border">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-base font-semibold text-foreground font-sans">Item {index + 1}</Text>
                <Pressable onPress={() => removeItem(index)}>
                  <Trash2 size={20} color="rgb(202, 50, 20)" />
                </Pressable>
              </View>

              <View className="mb-4">
                <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Item Type</Text>
                <View className="flex-row gap-2">
                  {(['shirt', 'pant', 'suit', 'other'] as const).map(type => (
                    <Pressable
                      key={type}
                      className={`flex-1 py-2.5 px-3 rounded-lg border items-center ${
                        item.type === type 
                          ? 'bg-primary border-primary' 
                          : 'bg-background border-border'
                      }`}
                      onPress={() => updateItem(index, { type })}
                    >
                      <Text
                        className={`text-[13px] font-medium font-sans ${
                          item.type === type ? 'text-white' : 'text-muted-foreground'
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View className="mb-4">
                <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Cloth Type</Text>
                <TextInput
                  className="bg-background border border-border rounded-xl p-3 text-base text-foreground font-sans"
                  placeholder="e.g. Cotton, Silk, Wool"
                  placeholderTextColor="rgb(156, 163, 175)"
                  value={item.clothType}
                  onChangeText={text => updateItem(index, { clothType: text })}
                />
              </View>

              <View className="flex-row gap-3 mb-4">
                <View className="flex-1">
                  <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Quantity</Text>
                  <View className="flex-row items-center bg-background border border-border rounded-xl p-1">
                    <Pressable
                      className="w-9 h-9 rounded-lg bg-card items-center justify-center"
                      onPress={() => updateItem(index, { quantity: Math.max(1, item.quantity - 1) })}
                    >
                      <Minus size={16} color="rgb(23, 23, 23)" />
                    </Pressable>
                    <Text className="flex-1 text-base font-semibold text-foreground text-center font-sans">{item.quantity}</Text>
                    <Pressable
                      className="w-9 h-9 rounded-lg bg-card items-center justify-center"
                      onPress={() => updateItem(index, { quantity: item.quantity + 1 })}
                    >
                      <Plus size={16} color="rgb(23, 23, 23)" />
                    </Pressable>
                  </View>
                </View>

                <View className="flex-1">
                  <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Price per piece</Text>
                  <TextInput
                    className="bg-background border border-border rounded-xl p-3 text-base text-foreground font-sans"
                    placeholder="₹0"
                    placeholderTextColor="rgb(156, 163, 175)"
                    value={item.price ? item.price.toString() : ''}
                    onChangeText={text => {
                      const price = parseFloat(text) || 0;
                      updateItem(index, { price });
                    }}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View className="flex-row justify-between items-center pt-3 border-t border-border-light">
                <Text className="text-sm font-medium text-muted-foreground font-sans">Item Total:</Text>
                <Text className="text-lg font-bold text-foreground font-sans">₹{(item.price * item.quantity).toLocaleString('en-IN')}</Text>
              </View>
            </View>
          ))}

          {orderItems.length === 0 && (
            <View className="items-center p-10 bg-card rounded-2xl border border-border">
              <Text className="text-base font-medium text-foreground mb-1 font-sans">No items added yet</Text>
              <Text className="text-sm text-muted-foreground font-sans">Tap Add Item to start</Text>
            </View>
          )}
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4 font-sans">Order Details</Text>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Delivery Date</Text>
            <View className="flex-row items-center bg-background border border-border rounded-xl px-3 gap-2">
              <Calendar size={20} color="rgb(107, 114, 128)" />
              <TextInput
                className="flex-1 h-12 text-base text-foreground font-sans"
                placeholder="YYYY-MM-DD"
                placeholderTextColor="rgb(156, 163, 175)"
                value={deliveryDate}
                onChangeText={setDeliveryDate}
              />
            </View>
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Priority</Text>
            <View className="flex-row gap-3">
              <Pressable
                className={`flex-1 py-3 rounded-xl border items-center ${
                  priority === 'normal' ? 'bg-primary border-primary' : 'bg-background border-border'
                }`}
                onPress={() => setPriority('normal')}
              >
                <Text className={`text-sm font-semibold font-sans ${
                  priority === 'normal' ? 'text-white' : 'text-muted-foreground'
                }`}>
                  Normal
                </Text>
              </Pressable>
              <Pressable
                className={`flex-1 py-3 rounded-xl border items-center ${
                  priority === 'urgent' ? 'bg-destructive border-destructive' : 'bg-background border-border'
                }`}
                onPress={() => setPriority('urgent')}
              >
                <Text className={`text-sm font-semibold font-sans ${
                  priority === 'urgent' ? 'text-white' : 'text-muted-foreground'
                }`}>
                  Urgent
                </Text>
              </Pressable>
            </View>
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Notes</Text>
            <TextInput
              className="bg-background border border-border rounded-xl p-3 text-base text-foreground h-20 font-sans"
              placeholder="Add special instructions"
              placeholderTextColor="rgb(156, 163, 175)"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4 font-sans">Payment</Text>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Payment Mode</Text>
            <View className="flex-row gap-3">
              {(['cash', 'upi', 'card'] as const).map(mode => (
                <Pressable
                  key={mode}
                  className={`flex-1 py-3 rounded-xl border items-center ${
                    paymentMode === mode ? 'bg-primary border-primary' : 'bg-background border-border'
                  }`}
                  onPress={() => setPaymentMode(mode)}
                >
                  <Text
                    className={`text-sm font-semibold font-sans ${
                      paymentMode === mode ? 'text-white' : 'text-muted-foreground'
                    }`}
                  >
                    {mode.toUpperCase()}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Advance Payment</Text>
            <View className="flex-row items-center bg-background border border-border rounded-xl px-3 gap-2">
              <DollarSign size={20} color="rgb(107, 114, 128)" />
              <TextInput
                className="flex-1 h-12 text-base text-foreground font-sans"
                placeholder="₹0"
                placeholderTextColor="rgb(156, 163, 175)"
                value={advancePayment}
                onChangeText={setAdvancePayment}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View className="bg-card rounded-2xl p-4 border border-border">
            <View className="flex-row justify-between items-center py-2">
              <Text className="text-sm text-muted-foreground font-sans">Total Amount:</Text>
              <Text className="text-base font-semibold text-foreground font-sans">₹{totalAmount.toLocaleString('en-IN')}</Text>
            </View>
            <View className="flex-row justify-between items-center py-2">
              <Text className="text-sm text-muted-foreground font-sans">Advance:</Text>
              <Text className="text-base font-semibold text-success font-sans">₹{advanceAmount.toLocaleString('en-IN')}</Text>
            </View>
            <View className="flex-row justify-between items-center pt-3 mt-1 border-t border-border-light">
              <Text className="text-base font-semibold text-foreground font-sans">Pending:</Text>
              <Text 
                className="text-xl font-bold font-sans"
                style={{ color: pendingAmount > 0 ? 'rgb(202, 50, 20)' : 'rgb(16, 185, 129)' }}
              >
                ₹{pendingAmount.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>
        </View>

        <Pressable className="bg-primary rounded-xl p-4 items-center mt-2" onPress={handleSave}>
          <Text className="text-base font-semibold text-white font-sans">Create Order</Text>
        </Pressable>
      </ScrollView>

      <Modal
        visible={showClientPicker}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowClientPicker(false)}
      >
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
          <View className="flex-row justify-between items-center p-4 bg-card border-b border-border">
            <Text className="text-lg font-semibold text-foreground font-sans">Select Client</Text>
            <Pressable
              className="px-4 py-2"
              onPress={() => setShowClientPicker(false)}
            >
              <Text className="text-base font-semibold text-primary font-sans">Done</Text>
            </Pressable>
          </View>

          <View className="p-4">
            <View className="flex-row items-center bg-card border border-border rounded-xl px-4 gap-3">
              <Search size={20} color="rgb(107, 114, 128)" />
              <TextInput
                className="flex-1 h-12 text-base text-foreground font-sans"
                placeholder="Search clients..."
                placeholderTextColor="rgb(156, 163, 175)"
                value={clientSearchQuery}
                onChangeText={setClientSearchQuery}
              />
            </View>
          </View>

          <ScrollView contentContainerClassName="p-4 pt-0">
            {filteredClients.map(client => (
              <Pressable
                key={client.id}
                className="flex-row items-center justify-between bg-card border border-border rounded-xl p-4 mb-2"
                onPress={() => {
                  setSelectedClient(client);
                  setShowClientPicker(false);
                  setClientSearchQuery('');
                }}
              >
                <View className="flex-1">
                  <Text className="text-base font-medium text-foreground mb-1 font-sans">{client.name}</Text>
                  <Text className="text-sm text-muted-foreground font-sans">{client.mobileNumber}</Text>
                </View>
                {selectedClient?.id === client.id && (
                  <Check size={20} color="rgb(79, 70, 229)" />
                )}
              </Pressable>
            ))}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}


