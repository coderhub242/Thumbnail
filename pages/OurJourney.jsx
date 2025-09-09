// pages/our-journey.js

import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { motion } from 'framer-motion';
import { FaRocket, FaLaptopCode, FaPaintBrush, FaUsers, FaTrophy } from 'react-icons/fa';

export default function OurJourney() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 w-full z-50 bg-black bg-opacity-90 backdrop-blur-sm shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-center px-6 py-4 select-none">
          <span className="text-yellow-400 text-3xl mr-3">🎇</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-yellow-400">Our Journey</h1>
          <span className="text-yellow-400 text-3xl ml-3">🎇</span>
        </div>
      </motion.header>

      <div className="h-[100px]" />

      {/* Timeline Section */}
      <VerticalTimeline lineColor="#facc15">
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#1f2937', color: '#fff' }}
          contentArrowStyle={{ borderRight: '7px solid  #facc15' }}
          date="2021"
          iconStyle={{ background: '#facc15', color: '#000' }}
          icon={<FaRocket />}
        >
          <h3 className="vertical-timeline-element-title">Company Founded</h3>
          <p>XP_Thumbnails was born out of a passion for visuals and design innovation.</p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2022"
          iconStyle={{ background: '#facc15', color: '#000' }}
          icon={<FaPaintBrush />}
        >
          <h3 className="vertical-timeline-element-title">Thumbnail Revolution</h3>
          <p>Introduced eye-catching, custom thumbnails that boosted client engagement.</p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2023"
          iconStyle={{ background: '#facc15', color: '#000' }}
          icon={<FaLaptopCode />}
        >
          <h3 className="vertical-timeline-element-title">Animation Expansion</h3>
          <p>Ventured into animated thumbnails and motion graphic services.</p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2024"
          iconStyle={{ background: '#facc15', color: '#000' }}
          icon={<FaUsers />}
        >
          <h3 className="vertical-timeline-element-title">Community Building</h3>
          <p>Built a strong creator community and partnered with YouTube influencers.</p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2025"
          iconStyle={{ background: '#facc15', color: '#000' }}
          icon={<FaTrophy />}
        >
          <h3 className="vertical-timeline-element-title">Industry Recognition</h3>
          <p>Recognized as one of the top creative agencies in digital thumbnail design.</p>
        </VerticalTimelineElement>
      </VerticalTimeline>

      <div className="text-center mt-12 pb-12">
        <a
          href="/about-us"
          className="bg-yellow-400 text-black font-semibold px-5 py-3 rounded-full hover:bg-yellow-300 transition"
        >
          ← Back to About Us
        </a>
      </div>
    </div>
  );
}
