import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { api } from '@/api';
import { useAuth } from '@/auth';
import { AppButton } from '@/components/app-button';
import { Field } from '@/components/field';
import { AppColors } from '@/constants/colors';
import { MaxContentWidth, Spacing } from '@/constants/theme';

export default function AddEventScreen() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function save() {
    setError('');
    setSaving(true);
    try {
      const event = await api.createEvent({
        title,
        description,
        // "2026-12-30" + "18:00" -> "2026-12-30T18:00"
        date: `${date}T${time || '00:00'}`,
        location,
        capacity: Number(capacity),
      });
      router.replace(`/event/${event.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Kirmagan foydalanuvchi tadbir qo'sha olmaydi
  if (!user) {
    return (
      <View style={[styles.content, { gap: Spacing.three }]}>
        <Text style={styles.muted}>{"Tadbir qo'shish uchun avval tizimga kiring."}</Text>
        <AppButton title="Kirish" onPress={() => router.push('/login')} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic">
        <Text style={styles.muted}>{"Sig'im to'lganda ro'yxatdan o'tish avtomatik yopiladi."}</Text>

        <View style={styles.box}>
          <Field label="Tadbir nomi" placeholder="Masalan: Frontend Meetup" value={title} onChangeText={setTitle} />
          <Field
            label="Tavsif"
            placeholder="Tadbir haqida qisqacha yozing..."
            multiline
            value={description}
            onChangeText={setDescription}
          />
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Field label="Sana" placeholder="2026-12-30" value={date} onChangeText={setDate} />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Vaqt" placeholder="18:00" value={time} onChangeText={setTime} />
            </View>
          </View>
          <Field label="Joy" placeholder="Masalan: IT Park, Toshkent" value={location} onChangeText={setLocation} />
          <Field
            label="Sig'im (joylar soni)"
            placeholder="50"
            keyboardType="number-pad"
            value={capacity}
            onChangeText={setCapacity}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <AppButton title={saving ? 'Saqlanmoqda...' : 'Saqlash'} onPress={save} disabled={saving} />
          <AppButton title="Bekor qilish" variant="secondary" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AppColors.bg },
  content: {
    padding: Spacing.four - 4,
    gap: Spacing.three,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  box: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 12,
    padding: Spacing.four - 4,
    gap: Spacing.three,
  },
  row: { flexDirection: 'row', gap: Spacing.three - 4 },
  muted: { color: AppColors.muted, fontSize: 14 },
  error: { color: AppColors.danger, fontSize: 14 },
});
