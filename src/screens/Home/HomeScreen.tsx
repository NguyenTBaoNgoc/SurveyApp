import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, Platform, FlatList, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { CustomHeader } from '../../components/CustomHeader';
import { styles } from './HomeScreen.styles';
import { COLORS } from '../../constants/colors';

// --- ASSETS (Đảm bảo tên file đúng chữ thường) ---
const ICON_PLUS = require('../../../assets/Plus.png');
const ICON_TRASH = require('../../../assets/Delete.png'); 
const ICON_IMAGE = require('../../../assets/Picture.png'); 

// --- TYPES (Định nghĩa cấu trúc dữ liệu) ---
interface Answer {
  id: string;
  text: string;
}

interface Question {
  id: string;
  title: string;
  type: string; // 'Multiple choice', 'Checkbox', 'Short answer'
  answers: Answer[];
  isObligatory: boolean;
  showTypeMenu: boolean; // Để điều khiển dropdown của từng câu
}

const HomeScreen = () => {
  // --- STATE ---
  const [date, setDate] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  
  // Danh sách câu hỏi (Mặc định có 1 câu)
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      title: '',
      type: 'Type question',
      answers: [{ id: 'a1', text: '' }], // Mặc định 1 đáp án trống
      isObligatory: false,
      showTypeMenu: false,
    }
  ]);

  // --- LOGIC NGÀY THÁNG ---
  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowPicker(false);
    if (selectedDate) setDate(selectedDate);
  };
  const formatDate = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;

  // --- LOGIC CÂU HỎI (CRUD) ---
  
  // 1. Thêm câu hỏi mới
  const addQuestion = () => {
    const newQ: Question = {
      id: Date.now().toString(), // Tạo ID ngẫu nhiên
      title: '',
      type: 'Type question',
      answers: [{ id: Date.now().toString() + 'a', text: '' }],
      isObligatory: false,
      showTypeMenu: false,
    };
    setQuestions([...questions, newQ]);
  };

  // 2. Xóa câu hỏi
  const removeQuestion = (idToDelete: string) => {
    // Không cho xóa nếu chỉ còn 1 câu (tuỳ chọn)
    if (questions.length === 1) return; 
    setQuestions(questions.filter(q => q.id !== idToDelete));
  };

  // 3. Đổi tiêu đề câu hỏi
  const updateQuestionTitle = (id: string, newTitle: string) => {
    const updated = questions.map(q => q.id === id ? { ...q, title: newTitle } : q);
    setQuestions(updated);
  };

  // 4. Toggle Obligatory
  const toggleObligatory = (id: string) => {
    const updated = questions.map(q => q.id === id ? { ...q, isObligatory: !q.isObligatory } : q);
    setQuestions(updated);
  };

  // 5. Logic Dropdown Loại câu hỏi
  const toggleTypeMenu = (id: string) => {
    const updated = questions.map(q => q.id === id ? { ...q, showTypeMenu: !q.showTypeMenu } : q);
    setQuestions(updated);
  };
  const selectType = (id: string, newType: string) => {
    const updated = questions.map(q => q.id === id ? { ...q, type: newType, showTypeMenu: false } : q);
    setQuestions(updated);
  };

  // --- LOGIC ĐÁP ÁN (Bên trong câu hỏi) ---

  // Thêm đáp án
  const addAnswer = (qId: string) => {
    const updated = questions.map(q => {
      if (q.id === qId) {
        return {
          ...q,
          answers: [...q.answers, { id: Date.now().toString(), text: '' }]
        };
      }
      return q;
    });
    setQuestions(updated);
  };

  // Xóa đáp án (Nút X)
  const removeAnswer = (qId: string, aId: string) => {
    const updated = questions.map(q => {
      if (q.id === qId) {
        return { ...q, answers: q.answers.filter(a => a.id !== aId) };
      }
      return q;
    });
    setQuestions(updated);
  };

  // Nhập nội dung đáp án
  const updateAnswerText = (qId: string, aId: string, text: string) => {
    const updated = questions.map(q => {
      if (q.id === qId) {
        const newAnswers = q.answers.map(a => a.id === aId ? { ...a, text } : a);
        return { ...q, answers: newAnswers };
      }
      return q;
    });
    setQuestions(updated);
  };

  // --- GIAO DIỆN ---
  return (
    <View style={styles.container}>
      <CustomHeader 
        onExport={() => console.log('Export')}
        currentScreen="Home" />

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Card 1: Tiêu đề khảo sát */}
        <View style={styles.titleCard}>
          <View style={styles.rowHeader}>
            <TextInput style={styles.inputTitle} placeholder="Title of survey" />
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowPicker(true)}>
              <Text style={styles.dateText}>{date ? formatDate(date) : "Setdate:"}</Text>
            </TouchableOpacity>
          </View>
          <TextInput style={styles.inputDesc} placeholder="Description:........................." multiline />
        </View>

        {/* Render danh sách câu hỏi */}
        {questions.map((item, index) => (
          <View key={item.id} style={styles.questionCardWrapper}>
            
            {/* Cột trái: Nội dung câu hỏi */}
            <View style={styles.questionCard}>
              {/* Header câu hỏi */}
              <View style={styles.questionHeader}>
                <TextInput 
                  style={{ flex: 1, fontWeight: 'bold' }} 
                  placeholder="Title question"
                  value={item.title}
                  onChangeText={(text) => updateQuestionTitle(item.id, text)}
                />
                <Image source={ICON_IMAGE} style={styles.iconSmall} />
                
                {/* Dropdown Type */}
                <TouchableOpacity style={styles.typeBadge} onPress={() => toggleTypeMenu(item.id)}>
                  <Text style={{ fontSize: 10, color: '#555' }}>▼ {item.type}</Text>
                </TouchableOpacity>

                {/* Menu sổ xuống (Chỉ hiện khi showTypeMenu = true) */}
                {item.showTypeMenu && (
                  <View style={styles.dropdownMenu}>
                    {['Multiple choice', 'Checkboxes', 'Short answer'].map((type) => (
                      <TouchableOpacity key={type} style={styles.dropdownItem} onPress={() => selectType(item.id, type)}>
                        <Text style={{fontSize: 12}}>{type}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              {/* Danh sách đáp án */}
              {item.answers.map((ans, idx) => (
                <View key={ans.id} style={styles.answerRow}>
                  <View style={styles.radioCircle} />
                  <TextInput 
                    style={styles.inputAnswer} 
                    placeholder={`Answer ${idx + 1}`}
                    value={ans.text}
                    onChangeText={(text) => updateAnswerText(item.id, ans.id, text)}
                  />
                  {/* Nút X xóa đáp án */}
                  <TouchableOpacity onPress={() => removeAnswer(item.id, ans.id)}>
                    <Text style={styles.deleteX}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}

              {/* Dòng Add Answer */}
              <TouchableOpacity style={styles.answerRow} onPress={() => addAnswer(item.id)}>
                {/* Không có nút tròn ở đây */}
                <View style={{ width: 26 }} /> 
                <Text style={{ color: COLORS.primary, fontWeight: 'bold', flex: 1 }}>Add answer</Text>
              </TouchableOpacity>

              {/* Footer Obligatory */}
              <TouchableOpacity style={styles.footerRow} onPress={() => toggleObligatory(item.id)}>
                <View style={[styles.radioCircle, { 
                  borderWidth: 1, 
                  backgroundColor: item.isObligatory ? COLORS.primary : 'transparent',
                  borderColor: item.isObligatory ? COLORS.primary : '#999'
                }]} />
                <Text style={{ fontSize: 12, marginLeft: 5 }}> Obligatory</Text>
              </TouchableOpacity>
            </View>

            {/* Cột phải: Các nút thao tác */}
            <View style={styles.sideActionContainer}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.primary }]} onPress={addQuestion}>
                 <Image source={ICON_PLUS} style={[styles.iconAction, { tintColor: 'white' }]} />
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#A93226' }]} onPress={() => removeQuestion(item.id)}>
                 <Image source={ICON_TRASH} style={[styles.iconAction, { tintColor: 'white' }]} />
              </TouchableOpacity>
            </View>

          </View>
        ))}

      </ScrollView>

      {showPicker && (
        <DateTimePicker value={date || new Date()} mode="date" display="default" onChange={onDateChange} />
      )}
    </View>
  );
};

export default HomeScreen;