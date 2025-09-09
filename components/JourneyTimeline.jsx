import React from "react";
import { motion } from "framer-motion";
import {
  FaRocket,
  FaLaptopCode,
  FaPaintBrush,
  FaUsers,
  FaTrophy,
} from "react-icons/fa";

const events = [
  {
    title: "Launch 🚀",
    description:
      "XP_Thumbnails was launched with a vision to transform digital visuals.",
    icon: <FaRocket className="text-red-500" />,
  },
  {
    title: "First Project",
    description:
      "We delivered our first client project with immense creativity.",
    icon: <FaLaptopCode className="text-blue-500" />,
  },
  {
    title: "Creative Expansion",
    description:
      "We introduced more design services including thumbnails, UI/UX.",
    icon: <FaPaintBrush className="text-purple-500" />,
  },
  {
    title: "Team Building",
    description:
      "Formed a strong team of creative minds and developers.",
    icon: <FaUsers className="text-green-500" />,
  },
  {
    title: "Milestone",
    description:
      "Reached 100+ successful projects and counting.",
    icon: <FaTrophy className="text-yellow-500" />,
  },
];

export default function JourneyTimeline() {
  return (
    <div className="relative py-16 px-6 bg-black text-white max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-16 text-yellow-400">
        Our Journey
      </h2>

      {/* Timeline Line */}
      <div className="relative border-l-4 border-gray-500 mx-auto w-[4px] bg-gray-500 h-full">
        {events.map((event, i) => (
          <motion.div
            key={i}
            className={`mb-24 flex w-full relative ${
              i % 2 === 0 ? "justify-start" : "justify-end"
            }`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.3 }}
          >
            {/* Icon */}
            <div className="text-3xl absolute left-1/2 transform -translate-x-1/2 -top-2 bg-black p-4 rounded-full shadow-xl z-10">
              {event.icon}
            </div>

            {/* Content Box */}
            <div
              className={`bg-gray-800 p-6 md:p-8 rounded-lg shadow-lg max-w-md md:max-w-lg w-full text-white ${
                i % 2 === 0
                  ? "ml-[calc(50%+40px)] text-left"
                  : "mr-[calc(50%+40px)] text-right"
              }`}
            >
              <h3 className="font-bold text-xl md:text-2xl text-yellow-400">
                {event.title}
              </h3>
              <p className="mt-3 text-md text-gray-300 leading-relaxed">
                {event.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
