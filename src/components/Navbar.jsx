import { useContext, useState } from "react";
import { FaOpencart } from "react-icons/fa";
import { IoMdPerson, IoMdSearch } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext.jsx";
import AuthContext from "../context/AuthContext.jsx";

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount, openCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Shop", link: "/shop" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/about#contact" },
    { name: "Admin", link: "/admin" },
  ];

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setSearchOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-primary text-white shadow">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="STYRE home">
          <img src="/logoSM.png" alt="STYRE" className="w-14" />
        </Link>
        <nav className="hidden items-center gap-6 font-Montserrat text-sm md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className="transition duration-300 hover:text-accent"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="w-36 rounded border border-border bg-bg-secondary px-3 py-2 text-sm text-white focus:border-accent focus:outline-none sm:w-48"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="px-1 text-xl text-text-secondary hover:text-white"
              >
                ×
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="text-2xl transition hover:text-accent"
            >
              <IoMdSearch />
            </button>
          )}
          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="relative inline-flex text-2xl transition hover:text-accent"
          >
            <FaOpencart />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
          <Link
            to="/account"
            aria-label={user ? `Account for ${user.name}` : "Sign in or create an account"}
            title={user ? user.name : "Account"}
            className="hidden text-2xl transition hover:text-accent md:inline-flex"
          >
            <IoMdPerson />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="rounded border border-border px-3 py-1 text-sm md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="flex flex-col border-t border-border bg-bg-primary px-6 py-3 font-Montserrat text-sm md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              onClick={() => setMenuOpen(false)}
              className="border-b border-border py-3 last:border-0"
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/account"
            onClick={() => setMenuOpen(false)}
            className="border-b border-border py-3 last:border-0"
          >
            My account
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
