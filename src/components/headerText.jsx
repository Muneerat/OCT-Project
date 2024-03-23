import React from "react";

const HeaderText = ({ text, className }) => {
  return (
    <div>
      <h1
        className={`font-extrabold md:text-4xl text-3xl py-4 text-[#070D22] ${className}`}
        data-aos="fade-up-right"
      >
        {text}
      </h1>
    </div>
  );
};

export default HeaderText;
