import { Alert, Platform } from 'react-native';

// "Rostdan o'chirasizmi?" oynasi. Alert tugmalari web'da ishlamaydi, u yerda window.confirm
export function confirm(message: string, onYes: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(message)) onYes();
    return;
  }
  Alert.alert('Tasdiqlang', message, [
    { text: "Yo'q", style: 'cancel' },
    { text: 'Ha', style: 'destructive', onPress: onYes },
  ]);
}
