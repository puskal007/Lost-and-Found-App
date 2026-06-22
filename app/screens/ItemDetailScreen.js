import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity, Alert, Linking } from "react-native";
import { doc, deleteDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/config";

export default function ItemDetailScreen({ navigation, route }) {
  const { item } = route.params;
  const isOwner = auth.currentUser?.uid === item.userId;
  const accent = item.type === "lost" ? "#c0392b" : "#27ae60";

  const handleDelete = () => {
    Alert.alert("Delete Post", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: async () => { await deleteDoc(doc(db, "items", item.id)); navigation.goBack(); } },
    ]);
  };

  const handleContact = () => Linking.openURL(`mailto:${item.userEmail}?subject=Re: ${item.title} on SAIT Lost & Found`);

  const formatDate = (ts) => {
    if (!ts) return "";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.inner}>
        <View style={[s.badge, { backgroundColor: item.type === "lost" ? "#fdecea" : "#e8f5e9" }]}>
          <Text style={[s.badgeText, { color: accent }]}>{item.type?.toUpperCase()}</Text>
        </View>
        {item.imageUrl
          ? <Image source={{ uri: item.imageUrl }} style={s.image} resizeMode="cover" />
          : <View style={s.noImage}><Text style={s.noImageText}>No photo provided</Text></View>}
        <Text style={s.title}>{item.title}</Text>
        <View style={s.metaRow}>
          <Text style={s.meta}>?? {item.category}</Text>
          <Text style={s.meta}>?? {item.location}</Text>
          <Text style={s.meta}>?? {formatDate(item.createdAt)}</Text>
        </View>
        <Text style={s.sectionLabel}>Description</Text>
        <Text style={s.description}>{item.description || "No description provided."}</Text>
        <Text style={s.sectionLabel}>Posted by</Text>
        <Text style={s.description}>{item.userEmail}</Text>
        {!isOwner && (
          <TouchableOpacity style={[s.btn, { backgroundColor: accent }]} onPress={handleContact}>
            <Text style={s.btnText}>??  Contact Reporter</Text>
          </TouchableOpacity>
        )}
        {isOwner && (
          <TouchableOpacity style={[s.btn, { backgroundColor: "#c0392b" }]} onPress={handleDelete}>
            <Text style={s.btnText}>??  Delete My Post</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },
  inner: { padding: 20, paddingBottom: 40 },
  badge: { alignSelf: "flex-start", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 14 },
  badgeText: { fontWeight: "bold", fontSize: 12 },
  image: { width: "100%", height: 220, borderRadius: 12, marginBottom: 16 },
  noImage: { backgroundColor: "#e8edf2", height: 140, borderRadius: 12, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  noImageText: { color: "#aaa", fontSize: 14 },
  title: { fontSize: 22, fontWeight: "bold", color: "#222", marginBottom: 10 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  meta: { color: "#666", fontSize: 13, backgroundColor: "#e8edf2", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  sectionLabel: { fontWeight: "700", color: "#333", fontSize: 14, marginBottom: 6, marginTop: 4 },
  description: { color: "#555", fontSize: 15, lineHeight: 22, marginBottom: 16 },
  btn: { borderRadius: 10, padding: 15, alignItems: "center", marginTop: 12 },
  btnText: { color: "#fff", fontSize: 15, fontWeight: "bold" },
});
