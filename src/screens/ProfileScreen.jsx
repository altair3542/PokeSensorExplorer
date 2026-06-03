import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card  from '../components/Card';
import Badge from '../components/Badge';

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <Header title="Perfil" subtitle="Tu perfil de entrenador" />
      <View className="flex-1 px-4 pt-6">
        {/* Avatar placeholder */}
        <View className="items-center mb-6">
          <View className="w-24 h-24 rounded-full bg-accent border-4 border-primary-500 items-center justify-center mb-3">
            <Text className="text-4xl">👤</Text>
          </View>
          <Text className="text-white font-bold text-xl">Entrenador</Text>
          <Text className="text-gray-400 text-sm">Nivel 1</Text>
        </View>

        {/* Funciones próximas sesiones */}
        <Text className="text-white font-semibold text-base mb-3">Próximas funciones</Text>

        <Card className="mb-3">
          <View className="flex-row items-center gap-3">
            <Text className="text-2xl">📷</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Foto de perfil</Text>
              <Text className="text-gray-400 text-xs">Cámara del dispositivo</Text>
            </View>
            <Badge label="S06" variant="green" />
          </View>
        </Card>

        <Card className="mb-3">
          <View className="flex-row items-center gap-3">
            <Text className="text-2xl">🔔</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Notificación diaria</Text>
              <Text className="text-gray-400 text-xs">Recordatorio de entrenamiento</Text>
            </View>
            <Badge label="S05" variant="purple" />
          </View>
        </Card>

        <Card className="mb-3">
          <View className="flex-row items-center gap-3">
            <Text className="text-2xl">📊</Text>
            <View className="flex-1">
              <Text className="text-white font-semibold">Estadísticas</Text>
              <Text className="text-gray-400 text-xs">Tipos más capturados</Text>
            </View>
            <Badge label="S07" variant="gold" />
          </View>
        </Card>
      </View>
    </SafeAreaView>
  );
}
