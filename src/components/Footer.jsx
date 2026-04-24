import React from "react";
import logo from "/logoSM.png";
import { Link } from "react-router-dom";
import { FaInstagramSquare, FaGithubSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const navItems = [
  { name: "Home", link: "/" },
  { name: "Shop", link: "/shop" },
  { name: "About", link: "/" },
  { name: "Contact", link: "/" },
  { name: "Admin", link: "/admin" },
];

const Footer = () => {
  return (
    <footer className="bg-bg-primary text-white py-6 px-6 w-full rounded-t-2xl">
      <div className="grid md:grid-cols-3  w-full">
        <div className="flex">
          <img className="h-16 w-16 -rotate-90 " src={logo} alt="Styre Logo" />
        </div>

        {/* center footer */}
        <div>
          {/* Navigation */}
          <div className="flex flex-col items-center justify-center">
            <h5 className="flex font-bol font-Lato mx-auto mb-1">PAGES</h5>

            <div className="flex gap-2 text-md font-light font-lato pt-0.5 text-sm items-center justify-center">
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
          </div>

          {/* Privacy */}
          <div className=" text-center mt-4">
            <a
              href="/privacy"
              className="text-sm text-gray-400 hover:text-gray-200 mx-2"
            >
              Privacy Policy{" "}
            </a>
            <a
              href="/terms"
              className="text-sm text-gray-400 hover:text-gray-200 mx-2"
            >
              Terms of Service
            </a>
          </div>
          {/* Rights */}
          <div className="text-center font-lato mt-2 text-sm text-gray-400">
            <p>&copy; 2026 Styre. All rights reserved.</p>
            <p>Designed by owitasam</p>
          </div>
        </div>
        {/* Social Media */}
        <div className=" flex flex-col gap-1 items-end mt-4 ">
          <a
            href="https://twitter.com"
            className="text-2xl text-gray-400 hover:text-gray-200 mx-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaSquareXTwitter />
          </a>
          <a
            href="https://github.com/owitasam"
            className="text-2xl text-gray-400 hover:text-gray-200 mx-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithubSquare />
          </a>
          <a
            href="https://instagram.com"
            className="text-2xl text-gray-400 hover:text-gray-200 mx-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagramSquare />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
