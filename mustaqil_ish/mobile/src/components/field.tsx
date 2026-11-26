import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { AppColors } from '@/constants/colors';
import { Spacing } from '@/constants/theme';

// Figma'dagi "Field" componenti: label + input
type Props = TextInputProps & { label: string };

export function Field({ label, editable = true, multiline, style, ...props }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline, !editable && styles.disabled, style]}
        placeholderTextColor={AppColors.disabled}
        editable={editable}
        multiline={multiline}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: Spacing.one + 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: AppColors.text,
  },
  input: {
    borderWidth: 1,
    borderColor: AppColors.inputBorder,
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: AppColors.white,
    color: AppColors.text,
  },
  multiline: {
    height: 100,
    textAlignVertical: 'top',
  },
  disabled: {
    backgroundColor: '#F1F3F5',
  },
});
