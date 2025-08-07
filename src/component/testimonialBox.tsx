import { TextProps } from "@/interfaces";
import React from "react";

const TestimonialBox = ({ text, name, className }: TextProps) => {
  return (
    <div
      className={`bg-[#1A73E81A] flex items-center md:w-5/6 py-3 pl-3 rounded-lg space-x-4 ${className}`}
    >
      <div className="md:h-12 md:w-12  bg-gray-500 rounded-full flex items-center justify-center"></div>
      <div className="md:w-110">
        <h2 className="text-[#333333] font-semibold text-base">{name}</h2>
        <p className="text-[#7B7B7B] text-sm">{text}</p>
      </div>
    </div>
  );
};

export default TestimonialBox;
