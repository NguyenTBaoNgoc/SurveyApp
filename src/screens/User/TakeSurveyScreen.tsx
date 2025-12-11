import React, { useState } from 'react';
import { 
  View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Alert 
} from 'react-native';
import { CustomHeader } from '../../components/CustomHeader'; // Import Header của bạn
import { COLORS } from '../../constants/colors';

const MOCK_SURVEY_DATA = {
  title: "Khảo sát mức độ hài lòng về Canteen",
  description: "Vui lòng cho chúng tôi biết ý kiến của bạn để cải thiện chất lượng phục vụ.",
  questions: [
    {
      id: 1,
      type: 'single', // Chọn 1
      question: "Bạn thường ăn tại Canteen vào buổi nào?",
      options: ["Buổi sáng", "Buổi trưa", "Buổi tối", "Không cố định"]
    },
    {
      id: 2,
      type: 'multi', // Chọn nhiều
      question: "Bạn thích món ăn nào nhất? (Có thể chọn nhiều)",
      options: ["Cơm sườn", "Bún bò", "Phở", "Bánh mì"]
    },
    {
      id: 3,
      type: 'text', // Nhập văn bản
      question: "Bạn có góp ý gì khác không?",
      options: []
    }
  ]
};

const TakeSurveyScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<any>({});

  const question = MOCK_SURVEY_DATA.questions[currentIndex];
  const totalQuestions = MOCK_SURVEY_DATA.questions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const handleSelect = (questionId: number, option: string, type: string) => {
    // (Logic chọn đáp án giống Mẫu 1)
    if (type === 'single') {
      setAnswers({ ...answers, [questionId]: option });
    } else if (type === 'multi') {
      const current = answers[questionId] || [];
      if (current.includes(option)) {
        setAnswers({ ...answers, [questionId]: current.filter((i: any) => i !== option) });
      } else {
        setAnswers({ ...answers, [questionId]: [...current, option] });
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      Alert.alert("Hoàn thành", "Gửi kết quả thành công!");
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  return (
    <View style={styles.container}>
      <CustomHeader currentScreen="Home" />
      
      {/* Thanh tiến trình */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <View style={styles.contentContainer}>
        {/* Số thứ tự câu hỏi */}
        <Text style={styles.pageIndicator}>
          Câu hỏi {currentIndex + 1}/{totalQuestions}
        </Text>

        {/* Card câu hỏi lớn */}
        <View style={styles.bigCard}>
          <Text style={styles.bigQuestionText}>{question.question}</Text>
          
          <ScrollView style={{ maxHeight: 300 }}>
            {question.type === 'text' ? (
              <TextInput 
                style={styles.textInput} 
                placeholder="Nhập câu trả lời..." 
                multiline
              />
            ) : (
              question.options.map((opt) => {
                const isSelected = question.type === 'single' 
                  ? answers[question.id] === opt 
                  : (answers[question.id] || []).includes(opt);
                  
                return (
                  <TouchableOpacity 
                    key={opt} 
                    style={[styles.optionButton, isSelected && styles.optionSelected]}
                    onPress={() => handleSelect(question.id, opt, question.type)}
                  >
                     {/* Checkbox vuông cho multi, tròn cho single */}
                    <View style={[
                        styles.radioCircle, 
                        question.type === 'multi' && { borderRadius: 4 }, // Vuông nếu là multi
                        isSelected && styles.radioSelected
                    ]} />
                    <Text style={[styles.optionText, isSelected && {fontWeight: 'bold', color: COLORS.primary}]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                );
              })
            )}
          </ScrollView>
        </View>

        {/* Cụm nút điều hướng */}
        <View style={styles.navContainer}>
          <TouchableOpacity 
            style={[styles.navBtn, styles.backBtn, currentIndex === 0 && {opacity: 0.5}]} 
            onPress={handlePrev}
            disabled={currentIndex === 0}
          >
            <Text style={styles.backBtnText}>Quay lại</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.navBtn, styles.nextBtn]} onPress={handleNext}>
            <Text style={styles.nextBtnText}>
              {currentIndex === totalQuestions - 1 ? 'GỬI ĐI' : 'Tiếp theo'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// Style riêng cho Mẫu 2
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  progressContainer: { height: 6, backgroundColor: '#eee', width: '100%' },
  progressBar: { height: '100%', backgroundColor: COLORS.primary },
  
  contentContainer: { flex: 1, padding: 20, justifyContent: 'center' },
  pageIndicator: { color: '#888', marginBottom: 10, textAlign: 'center', fontSize: 14 },
  
  bigCard: {
    backgroundColor: '#fff', padding: 20, borderRadius: 20,
    elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10,
    minHeight: 300, justifyContent: 'center'
  },
  bigQuestionText: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 25, textAlign: 'center' },
  
  // (Giữ lại các style optionButton, radioCircle... giống mẫu 1)
  optionButton: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 15,
    borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#eee', backgroundColor: '#fafafa'
  },
  optionSelected: { borderColor: COLORS.primary, backgroundColor: '#e8f5e9' },
  radioCircle: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#bbb', marginRight: 12 },
  radioSelected: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },
  optionText: { fontSize: 16, color: '#333' },
  textInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 15, height: 100, textAlignVertical: 'top', fontSize: 16 },

  // Style nút điều hướng
  navContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  navBtn: { flex: 1, padding: 15, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  backBtn: { backgroundColor: '#f0f0f0', marginRight: 10 },
  nextBtn: { backgroundColor: COLORS.primary, marginLeft: 10 },
  backBtnText: { color: '#666', fontWeight: 'bold' },
  nextBtnText: { color: 'white', fontWeight: 'bold' }
});