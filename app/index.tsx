import BackgroundGlow from "@/core/ui/float-color/background-glow";
import { colors } from "@/core/ui/theme/palette";
import PlayerContainer from "@/modules/player/containers/player-container";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function Index() {
  return (
    <View style={{ position: "relative", flex: 1 }}>
      <Stack.Screen
        options={{
          title: "",
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.background,
          },
          header: () => (
            <View
              style={{
                backgroundColor: colors.background,
                height: 50,
              }}
            ></View>
          ),
        }}
      />
      <BackgroundGlow />
      <PlayerContainer />
    </View>
  );
}
