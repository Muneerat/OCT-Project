import React from 'react';
import Logo from '../assets/logo.png';
import Pic1 from '../assets/pic1.jpeg';
import Pic3 from '../assets/pic3.png';
import Pic4 from '../assets/pic4.png';
import Pic5 from '../assets/pic5.png';
import backgroundImage from '../assets/bg-image.png';
import About from '../assets/About.png';
import TechField from '../assets/Tech.png';
import Images from '../components/Image';
import { IoMdArrowDropright } from "react-icons/io";
import ListItem from '../components/list';
 

const Home = () => {

    const currentYear = new Date().getFullYear();
    return (
        <div className='max-w-screen-2xl mx-auto bg-[] p- font-sans'>
        <div className=" max-w-screen-2xl mx-auto">
            <img src={Logo} alt='Logo' width={140} className="my-8" />
            {/* Home section */}
            <div className='md:flex justify-between m-7 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]
'>
                    Accelerate Your Success in Tech
                   </h1>
                   <p>Apply now for our mentor-mentee program. Enhance your tech skills through structured guidance and collaboration.</p>
                </div>
                <div className="md:w-3/6">
                <Images image={Pic1} alt='' /> 
                    {/* <img src={Pic1} alt='' className="w-full" /> */}
                </div>
            </div>
            <section className='w-full  bg-repeat bg-auto p-5 md:p-10'  style={{
            backgroundImage: `linear-gradient(rgba(238,238,238,0.5), rgba(238,238,238,0.5)), url(${backgroundImage})`,
            height: "auto",
          }}>
          {/* About section */}
               <div className='md:flex my-12 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]
'>                    About the Program
                   </h1>
                   <p>Are you passionate about technology and eager to make an impact? Whether you're just starting out or have some experience, we have a place for you in our tech community.</p>
                  <p className='py-2'>you'll join a vibrant group of individuals who share your passion for tech and determination to succeed. Our supportive environment promotes creativity, inclusion, and growth.</p>

                  <p>Each cohort runs for 3 months, providing ample time for meaningful interactions and significant progress in your chosen tech field.</p>

                </div>
                <div className="md:w-3/6 flex justify-center">
                {/* <Images image={About} alt='' />  */}
                    <img src={About} alt='' className="md:w-3/5" />
                </div>
            </div>
            {/* Tech Fields section*/}
            <div className='md:flex my-10 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 order-1">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]
'>                   Tech Fields for the Program
                   </h1>
                   <ul>
                   <li className='flex'> <span><IoMdArrowDropright size={40} className='text-[#519364]'/> </span>
                  <span className=''> Design: Revolutionize the digital world with vibrant and captivating designs. Get ready to embrace the future of design and unleash your power of aesthetics with creativity and functionality.</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={40} className='text-[#519364]'/> </span>
                  <span className=''> Design: Revolutionize the digital world with vibrant and captivating designs. Get ready to embrace the future of design and unleash your power of aesthetics with creativity and functionality.</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={40} className='text-[#519364]'/> </span>
                  <span className=''> Design: Revolutionize the digital world with vibrant and captivating designs. Get ready to embrace the future of design and unleash your power of aesthetics with creativity and functionality.</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={40} className='text-[#519364]'/> </span>
                  <span className=''> Design: Revolutionize the digital world with vibrant and captivating designs. Get ready to embrace the future of design and unleash your power of aesthetics with creativity and functionality.</span>
                  </li>
                  <li className='flex'> <span><IoMdArrowDropright size={40} className='text-[#519364]'/> </span>
                  <span className=''> Design: Revolutionize the digital world with vibrant and captivating designs. Get ready to embrace the future of design and unleash your power of aesthetics with creativity and functionality.</span>
                  </li>
                   </ul>
                </div>
                  <div className="md:w-3/6 flex justify-center order-2">
                 <Images image={TechField} alt='' /> 
                </div>
            </div>
            {/* Mentor Requirements section */}
            <div className='flex flex-col md:flex-row my-10 gap-10'>
            <div className="md:w-3/6 flex justify-center p-6 max-[768px]:order-2">
                 <Images image={Pic3} alt='' /> 
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 max-[768px]:order-1">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]'>
                     Mentor Requirements
                   </h1>
                   <ListItem text="Minimum 2 years of professional experience in the chosen tech field." /> 
                   <ListItem text="Willingness to commit at least 2 hours per week for mentorship sessions." /> 
                   <ListItem text="Should have started their career in tech and not be a complete beginner." /> 
                   <ListItem text="Ability to provide guidance, support, and constructive feedback." /> 
                   <ListItem text="Maximum of 5 mentees per mentor to ensure quality engagement." /> 
                </div>
            </div>
            {/* Mentee Requirements */}
            <div className='md:flex  my-10 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]'>
                    Mentee Requirements
                   </h1>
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

            <div className='flex flex-col md:flex-row  my-10 gap-10'>
            <div className="md:w-3/6 flex p-6 max-[768px]:order-2">
                 <Images image={Pic5} alt='' />  
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 max-[768px]:order-1">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]'>
                    What to Expect
                   </h1>
                   <ListItem text="Basic understanding of the chosen tech field." /> 
                   <ListItem text="Commitment to invest at least 5 hours per week in learning and completing assignments." /> 
                   <ListItem text="Willingness to actively participate in mentorship sessions and seek guidance." /> 
                   <ListItem text="Regular attendance in group check-ins and discussions." /> 
                </div>
                
              
            </div>
         
            
            </section>
            <div className='p-10 bg-white'>
            <h1 className='md:w-8/12 font-extrabold text-2xl md:text-5xl py-2 text-[#519364] align-middle text-center flex m-auto'>Embrace your power & potential. Join us today!</h1>
            </div>
            <footer className="bg-[#070D22] text-white text-center text-xl p-4">© Offa Tech Community {currentYear}.</footer>
           
            </div>
        </div>
    );
}

export default Home;
