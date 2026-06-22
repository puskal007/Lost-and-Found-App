import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, SafeAreaView, ScrollView, Image, ActivityIndicator } from "react-native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import * as ImagePicker from "expo-image-picker";
import { auth, db, storage } from "../../firebase/config";

const CATEGORIES = ["Electronics", "Clothing", "Accessories", "Books", "Keys", "ID/Card", "Other"];
const LOCATIONS = ["Main Building", "Library", "Cafeteria", "Parking Lot", "Gym", "Classroom", "Other"];

export default function ReportScreen({ navigation, route }) {
  const type = route.params?.type || "lost";
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") { Alert.alert("Permission needed", "Allow photo access to upload an image."); return; }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!res.canceled) setImage(res.assets[0].uri);
  };

  const handleSubmit = async () => {
    if (!title || !category || !location) { Alert.alert("Error", "Please fill Title, Category and Location."); return; }
    setLoading(true);
    try {
      let imageUrl = null;
      if (image) {
        const blob = await (await fetch(image)).blob();
        const imgRef = ref(storage, `items/${Date.now()}.jpg`);
        await uploadBytes(imgRef, blob);
        imageUrl = await getDownloadURL(imgRef);
      }
      await addDoc(collection(db, "items"), { title, description, category, location, type, imageUrl, userId: auth.currentUser.uid, userEmail: auth.currentUser.email, createdAt: serverTimestamp() });
      Alert.alert("Success!", "Item reported successfully.", [{ text: "OK", onPress: () => navigation.goBack() }]);
    } catch (e) { Alert.alert("Error", e.message); }
    finally { setLoading(false); }
  };

  const accent = type === "lost" ? "#c0392b" : "#27ae60";

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.inner} keyboardShouldPersistTaps="handled">
        <Text style={[s.title, { color: accent }]}>{type === "lost" ? "?? Report Lost Item" : "?? Report Found Item"}</Text>
        <Text style={s.label}>Item Title *</Text>
        <TextInput style={s.input} placeholder="e.g. Blue backpack" value={title} onChangeText={setTitle} placeholderTextColor="#aaa" />
        <Text style={s.label}>Description</Text>
        <TextInput style={[s.input, s.textArea]} placeholder="Describe the item in detail..." value={description} onChangeText={setDescription} multiline numberOfLines={3} placeholderTextColor="#aaa" />
        <Text style={s.label}>Category *</Text>
        <View style={s.chips}>
          {CATEGORIES.map((c) => (
            <TouchableOpacity key={c} style={[s.chip, category === c && { backgroundColor: accent }]} onPress={() => setCategory(c)}>
              <Text style={[s.chipText, category === c && { color: "#fff" }]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={s.label}>Location *</Text>
        <View style={s.chips}>
          {LOCATIONS.map((l) => (
            <TouchableOpacity key={l} style={[s.chip, location === l && { backgroundColor: accent }]} onPress={() => setLocation(l)}>
              <Text style={[s.chipText, location === l && { color: "#fff" }]}>{l}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={s.label}>Photo (optional)</Text>
        <TouchableOpacity style={s.imgPicker} onPress={pickImage}>
          {image ? <Image source={{ uri: image }} style={s.preview} /> : <Text style={s.imgPickerText}>??  Tap to add a photo</Text>}
        </TouchableOpacity>
        <TouchableOpacity style={[s.btn, { backgroundColor: accent }]} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Submit Report</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },
  inner: { padding: 22, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  label: { fontWeight: "600", color: "#333", marginBottom: 6, marginTop: 14, fontSize: 14 },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 13, fontSize: 15, color: "#222" },
  textArea: { height: 90, textAlignVertical: "top" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: "#e0e0e0" },
  chipText: { color: "#555", fontSize: 13 },
  imgPicker: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", borderRadius: 10, height: 130, justifyContent: "center", alignItems: "center", marginTop: 4 },
  imgPickerText: { color: "#aaa", fontSize: 15 },
  preview: { width: "100%", height: "100%", borderRadius: 10 },
  btn: { borderRadius: 10, padding: 15, alignItems: "center", marginTop: 28 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
