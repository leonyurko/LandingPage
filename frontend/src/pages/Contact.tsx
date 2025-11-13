import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="relative h-[40vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
          alt="Contact"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-amber-400 text-sm tracking-[0.3em] uppercase mb-4 font-medium">Get in Touch</p>
            <h1 className="text-5xl md:text-7xl font-light text-white tracking-tight">Contact Us</h1>
          </motion.div>
        </div>
      </div>

      {/* Contact Section */}
      <section className="py-32 px-8 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-12">Contact Information:</h2>
          <img
            src="/whatsapp_cropped.jpg"
            alt="Contact"
            className="inline-block max-w-xs w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;
