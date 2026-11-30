import { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, ThemeColors } from '@/constants/palette';
import ProductSheet from '@/components/ProductSheet';
import { Catalog, CATALOG_API_URL, Product, savedCatalog } from '@/data/catalog';
import { useAppTheme } from '@/theme/AppTheme';

const CARD_COLORS = [Palette.lime, Palette.purple, Palette.white];

export default function TrendingStrip() {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [catalog, setCatalog] = useState<Catalog>(savedCatalog);
  const [isLive, setIsLive] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);

  const trending = catalog.products.filter((product) => product.trending);

  useEffect(() => {
    fetch(CATALOG_API_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return response.json();
      })
      .then((data: Catalog) => {
        setCatalog(data);
        setIsLive(true);
      })
      .catch(() => setIsLive(false));
  }, []);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Trending at Uniworld</Text>
        <View style={styles.swipeTag}>
          <Text style={styles.swipeTagText}>SWIPE ⟶</Text>
        </View>
      </View>
      <View style={styles.sourceRow}>
        <View style={[styles.sourceDot, isLive && styles.sourceDotLive]} />
        <Text style={styles.sourceText}>{isLive ? 'Live from CampusStore API' : 'Showing saved picks'}</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"
        style={styles.strip}
        contentContainerStyle={styles.stripContent}>
        {trending.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => setSelected(item)}
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ₹${item.price}`}
            style={[styles.card, { backgroundColor: CARD_COLORS[index % CARD_COLORS.length] }]}>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>#{index + 1}</Text>
            </View>
            <View style={styles.imageTile}>
              <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            </View>
            <Text style={styles.brand}>{item.label.toUpperCase()}</Text>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.cardFooter}>
              <Text style={styles.price}>₹{item.price}</Text>
              <Text style={styles.quantity}>{item.quantity}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <ProductSheet
        product={selected}
        catalog={catalog}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

const CARD_WIDTH = 150;
const CARD_GAP = 12;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    section: {
      marginTop: 36,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      color: colors.text,
      fontSize: 26,
      fontWeight: '900',
      letterSpacing: -0.8,
    },
    swipeTag: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 4,
      paddingHorizontal: 10,
      transform: [{ rotate: '-4deg' }],
    },
    swipeTagText: {
      color: Palette.ink,
      fontSize: 11,
      fontWeight: '900',
    },
    sourceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 6,
    },
    sourceDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.textMuted,
      marginRight: 6,
    },
    sourceDotLive: {
      backgroundColor: Palette.lime,
    },
    sourceText: {
      color: colors.textMuted,
      fontSize: 12,
    },
    description: {
      color: Palette.ink,
      fontSize: 11,
      lineHeight: 14,
      opacity: 0.65,
      marginTop: 4,
      minHeight: 28,
    },
    strip: {
      marginTop: 14,
      marginHorizontal: -20,
    },
    stripContent: {
      paddingHorizontal: 20,
    },
    card: {
      width: CARD_WIDTH,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 22,
      padding: 12,
      marginRight: CARD_GAP,
    },
    rankBadge: {
      position: 'absolute',
      top: 10,
      left: 10,
      zIndex: 1,
      backgroundColor: Palette.ink,
      borderRadius: 8,
      paddingVertical: 3,
      paddingHorizontal: 7,
      transform: [{ rotate: '-6deg' }],
    },
    rankText: {
      color: Palette.white,
      fontSize: 12,
      fontWeight: '900',
    },
    imageTile: {
      height: 110,
      borderRadius: 16,
      backgroundColor: Palette.white,
      overflow: 'hidden',
      marginTop: 8,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    brand: {
      color: Palette.ink,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 1,
      opacity: 0.6,
      marginTop: 10,
    },
    cardTitle: {
      color: Palette.ink,
      fontSize: 15,
      fontWeight: '800',
      marginTop: 2,
      minHeight: 38,
    },
    cardFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 6,
    },
    price: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
    },
    quantity: {
      color: Palette.ink,
      fontSize: 12,
      fontWeight: '600',
      opacity: 0.7,
    },
  });
