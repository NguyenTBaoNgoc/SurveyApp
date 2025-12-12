import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { styles } from '../SignIn/SignInScreen.styles';
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import surveyService from '../../api/surveyService';

const ResetPasswordScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  
  // Lấy email từ trang trước truyền sang
  const email = route.params?.email || '';

  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  
  const [passwordError, setPasswordError] = useState<string>('');
  const [confirmError, setConfirmError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const validateForm = () => {
    let isValid = true;
    
    if (newPassword.length < 6) {
        setPasswordError("Mật khẩu tối thiểu 6 ký tự");
        isValid = false;
    } else {
        setPasswordError("");
    }

    if (newPassword !== confirmPassword) {
        setConfirmError("Mật khẩu nhập lại không khớp");
        isValid = false;
    } else {
        setConfirmError("");
    }
    return isValid;
  }

  const handleReset = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      
      // Gọi API đổi mật khẩu (Không cần OTP)
      await surveyService.resetPassword(email, newPassword);
      
      setLoading(false);

      Alert.alert("Thành công", "Đổi mật khẩu thành công! Vui lòng đăng nhập lại.", [
        { 
            text: "Đăng nhập ngay", 
            // popToTop: Quay về màn hình đầu tiên (Login) và xóa lịch sử
            onPress: () => navigation.popToTop() 
        }
      ]);

    } catch (error: any) {
      setLoading(false);
      Alert.alert("Thất bại", error.message || "Có lỗi xảy ra");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>RESET PASSWORD</Text>
        <Text style={{textAlign: 'center', marginBottom: 20, color: '#666'}}>
          Đang đổi mật khẩu cho tài khoản:{'\n'}
          <Text style={{fontWeight: 'bold', color: '#000'}}>{email}</Text>
        </Text>

        {/* Mật khẩu mới */}
        <AuthInput
          label="New Password"
          placeholder="Enter new password"
          isPassword
          value={newPassword}
          onChangeText={(text) => {
             setNewPassword(text);
             setPasswordError('');
          }}
          errorMessage={passwordError}
        />

        {/* Nhập lại mật khẩu */}
        <AuthInput
          label="Confirm Password"
          placeholder="Re-enter password"
          isPassword
          value={confirmPassword}
          onChangeText={(text) => {
             setConfirmPassword(text);
             setConfirmError('');
          }}
          errorMessage={confirmError}
        />

        <AuthButton 
          title={loading ? "Updating..." : "Confirm Change"} 
          onPress={handleReset} 
        />
      </View>
    </View>
  );
};

export default ResetPasswordScreen;