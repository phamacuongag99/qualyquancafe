import { StyleSheet, Text, TextInput, View } from 'react-native';

import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import { formatVNDInput, parseVNDInput } from '@/utils/currency';

interface PriceInputProps {
  value: number;
  onChangeValue: (value: number) => void;
  label?: string;
}

export function PriceInput({ value, onChangeValue, label = 'Giá' }: PriceInputProps) {
  const displayValue = value > 0 ? formatVNDInput(value.toString()) : '';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={displayValue}
          onChangeText={(text) => onChangeValue(parseVNDInput(text))}
          keyboardType="numeric"
          placeholder="0"
          placeholderTextColor={Colors.textLight}
        />
        <Text style={styles.suffix}>đ</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: FontSize.xl,
    color: Colors.text,
    paddingVertical: Spacing.md,
    fontWeight: '600',
  },
  suffix: {
    fontSize: FontSize.lg,
    color: Colors.textLight,
    fontWeight: '600',
  },
});
