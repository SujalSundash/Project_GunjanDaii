import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { publications } from "../../../content/Navlinks";
import Gunjan from "../../../assets/Gunjan.webp"
const LatestPublications = () => {


  return (
    <section className="w-11/12 md:w-4/5 mx-auto my-24">
      {/* Section Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-serif font-semibold text-gray-800 mb-14 text-center"
      >
        Latest Publications
      </motion.h1>

      {/* Publications Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {publications.map((pub, index) => (
          <motion.div
            key={pub.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={pub.img}
                alt={pub.title}
                className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col justify-between grow">
              <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-6 leading-relaxed text-center group-hover:text-[#0284C7] transition-colors">
                {pub.title}
              </h2>

              <div className="flex justify-center">
                <motion.a
                  href={pub.link}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#0284C7] hover:bg-[#0369A1] text-white px-6 py-3 rounded-full font-semibold text-sm flex items-center gap-2 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div>
        <img src={Gunjan} alt="" className="w-full h-screen rounded-lg mt-10" />
      </div>
    </section>
  );
};

export default LatestPublications;
