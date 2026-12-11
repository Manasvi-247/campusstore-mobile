import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import ProductSheet from '@/components/ProductSheet';
import SearchResults from '@/components/SearchResults';
import TrendingStrip from '@/components/TrendingStrip';
import { Palette, ThemeColors } from '@/constants/palette';
import type { ProductDetails } from '@/types/product';
import { useCatalog } from '@/hooks/use-catalog';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Category } from '@/types/category';
import { useAppTheme } from '@/theme/AppTheme';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

const SEARCH_DEBOUNCE_MS = 300;

export default function HomeScreen() {
  const { scheme, colors, toggleScheme } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebouncedValue(trimmedQuery, SEARCH_DEBOUNCE_MS);
  const { catalog, status: catalogStatus, error: catalogError } = useCatalog();
  const [selectedProduct, setSelectedProduct] = useState<ProductDetails | null>(null);
  const router = useRouter();
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(supabase !== null);
  const [categoriesError, setCategoriesError] = useState(supabaseConfigError);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    supabase
      .from('category')
      .select('id,name,image')
      .order('id')
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          const offline = /failed to fetch|network request failed/i.test(error.message);
          setCategoriesError(
            offline ? 'Cannot reach CampusStore right now. Check your internet connection.' : error.message,
          );
          setCategoryList([]);
        } else {
          setCategoriesError('');
          setCategoryList((data ?? []).map((item) => ({ ...item, id: String(item.id) })));
        }
        setCategoriesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retryCategories = () => {
    setCategoriesLoading(true);
    setCategoriesError('');
    setReloadKey((key) => key + 1);
  };

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />

      <View style={styles.topBar}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>CS</Text>
        </View>
        <View style={styles.brandBlock}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>
        <Pressable
          style={styles.iconButton}
          onPress={toggleScheme}
          accessibilityRole="button"
          accessibilityLabel={scheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <Text style={styles.iconText}>{scheme === 'dark' ? '☀' : '☾'}</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.locationRow}>
          <View style={styles.locationPill}>
            <Text style={styles.locationLabel}>DELIVERING TO</Text>
            <Text style={styles.locationText}>Uniworld 1 & 2 Hostels</Text>
            <Text style={styles.locationSub}>Electronic City, Bengaluru</Text>
          </View>
          <View style={styles.openPill}>
            <Text style={styles.openText}>Open till 10 PM</Text>
          </View>
        </View>

        <View style={styles.headlineRow}>
          <Text style={styles.headline}>
            What do{'\n'}you need{'\n'}for class{'\n'}
            <Text style={styles.headlineAccent}>today?</Text>
          </Text>
          <Image
            source={require('@/assets/images/stickers/cat-question.png')}
            style={styles.questionCat}
            resizeMode="contain"
            accessibilityLabel="Confused cat sticker"
          />
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search pens, snacks, bottles, lamps..."
            placeholderTextColor="#8A8A8A"
            returnKeyType="search"
            accessibilityLabel="Search CampusStore"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <View style={styles.searchPreview}>
            <Text style={styles.searchPreviewLabel}>Searching for</Text>
            <Text style={styles.searchPreviewQuery} numberOfLines={1}>
              “{trimmedQuery}”
            </Text>
          </View>
        )}

        {trimmedQuery.length > 0 && (
          <SearchResults
            query={debouncedQuery}
            isPending={debouncedQuery !== trimmedQuery}
            catalog={catalog}
            onSelect={setSelectedProduct}
            onSuggestion={setSearchQuery}
            onViewAll={(query) => router.push({ pathname: '/search', params: { q: query } })}
          />
        )}

        <View style={styles.heroWrap}>
          <View style={styles.heroShadow} />
          <View style={styles.heroCard}>
            <View style={styles.heroTopRow}>
              <View style={styles.heroSticker}>
                <Text style={styles.heroStickerText}>STUFF FOR A{'\n'}COOLER SEMESTER</Text>
              </View>
              <View style={styles.smiley}>
                <Text style={styles.smileyText}>: )</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>CAMPU$</Text>
            <View style={styles.heroBottomRow}>
              <Text style={styles.heroFooter}>YOUR CAMPUS{'\n'}YOUR ESSENTIALS</Text>
              <Text style={styles.heroBadge}>STUDENT</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoTile}>
            <Text style={styles.infoValue}>8 AM</Text>
            <Text style={styles.infoLabel}>Opens</Text>
          </View>
          <View style={styles.infoTile}>
            <Text style={styles.infoValue}>Gate 2</Text>
            <Text style={styles.infoLabel}>Pickup</Text>
          </View>
          <View style={styles.infoTile}>
            <Text style={styles.infoValue}>15 min</Text>
            <Text style={styles.infoLabel}>To hostel</Text>
          </View>
        </View>

        <View style={styles.lateCard}>
          <View style={styles.lateTextBlock}>
            <Text style={styles.lateTitle}>LATE FOR{'\n'}CLASS?</Text>
            <Text style={styles.lateText}>Order now, grab it at{'\n'}Gate 2 in 15 minutes</Text>
          </View>
          <Image
            source={require('@/assets/images/stickers/cat-watch.png')}
            style={styles.watchCat}
            resizeMode="contain"
            accessibilityLabel="Cat pointing at a watch sticker"
          />
        </View>

        <TrendingStrip
          catalog={catalog}
          status={catalogStatus}
          error={catalogError}
          onSelect={setSelectedProduct}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <View style={styles.sectionTag}>
            <Text style={styles.sectionTagText}>NEW</Text>
          </View>
        </View>
        <Text style={styles.sectionIntro}>
          Everything you grab between lectures, all in one place. Browse stationery for your notes,
          snacks for late study nights, bottles for the long walk across campus, and room essentials
          that make your hostel feel like home.
        </Text>

        {categoriesLoading ? (
          <View style={styles.stateCard}>
            <ActivityIndicator color={Palette.purple} size="large" />
            <Text style={styles.stateTitle}>Loading categories</Text>
            <Text style={styles.stateText}>Fetching the latest aisles from CampusStore.</Text>
          </View>
        ) : categoriesError ? (
          <View style={styles.stateCard}>
            <Image
              source={require('@/assets/images/stickers/cat-question.png')}
              style={styles.stateCat}
              resizeMode="contain"
              accessibilityLabel="Confused cat sticker"
            />
            <Text style={styles.stateTitle}>Could not load categories</Text>
            <Text style={styles.stateText}>{categoriesError}</Text>
            {supabase && (
              <Pressable
                style={styles.retryButton}
                onPress={retryCategories}
                accessibilityRole="button"
                accessibilityLabel="Try loading categories again">
                <Text style={styles.retryText}>Try again</Text>
              </Pressable>
            )}
          </View>
        ) : categoryList.length === 0 ? (
          <View style={styles.stateCard}>
            <Image
              source={require('@/assets/images/stickers/cat-watch.png')}
              style={styles.stateCat}
              resizeMode="contain"
              accessibilityLabel="Cat pointing at a watch sticker"
            />
            <Text style={styles.stateTitle}>No categories yet</Text>
            <Text style={styles.stateText}>The campus store is restocking. Check back soon.</Text>
          </View>
        ) : (
          <View style={styles.categoryGrid}>
            {categoryList.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
            ))}
          </View>
        )}

        <View style={styles.promoCard}>
          <View style={styles.promoTextBlock}>
            <Text style={styles.promoTitle}>FRESH{'\n'}DROPS</Text>
            <Text style={styles.promoText}>New snacks every{'\n'}Monday morning</Text>
          </View>
          <Image
            source={require('@/assets/images/stickers/cat-snack.png')}
            style={styles.snackCat}
            resizeMode="contain"
            accessibilityLabel="Cat licking its lips next to a chocolate sticker"
          />
        </View>

        <View style={styles.footerRow}>
          <View style={styles.footerSticker}>
            <Text style={styles.footerStickerText}>SMALL{'\n'}STEPS{'\n'}BIG{'\n'}GRADES</Text>
          </View>
          <Text style={styles.footerText}>START YOUR{'\n'}SEMESTER</Text>
          <Text style={styles.footerArrow}>⟶</Text>
        </View>
      </ScrollView>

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
      paddingHorizontal: 20,
      paddingTop: 8,
      paddingBottom: 12,
    },
    avatar: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: Palette.purple,
      borderWidth: 2,
      borderColor: Palette.lime,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarText: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
    },
    brandBlock: {
      flex: 1,
      marginLeft: 12,
    },
    appName: {
      color: colors.text,
      fontSize: 20,
      fontWeight: '900',
      letterSpacing: -0.5,
    },
    tagline: {
      color: colors.textMuted,
      fontSize: 13,
      marginTop: 2,
    },
    iconButton: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconText: {
      color: Palette.ink,
      fontSize: 20,
      fontWeight: '700',
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingBottom: 120,
    },
    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    locationPill: {
      flex: 1,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 16,
      paddingVertical: 10,
      paddingHorizontal: 14,
      marginRight: 10,
    },
    locationLabel: {
      color: colors.accentText,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1,
    },
    locationText: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '600',
      marginTop: 2,
    },
    locationSub: {
      color: colors.textMuted,
      fontSize: 12,
      marginTop: 2,
    },
    openPill: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 10,
      paddingHorizontal: 12,
      transform: [{ rotate: '-4deg' }],
    },
    openText: {
      color: Palette.ink,
      fontSize: 12,
      fontWeight: '800',
    },
    headlineRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 24,
    },
    headline: {
      flex: 1,
      color: colors.text,
      fontSize: 40,
      lineHeight: 42,
      fontWeight: '900',
      letterSpacing: -1.5,
    },
    headlineAccent: {
      color: Palette.purple,
      fontStyle: 'italic',
    },
    questionCat: {
      width: 140,
      height: 126,
      marginLeft: -10,
      transform: [{ rotate: '8deg' }],
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 999,
      paddingHorizontal: 18,
      marginTop: 20,
      height: 56,
    },
    searchIcon: {
      color: Palette.ink,
      fontSize: 22,
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      color: Palette.ink,
      fontSize: 16,
      height: '100%',
    },
    clearButton: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: Palette.ink,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 8,
    },
    clearText: {
      color: Palette.white,
      fontSize: 13,
      fontWeight: '900',
    },
    searchPreview: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      maxWidth: '100%',
      backgroundColor: Palette.purple,
      borderRadius: 999,
      paddingVertical: 8,
      paddingHorizontal: 14,
      marginTop: 12,
      transform: [{ rotate: '-1deg' }],
    },
    searchPreviewLabel: {
      color: Palette.ink,
      fontSize: 13,
      fontWeight: '600',
      marginRight: 6,
    },
    searchPreviewQuery: {
      flexShrink: 1,
      color: Palette.ink,
      fontSize: 14,
      fontWeight: '900',
    },
    heroWrap: {
      marginTop: 32,
      marginBottom: 8,
    },
    heroShadow: {
      position: 'absolute',
      top: 10,
      left: 8,
      right: -4,
      bottom: -10,
      backgroundColor: Palette.purple,
      borderRadius: 24,
      transform: [{ rotate: '3deg' }],
    },
    heroCard: {
      backgroundColor: Palette.lime,
      borderRadius: 24,
      padding: 18,
      transform: [{ rotate: '-2deg' }],
    },
    heroTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    heroSticker: {
      backgroundColor: Palette.purple,
      borderRadius: 6,
      paddingVertical: 6,
      paddingHorizontal: 10,
      transform: [{ rotate: '-8deg' }],
    },
    heroStickerText: {
      color: Palette.ink,
      fontSize: 12,
      fontWeight: '900',
      lineHeight: 14,
    },
    smiley: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: Palette.white,
      borderWidth: 2,
      borderColor: Palette.ink,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{ rotate: '90deg' }],
    },
    smileyText: {
      color: Palette.ink,
      fontSize: 18,
      fontWeight: '900',
    },
    heroTitle: {
      color: Palette.ink,
      fontSize: 64,
      fontWeight: '900',
      letterSpacing: -3,
      marginTop: 14,
    },
    heroBottomRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginTop: 6,
    },
    heroFooter: {
      color: Palette.ink,
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 0.5,
    },
    heroBadge: {
      color: Palette.ink,
      fontSize: 20,
      fontWeight: '900',
      fontStyle: 'italic',
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 28,
    },
    infoTile: {
      flex: 1,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 18,
      paddingVertical: 14,
      marginHorizontal: 4,
      alignItems: 'center',
    },
    infoValue: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
    },
    infoLabel: {
      color: '#5C5C5C',
      fontSize: 12,
      marginTop: 4,
    },
    lateCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Palette.lime,
      borderRadius: 24,
      paddingLeft: 20,
      paddingVertical: 14,
      marginTop: 24,
      overflow: 'visible',
    },
    lateTextBlock: {
      flex: 1,
    },
    lateTitle: {
      color: Palette.ink,
      fontSize: 28,
      lineHeight: 28,
      fontWeight: '900',
      letterSpacing: -1,
    },
    lateText: {
      color: Palette.ink,
      fontSize: 13,
      marginTop: 8,
    },
    watchCat: {
      width: 140,
      height: 140,
      marginVertical: -26,
      marginRight: -6,
      transform: [{ rotate: '-6deg' }],
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 36,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 26,
      fontWeight: '900',
      letterSpacing: -0.8,
    },
    sectionTag: {
      backgroundColor: Palette.purple,
      borderRadius: 6,
      paddingVertical: 3,
      paddingHorizontal: 8,
      marginLeft: 10,
      transform: [{ rotate: '6deg' }],
    },
    sectionTagText: {
      color: Palette.ink,
      fontSize: 11,
      fontWeight: '900',
    },
    sectionIntro: {
      color: colors.textBody,
      fontSize: 15,
      lineHeight: 22,
      marginTop: 10,
    },
    categoryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginTop: 18,
    },
    stateCard: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 24,
      paddingVertical: 28,
      paddingHorizontal: 20,
      marginTop: 18,
      marginBottom: 18,
    },
    stateCat: {
      width: 110,
      height: 100,
    },
    stateTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 12,
      textAlign: 'center',
    },
    stateText: {
      color: colors.textMuted,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 6,
      textAlign: 'center',
    },
    retryButton: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 10,
      paddingHorizontal: 22,
      marginTop: 16,
    },
    retryText: {
      color: Palette.ink,
      fontSize: 14,
      fontWeight: '900',
    },
    promoCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Palette.purple,
      borderRadius: 24,
      paddingLeft: 20,
      paddingVertical: 18,
      marginTop: 10,
    },
    promoTextBlock: {
      flex: 1,
    },
    promoTitle: {
      color: Palette.ink,
      fontSize: 34,
      lineHeight: 34,
      fontWeight: '900',
      letterSpacing: -1,
    },
    promoText: {
      color: Palette.ink,
      fontSize: 13,
      marginTop: 8,
    },
    snackCat: {
      width: 150,
      height: 140,
      marginVertical: -30,
      marginRight: -8,
      transform: [{ rotate: '6deg' }],
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 40,
    },
    footerSticker: {
      backgroundColor: colors.text,
      paddingVertical: 8,
      paddingHorizontal: 10,
      borderRadius: 4,
      marginRight: 16,
      transform: [{ rotate: '-8deg' }],
    },
    footerStickerText: {
      color: colors.background,
      fontSize: 12,
      lineHeight: 13,
      fontWeight: '900',
    },
    footerText: {
      color: colors.text,
      fontSize: 20,
      lineHeight: 22,
      fontWeight: '900',
      fontStyle: 'italic',
      transform: [{ rotate: '-3deg' }],
    },
    footerArrow: {
      color: colors.accentText,
      fontSize: 36,
      marginLeft: 14,
    },
  });
