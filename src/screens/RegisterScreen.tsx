import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { AuthInput } from '../components/AuthInput';
import { AuthButton } from '../components/AuthButton';

export default function RegisterScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50 justify-center p-5">
      <View className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 items-center">
        
        <Text className="text-3xl font-serif font-bold text-brand-green mb-6 uppercase tracking-widest">
          Sign Up
        </Text>

        <AuthInput label="Email" placeholder="Ex: NguyenVanA@gmail.com" />
        <AuthInput label="Password" placeholder="Ex: VanA_4869" secureTextEntry />
        <AuthInput label="Confirm password" placeholder="Ex: VanA_4869" secureTextEntry />

        <AuthButton title="Sign up" onPress={() => console.log('Sign up')} />

        <View className="flex-row mt-4">
          <Text className="text-gray-500 text-xs">Have an account? </Text>
          <TouchableOpacity>
            <Text className="text-blue-500 text-xs">Sign in</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}