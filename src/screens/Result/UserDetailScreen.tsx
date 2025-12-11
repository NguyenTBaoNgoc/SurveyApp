import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { CustomHeader } from '../../components/CustomHeader';
import { COLORS } from '../../constants/colors';
import { useRoute } from '@react-navigation/native';

const UserDetailScreen = () => {
  const route = useRoute<any>();
  // Lấy dữ liệu được truyền từ trang danh sách sang
  const { userData } = route.params || {}; 

  return (
    <View style={styles.container}>
      <CustomHeader currentScreen="Result" />
      
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Card thông tin người dùng */}
        <View style={styles.userCard}>
          <Text style={styles.label}>Người thực hiện:</Text>
          <Text style={styles.emailText}>{userData?.email}</Text>
          <View style={styles.divider} />
          <Text style={styles.label}>Ngày hoàn thành:</Text>
          <Text style={styles.dateText}>{userData?.date}</Text>
        </View>

        {/* Danh sách câu trả lời */}
        <Text style={styles.sectionTitle}>Bài làm chi tiết:</Text>

        {userData?.answers.map((item: any, index: number) => (
          <View key={index} style={styles.answerCard}>
            <Text style={styles.questionTitle}>
              Câu {index + 1}: {item.question}
            </Text>
            <View style={styles.answerBox}>
              <Text style={styles.answerText}>{item.answer}</Text>
            </View>
          </View>
        ))}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 15, paddingBottom: 50 },
  
  // Card thông tin user
  userCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.primary,
    elevation: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  label: { fontSize: 12, color: '#666', marginBottom: 4 },
  emailText: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary },
  dateText: { fontSize: 14, color: '#333' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#333' },

  // Card câu trả lời
  answerCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  questionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  answerBox: {
    backgroundColor: '#E8F5E9', // Nền xanh nhạt
    padding: 10,
    borderRadius: 5,
  },
  answerText: { fontSize: 14, color: '#333' },
});

export default UserDetailScreen;