import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

const variants = {
  primary: {
    container: 'bg-primary-600',
    text: 'text-white',
  },
  secondary: {
    container: 'bg-transparent border-2 border-primary-500',
    text: 'text-primary-400',
  },
  ghost: {
    container: 'bg-transparent border border-gray-600',
    text: 'text-gray-300',
  },
};

export default function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  size = 'md',
  className = '',
}) {
  const style = variants[variant] || variants.primary;
  const sizeClasses = size === 'sm' ? 'py-2 px-4' : 'py-3 px-6';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      className={`
        rounded-xl items-center justify-center
        ${sizeClasses}
        ${style.container}
        ${(disabled || loading) ? 'opacity-50' : ''}
        ${className}
      `}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#ffffff' : '#f43f5e'}
          size="small"
        />
      ) : (
        <Text className={`font-bold text-base ${style.text}`}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}
