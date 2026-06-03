import { View } from 'react-native';

export default function Card({ children, className = '' }) {
  return (
    <View
      className={`bg-card rounded-2xl p-4 ${className}`}
      style={{
        // Sombra cross-platform: className para todo lo demás, style solo para sombras
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
      }}
    >
      {children}
    </View>
  );
}
