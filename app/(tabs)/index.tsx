// app/(tabs)/index.tsx
import { Link } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';

export default function Dashboard() {
  return (
    <View style={tw`flex-1 justify-center items-center p-6`}>
      <View style={tw`bg-white rounded-3xl p-8 w-full max-w-md shadow-lg`}>
        <Text style={tw`text-2xl font-bold text-center mb-8`}>Welcome!</Text>

        <Link href="/(tabs)/results" asChild>
          <TouchableOpacity
            style={tw`bg-white border border-gray-200 rounded-2xl p-6 mb-4 flex-row items-center shadow-sm`}>
            <View style={tw`bg-blue-100 rounded-full p-3 mr-4`}>
              <Text style={tw`text-2xl`}>Chart</Text>
            </View>
            <Text style={tw`text-lg font-medium`}>My Results</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(tabs)/upload" asChild>
          <TouchableOpacity
            style={tw`bg-white border border-gray-200 rounded-2xl p-6 flex-row items-center shadow-sm`}>
            <View style={tw`bg-blue-100 rounded-full p-3 mr-4`}>
              <Text style={tw`text-2xl`}>Upload</Text>
            </View>
            <Text style={tw`text-lg font-medium`}>Upload Result</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}