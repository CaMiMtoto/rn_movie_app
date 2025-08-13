import { Stack } from "expo-router";
import "./global.css"; // Import global styles

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="movies/[id]"
        options={{ title: "Movie Details", headerShown: false }}
      />
   {/*    <Stack.Screen
        name="(tabs)/search"
        options={{ title: "Search", headerShown: false }}
      />
      <Stack.Screen
        name="(tabs)/profile"
        options={{ title: "Profile", headerShown: false }}
      />
      <Stack.Screen
        name="(tabs)/saved"
        options={{ title: "Saved Items", headerShown: false }}
      /> */}
    </Stack>
  );
}
