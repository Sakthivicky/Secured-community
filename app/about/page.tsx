"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-b from-yellow-50 to-white py-24 relative overflow-hidden"
      >
        <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
        {/* Animated turmeric-inspired floating shapes */}
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-40 right-32 w-24 h-24 bg-yellow-400/30 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [20, -20, 20], rotate: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 left-32 w-32 h-32 bg-yellow-300/20 rounded-full blur-xl"
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
              }}
              className="absolute w-3 h-3 bg-yellow-500 rounded-full"
              style={{
                left: `${10 + i * 6}%`,
                top: `${20 + (i % 5) * 12}%`,
              }}
            />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-8 text-center">
          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium">
            About SecUErd
          </span>

          <h1 className="text-6xl md:text-7xl font-black mt-8">
            Building Erode's
            <span className="text-yellow-500"> Cybersecurity Ecosystem</span>
          </h1>

          <p className="mt-8 text-xl text-gray-600 max-w-4xl mx-auto">
            SecUErd is a community-driven initiative created to connect cybersecurity students,
            professionals, researchers, bug bounty hunters, and enthusiasts across Erode and surrounding regions.
          </p>
          {/* Handloom-inspired animated divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
            className="mt-12 mx-auto w-80 h-2 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 rounded-full"
          />
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            {['VAPT','SOC','OSINT','Cloud','Forensics','Bug Bounty','DevSecOps','Threat Hunting'].map((item, i) => (
              <motion.span
                key={item}
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
                className="text-yellow-700/60 font-semibold"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="py-24"
      >
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-5xl font-bold text-center mb-16">Why SecUErd?</h2>

          <div className="bg-yellow-50 rounded-3xl p-10 md:p-16">
            <p className="text-xl text-gray-700 leading-relaxed">
              Erode already has talented cybersecurity professionals, students,
              researchers, bug bounty hunters, and security teams.
            </p>

            <p className="text-xl text-gray-700 leading-relaxed mt-8">
              However, many people are unaware that cybersecurity opportunities,
              professionals, and growing security teams already exist within Erode itself.
            </p>

            <p className="text-xl text-gray-700 leading-relaxed mt-8">
              SecUErd was created to bridge this gap by bringing together the cybersecurity ecosystem of Erode.
            </p>
          </div>
        </div>
      </motion.section>

      <div className="h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent max-w-5xl mx-auto" />

      <section className="py-24 bg-yellow-50">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-bold">Our Mission</h2>

          <p className="mt-10 text-2xl text-gray-700">
            To build a strong cybersecurity community in Erode where students,
            professionals, and enthusiasts can learn, network, share opportunities,
            and grow together.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-5xl font-bold text-center mb-16">
            What Value Are We Providing?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'Skill Development',
              'Cybersecurity Awareness',
              'Networking',
              'Career Opportunities',
              'Expert Sessions',
              'Cybersecurity Updates'
            ].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -10, scale: 1.03, rotate: 1 }}
                className="bg-white border border-yellow-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-bold">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-black text-white text-center">
        <h2 className="text-5xl font-bold">Our Goal</h2>

        <p className="mt-8 text-2xl text-gray-300 max-w-4xl mx-auto px-8">
          To make Erode recognized as a city with a strong cybersecurity community.
        </p>

        {/* Animated spinning ring above Learn@127.0.0.1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="mx-auto mb-8 w-24 h-24 border-4 border-yellow-400/30 border-t-yellow-400 rounded-full"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-12 text-yellow-400 text-4xl font-black"
        >
          Learn@127.0.0.1
        </motion.div>

        <p className="mt-4 text-gray-400 text-xl">
          Learn Locally. Grow Globally.
        </p>

        <div className="relative w-80 h-80 mx-auto mt-16">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-yellow-500 text-black px-6 py-3 rounded-full font-bold">
              SecUErd
            </div>
          </div>

          {['Jobs','Mentors','Learning','Research','Awareness','Community'].map((item, i) => (
            <motion.div
              key={item}
              animate={{ rotate: 360 }}
              transition={{ duration: 15 + i * 2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0"
            >
              <div
                className="absolute bg-white text-black px-3 py-1 rounded-full text-sm"
                style={{
                  top: `${10 + i * 10}%`,
                  left: `${70 - i * 5}%`,
                }}
              >
                {item}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Inspired by Erode section */}
      <section className="py-24 bg-yellow-50 overflow-hidden">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-bold mb-12">
            Inspired by Erode
          </h2>

          <div className="flex justify-center mb-12 gap-2 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: i % 2 === 0 ? [-10, 10, -10] : [10, -10, 10] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-20 bg-yellow-400 rounded-full"
              />
            ))}
          </div>

          <div className="flex justify-center gap-12 flex-wrap">
            <motion.div
              animate={{ x: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              🧵 Handloom Heritage
            </motion.div>

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              🌿 Turmeric Capital
            </motion.div>

            <motion.div
              animate={{ x: [10, -10, 10] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              🛡️ Cybersecurity Future
            </motion.div>
          </div>
        </div>
      </section>
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-20, -300],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 10 + i,
              repeat: Infinity,
            }}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
            style={{
              left: `${i * 4}%`,
              bottom: '-20px',
            }}
          />
        ))}
      </div>
    </div>
  );
}