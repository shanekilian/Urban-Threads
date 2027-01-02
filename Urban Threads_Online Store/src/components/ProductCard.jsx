import formatPrice from "../utils/formatPrice";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.imageURL} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{formatPrice(product.price)}</p>
    </article>
  );
}
