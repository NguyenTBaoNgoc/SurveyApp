import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import bộ điều hướng chính
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* AppNavigator đã chứa tất cả các màn hình (Home, Survey, Result...)
        Nên ở đây chỉ cần gọi nó ra là xong.
      */}
      <AppNavigator />
      
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}