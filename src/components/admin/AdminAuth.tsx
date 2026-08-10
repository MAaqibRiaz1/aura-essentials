import React, { useState } from 'react';
import { useStore } from '../../lib/store';
import GlowingButton from '../ui/GlowingButton';
import { motion } from 'framer-motion';

interface AdminAuthProps {
  children: React.ReactNode;
}

export default function AdminAuth({ children }: AdminAuthProps) {
  const { isAdminAuth, authenticateAdmin } = useStore();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authenticateAdmin(passcode)) {
      setError('');
    } else {
      setError('Invalid passcode');
    }
  };

  if (isAdminAuth) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen pt-24 px-6 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 w-full max-w-md rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg"
      >
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Admin Access</h2>
        <p className="text-gray-400 text-center mb-6">Enter passcode to continue</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Passcode"
              className="input-glass w-full bg-white/5 border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-[#8A2BE2]"
            />
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>
          
          <GlowingButton type="submit" className="w-full">
            Enter Dashboard
          </GlowingButton>
        </form>
      </motion.div>
    </div>
  );
}
