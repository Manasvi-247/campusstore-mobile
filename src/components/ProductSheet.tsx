import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette } from '@/constants/palette';
import { Product } from '@/data/catalog';

type ProductSheetProps = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductSheet({ product, onClose }: ProductSheetProps) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const isAdded = product !== null && addedId === product.id;

  return (
    <Modal visible={product !== null} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close product details" />
      {product && (
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.imageTile}>
            <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
          </View>
          <Text style={styles.label}>{product.label.toUpperCase()}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.quantity}>{product.quantity}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.tagRow}>
            {product.tags.slice(0, 4).map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.price}>₹{product.price}</Text>
            <Pressable
              style={[styles.addButton, isAdded && styles.addButtonDone]}
              onPress={() => setAddedId(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name}`}>
              <Text style={styles.addText}>{isAdded ? 'Cart coming soon' : 'ADD'}</Text>
            </Pressable>
          </View>
        </View>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  sheet: {
    backgroundColor: Palette.ink,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: Palette.inkLine,
    padding: 20,
    paddingBottom: 36,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: Palette.inkLine,
    marginBottom: 16,
  },
  imageTile: {
    height: 200,
    borderRadius: 22,
    backgroundColor: Palette.white,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    color: Palette.lime,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 16,
  },
  name: {
    color: Palette.white,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  quantity: {
    color: Palette.muted,
    fontSize: 14,
    marginTop: 4,
  },
  description: {
    color: '#D4D4D4',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  tag: {
    backgroundColor: Palette.inkSoft,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 6,
    marginBottom: 6,
  },
  tagText: {
    color: Palette.purple,
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  price: {
    color: Palette.white,
    fontSize: 30,
    fontWeight: '900',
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
