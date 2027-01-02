import { Link } from "react-router-dom";
import { ChevronsRight } from "lucide-react";
import ProductCard from "./ProductCard";

export default function CategoryCarousel({ id, label, products }) {
  return (
    <section className="carousel" id={id}>
      <Link to={`/shop?category=${id}`} className="carousel-title">
        {label} <ChevronsRight size={18} strokeWidth={1.25} />
      </Link>

      <div className="carousel-track">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
