import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Image } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import AppButton from "@/src/components/AppButton";
import { login } from "@/src/services/authService";
import { COLORS } from "@/src/constants/colors";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email & password wajib diisi");
      return;
    }
    try {
      setLoading(true);
      await login(email, password);
      router.replace("/(tabs)");
    } catch (err: any) {
      Alert.alert("Login gagal", err?.message ?? "Coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/MonexiaLogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appName}>Monexia</Text>
        <Text style={styles.subtitle}>Catat uangmu, tenangin hidupmu.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Masuk</Text>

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
          placeholder="••••••••"
          placeholderTextColor={COLORS.muted}
          secureTextEntry
          style={styles.input}
        />

        <AppButton title="Login" onPress={handleLogin} loading={loading} />

        <TouchableOpacity
          onPress={() => router.push("/(auth)/register")}
          style={{ marginTop: 14 }}
        >
          <Text style={styles.link}>
            Belum punya akun? <Text style={styles.linkBold}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>© {new Date().getFullYear()} Monexia</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: COLORS.bg,
    justifyContent: "center",
  },

  header: {
    alignItems: "center",
    marginBottom: 22,
  },

  logo: {
    width: 140,
    height: 140,
    marginBottom: 10,
  },

  appName: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 6,
    color: COLORS.muted,
    fontWeight: "600",
    textAlign: "center",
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
    marginBottom: 12,
  },

  label: {
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 6,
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
    fontWeight: "700",
  },

  linkBold: {
    color: COLORS.primary,
    fontWeight: "900",
  },

  footer: {
    textAlign: "center",
    marginTop: 18,
    color: COLORS.muted,
    fontWeight: "600",
  },
});
