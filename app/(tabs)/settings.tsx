import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { resetOnboarding } from '@/services/onboarding';
import type { Settings } from '@/types';
import { formatVNDCurrency } from '@/utils/currency';

function SectionCard({
  icon,
  title,
  children,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardIcon}>
          <MaterialIcons name={icon} size={20} color={Colors.primary} />
        </View>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  multiline?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.textArea]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textLight}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
    </View>
  );
}

function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { settings, categories, products, salesStats, isLoading, updateSettings } = useApp();
  const [form, setForm] = useState<Settings>(settings);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const updateField = (key: keyof Settings, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const trimForm = (): Settings => ({
    storeName: form.storeName.trim(),
    ownerName: form.ownerName.trim(),
    storeAddress: form.storeAddress.trim(),
    phoneNumber: form.phoneNumber.trim(),
    email: form.email.trim(),
    taxCode: form.taxCode.trim(),
    openingHours: form.openingHours.trim(),
    receiptHeader: form.receiptHeader.trim(),
    receiptFooter: form.receiptFooter.trim(),
  });

  const handleSave = () => {
    const data = trimForm();
    if (!data.storeName) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên cửa hàng');
      return;
    }
    updateSettings(data);
    Alert.alert('Đã lưu', 'Cài đặt đã được lưu thành công.');
  };

  const handleReplayOnboarding = () => {
    Alert.alert('Xem lại hướng dẫn', 'Bạn có muốn xem lại màn hình giới thiệu?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xem lại',
        onPress: async () => {
          await resetOnboarding();
          router.replace('/onboarding');
        },
      },
    ]);
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Cài đặt</Text>

        <SectionCard icon="store" title="Thông tin cửa hàng">
          <Field
            label="Tên cửa hàng *"
            value={form.storeName}
            onChangeText={(v) => updateField('storeName', v)}
            placeholder="Tên quán cà phê"
          />
          <Field
            label="Chủ quán"
            value={form.ownerName}
            onChangeText={(v) => updateField('ownerName', v)}
            placeholder="Tên chủ cửa hàng"
          />
          <Field
            label="Địa chỉ"
            value={form.storeAddress}
            onChangeText={(v) => updateField('storeAddress', v)}
            placeholder="Số nhà, đường, quận..."
          />
          <Field
            label="Số điện thoại"
            value={form.phoneNumber}
            onChangeText={(v) => updateField('phoneNumber', v)}
            placeholder="0901 234 567"
            keyboardType="phone-pad"
          />
          <Field
            label="Email"
            value={form.email}
            onChangeText={(v) => updateField('email', v)}
            placeholder="quancafe@email.com"
            keyboardType="email-address"
          />
          <Field
            label="Mã số thuế"
            value={form.taxCode}
            onChangeText={(v) => updateField('taxCode', v)}
            placeholder="0123456789"
          />
          <Field
            label="Giờ mở cửa"
            value={form.openingHours}
            onChangeText={(v) => updateField('openingHours', v)}
            placeholder="VD: 7:00 - 22:00"
          />
        </SectionCard>

        <SectionCard icon="receipt-long" title="Hóa đơn">
          <Field
            label="Lời chào đầu hóa đơn"
            value={form.receiptHeader}
            onChangeText={(v) => updateField('receiptHeader', v)}
            placeholder="VD: Chào mừng quý khách!"
            multiline
          />
          <Field
            label="Chân hóa đơn"
            value={form.receiptFooter}
            onChangeText={(v) => updateField('receiptFooter', v)}
            placeholder="VD: Cảm ơn quý khách!"
            multiline
          />
        </SectionCard>

        <SectionCard icon="bar-chart" title="Thống kê bán hàng">
          <StatRow label="Số món đã bán" value={salesStats.totalItemsSold} />
          <StatRow label="Tổng tiền thu được" value={formatVNDCurrency(salesStats.totalRevenue)} />
          <Text style={styles.statNote}>
            Cập nhật khi bấm Xem hóa đơn từ tab Thực đơn.
          </Text>
        </SectionCard>

        <SectionCard icon="inventory-2" title="Dữ liệu thực đơn">
          <StatRow label="Danh mục" value={categories.length} />
          <StatRow label="Sản phẩm" value={products.length} />
          <Text style={styles.statNote}>
            Dữ liệu được lưu trên thiết bị, hoạt động hoàn toàn offline.
          </Text>
        </SectionCard>

        <SectionCard icon="info-outline" title="Ứng dụng">
          <StatRow label="Phiên bản" value={appVersion} />
          <TouchableOpacity style={styles.linkRow} onPress={handleReplayOnboarding}>
            <MaterialIcons name="slideshow" size={22} color={Colors.secondary} />
            <Text style={styles.linkText}>Xem lại hướng dẫn</Text>
            <MaterialIcons name="chevron-right" size={22} color={Colors.textLight} />
          </TouchableOpacity>
        </SectionCard>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.7}>
          <MaterialIcons name="save" size={22} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>Lưu cài đặt</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cardIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  field: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.text,
    minHeight: 48,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  statLabel: {
    fontSize: FontSize.md,
    color: Colors.textLight,
  },
  statValue: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
  },
  statNote: {
    fontSize: FontSize.sm,
    color: Colors.textLight,
    marginTop: Spacing.md,
    lineHeight: 20,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  linkText: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius,
    paddingVertical: Spacing.md,
    minHeight: 52,
    marginTop: Spacing.sm,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
});
