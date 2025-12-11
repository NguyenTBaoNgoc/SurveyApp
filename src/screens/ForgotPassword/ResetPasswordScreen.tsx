import React from 'react';
import { View, Text, Alert } from 'react-native';
import { styles } from '../SignIn/SignInScreen.styles';
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
// 1. Import hook điều hướng
import { useNavigation } from '@react-navigation/native';

const ResetPasswordScreen = () => {
  // 2. Khai báo biến navigation
  const navigation = useNavigation<any>();

  const handleConfirm = () => {
    // Chỗ này sau này bạn sẽ gọi API đổi mật khẩu thật
    console.log('Reset password logic here...');

    // Hiển thị thông báo thành công (tuỳ chọn)
    Alert.alert("Success", "Password reset successfully!", [
      { 
        text: "OK", 
        // 3. Khi bấm OK thì chuyển về trang Login
        onPress: () => navigation.navigate('SignIn') 
      }
    ]);
    
    // Hoặc nếu không muốn hiện thông báo thì dùng dòng dưới này chạy luôn:
    // navigation.navigate('SignIn');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>FORGOT PASSWORD</Text>
        
        <AuthInput label="Email" placeholder="Enter your email" />
        <AuthInput label="Confirm your password" placeholder="Enter your password" isPassword />

        {/* 4. Gọi hàm xử lý khi bấm nút */}
        <AuthButton title="Confirm" onPress={handleConfirm} />
      </View>
    </View>
  );
};

export default ResetPasswordScreen;