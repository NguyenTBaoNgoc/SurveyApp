import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Header from '../components/HeaderMain';

export default function SurveyStatsScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView contentContainerStyle={{ padding: 16 }}>
         {/* Sub Menu */}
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

        {/* Tabs Control */}
        <View className="border border-brand-green rounded-xl bg-white p-1 flex-row mb-6 overflow-hidden">
           <View className="flex-1 py-2 items-center">
              <Text className="text-brand-green font-bold">Bảng thống kê</Text>
              <View className="h-0.5 w-1/2 bg-brand-green mt-1" />
           </View>
           <View className="flex-1 py-2 items-center bg-gray-50">
              <Text className="text-gray-500">Chi tiết kết quả</Text>
           </View>
        </View>

        {/* Card: Tổng số */}
        <View className="bg-white rounded-xl p-5 shadow-sm border border-brand-green mb-4 flex-row justify-between items-center">
           <View>
              <Text className="text-gray-500 font-medium">Số người tham gia khảo sát</Text>
              <Text className="text-gray-500 font-medium mt-1">Số người hoàn thành khảo sát</Text>
           </View>
           {/* Mock Circle Chart */}
           <View className="w-16 h-16 rounded-full bg-brand-green items-center justify-center">
              <Text className="text-white font-bold">100%</Text>
           </View>
        </View>

        {/* Card: Chi tiết câu hỏi */}
        <View className="bg-white rounded-xl p-5 shadow-sm border border-brand-green">
           <Text className="text-gray-500 mb-1">Câu hỏi</Text>
           <Text className="font-bold text-gray-700 mb-4">Câu trả lời</Text>

           <View className="flex-row items-center justify-between">
              {/* Mock Donut Chart */}
              <View className="w-24 h-24 rounded-full border-[10px] border-brand-green items-center justify-center border-l-yellow-400 border-t-red-500">
                 <Text className="text-white text-xs bg-brand-green px-2 py-1 rounded-full">100%</Text>
              </View>

              {/* Legend */}
              <View className="space-y-1">
                 <View className="flex-row items-center"><View className="w-2 h-2 rounded-full bg-green-600 mr-2"/><Text className="text-xs text-gray-600">Đáp án A</Text></View>
                 <View className="flex-row items-center"><View className="w-2 h-2 rounded-full bg-yellow-400 mr-2"/><Text className="text-xs text-gray-600">Đáp án B</Text></View>
                 <View className="flex-row items-center"><View className="w-2 h-2 rounded-full bg-orange-500 mr-2"/><Text className="text-xs text-gray-600">Đáp án C</Text></View>
                 <View className="flex-row items-center"><View className="w-2 h-2 rounded-full bg-blue-400 mr-2"/><Text className="text-xs text-gray-600">Đáp án D</Text></View>
              </View>
           </View>
        </View>

      </ScrollView>
    </View>
  );
}