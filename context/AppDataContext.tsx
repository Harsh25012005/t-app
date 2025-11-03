import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { Client, DashboardStats, Order, Payment, RevenueData } from '@/types';

const STORAGE_KEY_CLIENTS = 'tailor_clients';
const STORAGE_KEY_ORDERS = 'tailor_orders';
const STORAGE_KEY_PAYMENTS = 'tailor_payments';

const generateMockClients = (): Client[] => [
  {
    id: '1',
    name: 'Rajesh Kumar',
    mobileNumber: '+91 98765 43210',
    address: '123 MG Road, Mumbai',
    firstMeetDate: '2024-01-15',
    lastMeetDate: '2024-11-02',
    shirtMeasurements: {
      length: '29',
      shoulder: '17',
      chest: '40',
      waist: '36',
      hip: '38',
      sleeve: '24',
      neck: '15.5',
    },
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Amit Patel',
    email: 'amit@email.com',
    mobileNumber: '+91 87654 32109',
    whatsappNumber: '+91 87654 32109',
    address: '456 Park Street, Delhi',
    firstMeetDate: '2024-02-20',
    lastMeetDate: '2024-10-28',
    pantMeasurements: {
      length: '42',
      waist: '34',
      hip: '40',
      thigh: '24',
      bottom: '16',
    },
  },
];

const generateMockOrders = (): Order[] => [
  {
    id: '1',
    clientId: '1',
    clientName: 'Rajesh Kumar',
    clientMobile: '+91 98765 43210',
    items: [
      {
        id: '1',
        type: 'shirt',
        clothType: 'Cotton',
        quantity: 2,
        price: 3000,
      },
    ],
    totalAmount: 3000,
    advancePayment: 1500,
    pendingAmount: 1500,
    deliveryDate: '2024-11-10',
    orderDate: '2024-11-01',
    status: 'processing',
    priority: 'normal',
    paymentMode: 'upi',
  },
  {
    id: '2',
    clientId: '2',
    clientName: 'Amit Patel',
    clientMobile: '+91 87654 32109',
    items: [
      {
        id: '2',
        type: 'pant',
        clothType: 'Wool',
        quantity: 1,
        price: 2500,
      },
    ],
    totalAmount: 2500,
    advancePayment: 2500,
    pendingAmount: 0,
    deliveryDate: '2024-11-08',
    orderDate: '2024-10-28',
    status: 'completed',
    priority: 'urgent',
    paymentMode: 'cash',
  },
];

const generateMockPayments = (): Payment[] => [
  {
    id: '1',
    orderId: '1',
    clientId: '1',
    clientName: 'Rajesh Kumar',
    amount: 1500,
    paymentMode: 'upi',
    paymentDate: '2024-11-01',
  },
  {
    id: '2',
    orderId: '2',
    clientId: '2',
    clientName: 'Amit Patel',
    amount: 2500,
    paymentMode: 'cash',
    paymentDate: '2024-10-28',
  },
];

export const [AppDataProvider, useAppData] = createContextHook(() => {
  const [clients, setClients] = useState<Client[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [clientsData, ordersData, paymentsData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY_CLIENTS),
        AsyncStorage.getItem(STORAGE_KEY_ORDERS),
        AsyncStorage.getItem(STORAGE_KEY_PAYMENTS),
      ]);

      setClients(clientsData ? JSON.parse(clientsData) : generateMockClients());
      setOrders(ordersData ? JSON.parse(ordersData) : generateMockOrders());
      setPayments(paymentsData ? JSON.parse(paymentsData) : generateMockPayments());
    } catch (error) {
      console.error('Failed to load data:', error);
      setClients(generateMockClients());
      setOrders(generateMockOrders());
      setPayments(generateMockPayments());
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveClients = useCallback(async (newClients: Client[]) => {
    setClients(newClients);
    await AsyncStorage.setItem(STORAGE_KEY_CLIENTS, JSON.stringify(newClients));
  }, []);

  const saveOrders = useCallback(async (newOrders: Order[]) => {
    setOrders(newOrders);
    await AsyncStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(newOrders));
  }, []);

  const savePayments = useCallback(async (newPayments: Payment[]) => {
    setPayments(newPayments);
    await AsyncStorage.setItem(STORAGE_KEY_PAYMENTS, JSON.stringify(newPayments));
  }, []);

  const addClient = useCallback(async (client: Client) => {
    const newClients = [...clients, client];
    await saveClients(newClients);
  }, [clients, saveClients]);

  const updateClient = useCallback(async (clientId: string, updates: Partial<Client>) => {
    const newClients = clients.map(c => c.id === clientId ? { ...c, ...updates } : c);
    await saveClients(newClients);
  }, [clients, saveClients]);

  const deleteClient = useCallback(async (clientId: string) => {
    const newClients = clients.filter(c => c.id !== clientId);
    await saveClients(newClients);
  }, [clients, saveClients]);

  const addOrder = useCallback(async (order: Order) => {
    const newOrders = [...orders, order];
    await saveOrders(newOrders);
  }, [orders, saveOrders]);

  const updateOrder = useCallback(async (orderId: string, updates: Partial<Order>) => {
    const newOrders = orders.map(o => o.id === orderId ? { ...o, ...updates } : o);
    await saveOrders(newOrders);
  }, [orders, saveOrders]);

  const addPayment = useCallback(async (payment: Payment) => {
    const newPayments = [...payments, payment];
    await savePayments(newPayments);
  }, [payments, savePayments]);

  const dashboardStats: DashboardStats = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyRevenue = payments
      .filter(p => {
        const paymentDate = new Date(p.paymentDate);
        return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
      })
      .reduce((sum, p) => sum + p.amount, 0);

    const pendingOrders = orders.filter(o => o.status !== 'completed' && o.status !== 'delivered').length;
    const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'delivered').length;
    const pendingPayments = orders.reduce((sum, o) => sum + o.pendingAmount, 0);

    return {
      monthlyRevenue,
      totalClients: clients.length,
      pendingOrders,
      completedOrders,
      pendingPayments,
    };
  }, [clients, orders, payments]);

  const revenueData: RevenueData[] = useMemo(() => {
    const last7Days: RevenueData[] = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const dayRevenue = payments
        .filter(p => p.paymentDate === dateStr)
        .reduce((sum, p) => sum + p.amount, 0);

      last7Days.push({
        date: dateStr,
        amount: dayRevenue,
      });
    }

    return last7Days;
  }, [payments]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
      .slice(0, 5);
  }, [orders]);

  return useMemo(() => ({
    clients,
    orders,
    payments,
    isLoading,
    dashboardStats,
    revenueData,
    recentOrders,
    addClient,
    updateClient,
    deleteClient,
    addOrder,
    updateOrder,
    addPayment,
  }), [
    clients,
    orders,
    payments,
    isLoading,
    dashboardStats,
    revenueData,
    recentOrders,
    addClient,
    updateClient,
    deleteClient,
    addOrder,
    updateOrder,
    addPayment,
  ]);
});
