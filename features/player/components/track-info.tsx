import {
  View,
  Text,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from "react-native";
import { Image } from "expo-image";
import React from "react";
import { colors } from "@/core/ui/theme/palette";
import { MaterialIcons } from "@expo/vector-icons";

const Placeholder = require("@/assets/images/The_Weeknd_-_After_Hours.png");

const TrackInfo = () => {
  return (
    <View>
      <View
        style={{
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        <View
          style={{ position: "relative", width: "100%", alignItems: "center" }}
        >
          <View
            style={{
              backgroundColor: "#1a1a1a",
              width: "100%",
              minHeight: 150,
              borderRadius: 24,
              paddingTop: 100,
              paddingHorizontal: 20,
              paddingBottom: 20,
              marginTop: 270,
              shadowColor: "#000000",
              shadowOffset: {
                width: 0,
                height: 3,
              },
              shadowOpacity: 0.17,
              shadowRadius: 3.05,
              elevation: 4,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={styles.title}>Save Your Tears</Text>
              <TouchableOpacity>
                <MaterialIcons
                  name="info-outline"
                  size={24}
                  color={colors.text}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.subtitle}>The Weeknd</Text>
          </View>

          <View
            style={{
              position: "absolute",
              top: 0,
              backgroundColor: colors.primary,
              borderRadius: 24,
              overflow: "hidden",
              width: "85%",
            }}
          >
            <Image
              source={Placeholder}
              style={{
                width: "100%",
                height: 350,
                aspectRatio: 1,
              }}
              contentFit="cover"
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    color: colors.text_secondary,
    fontSize: 14,
    marginTop: 12,
  },
});

export default TrackInfo;
