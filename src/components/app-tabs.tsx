import { NativeTabs } from 'expo-router/native-tabs';
import { Palette } from '@/constants/palette';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Palette.ink}
      indicatorColor={Palette.lime}
      iconColor={{ default: Palette.muted, selected: Palette.ink }}
      labelStyle={{ default: { color: Palette.muted }, selected: { color: Palette.white } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
