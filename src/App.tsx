// App.tsx
import { Slot } from 'expo-router';
import { View } from 'react-native';
import 'react-native-get-random-values';
import tw from 'twrnc';

export default function App() {
  return (
    <View style={tw`flex-1 bg-gray-100`}>
      <Slot />
    </View>
  );
}