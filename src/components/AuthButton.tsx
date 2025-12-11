import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface AuthButtonProps {
  title: string;
  onPress: () => void;
}

export const AuthButton = ({ title, onPress }: AuthButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 25, // Bo tròn nhiều như thiết kế
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },
  text: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
});