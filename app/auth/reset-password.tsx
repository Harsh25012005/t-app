import { useRouter } from 'expo-router';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react-native';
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

export default function ResetPasswordScreen() {
  const router = useRouter();
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const validatePassword = (pwd: string): string | null => {
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters';
    }
    if (!/[A-Z]/.test(pwd)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(pwd)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(pwd)) {
      return 'Password must contain at least one number';
    }
    if (!/[!@#$%^&*]/.test(pwd)) {
      return 'Password must contain at least one special character';
    }
    return null;
  };

  const getPasswordStrength = (pwd: string): { strength: string; color: string; width: number } => {
    if (pwd.length === 0) return { strength: '', color: 'rgb(223, 223, 223)', width: 0 };
    
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[!@#$%^&*]/.test(pwd)) score++;

    if (score <= 2) return { strength: 'Weak', color: 'rgb(202, 50, 20)', width: 33 };
    if (score <= 4) return { strength: 'Medium', color: 'rgb(245, 158, 11)', width: 66 };
    return { strength: 'Strong', color: 'rgb(16, 185, 129)', width: 100 };
  };

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      router.replace('/auth/login' as any);
    }, 1000);
  };

  const passwordStrength = getPasswordStrength(password);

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
          <Text className="text-[32px] font-bold text-foreground mb-2 font-sans">Create New Password</Text>
          <Text className="text-base text-muted-foreground leading-6 font-sans">
            Your new password must be different from previously used passwords
          </Text>
        </View>

        {error ? <Text className="text-destructive text-sm mb-4 text-center font-sans">{error}</Text> : null}

        <View className="mb-6">
          <View className="mb-5">
            <Text className="text-sm font-semibold text-foreground mb-2 font-sans">New Password</Text>
            <View className="flex-row items-center bg-input border border-border rounded-xl px-4">
              <Lock size={20} color="rgb(107, 114, 128)" className="mr-3" />
              <TextInput
                className="flex-1 h-[52px] text-base text-foreground pr-10 font-sans"
                placeholder="Enter new password"
                placeholderTextColor="rgb(156, 163, 175)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                editable={!isLoading}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-4 p-1"
              >
                {showPassword ? (
                  <EyeOff size={20} color="rgb(107, 114, 128)" />
                ) : (
                  <Eye size={20} color="rgb(107, 114, 128)" />
                )}
              </Pressable>
            </View>
            {password.length > 0 && (
              <View className="mt-2 flex-row items-center gap-3">
                <View className="flex-1 h-1 bg-border rounded-sm overflow-hidden">
                  <View
                    className="h-full rounded-sm"
                    style={{ 
                      width: `${passwordStrength.width}%`, 
                      backgroundColor: passwordStrength.color 
                    }}
                  />
                </View>
                <Text 
                  className="text-xs font-semibold font-sans"
                  style={{ color: passwordStrength.color }}
                >
                  {passwordStrength.strength}
                </Text>
              </View>
            )}
          </View>

          <View className="mb-5">
            <Text className="text-sm font-semibold text-foreground mb-2 font-sans">Confirm Password</Text>
            <View className="flex-row items-center bg-input border border-border rounded-xl px-4">
              <Lock size={20} color="rgb(107, 114, 128)" className="mr-3" />
              <TextInput
                className="flex-1 h-[52px] text-base text-foreground pr-10 font-sans"
                placeholder="Confirm new password"
                placeholderTextColor="rgb(156, 163, 175)"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                editable={!isLoading}
              />
              <Pressable
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 p-1"
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} color="rgb(107, 114, 128)" />
                ) : (
                  <Eye size={20} color="rgb(107, 114, 128)" />
                )}
              </Pressable>
            </View>
          </View>

          <Pressable
            className={`bg-primary py-4 rounded-xl items-center mt-2 ${isLoading ? 'opacity-70' : ''}`}
            onPress={handleResetPassword}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-base font-bold text-white font-sans">Reset Password</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}