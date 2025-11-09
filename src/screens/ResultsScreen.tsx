import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';
import ResultCard from '../components/ResultCard';

type Props = NativeStackScreenProps<any, 'Results'>;

const results = [
  { subject: 'Mathematics', grade: 'A', color: 'text-green-600' },
  { subject: 'Physics', grade: 'B+', color: 'text-yellow-600' },
  { subject: 'Chemistry', grade: 'A-', color: 'text-green-600' },
];

export default function ResultsScreen({ navigation }: Props) {
  const downloadPDF = () => alert('PDF Downloaded!');

  return (
    <View style={tw`flex-1 p-6`}>
      <View style={tw`bg-white rounded-3xl p-8 w-full shadow-lg`}>
        <Text style={tw`text-2xl font-bold text-center mb-6`}>My Results</Text>

        {results.map((r, i) => (
          <ResultCard key={i} {...r} />
        ))}

        <TouchableOpacity
          onPress={downloadPDF}
          style={tw`bg-blue-600 rounded-full py-4 mt-4`}>
          <Text style={tw`text-white text-center font-semibold text-lg`}>
            Download PDF
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={tw`mt-4`}>
          <Text style={tw`text-center text-blue-600`}>Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}