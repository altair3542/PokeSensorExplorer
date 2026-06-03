import { View, Text } from 'react-native';

export default function Header({ title, subtitle, rightComponent }) {
  return (
    <View className="bg-card px-4 pt-3 pb-4 border-b border-accent">
      <View className="flex-row items-center justify-between">
        {/* Título y subtítulo */}
        <View className="flex-1 mr-3">
          <Text
            className="text-primary-500 text-2xl font-bold"
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text className="text-gray-400 text-sm mt-0.5" numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {/* Elemento derecho — botón, avatar, etc. */}
        {rightComponent ? <View>{rightComponent}</View> : null}
      </View>
    </View>
  );
}
