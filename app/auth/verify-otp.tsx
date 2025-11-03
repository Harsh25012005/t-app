import { useRouter } from 'expo-router';
import { ArrowLeft, Lock } from 'lucide-react-native';
import { useState, useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyOTPScreen() {
  const router = useRouter();
  
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(60);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 4) {
      setError('Please enter a valid 4-digit OTP');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      router.push('/auth/reset-password' as any);
    }, 1000);
  };

  const handleResendOTP = () => {
    setResendTimer(60);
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
          <Text className="text-[32px] font-bold text-foreground mb-2 font-sans">Verify OTP</Text>
          <Text className="text-base text-muted-foreground leading-6 font-sans">
            Enter the 4-digit code sent to your email
          </Text>
        </View>

        {error ? <Text className="text-destructive text-sm mb-4 text-center font-sans">{error}</Text> : null}

        <View className="mb-6">
          <View className="mb-6">
            <Text className="text-sm font-semibold text-foreground mb-2 font-sans">Enter OTP</Text>
            <View className="flex-row items-center bg-input border border-border rounded-xl px-4">
              <Lock size={20} color="rgb(107, 114, 128)" className="mr-3" />
              <TextInput
                className="flex-1 h-[52px] text-base text-foreground font-sans"
                placeholder="Enter 4-digit OTP"
                placeholderTextColor="rgb(156, 163, 175)"
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                maxLength={4}
                editable={!isLoading}
              />
            </View>
          </View>

          <View className="flex-row justify-center items-center mb-6 gap-2">
            <Text className="text-sm text-muted-foreground font-sans">
              {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Didn\'t receive the code?'}
            </Text>
            {resendTimer === 0 && (
              <Pressable onPress={handleResendOTP}>
                <Text className="text-sm text-primary font-semibold font-sans">Resend</Text>
              </Pressable>
            )}
          </View>

          <Pressable
            className={`bg-primary py-4 rounded-xl items-center ${isLoading ? 'opacity-70' : ''}`}
            onPress={handleVerifyOTP}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-base font-bold text-primary-foreground font-sans">Verify OTP</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}