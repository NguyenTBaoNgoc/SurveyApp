import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';

interface AuthInputProps extends TextInputProps {
  label: string;
}

export const AuthInput: React.FC<AuthInputProps> = ({ label, ...props }) => {
  return (
    <View className="mb-4 w-full">
      <Text className="text-gray-600 mb-1 text-sm">{label}</Text>
      <TextInput
        className="w-full border border-brand-border rounded-lg px-4 py-3 bg-white text-gray-800"
        placeholderTextColor="#9CA3AF"
        {...props}
      />
    </View>
  );
};