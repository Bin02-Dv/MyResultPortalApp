import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import tw from 'twrnc';

type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // TODO: real auth
    navigation.replace('Dashboard');
  };

  return (
    <View style={tw`flex-1 justify-center items-center p-6`}>
      <View style={tw`bg-white rounded-3xl p-8 w-full max-w-md shadow-lg`}>
        <Text style={tw`text-3xl font-bold text-center text-blue-600 mb-6`}>
          My Result Portal
        </Text>

        <TextInput
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          style={tw`border border-gray-300 rounded-lg px-4 py-3 mb-4`}
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={tw`border border-gray-300 rounded-lg px-4 py-3 mb-2`}
        />
        <TouchableOpacity>
          <Text style={tw`text-sm text-blue-600 text-right mb-6`}>
            Forgot password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLogin}
          style={tw`bg-blue-600 rounded-full py-4`}>
          <Text style={tw`text-white text-center font-semibold text-lg`}>
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}