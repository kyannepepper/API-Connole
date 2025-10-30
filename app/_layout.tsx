// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="all_quotes" options={{ title: 'All Quotes' }} />
      <Stack.Screen name="random_quote" options={{ title: 'Random Quote' }} />
      <Stack.Screen name="author_details" options={{ title: 'Author Details' }} />
    </Stack>
  );
}
