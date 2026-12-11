import { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, ThemeColors } from '@/constants/palette';
import type { Category } from '@/types/category';
import { useAppTheme } from '@/theme/AppTheme';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.imageTile}>
        <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
      </View>
      <View style={styles.footer}>
        <Text style={styles.name} numberOfLines={2}>
          {category.name}
        </Text>
        <View style={styles.arrow}>
          <Text style={styles.arrowText}>⟶</Text>
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: {
      width: '48%',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 22,
      padding: 10,
      marginBottom: 14,
    },
    cardPressed: {
      opacity: 0.85,
      transform: [{ scale: 0.98 }],
    },
    imageTile: {
      aspectRatio: 1,
      borderRadius: 16,
      backgroundColor: Palette.white,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
    },
    name: {
      flex: 1,
      color: colors.text,
      fontSize: 15,
      lineHeight: 19,
      fontWeight: '800',
    },
    arrow: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: Palette.lime,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 6,
    },
    arrowText: {
      color: Palette.ink,
      fontSize: 14,
      fontWeight: '900',
    },
  });
