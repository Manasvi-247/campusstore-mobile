import { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, ThemeColors } from '@/constants/palette';
import type { Product } from '@/types/product';
import { useAppTheme } from '@/theme/AppTheme';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
  onPress?: (product: Product) => void;
  label?: string;
};

export default function ProductCard({ product, onAdd, onPress, label }: ProductCardProps) {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => onPress?.(product)}
        accessibilityRole="button"
        accessibilityLabel={`${product.name}, ₹${product.price}`}
        style={({ pressed }) => pressed && styles.cardPressed}>
        <View style={styles.imageTile}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        </View>
        {label && (
          <Text style={styles.label} numberOfLines={1}>
            {label.toUpperCase()}
          </Text>
        )}
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
      </Pressable>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          style={styles.addButton}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 20,
      padding: 10,
    },
    cardPressed: {
      opacity: 0.85,
    },
    imageTile: {
      aspectRatio: 1,
      borderRadius: 14,
      backgroundColor: Palette.white,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    label: {
      color: colors.accentText,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.8,
      marginTop: 10,
    },
    name: {
      color: colors.text,
      fontSize: 15,
      lineHeight: 19,
      fontWeight: '800',
      height: 38,
      overflow: 'hidden',
      marginTop: 2,
    },
    quantity: {
      color: colors.textMuted,
      fontSize: 12,
      marginTop: 4,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    price: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '900',
    },
    addButton: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 7,
      paddingHorizontal: 14,
    },
    addText: {
      color: Palette.ink,
      fontSize: 13,
      fontWeight: '900',
    },
  });
