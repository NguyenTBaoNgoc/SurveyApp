/// <reference types="nativewind/types" />

// Import React Native để mở rộng type của nó
import "react-native";

declare module "react-native" {
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  interface TouchableOpacityProps {
    className?: string;
  }
  interface TextInputProps {
    className?: string;
  }
  interface SafeAreaViewProps { // Vì bạn đang dùng SafeAreaView
    className?: string;
  }
}