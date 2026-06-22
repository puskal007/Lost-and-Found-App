import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, FlatList, Alert, StatusBar } from 'react-native';

const COLORS = {
  primary: '#0057B8',
  secondary: '#2E8B57',
  accent: '#FF8C42',
  background: '#F5F7FA',
  card: '#ffffff',
  border: '#E0E6ED',
  lost: '#c0392b',
  lostBg: '#fdecea',
  found: '#2E8B57',
  foundBg: '#e8f5e9',
  textDark: '#1A1A2E',
  textMid: '#555770',
  textLight: '#9EA3B0',
};

const MOCK_ITEMS = [
  { id: '1', type: 'Lost', title: 'Blue Backpack', category: 'Bags', location: 'Library', description: 'Navy blue JanSport backpack with red keychain', date: '2025-06-10' },
  { id: '2', type: 'Found', title: 'AirPods Case', category: 'Electronics', location: 'Cafeteria', description: 'White AirPods Pro case, no AirPods inside', date: '2025-06-11' },
  { id: '3', type: 'Lost', title: 'Student ID Card', category: 'ID/Card', location: 'Gym', description: 'SAIT student ID, name starts with R', date: '2025-06-12' },
  { id: '4', type: 'Found', title: 'Black Umbrella', category: 'Accessories', location: 'Main Building', description: 'Large black umbrella found near entrance', date: '2025-06-13' },
  { id: '5', type: 'Lost', title: 'Calculus Textbook', category: 'Books', location: 'Classroom', description: 'Calculus Early Transcendentals, has notes inside', date: '2025-06-14' },
];

function LoginScreen({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) { Alert.alert('Error', 'Please fill in all fields.'); return; }
    if (!email.endsWith('@sait.ca') && !email.endsWith('@student.sait.ca')) { Alert.alert('Error', 'Please use your SAIT email (@sait.ca or @student.sait.ca).'); return; }
    onLogin({ email, name: email.split('@')[0] });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />
      <View style={styles.loginHero}>
        <Text style={styles.logoSymbol}>????</Text>
        <Text style={styles.brandName}>FindIt SAIT</Text>
        <Text style={styles.tagline}>Lost something? Find it faster.</Text>
      </View>
      <View style={styles.loginCard}>
        <Text style={styles.loginTitle}>Welcome Back</Text>
        <Text style={styles.loginSub}>Sign in with your SAIT email</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput style={styles.input} placeholder="yourname@student.sait.ca" placeholderTextColor={COLORS.textLight} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        </View>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Password</Text>
          <TextInput style={styles.input} placeholder="Enter your password" placeholderTextColor={COLORS.textLight} value={password} onChangeText={setPassword} secureTextEntry />
        </View>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryBtnText}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={onGoRegister}>
          <Text style={styles.secondaryBtnText}>New student? Create Account</Text>
        </TouchableOpacity>
        <Text style={styles.hint}>Demo: any @sait.ca email + any password</Text>
      </View>
    </SafeAreaView>
  );
}

function RegisterScreen({ onRegister, onBack }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!name || !email || !password) { Alert.alert('Error', 'Please fill in all fields.'); return; }
    if (!email.endsWith('@sait.ca') && !email.endsWith('@student.sait.ca')) { Alert.alert('Error', 'Please use your SAIT email.'); return; }
    if (password.length < 6) { Alert.alert('Error', 'Password must be at least 6 characters.'); return; }
    onRegister({ email, name });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenHeader}>
        <TouchableOpacity onPress={onBack}><Text style={styles.backBtn}>? Back</Text></TouchableOpacity>
        <Text style={styles.screenHeaderTitle}>Create Account</Text>
        <View style={{ width: 60 }} />
      </View>
      <View style={styles.loginCard}>
        <Text style={styles.loginTitle}>Join FindIt SAIT</Text>
        <Text style={styles.loginSub}>Connect with your SAIT email to get started</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput style={styles.input} placeholder="Your full name" placeholderTextColor={COLORS.textLight} value={name} onChangeText={setName} />
        </View>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>SAIT Email</Text>
          <TextInput style={styles.input} placeholder="yourname@student.sait.ca" placeholderTextColor={COLORS.textLight} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        </View>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Password</Text>
          <TextInput style={styles.input} placeholder="Min 6 characters" placeholderTextColor={COLORS.textLight} value={password} onChangeText={setPassword} secureTextEntry />
        </View>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleRegister}>
          <Text style={styles.primaryBtnText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function ItemCard({ item, onDelete, isOwner }) {
  const isLost = item.type === 'Lost';
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={[styles.badge, { backgroundColor: isLost ? COLORS.lostBg : COLORS.foundBg }]}>
          <Text style={[styles.badgeText, { color: isLost ? COLORS.lost : COLORS.found }]}>{item.type.toUpperCase()}</Text>
        </View>
        {isOwner && (
          <TouchableOpacity onPress={() => Alert.alert('Delete', 'Remove this post?', [{ text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: () => onDelete(item.id) }])}>
            <Text style={styles.deleteBtn}>??</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardMeta}>?? {item.location}   ?? {item.category}</Text>
      <Text style={styles.cardDesc}>{item.description}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.cardDate}>{item.date}</Text>
        <Text style={styles.cardReporter}>by {item.reporter}</Text>
      </View>
    </View>
  );
}

function HomeScreen({ user, onLogout }) {
  const [tab, setTab] = useState('browse');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [items, setItems] = useState(MOCK_ITEMS.map(i => ({ ...i, reporter: 'demo.user' })));
  const [showReport, setShowReport] = useState(false);
  const [reportType, setReportType] = useState('Lost');
  const [title, setTitle] = useState('');
  const [loc, setLoc] = useState('');
  const [category, setCategory] = useState('Other');
  const [description, setDescription] = useState('');

  const CATEGORIES = ['Electronics', 'Clothing', 'Accessories', 'Books', 'Keys', 'ID/Card', 'Bags', 'Other'];
  const LOCATIONS = ['Main Building', 'Library', 'Cafeteria', 'Parking Lot', 'Gym', 'Classroom', 'Other'];

  const myItems = items.filter(i => i.reporter === user.name);
  const filtered = items.filter((i) => {
    const matchFilter = filter === 'All' || i.type === filter;
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()) || i.location.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const handleDelete = (id) => setItems(items.filter(i => i.id !== id));

  const handleSubmit = () => {
    if (!title || !loc) { Alert.alert('Error', 'Please fill in Title and Location.'); return; }
    setItems([{ id: Date.now().toString(), type: reportType, title, category, location: loc, description, date: new Date().toISOString().split('T')[0], reporter: user.name }, ...items]);
    setTitle(''); setLoc(''); setDescription(''); setCategory('Other'); setShowReport(false);
    Alert.alert('Success! ??', 'Your item has been reported on FindIt SAIT.');
    setTab('browse');
  };

  if (showReport) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.screenHeader}>
          <TouchableOpacity onPress={() => setShowReport(false)}><Text style={styles.backBtn}>? Back</Text></TouchableOpacity>
          <Text style={styles.screenHeaderTitle}>Report Item</Text>
          <View style={{ width: 60 }} />
        </View>
        <FlatList
          data={[]}
          ListHeaderComponent={
            <View style={styles.reportForm}>
              <Text style={styles.sectionLabel}>Item Type</Text>
              <View style={styles.typeRow}>
                {['Lost', 'Found'].map((t) => (
                  <TouchableOpacity key={t} style={[styles.typeBtn, reportType === t && (t === 'Lost' ? styles.typeBtnLost : styles.typeBtnFound)]} onPress={() => setReportType(t)}>
                    <Text style={[styles.typeBtnText, reportType === t && styles.typeBtnTextActive]}>{t === 'Lost' ? '?? Lost' : '?? Found'}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.sectionLabel}>Item Title *</Text>
              <TextInput style={styles.input} placeholder="e.g. Blue Backpack" placeholderTextColor={COLORS.textLight} value={title} onChangeText={setTitle} />
              <Text style={styles.sectionLabel}>Category</Text>
              <View style={styles.chipRow}>
                {CATEGORIES.map(c => (
                  <TouchableOpacity key={c} style={[styles.chip, category === c && styles.chipActive]} onPress={() => setCategory(c)}>
                    <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.sectionLabel}>Location *</Text>
              <View style={styles.chipRow}>
                {LOCATIONS.map(l => (
                  <TouchableOpacity key={l} style={[styles.chip, loc === l && styles.chipActive]} onPress={() => setLoc(l)}>
                    <Text style={[styles.chipText, loc === l && styles.chipTextActive]}>{l}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.sectionLabel}>Description</Text>
              <TextInput style={[styles.input, { height: 90, textAlignVertical: 'top' }]} placeholder="Add details to help identify the item..." placeholderTextColor={COLORS.textLight} value={description} onChangeText={setDescription} multiline />
              <TouchableOpacity style={styles.primaryBtn} onPress={handleSubmit}>
                <Text style={styles.primaryBtnText}>Submit Report</Text>
              </TouchableOpacity>
            </View>
          }
          renderItem={null}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appHeader}>
        <View>
          <Text style={styles.appHeaderBrand}>?? FindIt SAIT</Text>
          <Text style={styles.appHeaderSub}>Lost something? Find it faster.</Text>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logoutPill}>
          <Text style={styles.logoutPillText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        {[['browse', '?? Browse'], ['report', '? Report'], ['mine', '?? My Posts']].map(([key, label]) => (
          <TouchableOpacity key={key} style={[styles.tabItem, tab === key && styles.tabItemActive]} onPress={() => { if (key === 'report') setShowReport(true); else setTab(key); }}>
            <Text style={[styles.tabText, tab === key && styles.tabTextActive]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'browse' && (
        <>
          <TextInput style={styles.searchBar} placeholder="??  Search by item, location..." placeholderTextColor={COLORS.textLight} value={search} onChangeText={setSearch} />
          <View style={styles.filterRow}>
            {['All', 'Lost', 'Found'].map((f) => (
              <TouchableOpacity key={f} style={[styles.filterBtn, filter === f && styles.filterBtnActive]} onPress={() => setFilter(f)}>
                <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
              </TouchableOpacity>
            ))}
            <Text style={styles.resultCount}>{filtered.length} items</Text>
          </View>
          <FlatList data={filtered} keyExtractor={(i) => i.id} renderItem={({ item }) => <ItemCard item={item} onDelete={handleDelete} isOwner={item.reporter === user.name} />} contentContainerStyle={{ padding: 12 }} ListEmptyComponent={<View style={styles.emptyState}><Text style={styles.emptyIcon}>??</Text><Text style={styles.emptyText}>No items found</Text><Text style={styles.emptySubText}>Try a different search or filter</Text></View>} />
        </>
      )}

      {tab === 'mine' && (
        <FlatList data={myItems} keyExtractor={(i) => i.id} renderItem={({ item }) => <ItemCard item={item} onDelete={handleDelete} isOwner={true} />} contentContainerStyle={{ padding: 12 }}
          ListHeaderComponent={<Text style={styles.sectionHeader}>Your Reported Items ({myItems.length})</Text>}
          ListEmptyComponent={<View style={styles.emptyState}><Text style={styles.emptyIcon}>??</Text><Text style={styles.emptyText}>No posts yet</Text><Text style={styles.emptySubText}>Tap + Report to add your first item</Text></View>}
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  const [screen, setScreen] = useState('login');
  const [user, setUser] = useState(null);
  if (user) return <HomeScreen user={user} onLogout={() => { setUser(null); setScreen('login'); }} />;
  if (screen === 'register') return <RegisterScreen onRegister={setUser} onBack={() => setScreen('login')} />;
  return <LoginScreen onLogin={setUser} onGoRegister={() => setScreen('register')} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  loginHero: { backgroundColor: '#0057B8', alignItems: 'center', paddingTop: 60, paddingBottom: 40 },
  logoSymbol: { fontSize: 48, marginBottom: 8 },
  brandName: { fontSize: 32, fontWeight: 'bold', color: '#fff', letterSpacing: 1 },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  loginCard: { flex: 1, backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, marginTop: -16 },
  loginTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A1A2E', marginBottom: 4 },
  loginSub: { fontSize: 13, color: '#9EA3B0', marginBottom: 24 },
  inputWrapper: { marginBottom: 14 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#555770', marginBottom: 6 },
  input: { backgroundColor: '#F5F7FA', borderWidth: 1.5, borderColor: '#E0E6ED', borderRadius: 10, padding: 12, fontSize: 14, color: '#1A1A2E' },
  primaryBtn: { backgroundColor: '#0057B8', borderRadius: 12, padding: 15, alignItems: 'center', marginTop: 8 },
  primaryBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  secondaryBtn: { borderWidth: 1.5, borderColor: '#0057B8', borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 10 },
  secondaryBtnText: { color: '#0057B8', fontWeight: '600', fontSize: 14 },
  hint: { textAlign: 'center', color: '#9EA3B0', fontSize: 11, marginTop: 16 },
  appHeader: { backgroundColor: '#0057B8', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appHeaderBrand: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  appHeaderSub: { color: 'rgba(255,255,255,0.7)', fontSize: 11 },
  logoutPill: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  logoutPillText: { color: '#fff', fontSize: 13 },
  tabBar: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E6ED' },
  tabItem: { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabItemActive: { borderBottomColor: '#0057B8' },
  tabText: { fontSize: 12, color: '#9EA3B0', fontWeight: '500' },
  tabTextActive: { color: '#0057B8', fontWeight: 'bold' },
  searchBar: { margin: 12, backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#E0E6ED', borderRadius: 12, padding: 11, fontSize: 14, color: '#1A1A2E' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 4, alignItems: 'center' },
  filterBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#E0E6ED', marginRight: 8 },
  filterBtnActive: { backgroundColor: '#0057B8' },
  filterText: { fontSize: 12, color: '#555770' },
  filterTextActive: { color: '#fff', fontWeight: 'bold' },
  resultCount: { marginLeft: 'auto', fontSize: 12, color: '#9EA3B0' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: 'bold', letterSpacing: 0.5 },
  deleteBtn: { fontSize: 18 },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#1A1A2E', marginBottom: 6 },
  cardMeta: { fontSize: 12, color: '#9EA3B0', marginBottom: 6 },
  cardDesc: { fontSize: 13, color: '#555770', marginBottom: 8 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  cardDate: { fontSize: 11, color: '#9EA3B0' },
  cardReporter: { fontSize: 11, color: '#9EA3B0' },
  screenHeader: { backgroundColor: '#0057B8', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  screenHeaderTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  backBtn: { color: '#fff', fontSize: 14 },
  reportForm: { padding: 16 },
  sectionLabel: { fontSize: 13, fontWeight: '600', color: '#555770', marginBottom: 8, marginTop: 12 },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  typeBtn: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1.5, borderColor: '#E0E6ED', alignItems: 'center' },
  typeBtnLost: { backgroundColor: '#fdecea', borderColor: '#c0392b' },
  typeBtnFound: { backgroundColor: '#e8f5e9', borderColor: '#2E8B57' },
  typeBtnText: { color: '#555770', fontWeight: 'bold', fontSize: 14 },
  typeBtnTextActive: { color: '#1A1A2E' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#E0E6ED' },
  chipActive: { backgroundColor: '#0057B8' },
  chipText: { fontSize: 12, color: '#555770' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  sectionHeader: { fontSize: 16, fontWeight: 'bold', color: '#1A1A2E', padding: 12, paddingBottom: 4 },
  emptyState: { alignItems: 'center', marginTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#1A1A2E', marginBottom: 4 },
  emptySubText: { fontSize: 13, color: '#9EA3B0' },
});
