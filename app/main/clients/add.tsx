import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Star, User } from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData } from '@/context/AppDataContext';
import { Client, ShirtMeasurement, PantMeasurement } from '@/types';

export default function AddClientScreen() {
  const router = useRouter();
  const { addClient } = useAppData();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  const [shirtMeasurements, setShirtMeasurements] = useState<ShirtMeasurement>({
    length: '',
    shoulder: '',
    chest: '',
    waist: '',
    hip: '',
    sleeve: '',
    neck: '',
    armhole: '',
  });

  const [pantMeasurements, setPantMeasurements] = useState<PantMeasurement>({
    length: '',
    waist: '',
    hip: '',
    thigh: '',
    knee: '',
    bottom: '',
    rise: '',
  });

  const handleSave = () => {
    if (!name.trim() || !mobileNumber.trim() || !address.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (mobileNumber.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit mobile number');
      return;
    }

    const newClient: Client = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      mobileNumber: mobileNumber.trim(),
      whatsappNumber: whatsappNumber.trim() || mobileNumber.trim(),
      address: address.trim(),
      notes: notes.trim(),
      isFavorite,
      firstMeetDate: new Date().toISOString().split('T')[0],
      lastMeetDate: new Date().toISOString().split('T')[0],
      shirtMeasurements,
      pantMeasurements,
    };

    addClient(newClient);
    Alert.alert('Success', 'Client added successfully', [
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
        <Text className="text-lg font-semibold text-foreground font-sans">Add Client</Text>
        <Pressable className="w-10 h-10 rounded-xl bg-primary items-center justify-center" onPress={handleSave}>
          <Check size={24} color="#FFFFFF" />
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="p-5 pb-10">
        <View className="mb-6">
          <View className="flex-row items-center justify-center gap-4 mb-2">
            <View className="w-25 h-25 rounded-full bg-primary/20 items-center justify-center">
              <User size={48} color="rgb(79, 70, 229)" />
            </View>
            <Pressable
              className="w-12 h-12 rounded-full bg-card border-2 border-border items-center justify-center"
              onPress={() => setIsFavorite(!isFavorite)}
            >
              <Star
                size={24}
                color={isFavorite ? "rgb(245, 158, 11)" : "rgb(107, 114, 128)"}
                fill={isFavorite ? "rgb(245, 158, 11)" : 'transparent'}
              />
            </Pressable>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4 font-sans">Personal Information</Text>
          
          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Full Name *</Text>
            <TextInput
              className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
              placeholder="Enter full name"
              placeholderTextColor="rgb(156, 163, 175)"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Mobile Number *</Text>
            <TextInput
              className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
              placeholder="10-digit mobile number"
              placeholderTextColor="rgb(156, 163, 175)"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">WhatsApp Number</Text>
            <TextInput
              className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
              placeholder="WhatsApp number (optional)"
              placeholderTextColor="rgb(156, 163, 175)"
              value={whatsappNumber}
              onChangeText={setWhatsappNumber}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Email</Text>
            <TextInput
              className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
              placeholder="Email address (optional)"
              placeholderTextColor="rgb(156, 163, 175)"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Address *</Text>
            <TextInput
              className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground h-20 font-sans"
              placeholder="Enter complete address"
              placeholderTextColor="rgb(156, 163, 175)"
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          <View className="mb-4">
            <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Notes</Text>
            <TextInput
              className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground h-20 font-sans"
              placeholder="Add special instructions or notes"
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
          <Text className="text-lg font-semibold text-foreground mb-4 font-sans">Shirt Measurements</Text>
          
          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Length</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.length}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, length: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Shoulder</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.shoulder}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, shoulder: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Chest</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.chest}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, chest: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Waist</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.waist}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, waist: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Hip</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.hip}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, hip: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Sleeve</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.sleeve}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, sleeve: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Neck</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.neck}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, neck: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Armhole</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={shirtMeasurements.armhole}
                onChangeText={(text) => setShirtMeasurements({ ...shirtMeasurements, armhole: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4 font-sans">Pant Measurements</Text>
          
          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Length</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.length}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, length: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Waist</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.waist}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, waist: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Hip</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.hip}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, hip: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Thigh</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.thigh}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, thigh: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Knee</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.knee}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, knee: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Bottom</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.bottom}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, bottom: text })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View className="flex-row gap-3 mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-muted-foreground mb-2 font-sans">Rise</Text>
              <TextInput
                className="bg-card border border-border rounded-xl p-3.5 text-base text-foreground font-sans"
                placeholder="cm"
                placeholderTextColor="rgb(156, 163, 175)"
                value={pantMeasurements.rise}
                onChangeText={(text) => setPantMeasurements({ ...pantMeasurements, rise: text })}
                keyboardType="decimal-pad"
              />
            </View>
            <View className="flex-1" />
          </View>
        </View>

        <View className="mt-4">
          <Pressable className="bg-primary rounded-xl p-4 items-center" onPress={handleSave}>
            <Text className="text-base font-semibold text-primary-foreground font-sans">Save Client</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

