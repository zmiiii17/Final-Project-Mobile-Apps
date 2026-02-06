import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Image, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import AppButton from "@/src/components/AppButton";
import { register } from "@/src/services/authService";
import { COLORS } from "@/src/constants/colors";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) return Alert.alert("Error", "Email & password wajib diisi");
    if (password.length < 6) return Alert.alert("Error", "Password minimal 6 karakter");
    if (password !== confirm) return Alert.alert("Error", "Konfirmasi password tidak sama");

    try {
      setLoading(true);
      await register(email, password);
      Alert.alert("Sukses", "Akun berhasil dibuat, silakan login.");
      router.replace("/(auth)/login");
    } catch (err: any) {
      Alert.alert("Register gagal", err?.message ?? "Coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/MonexiaLogo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>Monexia</Text>
          <Text style={styles.subtitle}>Create Account</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Register</Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email@contoh.com"
            placeholderTextColor={COLORS.muted}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Minimal 6 karakter"
            placeholderTextColor={COLORS.muted}
            secureTextEntry
            style={styles.input}
          />

          <Text style={styles.label}>Konfirmasi Password</Text>
          <TextInput
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Ulang password"
            placeholderTextColor={COLORS.muted}
            secureTextEntry
            style={styles.input}
          />

          <AppButton title="Buat Akun" onPress={handleRegister} loading={loading} />

          <TouchableOpacity
            onPress={() => router.replace("/(auth)/login")}
            style={{ marginTop: 14 }}
          >
            <Text style={styles.link}>
              Sudah punya akun? <Text style={styles.linkBold}>Login</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© {new Date().getFullYear()} Monexia</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    padding: 18, 
    backgroundColor: COLORS.bg, 
    justifyContent: "center" 
  },

  header: { 
    alignItems: "center", 
    marginBottom: 22 
  },

  logo: {
    width: 140, // Samakan persis dengan LoginScreen
    height: 140,
    marginBottom: 10,
  },

  appName: { 
    fontSize: 26, 
    fontWeight: "900", 
    color: COLORS.text 
  },

  subtitle: { 
    marginTop: 6, 
    color: COLORS.muted, 
    fontWeight: "600",
    textAlign: "center" 
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  title: { 
    fontSize: 18, 
    fontWeight: "900", 
    color: COLORS.text, 
    marginBottom: 12 
  },

  label: { 
    fontWeight: "800", 
    color: COLORS.text, 
    marginBottom: 6 
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    backgroundColor: COLORS.white,
    color: COLORS.text,
  },

  link: { 
    textAlign: "center", 
    color: COLORS.muted, 
    fontWeight: "700" 
  },

  linkBold: { 
    color: COLORS.primary, 
    fontWeight: "900" 
  },

  footer: { 
    textAlign: "center", 
    marginTop: 18, 
    color: COLORS.muted, 
    fontWeight: "600" 
  },
});