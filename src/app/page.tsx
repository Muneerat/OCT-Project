import Header from "@/component/header";
import Nav from "@/component/nav";
import Image from "next/image";
import homeHeader from "../../public/assets/new/homeheader.svg";
import Supporter from "@/component/supporter";
import CommunityGoals from "@/component/communityGoals";
import CommunityBuild from "@/component/communityBuild";
import Mentorship from "@/component/mentorship";
import Testimonial from "@/component/testimonial";
import Blog from "@/component/blog";
import Footer from "@/component/footer";

export default function Home() {
  return (
    <div className="m">
      <div className="mx-auto flex justify- max-w-7xl items-center bg-white z-100 p-4">
        <Nav />
        <div className=" mt-32">
          <Header
            headerText={
              <>
                Build. Connect. Grow, With Africa's <br /> Next-Gen Tech
                Community.
              </>
            }
            text="Join our events, mentorship programs, and movement driving innovation, one tech talent at a time."
            img={homeHeader}
            btn1="Reister for Event"
            btn2="Join as Mentor or Mentee"
          />
          <Supporter />
          <CommunityGoals />
          <CommunityBuild />
          <Mentorship />
          <Testimonial />
          <Blog />
        </div>
      </div>
      <Footer />
    </div>
  );
}
