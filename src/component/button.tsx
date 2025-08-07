import { ButtonProps } from "@/interfaces";
import Link from "next/link";
import React from "react";

export default function Button({
  className,
  text,
  to,
  btn,
  link,
  links,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={` ${btn}`}>
      <Link href={links || "#"} className={`${link}`} target="_blank">
        <p
          className={`px-6 py-2 m-2 rounded-md inline-flex cursor-pointer justify-center hover:bg-opacity-80 hover:border transition ease-in-out duration-100 text-  text-xl my-4 hover:-translate-y-1 shadow-lg w-[100%] ${className}`}
        >
          {text}
          {children}
        </p>
      </Link>
    </button>
  );
}
