import { useRouter } from 'expo-router';
import { ArrowLeft, Mail } from 'lucide-react-native';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOTP = async () => {
    if (!email) {
      setError('Please enter your email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      router.push('/auth/verify-otp' as any);
    }, 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        contentContainerClassName="p-6"
        keyboardShouldPersistTaps="handled"
      >
        <Pressable onPress={() => router.back()} className="mb-5 mt-2.5">
          <ArrowLeft size={24} color="rgb(23, 23, 23)" />
        </Pressable>

        <View className="mb-8">
          <Text className="text-[32px] font-bold text-foreground mb-2 font-sans">Forgot Password?</Text>
          <Text className="text-base text-muted-foreground leading-6 font-sans">
            Enter your email and we'll send you a code to reset your password
          </Text>
        </View>

        {error ? <Text className="text-destructive text-sm mb-4 text-center font-sans">{error}</Text> : null}

        <View className="mb-6">
          <View className="mb-6">
            <Text className="text-sm font-semibold text-foreground mb-2 font-sans">Email</Text>
            <View className="flex-row items-center bg-input border border-border rounded-xl px-4">
              <Mail size={20} color="rgb(107, 114, 128)" className="mr-3" />
              <TextInput
                className="flex-1 h-[52px] text-base text-foreground font-sans"
                placeholder="Enter your email"
                placeholderTextColor="rgb(156, 163, 175)"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={!isLoading}
              />
            </View>
          </View>

          <Pressable
            className={`bg-primary py-4 rounded-xl items-center mb-4 ${isLoading ? 'opacity-70' : ''}`}
            onPress={handleSendOTP}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-base font-bold text-white font-sans">Send OTP</Text>
            )}
          </Pressable>

          <Pressable
            onPress={() => router.back()}
            className="items-center"
          >
            <Text className="text-sm text-primary font-semibold font-sans">Back to Login</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}