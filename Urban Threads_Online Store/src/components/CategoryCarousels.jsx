import useProducts from "../hooks/useProducts";
import CategoryCarousel from "./CategoryCarousel";

const categories = [
  { label: "shoes", value: "sneakers" },
  { label: "accessories", value: "accessories" },
  { label: "hoodies", value: "hoodies" },
  { label: "t-shirts", value: "t-shirts" },
];

export default function CategoryCarousels() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const shown = categories.slice(0, 1);

  return (
    <>
      {shown.map((c) => (
        <CategoryCarousel
          key={c.value}
          id={c.value}
          label={c.label}
          products={products.filter((p) => p.category === c.value).slice(0, 5)}
        />
      ))}
    </>
  );
}
