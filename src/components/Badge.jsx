import { View, Text } from 'react-native';

const variants = {
  primary: { bg: 'bg-primary-500', text: 'text-white' },
  red:     { bg: 'bg-red-600',     text: 'text-white' },
  blue:    { bg: 'bg-blue-600',    text: 'text-white' },
  green:   { bg: 'bg-green-600',   text: 'text-white' },
  yellow:  { bg: 'bg-yellow-500',  text: 'text-gray-900' },
  purple:  { bg: 'bg-purple-600',  text: 'text-white' },
  gold:    { bg: 'bg-yellow-400',  text: 'text-gray-900' },
  gray:    { bg: 'bg-gray-600',    text: 'text-white' },
};

export default function Badge({ label, variant = 'primary', className = '' }) {
  const style = variants[variant] || variants.primary;

  return (
    <View className={`rounded-full px-3 py-1 ${style.bg} ${className}`}>
      <Text className={`text-xs font-bold ${style.text}`}>{label}</Text>
    </View>
  );
}
