import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

const COLOR = '#4F46E5';
const Tab = createBottomTabNavigator();

// 1) Ilova ochiq turganda ham bildirishnoma ko'rinsin
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// "18:30" matnini sanaga aylantiradi. Yozuv xato bo'lsa null qaytaradi.
function makeDate(text) {
  const match = /^(\d{1,2})[:.](\d{2})$/.exec(text.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  if (date.getTime() <= Date.now()) {
    date.setDate(date.getDate() + 1); // bugun o'tib ketgan bo'lsa — ertaga
  }
  return date;
}

// Sanani "27.11 18:30" ko'rinishida yozadi
function showTime(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// ---------- Ekran 1: vazifalar ro'yxati ----------
function TasksScreen({ tasks, onDelete }) {
  if (tasks.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>{'Hozircha vazifa yo\'q. "Yangi" bo\'limidan qo\'shing.'}</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={tasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Ionicons name="alarm-outline" size={26} color={COLOR} />
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardTime}>{showTime(item.time)}</Text>
          </View>
          <Pressable hitSlop={10} onPress={() => onDelete(item)}>
            <Ionicons name="trash-outline" size={24} color="#DC2626" />
          </Pressable>
        </View>
      )}
    />
  );
}

// ---------- Ekran 2: yangi vazifa ----------
function AddScreen({ onAdd, navigation }) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');

  async function save() {
    const date = makeDate(time);
    if (!title.trim()) {
      Alert.alert('Vazifa nomini yozing');
      return;
    }
    if (!date) {
      Alert.alert("Soatni to'g'ri yozing", 'Masalan: 18:30');
      return;
    }
    await onAdd(title.trim(), date);
    setTitle('');
    setTime('');
    navigation.navigate('Vazifalar'); // ro'yxat ekraniga o'tamiz
  }

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Nima qilish kerak?</Text>
      <TextInput
        style={styles.input}
        placeholder="Masalan: dori ichish"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Soat nechada eslatay? (masalan 18:30)</Text>
      <TextInput
        style={styles.input}
        placeholder="18:30"
        value={time}
        onChangeText={setTime}
        keyboardType="numbers-and-punctuation"
      />

      <Pressable style={styles.button} onPress={save}>
        <Ionicons name="notifications-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>Saqlash</Text>
      </Pressable>
    </View>
  );
}

// ---------- Asosiy ilova ----------
export default function App() {
  const [tasks, setTasks] = useState([]);

  // 2) Ilova ochilganda: kanal yaratamiz, ruxsat so'raymiz, saqlangan vazifalarni o'qiymiz
  useEffect(() => {
    async function start() {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'Eslatmalar',
          importance: Notifications.AndroidImportance.MAX,
        });
      }
      await Notifications.requestPermissionsAsync();

      const saved = await AsyncStorage.getItem('tasks');
      if (saved) setTasks(JSON.parse(saved));
    }
    start();
  }, []);

  // 3) Ro'yxatni ham ekranda, ham telefon xotirasida yangilaydi
  async function saveTasks(list) {
    setTasks(list);
    await AsyncStorage.setItem('tasks', JSON.stringify(list));
  }

  // 4) Vazifa qo'shish + o'sha soatga bildirishnoma rejalashtirish
  async function addTask(title, date) {
    const notifId = await Notifications.scheduleNotificationAsync({
      content: { title: 'Vazifa vaqti keldi', body: title },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date,
        channelId: 'default',
      },
    });
    const task = { id: String(Date.now()), title, time: date.toISOString(), notifId };
    await saveTasks([task, ...tasks]);
  }

  // 5) Vazifani o'chirish + bildirishnomani ham bekor qilish
  async function removeTask(task) {
    await Notifications.cancelScheduledNotificationAsync(task.notifId).catch(() => {});
    await saveTasks(tasks.filter((t) => t.id !== task.id));
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: COLOR,
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name={route.name === 'Vazifalar' ? 'list' : 'add-circle'}
              size={size}
              color={color}
            />
          ),
        })}
      >
        <Tab.Screen name="Vazifalar">
          {() => <TasksScreen tasks={tasks} onDelete={removeTask} />}
        </Tab.Screen>
        <Tab.Screen name="Yangi">
          {({ navigation }) => <AddScreen onAdd={addTask} navigation={navigation} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  empty: { color: '#6B7280', textAlign: 'center' },
  list: { padding: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardTime: { color: '#6B7280', marginTop: 2 },
  form: { padding: 16, gap: 8 },
  label: { fontWeight: '600', marginTop: 8 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLOR,
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
