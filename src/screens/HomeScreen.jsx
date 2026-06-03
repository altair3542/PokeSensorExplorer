import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card   from '../components/Card';
import Badge  from '../components/Badge';
import Button from '../components/Button';
import Header from '../components/Header';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <Header title="PokéSensor Explorer" subtitle="¡Atrapa a todos!" />

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        {/* Bienvenida */}
        <View className="mt-6 mb-6">
          <Text className="text-white text-2xl font-bold">
            Bienvenido, Entrenador 👋
          </Text>
          <Text className="text-gray-400 text-sm mt-1">
            Tu aventura Pokémon comienza aquí
          </Text>
        </View>

        {/* Stats */}
        <View className="flex-row gap-3 mb-6">
          <Card className="flex-1 items-center py-5">
            <Text className="text-3xl font-bold text-primary-500">0</Text>
            <Text className="text-gray-400 text-xs mt-1">Capturados</Text>
          </Card>
          <Card className="flex-1 items-center py-5">
            <Text className="text-3xl font-bold text-gold">0</Text>
            <Text className="text-gray-400 text-xs mt-1">Raros</Text>
          </Card>
          <Card className="flex-1 items-center py-5">
            <Text className="text-3xl font-bold text-blue-400">0</Text>
            <Text className="text-gray-400 text-xs mt-1">Regiones</Text>
          </Card>
        </View>

        {/* Accesos rápidos */}
        <Text className="text-white text-lg font-semibold mb-3">Explorar</Text>

        <Card className="mb-3">
          <View className="flex-row items-center gap-4">
            <Text className="text-4xl">📖</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Pokédex</Text>
              <Text className="text-gray-400 text-xs">Explora los 1000+ Pokémon</Text>
            </View>
            <Badge label="S02" variant="primary" />
          </View>
        </Card>

        <Card className="mb-3">
          <View className="flex-row items-center gap-4">
            <Text className="text-4xl">🔭</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Explorador</Text>
              <Text className="text-gray-400 text-xs">Rick & Morty Universe</Text>
            </View>
            <Badge label="S03" variant="blue" />
          </View>
        </Card>

        <Card className="mb-3">
          <View className="flex-row items-center gap-4">
            <Text className="text-4xl">🗺️</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Mapa de capturas</Text>
              <Text className="text-gray-400 text-xs">GPS de tus Pokémon</Text>
            </View>
            <Badge label="S06" variant="green" />
          </View>
        </Card>

        <Button
          label="¡Ir a la Pokédex!"
          onPress={() => navigation.navigate('Pokédex')}
          className="mt-4 mb-8"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
