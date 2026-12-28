import useProducts from "../hooks/useProducts";

export default function ShopPage() {
  const { products, loading, error } = useProducts();

  return <h1>Shop ({products.length} products)</h1>;
}
