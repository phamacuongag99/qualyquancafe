import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import type { Product } from '@/types';
import { formatVNDCurrency } from '@/utils/currency';

interface ProductCardProps {
  product: Product;
  quantity?: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}

const IMAGE_SIZE = 52;

export function ProductCard({
  product,
  quantity = 0,
  onAdd,
  onIncrease,
  onDecrease,
}: ProductCardProps) {
  const isSelected = quantity > 0;

  return (
    <View style={[styles.card, isSelected && styles.cardSelected]}>
      {product.imageUri ? (
        <Image source={{ uri: product.imageUri }} style={styles.image} contentFit="cover" />
      ) : (
        <View style={styles.imagePlaceholder}>
          <MaterialIcons name="local-cafe" size={22} color={Colors.accent} />
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatVNDCurrency(product.price)}</Text>
      </View>

      {isSelected ? (
        <View style={styles.quantityControl}>
          <TouchableOpacity style={styles.qtyButton} onPress={onDecrease} activeOpacity={0.7}>
            <MaterialIcons name="remove" size={20} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyButton} onPress={onIncrease} activeOpacity={0.7}>
            <MaterialIcons name="add" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.addButton} onPress={onAdd} activeOpacity={0.7}>
          <MaterialIcons name="add" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius - 4,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm + 2,
    marginBottom: Spacing.xs + 2,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
    minHeight: IMAGE_SIZE + Spacing.sm * 2,
  },
  cardSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: BorderRadius - 6,
  },
  imagePlaceholder: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: BorderRadius - 6,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  price: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.primary,
  },
  addButton: {
    backgroundColor: Colors.primary,
    width: 36,
    height: 36,
    borderRadius: BorderRadius - 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius - 6,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quantity: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 20,
    textAlign: 'center',
  },
});
