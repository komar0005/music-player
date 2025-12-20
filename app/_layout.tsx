import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "react-native";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Lilex-Medium": require("../assets/fonts/Lilex-Medium.ttf"),
  });
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }
  return (
    <>
      <Stack />
      <StatusBar barStyle={"light-content"} />
    </>
  );
}
