import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../SignIn/SignInScreen.styles'; // Tận dụng style của màn Login
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import surveyService from '../../api/surveyService'; // Import service

const SignUpScreen = () => {
  const navigation = useNavigation<any>();

  // 1. Khai báo State dữ liệu
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  // 2. Khai báo State lỗi (Validation)
  const [nameError, setNameError] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  const [confirmError, setConfirmError] = useState<string>('');

  // 3. State loading
  const [loading, setLoading] = useState<boolean>(false);

  // Hàm kiểm tra hợp lệ
  const validateForm = (): boolean => {
    let isValid = true;
    const emailRegex = /\S+@\S+\.\S+/;

    // Check Email
    if (!email.trim()) {
      setEmailError('Vui lòng nhập Email');
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError('Email không đúng định dạng');
      isValid = false;
    } else {
      setEmailError('');
    }

    // Check Password
    if (!password) {
      setPasswordError('Vui lòng nhập mật khẩu');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Mật khẩu tối thiểu 6 ký tự');
      isValid = false;
    } else {
      setPasswordError('');
    }

    // Check Confirm Password
    if (confirmPassword !== password) {
      setConfirmError('Mật khẩu nhập lại không khớp');
      isValid = false;
    } else {
      setConfirmError('');
    }

    return isValid;
  };

  const handleSignup = async () => {
    // Nếu có lỗi thì dừng lại
    if (!validateForm()) return;

    try {
      setLoading(true);
      
      // Gọi API qua service (đã có IP trong axiosClient)
      // Lưu ý: Backend API Register nhận: fullName, email, password
      await surveyService.register(email, password);

      setLoading(false);

      Alert.alert("Thành công", "Tài khoản đã được tạo! Vui lòng đăng nhập.", [
        { text: "OK", onPress: () => navigation.navigate("SignIn") }
      ]);

    } catch (error: any) {
      setLoading(false);
      console.log(error);
      Alert.alert("Đăng ký thất bại", error.message || "Có lỗi xảy ra");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>SIGN UP</Text>
        {/* --- Email --- */}
        <AuthInput 
          label="Email" 
          placeholder="ex: NguyenVanA@gmail.com"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailError('');
          }}
          errorMessage={emailError}
        />

        {/* --- Password --- */}
        <AuthInput 
          label="Password" 
          placeholder="Enter password" 
          isPassword
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordError('');
          }}
          errorMessage={passwordError}
        />

        {/* --- Confirm Password --- */}
        <AuthInput 
          label="Confirm password" 
          placeholder="Re-enter password" 
          isPassword
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setConfirmError('');
          }}
          errorMessage={confirmError}
        />

        {/* --- Button --- */}
        <AuthButton 
          title={loading ? "Creating account..." : "Sign up"} 
          onPress={handleSignup} 
        />

        {/* --- Footer Link --- */}
        <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.footerText}>
            Have an account? <Text style={{ color: '#3498db' }}>Sign in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignUpScreen;