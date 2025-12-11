import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: COLORS.white,
    width: '100%',
    padding: 20,
    borderRadius: 15,
    // Tạo bóng (Shadow) giống ảnh
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5, // Bóng cho Android
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'serif', // Font có chân giống ảnh
  },
  linkText: {
    color: '#3498db', // Màu xanh dương nhạt cho link
    textAlign: 'center',
    fontSize: 12,
    marginTop: 15,
    marginBottom: 3,
  },
  footerText: {
    textAlign: 'center',
    marginTop: 5,
    fontSize: 12,
    color: COLORS.text,
  },
});