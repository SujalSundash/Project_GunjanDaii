// Publications.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

import Bview from "../../assets/Bview.avif";
import Elephant from "../../assets/Elephant.avif";
import Jungle from "../../assets/Jungle.avif";
import Mountain from "../../assets/Mountain.webp";

type Publication = {
  id: number;
  title: string;
  authors: string;
  journal: string;
  category: string;
  year: number;
  image: string;
  link: string;
};

const Publications: React.FC = () => {
  const allPublications: Publication[] = [
    {
      id: 1,
      title:
        "Spatial and Temporal Distribution of Forest Fires in Madhesh Province, Nepal",
      authors: "Adhikari, G. (2023)",
      journal: "Thesis, Institute of Forestry, Tribhuvan University",
      category: "Thesis",
      year: 2023,
      image: Bview,

      link: "#",
    },
    {
      id: 2,
      title:
        "Small Mammal Response to Structural Retention Through Stubbing in Foothills Forests, Alberta, Canada",
      authors: "Adhikari, G., et al.",
      journal: "Ongoing Research Project",
      category: "Ongoing",
      year: 2024,
      image: Elephant,
      link: "#",
    },
    {
      id: 3,
      title:
        "Avian Response to Understory Protection Harvesting in Boreal Forests of Western Alberta, Canada",
      authors: "Adhikari, G., et al.",
      journal: "Collaborative Study (2024)",
      category: "Ongoing",
      year: 2024,
      image: Jungle,
      link: "#",
    },
    {
      id: 4,
      title:
        "Impacts of Climate Change on Forest Regeneration Patterns in Central Nepal",
      authors: "Adhikari, G. & Sharma, P. (2022)",
      journal: "Journal of Forest and Environmental Science",
      category: "Journal",
      year: 2022,
      image: Mountain,

      link: "#",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("All");

  const categories = ["All", "Thesis", "Journal", "Ongoing"];
  const years = ["All", "2022", "2023", "2024"];

  const filteredPublications = allPublications.filter((pub) => {
    const matchesCategory =
      selectedCategory === "All" || pub.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === "" ||
      pub.title.toLowerCase().includes(q) ||
      pub.authors.toLowerCase().includes(q) ||
      pub.journal.toLowerCase().includes(q);
    const matchesYear =
      selectedYear === "All" || pub.year.toString() === selectedYear;

    return matchesCategory && matchesSearch && matchesYear;
  });

  return (
    <>
      <span id="Publications"></span>

      <section
        id="publications"
        className="bg-linear-to-b from-[#F9FAFB] to-[#E8F5E9] min-h-screen px-6 md:px-20 py-24"
      >
        {/* ---- Header ---- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-[#166534] mb-3">
            Publications & Research
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explore my research work, academic publications, and ongoing
            projects in forestry, ecology, and biodiversity science.
          </p>
        </motion.div>

        {/* ---- Filters ---- */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-semibold border transition-all duration-300 
                ${
                  selectedCategory === cat
                    ? "bg-[#22C55E] text-white border-[#22C55E]"
                    : "bg-white text-[#166534] border-[#22C55E] hover:bg-[#DCFCE7]"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Search and Year Filter */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search publications..."
                className="pl-10 pr-4 py-2 rounded-full border border-[#22C55E] focus:outline-none focus:ring-2 focus:ring-[#22C55E] text-gray-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 rounded-full border border-[#22C55E] bg-white text-[#166534] focus:ring-2 focus:ring-[#22C55E]"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ---- Publications Grid ---- */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {filteredPublications.map((pub, index) => (
            <motion.article
              key={pub.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="h-56 overflow-hidden">
                <motion.img
                  src={pub.image}
                  alt={pub.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-[#166534] leading-snug">
                  {pub.title}
                </h3>
                <p className="text-gray-600 text-sm italic">{pub.authors}</p>
                <p className="text-gray-500 text-sm">{pub.journal}</p>
                <motion.a
                  whileHover={{ x: 5 }}
                  href={pub.link}
                  className="inline-block text-[#22C55E] font-semibold hover:underline mt-2"
                >
                  Read More →
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* ---- Empty State ---- */}
        {filteredPublications.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-600 mt-10"
          >
            No publications found for your search.
          </motion.p>
        )}
      </section>
    </>
  );
};

export default Publications;
