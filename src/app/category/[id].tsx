import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import ProductSheet from '@/components/ProductSheet';
import { Palette, ThemeColors } from '@/constants/palette';
import { useCatalog } from '@/hooks/use-catalog';
import { useAppTheme } from '@/theme/AppTheme';
import type { Category } from '@/types/category';
import type { Product, ProductDetails } from '@/types/product';
import { showAlert } from '@/utils/notify';
import { friendlyError, toCategory, toProduct, withoutDetails } from '@/utils/rows';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type AisleResult = {
  id: string;
  category: Category | null;
  products: Product[];
  error: string;
};

type GridItem = { key: string; product: Product | null };

export default function CategoryScreen() {
  const router = useRouter();
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const { scheme, colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const isValidId = /^\d+$/.test(id);
  const [result, setResult] = useState<AisleResult | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!supabase || !isValidId) return;

    let active = true;
    Promise.all([
      supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
      supabase
        .from('products')
        .select('id,name,image,category_id,quantity,price')
        .eq('category_id', id)
        .order('name'),
    ]).then(([categoryResult, productResult]) => {
      if (!active) return;
      const failure = categoryResult.error ?? productResult.error;
      setResult({
        id,
        category: categoryResult.data ? toCategory(categoryResult.data) : null,
        products: (productResult.data ?? []).map(toProduct),
        error: failure ? friendlyError(failure.message) : '',
      });
    });

    return () => {
      active = false;
    };
  }, [id, isValidId, reloadKey]);

  const current = result?.id === id ? result : null;
  const configError = supabase ? '' : supabaseConfigError;
  const isLoading = !configError && isValidId && !current;
  const requestError = configError || current?.error || '';
  const category = current && !current.error ? current.category : null;
  const categoryProducts = category ? current?.products ?? [] : [];
  const isNotFound = !isValidId || (current !== null && !current.error && !current.category);

  const gridItems: GridItem[] = categoryProducts.map((product) => ({ key: `product-${product.id}`, product }));
  if (gridItems.length % 2 !== 0) gridItems.push({ key: 'empty-column', product: null });

  const { catalog } = useCatalog();
  const [selected, setSelected] = useState<ProductDetails | null>(null);
  const detailsFor = (product: Product) =>
    catalog.products.find((item) => item.id === product.id) ?? withoutDetails(product);

  const handleAdd = (product: Product) => {
    showAlert(product.name, `₹${product.price} · ${product.quantity}\n\nCart is coming soon.`);
  };

  const retry = () => {
    setResult(null);
    setReloadKey((key) => key + 1);
  };

  const goHome = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const title = category?.name ?? (isLoading ? 'Loading' : isNotFound ? 'Not found' : 'Category');

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title,
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '900' },
          headerShadowVisible: false,
        }}
      />
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />

      {isLoading ? (
        <View style={styles.notFound}>
          <ActivityIndicator color={Palette.purple} size="large" />
          <Text style={styles.stateTitle}>Loading aisle</Text>
          <Text style={styles.notFoundText}>Fetching the latest products from CampusStore.</Text>
        </View>
      ) : requestError ? (
        <View style={styles.notFound}>
          <Image
            source={require('@/assets/images/stickers/cat-question.png')}
            style={styles.notFoundCat}
            resizeMode="contain"
            accessibilityLabel="Confused cat sticker"
          />
          <Text style={styles.notFoundTitle}>Could not load this aisle</Text>
          <Text style={styles.notFoundText}>{requestError}</Text>
          {supabase && (
            <Pressable
              style={styles.button}
              onPress={retry}
              accessibilityRole="button"
              accessibilityLabel="Try loading this aisle again">
              <Text style={styles.buttonText}>Try again</Text>
            </Pressable>
          )}
        </View>
      ) : isNotFound || !category ? (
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
      ) : (
        <FlatList
          data={gridItems}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              {item.product && (
                <ProductCard
                  product={item.product}
                  label={detailsFor(item.product).label || undefined}
                  onAdd={handleAdd}
                  onPress={(product) => setSelected(detailsFor(product))}
                />
              )}
            </View>
          )}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <View style={styles.hero}>
                <Image source={{ uri: category.image }} style={styles.heroImage} resizeMode="cover" />
                <View style={styles.heroTag}>
                  <Text style={styles.heroTagText}>AISLE</Text>
                </View>
              </View>
              <Text style={styles.name}>{category.name}</Text>
              <Text style={styles.idText}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'} in
                this aisle
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.placeholder}>
              <Image
                source={require('@/assets/images/stickers/cat-watch.png')}
                style={styles.placeholderCat}
                resizeMode="contain"
                accessibilityLabel="Cat pointing at a watch sticker"
              />
              <Text style={styles.placeholderTitle}>No products yet</Text>
              <Text style={styles.placeholderText}>
                {category.name} is a real aisle, but its shelf is empty right now. Check back soon.
              </Text>
            </View>
          }
        />
      )}

      <ProductSheet
        product={selected}
        catalog={catalog}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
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
      height: 160,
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
    listHeader: {
      marginBottom: 18,
    },
    column: {
      gap: 12,
      marginBottom: 12,
    },
    cell: {
      flex: 1,
      minWidth: 0,
    },
    placeholder: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 24,
      padding: 20,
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
    stateTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: '900',
      marginTop: 16,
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
