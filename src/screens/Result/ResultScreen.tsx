import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CustomHeader } from '../../components/CustomHeader';
// Import file styles đã gộp (nhớ đảm bảo file ResultScreen.styles.js đã được cập nhật như mình gửi trước đó)
import { styles } from './ResultScreen.styles'; 
import { COLORS } from '../../constants/colors';

// --- 1. COMPONENT CON: BIỂU ĐỒ TRÒN ---
const CircleChart = ({ percent = "100%" }) => (
  <View style={styles.chartCircle}>
    <Text style={styles.chartText}>{percent}</Text>
  </View>
);

// --- 2. COMPONENT CHÍNH ---
const ResultScreen = () => {
  const navigation = useNavigation();
  
  // State quản lý Tabs
  const [activeTab, setActiveTab] = useState('stats'); // 'stats' | 'detail'
  
  // --- SỬA LỖI ĐỎ Ở ĐÂY ---
  // Thêm <any> để báo rằng biến này sẽ chứa dữ liệu sau này, không phải chỉ là null
  const [surveyData, setSurveyData] = useState<any>(null); 
  const [isLoading, setIsLoading] = useState(false);

  // Hàm gọi API giả lập
  const handleRefresh = () => {
    console.log("Đang chờ kết nối API...");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <CustomHeader currentScreen="Result" />

      <ScrollView contentContainerStyle={styles.contentContainer}>
        
        {/* --- KHỐI 1: MENU TAB --- */}
        <View style={styles.tabCard}>
          <Text style={styles.tabTitle}>Tổng số khảo sát</Text>
          <View style={styles.tabRow}>
            {/* Nút Tab Thống kê */}
            <TouchableOpacity 
              style={styles.tabButton} 
              onPress={() => setActiveTab('stats')}
            >
              <Text style={activeTab === 'stats' ? styles.activeTabText : styles.inactiveTabText}>
                Bảng thống kê
              </Text>
            </TouchableOpacity>

            {/* Nút Tab Chi tiết */}
            <TouchableOpacity 
              style={styles.tabButton} 
              onPress={() => setActiveTab('detail')}
            >
              <Text style={activeTab === 'detail' ? styles.activeTabText : styles.inactiveTabText}>
                Chi tiết kết quả
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* --- KHỐI 2: NỘI DUNG --- */}
        
        {/* Trường hợp A: Đang tải */}
        {isLoading && (
          <View style={{ marginTop: 50 }}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={{ textAlign: 'center', marginTop: 10, color: '#666' }}>
              Đang tải kết quả...
            </Text>
          </View>
        )}

        {/* Trường hợp B: KHÔNG CÓ DỮ LIỆU */}
        {!isLoading && !surveyData && (
          <View style={{ alignItems: 'center', marginTop: 80 }}>
            <Text style={{ fontSize: 18, color: '#999', marginBottom: 10, fontWeight: '500' }}>
              Không có dữ liệu
            </Text>
            <Text style={{ fontSize: 14, color: '#bbb' }}>
              Chưa có phản hồi nào được ghi nhận.
            </Text>
            
            <TouchableOpacity 
              onPress={handleRefresh}
              style={{ marginTop: 20, padding: 10 }}
            >
              <Text style={{ color: COLORS.primary }}>Tải lại trang</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Trường hợp C: CÓ DỮ LIỆU */}
        {!isLoading && surveyData && (
          <>
            {/* === NỘI DUNG TAB THỐNG KÊ === */}
            {activeTab === 'stats' && (
              <>
                {/* Card Thống kê chung */}
                <View style={styles.statsCard}>
                  <View style={styles.infoContainer}>
                    <Text style={styles.infoText}>Số người tham gia: {surveyData.totalParticipants}</Text>
                    <Text style={styles.infoText}>Hoàn thành: {surveyData.completed}</Text>
                  </View>
                  <View style={styles.chartContainer}>
                    <CircleChart percent="100%" />
                  </View>
                </View>

                {/* Card Thống kê câu hỏi */}
                <View style={styles.statsCard}>
                  <View style={{ flex: 1 }}>
                      <Text style={[styles.infoText, {fontWeight: 'bold'}]}>Câu hỏi 1</Text>
                      <Text style={styles.infoText}>Phản hồi</Text>
                  </View>
                  <View style={styles.chartContainer}>
                    <CircleChart percent="100%" />
                  </View>
                  
                  <View style={styles.legendContainer}>
                    <View style={styles.legendItem}>
                      <View style={[styles.legendDot, { backgroundColor: '#32CD32' }]} /> 
                      <Text style={styles.legendText}>Đáp án A</Text>
                    </View>
                    {/* Các legend khác... */}
                  </View>
                </View>
              </>
            )}

            {/* === NỘI DUNG TAB CHI TIẾT === */}
            {activeTab === 'detail' && (
              <View>
                {/* Loop qua danh sách người dùng */}
                {/* Thêm dấu ? (optional chaining) để tránh crash nếu submissions chưa kịp load */}
                {surveyData.submissions && surveyData.submissions.map((item: any) => (
                  <TouchableOpacity 
                    key={item.id} 
                    // SỬA: Dùng styles.userRow thay vì detailStyles.userRow
                    style={styles.userRow}
                    onPress={() => navigation.navigate('UserDetail', { userData: item })}
                  >
                    <View style={{flex: 1}}>
                      {/* SỬA: Dùng styles.userEmail */}
                      <Text style={styles.userEmail}>{item.email}</Text>
                      <Text style={styles.viewDetailText}>Xem chi tiết &gt;</Text>
                    </View>
                    <View style={styles.dateBadge}>
                       {/* SỬA: Dùng styles.dateText */}
                      <Text style={styles.dateText}>{item.date}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </>
        )}

      </ScrollView>
    </View>
  );
};

export default ResultScreen;