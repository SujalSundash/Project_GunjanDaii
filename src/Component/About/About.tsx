// About.tsx
import { motion } from "framer-motion";
import Gunjan from "../../assets/Gunjan.webp";
import Education from "./Education/Education";

const About = () => {
  return (
    <>
      <span id="About"></span>

      <section className="bg-linear-to-b from-white to-gray-100 min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-24 gap-12">
        {/* Text Section */}
        <motion.div
          className="w-full md:w-1/2 space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl font-bold text-gray-800">About Me</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            I am a master’s student in Dr. Erin Bayne’s Lab at the University of
            Alberta, specializing in wildlife ecology with a focus on forest
            management impacts on biodiversity. My research investigates the
            responses of avian and mammalian species to structural retention
            practices associated with forest harvesting, in Alberta, Canada. By
            assessing how these practices influence species composition and
            habitat use, I aim to provide empirical evidence to inform
            sustainable forest management strategies.
          </p>
        </motion.div>
        {/* Image Section */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={Gunjan}
            alt="About Me"
            className="rounded-2xl shadow-xl w-80 md:w-full object-cover"
          />
        </motion.div>
      </section>
      <Education />
    </>
  );
};

export default About;
