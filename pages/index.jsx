import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useRef } from 'react';

// Custom arrow components
function PrevArrow({ onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ x: -10, opacity: 1, scale: 1.2 }}
      className="absolute top-1/2 left-3 z-30 cursor-pointer text-white -translate-y-1/2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
    </motion.div>
  );
}

function NextArrow({ onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ x: 10, opacity: 1, scale: 1.2 }}
      className="absolute top-1/2 right-3 z-30 cursor-pointer text-white -translate-y-1/2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </motion.div>
  );
}

export default function Home() {
  const swiperRef = useRef();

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
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="fixed top-0 left-0 w-full h-full bg-black opacity-50 -z-10" />

      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 w-full z-40 flex justify-center py-6 bg-black bg-opacity-80 backdrop-blur-sm shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120 }}
      >
        <div className="flex items-center space-x-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1], rotate: [0, -30, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatType: 'loop', repeatDelay: 3 }}
            className="text-yellow-400 text-2xl"
          >
            🎆
          </motion.div>

          <motion.h1
            className="text-3xl sm:text-4xl font-extrabold text-blue-400 cursor-pointer group relative"
            whileHover={{ scale: 1.15 }}
          >
            XP_THUMBNAILS
            <span className="absolute left-1/2 bottom-[-6px] w-0 h-1 bg-blue-400 rounded-full transition-all duration-300 group-hover:w-full group-hover:left-0" />
          </motion.h1>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1], rotate: [0, 30, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatType: 'loop', repeatDelay: 3 }}
            className="text-yellow-400 text-2xl"
          >
            🎆
          </motion.div>
        </div>
      </motion.header>

      {/* Navigation Bar */}
      <nav className="mt-32 flex justify-center gap-6 text-lg font-semibold relative z-30">
        {[
          { name: 'My Works', href: 'my-works' },
          { name: 'About Us', href: 'about-us' },
          { name: 'Contact', href: 'contact' },
          
          
          // Assuming 'bookus.js' might be another page or can be added similarly
          // { name: 'Book Us', href: 'bookus' }
        ].map((item) => (
          <motion.a
            key={item.name}
            href={`/${item.href}`} // Use the href property directly
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-white transition"
          >
            {item.name}
          </motion.a>
        ))}
      </nav> {/* The corrected closing tag for <nav> */}

      {/* Image Slider */}
      <div className="my-10 w-full px-4 sm:px-20 relative z-30">
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true, dynamicBullets: true }}
          loop={true}
          modules={[Autoplay, Pagination]}
        >
          {[1, 2, 3].map((num) => (
            <SwiperSlide key={num}>
              <motion.div
                className="h-64 bg-gray-800 rounded-xl shadow-lg flex items-center justify-center text-white text-2xl font-bold"
                whileHover={{ scale: 1.05 }}
              >
                Slider Image {num}
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
        <PrevArrow onClick={() => swiperRef.current?.slidePrev()} />
        <NextArrow onClick={() => swiperRef.current?.slideNext()} />
      </div>

      {/* Image Samples */}
      <div className="max-w-7xl mx-auto p-6 mt-10 relative z-30">
        <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <motion.div
              key={num}
              whileHover={{ scale: 1.05 }}
              className="h-48 bg-gray-700 rounded-lg shadow-md flex items-center justify-center text-gray-300 text-xl"
            >
              Image Holder {num}
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-8">
          <motion.a
            href="/my-works"
            whileHover={{ scale: 1.05 }}
            className="inline-block bg-yellow-400 text-black font-semibold py-3 px-6 rounded-full shadow-md hover:bg-yellow-300 transition"
          >
            Want to see more?
          </motion.a>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="max-w-5xl mx-auto mt-20 px-4 z-30 relative">
        <h2 className="text-3xl font-bold text-center mb-10">What Our Clients Say</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { name: 'Aryan', feedback: 'XP_Thumbnails made my gaming channel stand out!🔥' },
            { name: 'Meera', feedback: 'Super fast delivery and creative ideas. Loved the work!' },
            { name: 'Jay', feedback: 'Their thumbnails boosted my CTR by 40%. Legit amazing.' },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-800 p-6 rounded-xl shadow-md"
            >
              <p className="text-gray-300 italic mb-4">"{item.feedback}"</p>
              <p className="text-blue-400 font-semibold">— {item.name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-20 py-16 px-6 text-center shadow-xl relative z-30">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Like What You See?</h2>
        <p className="text-lg mb-6 text-gray-300">Get in touch now to explore our pricing & packages!</p>
        <motion.a
          href="/get-started"
          whileHover={{ scale: 1.05 }}
          className="inline-block bg-yellow-400 text-black font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-300 transition"
        >
          Book Us Now
        </motion.a>
      </div>

      {/* Footer */}
      <footer className="mt-20 py-8 text-center text-gray-500 text-sm border-t border-gray-700 bg-black relative z-30">
        © {new Date().getFullYear()} XP_THUMBNAILS. All rights reserved.
      </footer>
    </div>
  );
}