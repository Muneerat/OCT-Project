import React from "react";
import Logo from "../assets/logo.png";
import Pic1 from "../assets/pic1.jpeg";
import Pic3 from "../assets/pic3.png";
import Pic4 from "../assets/pic4.jpeg";
import Pic5 from "../assets/pic5.png";
import backgroundImage from "../assets/bg-image.png";
import About from "../assets/About.png";
import TechField from "../assets/Tech.png";
import Images from "../components/Image";
import ListItem from "../components/list";
import Button from "../components/button";
import ListItems from "../components/listItems";
import CountdownTimer from "../components/CountDown";
import Nav from "../components/nav";
import Header from "../components/header";
import homeHeader from "../assets/new/homeheader.svg";

const Home = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className="mx-auto flex justify-center max-w-7xl items-center bg-white z-100">
      <div className=" mx-auto font-sans">
        <Nav />
        <div className=" mt-44">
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
        </div>
        <div className=" max-w-screen-2xl mx-auto p- z-0 ">
          {/* Home section */}
          <div className="md:flex justify-between  p-5 md:p-7 z-[-10] mt-2 max-w- mx-auto gap-10">
            <div className=" md:w-3/6 flex flex-col justify-center p-4 ">
              {/* <HeaderText text="Accelerate Your Success in Tech With Our 12 Weeks Program." /> */}
              <p>
                Are you ready to become the next expert in your field of tech in
                a very short period of time? Our mentor-mentee program is
                designed to enhance your tech skill through a tailored and
                structured guidance and collaboration.
              </p>
              <div className="flex md:flex-row flex-col w-full ">
                <Button
                  text="Register as Mentee!"
                  className="w-full md:w-fit bg-[#1880de]"
                  btn="cursor-not-allowed"
                  link="pointer-events-none"
                />
                <Button
                  text="Volunteer as Mentor !"
                  className=" w-full md:w-fit bg-[#1880de]"
                  btn="cursor-not-allowed"
                  link="pointer-events-none"
                />
              </div>
            </div>
            <div className="md:w-3/6 flex justify-center items-center m:">
              <Images image={Pic1} alt="" className="md:" />
            </div>
          </div>
          {/* Reg  section */}
          <div className="">
            <CountdownTimer />
          </div>
          <section
            className="w-full bg-repeat bg-auto md:p-9 p-7"
            style={{
              backgroundImage: `linear-gradient(rgba(238,238,238,0.5), rgba(238,238,238,0.5)), url(${backgroundImage})`,
              height: "auto",
            }}
          >
            <div className="max-w-7xl m-auto">
              {/* About section */}
              <div className="md:flex my- gap-10">
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                  {/* <HeaderText text="About the Program" /> */}
                  <p>
                    The program is a mentor-mentee structured program that
                    allows you learn directly from an expert who has walked the
                    path you are trying master.
                  </p>
                  <p className="py-2">
                    Whether you are an enthusiast, beginner, or intermediate,
                    this program will help you get to your desired level in a
                    short period of time while avoiding unnecessary mistakes
                    because your mentor will be there to guide you.
                  </p>

                  <p>
                    You'll also join a vibrant group of individuals who share
                    same passion for tech and determination to succeed. Our
                    supportive environment promotes creativity, inclusion, and
                    growth.
                  </p>

                  <p className="py-2">
                    Each cohort runs for 3 months (12 weeks), providing ample
                    time for meaningful interactions and significant progress in
                    your chosen tech field.
                  </p>
                </div>
                <div className="md:w-3/6 flex justify-center">
                  <img src={About} alt="" className="md:w-7/12 p-4" />
                </div>
              </div>
              {/* Tech Fields section*/}
              <div className="md:flex my- gap-10">
                <div className=" md:w-3/6 flex flex-col justify-center p- order-1">
                  {/* <HeaderText text="Tech Fields for the Program" /> */}
                  <ul>
                    <ListItems text="Cyber Security" />
                    <ListItems text="Front-end Development" />
                    <ListItems text="Back-end Programming" />
                    <ListItems text="UI/UX" />
                    <ListItems text="Data Science" />
                    <ListItems text="Machine Learning" />
                    <ListItems text="Data Engineering" />
                    <ListItems text="Video Editing" />
                    <ListItems text="Graphics Design" />
                  </ul>
                </div>
                <div className="md:w-3/6 flex justify-center order-2">
                  <Images
                    image={TechField}
                    alt=""
                    className="md:p-4 md:w-4/5"
                  />
                </div>
              </div>
              {/* Mentor Requirements section */}
              <div className="flex flex-col md:flex-row my- gap-10">
                <div className="md:w-3/6 flex max-[768px]:order-2 pt-10">
                  <Images image={Pic3} alt="" />
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p- max-[768px]:order-1">
                  {/* <HeaderText text="Mentor Requirements" /> */}
                  <ListItem text="Minimum of 2 years of professional experience in the chosen tech field." />
                  <ListItem text="Willingness to commit at least 2 hours per week for mentorship sessions." />
                  <ListItem text="Should have started their career in tech and not be a complete beginner." />
                  <ListItem text="Ability to provide guidance, support, and constructive feedback." />
                  <ListItem text="Maximum of 5 mentees per mentor to ensure quality engagement." />
                </div>
              </div>
              {/* Mentee Requirements */}
              <div className="md:flex  my- gap-10">
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                  {/* <HeaderText text=" Mentee Requirements" /> */}
                  <ListItem text="An indigene of Offa, Kwara State" />
                  <ListItem text="Basic understanding of the chosen tech field." />
                  <ListItem text="Commitment to invest at least 5 hours per week in learning and completing assignments." />
                  <ListItem text="Willingness to actively participate in mentorship sessions and seek guidance." />
                  <ListItem text="Regular attendance in group check-ins and discussions." />
                </div>
                <div className="md:w-3/6 flex justify-center p-6">
                  <Images image={Pic4} alt="" />
                </div>
              </div>
              {/* What to Expect */}

              <div className="flex flex-col md:flex-row  my- gap-10">
                <div className="md:w-3/6 flex  max-[768px]:order-2">
                  <Images image={Pic5} alt="" />
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p- max-[768px]:order-1">
                  {/* <HeaderText text="What to Expect" /> */}
                  <ListItem text="Tailored and structured learning, depending on your level." />
                  <ListItem text="Mastery or close to mastery of the chosen tech field at the end of the cohort." />
                  <ListItem text="Live sessions with experts." />
                </div>
              </div>
            </div>
          </section>
          <div className="p-12 bg-white md:w-8/12 flex flex-col justify-center items-center mx-auto text-center">
            <h1 className=" font-extrabold text-2xl md:text-4xl py-2 text-[#070D22]  ">
              Embrace your power & potential.{" "}
            </h1>
            <Button
              text="Join us today!"
              className="bg-[#070D22]"
              btn="cursor-not-allowed"
              link="pointer-events-none"
            />
          </div>
        </div>
        <footer className="bg-[#070D22] text-white text-center text-xl p-4">
          © Offa Tech Community {currentYear}.
        </footer>
      </div>
    </div>
  );
};

export default Home;
