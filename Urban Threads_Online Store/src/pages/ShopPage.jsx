import { useSearchParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";

const categories = [
  { label: "all", value: "" },
  { label: "shoes", value: "sneakers" },
  { label: "accesories", value: "accessories" },
  { label: "hoodies", value: "hoodies" },
  { label: "t-shirts", value: "t-shirts" },
];

export default function ShopPage() {
  const { products, loading, error } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  if (loading) return <p>loading products...</p>;
  if (error) return <p>{error}</p>;

  const visible = category
    ? products.filter((p) => p.category === category)
    : products;

  const selectCategory = (value) => {
    setSearchParams(value ? { category: value } : {});
  };

  return (
    <section>
      <h1 className="page-title">shop</h1>

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c.label}
            type="button"
            className={c.value === category ? "active" : ""}
            onClick={() => selectCategory(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
