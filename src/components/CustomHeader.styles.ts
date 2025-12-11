import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { COLORS } from '../constants/colors';

// Lấy kích thước màn hình
const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  // ============================================================
  // 1. CẤU TRÚC CHUNG (LAYOUT & OVERLAY)
  // ============================================================
  safeArea: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    zIndex: 999,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 15,
    paddingBottom: 8,
    paddingTop: 5,
    backgroundColor: COLORS.primary,
    zIndex: 999,
  },
  overlay: {
    position: 'absolute',
    top: -100, // Phủ trùm lên trên header
    left: -100,
    width: width + 200, // Cộng thêm để chắc chắn phủ hết
    height: height + 200,
    backgroundColor: 'transparent', 
    zIndex: 1,
  },
  
  // Icon buttons chung
  iconBtn: { padding: 2 },
  icon: { width: 30, height: 30, tintColor: COLORS.white },
  miniIcon: { width: 16, height: 16, tintColor: '#333' },

  // ============================================================
  // 2. CỘT TRÁI (LOGO & MENU DROPDOWN)
  // ============================================================
  leftColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    zIndex: 1000,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
    fontFamily: 'serif',
    marginBottom: 2,
  },
  
  // --- MENU STYLE ---
  menuDropdown: {
    position: 'absolute',
    top: 65,
    left: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    minWidth: 160,
    // Đổ bóng
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    zIndex: 2000,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  menuText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
  },
  activeText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  // ============================================================
  // 3. CỘT PHẢI (NÚT EXPORT, ACCOUNT & CÁC POPUP)
  // ============================================================
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    zIndex: 1000,
  },
  exportBtn: {
    backgroundColor: COLORS.white,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  exportText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 13,
  },

  // --- POPUP: ACCOUNT INFO ---
  accountPopup: {
    position: 'absolute',
    top: 35,
    right: 0,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    width: 240,
    alignItems: 'center',
    // Đổ bóng
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    zIndex: 2000,
  },
  popupAvatar: {
    width: 50,
    height: 50,
    borderRadius: 40,
    marginBottom: 10,
    backgroundColor: '#eee',
  },
  popupEmail: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  logoutBtn: {
    paddingVertical: 5,
  },
  logoutText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },

  // --- POPUP: EXPORT LINK ---
  exportPopup: {
    position: 'absolute',
    top: 45,
    right: 40, // Dịch sang trái chút để nằm dưới nút Export
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    width: 260,
    // Đổ bóng
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    zIndex: 2000,
  },
  popupTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 5,
  },
  popupDesc: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  linkBox: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },
  linkText: {
    fontSize: 13,
    color: '#333',
    fontStyle: 'italic',
  },
  copyButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  copyText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
});