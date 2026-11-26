import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Telefon "localhost" deganda o'zini tushunadi, kompyuterni emas.
// Shuning uchun Expo serveri ishlayotgan kompyuterning IP manzilini olamiz
// ("192.168.1.5:8081" -> "192.168.1.5") va backend portini qo'shamiz.
const hostUri = Constants.expoConfig?.hostUri;
const host = Platform.OS === 'web' || !hostUri ? 'localhost' : hostUri.split(':')[0];

export const API_URL = `http://${host}:3000/api`;

// Avtomatik aniqlash ishlamasa, kompyuteringiz IP'sini qo'lda yozing (ipconfig):
// export const API_URL = 'http://192.168.1.5:3000/api';
