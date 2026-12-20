// Navbar.tsx
import { useState } from "react";
import { FaRegBell, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { NavBar } from "../../content/Navlinks";

// Simple nav links

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="w-full fixed top-0 z-50 bg-[#E8F5E9] shadow-md backdrop-blur-md">
        <nav className="max-w-[1600px] mx-auto px-10 py-5 flex items-center justify-between">
          {/* ---- Logo ---- */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            <span className="text-xl font-bold text-[#166534]">
              Gunjan Adhikari
            </span>
          </motion.div>

          {/* ---- Desktop Menu ---- */}
          <ul className="hidden md:flex items-center gap-6 font-semibold text-[#166534]">
            {NavBar.map((data) => (
              <motion.li
                key={data.id}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href={data.link}
                  className="hover:text-[#22C55E] transition-colors duration-300"
                >
                  {data.name}
                </a>
              </motion.li>
            ))}
          </ul>

          {/* ---- Notification + Mobile Icon ---- */}
          <div className="flex items-center gap-2">
            {/* Bell animation */}
            <motion.div
              whileHover={{ rotate: 15, scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center justify-center bg-[#BBF7D0] hover:bg-[#A7F3D0] 
              transition-all duration-200 rounded-full w-8 h-8 cursor-pointer shadow-sm "
            >
              <FaRegBell className="text-[#166534] text-lg" />
            </motion.div>

            {/* Hamburger / Close Icon */}
            <motion.div
              className="md:hidden text-[#166534] text-2xl cursor-pointer"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </motion.div>
          </div>
        </nav>

        {/* ---- Mobile Menu ---- */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white shadow-lg rounded-b-xl overflow-hidden"
            >
              <ul className="flex flex-col items-start px-6 py-4 space-y-3 font-semibold text-[#166534]">
                {NavBar.map((data) => (
                  <motion.li
                    key={data.id}
                    whileHover={{ x: 5, color: "#22C55E" }}
                    transition={{ duration: 0.2 }}
                  >
                    <a
                      href={data.link}
                      onClick={() => setMenuOpen(false)}
                      className="block w-full hover:text-[#22C55E]"
                    >
                      {data.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero section (optional) */}
    </>
  );
};

export default Navbar;
