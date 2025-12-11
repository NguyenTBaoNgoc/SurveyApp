import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../SignIn/SignInScreen.styles'; // Tạm dùng chung style cho tiện
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import { useNavigation } from '@react-navigation/native';

const SignUpScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>SIGN UP</Text>
        
        <AuthInput label="Email" placeholder="ex: NguyenVanA@gmail.com" />
        <AuthInput label="Password" placeholder="Enter password" isPassword />
        <AuthInput label="Confirm password" placeholder="Re-enter password" isPassword />

        <AuthButton title="Sign up" onPress={() => console.log('Sign up pressed')} />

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