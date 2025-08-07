import React from "react";
import Button from "./button";

const CommunityBuild = () => {
  return (
    <div className="bg-[#240606] text-center text-white md:p-32 p-5 flex flex-col items-center my-4">
      <h1 className=" font-semibold text-2xl py-3">
        Let’s Meet, Build & Learn
      </h1>
      <p>Beginner Dev Bootcamp, Learn how to build real-world projects.</p>
      <div className=" md:space-x-6">
        <Button
          className="bg-[#0A3F83] py-3"
          links="https://forms.gle/vY6TrDcRpRNQkhBP9"
        >
          Register Now!
        </Button>
        <Button className="bg-white py-3 text-[#0A3F83]">
          See Past events
        </Button>
      </div>
    </div>
  );
};

export default CommunityBuild;
