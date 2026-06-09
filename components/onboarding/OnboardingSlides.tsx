import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ReactNode } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';

const { width } = Dimensions.get('window');
const SLIDE_WIDTH = width;

export const SLIDE_WIDTH_EXPORT = SLIDE_WIDTH;

export type OnboardingSlideData = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  accentLight: string;
  renderVisual: () => ReactNode;
};

function SlideOneVisual() {
  return (
    <View style={styles.visualWrap}>
      <View style={[styles.orbitRing, styles.orbitRingOuter]} />
      <View style={[styles.orbitRing, styles.orbitRingInner]} />
      <View style={[styles.heroCircle, { backgroundColor: Colors.primary }]}>
        <MaterialIcons name="restaurant-menu" size={72} color="#FFFFFF" />
      </View>
      <View style={[styles.floatingChip, styles.chipTopLeft]}>
        <MaterialIcons name="local-cafe" size={18} color={Colors.primary} />
        <Text style={styles.chipText}>Coffee</Text>
      </View>
      <View style={[styles.floatingChip, styles.chipTopRight]}>
        <MaterialIcons name="emoji-food-beverage" size={18} color={Colors.primary} />
        <Text style={styles.chipText}>Trà sữa</Text>
      </View>
      <View style={[styles.floatingChip, styles.chipBottom]}>
        <MaterialIcons name="bakery-dining" size={18} color={Colors.primary} />
        <Text style={styles.chipText}>Đồ ăn</Text>
      </View>
    </View>
  );
}

function SlideTwoVisual() {
  return (
    <View style={styles.visualWrap}>
      <View style={[styles.mockCard, styles.mockCardBack]}>
        <View style={styles.mockThumb} />
        <View style={styles.mockLines}>
          <View style={[styles.mockLine, { width: '70%' }]} />
          <View style={[styles.mockLine, { width: '40%' }]} />
        </View>
      </View>
      <View style={[styles.mockCard, styles.mockCardMid]}>
        <View style={[styles.mockThumb, { backgroundColor: Colors.accent }]} />
        <View style={styles.mockLines}>
          <View style={[styles.mockLine, { width: '65%' }]} />
          <View style={[styles.mockLine, { width: '35%' }]} />
        </View>
        <View style={styles.mockQty}>
          <View style={styles.mockQtyBtn}>
            <MaterialIcons name="remove" size={16} color={Colors.primary} />
          </View>
          <Text style={styles.mockQtyNum}>2</Text>
          <View style={styles.mockQtyBtn}>
            <MaterialIcons name="add" size={16} color={Colors.primary} />
          </View>
        </View>
      </View>
      <View style={[styles.mockCard, styles.mockCardFront]}>
        <View style={[styles.mockThumb, { backgroundColor: Colors.secondary }]} />
        <View style={styles.mockContent}>
          <Text style={styles.mockName}>Latte</Text>
          <Text style={styles.mockPrice}>35.000đ</Text>
        </View>
        <View style={styles.mockAdd}>
          <MaterialIcons name="add" size={22} color="#FFFFFF" />
        </View>
      </View>
    </View>
  );
}

function SlideThreeVisual() {
  return (
    <View style={styles.visualWrap}>
      <View style={styles.receipt}>
        <View style={styles.receiptHeader}>
          <MaterialIcons name="store" size={28} color={Colors.primary} />
          <Text style={styles.receiptStore}>Quán Cà Phê</Text>
          <Text style={styles.receiptDate}>Hôm nay · 14:30</Text>
        </View>
        <View style={styles.receiptDivider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptItem}>Latte x2</Text>
          <Text style={styles.receiptAmount}>70.000</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptItem}>Americano x1</Text>
          <Text style={styles.receiptAmount}>30.000</Text>
        </View>
        <View style={styles.receiptDivider} />
        <View style={styles.receiptTotalRow}>
          <Text style={styles.receiptTotalLabel}>TỔNG CỘNG</Text>
          <Text style={styles.receiptTotal}>100.000đ</Text>
        </View>
        <Text style={styles.receiptFooter}>Cảm ơn quý khách!</Text>
      </View>
      <View style={styles.receiptBadge}>
        <MaterialIcons name="offline-bolt" size={20} color="#FFFFFF" />
        <Text style={styles.receiptBadgeText}>100% Offline</Text>
      </View>
    </View>
  );
}

export const ONBOARDING_SLIDES: OnboardingSlideData[] = [
  {
    id: '1',
    title: 'Thực đơn gọn gàng',
    subtitle: 'Tổ chức món theo danh mục Coffee, Trà sữa, Đồ ăn... Dễ tìm, dễ chọn trong giây lát.',
    accent: Colors.primary,
    accentLight: '#F0E6DC',
    renderVisual: SlideOneVisual,
  },
  {
    id: '2',
    title: 'Chọn món siêu nhanh',
    subtitle: 'Chạm để thêm món, điều chỉnh số lượng ngay trên thẻ. Thiết kế cho nhân viên bận rộn.',
    accent: Colors.secondary,
    accentLight: '#F5EDE4',
    renderVisual: SlideTwoVisual,
  },
  {
    id: '3',
    title: 'Hóa đơn rõ ràng',
    subtitle: 'Tự động tính tiền, xem hóa đơn ngay. Không cần mạng, không cần đăng nhập.',
    accent: '#5D4037',
    accentLight: '#EDE0D4',
    renderVisual: SlideThreeVisual,
  },
];

export function OnboardingSlideContent({ slide }: { slide: OnboardingSlideData }) {
  return (
    <View style={[styles.slide, { width: SLIDE_WIDTH }]}>
      <View style={[styles.slideBg, { backgroundColor: slide.accentLight }]}>
        {slide.renderVisual()}
      </View>
      <View style={styles.textBlock}>
        <View style={[styles.titleBar, { backgroundColor: slide.accent }]} />
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
  },
  slideBg: {
    flex: 1,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    borderRadius: BorderRadius + 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  visualWrap: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitRing: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 2,
    borderColor: 'rgba(111, 78, 55, 0.12)',
  },
  orbitRingOuter: {
    width: 260,
    height: 260,
  },
  orbitRingInner: {
    width: 200,
    height: 200,
    borderStyle: 'dashed',
  },
  heroCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  floatingChip: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  chipTopLeft: {
    top: '18%',
    left: '8%',
  },
  chipTopRight: {
    top: '22%',
    right: '6%',
  },
  chipBottom: {
    bottom: '20%',
  },
  chipText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.text,
  },
  mockCard: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.md,
    gap: Spacing.md,
    width: width * 0.72,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  mockCardBack: {
    transform: [{ rotate: '-8deg' }, { translateY: -30 }],
    opacity: 0.45,
  },
  mockCardMid: {
    transform: [{ rotate: '4deg' }, { translateY: 10 }],
    opacity: 0.75,
    zIndex: 1,
  },
  mockCardFront: {
    transform: [{ translateY: 50 }],
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  mockThumb: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius - 4,
    backgroundColor: Colors.background,
  },
  mockLines: {
    flex: 1,
    gap: 8,
  },
  mockLine: {
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.border,
  },
  mockContent: {
    flex: 1,
  },
  mockName: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.text,
  },
  mockPrice: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 2,
  },
  mockQty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  mockQtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  mockQtyNum: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.text,
  },
  mockAdd: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius - 4,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  receipt: {
    width: width * 0.68,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  receiptHeader: {
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  receiptStore: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  receiptDate: {
    fontSize: FontSize.sm,
    color: Colors.textLight,
    marginTop: 2,
  },
  receiptDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  receiptItem: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: '500',
  },
  receiptAmount: {
    fontSize: FontSize.md,
    color: Colors.textLight,
  },
  receiptTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptTotalLabel: {
    fontSize: FontSize.md,
    fontWeight: '800',
    color: Colors.text,
  },
  receiptTotal: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.primary,
  },
  receiptFooter: {
    textAlign: 'center',
    fontSize: FontSize.sm,
    color: Colors.textLight,
    marginTop: Spacing.md,
    fontStyle: 'italic',
  },
  receiptBadge: {
    position: 'absolute',
    bottom: '16%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.success,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius,
  },
  receiptBadgeText: {
    color: '#FFFFFF',
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  textBlock: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  titleBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textLight,
    lineHeight: 24,
  },
});
