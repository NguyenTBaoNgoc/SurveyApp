import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Header from '../components/HeaderMain';

export default function SurveyDetailScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView contentContainerStyle={{ padding: 16 }}>
         {/* Sub Menu (Giữ nguyên như các trang kia) */}
         <View className="bg-white self-center -mt-8 mb-6 px-6 py-3 rounded-xl shadow-sm flex-row space-x-4 border border-gray-100">
            <View className="flex-row items-center mr-4">
               <Text className="text-gray-400 mr-1">▷</Text>
               <Text className="text-gray-400 text-xs">Create survey</Text>
            </View>
            <View className="flex-row items-center">
               <Text className="text-green-600 mr-1">▶</Text>
               <Text className="text-gray-800 text-xs font-bold">Survey results</Text>
            </View>
         </View>

        {/* Tabs Control - Active bên phải */}
        <View className="border border-brand-green rounded-xl bg-white p-1 flex-row mb-6 overflow-hidden">
           <View className="flex-1 py-2 items-center bg-gray-50">
              <Text className="text-gray-500">Bảng thống kê</Text>
           </View>
           <View className="flex-1 py-2 items-center">
              <Text className="text-brand-green font-bold">Chi tiết kết quả</Text>
              <View className="h-0.5 w-1/2 bg-brand-green mt-1" />
           </View>
        </View>

        {/* Main List */}
        <View className="bg-white rounded-xl shadow-sm border border-brand-green overflow-hidden pb-4">
           {/* List Header */}
           <View className="p-4 bg-gray-50 border-b border-gray-200">
               <Text className="font-bold text-lg text-gray-800">Tiêu đề khảo sát</Text>
               <View className="bg-gray-200 self-start px-3 py-1 rounded-full mt-2">
                  <Text className="text-xs text-gray-500">Ngày hoàn thành</Text>
               </View>
           </View>

           {/* List Items */}
           <View className="p-4 space-y-3">
              {[1, 2, 3].map((item) => (
                 <View key={item} className="border border-brand-green rounded-xl p-3 bg-white">
                    <Text className="text-gray-700 font-medium mb-1">Câu hỏi khảo sát</Text>
                    <Text className="text-gray-500 text-sm">Câu trả lời</Text>
                 </View>
              ))}
           </View>
        </View>

      </ScrollView>
    </View>
  );
}