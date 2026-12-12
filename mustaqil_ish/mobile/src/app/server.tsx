import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { api } from '@/api';
import { AppButton } from '@/components/app-button';
import { Field } from '@/components/field';
import { AppColors } from '@/constants/colors';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { getApiUrl, setApiUrl } from '@/config';

// Backend manzilini ilova ichidan o'zgartirish (masalan, boshqa Wi-Fi tarmog'ida)
export default function ServerScreen() {
  const [url, setUrl] = useState(getApiUrl());
  const [status, setStatus] = useState('');
  const [ok, setOk] = useState(false);

  async function check() {
    setApiUrl(url);
    setStatus('Tekshirilmoqda...');
    setOk(false);
    try {
      const events = await api.getEvents();
      setStatus(`Ulandi: ${events.length} ta tadbir topildi`);
      setOk(true);
    } catch (err: any) {
      setStatus(err.message);
    }
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic">
      <View style={styles.box}>
        <Text style={styles.muted}>
          Asosiy server: https://afisha-api-jo13.onrender.com/api (birinchi ulanish 1 daqiqagacha cho&apos;zilishi mumkin).
          Noutbukdagi serverga ulanish uchun: Mobile Hotspot bo&apos;lsa http://192.168.137.1:3000/api, bitta Wi-Fi bo&apos;lsa noutbuk IP&apos;si.
        </Text>
        <Field
          label="Server manzili"
          value={url}
          onChangeText={setUrl}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
        />
        <AppButton title="Saqlash va tekshirish" onPress={check} />
        {status ? <Text style={ok ? styles.success : styles.error}>{status}</Text> : null}
        {ok && <AppButton title="Orqaga" variant="secondary" onPress={() => router.back()} />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AppColors.bg },
  content: {
    padding: Spacing.four - 4,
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
  muted: { fontSize: 14, color: AppColors.muted, lineHeight: 20 },
  error: { color: AppColors.danger, fontSize: 14 },
  success: { color: '#2B8A3E', fontSize: 14 },
});
