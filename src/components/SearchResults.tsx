import { useMemo } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, ThemeColors } from '@/constants/palette';
import type { Catalog } from '@/types/catalog';
import type { ProductDetails } from '@/types/product';
import { searchProducts } from '@/utils/search';
import { useAppTheme } from '@/theme/AppTheme';

const SUGGESTIONS = ['maggi', 'chai', 'notebook', 'bottle', 'chocolate'];
const PREVIEW_LIMIT = 4;

type SearchResultsProps = {
  query: string;
  isPending: boolean;
  catalog: Catalog;
  onSelect: (product: ProductDetails) => void;
  onSuggestion: (word: string) => void;
  onViewAll: (query: string) => void;
};

export default function SearchResults({
  query,
  isPending,
  catalog,
  onSelect,
  onSuggestion,
  onViewAll,
}: SearchResultsProps) {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const results = useMemo(
    () => searchProducts(catalog.products, catalog.categories, query),
    [catalog, query],
  );

  if (isPending) {
    return (
      <View style={styles.panel}>
        <View style={styles.pendingRow}>
          <ActivityIndicator color={colors.accentText} />
          <Text style={styles.pendingText}>Searching…</Text>
        </View>
      </View>
    );
  }

  if (results.length === 0) {
    return (
      <View style={[styles.panel, styles.emptyPanel]}>
        <Image
          source={require('@/assets/images/stickers/cat-question.png')}
          style={styles.emptyCat}
          resizeMode="contain"
          accessibilityLabel="Confused cat sticker"
        />
        <Text style={styles.emptyTitle}>No luck for “{query}”</Text>
        <Text style={styles.emptyText}>Try one of these instead</Text>
        <View style={styles.suggestionRow}>
          {SUGGESTIONS.map((word) => (
            <Pressable
              key={word}
              style={styles.suggestion}
              onPress={() => onSuggestion(word)}
              accessibilityRole="button"
              accessibilityLabel={`Search for ${word}`}>
              <Text style={styles.suggestionText}>{word}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  }

  const preview = results.slice(0, PREVIEW_LIMIT);

  return (
    <View style={styles.panel}>
      <Text style={styles.count}>
        {results.length} {results.length === 1 ? 'result' : 'results'}
      </Text>
      {preview.map((product, index) => (
        <Pressable
          key={product.id}
          onPress={() => onSelect(product)}
          accessibilityRole="button"
          accessibilityLabel={`${product.name}, ₹${product.price}`}
          style={({ pressed }) => [
            styles.row,
            index === preview.length - 1 && styles.rowLast,
            pressed && styles.rowPressed,
          ]}>
          <View style={styles.thumb}>
            <Image source={{ uri: product.image }} style={styles.thumbImage} resizeMode="contain" />
          </View>
          <View style={styles.rowText}>
            <Text style={styles.rowName} numberOfLines={1}>
              {product.name}
            </Text>
            <Text style={styles.rowMeta} numberOfLines={1}>
              {product.label} · {product.quantity}
            </Text>
          </View>
          <Text style={styles.rowPrice}>₹{product.price}</Text>
        </Pressable>
      ))}
      <Pressable
        style={({ pressed }) => [styles.viewAll, pressed && styles.rowPressed]}
        onPress={() => onViewAll(query)}
        accessibilityRole="button"
        accessibilityLabel={`View all ${results.length} results`}>
        <Text style={styles.viewAllText}>
          View all {results.length} {results.length === 1 ? 'result' : 'results'}
        </Text>
        <Text style={styles.viewAllArrow}>⟶</Text>
      </Pressable>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    panel: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 22,
      paddingHorizontal: 14,
      paddingVertical: 12,
      marginTop: 12,
    },
    pendingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 6,
    },
    pendingText: {
      color: colors.textMuted,
      fontSize: 14,
      marginLeft: 10,
    },
    count: {
      color: colors.textMuted,
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      marginBottom: 4,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.line,
    },
    rowLast: {
      borderBottomWidth: 0,
    },
    rowPressed: {
      opacity: 0.7,
    },
    thumb: {
      width: 52,
      height: 52,
      borderRadius: 12,
      backgroundColor: Palette.white,
      overflow: 'hidden',
    },
    thumbImage: {
      width: '100%',
      height: '100%',
    },
    rowText: {
      flex: 1,
      marginHorizontal: 12,
    },
    rowName: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '800',
    },
    rowMeta: {
      color: colors.textMuted,
      fontSize: 12,
      marginTop: 2,
    },
    rowPrice: {
      color: colors.accentText,
      fontSize: 16,
      fontWeight: '900',
    },
    viewAll: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 12,
      marginTop: 8,
    },
    viewAllText: {
      color: Palette.ink,
      fontSize: 15,
      fontWeight: '900',
    },
    viewAllArrow: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
      marginLeft: 8,
    },
    emptyPanel: {
      alignItems: 'center',
      paddingVertical: 18,
    },
    emptyCat: {
      width: 120,
      height: 108,
      transform: [{ rotate: '-6deg' }],
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 8,
      textAlign: 'center',
    },
    emptyText: {
      color: colors.textMuted,
      fontSize: 13,
      marginTop: 4,
    },
    suggestionRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginTop: 12,
    },
    suggestion: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 6,
      paddingHorizontal: 12,
      margin: 4,
    },
    suggestionText: {
      color: Palette.ink,
      fontSize: 13,
      fontWeight: '800',
    },
  });
