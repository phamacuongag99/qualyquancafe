import { Colors } from '@/constants/theme';

type ColorKey = keyof typeof Colors;

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: ColorKey
) {
  const colorFromProps = props.light;

  if (colorFromProps) {
    return colorFromProps;
  }
  return Colors[colorName];
}
