import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native';

interface AuthButtonProps extends TouchableOpacityProps {
  title: string;
}

export const AuthButton: React.FC<AuthButtonProps> = ({ title, ...props }) => {
  return (
    <TouchableOpacity
      className="w-full bg-brand-green py-3 rounded-lg items-center justify-center mt-2 shadow-sm"
      activeOpacity={0.8}
      {...props}
    >
      <Text className="text-white font-bold text-lg">{title}</Text>
    </TouchableOpacity>
  );
};