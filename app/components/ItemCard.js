import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function ItemCard({ item, onPress }) {
  const isLost = item.type === "lost";
  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.85}>
      {item.imageUrl ? (
        <Image source={{ uri: item.imageUrl }} style={s.image} resizeMode="cover" />
      ) : (
        <View style={s.noImage}><Text style={s.noImageIcon}>??</Text></View>
      )}
      <View style={s.body}>
        <View style={[s.badge, isLost ? s.badgeLost : s.badgeFound]}>
          <Text style={[s.badgeText, isLost ? s.badgeLostText : s.badgeFoundText]}>
            {item.type?.toUpperCase()}
          </Text>
        </View>
        <Text style={s.title} numberOfLines={1}>{item.title}</Text>
        <Text style={s.desc} numberOfLines={2}>{item.description || "No description."}</Text>
        <Text style={s.meta}>?? {item.location}  ·  ?? {item.category}</Text>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: "row", backgroundColor: "#fff", borderRadius: 12, marginHorizontal: 12, marginBottom: 10, elevation: 2, shadowColor: "#000", shadowOpacity: 0.07, shadowRadius: 4, overflow: "hidden" },
  image: { width: 90, height: 90 },
  noImage: { width: 90, height: 90, backgroundColor: "#e8edf2", justifyContent: "center", alignItems: "center" },
  noImageIcon: { fontSize: 28 },
  body: { flex: 1, padding: 12 },
  badge: { alignSelf: "flex-start", borderRadius: 5, paddingHorizontal: 7, paddingVertical: 2, marginBottom: 5 },
  badgeLost: { backgroundColor: "#fdecea" },
  badgeFound: { backgroundColor: "#e8f5e9" },
  badgeText: { fontSize: 10, fontWeight: "bold" },
  badgeLostText: { color: "#c0392b" },
  badgeFoundText: { color: "#27ae60" },
  title: { fontSize: 15, fontWeight: "bold", color: "#222", marginBottom: 3 },
  desc: { fontSize: 12, color: "#777", marginBottom: 6 },
  meta: { fontSize: 11, color: "#aaa" },
});
