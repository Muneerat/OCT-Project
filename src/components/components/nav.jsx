import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/new/logo.svg";
import Button from "./button";

const menuLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "Events", path: "events" },
  { id: 3, name: "Blog", path: "blog" },
  { id: 4, name: "Mentorship", path: "mentorship" },
  { id: 4, name: "Contact", path: "contact" },
];

export default function Nav() {
  return (
    <nav className="text-white bg-[#0A3F83] w-full max-w-7xl my-10  px-5 flex items-center py- justify-between rounded-lg fixed z-10">
      <img src={Logo} alt="Logo" width={210} className="p-2" />

      <ul className="flex gap-4 p- ">
        {menuLinks.map((menuLink) => (
          <li key={menuLink.id}>
            <Link to={menuLink.path}>{menuLink.name}</Link>
          </li>
        ))}
      </ul>
      <Button className="bg-white text-[#0A3F83] py-4 ">
        Register for Event
      </Button>
    </nav>
  );
}
