import { StyleSheet, View, TouchableOpacity, Animated } from "react-native";
import React, { FC, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

type PlayerControlProps = {
  onNext?: VoidFunction;
  onPrevious?: VoidFunction;
  onPlay?: VoidFunction;
  onChangeMode?: VoidFunction;
  onShuffleMode?: VoidFunction;
  isPlaying?: boolean;
  isShuffleOn?: boolean;
  repeatMode?: "off" | "all" | "one";
  iconColor?: string;
  iconSize?: number;
  playIconSize?: number;
  disabled?: boolean;
};

const PlayerControl: FC<PlayerControlProps> = ({
  onChangeMode,
  onNext,
  onPlay,
  onPrevious,
  onShuffleMode,
  isPlaying = false,
  isShuffleOn = false,
  repeatMode = "off",
  iconColor = "#FFFFFF",
  iconSize = 28,
  playIconSize = 48,
  disabled = false,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePlayPress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onPlay?.();
  };

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case "all":
        return "repeat";
      case "one":
        return "repeat-outline";
      default:
        return "repeat";
    }
  };

  const getRepeatColor = () => {
    return repeatMode !== "off" ? iconColor : `${iconColor}66`;
  };

  return (
    <View style={styles.container}>
      {/* Shuffle button */}
      <TouchableOpacity
        onPress={onShuffleMode}
        disabled={disabled}
        style={styles.iconButton}
        activeOpacity={0.7}
      >
        <Ionicons
          name="shuffle"
          size={iconSize - 4}
          color={isShuffleOn ? iconColor : `${iconColor}66`}
        />
      </TouchableOpacity>

      {/* Previous button */}
      <TouchableOpacity
        onPress={onPrevious}
        disabled={disabled}
        style={styles.iconButton}
        activeOpacity={0.7}
      >
        <Ionicons
          name="play-skip-back"
          size={iconSize}
          color={disabled ? `${iconColor}44` : iconColor}
        />
      </TouchableOpacity>

      {/* Play/Pause button */}
      <TouchableOpacity
        onPress={handlePlayPress}
        disabled={disabled}
        style={styles.playButton}
        activeOpacity={0.8}
      >
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <View
            style={[styles.playButtonCircle, { opacity: disabled ? 0.4 : 1 }]}
          >
            <Ionicons
              name={isPlaying ? "pause" : "play"}
              size={playIconSize - 8}
              color={iconColor}
              style={{ marginLeft: isPlaying ? 0 : 3 }}
            />
          </View>
        </Animated.View>
      </TouchableOpacity>

      {/* Next button */}
      <TouchableOpacity
        onPress={onNext}
        disabled={disabled}
        style={styles.iconButton}
        activeOpacity={0.7}
      >
        <Ionicons
          name="play-skip-forward"
          size={iconSize}
          color={disabled ? `${iconColor}44` : iconColor}
        />
      </TouchableOpacity>

      {/* Repeat button */}
      <TouchableOpacity
        onPress={onChangeMode}
        disabled={disabled}
        style={styles.iconButton}
        activeOpacity={0.7}
      >
        <Ionicons
          name={getRepeatIcon()}
          size={iconSize - 4}
          color={getRepeatColor()}
        />
        {repeatMode === "one" && (
          <View style={styles.repeatOneBadge}>
            <Ionicons name="ellipse" size={6} color={iconColor} />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PlayerControl;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    width: "100%",
  },
  iconButton: {
    padding: 8,
    position: "relative",
  },
  playButton: {
    padding: 0,
  },
  playButtonCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  repeatOneBadge: {
    position: "absolute",
    bottom: 6,
    right: 6,
  },
});
