import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "../../public/assets/new/homeheader.svg";
import { BlogProps } from "@/interfaces";

const BlogBox = ({ link, title, text, date, name, img }: BlogProps) => {
  return (
    <div className="flex justify-center items-cente md:p-6 md:w-full ">
      <Link href={link} target="_blank" rel="noopener noreferrer">
        <Image src={img} alt="blog image" width={280} height={280} />
        <h1 className="pt-4 pb-2 font-semibold text-[#333333] text-base">
          {title}
        </h1>
        <p className="text-[#7B7B7B] text-sm ">{text}</p>
        <div className="flex my-5 gap-4">
          {/* <div className="h-12 w-12 bg-gray-500 rounded-full flex items-center justify-center"></div> */}
          <div>
            <h1 className="text-[#333333] text-base font-semibold">{name}</h1>
            <p className="text-[#7B7B7B] text-sm">{date}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BlogBox;
