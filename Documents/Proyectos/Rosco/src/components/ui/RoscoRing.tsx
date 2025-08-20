import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface RoscoRingProps extends ViewProps {
  children?: React.ReactNode;
}

export function RoscoRing({ children, style, ...otherProps }: RoscoRingProps) {
  const { colors } = useTheme();
  const borderColor = colors.primary; // Using primary color for the ring border

  return (
    <View
      style={[
        styles.ring,
        { borderColor },
        style,
      ]}
      {...otherProps}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
