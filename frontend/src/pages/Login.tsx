import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { motion } from 'framer-motion';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Map username to email for Supabase auth
      const loginEmail = email.includes('@') ? email : `${email}@luxuryapartments.com`;
      
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password,
      });
      if (error) throw error;
      navigate('/');
    } catch (error: any) {
      alert(error.error_description || error.message);
    }
  };

  const handleSignup = async () => {
    try {
      const { error } = await supabase.auth.signUp({
        email: 'petroadmin@luxuryapartments.com',
        password: 'petro12345678',
        options: {
          emailRedirectTo: undefined,
        }
      });
      if (error) throw error;
      alert('Admin user created successfully! You can now login with username: petroadmin');
    } catch (error: any) {
      alert(error.error_description || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600607687644-aac4c119c737?w=1920&q=80"
          alt="Login"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80" />
      </div>

      {/* Login Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md px-8"
      >
        <div className="bg-white/10 backdrop-blur-lg p-12 rounded-2xl shadow-2xl border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-light text-white tracking-widest mb-2">LUXURY APARTMENTS</h1>
            <p className="text-amber-400 text-sm tracking-[0.3em] uppercase">Admin Access</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-white/80 text-sm font-light mb-2">
                Username
              </label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition backdrop-blur-sm font-light"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-white/80 text-sm font-light mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition backdrop-blur-sm font-light"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 text-white py-4 rounded-lg hover:bg-amber-600 transition-all duration-300 font-light tracking-wide shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
