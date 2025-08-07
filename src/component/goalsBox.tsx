import { GoalsProps } from "@/interfaces";
import Image from "next/image";
import React from "react";

const GoalsBox = ({ header, text, img }: GoalsProps) => {
  return (
    <div className="flex flex-col text-center w-64 items-center">
      <Image
        src={img}
        alt="Community goals"
        width={70}
        height={80}
        className="flex py-3"
      />
      <h1 className="font-medium text-xl py-2">{header}</h1>
      <p>{text}</p>
    </div>
  );
};

export default GoalsBox;
