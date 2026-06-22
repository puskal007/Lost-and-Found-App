import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function ImagePickerBox({ image, onImageSelected, onClear }) {
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") { Alert.alert("Permission needed", "Allow photo library access to upload an image."); return; }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!res.canceled) onImageSelected(res.assets[0].uri);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") { Alert.alert("Permission needed", "Allow camera access to take a photo."); return; }
    const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!res.canceled) onImageSelected(res.assets[0].uri);
  };

  const handlePress = () => {
    Alert.alert("Add Photo", "Choose an option", [
      { text: "Camera", onPress: takePhoto },
      { text: "Photo Library", onPress: pickImage },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return (
    <TouchableOpacity style={s.box} onPress={handlePress} activeOpacity={0.8}>
      {image ? (
        <>
          <Image source={{ uri: image }} style={s.preview} />
          <TouchableOpacity style={s.clearBtn} onPress={onClear}>
            <Text style={s.clearText}>?</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={s.placeholder}>
          <Text style={s.placeholderIcon}>??</Text>
          <Text style={s.placeholderText}>Tap to add a photo</Text>
          <Text style={s.placeholderSub}>Camera or Photo Library</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  box: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", borderRadius: 12, height: 150, overflow: "hidden", marginTop: 4 },
  preview: { width: "100%", height: "100%" },
  clearBtn: { position: "absolute", top: 8, right: 8, backgroundColor: "rgba(0,0,0,0.5)", borderRadius: 12, width: 24, height: 24, justifyContent: "center", alignItems: "center" },
  clearText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  placeholder: { flex: 1, justifyContent: "center", alignItems: "center" },
  placeholderIcon: { fontSize: 32, marginBottom: 6 },
  placeholderText: { color: "#555", fontSize: 14, fontWeight: "600" },
  placeholderSub: { color: "#aaa", fontSize: 12, marginTop: 2 },
});
