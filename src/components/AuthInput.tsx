import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface AuthInputProps {
  label: string;
  placeholder: string;
  isPassword?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
}

export const AuthInput = ({ label, placeholder, isPassword, value, onChangeText }: AuthInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.placeholder}
        secureTextEntry={isPassword}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 15, width: '100%' },
  label: { fontSize: 14, color: COLORS.text, marginBottom: 5, opacity: 0.7 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 5,
    padding: 10,
    fontSize: 14,
    color: COLORS.text,
  },
});