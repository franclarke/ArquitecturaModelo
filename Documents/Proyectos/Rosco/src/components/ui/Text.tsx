import { Text as DefaultText, TextProps as DefaultTextProps, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

type TextVariant = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
type TextWeight = 'light' | 'normal' | 'bold';

interface TextProps extends DefaultTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
}

export function Text(props: TextProps) {
  const { style, variant = 'md', weight = 'normal', ...otherProps } = props;
  const { colors, typography } = useTheme();

  const textStyle = StyleSheet.flatten([
    {
      color: colors.text,
      fontFamily: typography.fontFamily.base,
      fontSize: typography.fontSize[variant],
      fontWeight: typography.fontWeight[weight],
    },
    style,
  ]);

  return <DefaultText style={textStyle} {...otherProps} />;
}
