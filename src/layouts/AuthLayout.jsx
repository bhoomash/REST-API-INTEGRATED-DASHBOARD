import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HexaVisionLogo } from '../components/common/Logo';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="sm:mx-auto sm:w-full sm:max-w-md flex justify-center mb-6"
      >
        <HexaVisionLogo size="lg" showText={true} />
      </motion.div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-300 rounded-2xl sm:px-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
