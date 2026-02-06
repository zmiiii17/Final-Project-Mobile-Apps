import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useMemo, useState, useCallback } from "react";
import { router, useFocusEffect } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { auth } from "@/src/services/firebase";
import { addTransaction } from "@/src/services/transactionService";
import { CATEGORIES } from "@/src/constants/categories";
import { TransactionType } from "@/src/types/transaction";
import { COLORS } from "@/src/constants/colors";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";

export default function AddScreen() {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const uid = auth.currentUser?.uid;

  const categoryList = useMemo(() => CATEGORIES[type], [type]);
  const [category, setCategory] = useState<string>(CATEGORIES.expense[0]);

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      return () => setIsFocused(false);
    }, [])
  );

  const switchType = (next: TransactionType) => {
    setType(next);
    setCategory(CATEGORIES[next][0]);
  };

  const handleSave = async () => {
    if (!uid) return Alert.alert("Error", "User belum login");

    const num = Number(amount);
    if (!num || num <= 0) return Alert.alert("Error", "Nominal harus angka > 0");

    try {
      setSaving(true);
      await addTransaction({
        uid,
        amount: num,
        type,
        category,
        note: note.trim() ? note.trim() : undefined,
        date: new Date().toISOString(),
        createdAt: Date.now(),
      });
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err?.message ?? "Gagal menyimpan transaksi");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      {isFocused && (
        <Animated.View entering={FadeInDown.duration(600)} style={{ flex: 1 }}>
          <Text style={styles.title}>Add Transaction</Text>

          <View style={styles.card}>
            <Text style={styles.label}>Nominal</Text>
            <TextInput
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="contoh: 25000"
              placeholderTextColor={COLORS.muted}
              style={styles.input}
            />

            <Text style={styles.label}>Tipe</Text>
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.pill, type === "expense" && { backgroundColor: COLORS.danger, borderColor: COLORS.danger }]}
                onPress={() => switchType("expense")}
              >
                <Text style={[styles.pillText, type === "expense" && styles.pillTextActive]}>
                  Expense
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.pill, type === "income" && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }]}
                onPress={() => switchType("income")}
              >
                <Text style={[styles.pillText, type === "income" && styles.pillTextActive]}>
                  Income
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Kategori</Text>
            <View style={styles.pickerWrap}>
              <Picker selectedValue={category} onValueChange={(v) => setCategory(v)}>
                {categoryList.map((c) => (
                  <Picker.Item key={c} label={c} value={c} />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Catatan (opsional)</Text>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="misal: makan ayam geprek"
              placeholderTextColor={COLORS.muted}
              style={styles.input}
            />
          </View>

          <Animated.View entering={ZoomIn.delay(300)}>
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: COLORS.primary }]} 
              onPress={handleSave} 
              disabled={saving}
            >
              <Text style={styles.buttonText}>{saving ? "Saving..." : "Save"}</Text>
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.cancel}>Batal</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: COLORS.bg },
  title: { fontSize: 22, fontWeight: "900", marginBottom: 16, color: COLORS.text },
  card: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    backgroundColor: COLORS.white,
  },
  label: { fontWeight: "800", marginBottom: 8, color: COLORS.text },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    backgroundColor: COLORS.white,
    color: COLORS.text,
    fontWeight: "600",
  },
  row: { flexDirection: "row", gap: 10, marginBottom: 16 },
  pill: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    flex: 1,
    alignItems: "center",
  },
  pillText: { fontWeight: "800", color: COLORS.text },
  pillTextActive: { color: "white" },
  pickerWrap: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    marginBottom: 16,
    overflow: "hidden",
    backgroundColor: COLORS.white,
  },
  button: {
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "white", fontWeight: "900", fontSize: 16 },
  cancel: {
    textAlign: "center",
    marginTop: 18,
    color: COLORS.muted,
    fontWeight: "700",
  },
});