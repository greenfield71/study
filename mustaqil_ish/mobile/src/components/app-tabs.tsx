import { NativeTabs } from 'expo-router/native-tabs';

import { AppColors } from '@/constants/colors';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={AppColors.white}
      indicatorColor={AppColors.border}
      labelStyle={{ selected: { color: AppColors.primary } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Tadbirlar</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Statistika</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
