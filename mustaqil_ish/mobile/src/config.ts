import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Telefon "localhost" deganda o'zini tushunadi, kompyuterni emas.
//  - Expo Go'da: Expo serveri ishlayotgan kompyuterning IP'sini olamiz ("192.168.1.5:8081" -> "192.168.1.5")
//  - O'rnatilgan ilovada (APK): Windows Mobile Hotspot'dagi noutbuk manzili, u doim 192.168.137.1 bo'ladi
//  - Brauzerda: localhost
const hostUri = Constants.expoConfig?.hostUri;

function defaultHost() {
  if (Platform.OS === 'web') return 'localhost';
  if (hostUri) return hostUri.split(':')[0];
  return '192.168.137.1';
}

let apiUrl = `http://${defaultHost()}:3000/api`;

export function getApiUrl() {
  return apiUrl;
}

// Ilova ichidagi "Server manzili" ekranidan o'zgartiriladi
export function setApiUrl(value: string) {
  apiUrl = value.trim().replace(/\/+$/, '');
}
