import React from "react";
import star from "../assets/new/star.svg";
import Button from "./button";

const Header = ({ text, className, headerText, img, btn1, btn2 }) => {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="w-[48%]">
        <div className="flex gap-2 bg-[#1A73E833] text-[#0A3F83] rounded-full py-3 px-3 w-fit">
          <img src={star} alt="star" width={22} />
          <p className=" text-base">
            Network with Founders, Builders, and Dreamers
          </p>
        </div>
        <h1
          className={` font-semibold md:text-6xl text-3xl py-7 text-[#333333] ${className}`}
          data-aos="fade-up-right"
        >
          {headerText}
        </h1>
        <p className=" text-[#333333] text-lg">{text}</p>
        <div className="gap-5 flex ">
          <Button className="text-white bg-[#0A3F83] py-3">{btn1}</Button>
          <Button className="border-2 border-[#0A3F83] text-[#0A3F83] py-2.5">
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
      <div className="w-[48%] flex justify-end">
        <img src={img} alt="header image" className="w-5/6" />
      </div>
    </div>
  );
};

export default Header;
