import { Link, NavLink } from "react-router-dom";
import { User, House, ShoppingBag } from "lucide-react";
import logo from "../assets/Urban_Threads_Logo.png";

const categoryLinks = [
  { label: "Shoes", id: "sneakers" },
  { label: "Accessories", id: "accessories" },
  { label: "Hoodies", id: "hoodies" },
  { label: "T-Shirts", id: "t-shirts" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <img src={logo} alt="Urban Threads Logo" />
      </Link>

      <nav className="nav-categories">
        {categoryLinks.map((c) => (
          <Link key={c.id} to={`/#${c.id}`}>
            {c.label}
          </Link>
        ))}
      </nav>

      <nav className="nav-icons">
        <NavLink to="/login" aria-label="Account">
          <User size={22} strokeWidth={1.25} />
        </NavLink>
        <NavLink to="/" end aria-label="Home">
          <House size={22} strokeWidth={1.25} />
        </NavLink>
        <NavLink to="/cart" aria-label="Cart">
          <ShoppingBag size={22} strokeWidth={1.25} />
        </NavLink>
      </nav>
    </header>
  );
}
