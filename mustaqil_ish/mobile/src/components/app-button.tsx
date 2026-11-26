import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';

import { AppColors } from '@/constants/colors';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: ViewStyle;
};

export function AppButton({ title, onPress, disabled, variant = 'primary', style }: Props) {
  const primary = variant === 'primary';
  const textColor =
    primary || disabled ? AppColors.white : variant === 'danger' ? AppColors.danger : AppColors.text2;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        primary ? styles.primary : styles.secondary,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  primary: { backgroundColor: AppColors.primary, borderColor: AppColors.primary },
  secondary: { backgroundColor: AppColors.white, borderColor: AppColors.inputBorder },
  disabled: { backgroundColor: AppColors.disabled, borderColor: AppColors.disabled },
  pressed: { opacity: 0.8 },
  text: { fontSize: 15, fontWeight: '600' },
});
