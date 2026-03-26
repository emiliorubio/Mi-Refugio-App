import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// Tu configuración de Firebase (Web App)
const firebaseConfig = {
  apiKey: "AIzaSyAYj2rPVuFfLrtMNUMZeLrjEugTo-n8uGA",
  authDomain: "mi-refugio-app.firebaseapp.com",
  projectId: "mi-refugio-app",
  storageBucket: "mi-refugio-app.firebasestorage.app",
  messagingSenderId: "37590427998",
  appId: "1:37590427998:web:7f3ac6e7c8bc905ee2c7cf",
  measurementId: "G-MS1CX0C1T5"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos 'auth' configurado para que recuerde al usuario en el celular
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
