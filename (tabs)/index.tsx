import { COLORS } from "@/src/constants/colors";
import { auth } from "@/src/services/firebase";
import { deleteTransaction, getTransactions } from "@/src/services/transactionService";
import { Transaction } from "@/src/types/transaction";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown, FadeInRight, FadeOutLeft, LinearTransition } from "react-native-reanimated";

export default function HomeScreen() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const uid = auth.currentUser?.uid;

  const balance = useMemo(() => {
    return items.reduce((acc, t) => acc + (t.type === "income" ? t.amount : -t.amount), 0);
  }, [items]);

  const load = useCallback(async () => {
    if (!uid) return;
    try {
      setLoading(true);
      const data = await getTransactions(uid);
      setItems(data);
    } catch (err: any) {
      Alert.alert("Error", err?.message ?? "Gagal mengambil transaksi");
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

  const handleDelete = async (id: string) => {
    try {
      setItems((prev) => prev.filter((i) => i.id !== id));
      await deleteTransaction(id);
    } catch (err: any) {
      Alert.alert("Error", err?.message ?? "Gagal menghapus transaksi");
      load();
    }
  };

  const renderItem = ({ item, index }: { item: Transaction; index: number }) => {
    const sign = item.type === "income" ? "+" : "-";
    const amountColor = item.type === "income" ? COLORS.primary : COLORS.danger;

    return (
      <Animated.View 
        key={`${item.id}-${isFocused}`}
        entering={FadeInRight.delay(index * 50).duration(400)}
        exiting={FadeOutLeft}
        layout={LinearTransition}
        style={styles.card}
      >
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>{item.category}</Text>
          <Text style={[styles.amount, { color: amountColor }]}>
            {sign} Rp {item.amount.toLocaleString("id-ID")}
          </Text>
        </View>

        {item.note ? <Text style={styles.note}>{item.note}</Text> : null}

        <View style={styles.rowBetween}>
          <Text style={styles.dateText}>{new Date(item.date).toLocaleDateString("id-ID")}</Text>

          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={styles.delete}>Hapus</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {isFocused && (
        <Animated.View entering={FadeInDown.duration(600)} style={{ flex: 1 }}>
          {/* Header & Balance ditaruh di dalam View agar rapi saat landscape */}
          <View style={styles.headerSection}>
            <Text style={styles.title}>Monexia</Text>

            <View style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>Saldo Saat Ini</Text>
              <Text style={styles.balanceValue}>Rp {balance.toLocaleString("id-ID")}</Text>
            </View>

            <TouchableOpacity style={styles.addBtn} onPress={() => router.push("/(tabs)/add")}>
              <Text style={styles.addText}>+ Add Transaction</Text>
            </TouchableOpacity>

            <View style={styles.rowBetween}>
              <Text style={styles.sectionTitle}>Transaksi Terakhir</Text>
              <TouchableOpacity onPress={load}>
                <Text style={styles.refresh}>{loading ? "..." : "Refresh"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* FlatList secara otomatis fleksibel mengikuti sisa ruang layar */}
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <Text style={styles.empty}>{loading ? "Loading..." : "Belum ada transaksi. Coba tambah dulu."}</Text>
            }
          />
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  headerSection: { paddingHorizontal: 16, paddingTop: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12, color: COLORS.text },
  balanceCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    backgroundColor: COLORS.white,
  },
  balanceLabel: { opacity: 0.75, marginBottom: 6, color: COLORS.text, fontWeight: "700" },
  balanceValue: { fontSize: 24, fontWeight: "900", color: COLORS.text },
  addBtn: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 14,
  },
  addText: { color: "white", fontWeight: "900" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { fontSize: 16, fontWeight: "900", marginBottom: 10, color: COLORS.text },
  refresh: { color: COLORS.primary, fontWeight: "900", marginBottom: 10 },
  card: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    backgroundColor: COLORS.white,
  },
  cardTitle: { fontSize: 16, fontWeight: "900", color: COLORS.text },
  amount: { fontSize: 16, fontWeight: "900" },
  note: { marginTop: 6, opacity: 0.75, color: COLORS.text },
  dateText: { marginTop: 10, opacity: 0.6, color: COLORS.text },
  delete: { marginTop: 10, color: COLORS.danger, fontWeight: "900" },
  empty: { opacity: 0.7, marginTop: 16, color: COLORS.text, textAlign: "center" },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
});