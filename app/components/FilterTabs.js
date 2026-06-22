import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function FilterTabs({ tabs, selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.row}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[s.tab, selected === tab && s.tabActive]}
          onPress={() => onSelect(tab)}
          activeOpacity={0.8}
        >
          <Text style={[s.tabText, selected === tab && s.tabTextActive]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  row: { paddingHorizontal: 12, paddingBottom: 8, gap: 8, flexDirection: "row" },
  tab: { paddingHorizontal: 18, paddingVertical: 7, borderRadius: 20, backgroundColor: "#e0e0e0" },
  tabActive: { backgroundColor: "#003B6F" },
  tabText: { color: "#555", fontWeight: "600", fontSize: 13 },
  tabTextActive: { color: "#fff" },
});
