import React from "react";
import Logo from "../../public/assets/new/footerLogo.svg";
import facebook from "../../public/assets/new/facebook.svg";
import x from "../../public/assets/new/x.svg";
import linkedIn from "../../public/assets/new/linkedIn.svg";
import instragram from "../../public/assets/new/instragram.svg";
import Image from "next/image";
import Link from "next/link";
import Button from "./button";

const data = [
  {
    href: "",
    text: "Home",
  },
  {
    href: "",
    text: "Blog",
  },
  {
    href: "",
    text: "Events",
  },
  {
    href: "",
    text: "Mentorship",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="  text-white bg-[#0A3F83] mt-20 w-full">
      <div className="max-w-7xl flex flex-1/4 flex-wrap md:flex-nowrap md:justify-center md:gap-28 gap-10 mx-auto py-14 p-8">
        <div>
          <Image src={Logo} alt="" width={280} height={280} />
          <p className=" text-base font-normal py-5 text-[#D0E9FF]">
            We are on a mission to bridge the digital divide by nurturing
            talent, hosting tech events, and building a supportive community
            right here in Offa.
          </p>
          <div className="flex gap-6">
            <Link href="https://www.linkedin.com/company/offa-technology-community/">
              <Image src={linkedIn} alt="linkedIn" />
            </Link>
            <Link href="https://x.com/tech_of_offa?s=21&t=9LwDu_ouqDp6H3pZ_yvd_Q">
              <Image src={x} alt="x" />
            </Link>
            <Link href="https://www.instagram.com/tech_of_offa?igsh=MXhranR0ajN6N2VkcQ==">
              <Image src={instragram} alt="instragram" />
            </Link>
            <Link href="#">
              <Image src={facebook} alt="facebook" />
            </Link>
          </div>
        </div>
        <div className="md:px-5 md:w-2/6">
          <h2 className="text-[#D0E9FF] font-semibold text-xl py-5">
            Quick Links
          </h2>
          <div className="flex flex-col gap-4">
            {data.map((link, index) => (
              <Link
                key={index}
                className="font-normal text-lg text-[#D0E9FF]"
                href="#"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[#D0E9FF] font-semibold text-xl py-5">
            Stay in the Loop
          </h2>
          <p className="text-[#D0E9FF] pb-2">
            Subscribe to receive updates on upcoming tech events, training
            opportunities, blog posts, and ways you can be part of Offa Tech
            Community.
          </p>
          <Button
            className="bg-white text-[#0A3F83] py-4 "
            links="https://forms.gle/vY6TrDcRpRNQkhBP9"
          >
            Register for Event
          </Button>
        </div>
      </div>
      <footer className=" text-white text-center text-xl p-4">
        © {currentYear} Offa Tech Community. All rights reserved.
      </footer>
    </div>
  );
};

export default Footer;
