import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { Transaction } from "@/src/types/transaction";

export async function addTransaction(payload: Omit<Transaction, "id">) {
  const ref = await addDoc(collection(db, "transactions"), payload);
  return ref.id;
}

/**
 * ✅ MODE AMAN (anti-index error):
 * Ambil semua dokumen, filter by uid di client, lalu sort by createdAt.
 * Ini buat ngebuktiin data kebaca dulu.
 */
export async function getTransactions(uid: string) {
  const snap = await getDocs(collection(db, "transactions"));

  const items: Transaction[] = snap.docs
    .map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Transaction, "id">),
    }))
    .filter((t) => t.uid === uid)
    .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));

  return items;
}

export async function deleteTransaction(id: string) {
  await deleteDoc(doc(db, "transactions", id));
}

export async function updateTransaction(
  id: string,
  updates: Partial<Omit<Transaction, "id" | "uid">>
) {
  await updateDoc(doc(db, "transactions", id), updates);
}
