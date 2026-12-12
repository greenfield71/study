import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/app-button';
import { Field } from '@/components/field';
import { AppColors } from '@/constants/colors';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useAuth } from '@/auth';

// Bitta ekran ikki vazifada: kirish va ro'yxatdan o'tish
export default function LoginScreen() {
  const { login, signup } = useAuth();

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError('');
    setLoading(true);
    try {
      if (isSignup) await signup(name, email, password);
      else await login(email, password);
      router.back();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic">
        <View style={styles.box}>
          <Text style={styles.logo}>Afisha</Text>
          <View>
            <Text style={styles.title}>{isSignup ? "Ro'yxatdan o'tish" : 'Tizimga kirish'}</Text>
            <Text style={styles.muted}>Tadbirlarni boshqarish uchun hisobingizga kiring</Text>
          </View>

          {isSignup && <Field label="Ism" placeholder="Ismingiz" value={name} onChangeText={setName} />}
          <Field
            label="Email"
            placeholder="email@misol.uz"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Field label="Parol" placeholder="••••••••" value={password} onChangeText={setPassword} secureTextEntry />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <AppButton
            title={loading ? 'Kutilmoqda...' : isSignup ? "Ro'yxatdan o'tish" : 'Kirish'}
            onPress={submit}
            disabled={loading}
          />

          <View style={styles.switchRow}>
            <Text style={styles.muted}>{isSignup ? 'Hisobingiz bormi?' : "Hisobingiz yo'qmi?"}</Text>
            <Pressable
              onPress={() => {
                setIsSignup(!isSignup);
                setError('');
              }}>
              <Text style={styles.link}>{isSignup ? 'Kirish' : "Ro'yxatdan o'ting"}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    padding: Spacing.four,
    gap: Spacing.three,
  },
  logo: { fontSize: 26, fontWeight: '700', color: AppColors.primary },
  title: { fontSize: 22, fontWeight: '600', color: AppColors.text, marginBottom: 4 },
  muted: { fontSize: 14, color: AppColors.muted },
  error: { color: AppColors.danger, fontSize: 14 },
  switchRow: { flexDirection: 'row', justifyContent: 'center', gap: 4 },
  link: { fontSize: 14, fontWeight: '600', color: AppColors.primary },
});
