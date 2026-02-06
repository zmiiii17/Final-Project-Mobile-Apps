import { COLORS } from "@/src/constants/colors";
import { auth } from "@/src/services/firebase";
import { deleteTransaction, getTransactions } from "@/src/services/transactionService";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { router, useFocusEffect } from "expo-router";
import { signOut } from "firebase/auth";
import React, { useCallback, useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInRight, ZoomIn } from "react-native-reanimated";

function SettingRow({
  icon,
  label,
  value,
  onPress,
  danger,
  index,
  isFocused
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  index: number;
  isFocused: boolean;
}) {
  return (
    <Animated.View
      key={`${label}-${isFocused}`}
      entering={FadeInRight.delay(index * 100).duration(400)}
    >
      <TouchableOpacity
        disabled={!onPress}
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.row, !onPress && { opacity: 0.9 }]}
      >
        <View style={[styles.iconWrap, danger && { backgroundColor: "#FEE2E2" }]}>
          {icon}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={[styles.rowLabel, danger && { color: COLORS.danger }]}>{label}</Text>
          {value ? <Text style={styles.rowValue}>{value}</Text> : null}
        </View>

        <Ionicons
          name="chevron-forward"
          size={18}
          color={danger ? COLORS.danger : "#94A3B8"}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function SettingsScreen() {
  const [isFocused, setIsFocused] = useState(false);
  const email = auth.currentUser?.email ?? "-";
  const uid = auth.currentUser?.uid ?? "-";
  const shortUid = uid !== "-" ? `${uid.slice(0, 6)}...${uid.slice(-4)}` : "-";

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      return () => setIsFocused(false);
    }, [])
  );

  const copyUid = async () => {
    if (uid === "-") return;
    await Clipboard.setStringAsync(uid);
    Alert.alert("Copied", "UID berhasil disalin.");
  };

  const handleResetTransactions = () => {
    const doReset = async () => {
      try {
        const userUid = auth.currentUser?.uid;
        if (!userUid) return;

        const data = await getTransactions(userUid);
        for (const t of data) {
          await deleteTransaction(t.id);
        }

        Alert.alert("Sukses", "Semua transaksi berhasil dihapus.");
      } catch (err: any) {
        Alert.alert("Error", err?.message ?? "Gagal reset transaksi");
      }
    };

    if (Platform.OS === "web") {
      void doReset();
      return;
    }

    Alert.alert(
      "Reset transaksi?",
      "Semua transaksi kamu akan dihapus. Aksi ini tidak bisa dibatalkan.",
      [
        { text: "Batal", style: "cancel" },
        { text: "Reset", style: "destructive", onPress: () => void doReset() },
      ]
    );
  };

  const handleLogout = () => {
    const doLogout = async () => {
      try {
        await signOut(auth);
        router.replace("/(auth)/login");
      } catch (err: any) {
        Alert.alert("Error", err?.message ?? "Gagal logout");
      }
    };

    if (Platform.OS === "web") {
      void doLogout();
      return;
    }

    Alert.alert("Logout", "Yakin mau keluar?", [
      { text: "Batal", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => void doLogout() },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      {isFocused && (
        <Animated.View entering={FadeInDown.duration(600)} style={{ flex: 1 }}>
          <View style={styles.headerCard}>
            <Animated.View entering={ZoomIn.delay(200)} style={styles.avatar}>
              <Text style={styles.avatarText}>
                {email && email !== "-" ? email[0].toUpperCase() : "M"}
              </Text>
            </Animated.View>

            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Settings</Text>
              <Text style={styles.headerSubtitle}>{email}</Text>
              <Text style={styles.headerSubtitleSmall}>UID: {shortUid}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionCard}>
            <SettingRow
              index={1}
              isFocused={isFocused}
              icon={<MaterialCommunityIcons name="email-outline" size={22} color={COLORS.primary} />}
              label="Email"
              value={email}
            />
            <View style={styles.divider} />
            <SettingRow
              index={2}
              isFocused={isFocused}
              icon={<MaterialCommunityIcons name="identifier" size={22} color={COLORS.primary} />}
              label="Copy UID"
              value={shortUid}
              onPress={copyUid}
            />
          </View>

          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.sectionCard}>
            <SettingRow
              index={3}
              isFocused={isFocused}
              icon={<MaterialCommunityIcons name="currency-usd" size={22} color={COLORS.primary} />}
              label="Currency"
              value="IDR (Rupiah)"
            />
            <View style={styles.divider} />
            <SettingRow
              index={4}
              isFocused={isFocused}
              icon={<MaterialCommunityIcons name="theme-light-dark" size={22} color={COLORS.primary} />}
              label="Theme"
              value="Light (coming soon)"
            />
          </View>

          <Text style={styles.sectionTitle}>Data</Text>
          <View style={styles.sectionCard}>
            <SettingRow
              index={5}
              isFocused={isFocused}
              icon={<MaterialCommunityIcons name="trash-can-outline" size={22} color={COLORS.danger} />}
              label="Reset Semua Transaksi"
              value="Hapus semua data transaksi (per user)"
              onPress={handleResetTransactions}
              danger
            />
          </View>

          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.sectionCard}>
            <SettingRow
              index={6}
              isFocused={isFocused}
              icon={<MaterialCommunityIcons name="information-outline" size={22} color={COLORS.primary} />}
              label="Monexia"
              value="v1.0.0 • Personal Finance for Students"
            />
          </View>

          <Animated.View entering={ZoomIn.delay(800)}>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.9}>
              <MaterialCommunityIcons name="logout" size={20} color="white" />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, padding: 16 },
  headerCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "white", fontWeight: "900", fontSize: 22 },
  headerTitle: { fontSize: 18, fontWeight: "900", color: COLORS.text },
  headerSubtitle: { marginTop: 2, color: COLORS.muted, fontWeight: "700" },
  headerSubtitleSmall: { marginTop: 2, color: "#94A3B8", fontWeight: "700", fontSize: 12 },
  sectionTitle: { marginTop: 8, marginBottom: 8, fontWeight: "900", color: COLORS.text },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    overflow: "hidden",
  },
  row: {
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { fontWeight: "900", color: COLORS.text },
  rowValue: { marginTop: 3, color: COLORS.muted, fontWeight: "700" },
  divider: { height: 1, backgroundColor: COLORS.border },
  logoutBtn: {
    marginTop: 14,
    backgroundColor: COLORS.danger,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  logoutText: { color: "white", fontWeight: "900", fontSize: 16 },
});