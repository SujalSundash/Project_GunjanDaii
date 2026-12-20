// Education.tsx
import { FaCameraRetro, FaMicrophone } from "react-icons/fa";

const Education = () => {
  return (
    <section className="bg-white min-h-screen px-6 md:px-20 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Left Column - Education */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Education</h2>
          <div className="w-16 h-1 bg-blue-500 mb-8 rounded"></div>

          <div className="space-y-6 text-gray-700">
            <div className="p-4 border border-gray-200 rounded shadow-sm hover:shadow-lg transition-shadow duration-300">
              <p className="font-semibold text-lg">B.Sc. in Forestry (2017 – 2021)</p>
              <p className="mt-1 text-gray-600">
                Institute of Forestry, Pokhara Campus, Tribhuvan University, Nepal
              </p>
            </div>

            <div className="p-4 border border-gray-200 rounded shadow-sm hover:shadow-lg transition-shadow duration-300">
              <p className="font-semibold text-lg">M.Sc. in Ecology (2023 – running)</p>
              <p className="mt-1 text-gray-600">
                Department of Biological Sciences, University of Alberta, Canada
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Research Projects */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Current Research Projects</h2>
          <div className="w-16 h-1 bg-blue-500 mb-8 rounded"></div>

          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start gap-3">
              <FaCameraRetro className="mt-1 text-blue-500" />
              <span>
                Small mammal response to structural retention through stubbing in foothills forests, Alberta, Canada.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <FaCameraRetro className="mt-1 text-blue-500" />
              <span>
                Does Understory Protection Harvesting Provide Enhanced Habitat Benefits for Small Mammal community in Boreal forest?
              </span>
            </li>

            <li className="flex items-start gap-3">
              <FaMicrophone className="mt-1 text-blue-500" />
              <span>
                Avian Response to Understory protection harvesting; Post 20 years in boreal forest of Western, Alberta, Canada.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Education;
