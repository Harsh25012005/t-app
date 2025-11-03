import { useRouter, usePathname } from 'expo-router';
import { 
  Home, 
  Users, 
  Package, 
  CreditCard, 
  Settings 
} from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Tab {
  name: string;
  label: string;
  icon: typeof Home;
  path: string;
}

const tabs: Tab[] = [
  { name: 'dashboard', label: 'Dashboard', icon: Home, path: '/main/dashboard' },
  { name: 'clients', label: 'Clients', icon: Users, path: '/main/clients' },
  { name: 'orders', label: 'Orders', icon: Package, path: '/main/orders' },
  { name: 'payments', label: 'Payments', icon: CreditCard, path: '/main/payments' },
  { name: 'settings', label: 'Settings', icon: Settings, path: '/main/settings' },
];

export default function BottomTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const isTabActive = (tabPath: string) => {
    return pathname === tabPath || pathname.startsWith(tabPath + '/');
  };

  return (
    <View 
      style={[styles.container, { paddingBottom: insets.bottom }]}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = isTabActive(tab.path);

        return (
          <Pressable
            key={tab.name}
            style={styles.tab}
            onPress={() => router.push(tab.path as any)}
          >
            <Icon
              size={24}
              color={isActive ? '#4F46E5' : '#A3A3A3'}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <Text style={[
              styles.tabText,
              isActive ? styles.tabTextActive : styles.tabTextInactive
            ]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 8,
    paddingHorizontal: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabText: {
    fontSize: 11,
    marginTop: 4,
  },
  tabTextActive: {
    color: '#4F46E5',
    fontWeight: '600',
  },
  tabTextInactive: {
    color: '#6B7280',
    fontWeight: '500',
  },
});
