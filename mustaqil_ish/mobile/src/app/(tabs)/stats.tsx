import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { api } from '@/api';
import { ProgressBar } from '@/components/progress-bar';
import { ThemedView } from '@/components/themed-view';
import { AppColors } from '@/constants/colors';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

// Figma'dagi "StatCard" componenti
function StatCard({ label, value, hint, danger }: { label: string; value: any; hint: string; danger?: boolean }) {
  return (
    <View style={styles.card}>
      <Text style={styles.muted}>{label}</Text>
      <Text style={[styles.value, danger && { color: AppColors.danger }, String(value).length > 6 && { fontSize: 22 }]}>
        {value}
      </Text>
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

export default function StatsScreen() {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      api
        .getStats()
        .then(data => setStats(data))
        .catch(err => setError(err.message));
    }, [])
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          <Text style={styles.title}>Statistika</Text>

          {error ? <Text style={{ color: AppColors.danger }}>{error}</Text> : null}
          {!stats && !error && <ActivityIndicator color={AppColors.primary} />}

          {stats && (
            <>
              <StatCard label="Jami tadbirlar" value={stats.totalEvents} hint="Hozirgi faol tadbirlar" />
              <StatCard
                label="Ro'yxatdan o'tganlar"
                value={stats.totalRegistrations}
                hint={`O'rtacha to'lish: ${stats.occupancyPercent}%`}
              />
              <StatCard label="To'lgan tadbirlar" value={stats.fullEvents} hint="Ro'yxat yopilgan" danger />
              <StatCard
                label="Eng mashhur"
                value={stats.mostPopular?.title || '—'}
                hint={stats.mostPopular ? `${stats.mostPopular.registeredCount} ishtirokchi` : ''}
              />

              <View style={[styles.card, { gap: Spacing.three }]}>
                <Text style={styles.subtitle}>{"Tadbirlar bo'yicha band joylar"}</Text>
                {stats.events.map((e: any) => (
                  <View key={e.id} style={{ gap: Spacing.one + 2 }}>
                    <Text style={styles.name}>{e.title}</Text>
                    <ProgressBar value={e.registeredCount} max={e.capacity} height={10} />
                    <Text style={[styles.muted, e.isFull && { color: AppColors.danger }]}>
                      {e.registeredCount} / {e.capacity} ({Math.round((e.registeredCount * 100) / e.capacity)}%)
                    </Text>
                  </View>
                ))}
              </View>
            </>
          )}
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
  content: {
    paddingHorizontal: Spacing.four - 4,
    paddingTop: Platform.OS === 'web' ? Spacing.six + Spacing.three : Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    gap: Spacing.three - 4,
  },
  title: { fontSize: 24, fontWeight: '700', color: AppColors.text, marginBottom: Spacing.one },
  card: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 12,
    padding: Spacing.four - 4,
    gap: Spacing.one + 2,
  },
  value: { fontSize: 32, fontWeight: '700', color: AppColors.text },
  hint: { fontSize: 13, color: AppColors.disabled },
  subtitle: { fontSize: 18, fontWeight: '600', color: AppColors.text },
  name: { fontSize: 15, fontWeight: '500', color: AppColors.text },
  muted: { fontSize: 14, color: AppColors.muted },
});
