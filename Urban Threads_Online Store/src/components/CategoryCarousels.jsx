import { useState } from "react";
import { ChevronsDown, ChevronsUp } from "lucide-react";
import useProducts from "../hooks/useProducts";
import CategoryCarousel from "./CategoryCarousel";

const categories = [
  { label: "shoes", value: "sneakers" },
  { label: "accessories", value: "accessories" },
  { label: "hoodies", value: "hoodies" },
  { label: "t-shirts", value: "t-shirts" },
];

const [firstCategory, ...otherCategories] = categories;

export default function CategoryCarousels() {
  const { products, loading, error } = useProducts();
  const [showAll, setShowAll] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const productsFor = (value) =>
    products.filter((p) => p.category === value).slice(0, 5);

  return (
    <>
      <CategoryCarousel
        id={firstCategory.value}
        label={firstCategory.label}
        products={productsFor(firstCategory.value)}
      />

      <div
        className={`carousel-extra ${showAll ? "open" : ""}`}
        inert={!showAll}
      >
        <div className="carousel-extra-inner">
          {otherCategories.map((c) => (
            <CategoryCarousel
              key={c.value}
              id={c.value}
              label={c.label}
              products={productsFor(c.value)}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="view-more"
        onClick={() => setShowAll((prev) => !prev)}
      >
        {showAll ? "View less" : "View more"}
        {showAll ? (
          <ChevronsUp size={18} strokeWidth={1.25} />
        ) : (
          <ChevronsDown size={18} strokeWidth={1.25} />
        )}
      </button>
    </>
  );
}
