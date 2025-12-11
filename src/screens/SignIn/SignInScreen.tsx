import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './SignInScreen.styles';
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import { useNavigation } from '@react-navigation/native';

const SignInScreen = () => {
  const navigation = useNavigation<any>();

  // Hàm xử lý đăng nhập
  const handleLogin = () => {
    console.log("Logged in!"); // Kiểm tra xem dòng này có hiện ở Terminal không
    navigation.navigate('Home'); 
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>SIGN IN</Text>
        
        <AuthInput label="Email" placeholder="ex: NguyenVanA@gmail.com" />
        <AuthInput label="Password" placeholder="Enter password" isPassword />

        {/* 👇 SỬA Ở ĐÂY: Truyền đúng tên hàm vào onPress */}
        <AuthButton title="Login" onPress={handleLogin} />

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