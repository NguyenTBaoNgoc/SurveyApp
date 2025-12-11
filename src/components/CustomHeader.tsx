import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { COLORS } from '../constants/colors';

// Import Style từ file riêng
import { styles } from './CustomHeader.styles';

const ICON_MENU = require('../../assets/Menu.png'); 
const ICON_USER = require('../../assets/Account.png');
const ICON_ACTION = require('../../assets/Action.png');

interface HeaderProps {
  onExport?: () => void;
  currentScreen?: 'Home' | 'Result'; 
}

export const CustomHeader = ({ onExport, currentScreen = 'Home' }: HeaderProps) => {
  const navigation = useNavigation<any>();
  
  // --- STATE ---
  const [showMenu, setShowMenu] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  // Dữ liệu User giả lập
  const userProfile = {
    email: "Ntbngoc2k4@gmail.com",
    avatar: "https://loremflickr.com/320/320/portrait"
  };

  // --- LOGIC FUNCTIONS ---

  // 1. Xử lý Export & Sinh Link
  const handleOpenExport = () => {
    setShowMenu(false);
    setShowAccount(false);
    
    // Nếu chưa có link thì tạo link ngẫu nhiên
    if (!showExport) {
        const randomID = Math.random().toString(36).substring(2, 8).toUpperCase();
        setGeneratedLink(`https://survey.app/share/${randomID}`);
    }
    setShowExport(!showExport);
    
    if (onExport) onExport();
  };

  // 2. Copy Link
  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(generatedLink);
    Alert.alert("Thành công", "Đã sao chép liên kết vào bộ nhớ tạm.");
    setShowExport(false);
  };

  // 3. Chuyển trang
  const handleNavigate = (screenName: string) => {
    closeAll();
    navigation.navigate(screenName);
  };

  // 4. Xử lý Đăng xuất (QUAN TRỌNG: Quay về SignIn)
  const handleLogout = () => {
    closeAll(); // Đóng popup trước
    Alert.alert(
      "Đăng xuất", 
      "Bạn có chắc chắn muốn thoát?", 
      [
        { text: "Hủy", style: "cancel" },
        { 
          text: "Đồng ý", 
          style: "destructive", // (iOS) Chữ màu đỏ
          onPress: () => {
            // Xóa lịch sử điều hướng và chuyển về màn hình SignIn
            navigation.reset({
              index: 0,
              routes: [{ name: 'SignIn' }], 
            });
          } 
        }
      ]
    );
  };

  // 5. Các hàm bật tắt Popup
  const toggleMenu = () => {
    if (showAccount || showExport) closeAll();
    setShowMenu(!showMenu);
  };

  const toggleAccount = () => {
    if (showMenu || showExport) closeAll();
    setShowAccount(!showAccount);
  };

  const closeAll = () => {
    setShowMenu(false);
    setShowAccount(false);
    setShowExport(false);
  };

  // --- RENDER GIAO DIỆN ---
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* LỚP PHỦ TÀNG HÌNH (Bấm ra ngoài để đóng popup) */}
        {(showMenu || showAccount || showExport) && (
          <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={closeAll} />
        )}

        {/* === CỘT TRÁI: MENU === */}
        <View style={styles.leftColumn}>
          <Text style={styles.mainTitle}>Survey</Text>
          <TouchableOpacity style={styles.iconBtn} onPress={toggleMenu}>
            <Image source={ICON_MENU} style={styles.icon} resizeMode="contain" />
          </TouchableOpacity>

          {showMenu && (
            <View style={styles.menuDropdown}>
              <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Home')}>
                <Image source={ICON_ACTION} style={[styles.miniIcon, currentScreen === 'Home' && {tintColor: COLORS.primary}]} resizeMode="contain"/>
                <Text style={[styles.menuText, currentScreen === 'Home' && styles.activeText]}>Create survey</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigate('Result')}>
                <Image source={ICON_ACTION} style={[styles.miniIcon, currentScreen === 'Result' && {tintColor: COLORS.primary}]} resizeMode="contain"/>
                <Text style={[styles.menuText, currentScreen === 'Result' && styles.activeText]}>Survey results</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* === CỘT PHẢI: EXPORT & ACCOUNT === */}
        <View style={styles.rightContainer}>
          {/* Nút Export */}
          <TouchableOpacity style={styles.exportBtn} onPress={handleOpenExport}>
            <Text style={styles.exportText}>Export</Text>
          </TouchableOpacity>
          
          {/* Nút User */}
          <TouchableOpacity style={styles.iconBtn} onPress={toggleAccount}>
            <Image source={ICON_USER} style={styles.icon} resizeMode="contain" />
          </TouchableOpacity>

          {/* Popup 1: Export Link */}
          {showExport && (
            <View style={styles.exportPopup}>
                <Text style={styles.popupTitle}>Chia sẻ khảo sát</Text>
                <Text style={styles.popupDesc}>Gửi link này để mời người khác:</Text>
                <View style={styles.linkBox}>
                    <Text style={styles.linkText} numberOfLines={1}>{generatedLink}</Text>
                </View>
                <TouchableOpacity style={styles.copyButton} onPress={copyToClipboard}>
                    <Text style={styles.copyText}>Sao chép liên kết</Text>
                </TouchableOpacity>
            </View>
          )}

          {/* Popup 2: Account Info */}
          {showAccount && (
            <View style={styles.accountPopup}>
                <Image source={{ uri: userProfile.avatar }} style={styles.popupAvatar} />
                <Text style={styles.popupEmail}>Email: {userProfile.email}</Text>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>
          )}
        </View>

      </View>
    </SafeAreaView>
  );
};