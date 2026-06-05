import { View } from 'react-native';

export default function PokemonCardSkeleton() {
  return (
    <View
      className="flex-1 bg-card rounded-2xl overflow-hidden"
      style={{ elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } }}
    >
      {/* Área de imagen — rectángulo de fondo */}
      <View className="h-36 bg-accent/40" />

      {/* Bloque de texto — rectángulos que imitan el número, nombre y badge */}
      <View className="p-3">
        <View className="h-2.5 w-10 bg-accent/60 rounded-full mb-2" />
        <View className="h-4 w-24 bg-accent/60 rounded-full mb-3" />
        <View className="h-5 w-16 bg-accent/40 rounded-full" />
      </View>
    </View>
  );
}
