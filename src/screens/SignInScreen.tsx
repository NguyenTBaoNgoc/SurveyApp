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
  onGoToSignUp?: (e: GestureResponderEvent) => void;
  onForgotPassword?: (e: GestureResponderEvent) => void;
  onLogin?: (e: GestureResponderEvent) => void;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SignInScreen: React.FC<Props> = ({
  onGoToSignUp,
  onForgotPassword,
  onLogin,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = (e: GestureResponderEvent) => {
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

    if (valid && onLogin) {
      onLogin(e);
    }
  };

  return (
    <View style={authStyles.container}>
      <View style={authStyles.card}>
        <Text style={authStyles.title}>SIGN IN</Text>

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

        <TouchableOpacity
          style={authStyles.primaryButton}
          onPress={handleLogin}>
          <Text style={authStyles.primaryButtonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onForgotPassword}>
          <Text style={authStyles.linkText}>Forgot password?</Text>
        </TouchableOpacity>

        <Text style={authStyles.footerText}>
          Don&apos;t have an account?{' '}
          <Text style={authStyles.footerLink} onPress={onGoToSignUp}>
            Sign up
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignInScreen;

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