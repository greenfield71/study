import { StyleSheet, View } from 'react-native';

import { AppColors } from '@/constants/colors';

type Props = { value: number; max: number; height?: number };

export function ProgressBar({ value, max, height = 6 }: Props) {
  const percent = max ? Math.min((value * 100) / max, 100) : 0;
  const full = value >= max;

  return (
    <View style={[styles.track, { height }]}>
      <View
        style={[
          styles.fill,
          { width: `${percent}%`, backgroundColor: full ? AppColors.danger : AppColors.primary },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: AppColors.border,
    borderRadius: 99,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 99,
  },
});
