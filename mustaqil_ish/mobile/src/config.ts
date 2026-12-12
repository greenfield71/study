import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Telefon "localhost" deganda o'zini tushunadi, kompyuterni emas.
//  - Expo Go'da: Expo serveri ishlayotgan kompyuterning IP'sini olamiz ("192.168.1.5:8081" -> "192.168.1.5")
//  - O'rnatilgan ilovada (APK): internetdagi server (Render)
//  - Brauzerda: localhost
const hostUri = Constants.expoConfig?.hostUri;

// Render'dagi backend (bepul tarif: 15 daqiqa so'rov bo'lmasa uxlaydi, birinchi so'rov ~1 daqiqa kutadi)
export const RENDER_API_URL = 'https://afisha-api-jo13.onrender.com/api';

function defaultApiUrl() {
  if (Platform.OS === 'web') return 'http://localhost:3000/api';
  if (hostUri) return `http://${hostUri.split(':')[0]}:3000/api`;
  return RENDER_API_URL;
}

let apiUrl = defaultApiUrl();

export function getApiUrl() {
  return apiUrl;
}

// Ilova ichidagi "Server manzili" ekranidan o'zgartiriladi
export function setApiUrl(value: string) {
  apiUrl = value.trim().replace(/\/+$/, '');
}
