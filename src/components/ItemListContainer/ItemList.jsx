import ProductCard from "@/components/ui/products/ProductCard/ProductCard";

const ItemList = ({ products }) => (
  <div className="products-grid">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);

export default ItemList;
