import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from "react-native";

export default function SearchBar({ value, onChangeText, onClear }) {
  return (
    <View style={s.wrapper}>
      <Text style={s.icon}>??</Text>
      <TextInput
        style={s.input}
        placeholder="Search items, location, category..."
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#aaa"
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} style={s.clearBtn}>
          <Text style={s.clearText}>?</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  wrapper: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 10, borderWidth: 1, borderColor: "#ddd", marginHorizontal: 12, marginVertical: 8, paddingHorizontal: 12 },
  icon: { fontSize: 16, marginRight: 6 },
  input: { flex: 1, paddingVertical: 11, fontSize: 14, color: "#222" },
  clearBtn: { padding: 4 },
  clearText: { color: "#aaa", fontSize: 14, fontWeight: "bold" },
});
