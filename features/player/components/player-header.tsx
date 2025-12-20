import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { playerHeaderStyles } from "../styles/header.styles";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { colors } from "@/core/ui/theme/palette";
import { useRouter } from "expo-router";

const PlayerHeader = () => {
  const { push } = useRouter();
  return (
    <View style={playerHeaderStyles.container}>
      <TouchableOpacity>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>
      <Text style={playerHeaderStyles.title}>Now Playing</Text>
      <TouchableOpacity onPress={() => push("/queue-list/queue-list")}>
        <AntDesign name="menu-unfold" size={24} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
};

export default PlayerHeader;
