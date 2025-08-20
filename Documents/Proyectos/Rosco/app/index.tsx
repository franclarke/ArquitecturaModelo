import { FontAwesome } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Appearance, StyleSheet, Switch, View } from 'react-native';
import { Button } from '../src/components/ui/Button';
import { Screen } from '../src/components/ui/Screen';
import { Text } from '../src/components/ui/Text';
import { useTheme } from '../src/hooks/useTheme';

export default function HomeScreen() {
  const { isDark, colors } = useTheme();

  const toggleTheme = () => {
    Appearance.setColorScheme(isDark ? 'light' : 'dark');
  };

  return (
    <Screen style={styles.container}>
      <Text variant="xxl" weight="bold" style={{ marginBottom: 20, color: colors.primary }}>
        Rosco Game
      </Text>

      <View style={styles.themeToggleContainer}>
        <FontAwesome name="sun-o" size={24} color={colors.text} />
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: colors.secondary, true: colors.primary }}
          thumbColor={colors.surface}
        />
        <FontAwesome name="moon-o" size={24} color={colors.text} />
      </View>

      <Link href="/solo" asChild>
        <Button title="Solo" onPress={() => {}} />
      </Link>
      <Link href="/presentador" asChild>
        <Button title="Presentador" variant="secondary" onPress={() => {}} />
      </Link>
      <Link href="/online" asChild>
        <Button title="Online" variant="outline" onPress={() => {}} />
      </Link>
      <Link href="/perfil" asChild>
        <Button title="Perfil" onPress={() => {}} />
      </Link>
      <Link href="/creador/ia" asChild>
        <Button title="Creador IA" variant="secondary" onPress={() => {}} />
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  themeToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
});
