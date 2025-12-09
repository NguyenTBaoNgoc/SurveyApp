import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  GestureResponderEvent,
} from 'react-native';

type Props = {
  title: string;
  onPressMenu?: (e: GestureResponderEvent) => void;
  onPressLink?: (e: GestureResponderEvent) => void;
  onPressExport?: (e: GestureResponderEvent) => void;
  onPressAccount?: (e: GestureResponderEvent) => void;
};

const AppHeader: React.FC<Props> = ({
  title,
  onPressMenu,
  onPressLink,
  onPressExport,
  onPressAccount,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.actionsRow}>
        {/* Menu bên trái */}
        <TouchableOpacity style={styles.iconButton} onPress={onPressMenu}>
          <Image
            source={require('../assets/Menu.png')}
            style={styles.icon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Nhóm bên phải: Link + Export + Account */}
        <View style={styles.rightGroup}>
          <TouchableOpacity style={styles.iconButton} onPress={onPressLink}>
            <Image
              source={require('../assets/Link.png')}
              style={styles.icon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.exportButton}
            onPress={onPressExport}>
            <Text style={styles.exportText}>Export</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={onPressAccount}>
            <Image
              source={require('../assets/Account.png')}
              style={styles.icon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default AppHeader;

const HEADER_HEIGHT = 80; // giữ cao vừa phải

const styles = StyleSheet.create({
  container: {
    height: HEADER_HEIGHT,
    backgroundColor: '#0b6b28',
    paddingHorizontal: 16,
    paddingTop: 10,
    justifyContent: 'flex-start',
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // menu trái, group phải
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: '#ffffff',
  },
  exportButton: {
    flex: 0,
    paddingHorizontal: 22, // giảm nếu muốn export nhỏ hơn nữa
    paddingVertical: 4,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    alignItems: 'center',
    marginRight: 6,
  },
  exportText: {
    color: '#0b6b28',
    fontWeight: '600',
    fontSize: 13,
  },
});