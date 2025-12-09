import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  GestureResponderEvent,
  StyleSheet,
} from 'react-native';
import {authStyles} from '../styles/authStyles';

type Props = {
  onGoToSignIn?: (e: GestureResponderEvent) => void;
  onSignUp?: (e: GestureResponderEvent) => void;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SignUpScreen: React.FC<Props> = ({onGoToSignIn, onSignUp}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const handleSignUp = (e: GestureResponderEvent) => {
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

    if (confirm !== password) {
      setConfirmError('Mật khẩu xác nhận không khớp');
      valid = false;
    } else {
      setConfirmError('');
    }

    if (valid && onSignUp) {
      onSignUp(e);
    }
  };

  return (
    <View style={authStyles.container}>
      <View style={authStyles.card}>
        <Text style={authStyles.title}>SIGN UP</Text>

        <View style={authStyles.fieldContainer}>
          <Text style={authStyles.label}>Email</Text>
          <TextInput
            style={[
              authStyles.input,
              emailError ? localStyles.inputError : null,
            ]}
            placeholder="EX:NguyenvanA@gmail.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {!!emailError && <Text style={localStyles.errorText}>{emailError}</Text>}
        </View>

        <View style={authStyles.fieldContainer}>
          <Text style={authStyles.label}>Password</Text>
          <TextInput
            style={[
              authStyles.input,
              passwordError ? localStyles.inputError : null,
            ]}
            placeholder="EX:VanA__4869"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {!!passwordError && (
            <Text style={localStyles.errorText}>{passwordError}</Text>
          )}
        </View>

        <View style={authStyles.fieldContainer}>
          <Text style={authStyles.label}>Confirm password</Text>
          <TextInput
            style={[
              authStyles.input,
              confirmError ? localStyles.inputError : null,
            ]}
            placeholder="EX:VanA__4869"
            placeholderTextColor="#999"
            secureTextEntry
            value={confirm}
            onChangeText={setConfirm}
          />
          {!!confirmError && (
            <Text style={localStyles.errorText}>{confirmError}</Text>
          )}
        </View>

        <TouchableOpacity
          style={authStyles.primaryButton}
          onPress={handleSignUp}>
          <Text style={authStyles.primaryButtonText}>Sign up</Text>
        </TouchableOpacity>

        <Text style={authStyles.footerText}>
          Have an account?{' '}
          <Text style={authStyles.footerLink} onPress={onGoToSignIn}>
            Sign in
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignUpScreen;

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