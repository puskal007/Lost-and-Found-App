$code = @"
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, FlatList, Alert } from 'react-native';

const MOCK_ITEMS = [
  { id: '1', type: 'Lost', title: 'Blue Backpack', category: 'Bags', location: 'Library', description: 'Navy blue JanSport backpack with red keychain', date: '2025-06-10' },
  { id: '2', type: 'Found', title: 'AirPods Case', category: 'Electronics', location: 'Cafeteria', description: 'White AirPods Pro case, no AirPods inside', date: '2025-06-11' },
  { id: '3', type: 'Lost', title: 'Student ID Card', category: 'ID/Card', location: 'Gym', description: 'SAIT student ID, name starts with R', date: '2025-06-12' },
  { id: '4', type: 'Found', title: 'Black Umbrella', category: 'Accessories', location: 'Main Building', description: 'Large black umbrella found near entrance', date: '2025-06-13' },
  { id: '5', type: 'Lost', title: 'Calculus Textbook', category: 'Books', location: 'Classroom', description: 'Calculus Early Transcendentals, has notes inside', date: '2025-06-14' },
];

const COLORS = { primary: '#003B6F', lost: '#c0392b', lostBg: '#fdecea', found: '#27ae60', foundBg: '#e8f5e9', background: '#f0f4f8', card: '#ffffff', border: '#dddddd' };

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = () => {
    if (!email || !password) { Alert.alert('Error', 'Please fill in all fields.'); return; }
    if (!email.endsWith('@sait.ca') && !email.endsWith('@student.sait.ca')) { Alert.alert('Error', 'Please use your SAIT email address.'); return; }
    onLogin({ email, name: email.split('@')[0] });
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loginBox}>
        <Text style={styles.appTitle}>SAIT Lost and Found</Text>
        <Text style={styles.tagline}>Sign in with your SAIT email</Text>
        <TextInput style={styles.input} placeholder="Email (@sait.ca or @student.sait.ca)" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <TouchableOpacity style={styles.btn} onPress={handleLogin}><Text style={styles.btnText}>Sign In</Text></TouchableOpacity>
        <Text style={styles.hint}>Demo: use any @sait.ca email + any password</Text>
      </View>
    </SafeAreaView>
  );
}

function ItemCard({ item }) {
  const isLost = item.type === 'Lost';
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <View style={[styles.badge, { backgroundColor: isLost ? COLORS.lostBg : COLORS.foundBg }]}>
          <Text style={[styles.badgeText, { color: isLost ? COLORS.lost : COLORS.found }]}>{item.type}</Text>
        </View>
      </View>
      <Text style={styles.cardMeta}>{item.location}  -  {item.category}</Text>
      <Text style={styles.cardDesc}>{item.description}</Text>
      <Text style={styles.cardDate}>{item.date}</Text>
    </View>
  );
}

function HomeScreen({ user, onLogout }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [items, setItems] = useState(MOCK_ITEMS);
  const [showReport, setShowReport] = useState(false);
  const [reportType, setReportType] = useState('Lost');
  const [title, setTitle] = useState('');
  const [loc, setLoc] = useState('');
  const [description, setDescription] = useState('');

  const filtered = items.filter((i) => {
    const matchFilter = filter === 'All' || i.type === filter;
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()) || i.location.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleSubmit = () => {
    if (!title || !loc) { Alert.alert('Error', 'Please fill in Title and Location.'); return; }
    setItems([{ id: Date.now().toString(), type: reportType, title, category: 'Other', location: loc, description, date: new Date().toISOString().split('T')[0] }, ...items]);
    setTitle(''); setLoc(''); setDescription(''); setShowReport(false);
    Alert.alert('Success', 'Item reported successfully!');
  };

  if (showReport) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setShowReport(false)}><Text style={styles.backBtn}>Back</Text></TouchableOpacity>
          <Text style={styles.headerTitle}>Report Item</Text>
          <View style={{ width: 60 }} />
        </View>
        <View style={styles.reportForm}>
          <View style={styles.typeRow}>
            {['Lost', 'Found'].map((t) => (
              <TouchableOpacity key={t} style={[styles.typeBtn, reportType === t && styles.typeBtnActive]} onPress={() => setReportType(t)}>
                <Text style={[styles.typeBtnText, reportType === t && styles.typeBtnTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput style={styles.input} placeholder="Item Title *" value={title} onChangeText={setTitle} />
          <TextInput style={styles.input} placeholder="Location *" value={loc} onChangeText={setLoc} />
          <TextInput style={[styles.input, { height: 80 }]} placeholder="Description" value={description} onChangeText={setDescription} multiline />
          <TouchableOpacity style={styles.btn} onPress={handleSubmit}><Text style={styles.btnText}>Submit Report</Text></TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SAIT Lost and Found</Text>
        <TouchableOpacity onPress={onLogout}><Text style={styles.logoutBtn}>Logout</Text></TouchableOpacity>
      </View>
      <Text style={styles.welcome}>Welcome, {user.name}</Text>
      <TextInput style={styles.searchBar} placeholder="Search items..." value={search} onChangeText={setSearch} />
      <View style={styles.filterRow}>
        {['All', 'Lost', 'Found'].map((f) => (
          <TouchableOpacity key={f} style={[styles.filterBtn, filter === f && styles.filterBtnActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList data={filtered} keyExtractor={(i) => i.id} renderItem={({ item }) => <ItemCard item={item} />} contentContainerStyle={{ padding: 12 }} ListEmptyComponent={<Text style={styles.empty}>No items found.</Text>} />
      <View style={styles.fabRow}>
        <TouchableOpacity style={[styles.fab, { backgroundColor: COLORS.lost }]} onPress={() => { setReportType('Lost'); setShowReport(true); }}><Text style={styles.fabText}>+ Lost</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.fab, { backgroundColor: COLORS.found }]} onPress={() => { setReportType('Found'); setShowReport(true); }}><Text style={styles.fabText}>+ Found</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  return user ? <HomeScreen user={user} onLogout={() => setUser(null)} /> : <LoginScreen onLogin={setUser} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  loginBox: { flex: 1, justifyContent: 'center', padding: 24 },
  appTitle: { fontSize: 28, fontWeight: 'bold', color: '#003B6F', textAlign: 'center', marginBottom: 8 },
  tagline: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 32 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#dddddd', borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 14 },
  btn: { backgroundColor: '#003B6F', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  hint: { textAlign: 'center', color: '#999', fontSize: 12, marginTop: 16 },
  header: { backgroundColor: '#003B6F', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  logoutBtn: { color: '#fff', fontSize: 14 },
  backBtn: { color: '#fff', fontSize: 14 },
  welcome: { padding: 12, fontSize: 14, color: '#555' },
  searchBar: { margin: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: '#dddddd', borderRadius: 8, padding: 10, fontSize: 14 },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 4 },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, backgroundColor: '#e0e0e0', marginRight: 8 },
  filterBtnActive: { backgroundColor: '#003B6F' },
  filterText: { fontSize: 13, color: '#555' },
  filterTextActive: { color: '#fff', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 10, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#222', flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12 },
  badgeText: { fontSize: 12, fontWeight: 'bold' },
  cardMeta: { fontSize: 12, color: '#777', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#444', marginBottom: 4 },
  cardDate: { fontSize: 11, color: '#aaa' },
  fabRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, padding: 12 },
  fab: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 25, elevation: 4 },
  fabText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  empty: { textAlign: 'center', color: '#aaa', marginTop: 40, fontSize: 16 },
  reportForm: { padding: 16 },
  typeRow: { flexDirection: 'row', marginBottom: 16, gap: 10 },
  typeBtn: { flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#dddddd', alignItems: 'center' },
  typeBtnActive: { backgroundColor: '#003B6F', borderColor: '#003B6F' },
  typeBtnText: { color: '#555', fontWeight: 'bold' },
  typeBtnTextActive: { color: '#fff' },
});
"@
Set-Content "App.js" $code
Write-Host "App.js created successfully!" -ForegroundColor Green
