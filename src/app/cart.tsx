import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Palette, ThemeColors } from '@/constants/palette';
import { useAppTheme } from '@/theme/AppTheme';

const COMING_SOON = [
  'Add snacks, stationery and room essentials in one go',
  'Pick a pickup slot at Gate 2',
  'Split the bill with your roommate',
];

export default function CartScreen() {
  const router = useRouter();
  const { scheme, colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Your Cart</Text>
        <Text style={styles.subtitle}>Uniworld 1 & 2 Hostels, Electronic City</Text>

        <View style={styles.stickerWrap}>
          <View style={styles.comingSoonTag}>
            <Text style={styles.comingSoonText}>COMING SOON</Text>
          </View>
          <Image
            source={require('@/assets/images/stickers/cat-wallet.png')}
            style={styles.walletCat}
            resizeMode="contain"
            accessibilityLabel="Cat holding an empty wallet sticker"
          />
        </View>

        <Text style={styles.headline}>
          Empty cart,{'\n'}
          <Text style={styles.headlineAccent}>empty wallet?</Text>
        </Text>
        <Text style={styles.body}>
          The CampusStore cart is still being built. For now, tap ADD on anything you like and we
          will have it ready for you soon.
        </Text>

        <View style={styles.listCard}>
          <Text style={styles.listTitle}>What is coming</Text>
          {COMING_SOON.map((item) => (
            <View key={item} style={styles.listRow}>
              <View style={styles.bullet} />
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.navigate('/')}
          accessibilityRole="button"
          accessibilityLabel="Browse trending items">
          <Text style={styles.buttonText}>Browse trending ⟶</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 120,
    },
    title: {
      color: colors.text,
      fontSize: 32,
      fontWeight: '900',
      letterSpacing: -1,
    },
    subtitle: {
      color: colors.textMuted,
      fontSize: 13,
      marginTop: 4,
    },
    stickerWrap: {
      alignItems: 'center',
      marginTop: 28,
    },
    comingSoonTag: {
      backgroundColor: Palette.lime,
      borderRadius: 8,
      paddingVertical: 6,
      paddingHorizontal: 14,
      transform: [{ rotate: '-6deg' }],
      zIndex: 1,
      marginBottom: -14,
    },
    comingSoonText: {
      color: Palette.ink,
      fontSize: 14,
      fontWeight: '900',
      letterSpacing: 1,
    },
    walletCat: {
      width: 260,
      height: 240,
      transform: [{ rotate: '3deg' }],
    },
    headline: {
      color: colors.text,
      fontSize: 34,
      lineHeight: 38,
      fontWeight: '900',
      letterSpacing: -1,
      textAlign: 'center',
      marginTop: 12,
    },
    headlineAccent: {
      color: Palette.purple,
      fontStyle: 'italic',
    },
    body: {
      color: colors.textBody,
      fontSize: 15,
      lineHeight: 22,
      textAlign: 'center',
      marginTop: 12,
    },
    listCard: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 20,
      padding: 18,
      marginTop: 24,
    },
    listTitle: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '900',
      marginBottom: 6,
    },
    listRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
    },
    bullet: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: Palette.purple,
      marginRight: 10,
    },
    listText: {
      flex: 1,
      color: colors.textBody,
      fontSize: 14,
    },
    button: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 24,
    },
    buttonText: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
    },
  });
