import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { api } from '@/api';
import { useAuth } from '@/auth';
import { AppButton } from '@/components/app-button';
import { Field } from '@/components/field';
import { ProgressBar } from '@/components/progress-bar';
import { AppColors } from '@/constants/colors';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { confirm } from '@/utils/confirm';
import { formatDate } from '@/utils/format';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const eventId = Number(id);
  const { user } = useAuth();

  const [event, setEvent] = useState<any>(null);
  const [error, setError] = useState('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
  const [sending, setSending] = useState(false);

  function load() {
    api
      .getEvent(eventId)
      .then(data => setEvent(data))
      .catch(err => setError(err.message));
  }

  useEffect(() => {
    load();
  }, [eventId]);

  async function register() {
    setFormError('');
    setSuccess('');
    setSending(true);
    try {
      await api.register({ eventId, fullName, email });
      setSuccess("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
      setFullName('');
      setEmail('');
    } catch (err: any) {
      // masalan: "Joylar to'lgan, ro'yxatdan o'tish yopilgan"
      setFormError(err.message);
    } finally {
      setSending(false);
      load();
    }
  }

  function removeRegistration(regId: number) {
    confirm("Ishtirokchini o'chirasizmi?", async () => {
      await api.deleteRegistration(regId);
      load();
    });
  }

  function removeEvent() {
    confirm("Tadbirni o'chirasizmi? Barcha ishtirokchilar ham o'chadi.", async () => {
      await api.deleteEvent(eventId);
      router.back();
    });
  }

  if (error) return <Text style={[styles.error, { padding: Spacing.four }]}>{error}</Text>;
  if (!event) return <ActivityIndicator style={{ marginTop: Spacing.five }} color={AppColors.primary} />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic">
      <View style={styles.section}>
        {event.isFull && <Text style={styles.badge}>{"Joylar to'ldi"}</Text>}
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.muted}>
          {formatDate(event.date)} · {event.location}
        </Text>
        <Text style={styles.subtitle}>Tadbir haqida</Text>
        <Text style={styles.description}>{event.description || "Tavsif qo'shilmagan"}</Text>
      </View>

      <View style={[styles.box, styles.section]}>
        <Text style={styles.subtitle}>{"Ro'yxatdan o'tish"}</Text>
        <Text style={styles.seats}>
          {event.registeredCount} / {event.capacity} joy band ·{' '}
          {event.isFull ? 'joy qolmadi' : `${event.seatsLeft} joy qoldi`}
        </Text>
        <ProgressBar value={event.registeredCount} max={event.capacity} />

        <Field label="Ism" placeholder="Ismingiz" value={fullName} onChangeText={setFullName} editable={!event.isFull} />
        <Field
          label="Email"
          placeholder="email@misol.uz"
          value={email}
          onChangeText={setEmail}
          editable={!event.isFull}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <AppButton
          title={event.isFull ? "Ro'yxatdan o'tish yopilgan" : sending ? 'Yuborilmoqda...' : "Ro'yxatdan o'tish"}
          onPress={register}
          disabled={event.isFull || sending}
        />

        {event.isFull && <Text style={styles.error}>{"Barcha joylar band bo'lgani uchun ro'yxatdan o'tish yopildi."}</Text>}
        {formError ? <Text style={styles.error}>{formError}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}
      </View>

      <Text style={styles.subtitle}>Ishtirokchilar ({event.registrations.length})</Text>
      <View style={styles.box}>
        {event.registrations.length === 0 && <Text style={styles.muted}>Hali hech kim yozilmagan</Text>}
        {event.registrations.map((r: any, i: number) => (
          <View key={r.id} style={[styles.person, i > 0 && styles.divider]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{r.fullName}</Text>
              <Text style={styles.muted}>{r.email}</Text>
            </View>
            {user && (
              <Pressable onPress={() => removeRegistration(r.id)}>
                <Text style={styles.deleteText}>{"O'chirish"}</Text>
              </Pressable>
            )}
          </View>
        ))}
      </View>

      {user && <AppButton title="Tadbirni o'chirish" variant="danger" onPress={removeEvent} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AppColors.bg },
  content: {
    padding: Spacing.four - 4,
    gap: Spacing.four - 4,
    paddingBottom: Spacing.five + 8,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  section: { gap: 10 },
  box: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 12,
    padding: Spacing.four - 4,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: AppColors.dangerBg,
    color: AppColors.danger,
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    overflow: 'hidden',
  },
  title: { fontSize: 26, fontWeight: '700', color: AppColors.text },
  subtitle: { fontSize: 18, fontWeight: '600', color: AppColors.text },
  description: { fontSize: 15, lineHeight: 22, color: AppColors.text2 },
  seats: { fontSize: 14, fontWeight: '500', color: AppColors.text2 },
  muted: { fontSize: 14, color: AppColors.muted },
  error: { color: AppColors.danger, fontSize: 14 },
  success: { color: '#2B8A3E', fontSize: 14 },
  person: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  divider: { borderTopWidth: 1, borderTopColor: AppColors.border },
  name: { fontSize: 15, fontWeight: '500', color: AppColors.text },
  deleteText: { color: AppColors.danger, fontWeight: '500' },
});
