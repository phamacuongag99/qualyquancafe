import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { formatVND, formatVNDCurrency } from '@/utils/currency';

export default function BillScreen() {
  const router = useRouter();
  const { settings, products, billSnapshot, clearBill } = useApp();

  const billItems = useMemo(() => {
    return billSnapshot
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          name: product.name,
          quantity: item.quantity,
          unitPrice: product.price,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter(Boolean) as {
      name: string;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }[];
  }, [billSnapshot, products]);

  const grandTotal = billItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const now = new Date();
  const dateStr = now.toLocaleDateString('vi-VN');
  const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

  const handleNewOrder = () => {
    clearBill();
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={28} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hóa đơn</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.receipt}>
          <Text style={styles.storeName}>{settings.storeName}</Text>
          {settings.ownerName ? (
            <Text style={styles.storeInfo}>Chủ quán: {settings.ownerName}</Text>
          ) : null}
          {settings.storeAddress ? (
            <Text style={styles.storeInfo}>{settings.storeAddress}</Text>
          ) : null}
          {settings.phoneNumber ? (
            <Text style={styles.storeInfo}>ĐT: {settings.phoneNumber}</Text>
          ) : null}
          {settings.email ? <Text style={styles.storeInfo}>{settings.email}</Text> : null}
          {settings.taxCode ? (
            <Text style={styles.storeInfo}>MST: {settings.taxCode}</Text>
          ) : null}
          {settings.openingHours ? (
            <Text style={styles.storeInfo}>Giờ mở cửa: {settings.openingHours}</Text>
          ) : null}
          {settings.receiptHeader ? (
            <Text style={styles.receiptHeader}>{settings.receiptHeader}</Text>
          ) : null}
          <Text style={styles.dateTime}>
            {dateStr} - {timeStr}
          </Text>

          <View style={styles.divider} />

          {billItems.map((item, index) => (
            <View key={index} style={styles.billRow}>
              <View style={styles.billItemHeader}>
                <Text style={styles.billItemName}>
                  {item.name} x{item.quantity}
                </Text>
              </View>
              <View style={styles.billItemPrices}>
                <Text style={styles.billUnitPrice}>{formatVND(item.unitPrice)}</Text>
                <Text style={styles.billLineTotal}>{formatVND(item.lineTotal)}</Text>
              </View>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalLabel}>TỔNG CỘNG:</Text>
            <Text style={styles.grandTotalValue}>{formatVNDCurrency(grandTotal)}</Text>
          </View>

          {settings.receiptFooter ? (
            <Text style={styles.footer}>{settings.receiptFooter}</Text>
          ) : null}
        </View>
      </ScrollView>

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.newOrderButton} onPress={handleNewOrder} activeOpacity={0.7}>
          <Text style={styles.newOrderButtonText}>Đơn mới</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  receipt: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  storeName: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  storeInfo: {
    fontSize: FontSize.md,
    color: Colors.textLight,
    textAlign: 'center',
  },
  receiptHeader: {
    fontSize: FontSize.md,
    color: Colors.secondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
    fontWeight: '600',
  },
  dateTime: {
    fontSize: FontSize.sm,
    color: Colors.textLight,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  billRow: {
    marginBottom: Spacing.md,
  },
  billItemHeader: {
    marginBottom: Spacing.xs,
  },
  billItemName: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  billItemPrices: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  billUnitPrice: {
    fontSize: FontSize.md,
    color: Colors.textLight,
  },
  billLineTotal: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  grandTotalLabel: {
    fontSize: FontSize.lg,
    fontWeight: '800',
    color: Colors.text,
  },
  grandTotalValue: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.primary,
  },
  footer: {
    fontSize: FontSize.md,
    color: Colors.textLight,
    textAlign: 'center',
    marginTop: Spacing.lg,
    fontStyle: 'italic',
  },
  bottomActions: {
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.card,
  },
  newOrderButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
  },
  newOrderButtonText: {
    color: '#FFFFFF',
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
});
