import { motion } from "framer-motion";
import Nature from "../../assets/Nature.avif"; // replace with your image

const grantsHonors = [
  {
    id: 1,
    title: "Young Researcher Grant",
    year: "2023",
    desc: "Awarded for innovative research on wildlife conservation strategies in Nepal.",
  },
  {
    id: 2,
    title: "Excellence in Climate Studies",
    year: "2022",
    desc: "Recognized for outstanding contribution to climate change awareness programs.",
  },
  {
    id: 3,
    title: "International Wildlife Fellowship",
    year: "2021",
    desc: "Received fellowship for collaborative research with international wildlife organizations.",
  },
];

const GrantsHonorsPage = () => {
  return (
    <>
      <span id="GrantsHonorsPage"></span>

      <div className="w-full font-sans text-gray-800">
        {/* Hero Section */}
        <section className="relative h-96 w-full flex items-center justify-center overflow-hidden">
          <img
            src={Nature}
            alt="Grants & Honors Hero"
            className="absolute top-0 left-0 w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center px-6"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Grants & Honors
            </h1>
            <p className="text-white text-lg md:text-xl max-w-2xl mx-auto">
              Recognitions and achievements throughout my academic and
              professional journey.
            </p>
          </motion.div>
        </section>

        {/* Content Section */}
        <section className="bg-gray-50 py-16 px-6 md:px-20">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12"
          >
            My Grants & Honors
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {grantsHonors.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <span className="text-gray-500 text-sm">{item.year}</span>
                </div>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default GrantsHonorsPage;
