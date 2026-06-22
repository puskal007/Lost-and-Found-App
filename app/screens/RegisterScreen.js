import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, SafeAreaView, ScrollView, ActivityIndicator } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase/config";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirm) { Alert.alert("Error", "Please fill in all fields."); return; }
    if (!email.endsWith("@sait.ca") && !email.endsWith("@student.sait.ca")) { Alert.alert("Error", "Please use your SAIT email."); return; }
    if (password.length < 6) { Alert.alert("Error", "Password must be at least 6 characters."); return; }
    if (password !== confirm) { Alert.alert("Error", "Passwords do not match."); return; }
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", cred.user.uid), { name, email, createdAt: serverTimestamp() });
    } catch (e) { Alert.alert("Registration Failed", e.message); }
    finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.inner} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>Create Account</Text>
        <Text style={s.subtitle}>Join the SAIT Lost & Found community</Text>
        <Text style={s.label}>Full Name</Text>
        <TextInput style={s.input} placeholder="John Doe" value={name} onChangeText={setName} placeholderTextColor="#aaa" />
        <Text style={s.label}>SAIT Email</Text>
        <TextInput style={s.input} placeholder="john@student.sait.ca" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholderTextColor="#aaa" />
        <Text style={s.label}>Password</Text>
        <TextInput style={s.input} placeholder="Min. 6 characters" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#aaa" />
        <Text style={s.label}>Confirm Password</Text>
        <TextInput style={s.input} placeholder="Re-enter password" value={confirm} onChangeText={setConfirm} secureTextEntry placeholderTextColor="#aaa" />
        <TouchableOpacity style={s.btn} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Create Account</Text>}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.link}>Already have an account? <Text style={s.linkBold}>Sign In</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },
  inner: { padding: 28, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: "bold", color: "#003B6F", marginBottom: 4, marginTop: 20 },
  subtitle: { color: "#666", marginBottom: 28, fontSize: 14 },
  label: { color: "#333", fontWeight: "600", marginBottom: 6, fontSize: 14 },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 14, marginBottom: 16, fontSize: 15, color: "#222" },
  btn: { backgroundColor: "#003B6F", borderRadius: 10, padding: 15, alignItems: "center", marginTop: 4, marginBottom: 20 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  link: { color: "#555", textAlign: "center", fontSize: 14 },
  linkBold: { color: "#003B6F", fontWeight: "bold" },
});
