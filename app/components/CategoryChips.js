import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function CategoryChips({ options, selected, onSelect, accentColor = "#003B6F" }) {
  return (
    <View style={s.wrapper}>
      {options.map((option) => {
        const active = selected === option;
        return (
          <TouchableOpacity
            key={option}
            style={[s.chip, active && { backgroundColor: accentColor, borderColor: accentColor }]}
            onPress={() => onSelect(active ? "" : option)}
            activeOpacity={0.8}
          >
            <Text style={[s.chipText, active && s.chipTextActive]}>{option}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  wrapper: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: "#e8edf2", borderWidth: 1, borderColor: "#ddd" },
  chipText: { color: "#555", fontSize: 13 },
  chipTextActive: { color: "#fff", fontWeight: "600" },
});
