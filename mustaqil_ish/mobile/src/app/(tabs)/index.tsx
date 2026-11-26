import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { api } from '@/api';
import { AppButton } from '@/components/app-button';
import { EventCard } from '@/components/event-card';
import { ThemedView } from '@/components/themed-view';
import { AppColors } from '@/constants/colors';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function EventsScreen() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // useEffect o'rniga useFocusEffect: ekranga har qaytilganda ro'yxat yangilanadi
  // (masalan, yangi tadbir qo'shilgandan keyin)
  useFocusEffect(
    useCallback(() => {
      api
        .getEvents()
        .then(data => {
          setEvents(data);
          setError('');
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }, [])
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.list}>
          <Text style={styles.title}>Yaqinlashib kelayotgan tadbirlar</Text>
          <AppButton title="+ Tadbir qo'shish" onPress={() => router.push('/add')} />

          {loading && <ActivityIndicator color={AppColors.primary} />}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {!loading && !error && events.length === 0 && (
            <Text style={styles.muted}>{"Hozircha tadbirlar yo'q"}</Text>
          )}

          {events.map(event => (
            <EventCard key={event.id} event={event} onPress={() => router.push(`/event/${event.id}`)} />
          ))}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: AppColors.bg,
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  scroll: {
    flex: 1,
  },
  list: {
    paddingHorizontal: Spacing.four - 4,
    paddingTop: Platform.OS === 'web' ? Spacing.six + Spacing.three : Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    gap: Spacing.three,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: AppColors.text,
  },
  error: { color: AppColors.danger },
  muted: { color: AppColors.muted },
});
