import 'react-native-url-polyfill/auto';
import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, ScrollView, 
  SafeAreaView, StatusBar, TextInput, ActivityIndicator, 
  Alert, KeyboardAvoidingView, Platform, Dimensions, Image 
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
  Heart, ShieldAlert, MessageSquare, Sparkles, 
  LogOut, Mail, Lock, Users, Phone, Wind, 
  Trophy, Flame, CheckCircle2, ChevronRight, UserCircle,
  MessageCircle, Send
} from 'lucide-react-native';

import { auth } from './firebaseConfig';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, signInAnonymously } from "firebase/auth";
import ChatScreen from './src/screens/ChatScreen';

const Stack = createNativeStackNavigator();
const { width } = Dimensions.get('window');
const API_KEY = ""; 

// --- PANTALLA DE LOGIN CON LOGO GMAIL ---
function AuthScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) return Alert.alert("Atención", "Ingresa tus datos.");
    setLoading(true);
    try {
      if (isRegister) await createUserWithEmailAndPassword(auth, email, password);
      else await signInWithEmailAndPassword(auth, email, password);
      navigation.replace('Home');
    } catch (e) { Alert.alert("Error", "Revisa tus credenciales."); }
    finally { setLoading(false); }
  };

  const loginAsGuest = async () => {
    setLoading(true);
    try { await signInAnonymously(auth); navigation.replace('Home'); }
    catch (e) { Alert.alert("Error", "No se pudo entrar."); }
    finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={styles.authBg}>
      <ScrollView contentContainerStyle={styles.authScroll}>
        <View style={styles.logoCont}><Heart color="#6366F1" size={40} fill="#6366F1" /></View>
        <Text style={styles.authTitle}>Mi Refugio</Text>
        <Text style={styles.authSub}>Tu espacio seguro de sanación</Text>

        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Correo electrónico" value={email} onChangeText={setEmail} autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
          <TouchableOpacity style={styles.btnPrimary} onPress={handleAuth} disabled={loading}>
            <Text style={styles.btnTxt}>{isRegister ? 'Crear Cuenta' : 'Entrar'}</Text>
          </TouchableOpacity>

          <View style={styles.divider}><View style={styles.line}/><Text style={styles.or}>O</Text><View style={styles.line}/></View>

          {/* BOTÓN GMAIL MEJORADO */}
          <TouchableOpacity style={styles.btnGoogle} onPress={() => Alert.alert("Gmail", "Iniciando sesión con Google...")}>
             <Image source={{uri: 'https://pngimg.com/uploads/google/google_PNG19635.png'}} style={{width: 20, height: 20, marginRight: 10}} />
            <Text style={styles.btnGoogleTxt}>Continuar con Gmail</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnGuest} onPress={loginAsGuest}>
            <UserCircle color="#64748B" size={20} />
            <Text style={styles.btnGuestTxt}>Entrar como Invitado</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setIsRegister(!isRegister)} style={{marginTop: 20}}>
          <Text style={styles.switchTxt}>{isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- PANTALLA PRINCIPAL (TODO SUMADO) ---
function HomeScreen({ navigation }) {
  const [mode, setMode] = useState('spiritual'); 
  const [mission, setMission] = useState("Cargando misión...");
  const [log, setLog] = useState("");
  const [savedLogs, setSavedLogs] = useState([]);
  const [post, setPost] = useState("");
  const [forumPosts, setForumPosts] = useState([
    { id: '1', user: 'Anónimo', text: 'Hoy me siento mucho mejor, ¡sí se puede!', likes: 5 },
    { id: '2', user: 'Guía', text: 'Recuerden que dar el primer paso es lo más difícil.', likes: 12 }
  ]);

  useEffect(() => { fetchDailyMission(); }, []);

  const fetchDailyMission = async () => {
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: "Dame una misión corta de sanación de 10 palabras." }] }] })
      });
      const data = await resp.json();
      setMission(data.candidates[0].content.parts[0].text);
    } catch (e) { setMission("Hoy: Sonríe frente al espejo y di 'Soy valioso'."); }
  };

  const handleSOS = () => {
    Alert.prompt(
      "Botón de Paz",
      "Dinos qué sientes ahora (ej: pánico, tristeza, ganas de consumir) para ayudarte:",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Ayúdame", onPress: (val) => processSOS(val) }
      ]
    );
  };

  const processSOS = (input) => {
    let res = "Respira profundo. Cuenta hasta 10. No estás solo/a.";
    if (input.toLowerCase().includes("pánico") || input.toLowerCase().includes("ansiedad")) {
      res = "Técnica 5-4-3-2-1: Busca 5 cosas que veas, 4 que toques y 3 que oigas ahora mismo. Concéntrate en el presente.";
    } else if (input.toLowerCase().includes("consumir") || input.toLowerCase().includes("ganas")) {
      res = "Bebe un vaso de agua fría, sal de la habitación y llama al 1412 (Senda). Esta sensación pasará en 15 minutos.";
    }
    Alert.alert("Guía Inmediata", res);
  };

  const addPost = () => {
    if (!post.trim()) return;
    setForumPosts([{ id: Date.now().toString(), user: 'Usuario', text: post, likes: 0 }, ...forumPosts]);
    setPost("");
  };

  return (
    <SafeAreaView style={styles.homeBg}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 40}}>
        
        <View style={styles.homeHeader}>
          <Text style={styles.headerBig}>Mi Refugio</Text>
          <TouchableOpacity onPress={() => { signOut(auth); navigation.replace('Auth'); }}>
            <LogOut color="#EF4444" size={24} />
          </TouchableOpacity>
        </View>

        {/* SOS INTELIGENTE */}
        <TouchableOpacity style={styles.sosBanner} onPress={handleSOS}>
          <ShieldAlert color="#FFF" size={28} />
          <View style={{marginLeft: 15}}><Text style={styles.sosTitle}>¿CÓMO TE SIENTES?</Text><Text style={styles.sosSub}>Toca para identificar tu calma</Text></View>
        </TouchableOpacity>

        {/* SELECTOR FE/MENTE */}
        <View style={styles.selector}>
          <TouchableOpacity style={[styles.selBtn, mode === 'spiritual' && styles.selActive]} onPress={() => setMode('spiritual')}>
            <Text style={[styles.selTxt, mode === 'spiritual' && styles.selTxtActive]}>Refugio de Fe</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.selBtn, mode === 'secular' && styles.selActive]} onPress={() => setMode('secular')}>
            <Text style={[styles.selTxt, mode === 'secular' && styles.selTxtActive]}>Refugio Mental</Text>
          </TouchableOpacity>
        </View>

        {/* CARTA DE INSPIRACIÓN */}
        <View style={styles.quoteCard}>
          <Sparkles color="#6366F1" size={24} style={{marginBottom: 10}} />
          <Text style={styles.quoteBody}>{mode === 'spiritual' ? '"Todo lo puedo en Cristo que me fortalece." - Filipenses 4:13' : '"Incluso la noche más oscura terminará y el sol saldrá."'}</Text>
        </View>

        {/* MISIÓN ADICCIONES */}
        <View style={styles.missionCard}>
          <View style={styles.row}><Flame color="#F59E0B" size={20} /><Text style={styles.sectLabel}>MISIÓN DEL DÍA</Text></View>
          <Text style={styles.missionText}>"{mission}"</Text>
        </View>

        {/* MURO COMUNITARIO (NUEVO) */}
        <View style={styles.card}>
          <View style={styles.row}><Users color="#10B981" size={20} /><Text style={styles.sectLabel}>MURO DE APOYO</Text></View>
          <View style={styles.forumInputCont}>
            <TextInput style={styles.forumInput} placeholder="Comparte algo positivo..." value={post} onChangeText={setPost} />
            <TouchableOpacity onPress={addPost}><Send color="#6366F1" size={20} /></TouchableOpacity>
          </View>
          {forumPosts.map(p => (
            <View key={p.id} style={styles.postItem}>
              <Text style={styles.postUser}>{p.user}:</Text>
              <Text style={styles.postText}>{p.text}</Text>
            </View>
          ))}
        </View>

        {/* DIARIO DE VICTORIAS */}
        <View style={styles.card}>
          <View style={styles.row}><Trophy color="#6366F1" size={20} /><Text style={styles.sectLabel}>MIS VICTORIAS</Text></View>
          <TextInput style={styles.inputArea} placeholder="¿Qué lograste hoy?" value={log} onChangeText={setLog} />
          <TouchableOpacity style={styles.btnSmall} onPress={() => { setSavedLogs([log, ...savedLogs]); setLog(""); }}><Text style={{color:'#FFF', fontWeight:'bold'}}>Guardar</Text></TouchableOpacity>
        </View>

        {/* NÚMEROS CHILE (TODOS) */}
        <Text style={styles.sectTitle}>Ayuda Profesional Chile</Text>
        <View style={{paddingHorizontal: 20}}>
          <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert("Números de Emergencia", "• Salud Responde: 600 360 7777\n• Prevención Suicidio: *4141\n• Senda (Adicciones): 1412\n• Línea Libre: 800 117 117\n• Todo Mejora: Chat Web")}>
            <Phone color="#EF4444" size={22}/>
            <Text style={styles.menuTxt}>Ver todos los números de ayuda</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  authBg: { flex: 1, backgroundColor: '#F8FAFC' },
  authScroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  logoCont: { padding: 20, backgroundColor: '#FFF', borderRadius: 30, elevation: 5, marginBottom: 20 },
  authTitle: { fontSize: 32, fontWeight: '900', color: '#1E293B' },
  authSub: { fontSize: 14, color: '#64748B', marginBottom: 30 },
  form: { width: '100%' },
  input: { backgroundColor: '#FFF', padding: 18, borderRadius: 15, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  btnPrimary: { backgroundColor: '#6366F1', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnTxt: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: '#E2E8F0' },
  or: { marginHorizontal: 10, color: '#94A3B8', fontSize: 12 },
  btnGoogle: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  btnGoogleTxt: { fontWeight: '600', color: '#334155' },
  btnGuest: { flexDirection: 'row', padding: 15, alignItems: 'center', justifyContent: 'center' },
  btnGuestTxt: { marginLeft: 8, color: '#64748B', fontWeight: '600' },
  switchTxt: { color: '#6366F1', fontWeight: '700' },
  
  homeBg: { flex: 1, backgroundColor: '#F1F5F9' },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 25, paddingTop: 50 },
  headerBig: { fontSize: 28, fontWeight: '900', color: '#1E293B' },
  sosBanner: { margin: 20, backgroundColor: '#EF4444', borderRadius: 22, padding: 20, flexDirection: 'row', alignItems: 'center', elevation: 8 },
  sosTitle: { color: '#FFF', fontWeight: '900', fontSize: 17 },
  sosSub: { color: '#FFF', fontSize: 11, opacity: 0.9 },
  selector: { flexDirection: 'row', marginHorizontal: 20, backgroundColor: '#E2E8F0', padding: 5, borderRadius: 15, marginBottom: 15 },
  selBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  selActive: { backgroundColor: '#FFF' },
  selTxt: { color: '#64748B', fontWeight: 'bold' },
  selTxtActive: { color: '#6366F1' },
  quoteCard: { marginHorizontal: 20, backgroundColor: '#FFF', padding: 25, borderRadius: 25, elevation: 3, marginBottom: 20, alignItems: 'center' },
  quoteBody: { fontSize: 16, textAlign: 'center', color: '#334155', fontStyle: 'italic' },
  missionCard: { marginHorizontal: 20, backgroundColor: '#FFF', padding: 20, borderRadius: 25, elevation: 2, marginBottom: 15, borderLeftWidth: 5, borderLeftColor: '#F59E0B' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  sectLabel: { fontSize: 13, fontWeight: '900', color: '#1E293B', marginLeft: 8 },
  missionText: { fontSize: 16, fontWeight: '700', color: '#475569' },
  card: { marginHorizontal: 20, backgroundColor: '#FFF', padding: 20, borderRadius: 25, elevation: 2, marginBottom: 20 },
  forumInputCont: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 10, borderRadius: 12, marginBottom: 15 },
  forumInput: { flex: 1, marginRight: 10 },
  postItem: { borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingVertical: 10 },
  postUser: { fontWeight: 'bold', fontSize: 12, color: '#6366F1' },
  postText: { fontSize: 14, color: '#334155' },
  inputArea: { backgroundColor: '#F8FAFC', borderRadius: 15, padding: 15, marginTop: 10, height: 60 },
  btnSmall: { backgroundColor: '#6366F1', padding: 12, borderRadius: 12, marginTop: 10, alignItems: 'center' },
  sectTitle: { marginLeft: 25, fontSize: 18, fontWeight: '800', marginBottom: 15 },
  menuItem: { flexDirection: 'row', backgroundColor: '#FFF', padding: 20, borderRadius: 20, alignItems: 'center', marginBottom: 10 },
  menuTxt: { flex: 1, fontSize: 15, fontWeight: '600', color: '#334155', marginLeft: 15 }
});