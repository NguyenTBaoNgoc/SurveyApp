import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './SignInScreen.styles';
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import surveyService from '../../api/surveyService';

const SignInScreen = () => {
  // Dùng <any> cho navigation để tránh lỗi type nếu chưa định nghĩa RootParamList
  const navigation = useNavigation<any>();

  // 1. State lưu dữ liệu (Type inference tự hiểu là string)
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  // 2. State lưu thông báo lỗi
  const [emailError, setEmailError] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');

  // 3. State loading
  const [loading, setLoading] = useState<boolean>(false);

  // Hàm kiểm tra tính hợp lệ (Validation)
  const validateForm = (): boolean => {
    let isValid = true;

    // Regex kiểm tra email cơ bản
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
      setPasswordError('Mật khẩu phải có ít nhất 6 ký tự');
      isValid = false;
    } else {
      setPasswordError('');
    }

    return isValid;
  };

  const handleLogin = async () => {
    // Nếu validate thất bại thì dừng
    if (!validateForm()) return;

    try {
      setLoading(true);
      console.log('Đang đăng nhập...');

      // Gọi API
      const res: any = await surveyService.login(email, password);

      setLoading(false);

      // Nếu thành công -> Chuyển màn hình
      Alert.alert("Thành công", `Xin chào ${res.data.fullName}`, [
        { 
          text: "OK", 
          // Sửa lỗi: Bọc lệnh navigate vào trong một hàm mũi tên
          onPress: () => {
            navigation.navigate('Home', { userId: res.data.userId }); 
          }
        }
      ]);
    } catch (error: any) {
      setLoading(false);
      console.error('Lỗi login:', error);
      Alert.alert('Đăng nhập thất bại', error.message || 'Lỗi kết nối Server');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>SIGN IN</Text>

        <AuthInput
          label="Email"
          placeholder="ex: NguyenVanA@gmail.com"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailError(''); // Xóa lỗi khi người dùng bắt đầu gõ lại
          }}
          errorMessage={emailError} // Truyền lỗi xuống component con
        />

        <AuthInput
          label="Password"
          placeholder="Enter password"
          isPassword
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordError(''); // Xóa lỗi khi gõ lại
          }}
          errorMessage={passwordError}
        />

        <AuthButton
          title={loading ? 'Logging in...' : 'Login'}
          onPress={handleLogin}
          // Bạn có thể thêm prop disabled vào AuthButton nếu muốn chặn bấm khi đang loading
        />

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.linkText}>Forgot password</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.footerText}>
            Don't have an account? <Text style={{ color: '#3498db' }}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignInScreen;