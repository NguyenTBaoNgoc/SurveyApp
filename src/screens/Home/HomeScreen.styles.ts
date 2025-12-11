import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  contentContainer: { padding: 15, paddingBottom: 100 },

  // --- CARD TIÊU ĐỀ ---
  titleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    borderTopWidth: 10,
    borderTopColor: COLORS.primary,
    elevation: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  inputTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.text, flex: 1 },
  
  // Setdate màu xanh nhạt
  dateButton: {
    backgroundColor: '#E8F5E9', // Xanh nhạt
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  dateText: { fontSize: 12, color: '#333' },
  inputDesc: { fontSize: 14, color: '#666', borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 5 },

  // --- CARD CÂU HỎI ---
  questionCardWrapper: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 15 },
  questionCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginRight: 10,
    zIndex: 1, // Quan trọng để dropdown đè lên trên
  },
  questionHeader: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 15,
    borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 10,
    zIndex: 2, // Dropdown nằm trong header
  },
  iconSmall: { width: 20, height: 20, marginRight: 10 },
  
  // Nút Type Question
  typeBadge: { backgroundColor: '#E8F5E9', padding: 5, borderRadius: 5, marginLeft: 'auto' },
  
  // Dropdown Menu
  dropdownMenu: {
    position: 'absolute',
    top: 35, right: 0,
    backgroundColor: 'white',
    borderWidth: 1, borderColor: '#ddd',
    borderRadius: 5,
    width: 120,
    elevation: 5, // Đổ bóng cho menu
    zIndex: 999,
  },
  dropdownItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },

  // Đáp án
  answerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  radioCircle: {
    width: 16, height: 16, borderRadius: 8,
    borderWidth: 1, borderColor: '#ddd', // Mặc định rỗng
    marginRight: 10,
  },
  inputAnswer: { flex: 1, borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 2, fontSize: 14 },
  deleteX: { color: '#ccc', fontSize: 18, marginLeft: 10, paddingHorizontal: 5 },

  // Obligatory
  footerRow: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 10 },

  // Cột nút bên phải
  sideActionContainer: { justifyContent: 'center', alignItems: 'center', gap: 10 },
  actionBtn: { width: 35, height: 35, borderRadius: 5, justifyContent: 'center', alignItems: 'center' },
  iconAction: { width: 20, height: 20, resizeMode: 'contain' },
});