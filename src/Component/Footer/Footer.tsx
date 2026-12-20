import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import  Nature  from "../../assets/Nature.avif";
import { NavBar } from "../../content/Navlinks";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-500 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
          {/* Logo and Socials */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={Nature} alt="logo" className="w-16" />
            <div className="flex gap-4">
              <a href="#" target="_blank">
                <FaInstagram className="text-2xl hover:text-primary duration-500" />
              </a>
              <a href="#" target="_blank">
                <FaFacebook className="text-2xl hover:text-primary duration-500" />
              </a>
              <a href="#" target="_blank">
                <FaLinkedin className="text-2xl hover:text-primary duration-500" />
              </a>
            </div>
          </div>

          {/* NavLinks */}
          <ul className=" md:flex flex-col gap-2 font-semibold text-[#2c469d]">
            {NavBar.map((data) => (
              <li key={data.id}>
                <a
                  href={data.link}
                  className="capitalize hover:text-primary duration-300 font-display"
                >
                  {data.name}
                </a>
              </li>
            ))}
          </ul>

          {/* NavBar */}
          <ul className=" md:flex flex-col gap-2 font-semibold text-[#2c469d]">
            {NavBar.map((data) => (
              <li key={data.id}>
                <a
                  href={data.link}
                  className="capitalize hover:text-primary duration-300 font-display"
                >
                  {data.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-200">
          &copy; {new Date().getFullYear()} Made with Sujal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
