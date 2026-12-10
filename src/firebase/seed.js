import { collection, getDocs, writeBatch, doc } from "firebase/firestore";
import { getDb } from "./config";
import { withTimeout } from "@/services/withTimeout";
import { slugify } from "@/services/products";
import team from "@/data/assistants.json";

// Productos que arrancan marcados como oferta
const OFFER_SLUGS_COUNT = 3;

// Carga los productos de public/data/products.json y el equipo
// de src/data/assistants.json en Firestore. Solo se usa una vez,
// cuando la colección "productos" está vacía.
export async function seedDatabase() {
  const db = getDb();

  const response = await fetch("/data/products.json");
  if (!response.ok) {
    throw new Error("No se pudo leer /data/products.json");
  }
  const products = await response.json();

  const batch = writeBatch(db);

  products.forEach((product, index) => {
    const ref = doc(collection(db, "productos"));
    batch.set(ref, {
      name: product.name,
      slug: product.slug || slugify(product.name),
      category: product.category || "",
      description: product.description || "",
      price: Number(product.price),
      stock: Number(product.stock ?? 0),
      badge: product.badge || null,
      image: product.image || "",
      oferta: index < OFFER_SLUGS_COUNT,
    });
  });

  const teamSnapshot = await withTimeout(getDocs(collection(db, "equipo")));
  if (teamSnapshot.empty) {
    team.forEach((member, index) => {
      const ref = doc(collection(db, "equipo"));
      batch.set(ref, { ...member, order: index });
    });
  }

  await withTimeout(batch.commit());
}
