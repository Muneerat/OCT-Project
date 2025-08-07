import { GoalsProps } from "@/interfaces";
import React from "react";
import Image from "next/image";
import Button from "./button";

const MentorshipBox = ({
  header,
  text,
  img,
  buttonVariant = "#0A3F83",
  buttonText = "Learn More",
}: GoalsProps) => {
  return (
    <div className="border-2 rounded-2xl border-[#0A3F83] shadow md:p-20 p-8 md:w-[48%] flex flex-col items-center">
      <div className="flex flex-col text-center w-84 items-center mb-7">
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
      <Button className="py-4 bg-[#0A3F83] text-white" variant="#fff">
        {buttonText}
      </Button>
    </div>
  );
};

export default MentorshipBox;
