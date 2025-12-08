import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Header } from '../components/Header';

export default function CreateSurveyScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <Header />
      
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        
        {/* Menu Actions (Floating style like design) */}
        <View className="bg-white self-center -mt-8 mb-6 px-6 py-3 rounded-xl shadow-sm flex-row space-x-4 border border-gray-100">
           <TouchableOpacity className="flex-row items-center mr-4">
              <Text className="text-green-600 mr-1">▶</Text>
              <Text className="text-gray-600 text-xs font-bold">Create survey</Text>
           </TouchableOpacity>
           <TouchableOpacity className="flex-row items-center">
              <Text className="text-green-600 mr-1">▶</Text>
              <Text className="text-gray-400 text-xs">Survey results</Text>
           </TouchableOpacity>
        </View>

        {/* Survey Title Card */}
        <View className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="font-bold text-lg text-gray-800">Title of survey</Text>
            <View className="bg-gray-200 px-2 py-1 rounded">
               <Text className="text-xs text-gray-500">Set date:</Text>
            </View>
          </View>
          <TextInput 
             className="border-b border-gray-200 py-1 text-gray-600 text-sm"
             placeholder="Description..."
          />
        </View>

        {/* Question Card */}
        <View className="bg-white rounded-xl shadow-sm border border-brand-green overflow-hidden">
           {/* Card Header */}
           <View className="bg-gray-50 p-3 flex-row justify-between items-center border-b border-gray-100">
              <Text className="font-bold text-gray-700">Title question</Text>
              <View className="flex-row items-center space-x-2">
                 <View className="bg-green-100 px-2 py-1 rounded flex-row items-center">
                    <Text className="text-brand-green text-xs font-bold">▼ Type question</Text>
                 </View>
                 <TouchableOpacity className="bg-green-600 w-6 h-6 rounded-full items-center justify-center">
                    <Text className="text-white text-xs font-bold">+</Text>
                 </TouchableOpacity>
                 <TouchableOpacity className="bg-red-500 w-6 h-6 rounded-md items-center justify-center">
                    <Text className="text-white text-xs">🗑</Text>
                 </TouchableOpacity>
              </View>
           </View>

           {/* Answers List */}
           <View className="p-4 space-y-3">
              {[1, 2, 3].map((item) => (
                <View key={item} className="flex-row items-center justify-between">
                   <View className="flex-row items-center flex-1">
                      <View className="w-4 h-4 rounded-full border border-gray-300 bg-gray-100 mr-3" />
                      <Text className="text-gray-500 font-bold">Answer {item}</Text>
                   </View>
                   <Text className="text-gray-300">x</Text>
                </View>
              ))}
              
              <TouchableOpacity className="flex-row items-center mt-2">
                 <View className="w-4 h-4 rounded-full border border-gray-300 mr-3" />
                 <Text className="text-gray-400 italic">Add answer</Text>
              </TouchableOpacity>
           </View>

           {/* Footer */}
           <View className="p-2 items-end border-t border-gray-100">
              <View className="flex-row items-center">
                 <View className="w-3 h-3 border border-gray-400 rounded-full mr-1" />
                 <Text className="text-xs text-gray-500">Obligatory</Text>
              </View>
           </View>
        </View>

      </ScrollView>
    </View>
  );
}