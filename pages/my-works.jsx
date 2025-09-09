import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const images = [
  '/photos/photo1.jpg',
  '/photos/photo2.jpg',
  '/photos/photo3.jpg',
  '/photos/photo4.jpg',
  '/photos/photo5.jpg',
];

export default function MyWorks() {
  const fullText = 'My Works';
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;

    if (!isDeleting && text === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && text === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }, 500);
    } else {
      timer = setTimeout(() => {
        setText((prev) => {
          return isDeleting 
            ? fullText.substring(0, prev.length - 1) 
            : fullText.substring(0, prev.length + 1);
        });
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, typingSpeed, loopNum, fullText]);

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center -z-10"
        style={{ backgroundImage: "url('/background.jpg')" }}
      />

      {/* Animated Header */}
      <motion.header
        className="fixed top-0 left-0 w-full z-50 bg-black bg-opacity-80 backdrop-blur-sm shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-center px-6 py-4 select-none cursor-default">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1], rotate: [0, -30, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatType: 'loop', repeatDelay: 3 }}
            className="text-yellow-400 text-3xl mr-3"
          >
            🎆
          </motion.div>

          {/* Animated Company Name */}
          <motion.h1
            className="text-3xl sm:text-4xl font-extrabold text-blue-400 cursor-pointer group relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.15 }}
          >
            XP_THUMBNAILS
            <span className="absolute left-1/2 bottom-[-6px] w-0 h-1 bg-blue-400 rounded-full transition-all duration-300 group-hover:w-full group-hover:left-0" />
          </motion.h1>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1], rotate: [0, 30, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatType: 'loop', repeatDelay: 3 }}
            className="text-yellow-400 text-3xl ml-3"
          >
            🎆
          </motion.div>
        </div>
      </motion.header>

      {/* Animated Buttons */}
      <motion.div
        className="fixed top-[64px] left-6 z-50"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.a
          href="/"
          className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded shadow-md hover:bg-yellow-300 transition"
          whileHover={{ scale: 1.1 }}
        >
          ← Back to Home
        </motion.a>
      </motion.div>

      {/* Book Us Now Button - Positioned on the Right */}
      <motion.div
        className="fixed top-[64px] right-6 z-50"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.a
          href="/bookus" // Matches homepage button navigation
          className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded shadow-md hover:bg-yellow-300 transition"
          whileHover={{ scale: 1.1 }}
        >
          📅 Book Us Now
        </motion.a>
      </motion.div>

      {/* Spacer */}
      <div className="h-[112px]" />

      {/* Animated Page Title */}
      <motion.h2
        className="text-5xl font-bold text-yellow-400 text-center mt-10 mb-8 select-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {text}
      </motion.h2>

      {/* Large Rectangle Container for Photos */}
      <motion.div
        className="max-w-7xl mx-auto bg-black bg-opacity-50 rounded-lg p-6 flex flex-wrap gap-6 overflow-auto"
        style={{
          minHeight: '60vh', 
          maxHeight: '75vh',
          position: 'absolute',
          top: '230px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80vw',
        }}
        whileHover={{
          scale: 1.05,
          boxShadow: "0px 0px 20px rgba(255, 215, 0, 0.6)",
          transform: 'translateX(-50%) scale(1.05)', // Prevents shifting right on hover
        }}
      >
        {images.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            alt={`Photo ${i + 1}`}
            className="rounded-lg shadow-lg object-cover w-48 h-32 cursor-pointer hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
          />
        ))}
      </motion.div>
    </div>
  );
}