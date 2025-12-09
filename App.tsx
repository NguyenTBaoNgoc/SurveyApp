// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import Types
import { RootStackParamList } from './src/navigation/types';

// Import các màn hình (Đảm bảo các file này dùng export default)
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeMain from './src/screens/HomeMain';
import HomeStats from './src/screens/HomeStats';
import HomeDetail from './src/screens/HomeDetail';

// Tạo Stack
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login" // Màn hình đầu tiên hiện lên
        screenOptions={{
          headerShown: false, // Ẩn header mặc định
          animation: 'slide_from_right', // Hiệu ứng lướt sang phải
        }}
      >
        {/* Nhóm Authentication */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* Nhóm Chức năng chính */}
        <Stack.Screen name="HomeMain" component={HomeMain} />
        <Stack.Screen name="HomeStats" component={HomeStats} />
        <Stack.Screen name="HomeDetail" component={HomeDetail} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}