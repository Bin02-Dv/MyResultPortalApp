import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';

type Props = NativeStackScreenProps<any, 'Upload'>;

export default function UploadScreen({ navigation }: Props) {
  const [studentId, setStudentId] = useState('');
  const [subject, setSubject] = useState('');
  const [grade, setGrade] = useState('');

  const handleUpload = () => {
    alert(`Result uploaded for ${studentId}`);
    setStudentId('');
    setSubject('');
    setGrade('');
    navigation.goBack();
  };

  return (
    <View style={tw`flex-1 p-6`}>
      <View style={tw`bg-white rounded-3xl p-8 w-full shadow-lg`}>
        <Text style={tw`text-2xl font-bold text-center mb-6`}>Upload Result</Text>

        <TextInput
          placeholder="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          style={tw`border border-gray-300 rounded-lg px-4 py-3 mb-4`}
        />
        <TextInput
          placeholder="Subject"
          value={subject}
          onChangeText={setSubject}
          style={tw`border border-gray-300 rounded-lg px-4 py-3 mb-4`}
        />
        <TextInput
          placeholder="Grade"
          value={grade}
          onChangeText={setGrade}
          style={tw`border border-gray-300 rounded-lg px-4 py-3 mb-6`}
        />

        <TouchableOpacity
          onPress={handleUpload}
          style={tw`bg-blue-600 rounded-full py-4`}>
          <Text style={tw`text-white text-center font-semibold text-lg`}>
            Upload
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