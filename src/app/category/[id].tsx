import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import ProductSheet from '@/components/ProductSheet';
import { Palette, ThemeColors } from '@/constants/palette';
import { CatalogProduct, savedCatalog } from '@/data/catalog';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';
import { useCatalog } from '@/hooks/use-catalog';
import { useAppTheme } from '@/theme/AppTheme';
import { showAlert } from '@/utils/notify';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { scheme, colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const { catalog } = useCatalog();
  const [selected, setSelected] = useState<CatalogProduct | null>(null);
  const detailsFor = (product: Product) =>
    catalog.products.find((item) => item.id === product.id) ??
    savedCatalog.products.find((item) => item.id === product.id);
  const labelFor = (product: Product) => detailsFor(product)?.label;

  const handleAdd = (product: Product) => {
    showAlert(product.name, `₹${product.price} · ${product.quantity}\n\nCart is coming soon.`);
  };

  const openDetails = (product: Product) => {
    setSelected(detailsFor(product) ?? null);
  };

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
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              <ProductCard
                product={item}
                label={labelFor(item)}
                onAdd={handleAdd}
                onPress={openDetails}
              />
            </View>
          )}
          keyExtractor={(item) => item.id}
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
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    cell: {
      width: '48.5%',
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
