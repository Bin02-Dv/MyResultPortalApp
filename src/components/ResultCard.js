// components/ResultCard.tsx
import { Text, View } from 'react-native';
import tw from 'twrnc';

type Props = {
  subject: string;
  grade: string;
  color?: string;
};

export default function ResultCard({ subject, grade, color = 'text-green-600' }: Props) {
  return (
    <View style={tw`flex-row justify-between items-center bg-gray-50 rounded-xl p-4 mb-3`}>
      <Text style={tw`text-lg font-medium`}>{subject}</Text>
      <Text style={tw`${color} text-lg font-bold`}>{grade}</Text>
    </View>
  );
}