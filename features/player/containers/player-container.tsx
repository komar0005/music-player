import { View } from "react-native";
import React from "react";
import PlayerHeader from "../components/player-header";
import { colors } from "@/core/ui/theme/palette";
import TrackInfo from "../components/track-info";
import { WaveformProgressBar } from "@/core/ui/progress-bar/wave-form-progress-bar";
import PlayerControl from "../components/player-control";

const PlayerContainer = () => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingLeft: 16,
        paddingRight: 16,
        gap: 36,
      }}
    >
      <PlayerHeader />
      <TrackInfo />
      <WaveformProgressBar
        progress={0.4}
        duration={200}
        onSeek={(pos) => console.log("Seek to:", pos)}
        height={120}
        barWidth={3}
        barGap={4}
        activeColor={colors.primary}
        inactiveColor={colors.text}
        numberOfBars={60}
        waveformData={[
          0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5, 0.3, 0.7,
          0.4, 0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5, 0.3,
          0.7, 0.4, 0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5,
          0.3, 0.7, 0.4, 0.2, 0.5, 0.3, 0.7, 0.4, 0.2, 0.5, 0.3, 0.2, 0.4,
        ]}
      />
      <PlayerControl iconColor={colors.primary} />
    </View>
  );
};

export default PlayerContainer;
