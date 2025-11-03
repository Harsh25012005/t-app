import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Page Not Found' }} />
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 items-center justify-center p-5">
          <Text className="text-2xl font-bold text-foreground mb-3 font-sans">
            Page Not Found
          </Text>
          <Text className="text-base text-muted-foreground text-center mb-6 font-sans">
            The page you&apos;re looking for doesn&apos;t exist.
          </Text>
          <Link href="/" className="px-6 py-3 bg-primary rounded-lg">
            <Text className="text-base font-semibold text-primary-foreground font-sans">
              Go to Home
            </Text>
          </Link>
        </View>
      </SafeAreaView>
    </>
  );
}
