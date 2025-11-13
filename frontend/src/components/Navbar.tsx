import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { supabase } from '../supabaseClient';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const { session } = useAuth();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-8"
    >
      <Link to="/" className="text-white">
        <h1 className="text-2xl md:text-3xl font-light tracking-widest">
          LUXURY
          <span className="block text-xs md:text-sm mt-1 text-amber-400 tracking-[0.3em]">APARTMENTS</span>
        </h1>
      </Link>
      <ul className="flex items-center space-x-6">
        <li>
          <Link to="/gallery" className="text-white/90 hover:text-amber-400 transition duration-300 font-light">
            Gallery
          </Link>
        </li>
        <li>
          <Link to="/contact" className="text-white/90 hover:text-amber-400 transition duration-300 font-light">
            Contact
          </Link>
        </li>
        {!session ? (
          <li>
            <Link
              to="/login"
              className="border border-white/30 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm transition-all duration-300 px-6 py-2 rounded-lg font-light"
            >
              Login
            </Link>
          </li>
        ) : (
          <>
            <li>
              <Link to="/settings" className="text-white/90 hover:text-amber-400 transition duration-300 font-light">
                Settings
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="border border-white/30 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm transition-all duration-300 px-6 py-2 rounded-lg font-light"
              >
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
