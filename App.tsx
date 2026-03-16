
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import DIYMusicianPage from './pages/DIYMusicianPage';

// Preloader Component
const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#121110]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ scale: 0, rotate: 45, opacity: 0 }}
        animate={{ 
          scale: [0, 1, 1, 100], 
          rotate: [45, 0, 0, 0],
          opacity: [0, 1, 1, 0] 
        }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.7, 1],
          ease: [0.76, 0, 0.24, 1] 
        }}
        onAnimationComplete={onComplete}
        className="text-[#EAE9E5]"
      >
        <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
           <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <Router>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/diy-musician" element={<DIYMusicianPage />} />
          </Routes>
        </Layout>
      )}
    </Router>
  );
};

export default App;
