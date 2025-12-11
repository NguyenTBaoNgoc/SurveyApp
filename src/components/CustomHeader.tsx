import React, { useState } from 'react';
import { 
  View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView, 
  Platform, StatusBar, Dimensions 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/colors';

const ICON_MENU = require('../../assets/Menu.png'); 
const ICON_USER = require('../../assets/Account.png');
const ICON_ACTION = require('../../assets/Action.png');

// Lấy kích thước màn hình để làm lớp phủ
const { width, height } = Dimensions.get('window');

interface HeaderProps {
  onExport?: () => void;
  currentScreen?: 'Home' | 'Result'; 
}

export const CustomHeader = ({ onExport, currentScreen = 'Home' }: HeaderProps) => {
  const navigation = useNavigation<any>();
  const [showMenu, setShowMenu] = useState(false);

  const handleNavigate = (screenName: string) => {
    setShowMenu(false);
    navigation.navigate(screenName);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* CỘT TRÁI */}
        <View style={styles.leftColumn}>
          <Text style={styles.mainTitle}>Survey</Text>
          
          <TouchableOpacity 
            style={styles.menuBtn} 
            onPress={() => setShowMenu(!showMenu)} 
          >
            <Image source={ICON_MENU} style={styles.menuIcon} resizeMode="contain" />
          </TouchableOpacity>

          {/* --- KHU VỰC MENU & OVERLAY --- */}
          {showMenu && (
            <>
              {/* 1. LỚP PHỦ TÀNG HÌNH (Overlay) */}
              {/* Bấm vào đây sẽ đóng menu */}
              <TouchableOpacity 
                style={styles.menuOverlay} 
                activeOpacity={1} 
                onPress={() => setShowMenu(false)}
              />

              {/* 2. MENU DROPDOWN (Nằm đè lên Overlay) */}
              <View style={styles.dropdownContainer}>
                
                {/* Item 1: Create Survey */}
                <TouchableOpacity 
                  style={styles.menuItem} 
                  onPress={() => handleNavigate('Home')}
                >
                  <Image 
                    source={ICON_ACTION}
                    style={{
                      width: 16, height: 16,
                      tintColor: currentScreen === 'Home' ? COLORS.primary : '#333'
                    }}
                    resizeMode="contain"
                  />
                  <Text style={[styles.menuText, currentScreen === 'Home' && styles.activeText]}>
                    Create survey
                  </Text>
                </TouchableOpacity>

                {/* Item 2: Survey Results */}
                <TouchableOpacity 
                  style={styles.menuItem} 
                  onPress={() => handleNavigate('Result')}
                >
                  <Image 
                    source={ICON_ACTION}
                    style={{
                      width: 16, height: 16,
                      tintColor: currentScreen === 'Result' ? COLORS.primary : '#333'
                    }}
                    resizeMode="contain"
                  />
                  <Text style={[styles.menuText, currentScreen === 'Result' && styles.activeText]}>
                    survey results
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>

        {/* CỤM PHẢI */}
        <View style={styles.rightContainer}>
          <TouchableOpacity style={styles.exportBtn} onPress={onExport}>
            <Text style={styles.exportText}>Export</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.userBtn}>
            <Image source={ICON_USER} style={styles.userIcon} resizeMode="contain" />
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    zIndex: 999, // Quan trọng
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
  
  // Left Column
  leftColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    zIndex: 1000, // Đảm bảo cột này nổi cao nhất
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
    fontFamily: 'serif',
    marginBottom: 2,
  },
  menuBtn: { paddingVertical: 2 },
  menuIcon: { width: 30, height: 30, tintColor: COLORS.white },

  // --- STYLE CHO OVERLAY (LỚP PHỦ) ---
  menuOverlay: {
    position: 'absolute',
    top: -100,  // Phủ lên trên cả phần Title
    left: -100, // Phủ sang trái
    width: width, // Chiều rộng bằng màn hình
    height: height, // Chiều cao bằng màn hình
    backgroundColor: 'transparent', // Trong suốt
    // backgroundColor: 'rgba(0,0,0,0.2)', // Bật dòng này nếu muốn làm tối nền khi mở menu
    zIndex: 1, // Nằm dưới menu nhưng trên các phần khác
  },

  // --- STYLE MENU ---
  dropdownContainer: {
    position: 'absolute',
    top: 65,
    left: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    minWidth: 150,
    elevation: 10, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    zIndex: 2, // Quan trọng: Phải lớn hơn zIndex của Overlay
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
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

  // Right Column
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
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
  userBtn: { padding: 2 },
  userIcon: { width: 30, height: 30, tintColor: COLORS.white },
});