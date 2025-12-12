import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface AuthInputProps {
  label: string;
  placeholder: string;
  isPassword?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
  errorMessage?: string; // 👈 Thêm cái này: Nhận thông báo lỗi từ cha
}

export const AuthInput = ({ 
  label, 
  placeholder, 
  isPassword, 
  value, 
  onChangeText, 
  errorMessage // 👈 Lấy ra dùng
}: AuthInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      
      <TextInput
        style={[
          styles.input, 
          errorMessage ? styles.inputError : null // 👈 Nếu có lỗi thì viền đỏ
        ]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.placeholder}
        secureTextEntry={isPassword}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none" // Quan trọng: Email không nên tự viết hoa
      />
      
      {/* 👇 Hiển thị dòng lỗi nếu có */}
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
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
    backgroundColor: '#fff',
  },
  // 👇 Thêm style cho trạng thái lỗi
  inputError: {
    borderColor: 'red',
    borderWidth: 1.5,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    fontStyle: 'italic',
  },
});