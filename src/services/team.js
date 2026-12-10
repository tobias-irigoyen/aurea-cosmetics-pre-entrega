import { collection, getDocs } from "firebase/firestore";
import { getDb } from "@/firebase/config";
import { withTimeout } from "./withTimeout";

export async function getTeam() {
  const snapshot = await withTimeout(getDocs(collection(getDb(), "equipo")));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
