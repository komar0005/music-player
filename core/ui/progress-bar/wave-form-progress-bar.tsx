import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  LayoutChangeEvent,
} from "react-native";

interface WaveformProgressBarProps {
  progress: number; // 0 to 1
  duration: number; // in seconds
  waveformData?: number[]; // array of amplitudes 0-1
  onSeek?: (position: number) => void;
  height?: number;
  barWidth?: number;
  barGap?: number;
  activeColor?: string;
  inactiveColor?: string;
  numberOfBars?: number;
  timeTextColor?: string;
  timeTextSize?: number;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const WaveformProgressBar: React.FC<WaveformProgressBarProps> = ({
  progress = 0,
  duration = 0,
  waveformData,
  onSeek,
  height = 60,
  barWidth = 3,
  barGap = 2,
  activeColor = "#1DB954",
  inactiveColor = "#4A4A4A",
  numberOfBars = 50,
  timeTextColor = "#FFFFFF",
  timeTextSize = 12,
}) => {
  const [containerWidth, setContainerWidth] = React.useState(0);
  const animatedProgress = React.useRef(new Animated.Value(progress)).current;

  // Calculate current time
  const currentTime = progress * duration;

  // Generate waveform data
  const waveform = React.useMemo(() => {
    if (waveformData && waveformData.length > 0) {
      return waveformData;
    }

    return Array.from({ length: numberOfBars }, (_, i) => {
      const position = i / numberOfBars;
      const base = Math.sin(position * Math.PI * 4) * 0.5 + 0.5;
      const random = Math.random() * 0.3;
      const value = Math.max(0.15, Math.min(1, base + random));
      return value;
    });
  }, [waveformData, numberOfBars]);

  // Animate progress smoothly
  React.useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: progress,
      duration: 100,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  const handlePress = (event: any) => {
    if (!onSeek || !containerWidth) return;

    const { locationX } = event.nativeEvent;
    const seekProgress = Math.max(0, Math.min(1, locationX / containerWidth));
    const seekPosition = seekProgress * duration;
    onSeek(seekPosition);
  };

  return (
    <View style={styles.wrapper}>
      {/* Time indicators */}
      <View style={styles.timeContainer}>
        <Text
          style={[
            styles.timeText,
            { color: timeTextColor, fontSize: timeTextSize },
          ]}
        >
          {formatTime(currentTime)}
        </Text>
        <Text
          style={[
            styles.timeText,
            { color: timeTextColor, fontSize: timeTextSize },
          ]}
        >
          {formatTime(duration)}
        </Text>
      </View>

      {/* Waveform */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        style={[styles.container, { height }]}
        onLayout={handleLayout}
      >
        <View style={styles.waveformContainer}>
          {waveform.map((amplitude, index) => {
            const barHeight = amplitude * height;
            const barPositionRatio = index / waveform.length;

            return (
              <View
                key={`bar-${index}`}
                style={[
                  styles.barWrapper,
                  {
                    width: barWidth,
                    height: barHeight,
                    marginRight: index < waveform.length - 1 ? barGap : 0,
                  },
                ]}
              >
                {/* Inactive bar (always visible) */}
                <View
                  style={[
                    styles.bar,
                    {
                      backgroundColor: inactiveColor,
                    },
                  ]}
                />

                {/* Active bar (overlay, fades in as progress passes) */}
                <Animated.View
                  style={[
                    styles.activeBar,
                    {
                      backgroundColor: activeColor,
                      opacity: animatedProgress.interpolate({
                        inputRange: [
                          Math.max(0, barPositionRatio - 0.02),
                          barPositionRatio,
                        ],
                        outputRange: [0, 1],
                        extrapolate: "clamp",
                      }),
                    },
                  ]}
                />
              </View>
            );
          })}
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  timeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingHorizontal: 2,
  },
  timeText: {
    fontWeight: "500",
  },
  container: {
    width: "100%",
    justifyContent: "center",
    position: "relative",
  },
  waveformContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
  },
  barWrapper: {
    position: "relative",
    borderRadius: 1.5,
    overflow: "hidden",
  },
  bar: {
    width: "100%",
    height: "100%",
    borderRadius: 1.5,
  },
  activeBar: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    borderRadius: 1.5,
  },
});
