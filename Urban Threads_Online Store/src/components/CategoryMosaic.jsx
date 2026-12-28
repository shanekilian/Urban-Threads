import { Link } from "react-router-dom";
import shoesImg from "../assets/cat-shoes.jpg";
import accessoriesImg from "../assets/cat-accessories.jpg";
import tshirtsImg from "../assets/cat-tshirts.jpg";
import hoodiesImg from "../assets/cat-hoodies.jpg";
import allImg from "../assets/cat-all.jpg";

const cards = [
  {
    label: "shoes",
    to: "/shop?category=sneakers",
    img: shoesImg,
    slot: "card-shoes",
  },
  {
    label: "accessories",
    to: "/shop?category=accessories",
    img: accessoriesImg,
    slot: "card-accessories",
  },
  {
    label: "t-shirts",
    to: "/shop?category=t-shirts",
    img: tshirtsImg,
    slot: "card-tshirts",
  },
  {
    label: "hoodies",
    to: "/shop?category=hoodies",
    img: hoodiesImg,
    slot: "card-hoodies",
  },
  { label: "shop eveything", to: "/shop", img: allImg, slot: "card-all" },
];

export default function CategoryMosaic() {
  return (
    <section className="mosaic">
      {cards.map((c) => (
        <Link key={c.label} to={c.to} className={`mosaic-card ${c.slot}`}>
          <img src={c.img} alt={c.label} />
          <span>{c.label}</span>
        </Link>
      ))}
    </section>
  );
}
