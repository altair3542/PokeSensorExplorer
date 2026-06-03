import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card  from '../components/Card';
import Badge from '../components/Badge';

export default function ExplorerScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <Header title="Explorador" subtitle="Rick & Morty Universe" />
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-6xl mb-4">🔭</Text>
        <Text className="text-white text-xl font-bold mb-2">Explorador</Text>
        <Text className="text-gray-400 text-sm text-center mb-6">
          Personajes de Rick & Morty con búsqueda y filtros avanzados.
        </Text>
        <Card className="w-full">
          <View className="flex-row items-center gap-3">
            <Text className="text-2xl">🗓️</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Próxima sesión</Text>
              <Text className="text-gray-400 text-xs">Rick & Morty API · Custom Hooks</Text>
            </View>
            <Badge label="S03" variant="blue" className="ml-auto" />
          </View>
        </Card>
      </View>
    </SafeAreaView>
  );
}
