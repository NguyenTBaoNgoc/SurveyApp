import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { AuthInput } from '../components/AuthInput';
import { AuthButton } from '../components/AuthButton';

export default function LoginScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
          
          {/* Card Container */}
          <View className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 items-center">
            
            {/* Title - Dùng font serif để giống ảnh */}
            <Text className="text-3xl font-serif font-bold text-brand-green mb-8 uppercase tracking-widest">
              Sign In
            </Text>

            {/* Inputs */}
            <AuthInput 
              label="Email" 
              placeholder="Ex: NguyenVanA@gmail.com" 
              keyboardType="email-address"
            />
            
            <AuthInput 
              label="Password" 
              placeholder="Ex: VanA_4869" 
              secureTextEntry
            />

            {/* Button */}
            <AuthButton title="Login" onPress={() => console.log('Login pressed')} />

            {/* Footer Links */}
            <TouchableOpacity className="mt-4">
              <Text className="text-blue-500 text-xs underline">Forgot password</Text>
            </TouchableOpacity>

            <View className="flex-row mt-2">
              <Text className="text-gray-500 text-xs">Don't have an account? </Text>
              <TouchableOpacity>
                <Text className="text-blue-500 text-xs">Sign up</Text>
              </TouchableOpacity>
            </View>

          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}