import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, SafeAreaView, ActivityIndicator } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert("Error", "Please fill in all fields."); return; }
    if (!email.endsWith("@sait.ca") && !email.endsWith("@student.sait.ca")) { Alert.alert("Error", "Please use your SAIT email address."); return; }
    setLoading(true);
    try { await signInWithEmailAndPassword(auth, email, password); }
    catch (e) { Alert.alert("Login Failed", e.message); }
    finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={s.container}>
      <View style={s.inner}>
        <Text style={s.logo}>??</Text>
        <Text style={s.title}>SAIT Lost & Found</Text>
        <Text style={s.subtitle}>Sign in with your SAIT email</Text>
        <TextInput style={s.input} placeholder="SAIT Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholderTextColor="#aaa" />
        <TextInput style={s.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry placeholderTextColor="#aaa" />
        <TouchableOpacity style={s.btn} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Sign In</Text>}
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={s.link}>Don't have an account? <Text style={s.linkBold}>Register</Text></Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },
  inner: { flex: 1, justifyContent: "center", padding: 28 },
  logo: { fontSize: 56, textAlign: "center", marginBottom: 8 },
  title: { fontSize: 26, fontWeight: "bold", color: "#003B6F", textAlign: "center", marginBottom: 4 },
  subtitle: { color: "#666", textAlign: "center", marginBottom: 32, fontSize: 14 },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 14, marginBottom: 14, fontSize: 15, color: "#222" },
  btn: { backgroundColor: "#003B6F", borderRadius: 10, padding: 15, alignItems: "center", marginTop: 4, marginBottom: 20 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  link: { color: "#555", textAlign: "center", fontSize: 14 },
  linkBold: { color: "#003B6F", fontWeight: "bold" },
});
