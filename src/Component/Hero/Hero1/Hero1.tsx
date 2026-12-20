import { motion } from "framer-motion";
import LatestPublications from "../LatestPublications/LatestPublications";

const Hero1 = () => {
  return (
  <>
    <div className="flex justify-center items-center h-50 px-4 bg-linear-to-r from-green-100 to-blue-100">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
        className="max-w-3xl text-center"
      >
        <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed drop-shadow-lg">
          “The Earth does not belong to us: we belong to the Earth.”{" "}
        </p>
        <span className="block mt-6 text-2xl md:text-3xl font-semibold text-gray-900 drop-shadow-md">
          — Marlee Matlin{" "}
        </span>
        <div className="mx-auto mt-4 w-24 h-1 bg-green-400 rounded-full drop-shadow-md"></div>
      </motion.div>
    </div>
    <LatestPublications/>
  </>
  );
};

export default Hero1;

