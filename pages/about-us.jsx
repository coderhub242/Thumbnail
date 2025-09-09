import React from "react";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/abback.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Animated Header - Company Name Toolbar */}
      <motion.header
        className="fixed top-0 left-0 w-full z-50 bg-gray-800 bg-opacity-90 backdrop-blur-sm shadow-lg flex items-center justify-between p-4"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        {/* Back to Home Button */}
        <a
          href="/"
          className="text-lg font-semibold text-yellow-400 hover:text-yellow-300 transition"
        >
          ⬅️ Back to Home
        </a>

        {/* Centered Company Name & Fireworks */}
        <div className="flex items-center justify-center flex-grow">
          <motion.div
            initial={{ scale: 0 }}
            animate={{
              scale: [0, 1.5, 1],
              rotate: [0, -30, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatType: "loop",
              repeatDelay: 3,
            }}
            className="text-yellow-400 text-3xl mr-3"
          >
            🎆
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl font-extrabold text-yellow-400 cursor-pointer group relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.15 }}
          >
            XP_THUMBNAILS
            <span className="absolute left-1/2 bottom-[-6px] w-0 h-1 bg-yellow-400 rounded-full transition-all duration-300 group-hover:w-full group-hover:left-0" />
          </motion.h1>

          <motion.div
            initial={{ scale: 0 }}
            animate={{
              scale: [0, 1.5, 1],
              rotate: [0, 30, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatType: "loop",
              repeatDelay: 3,
            }}
            className="text-yellow-400 text-3xl ml-3"
          >
            🎆
          </motion.div>
        </div>
      </motion.header>

      {/* Spacer */}
      <div className="h-[120px]" />

      {/* About Us Heading - Gradient Text with Backdrop */}
      <div className="flex justify-center mb-10 z-10 relative">
        <motion.h2
          className="text-5xl font-bold select-none px-6 py-4 rounded-lg"
          style={{
            backgroundImage:
              "linear-gradient(90deg, orange, yellow, red, purple, pink, cyan)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "300% 300%",
            backdropFilter: "blur(8px)",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          About Us
        </motion.h2>
      </div>

      {/* About Our Company Section */}
      <motion.section
        className="max-w-7xl mx-auto bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl relative text-left mt-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-yellow-400">About Our Company</h2>
        <p className="mt-4 text-lg text-gray-300">
          XP_Thumbnails was established with a passion for digital creativity. From
          crafting visually stunning thumbnails to seamless UI/UX experiences, we strive
          to redefine visual storytelling with precision and innovation.
        </p>
      </motion.section>

      {/* Our Mission Section */}
      <motion.section
        className="max-w-7xl mx-auto bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl relative text-left mt-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-yellow-400">Our Mission</h2>
        <p className="mt-4 text-lg text-gray-300">
          At XP_Thumbnails, our mission is to revolutionize digital content through
          engaging visuals and interactive designs. We focus on innovation, aesthetics,
          and user experience to craft compelling digital narratives.
        </p>
      </motion.section>

      {/* Our Vision Section */}
      <motion.section
        className="max-w-7xl mx-auto bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl relative text-left mt-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-yellow-400">
          Our Vision for the Next Two Years
        </h2>
        <p className="mt-4 text-lg text-gray-300">
          Over the next two years, XP_Thumbnails aims to expand into cutting-edge
          animation, advanced AI-powered designs, and interactive digital experiences. We
          envision crafting next-gen visual content that captivates audiences worldwide.
        </p>
      </motion.section>

      {/* Footer */}
      <footer className="mt-20 py-6 text-center text-gray-500 text-sm border-t border-gray-700 bg-gray-900">
        © {new Date().getFullYear()} XP_Thumbnails. All rights reserved.
      </footer>
    </div>
  );
}
