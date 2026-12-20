import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import Hero1 from "./Hero1/Hero1";

function Home() {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 1200,
    arrows: false,
    fade: true,
    pauseOnHover: false,
  };

  return (
    <>
      <span id="Home"></span>

      <section className="relative w-full h-screen overflow-hidden">
        {/* Slider */}
        <div className="absolute inset-0 z-0">
          <Slider ref={sliderRef} {...settings}>
            <div>
              <div
                className="w-full h-screen bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80')",
                }}
              ></div>
            </div>
            <div>
              <div
                className="w-full h-screen bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1600&q=80')",
                }}
              ></div>
            </div>
            <div>
              <div
                className="w-full h-screen bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80')",
                }}
              ></div>
            </div>
          </Slider>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* Text content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center h-full px-4">
          {/* Name with underline & shadow */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl md:text-5xl font-extrabold mb-3 pb-1 border-b-4 border-blue-400 inline-block text-white drop-shadow-lg"
          >
            Gunjan Adhikari
          </motion.h2>

          {/* Subtitle with italic + subtle shadow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="italic text-lg md:text-xl text-gray-200 mb-6 drop-shadow-md"
          >
            M.Sc. (Ecology) | Conservation Biologist | Wildlife Researcher
          </motion.p>

          {/* Main heading with gradient & animation */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold leading-tight max-w-3xl text-transparent bg-clip-text bg-linear-to-r from-green-400 to-blue-500 drop-shadow-xl"
          >
            Researching Life in the Wild
          </motion.h1>

          {/* Decorative line or dot accent */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="w-50 h-1 bg-blue-400  origin-left"
          />
        </div>
      </section>
      <Hero1 />
    </>
  );
}

export default Home;
