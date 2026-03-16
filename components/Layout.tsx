import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import FluidBackground from './FluidBackground';
import { SpotifyIcon, AppleMusicIcon, InstagramIcon, FacebookIcon, TwitterIcon, TikTokIcon } from './SocialIcons';

const SOCIAL_LINKS = [
  { name: 'Spotify', icon: SpotifyIcon, url: '#' },
  { name: 'Apple Music', icon: AppleMusicIcon, url: '#' },
  { name: 'Instagram', icon: InstagramIcon, url: 'https://www.instagram.com/tejirisonics/' },
  { name: 'Facebook', icon: FacebookIcon, url: '#' },
  { name: 'Twitter', icon: TwitterIcon, url: '#' },
  { name: 'TikTok', icon: TikTokIcon, url: 'https://www.tiktok.com/@tejirisonics' },
];

const MENU_ITEMS = [
  { label: 'Visual Diary', id: 'visual-diary', path: '/' },
  { label: 'Selected Works', id: 'selected-works', path: '/' },
  { label: 'DIY MUSICIAN', id: 'diy-musician', path: '/diy-musician' },
  { label: 'The Story', id: 'the-story', path: '/' },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item: typeof MENU_ITEMS[0]) => {
    setMobileMenuOpen(false);
    if (location.pathname === item.path && item.id) {
      const element = document.getElementById(item.id);
      if (element) {
        const headerOffset = 84;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    } else {
      navigate(item.path);
      // If it's a hash link on another page, we might need a delay or a separate effect
      if (item.id) {
        setTimeout(() => {
          const element = document.getElementById(item.id);
          if (element) {
            const headerOffset = 84;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        }, 100);
      }
    }
  };

  return (
    <div className="relative min-h-screen text-[#EAE9E5] selection:bg-[#7D8A74] selection:text-white overflow-x-hidden bg-[#121110]">
      <FluidBackground />
      
      <nav className="fixed top-0 left-0 right-0 z-40 h-[84px] transition-all duration-500">
        <div className="absolute inset-0 flex h-full pointer-events-none">
          <motion.div 
            className="bg-[#5D534A] border-r border-white/5 h-full"
            animate={{ 
              width: '20%',
              opacity: isMobile && isScrolled ? 0 : 1
            }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div 
            className="bg-[#74685E] border-r border-white/5 h-full"
            animate={{ 
              width: '60%',
              opacity: isScrolled ? 0 : 1 
            }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div 
            className="bg-[#8B7D72] h-full"
            animate={{ 
              width: '20%',
              opacity: isMobile && isScrolled ? 0 : 1
            }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          />
        </div>

        <div className="relative z-10 h-full grid grid-cols-[25%_50%_25%] md:grid-cols-[20%_60%_20%] pointer-events-none">
          <div className="flex items-center justify-center px-2 h-full pointer-events-auto overflow-hidden">
            <Link 
              to="/"
              className="font-heading text-[8px] sm:text-[9px] md:text-[10px] lg:text-[12px] font-bold tracking-widest text-[#EAE9E5] cursor-pointer leading-tight text-center w-full break-words md:break-normal"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <motion.div animate={{ opacity: isMobile && isScrolled ? 0 : 1 }}>
                TEJIRI<br className="sm:hidden"/>SONICS
              </motion.div>
            </Link>
          </div>

          <div className="flex items-center justify-center h-full pointer-events-auto overflow-hidden">
            <motion.div 
              className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-6 lg:gap-12 w-full"
              animate={{ opacity: isScrolled ? 0 : 1, y: isScrolled ? -10 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ pointerEvents: isScrolled ? 'none' : 'auto' }}
            >
              {MENU_ITEMS.map((item) => (
                <button 
                  key={item.label} 
                  onClick={() => handleNavClick(item)}
                  className="hover:text-[#A68A64] transition-colors text-[#EAE9E5] cursor-pointer bg-transparent border-none whitespace-nowrap text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs font-bold tracking-[0.1em] md:tracking-[0.2em] uppercase"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center md:justify-end px-4 md:px-8 h-full pointer-events-auto">
            <AnimatePresence mode="wait">
                {!isScrolled ? (
                  <motion.button
                    key="contact-btn"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={() => {
                        if (location.pathname === '/') {
                            const el = document.getElementById('contact');
                            if (el) window.scrollTo({ top: el.offsetTop - 84, behavior: 'smooth' });
                        } else {
                            navigate('/');
                            setTimeout(() => {
                                const el = document.getElementById('contact');
                                if (el) window.scrollTo({ top: el.offsetTop - 84, behavior: 'smooth' });
                            }, 100);
                        }
                    }}
                    className="text-[9px] sm:text-[10px] md:text-[10px] lg:text-xs font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] hover:text-[#A68A64] transition-colors whitespace-nowrap"
                  >
                    Contact
                  </motion.button>
                ) : (
                  <motion.button 
                    key="menu-icon"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-[#EAE9E5] flex items-center justify-center p-2 rounded-full bg-transparent md:bg-transparent"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  >
                     {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                  </motion.button>
                )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[#121110]/95 backdrop-blur-md pt-[84px] flex flex-col"
          >
             <nav className="flex-1 flex flex-col items-center justify-center gap-10">
              {MENU_ITEMS.map((item, i) => (
                <motion.button
                  key={item.label}
                  custom={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleNavClick(item)}
                  className="text-4xl font-heading font-bold text-[#EAE9E5] hover:text-[#A68A64] transition-colors uppercase tracking-tight text-center leading-none"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
            
            <div className="pb-12 flex flex-col items-center gap-8">
               <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => {
                      setMobileMenuOpen(false);
                      if (location.pathname === '/') {
                          const el = document.getElementById('contact');
                          if (el) window.scrollTo({ top: el.offsetTop - 84, behavior: 'smooth' });
                      } else {
                          navigate('/');
                          setTimeout(() => {
                              const el = document.getElementById('contact');
                              if (el) window.scrollTo({ top: el.offsetTop - 84, behavior: 'smooth' });
                          }, 100);
                      }
                  }}
                  className="text-lg font-heading font-bold text-[#A68A64] uppercase tracking-[0.2em] hover:text-[#EAE9E5] transition-colors"
                >
                  Contact
                </motion.button>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex gap-8"
                >
                  {SOCIAL_LINKS.filter(s => ['Instagram', 'TikTok', 'Twitter'].includes(s.name)).map((social) => (
                    <a 
                      key={social.name} 
                      href={social.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#EAE9E5]/50 hover:text-[#EAE9E5] transition-colors"
                    >
                      <div className="w-6 h-6">
                        <social.icon size="100%" />
                      </div>
                    </a>
                  ))}
                </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen">
        {children}
      </main>

      <footer id="contact" className="relative z-10 border-t border-[#EAE9E5]/10 py-16 md:py-24 bg-[#0f0e0d]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-12">
          <div className="space-y-6">
             <div className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-[#EAE9E5]">TEJIRI SONICS</div>
             <div className="flex flex-col gap-2 text-sm text-gray-500 font-mono">
               <a href="mailto:booking@tejirisonics.com" className="hover:text-[#A68A64] transition-colors">booking@tejirisonics.com</a>
               <a href="mailto:mgmt@tejirisonics.com" className="hover:text-[#A68A64] transition-colors">mgmt@tejirisonics.com</a>
             </div>
          </div>
          
          <div className="flex flex-col justify-between items-start md:items-end gap-8">
            <div className="flex gap-6 items-center">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#BF6849] transition-colors group"
                  aria-label={social.name}
                >
                  <div className="w-5 h-5 md:w-6 md:h-6">
                    <social.icon size="100%" />
                  </div>
                </a>
              ))}
            </div>
            <div className="text-[#EAE9E5]/20 text-xs font-mono uppercase tracking-widest">
              © 2025 Tejiri Sonics. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
