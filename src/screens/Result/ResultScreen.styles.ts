import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // Nền trắng
  },
  contentContainer: {
    padding: 15,
    paddingBottom: 50,
  },
  
  // --- CARD 1: TAB MENU ---
  tabCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary, // Viền xanh
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  tabTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  tabButton: {
    paddingVertical: 5,
  },
  activeTabText: {
    color: COLORS.primary, // Màu xanh
    fontWeight: 'bold',
    fontSize: 16,
  },
  inactiveTabText: {
    color: '#333',
    fontSize: 16,
  },

  // --- CARD 2 & 3: STYLE CHUNG CHO STATS ---
  statsCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row', // Xếp ngang
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flex: 1, 
    marginRight: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  
  // Biểu đồ tròn
  chartContainer: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartCircle: {
    width: 80,
    height: 80,
    borderRadius: 40, 
    backgroundColor: COLORS.primary, 
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Chú thích (Legend)
  legendContainer: {
    marginLeft: 15,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: '#333',
  },

  // --- PHẦN MỚI: STYLE CHO DANH SÁCH CHI TIẾT (User List) ---
  // (Mình đã gộp từ detailStyles sang đây để bạn dễ quản lý)
  userRow: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  userEmail: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  viewDetailText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  dateBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  dateText: {
    fontSize: 12,
    color: '#666',
  }
});