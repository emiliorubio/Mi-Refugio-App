import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import OpenAI from "openai";

// 1. Configuración de la IA (Usa tu llave aquí)


export default function App() {
  const [consejo, setConsejo] = useState("Presiona el botón para recibir amor propio ✨");
  const [cargando, setCargando] = useState(false);

  // 2. Función para pedir el mensaje a la IA
  const obtenerMensajeAmorPropio = async () => {
    setCargando(true);
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { 
            role: "system", 
            content: "Eres un coach experto en amor propio y salud mental. Da mensajes cortos, cálidos y motivadores." 
          },
          { 
            role: "user", 
            content: "Dame un consejo corto de amor propio para hoy." 
          },
        ],
      });

      setConsejo(completion.choices[0].message.content);
    } catch (error) {
      setConsejo("Ups, hubo un problema con la conexión. Intenta de nuevo.");
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Amor Propio App 💖</Text>
      
      <ScrollView contentContainerStyle={styles.card}>
        {cargando ? (
          <ActivityIndicator size="large" color="#ff85a2" />
        ) : (
          <Text style={styles.textoConsejo}>{consejo}</Text>
        )}
      </ScrollView>

      <TouchableOpacity 
        style={styles.boton} 
        onPress={obtenerMensajeAmorPropio}
        disabled={cargando}
      >
        <Text style={styles.textoBoton}>Recibir Inspiración</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff4d6d',
    marginBottom: 30,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    minHeight: 150,
    justifyContent: 'center',
    width: '100%',
  },
  textoConsejo: {
    fontSize: 18,
    color: '#590d22',
    textAlign: 'center',
    lineHeight: 26,
  },
  boton: {
    backgroundColor: '#ff85a2',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginTop: 30,
  },
  textoBoton: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
