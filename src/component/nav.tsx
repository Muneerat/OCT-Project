"use client";
import React, { useState } from "react";
import Logo from "../../public/assets/new/logo.svg";
import Button from "./button";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
const menuLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "Events", path: "/events" },
  { id: 3, name: "Blog", path: "/blog" },
  { id: 4, name: "Mentorship", path: "/mentorship" },
  { id: 5, name: "Contact", path: "/contact" },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="text-white bg-[#0A3F83] w-full max-w-7xl my-10 mx-auto -top-10 px-5 flex items-center justify-between rounded-lg fixed z-10">
      {/* Logo */}
      <div className="flex items-center">
        <Image src={Logo} alt="Logo" width={210} className="p-2" />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        <ul className="flex gap-6">
          {menuLinks.map((menuLink) => (
            <li key={menuLink.id}>
              <Link
                href={menuLink.path}
                className={`hover:font-bold transition-all ${
                  router.pathname === menuLink.path ? "font-bold underline" : ""
                }`}
              >
                {menuLink.name}
              </Link>
            </li>
          ))}
        </ul>
        <Button
          className="bg-white text-[#0A3F83] py-2 px-4"
          links="https://forms.gle/vY6TrDcRpRNQkhBP9"
        >
          Register for Event
        </Button>
      </div>

      {/* Mobile Hamburger Button */}
      <div className="md:hidden">
        <button
          onClick={toggleMenu}
          className="text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0A3F83] p-4 rounded-b-lg shadow-lg">
          <ul className="flex flex-col gap-4">
            {menuLinks.map((menuLink) => (
              <li key={menuLink.id}>
                <Link
                  href={menuLink.path}
                  className={`block py-2 hover:font-bold ${
                    router.pathname === menuLink.path
                      ? "font-bold underline"
                      : ""
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {menuLink.name}
                </Link>
              </li>
            ))}
            <li>
              <Button className="w-full bg-white text-[#0A3F83] py-2">
                Register for Event
              </Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
