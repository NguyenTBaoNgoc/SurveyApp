import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, Image } from 'react-native';

interface HeaderProps {
  title?: string;
}
const Header: React.FC<HeaderProps> = ({ title = "Survey" }) => {
  return (
    <View className="bg-brand-green pt-12 pb-4 px-4 shadow-md rounded-b-3xl z-10">
      <StatusBar barStyle="light-content" backgroundColor="#1B4D24" />
      
      {/* Title */}
      <View className="items-center mb-4">
        <Text className="text-white text-3xl font-serif font-bold tracking-widest">
          {title}
        </Text>
      </View>

      {/* Action Bar */}
      <View className="flex-row justify-between items-center">
        
        {/* Menu Icon (Vẫn dùng ảnh) */}
        <TouchableOpacity>
           <Image 
             source={require('../assets/Menu.png')} 
             className="w-8 h-8" 
             resizeMode="contain" 
             style={{ tintColor: 'white' }} 
           />
        </TouchableOpacity>

        {/* Center Actions */}
        <View className="flex-row items-center space-x-3 bg-white/20 px-4 py-1.5 rounded-full border border-white/30">
          <Image source={require('../assets/Link.png')} className="w-5 h-5" resizeMode="contain" />
          
          {/* NÚT EXPORT (Code thuần) */}
          <TouchableOpacity className="bg-white px-5 py-1 rounded-full shadow-sm">
             <Text className="text-brand-green font-bold text-xs uppercase">Export</Text>
          </TouchableOpacity>
        </View>

        {/* User Avatar (Vẫn dùng ảnh) */}
        <TouchableOpacity>
           <Image 
             source={require('../assets/Account.png')} 
             className="w-9 h-9 rounded-full border-2 border-white" 
           />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// SỬ DỤNG DEFAULT EXPORT để khớp với các file màn hình
export default Header;