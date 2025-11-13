import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { Link } from 'react-router-dom';

interface Image {
  id: number;
  image_url: string;
}

const Home: React.FC = () => {
  const [featuredImages, setFeaturedImages] = useState<Image[]>([]);

  useEffect(() => {
    getFeaturedImages();
  }, []);

  const getFeaturedImages = async () => {
    const { data, error } = await supabase
      .from('images')
      .select('*')
      .eq('is_featured', true)
      .limit(3);
    if (error) {
      console.error('Error fetching featured images:', error);
    } else {
      setFeaturedImages(data);
    }
  };

  const scrollToFeatured = () => {
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Luxury Apartment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-8 md:px-16">
          <div className="max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 leading-tight tracking-tight">
                Where Luxury
                <span className="block mt-2 text-amber-400">Meets Comfort</span>
              </h2>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light tracking-wide"
            >
              Discover extraordinary apartments crafted for those who appreciate the finest things in life
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/gallery"
                className="bg-amber-500 hover:bg-amber-600 text-gray-900 px-12 py-4 text-lg font-medium transition-all duration-300 shadow-2xl hover:shadow-amber-500/50 rounded-lg inline-block"
              >
                Explore Gallery
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white/80 text-white hover:bg-white hover:text-gray-900 px-12 py-4 text-lg backdrop-blur-sm transition-all duration-300 rounded-lg inline-block"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer"
          onClick={scrollToFeatured}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/60 hover:text-white transition-colors"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Apartments */}
      <section id="featured" className="py-32 px-8 md:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-amber-600 text-sm tracking-[0.3em] uppercase mb-4 font-medium">Featured Collection</p>
            <h2 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight">
              Exceptional Apartments
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              Handpicked residences that redefine luxury living
            </p>
          </motion.div>

          {featuredImages.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={image.image_url}
                      alt="Featured Apartment"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500">
              <p>No featured apartments available</p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-16"
          >
            <Link
              to="/gallery"
              className="inline-block border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-12 py-4 text-lg transition-all duration-300 rounded-lg"
            >
              View All Apartments
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
