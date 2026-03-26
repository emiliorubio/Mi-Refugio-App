import React, { useState, useRef } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { Send, ChevronLeft } from 'lucide-react-native';

export default function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState([{ id: '1', text: 'Soy tu guía. Cuéntame con total libertad lo que sientes.', sender: 'ai' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef();

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyCoVlMphnb9S1VycHw9zE242K-kZlE9qOc`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: `Responde con empatía extrema y apoyo: ${input}` }] }] })
      });
      const data = await resp.json();
      setMessages(prev => [...prev, { id: Date.now().toString(), text: data.candidates[0].content.parts[0].text, sender: 'ai' }]);
    } catch (e) {
      setMessages(prev => [...prev, { id: 'err', text: 'Aquí estoy. No te dejaré solo/a.', sender: 'ai' }]);
    } finally {
      setIsTyping(false);
      setTimeout(() => flatListRef.current?.scrollToEnd(), 100);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ChevronLeft color="#1E293B" size={28}/></TouchableOpacity>
        <Text style={{fontWeight:'bold'}}>Escucha Activa</Text>
        <View style={{width: 28}} />
      </View>
      <FlatList ref={flatListRef} data={messages} keyExtractor={item => item.id} 
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.sender === 'user' ? styles.userB : styles.aiB]}>
            <Text style={{ color: item.sender === 'user' ? '#FFF' : '#334155' }}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={{ padding: 20 }}
      />
      <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':'height'} keyboardVerticalOffset={90}>
        <View style={styles.inputArea}>
          <TextInput style={styles.input} placeholder="Desahógate..." value={input} onChangeText={setInput} />
          <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}><Send color="#FFF" size={20}/></TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 50, paddingBottom: 15, backgroundColor: '#FFF', alignItems:'center' },
  bubble: { maxWidth: '85%', padding: 15, borderRadius: 20, marginBottom: 12 },
  userB: { alignSelf: 'flex-end', backgroundColor: '#6366F1' },
  aiB: { alignSelf: 'flex-start', backgroundColor: '#E2E8F0' },
  inputArea: { flexDirection: 'row', padding: 15, backgroundColor: '#FFF', alignItems:'center' },
  input: { flex: 1, backgroundColor: '#F1F5F9', borderRadius: 25, paddingHorizontal: 20, paddingVertical: 12 },
  sendBtn: { backgroundColor: '#6366F1', width: 50, height: 50, borderRadius: 25, marginLeft: 10, justifyContent: 'center', alignItems: 'center' }
});