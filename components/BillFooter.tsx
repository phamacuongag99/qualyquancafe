import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import { formatVNDCurrency } from '@/utils/currency';

interface BillFooterProps {
  totalQuantity: number;
  subtotal: number;
  onViewBill: () => void;
}

export function BillFooter({ totalQuantity, subtotal, onViewBill }: BillFooterProps) {
  const hasItems = totalQuantity > 0;

  return (
    <View style={styles.container}>
      <View style={styles.summaryRow}>
        <Text style={styles.itemsLabel}>Đã chọn: {totalQuantity} món</Text>
        <Text style={styles.totalValue}>{formatVNDCurrency(subtotal)}</Text>
      </View>

      <TouchableOpacity
        style={[styles.billButton, !hasItems && styles.billButtonDisabled]}
        onPress={onViewBill}
        disabled={!hasItems}
        activeOpacity={0.7}
      >
        <Text style={styles.billButtonText}>XEM HÓA ĐƠN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  itemsLabel: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.primary,
  },
  billButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
  },
  billButtonDisabled: {
    backgroundColor: Colors.border,
  },
  billButtonText: {
    color: '#FFFFFF',
    fontSize: FontSize.lg,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
