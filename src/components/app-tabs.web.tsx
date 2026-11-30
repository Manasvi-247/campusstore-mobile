import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps, TabListProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, ThemeColors } from '@/constants/palette';
import { useAppTheme } from '@/theme/AppTheme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
          <TabTrigger name="cart" href="/cart" asChild>
            <TabButton>Cart</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ref: _ref, ...props }: TabTriggerSlotProps) {
  const styles = createStyles(useAppTheme().colors);
  return (
    <Pressable {...props} style={styles.tabButton}>
      <View style={[styles.tabButtonView, isFocused && styles.tabButtonActive]}>
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{children}</Text>
      </View>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const styles = createStyles(useAppTheme().colors);
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.innerContainer}>{props.children}</View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    tabListContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      padding: 16,
      alignItems: 'center',
    },
    innerContainer: {
      flexDirection: 'row',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 999,
      padding: 6,
      width: '100%',
      maxWidth: 360,
    },
    tabButton: {
      flex: 1,
    },
    tabButtonView: {
      paddingVertical: 10,
      borderRadius: 999,
      alignItems: 'center',
    },
    tabButtonActive: {
      backgroundColor: Palette.lime,
    },
    tabLabel: {
      color: colors.textMuted,
      fontSize: 14,
      fontWeight: '700',
    },
    tabLabelActive: {
      color: Palette.ink,
    },
  });
