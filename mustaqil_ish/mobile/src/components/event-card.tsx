import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProgressBar } from '@/components/progress-bar';
import { AppColors } from '@/constants/colors';
import { Spacing } from '@/constants/theme';
import { formatDate } from '@/utils/format';

const coverColors = ['#3B5BDB', '#0B7285', '#5F3DC4', '#C2255C', '#2B8A3E', '#E8590C'];

export function EventCard({ event, onPress }: { event: any; onPress: () => void }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Tadbirda rasm maydoni yo'q, shuning uchun rangli muqova */}
      <View style={[styles.cover, { backgroundColor: coverColors[event.id % coverColors.length] }]}>
        <Text style={styles.coverText}>{event.title.slice(0, 1).toUpperCase()}</Text>
      </View>

      <View style={styles.info}>
        {event.isFull && <Text style={styles.badge}>{"Joylar to'ldi"}</Text>}
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.muted}>{formatDate(event.date)}</Text>
        <Text style={styles.muted}>{event.location}</Text>
        <Text style={styles.seats}>
          {event.registeredCount} / {event.capacity} joy
        </Text>
        <ProgressBar value={event.registeredCount} max={event.capacity} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: AppColors.white,
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cover: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 48,
    fontWeight: '700',
  },
  info: {
    padding: Spacing.four - 4,
    gap: Spacing.one + 2,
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
  title: { fontSize: 18, fontWeight: '600', color: AppColors.text },
  muted: { fontSize: 14, color: AppColors.muted },
  seats: { fontSize: 14, fontWeight: '500', color: AppColors.text2, marginTop: Spacing.one },
});
