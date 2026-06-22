import React from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";

export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <View style={s.container}>
      <ActivityIndicator size="large" color="#003B6F" />
      <Text style={s.text}>{message}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f0f4f8" },
  text: { marginTop: 12, color: "#666", fontSize: 14 },
});
