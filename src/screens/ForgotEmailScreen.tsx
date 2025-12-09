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
  onContinous?: (e: GestureResponderEvent) => void;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotEmailScreen: React.FC<Props> = ({onContinous}) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleContinous = (e: GestureResponderEvent) => {
    if (!emailRegex.test(email.trim())) {
      setEmailError('Email không hợp lệ');
      return;
    }
    setEmailError('');
    if (onContinous) {
      onContinous(e);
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

        <TouchableOpacity
          style={authStyles.primaryButton}
          onPress={handleContinous}>
          <Text style={authStyles.primaryButtonText}>Continous</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ForgotEmailScreen;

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