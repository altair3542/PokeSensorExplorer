// src/components/SearchBar.jsx
import { View, TextInput, TouchableOpacity, Text } from 'react-native';

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar...',
  className = '',
}) {
  return (
    <View
      className={`flex-row items-center bg-card rounded-xl px-3 border border-accent ${className}`}
    >
      {/* Ícono de lupa */}
      <Text className="text-gray-500 text-base mr-2">🔍</Text>

      {/* Input */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#6b7280"
        className="flex-1 text-white py-3 text-sm"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="never"
        returnKeyType="search"
      />

      {/* Botón limpiar — solo visible cuando hay texto */}
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          activeOpacity={0.7}
          className="p-1"
        >
          <Text className="text-gray-400 text-base">✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
