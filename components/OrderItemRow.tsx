import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import type { Product } from '@/types';
import { formatVNDCurrency } from '@/utils/currency';

interface OrderItemRowProps {
  product: Product;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function OrderItemRow({ product, quantity, onIncrease, onDecrease }: OrderItemRowProps) {
  const lineTotal = product.price * quantity;

  return (
    <View style={styles.row}>
      {product.imageUri ? (
        <Image source={{ uri: product.imageUri }} style={styles.image} contentFit="cover" />
      ) : (
        <View style={styles.imagePlaceholder}>
          <MaterialIcons name="local-cafe" size={24} color={Colors.accent} />
        </View>
      )}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.unitPrice}>{formatVNDCurrency(product.price)}</Text>
        <View style={styles.bottomRow}>
          <View style={styles.quantityRow}>
            <TouchableOpacity style={styles.qtyButton} onPress={onDecrease} activeOpacity={0.7}>
              <MaterialIcons name="remove" size={20} color={Colors.primary} />
            </TouchableOpacity>
            <Text style={styles.quantity}>{quantity}</Text>
            <TouchableOpacity style={styles.qtyButton} onPress={onIncrease} activeOpacity={0.7}>
              <MaterialIcons name="add" size={20} color={Colors.primary} />
            </TouchableOpacity>
          </View>
          <Text style={styles.lineTotal}>{formatVNDCurrency(lineTotal)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius - 4,
  },
  imagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius - 4,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  unitPrice: {
    fontSize: FontSize.sm,
    color: Colors.textLight,
    marginBottom: Spacing.sm,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  qtyButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius - 4,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quantity: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 28,
    textAlign: 'center',
  },
  lineTotal: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
  },
});
