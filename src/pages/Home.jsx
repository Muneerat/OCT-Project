import React from 'react';
import Logo from '../assets/logo.png';
import Pic1 from '../assets/pic1.jpeg';
import Pic3 from '../assets/pic3.png';
import Pic4 from '../assets/pic4.jpeg';
import Pic5 from '../assets/pic5.png';
import backgroundImage from '../assets/bg-image.png';
import About from '../assets/About.png';
import TechField from '../assets/Tech.png';
import Images from '../components/Image';
import { IoMdArrowDropright } from "react-icons/io";
import ListItem from '../components/list';
import HeaderText from '../components/headerText';
import Button from '../components/button';
 

const Home = () => {

    const currentYear = new Date().getFullYear();
    return (
        <div className='max-w-screen-2xl mx-auto font-sans'>
        <div className=" max-w-screen-2xl mx-auto p- ">
        <div className=' shadow-xl '>
        <img src={Logo} alt='Logo' width={110} className="ml-5 p-2" />
        </div>
           
            {/* Home section */}
            <div className='md:flex justify-between  p-5 md:p-7 z-[-10] mt-2 max-w- mx-auto gap-10' >
                <div className=" md:w-3/6 flex flex-col justify-center p-4 ">
                <HeaderText text="Accelerate Your Success in Tech With Our 16 Weeks Program." /> 
                   <p>
                   Are you ready to become the next expert in your field of tech in a very short period of time? Our mentor-mentee program is designed to enhance your tech skill through a tailored and structured guidance and collaboration. 
                   </p>
                   <div className='flex md:flex-row flex-col w-full '>
                   <Button text='Register as Mentee!' className='w-full md:w-fit'/> 
                   <Button text='Volunteer as Mentor !' className='bg-[#] bg-[#070D22] w-full md:w-fit'/>
                   </div>
                  
                </div>
                <div className="md:w-3/6 flex justify-center items-center m:">
                <Images image={Pic1} alt='' className='md:'/> 
                </div>
            </div>
            <section className='w-full bg-repeat bg-auto md:p-9 p-7'  style={{
            backgroundImage: `linear-gradient(rgba(238,238,238,0.5), rgba(238,238,238,0.5)), url(${backgroundImage})`,
            height: "auto",
          }}>
          <div className='max-w-7xl m-auto'>
              {/* About section */}
               <div className='md:flex my- gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                <HeaderText text="About the Program" /> 
                   <p>The program is a mentor-mentee structured program that allows you learn directly from 
                   an expert who has walked the path you are trying master.
                </p>
                  <p className='py-2'>Whether you are an enthusiast, beginner, or intermediate, this program will 
                  help you get to your desired level in a short period of time while avoiding unnecessary mistakes 
                  because your mentor will be there to guide you.</p>

                  <p>You'll also join a vibrant group of individuals who share same passion for tech and determination to succeed. 
                  Our supportive environment promotes creativity, inclusion, and growth.</p>

                  <p className='py-2'>Each cohort runs for 3 months (12 weeks), providing ample time for meaningful interactions 
                  and significant progress in your chosen tech field.</p>


                </div>
                <div className="md:w-3/6 flex justify-center">
                    <img src={About} alt='' className="md:w-7/12 p-4" />
                </div>
            </div>
            {/* Tech Fields section*/}
            <div className='md:flex my- gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p- order-1">
                <HeaderText text="Tech Fields for the Program" /> 
                   <ul>
                   <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Cyber Security</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Front-end Development</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Back-end Programming</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>UI/UX</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Data Science</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Machine Learning</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Data Engineering</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Video Editing</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={35} className='text-[#519364]'/> </span>
                  <span className='py-1'>Graphics Design</span>
                  </li>
                   </ul>
                </div>
                  <div className="md:w-3/6 flex justify-center order-2">
                 <Images image={TechField} alt='' className="md:p-4 md:w-4/5"/> 
                </div>
            </div>
           {/* Mentor Requirements section */}
            <div className='flex flex-col md:flex-row my- gap-10'>
            <div className="md:w-3/6 flex max-[768px]:order-2 pt-10">
                 <Images image={Pic3} alt='' /> 
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p- max-[768px]:order-1">
                <HeaderText text="Mentor Requirements" /> 
                   <ListItem text="Minimum of 2 years of professional experience in the chosen tech field." /> 
                   <ListItem text="Willingness to commit at least 2 hours per week for mentorship sessions." /> 
                   <ListItem text="Should have started their career in tech and not be a complete beginner." /> 
                   <ListItem text="Ability to provide guidance, support, and constructive feedback." /> 
                   <ListItem text="Maximum of 5 mentees per mentor to ensure quality engagement." /> 
                </div>
            </div>
            {/* Mentee Requirements */}
            <div className='md:flex  my- gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                <HeaderText text=" Mentee Requirements" /> 
                   <ListItem text="An indigene of Offa, Kwara State" /> 
                   <ListItem text="Basic understanding of the chosen tech field." /> 
                   <ListItem text="Commitment to invest at least 5 hours per week in learning and completing assignments." /> 
                   <ListItem text="Willingness to actively participate in mentorship sessions and seek guidance." /> 
                   <ListItem text="Regular attendance in group check-ins and discussions." /> 
                </div>
                <div className="md:w-3/6 flex justify-center p-6">
                 <Images image={Pic4} alt='' /> 
                </div>
              
            </div>
                    {/* What to Expect */}

            <div className='flex flex-col md:flex-row  my- gap-10'>
            <div className="md:w-3/6 flex  max-[768px]:order-2">
                 <Images image={Pic5} alt='' />  
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p- max-[768px]:order-1">
                <HeaderText text="What to Expect" /> 
                   <ListItem text="Tailored and structured learning, depending on your level." /> 
                   <ListItem text="Mastery or close to mastery of the chosen tech field at the end of the cohort." /> 
                   <ListItem text="Live sessions with experts." /> 
                </div>
                
              
            </div>
          </div>
        
        
            
            </section>
            <div className='p-12 bg-white md:w-8/12 flex flex-col justify-center items-center mx-auto text-center'>
            <h1 className=' font-extrabold text-2xl md:text-4xl py-2 text-[#070D22]  '>Embrace your power & potential. </h1>
            <Button text='Join us today!'/>
            </div>
            <footer className="bg-[#070D22] text-white text-center text-xl p-4" >© Offa Tech Community {currentYear}.</footer>
           
            </div>
        </div>
    );
}

export default Home;
