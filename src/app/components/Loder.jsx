'use client';

import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <motion.div
        className="flex space-x-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.span
          className="w-4 h-4 bg-green-600 rounded-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
        />
        <motion.span
          className="w-4 h-4 bg-green-600 rounded-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
        />
        <motion.span
          className="w-4 h-4 bg-green-600 rounded-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
        />
      </motion.div>
    </div>
  );
}
