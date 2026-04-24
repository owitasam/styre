import React, { useState } from "react";
import { FaOpencart } from "react-icons/fa";
import { IoMdSearch, IoMdPerson } from "react-icons/io";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Shop", link: "/shop" },
    { name: "About", link: "/" },
    { name: "Contact", link: "/" },
    { name: "Admin", link: "/admin" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    setSearchQuery("");
  };

  return (
    <div className="sticky top-0 z-50 flex justify-around mx-auto bg-bg-primary w-full text-white p-2 items-center h-16 md:h-18 shadow">
      <div>
        <a href="#">
          <img src="/logoSM.png" alt="STYRE Logo" className="w-16" />
        </a>
      </div>
      <div className="md:flex gap-3 text-md font-light hidden font-Montserrat">
        {navItems.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            className="hover:text-text-muted transition duration-300"
          >
            {item.name}
          </Link>
        ))}
      </div>
      <div className="hidden md:flex gap-5 text-2xl items-center">
        {searchOpen ? (
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="px-3 py-1 rounded text-text-primary text-sm w-40 focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="ml-2 hover:text-text-muted transition duration-300"
            >
              <IoMdSearch />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="ml-2 hover:text-text-muted transition duration-300"
            >
              ✕
            </button>
          </form>
        ) : (
          <>
            <button
              onClick={() => setSearchOpen(true)}
              className="cursor-pointer hover:text-text-muted transition duration-300"
            >
              <IoMdSearch />
            </button>
            <button className="cursor-pointer hover:text-text-muted transition duration-300">
              <FaOpencart />
            </button>
            <button className="cursor-pointer hover:text-text-muted transition duration-300">
              <IoMdPerson />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
