import React from "react";
import HeaderText from "./headerText";
import MentorshipBox from "./mentorshipBox";
import { GoalsProps } from "@/interfaces";

const data: GoalsProps[] = [
  {
    img: "../assets/new/mentor.svg",
    header: "Become a Mentor ",
    text: "Share your experience and help shape the next generation of African tech talent.",
    buttonText: "Register as Mentor",
    buttonVariant: "#0A3F83",
  },
  {
    img: "../assets/new/mentee.svg",
    header: "Join as a Mentee",
    text: "Grow your skills with guidance from industry mentors and peers. ",
    buttonText: "Join as Mentee",
    buttonVariant: "#fff",
  },
];
const Mentorship = () => {
  return (
    <div className="my-14">
      <HeaderText
        header="Mentorship That Moves You Forward"
        text1="Our mentorship program connects passionate tech learners with experienced mentors across Africa."
        text2=" Whether you're looking to guide or grow, there’s a space for you."
      />
      <div className="flex flex-wrap gap-5 md:justify-between justify-center py-8">
        {data.map((Mentorship, index) => (
          <MentorshipBox key={index} {...Mentorship} />
        ))}
      </div>
    </div>
  );
};

export default Mentorship;
