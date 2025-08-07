import React from "react";
import BlogBox from "./blogBox";
import OCT from "../../public/assets/new/otc.jpg";
import OCT1 from "../../public/assets/new/otc1.jpg";
import OCT2 from "../../public/assets/new/otc2.jpg";

const Blog = () => {
  return (
    <div>
      <h1 className="font-semibold md:text-6xl text-3xl  pt-16 text-center">
        Latest from the OTC Blog
      </h1>
      <p className="md:w-120 flex justify-center mx-auto py-8 text-center">
        Stay informed with stories, insights, and updates from our community and
        beyond.
      </p>
      <div className="md:grid grid-cols-4 flex md:justify-between mx-auto justify-center items-cente md:w-full w-3/4 flex-wrap w- gap-6">
        <BlogBox
          link="https://www.instagram.com/p/DLm-ABENDbH/?igsh=d3p5ZmEwejdnaThx"
          name=""
          text="Innovation, 🧠Learning, 💡Collaboration all in one powerful event."
          date="July 2, 2025"
          title="Offa Tech Summit is HERE!"
          img={OCT1}
        />
        <BlogBox
          link="https://x.com/Tech_of_offa/status/1953022034646098009"
          name=""
          text="The Arduino Cup Hackathon kicks off, 5 days of tech, teamwork, and transformation. Young innovators, it’s your time to build the future!"
          date="August 2, 2025"
          title="🚨 OFFA TECH SUMMIT 2025 🚨"
          img={OCT}
        />
        <BlogBox
          link="https://www.facebook.com/NewsbulletinNigeria/posts/offa-tech-community-sets-for-tech-summit-pre-summit-hackathon-for-schoolsthe-off/720387814080248/"
          text="The Offa Technology Community (OTC) has announced dates for its much-anticipated technology summit. "
          name=""
          date="July 1, 2025"
          title="Offa Tech Community Sets For Tech Summit,"
          img={OCT}
        />
        <BlogBox
          link="https://www.linkedin.com/posts/offa-technology-community_meet-offa-technology-community-our-mission-activity-7334928640834482176-4vva"
          name=""
          text="At Offa Tech Community, we believe technology is more than tools and code  it’s a force for transformation."
          date="June 10, 2025"
          title=" Welcome to Offa Tech Community on LinkedIn"
          img={OCT2}
        />
      </div>
    </div>
  );
};

export default Blog;
