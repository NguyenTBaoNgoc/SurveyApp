import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';
import {authStyles} from '../styles/authStyles';

type Props = {
  onConfirm?: (e: GestureResponderEvent) => void;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotPasswordConfirmScreen: React.FC<Props> = ({onConfirm}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleConfirm = (e: GestureResponderEvent) => {
    let valid = true;

    if (!emailRegex.test(email.trim())) {
      setEmailError('Email không hợp lệ');
      valid = false;
    } else {
      setEmailError('');
    }

    if (password.length < 6) {
      setPasswordError('Mật khẩu tối thiểu 6 ký tự');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (valid && onConfirm) {
      onConfirm(e);
    }
  };

  return (
    <View style={authStyles.container}>
      <View style={authStyles.card}>
        <Text style={authStyles.title}>FORGOT PASSWORD</Text>

        <View style={authStyles.fieldContainer}>
          <Text style={authStyles.label}>Email</Text>
          <TextInput
            style={[
              authStyles.input,
              emailError ? localStyles.inputError : null,
            ]}
            placeholder="Enter your email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {!!emailError && <Text style={localStyles.errorText}>{emailError}</Text>}
        </View>

        <View style={authStyles.fieldContainer}>
          <Text style={authStyles.label}>Confirm your password</Text>
          <TextInput
            style={[
              authStyles.input,
              passwordError ? localStyles.inputError : null,
            ]}
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {!!passwordError && (
            <Text style={localStyles.errorText}>{passwordError}</Text>
          )}
        </View>

        <TouchableOpacity
          style={authStyles.primaryButton}
          onPress={handleConfirm}>
          <Text style={authStyles.primaryButtonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ForgotPasswordConfirmScreen;

const localStyles = StyleSheet.create({
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: '#d32f2f',
  },
  inputError: {
    borderColor: '#d32f2f',
  },
});