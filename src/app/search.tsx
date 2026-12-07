import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import ProductSheet from '@/components/ProductSheet';
import { Palette, ThemeColors } from '@/constants/palette';
import { CatalogProduct } from '@/data/catalog';
import { Product } from '@/data/products';
import { searchProducts } from '@/data/search';
import { useCatalog } from '@/hooks/use-catalog';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useAppTheme } from '@/theme/AppTheme';
import { showAlert } from '@/utils/notify';

const SEARCH_DEBOUNCE_MS = 300;
const SUGGESTIONS = ['maggi', 'chai', 'notebook', 'bottle', 'chocolate'];

export default function SearchScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams<{ q?: string }>();
  const { scheme, colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { catalog } = useCatalog();

  const [query, setQuery] = useState(q ?? '');
  const trimmedQuery = query.trim();
  const debouncedQuery = useDebouncedValue(trimmedQuery, SEARCH_DEBOUNCE_MS);
  const isPending = debouncedQuery !== trimmedQuery;
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);

  const results = useMemo(
    () => searchProducts(catalog.products, catalog.categories, debouncedQuery),
    [catalog, debouncedQuery],
  );

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const handleAdd = (product: Product) => {
    showAlert(product.name, `₹${product.price} · ${product.quantity}\n\nCart is coming soon.`);
  };

  const header = (
    <View style={styles.listHeader}>
      <Text style={styles.title} numberOfLines={2}>
        {debouncedQuery ? `Results for “${debouncedQuery}”` : 'Search CampusStore'}
      </Text>
      <View style={styles.countRow}>
        {isPending ? (
          <>
            <ActivityIndicator size="small" color={colors.accentText} />
            <Text style={styles.countText}>Searching…</Text>
          </>
        ) : (
          debouncedQuery.length > 0 && (
            <Text style={styles.countText}>
              {results.length} {results.length === 1 ? 'product' : 'products'}
            </Text>
          )
        )}
      </View>
    </View>
  );

  const empty = isPending ? undefined : (
    <View style={styles.empty}>
      <Image
        source={require('@/assets/images/stickers/cat-question.png')}
        style={styles.emptyCat}
        resizeMode="contain"
        accessibilityLabel="Confused cat sticker"
      />
      <Text style={styles.emptyTitle}>
        {debouncedQuery ? `No luck for “${debouncedQuery}”` : 'What are you looking for?'}
      </Text>
      <Text style={styles.emptyText}>Try one of these</Text>
      <View style={styles.suggestionRow}>
        {SUGGESTIONS.map((word) => (
          <Pressable
            key={word}
            style={styles.suggestion}
            onPress={() => setQuery(word)}
            accessibilityRole="button"
            accessibilityLabel={`Search for ${word}`}>
            <Text style={styles.suggestionText}>{word}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />

      <View style={styles.topBar}>
        <Pressable
          style={styles.backButton}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search pens, snacks, bottles..."
            placeholderTextColor="#8A8A8A"
            returnKeyType="search"
            accessibilityLabel="Search all products"
          />
          {query.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
      </View>

      <FlatList
        data={isPending ? [] : results}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard
              product={item}
              label={item.label}
              onAdd={handleAdd}
              onPress={() => setSelectedProduct(item)}
            />
          </View>
        )}
        columnWrapperStyle={styles.column}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />

      <ProductSheet
        product={selectedProduct}
        catalog={catalog}
        onSelect={setSelectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 8,
    },
    backButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.line,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    backText: {
      color: Palette.ink,
      fontSize: 22,
      fontWeight: '800',
    },
    searchBox: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 999,
      paddingHorizontal: 16,
      height: 48,
    },
    searchIcon: {
      color: Palette.ink,
      fontSize: 20,
      marginRight: 6,
    },
    searchInput: {
      flex: 1,
      color: Palette.ink,
      fontSize: 16,
      height: '100%',
    },
    clearButton: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: Palette.ink,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 6,
    },
    clearText: {
      color: Palette.white,
      fontSize: 12,
      fontWeight: '900',
    },
    listContent: {
      paddingHorizontal: 16,
      paddingBottom: 40,
      flexGrow: 1,
    },
    listHeader: {
      paddingTop: 12,
      paddingBottom: 14,
    },
    title: {
      color: colors.text,
      fontSize: 28,
      lineHeight: 32,
      fontWeight: '900',
      letterSpacing: -0.8,
    },
    countRow: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 22,
      marginTop: 6,
    },
    countText: {
      color: colors.textMuted,
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 6,
    },
    column: {
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    cell: {
      width: '48.5%',
    },
    empty: {
      alignItems: 'center',
      paddingTop: 24,
    },
    emptyCat: {
      width: 150,
      height: 134,
      transform: [{ rotate: '-6deg' }],
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 20,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: 10,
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
