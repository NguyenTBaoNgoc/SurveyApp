// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import Types
import { RootStackParamList } from './src/navigation/types';

// Import các màn hình (Đảm bảo bạn đã tạo file trong thư mục screens)
import LoginScreen from './src/screens/Login';
import RegisterScreen from './src/screens/Register';
import HomeMain from './src/screens/HomeMain';
import HomeStats from './src/screens/HomeResultStats';
import HomeDetail from './src/screens/HomeResultDetail';

// Tạo Stack
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login" // Màn hình đầu tiên hiện lên
        screenOptions={{
          headerShown: false, // Ẩn header mặc định của React Navigation (vì mình đã code Header riêng rồi)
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