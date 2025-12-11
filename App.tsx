import React from 'react';
import { StatusBar } from 'expo-status-bar';
// Import cái bộ điều hướng mình vừa làm
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <>
      {/* Gọi AppNavigator ra, nó sẽ tự động chạy màn hình đầu tiên (SignIn) */}
      <AppNavigator />
      
      {/* Thanh trạng thái (pin, sóng, giờ...) */}
      <StatusBar style="auto" />
    </>
  );
}