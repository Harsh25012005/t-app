export interface User {
  id: string;
  name: string;
  email: string;
  mobileNumber: string;
  businessName?: string;
  address?: string;
  gstNo?: string;
  role: 'admin' | 'staff';
}

export interface Client {
  id: string;
  name: string;
  email?: string;
  mobileNumber: string;
  whatsappNumber?: string;
  address: string;
  firstMeetDate: string;
  lastMeetDate: string;
  shirtMeasurements?: ShirtMeasurement;
  pantMeasurements?: PantMeasurement;
  notes?: string;
  photoUrl?: string;
  isFavorite?: boolean;
}

export interface ShirtMeasurement {
  length: string;
  shoulder: string;
  chest: string;
  waist: string;
  hip: string;
  sleeve: string;
  neck: string;
  armhole?: string;
}

export interface PantMeasurement {
  length: string;
  waist: string;
  hip: string;
  thigh: string;
  knee?: string;
  bottom: string;
  rise?: string;
}

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  clientMobile: string;
  items: OrderItem[];
  totalAmount: number;
  advancePayment: number;
  pendingAmount: number;
  deliveryDate: string;
  orderDate: string;
  status: 'pending' | 'processing' | 'completed' | 'delivered';
  priority: 'normal' | 'urgent';
  paymentMode?: 'cash' | 'upi' | 'card';
  notes?: string;
}

export interface OrderItem {
  id: string;
  type: 'shirt' | 'pant' | 'suit' | 'other';
  clothType: string;
  quantity: number;
  price: number;
  photoUrl?: string;
  measurements?: ShirtMeasurement | PantMeasurement;
}

export interface Payment {
  id: string;
  orderId: string;
  clientId: string;
  clientName: string;
  amount: number;
  paymentMode: 'cash' | 'upi' | 'card';
  paymentDate: string;
  notes?: string;
}

export interface Staff {
  id: string;
  name: string;
  mobileNumber: string;
  address: string;
  type: 'shirt' | 'pant' | 'both';
  joiningDate: string;
  photoUrl?: string;
  salaryPerPiece?: number;
}

export interface StaffWork {
  id: string;
  staffId: string;
  date: string;
  type: 'shirt' | 'pant';
  quantity: number;
  amount: number;
}

export interface Invoice {
  id: string;
  orderId: string;
  invoiceNo: string;
  clientName: string;
  clientMobile: string;
  clientAddress?: string;
  items: OrderItem[];
  totalAmount: number;
  advancePayment: number;
  pendingAmount: number;
  generatedDate: string;
  dueDate: string;
}

export interface DashboardStats {
  monthlyRevenue: number;
  totalClients: number;
  pendingOrders: number;
  completedOrders: number;
  pendingPayments: number;
}

export interface RevenueData {
  date: string;
  amount: number;
}


