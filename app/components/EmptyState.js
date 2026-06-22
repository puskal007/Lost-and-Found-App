import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function EmptyState({ icon = "??", title = "Nothing here", subtitle = "", actionLabel, onAction }) {
  return (
    <View style={s.container}>
      <Text style={s.icon}>{icon}</Text>
      <Text style={s.title}>{title}</Text>
      {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
      {actionLabel && onAction ? (
        <TouchableOpacity style={s.btn} onPress={onAction}>
          <Text style={s.btnText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 40, paddingTop: 60 },
  icon: { fontSize: 52, marginBottom: 14 },
  title: { fontSize: 18, fontWeight: "bold", color: "#333", textAlign: "center", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#888", textAlign: "center", lineHeight: 20, marginBottom: 20 },
  btn: { backgroundColor: "#003B6F", borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
