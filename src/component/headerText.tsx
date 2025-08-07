import { HeaderTextProps } from "@/interfaces";
import React from "react";

const HeaderText = ({ header, text1, text2 }: HeaderTextProps) => {
  return (
    <div className="my-4 ">
      <h1 className="font-semibold text-4xl text-center py-5">{header}</h1>
      <div className="text-lg font-normal text-center">
        <p>{text1}</p>
        <p>{text2}</p>
      </div>
    </div>
  );
};

export default HeaderText;
