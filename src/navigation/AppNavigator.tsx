import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ForgotEmailScreen from '../screens/ForgotEmailScreen';
import ForgotConfirmScreen from '../screens/ForgotConfirmScreen';
import SurveyScreen from '../screens/HomeMain';


export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  ForgotEmail: undefined;
  ForgotConfirm: undefined;
  Survey: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type SignInProps = NativeStackScreenProps<RootStackParamList, 'SignIn'>;
type SignUpProps = NativeStackScreenProps<RootStackParamList, 'SignUp'>;
type ForgotEmailProps = NativeStackScreenProps<
  RootStackParamList,
  'ForgotEmail'
>;
type ForgotConfirmProps = NativeStackScreenProps<
  RootStackParamList,
  'ForgotConfirm'
>;

const SignInScreenWrapper: React.FC<SignInProps> = ({navigation}) => {
  return (
    <SignInScreen
      onGoToSignUp={() => navigation.navigate('SignUp')}
      onForgotPassword={() => navigation.navigate('ForgotEmail')}
      onLogin={() => {navigation.navigate('Survey')
        // xử lý login sau
      }}
    />
  );
};

const SignUpScreenWrapper: React.FC<SignUpProps> = ({navigation}) => {
  return (
    <SignUpScreen
      onGoToSignIn={() => navigation.navigate('SignIn')}
      onSignUp={() => {
        // xử lý sign up sau
      }}
    />
  );
};

const ForgotEmailScreenWrapper: React.FC<ForgotEmailProps> = ({
  navigation,
}) => {
  return (
    <ForgotEmailScreen
      onContinous={() => navigation.navigate('ForgotConfirm')}
    />
  );
};

const ForgotConfirmScreenWrapper: React.FC<ForgotConfirmProps> = ({
  navigation,
}) => {
  return (
    <ForgotConfirmScreen
      onConfirm={() => {
        // xong thì quay lại màn đăng nhập
        navigation.navigate('SignIn');
      }}
    />
  );
};

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SignIn"
        screenOptions={{
          headerShown: false,
          animation: 'none', // bạn đã tắt hiệu ứng phóng to
        }}>
        <Stack.Screen name="SignIn" component={SignInScreenWrapper} />
        <Stack.Screen name="SignUp" component={SignUpScreenWrapper} />
        <Stack.Screen name="ForgotEmail" component={ForgotEmailScreenWrapper} />
        <Stack.Screen name="ForgotConfirm" component={ForgotConfirmScreenWrapper} />
        <Stack.Screen name="Survey" component={SurveyScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;