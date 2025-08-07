import React from "react";
import GoalsBox from "./goalsBox";
import { GoalsProps } from "@/interfaces";

const data: GoalsProps[] = [
  {
    img: "../assets/new/community.svg",
    header: "Real Community",
    text: "Connect with peers, mentors, and collaborators.",
  },
  {
    img: "../assets/new/growth.svg",
    header: "Growth-Driven Programs",
    text: "Events and mentorship designed to help you level up. ",
  },
  {
    img: "../assets/new/vision.svg",
    header: "Africa-Focused Vision",
    text: "We’re building for our continent, not just in it. ",
  },
];
const CommunityGoals = () => {
  return (
    <div className="my-4 mx-4 ">
      <h1 className="font-semibold text-4xl text-center py-5">
        Africa’s Tech Voice Starts Here
      </h1>
      <div className="text-lg font-normal text-center">
        <p>
          We’re not just a community, we’re a launchpad for African tech talent.
        </p>
        <p>
          Through mentorship, events, and collaboration, we help you connect,
          build, and grow, together.
        </p>
      </div>

      <div className="flex flex-col md:flex-row flex-wrap md:justify-between gap-4 items-center py-8">
        {data.map((goal, index) => (
          <GoalsBox
            key={index}
            img={goal.img}
            header={goal.header}
            text={goal.text}
          />
        ))}
      </div>
    </div>
  );
};

export default CommunityGoals;
