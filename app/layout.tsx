import { Stack } from 'expo-router'; // Or 'native-stack' depending on your exact setup

export default function Layout() {
  return (
    <Stack>
      {/* This automatically looks for app/index.tsx as the initial route */}
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="orders" options={{ title: 'My Orders' }} />
    </Stack>
  );
}