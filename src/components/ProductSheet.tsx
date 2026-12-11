import { ComponentRef, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Palette, ThemeColors } from '@/constants/palette';
import type { Catalog } from '@/types/catalog';
import type { ProductDetails } from '@/types/product';
import { useAppTheme } from '@/theme/AppTheme';

type ProductSheetProps = {
  product: ProductDetails | null;
  catalog: Catalog;
  onSelect: (product: ProductDetails) => void;
  onClose: () => void;
};

type MiniCardProps = {
  product: ProductDetails;
  onPress: (product: ProductDetails) => void;
};

function MiniCard({ product, onPress }: MiniCardProps) {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <Pressable
      style={styles.miniCard}
      onPress={() => onPress(product)}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ₹${product.price}`}>
      <View style={styles.miniImageTile}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      </View>
      <Text style={styles.miniName} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.miniPrice}>₹{product.price}</Text>
    </Pressable>
  );
}

export default function ProductSheet({ product, catalog, onSelect, onClose }: ProductSheetProps) {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const fullHeight = windowHeight - insets.top - 8;
  const halfHeight = Math.min(windowHeight * 0.62, fullHeight);

  const sheetHeight = useRef(new Animated.Value(0)).current;
  const currentHeight = useRef(0);
  const dragStart = useRef(0);
  const scrollY = useRef(0);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const snapRef = useRef({ half: halfHeight, full: fullHeight });
  const expandedRef = useRef(false);
  const settleRef = useRef<(velocity: number) => void>(() => {});

  const [isExpanded, setIsExpanded] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);

  const isOpen = product !== null;
  const isAdded = product !== null && addedId === product.id;

  const animateTo = (target: number, onDone?: () => void) => {
    const expanded = target >= snapRef.current.full - 1;
    expandedRef.current = expanded;
    setIsExpanded(expanded);
    Animated.spring(sheetHeight, {
      toValue: target,
      useNativeDriver: false,
      bounciness: 0,
      speed: 16,
    }).start(({ finished }) => {
      if (finished && onDone) onDone();
    });
  };

  const close = () => animateTo(0, onClose);

  useEffect(() => {
    snapRef.current = { half: halfHeight, full: fullHeight };
  }, [halfHeight, fullHeight]);

  useEffect(() => {
    const id = sheetHeight.addListener(({ value }) => {
      currentHeight.current = value;
    });
    return () => sheetHeight.removeListener(id);
  }, [sheetHeight]);

  useEffect(() => {
    settleRef.current = (velocity: number) => {
      const { half, full } = snapRef.current;
      const height = currentHeight.current;
      const startedFull = dragStart.current >= full - 1;
      let target: number;
      if (velocity < -0.5) target = full;
      else if (velocity > 0.5) target = startedFull && height > half * 0.6 ? half : 0;
      else if (height < half * 0.6) target = 0;
      else if (height < (half + full) / 2) target = half;
      else target = full;

      if (target === 0) animateTo(0, onClose);
      else animateTo(target);
    };
  });

  useEffect(() => {
    if (isOpen) {
      sheetHeight.setValue(0);
      animateTo(snapRef.current.half);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    scrollY.current = 0;
  }, [product?.id]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, gesture) => {
          const isVertical = Math.abs(gesture.dy) > 6 && Math.abs(gesture.dy) > Math.abs(gesture.dx);
          if (!isVertical) return false;
          if (!expandedRef.current) return true;
          return scrollY.current <= 0 && gesture.dy > 0;
        },
        onPanResponderGrant: () => {
          sheetHeight.stopAnimation();
          dragStart.current = currentHeight.current;
        },
        onPanResponderMove: (_, gesture) => {
          const next = dragStart.current - gesture.dy;
          sheetHeight.setValue(Math.max(0, Math.min(snapRef.current.full, next)));
        },
        onPanResponderRelease: (_, gesture) => settleRef.current(gesture.vy),
        onPanResponderTerminate: (_, gesture) => settleRef.current(gesture.vy),
      }),
    [sheetHeight],
  );

  const backdropOpacity = sheetHeight.interpolate({
    inputRange: [0, halfHeight],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const category = catalog.categories.find((item) => item.id === product?.category_id);
  const sameCategory = catalog.products.filter(
    (item) => item.category_id === product?.category_id && item.id !== product?.id,
  );
  const alsoGrab = catalog.products.filter(
    (item) => item.trending && item.category_id !== product?.category_id,
  );

  return (
    <Modal visible={isOpen} transparent animationType="none" onRequestClose={close}>
      <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
        <Pressable style={styles.backdropPress} onPress={close} accessibilityLabel="Close product details" />
      </Animated.View>

      {product && (
        <Animated.View style={[styles.sheet, { height: sheetHeight }]} {...panResponder.panHandlers}>
          <View style={styles.handleArea}>
            <View style={styles.handle} />
            {!isExpanded && <Text style={styles.hint}>Swipe up for more</Text>}
          </View>

          <ScrollView
            ref={scrollRef}
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            scrollEnabled={isExpanded}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(event) => {
              scrollY.current = event.nativeEvent.contentOffset.y;
            }}>
            <View style={styles.imageTile}>
              <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
            </View>

            <Text style={styles.label}>{product.label.toUpperCase()}</Text>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.quantity}>{product.quantity}</Text>

            <View style={styles.deliveryPill}>
              <Text style={styles.deliveryText}>15 min to Uniworld 1 & 2</Text>
            </View>

            <Text style={styles.description}>{product.description}</Text>

            <Text style={styles.sectionTitle}>ProductDetails details</Text>
            <View style={styles.detailsCard}>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Category</Text>
                <Text style={styles.detailValue}>{category?.name ?? 'Campus essentials'}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Brand</Text>
                <Text style={styles.detailValue}>{product.label}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailKey}>Pack size</Text>
                <Text style={styles.detailValue}>{product.quantity}</Text>
              </View>
              <View style={[styles.detailRow, styles.detailRowLast]}>
                <Text style={styles.detailKey}>Pickup</Text>
                <Text style={styles.detailValue}>Gate 2, 8 AM to 10 PM</Text>
              </View>
            </View>

            <View style={styles.tagRow}>
              {product.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>

            {sameCategory.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>More in {category?.name ?? 'this aisle'}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.miniStrip}>
                  {sameCategory.map((item) => (
                    <MiniCard key={item.id} product={item} onPress={onSelect} />
                  ))}
                </ScrollView>
              </>
            )}

            <Text style={styles.sectionTitle}>Students also grab</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.miniStrip}>
              {alsoGrab.map((item) => (
                <MiniCard key={item.id} product={item} onPress={onSelect} />
              ))}
            </ScrollView>
          </ScrollView>

          <View style={[styles.footer, { paddingBottom: insets.bottom + 14 }]}>
            <View>
              <Text style={styles.footerPrice}>₹{product.price}</Text>
              <Text style={styles.footerQuantity}>{product.quantity}</Text>
            </View>
            <Pressable
              style={[styles.addButton, isAdded && styles.addButtonDone]}
              onPress={() => setAddedId(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name}`}>
              <Text style={styles.addText}>{isAdded ? 'Cart coming soon' : 'ADD'}</Text>
            </Pressable>
          </View>
        </Animated.View>
      )}
    </Modal>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.overlay,
    },
    backdropPress: {
      flex: 1,
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.background,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      borderTopWidth: 1,
      borderColor: colors.line,
      overflow: 'hidden',
    },
    handleArea: {
      alignItems: 'center',
      paddingTop: 10,
      paddingBottom: 8,
    },
    handle: {
      width: 44,
      height: 5,
      borderRadius: 3,
      backgroundColor: colors.textMuted,
    },
    hint: {
      color: colors.textMuted,
      fontSize: 11,
      fontWeight: '600',
      marginTop: 6,
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingBottom: 24,
    },
    imageTile: {
      height: 220,
      borderRadius: 22,
      backgroundColor: Palette.white,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    label: {
      color: colors.accentText,
      fontSize: 12,
      fontWeight: '800',
      letterSpacing: 1,
      marginTop: 16,
    },
    name: {
      color: colors.text,
      fontSize: 24,
      fontWeight: '900',
      letterSpacing: -0.5,
      marginTop: 4,
    },
    quantity: {
      color: colors.textMuted,
      fontSize: 14,
      marginTop: 4,
    },
    deliveryPill: {
      alignSelf: 'flex-start',
      backgroundColor: Palette.purple,
      borderRadius: 999,
      paddingVertical: 5,
      paddingHorizontal: 12,
      marginTop: 12,
      transform: [{ rotate: '-2deg' }],
    },
    deliveryText: {
      color: Palette.ink,
      fontSize: 12,
      fontWeight: '800',
    },
    description: {
      color: colors.textBody,
      fontSize: 15,
      lineHeight: 22,
      marginTop: 14,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 24,
      marginBottom: 10,
    },
    detailsCard: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 18,
      paddingHorizontal: 16,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.line,
    },
    detailRowLast: {
      borderBottomWidth: 0,
    },
    detailKey: {
      color: colors.textMuted,
      fontSize: 14,
    },
    detailValue: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '700',
      flexShrink: 1,
      textAlign: 'right',
      marginLeft: 12,
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 14,
    },
    tag: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 999,
      paddingVertical: 4,
      paddingHorizontal: 10,
      marginRight: 6,
      marginBottom: 6,
    },
    tagText: {
      color: colors.tagText,
      fontSize: 12,
      fontWeight: '700',
    },
    miniStrip: {
      marginHorizontal: -20,
      paddingLeft: 20,
    },
    miniCard: {
      width: 120,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: 16,
      padding: 8,
      marginRight: 10,
    },
    miniImageTile: {
      height: 90,
      borderRadius: 12,
      backgroundColor: Palette.white,
      overflow: 'hidden',
    },
    miniName: {
      color: colors.text,
      fontSize: 13,
      lineHeight: 17,
      fontWeight: '700',
      marginTop: 6,
      height: 34,
      overflow: 'hidden',
    },
    miniPrice: {
      color: colors.accentText,
      fontSize: 14,
      fontWeight: '900',
      marginTop: 2,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: colors.line,
      backgroundColor: colors.background,
    },
    footerPrice: {
      color: colors.text,
      fontSize: 26,
      fontWeight: '900',
    },
    footerQuantity: {
      color: colors.textMuted,
      fontSize: 12,
    },
    addButton: {
      backgroundColor: Palette.lime,
      borderRadius: 999,
      paddingVertical: 14,
      paddingHorizontal: 32,
    },
    addButtonDone: {
      backgroundColor: Palette.purple,
    },
    addText: {
      color: Palette.ink,
      fontSize: 16,
      fontWeight: '900',
    },
  });
