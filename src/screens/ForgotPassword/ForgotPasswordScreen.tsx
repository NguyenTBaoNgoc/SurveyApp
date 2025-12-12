import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../SignIn/SignInScreen.styles'; // Dùng chung style
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import surveyService from '../../api/surveyService'; // Import Service

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Validate Email
  const validateEmail = (): boolean => {
    if (!email.trim()) {
      setEmailError('Vui lòng nhập Email');
      return false;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setEmailError('Email không đúng định dạng');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleContinue = async () => {
    if (!validateEmail()) return;

    try {
      setLoading(true);

      // Gọi API kiểm tra Email tồn tại
      await surveyService.forgotPassword(email);

      setLoading(false);

      // Nếu API không báo lỗi (200 OK) -> Chuyển thẳng sang Reset Password
      navigation.navigate("ResetPassword", { email: email });

    } catch (error: any) {
      setLoading(false);
      // Backend trả về lỗi 400 nếu email không tồn tại
      Alert.alert("Lỗi", error.message || "Email không tồn tại trong hệ thống");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>FORGOT PASSWORD</Text>
        
        <Text style={{ textAlign: 'center', marginBottom: 20, color: '#666' }}>
          Nhập email để tiếp tục đặt lại mật khẩu.
        </Text>

        <AuthInput
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailError('');
          }}
          errorMessage={emailError}
        />

        <AuthButton 
          title={loading ? "Checking..." : "Continue"} 
          onPress={handleContinue} 
        />

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.footerText}>
            Back to <Text style={{ color: '#3498db' }}>Sign In</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ForgotPasswordScreen;