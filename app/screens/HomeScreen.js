import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, SafeAreaView, ActivityIndicator } from "react-native";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { auth, db } from "../../firebase/config";

const FILTERS = ["All", "Lost", "Found"];

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => { setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }))); setLoading(false); });
    return unsub;
  }, []);

  const displayed = items.filter((i) => {
    const term = search.toLowerCase();
    const matchSearch = i.title?.toLowerCase().includes(term) || i.description?.toLowerCase().includes(term) || i.location?.toLowerCase().includes(term);
    const matchFilter = filter === "All" || i.type?.toLowerCase() === filter.toLowerCase();
    return matchSearch && matchFilter;
  });

  const renderItem = ({ item }) => (
    <TouchableOpacity style={s.card} onPress={() => navigation.navigate("ItemDetail", { item })}>
      <View style={[s.badge, item.type === "lost" ? s.badgeLost : s.badgeFound]}>
        <Text style={[s.badgeText, item.type === "lost" ? s.badgeLostText : s.badgeFoundText]}>{item.type?.toUpperCase()}</Text>
      </View>
      <Text style={s.cardTitle}>{item.title}</Text>
      <Text style={s.cardDesc} numberOfLines={2}>{item.description}</Text>
      <Text style={s.cardMeta}>?? {item.location}  ·  ?? {item.category}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <Text style={s.headerTitle}>?? Lost & Found</Text>
        <TouchableOpacity onPress={() => signOut(auth)}><Text style={s.signOut}>Sign Out</Text></TouchableOpacity>
      </View>
      <TextInput style={s.search} placeholder="Search items, location..." value={search} onChangeText={setSearch} placeholderTextColor="#aaa" />
      <View style={s.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity key={f} style={[s.filterBtn, filter === f && s.filterActive]} onPress={() => setFilter(f)}>
            <Text style={[s.filterText, filter === f && s.filterActiveText]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? <ActivityIndicator style={{ marginTop: 60 }} size="large" color="#003B6F" /> : (
        <FlatList data={displayed} keyExtractor={(i) => i.id} renderItem={renderItem} contentContainerStyle={{ paddingBottom: 110 }}
          ListEmptyComponent={<Text style={s.empty}>No items found. Report one below!</Text>} />
      )}
      <View style={s.fab}>
        <TouchableOpacity style={[s.fabBtn, s.fabLost]} onPress={() => navigation.navigate("Report", { type: "lost" })}><Text style={s.fabText}>+ Lost</Text></TouchableOpacity>
        <TouchableOpacity style={[s.fabBtn, s.fabFound]} onPress={() => navigation.navigate("Report", { type: "found" })}><Text style={s.fabText}>+ Found</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#003B6F", paddingHorizontal: 16, paddingVertical: 14 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  signOut: { color: "#a8c8e8", fontSize: 13 },
  search: { margin: 12, backgroundColor: "#fff", borderRadius: 10, padding: 12, borderWidth: 1, borderColor: "#ddd", fontSize: 14, color: "#222" },
  filterRow: { flexDirection: "row", paddingHorizontal: 12, marginBottom: 6, gap: 8 },
  filterBtn: { paddingHorizontal: 18, paddingVertical: 7, borderRadius: 20, backgroundColor: "#e0e0e0" },
  filterActive: { backgroundColor: "#003B6F" },
  filterText: { color: "#555", fontWeight: "600", fontSize: 13 },
  filterActiveText: { color: "#fff" },
  card: { backgroundColor: "#fff", marginHorizontal: 12, marginBottom: 10, borderRadius: 12, padding: 14, elevation: 2, shadowColor: "#000", shadowOpacity: 0.07, shadowRadius: 4 },
  badge: { alignSelf: "flex-start", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, marginBottom: 6 },
  badgeLost: { backgroundColor: "#fdecea" }, badgeFound: { backgroundColor: "#e8f5e9" },
  badgeText: { fontSize: 11, fontWeight: "bold" }, badgeLostText: { color: "#c0392b" }, badgeFoundText: { color: "#27ae60" },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: "#222", marginBottom: 4 },
  cardDesc: { color: "#666", fontSize: 13, marginBottom: 8 }, cardMeta: { color: "#999", fontSize: 12 },
  empty: { textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 },
  fab: { position: "absolute", bottom: 24, right: 16, flexDirection: "row", gap: 10 },
  fabBtn: { borderRadius: 24, paddingHorizontal: 20, paddingVertical: 13, elevation: 5 },
  fabLost: { backgroundColor: "#c0392b" }, fabFound: { backgroundColor: "#27ae60" },
  fabText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
});
