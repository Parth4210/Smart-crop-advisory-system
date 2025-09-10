import { Stack } from "expo-router";
import { Text } from 'react-native';

export default function IndexScreen() {
  return (
    <Stack>
      {/* This changes the header title */}
      <Stack.Screen
      name = "index"
      options={{ title: "Home" }} />

      <Text>Hello</Text>
    </Stack>
  );
}
