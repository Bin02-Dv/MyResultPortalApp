// app/(tabs)/results.tsx
import { Link } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';
import ResultCard from '../../src/components/ResultCard';

const results = [
  { subject: 'Mathematics', grade: 'A', color: 'text-green-600' },
  { subject: 'Physics', grade: 'B+', color: 'text-yellow-600' },
  { subject: 'Chemistry', grade: 'A-', color: 'text-green-600' },
];

export default function ResultsScreen() {
  return (
    <View style={tw`flex-1 p-6`}>
      <View style={tw`bg-white rounded-3xl p-8 w-full shadow-lg`}>
        <Text style={tw`text-2xl font-bold text-center mb-6`}>My Results</Text>

        {results.map((r, i) => (
          <ResultCard key={i} {...r} />
        ))}

        <TouchableOpacity
          onPress={() => alert('PDF Downloaded!')}
          style={tw`bg-blue-600 rounded-full py-4 mt-4`}>
          <Text style={tw`text-white text-center font-semibold text-lg`}>
            Download PDF
          </Text>
        </TouchableOpacity>

        <Link href="/(tabs)" asChild>
          <TouchableOpacity style={tw`mt-4`}>
            <Text style={tw`text-center text-blue-600`}>Back</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}