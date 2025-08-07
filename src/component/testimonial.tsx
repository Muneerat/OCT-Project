import React from "react";
import Button from "./button";
import TestimonialBox from "./testimonialBox";

const Testimonial = () => {
  return (
    <div className="flex md:justify-between justify-center flex-wrap">
      <div className="md:w-1/2  md:block flex justify-center md:justify-start flex-col mb-8">
        <h1 className="font-semibold md:text-6xl text-4xl text-center md:text-left py-5">
          Voices from the <span className="text-[#0A3F83]">Community</span>
        </h1>
        <p className="md:w-120 flex mx-auto md:mx-0 justify-center items-center md:py-8 py-4 text-center md:text-left">
          Hear what our members, volunteers, and participants have to say about
          their journey with Offa Tech Community (OTC).
        </p>
        <Button className="bg-white border py-4 w-fit border-[#0A3F83] text-[#0A3F83]">
          Join as Mentor or Mentee
        </Button>
      </div>
      <div className="md:w-1/2 flex flex-col gap-5 justify-center items-center mb-8">
        <TestimonialBox
          name="Tunde – Volunteer Coordinator"
          text="Volunteering at OTC changed my outlook. I developed leadership skills and made lasting connections."
        />
        <TestimonialBox
          name="Zaynab – Backend Dev Intern"
          text="OTC gave me the exposure I needed. The hands-on sessions and peer support are next-level!"
          className="md:ml-34"
        />
        <TestimonialBox
          name="Kareem – UI Designer"
          text="Joining OTC helped me find clarity in my tech path.I went from confused to confident in just a few weeks!s"
        />
        <TestimonialBox
          name="Fatimah – Data Analyst Intern"
          text="OTC gave me the confidence to speak, share ideas, and break into tech. I finally felt seen and supported."
          className="md:ml-34"
        />
      </div>
    </div>
  );
};

export default Testimonial;
