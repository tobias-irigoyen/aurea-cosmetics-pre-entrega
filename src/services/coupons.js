import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { getDb } from "@/firebase/config";
import { withTimeout } from "./withTimeout";

const COLLECTION = "cupones";

export async function getCoupons() {
  const snapshot = await withTimeout(getDocs(collection(getDb(), COLLECTION)));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => a.code.localeCompare(b.code));
}

export async function createCoupon({ code, discount, expiresAt }) {
  const ref = await withTimeout(
    addDoc(collection(getDb(), COLLECTION), {
      code: code.trim().toUpperCase(),
      discount: Number(discount),
      expiresAt: expiresAt || null,
      createdAt: serverTimestamp(),
    })
  );
  return ref.id;
}

export async function deleteCoupon(id) {
  await withTimeout(deleteDoc(doc(getDb(), COLLECTION, id)));
}
