import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  limit,
} from "firebase/firestore";
import { getDb } from "@/firebase/config";
import { withTimeout } from "./withTimeout";

const COLLECTION = "productos";

const productsRef = () => collection(getDb(), COLLECTION);

const mapDoc = (snapshot) => ({ id: snapshot.id, ...snapshot.data() });

const byName = (a, b) => (a.name || "").localeCompare(b.name || "");

export const slugify = (text) =>
  text
    .toString()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Normaliza los datos antes de guardarlos
const toFirestore = (product) => ({
  name: product.name.trim(),
  slug: product.slug?.trim() ? slugify(product.slug) : slugify(product.name),
  category: product.category.trim(),
  description: product.description?.trim() || "",
  price: Number(product.price),
  stock: Number(product.stock),
  badge: product.badge?.trim() || null,
  image: product.image.trim(),
  oferta: Boolean(product.oferta),
});

export async function getProducts() {
  const snapshot = await withTimeout(getDocs(productsRef()));
  return snapshot.docs.map(mapDoc).sort(byName);
}

export async function getProductsOnSale() {
  const q = query(productsRef(), where("oferta", "==", true));
  const snapshot = await withTimeout(getDocs(q));
  return snapshot.docs.map(mapDoc).sort(byName);
}

export async function getProductBySlug(slug) {
  const q = query(productsRef(), where("slug", "==", slug), limit(1));
  const snapshot = await withTimeout(getDocs(q));
  return snapshot.empty ? null : mapDoc(snapshot.docs[0]);
}

export async function getProductById(id) {
  const snapshot = await withTimeout(getDoc(doc(getDb(), COLLECTION, id)));
  return snapshot.exists() ? mapDoc(snapshot) : null;
}

export async function createProduct(product) {
  const ref = await withTimeout(addDoc(productsRef(), toFirestore(product)));
  return ref.id;
}

export async function updateProduct(id, product) {
  await withTimeout(updateDoc(doc(getDb(), COLLECTION, id), toFirestore(product)));
}

export async function deleteProduct(id) {
  await withTimeout(deleteDoc(doc(getDb(), COLLECTION, id)));
}
