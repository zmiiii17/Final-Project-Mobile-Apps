import { COLORS } from "@/src/constants/colors";
import { auth } from "@/src/services/firebase";
import { getTransactions } from "@/src/services/transactionService";
import { Transaction } from "@/src/types/transaction";
import { useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, FadeInRight, ZoomIn } from "react-native-reanimated";

export default function StatsScreen() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const uid = auth.currentUser?.uid;

  const load = useCallback(async () => {
    if (!uid) return;
    try {
      setLoading(true);
      const data = await getTransactions(uid);
      setItems(data);
    } catch (err: any) {
      Alert.alert("Error", err?.message ?? "Gagal mengambil data");
    } finally {
      setLoading(false);
    }
  }, [uid]);

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      load();
      return () => setIsFocused(false);
    }, [load])
  );

  const { incomeTotal, expenseTotal, net, byCategory } = useMemo(() => {
    const incomeTotal = items
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);

    const expenseTotal = items
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);

    const net = incomeTotal - expenseTotal;

    const map = new Map<string, number>();
    for (const t of items) {
      if (t.type !== "expense") continue;
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
    }

    const byCategory = Array.from(map.entries())
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);

    return { incomeTotal, expenseTotal, net, byCategory };
  }, [items]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isFocused && (
          <Animated.View entering={FadeInDown.duration(500)}>
            <Text style={styles.title}>Stats</Text>

            {/* Kontainer ringkasan agar rapi saat landscape */}
            <View style={styles.summaryContainer}>
              <Animated.View entering={ZoomIn.delay(100).duration(400)} style={styles.card}>
                <Text style={styles.label}>Total Income</Text>
                <Text style={[styles.value, { color: COLORS.primary }]}>
                  Rp {incomeTotal.toLocaleString("id-ID")}
                </Text>
              </Animated.View>

              <Animated.View entering={ZoomIn.delay(200).duration(400)} style={styles.card}>
                <Text style={styles.label}>Total Expense</Text>
                <Text style={[styles.value, { color: COLORS.danger }]}>
                  Rp {expenseTotal.toLocaleString("id-ID")}
                </Text>
              </Animated.View>

              <Animated.View entering={ZoomIn.delay(300).duration(400)} style={styles.card}>
                <Text style={styles.label}>Net (Income - Expense)</Text>
                <Text style={styles.value}>Rp {net.toLocaleString("id-ID")}</Text>
              </Animated.View>
            </View>

            <Text style={styles.section}>Expense per Kategori</Text>

            {loading ? (
              <Text style={styles.muted}>Loading...</Text>
            ) : byCategory.length === 0 ? (
              <Text style={styles.muted}>Belum ada data expense.</Text>
            ) : (
              byCategory.map((x, index) => (
                <Animated.View 
                  key={`${x.category}-${isFocused}`} 
                  entering={FadeInRight.delay(400 + index * 100).duration(500)}
                  style={styles.row}
                >
                  <Text style={styles.cat}>{x.category}</Text>
                  <Text style={styles.amt}>Rp {x.total.toLocaleString("id-ID")}</Text>
                </Animated.View>
              ))
            )}
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: "900", color: COLORS.text, marginBottom: 12 },
  summaryContainer: { width: '100%' },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  label: { color: "#94A3B8", fontWeight: "800" }, // Menggunakan warna abu-abu stabil
  value: { marginTop: 6, fontSize: 20, fontWeight: "900", color: COLORS.text },
  section: { marginTop: 12, marginBottom: 8, fontSize: 16, fontWeight: "900", color: COLORS.text },
  muted: { color: "#94A3B8", fontWeight: "700", marginTop: 6, textAlign: 'center' },
  row: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center'
  },
  cat: { fontWeight: "900", color: COLORS.text },
  amt: { fontWeight: "900", color: COLORS.text },
});