import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../SignIn/SignInScreen.styles'; 
import { AuthInput } from '../../components/AuthInput';
import { AuthButton } from '../../components/AuthButton';
import { useNavigation } from '@react-navigation/native';

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.headerTitle}>FORGOT PASSWORD</Text>
        
        <AuthInput label="Email" placeholder="Enter your email" />

        <AuthButton 
          title="Continue" 
          onPress={() => navigation.navigate('ResetPassword')} 
        />
      </View>
    </View>
  );
};
export default ForgotPasswordScreen;