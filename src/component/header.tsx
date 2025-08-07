import React from "react";
import star from "../../public/assets/new/star.svg";
import Button from "./button";
import { HeaderProps } from "@/interfaces";
import Image from "next/image";

const Header = ({
  text,
  className,
  headerText,
  img,
  btn1,
  btn2,
}: HeaderProps) => {
  return (
    <div className="flex md:flex-row flex-col items-center md:justify-between justify-center gap-10 ">
      <div className="md:w-[48%] flex flex-col md:mx-0 mx-auto md:text-left text-center">
        <div className="flex gap-2 bg-[#1A73E833] text-[#0A3F83] rounded-full py-3 px-3 w-fit items-center md:mx-0 mx-auto">
          <Image src={star} alt="star" width={22} />
          <p className=" md:text-base text-sm ">
            Network with Founders, Builders, and Dreamers
          </p>
        </div>
        <h1
          className={` font-semibold md:text-6xl text-4xl py-7 text-[#333333] ${className}`}
          data-aos="fade-up-right"
        >
          {headerText}
        </h1>
        <p className=" text-[#333333] text-lg ">{text}</p>
        <div className="md:gap-5 flex flex-col md:flex-row">
          <Button
            className="text-white bg-[#0A3F83] py-3"
            links="https://forms.gle/vY6TrDcRpRNQkhBP9"
          >
            {btn1}
          </Button>
          <Button
            className="border-2 border-[#0A3F83] text-[#0A3F83] py-2.5"
            link=""
          >
            {btn2}
          </Button>
        </div>
      </div>
      {/* <h1
        className={`font-extrabold md:text-4xl text-3xl py-4 text-[#070D22] ${className}`}
        data-aos="fade-up-right"
      >
        {text}
      </h1> */}
      <div className="md:w-[48%]  flex md:justify-end justify-center">
        <Image src={img} alt="header image" className="md:w-5/6  " />
      </div>
    </div>
  );
};

export default Header;
