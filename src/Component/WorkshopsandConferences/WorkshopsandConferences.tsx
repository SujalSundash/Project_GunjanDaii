import { motion } from "framer-motion";
import Animation from "../../assets/video/Animation.mp4";
import Bview from "../../assets/Bview.avif";
import Elephant from "../../assets/Elephant.avif";
import Jungle from "../../assets/Jungle.avif";
import { FaMapMarkerAlt, FaCalendarAlt, FaUser } from "react-icons/fa";

const workshops = [
  {
    id: 1,
    title: "Tech Innovation Summit 2025",
    date: "March 15, 2025",
    location: "Kathmandu, Nepal",
    type: "Paid",
    host: "Nepal IT Association",
    desc: "Explore cutting-edge AI, IoT, and sustainable tech innovations. Network with industry leaders and innovators.",
    image: Bview,
  },
  {
    id: 2,
    title: "Design Thinking Workshop",
    date: "April 2, 2025",
    location: "Pokhara, Nepal",
    type: "Free",
    host: "Creative Minds Hub",
    desc: "Hands-on creative problem-solving session for sustainable development using design thinking methodology.",
    image: Elephant,
  },
  {
    id: 3,
    title: "Developers Connect 2025",
    date: "May 12, 2025",
    location: "Lalitpur, Nepal",
    type: "Online",
    host: "TechConnect",
    desc: "A virtual meetup for young IT professionals. Share knowledge, collaborate on projects, and grow your network.",
    image: Jungle,
  },
];

const trainingsWorkshops = [
  {
    id: 1,
    title: "National Workshop on National Red Panda Governance Standard Development",
    year: "2022",
    desc: "In collaboration with Red Panda Network, Kathmandu Forestry College, Griffith University and University of Southern Queensland, Australia",
    type: "Training",
  },
  {
    id: 2,
    title: "Wildlife training to graduates",
    year: "2022",
    desc: "Organized by Resources Himalayan Foundation",
    type: "Training",
  },
  {
    id: 3,
    title: "Knowledge sharing workshop on climate change",
    year: "2019",
    desc: "Youth champions for climate change",
    type: "Workshop",
  },
];

const conferencesTalks = [
  {
    id: 1,
    title: 'Talk on "Small mammal responses to structural retention through stubbing in foothills forest"',
    year: "2025",
    desc: "Wildlife Society Conference, Edmonton, Canada",
    type: "Talk",
  },
  {
    id: 2,
    title: 'Poster presentation on "Harvesting for Habitat: Evaluating the dynamics of avian communities under different forest management practices"',
    year: "2024",
    desc: "ACTWS & CSTWS Joint Conference, Jasper, Canada",
    type: "Poster",
  },
  {
    id: 3,
    title: 'Talk on "Factors Affecting the Occupancy of Chinese Pangolins (Manis pentadactyla) Suggest a Highly Specialized Ecological Niche"',
    year: "2021",
    desc: "Ministry of Forest, Environment, and Soil Conservation, Gandaki Province, Nepal",
    type: "Talk",
  },
];

const EventsPage = () => {
  return (
        <>
          <span id="EventsPage"></span>

    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover brightness-75"
          src={Animation}
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Explore Trainings, Workshops & Conferences
          </h1>
          <p className="text-white text-lg md:text-xl max-w-2xl mx-auto">
            Discover events that inspire, educate, and connect you with global innovators.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition"
          >
            Explore Events
          </motion.button>
        </motion.div>
      </section>

      {/* Workshops & Conferences Section */}
      <section className="bg-gray-50 py-20 px-6 md:px-20">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-16"
        >
          Upcoming Workshops & Conferences
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {workshops.map((workshop, index) => (
            <motion.div
              key={workshop.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 hover:shadow-3xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56">
                <img
                  src={workshop.image}
                  alt={workshop.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold ${
                    workshop.type === "Free"
                      ? "bg-green-100 text-green-800"
                      : workshop.type === "Paid"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {workshop.type}
                </span>
              </div>
              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-2xl font-semibold text-gray-800">{workshop.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaCalendarAlt /> {workshop.date}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaMapMarkerAlt /> {workshop.location}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FaUser /> Hosted by {workshop.host}
                </div>
                <p className="text-gray-600 mt-2">{workshop.desc}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold shadow-md transition"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trainings & Conferences Timeline */}
      <section className="bg-white py-20 px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-16">
          Trainings, Workshops & Talks
        </h2>

        {/* Trainings & Workshops */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-gray-700 mb-8">Trainings & Workshops</h3>
          <div className="relative border-l-2 border-gray-300 ml-4">
            {trainingsWorkshops.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="mb-8 ml-6"
              >
                <div className="absolute -left-6 mt-1 w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-500">{item.year}</span>
                <h4 className="text-xl font-semibold text-gray-800 mt-1">{item.title}</h4>
                <p className="text-gray-600 mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Conferences & Talks */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-8">Conferences & Talks</h3>
          <div className="relative border-l-2 border-gray-300 ml-4">
            {conferencesTalks.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="mb-8 ml-6"
              >
                <div className="absolute -left-6 mt-1 w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-500">{item.year}</span>
                <h4 className="text-xl font-semibold text-gray-800 mt-1">{item.title}</h4>
                <p className="text-gray-600 mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
        </>
  );
};

export default EventsPage;
