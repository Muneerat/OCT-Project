import React from 'react';
import Logo from '../assets/logo.png';
import Pic1 from '../assets/pic1.jpeg';
import backgroundImage from '../assets/bg-image.png';
import About from '../assets/About.png';
import TechField from '../assets/Tech.png';
import Images from '../components/Image';
import { IoMdArrowDropright } from "react-icons/io";
import ListItem from '../components/list';
 

const Home = () => {

    const currentYear = new Date().getFullYear();
    return (
        <div className='max-w-screen-2xl mx-auto bg-[] p-5<'>
        <div className=" max-w-screen-2xl mx-auto">
            <img src={Logo} alt='Logo' width={140} className="my-8" />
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
            <section className='w-full  bg-repeat bg-auto p-10'  style={{
            backgroundImage: `linear-gradient(rgba(238,238,238,0.5), rgba(238,238,238,0.5)), url(${backgroundImage})`,
            height: "auto",
          }}>
               <div className='md:flex justify-between my-10 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]
'>                    About the Program
                   </h1>
                   <p>Are you passionate about technology and eager to make an impact? Whether you're just starting out or have some experience, we have a place for you in our tech community.</p>
                  <p className='py-2'>you'll join a vibrant group of individuals who share your passion for tech and determination to succeed. Our supportive environment promotes creativity, inclusion, and growth.</p>

                  <p>Each cohort runs for 3 months, providing ample time for meaningful interactions and significant progress in your chosen tech field.</p>

                </div>
                <div className="md:w-3/6 flex justify-center">
                <Images image={About} alt='' /> 
                    {/* <img src={About} alt='' className="w-4/6" /> */}
                </div>
            </div>
            <div className='md:flex justify-between my-10 gap-10'>
            <div className="md:w-3/6 flex justify-center">
                {/* <Image
                 isZoomed
                 className="w-5/6" 
                 alt="NextUI Fruit Image with Zoom"
                 src={TechField}
                 /> */}
                 <Images image={TechField} alt='' /> 
                    {/* <img src={TechField} alt='' className="w-4/6" /> */}
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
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
                  
                   {/* <IoMdArrowDropright size={30} /> */}
                   {/* <span className='flex'> <span><IoMdArrowDropright size={40} />Product</span>  Design: Revolutionize the digital world with vibrant and captivating designs. Get ready to embrace the future of design and unleash your power of aesthetics with creativity and functionality.</span> */}
            

                </div>
            </div>
            <div className='md:flex justify-between my-10 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]'>
                     Mentor Requirements
                   </h1>
                   <ListItem text="Minimum 2 years of professional experience in the chosen tech field." /> 
                   <ListItem text="Willingness to commit at least 2 hours per week for mentorship sessions." /> 
                   <ListItem text="Should have started their career in tech and not be a complete beginner." /> 
                   <ListItem text="Ability to provide guidance, support, and constructive feedback." /> 
                   <ListItem text="Maximum of 5 mentees per mentor to ensure quality engagement." /> 
                </div>
                <div className="md:w-3/6 flex justify-center p-6">
                 <Images image={TechField} alt='' /> 
                </div>
            </div>
            <div className='md:flex justify-between my-10 gap-10'>
            <div className="md:w-3/6 flex justify-center p-6">
                 <Images image={TechField} alt='' /> 
                </div>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]'>
                    Mentee Requirements
                   </h1>
                   <ListItem text="Basic understanding of the chosen tech field." /> 
                   <ListItem text="Commitment to invest at least 5 hours per week in learning and completing assignments." /> 
                   <ListItem text="Willingness to actively participate in mentorship sessions and seek guidance." /> 
                   <ListItem text="Regular attendance in group check-ins and discussions." /> 
                </div>
              
            </div>
            <div className='md:flex justify-between my-10 gap-10'>
                <div className=" md:w-3/6 flex flex-col justify-center p-3 ">
                    <h1 className=' font-extrabold text-5xl py-2 text-[#519364]'>
                    What to Expect
                   </h1>
                   <ListItem text="Basic understanding of the chosen tech field." /> 
                   <ListItem text="Commitment to invest at least 5 hours per week in learning and completing assignments." /> 
                   <ListItem text="Willingness to actively participate in mentorship sessions and seek guidance." /> 
                   <ListItem text="Regular attendance in group check-ins and discussions." /> 
                </div>
                <div className="md:w-3/6 flex justify-center p-6">
                 <Images image={TechField} alt='' />  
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
