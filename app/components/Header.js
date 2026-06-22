import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

export default function Header({ title, subtitle, rightLabel, onRightPress, showBack, onBack }) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>
        {showBack ? (
          <TouchableOpacity onPress={onBack} style={s.backBtn}>
            <Text style={s.backText}>? Back</Text>
          </TouchableOpacity>
        ) : <View style={s.backBtn} />}

        <View style={s.center}>
          <Text style={s.title} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
        </View>

        {rightLabel ? (
          <TouchableOpacity onPress={onRightPress} style={s.rightBtn}>
            <Text style={s.rightText}>{rightLabel}</Text>
          </TouchableOpacity>
        ) : <View style={s.rightBtn} />}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { backgroundColor: "#003B6F" },
  container: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: "#003B6F" },
  backBtn: { width: 70 },
  backText: { color: "#a8c8e8", fontSize: 14 },
  center: { flex: 1, alignItems: "center" },
  title: { color: "#fff", fontSize: 17, fontWeight: "bold" },
  subtitle: { color: "#a8c8e8", fontSize: 11, marginTop: 1 },
  rightBtn: { width: 70, alignItems: "flex-end" },
  rightText: { color: "#a8c8e8", fontSize: 14 },
});
