import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';

interface ScreenProps extends ViewProps {
  children: React.ReactNode;
}

export function Screen({ children, style, ...otherProps }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const backgroundColor = colors.background;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom, backgroundColor },
        style,
      ]}
      {...otherProps}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
