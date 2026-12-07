import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, ThemeColors } from '@/constants/palette';
import { categories } from '@/data/categories';
import { useAppTheme } from '@/theme/AppTheme';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { scheme, colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const category = categories.find((item) => item.id === id);

  const goHome = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: category?.name ?? 'Category',
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '900' },
          headerShadowVisible: false,
        }}
      />
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <Image source={{ uri: category.image }} style={styles.heroImage} resizeMode="cover" />
            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>AISLE</Text>
            </View>
          </View>

          <Text style={styles.name}>{category.name}</Text>
          <Text style={styles.idText}>Category ID: {category.id}</Text>

          <View style={styles.placeholder}>
            <Image
              source={require('@/assets/images/stickers/cat-watch.png')}
              style={styles.placeholderCat}
              resizeMode="contain"
              accessibilityLabel="Cat pointing at a watch sticker"
            />
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderText}>
              The {category.name.toLowerCase()} shelf is being stocked. Products for this aisle arrive
              in the next update.
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Image
            source={require('@/assets/images/stickers/cat-question.png')}
            style={styles.notFoundCat}
            resizeMode="contain"
            accessibilityLabel="Confused cat sticker"
          />
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            There is no CampusStore aisle with the ID “{id}”.
          </Text>
          <Pressable
            style={styles.button}
            onPress={goHome}
            accessibilityRole="button"
            accessibilityLabel="Back to Home">
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 20,
      paddingBottom: 48,
    },
    hero: {
      height: 220,
      borderRadius: 26,
      overflow: 'hidden',
      backgroundColor: Palette.white,
      borderWidth: 1,
      borderColor: colors.line,
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    heroTag: {
      position: 'absolute',
      top: 14,
      left: 14,
      backgroundColor: Palette.lime,
      borderRadius: 8,
      paddingVertical: 4,
      paddingHorizontal: 10,
      transform: [{ rotate: '-6deg' }],
    },
    heroTagText: {
      color: Palette.ink,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 1,
    },
    name: {
      color: colors.text,
      fontSize: 34,
      lineHeight: 38,
      fontWeight: '900',
      letterSpacing: -1,
      marginTop: 20,
    },
    idText: {
      color: colors.textMuted,
      fontSize: 13,
      marginTop: 4,
    },
    placeholder: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 24,
      padding: 20,
      marginTop: 24,
    },
    placeholderCat: {
      width: 140,
      height: 140,
      transform: [{ rotate: '-4deg' }],
    },
    placeholderTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: '900',
      marginTop: 10,
    },
    placeholderText: {
      color: colors.textBody,
      fontSize: 15,
      lineHeight: 22,
      textAlign: 'center',
      marginTop: 6,
    },
    notFound: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    },
    notFoundCat: {
      width: 180,
      height: 160,
      transform: [{ rotate: '-6deg' }],
    },
    notFoundTitle: {
      color: colors.text,
      fontSize: 28,
      fontWeight: '900',
      letterSpacing: -0.8,
      marginTop: 16,
    },
    notFoundText: {
      color: colors.textBody,
      fontSize: 15,
      lineHeight: 22,
      textAlign: 'center',
      marginTop: 8,
    },
    button: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 14,
      paddingHorizontal: 28,
      marginTop: 24,
    },
    buttonText: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
    },
  });
