import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Life() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    let lastScrollTop = 0;
    
    const handleScroll = (e) => {
      const st = container.scrollTop;
      const sections = container.getElementsByTagName('section');
      const sectionHeight = window.innerHeight;
      
      // Determine scroll direction
      if (st > lastScrollTop) {
        // Scrolling down
        const nextSection = Math.ceil(st / sectionHeight) * sectionHeight;
        container.scrollTo({
          top: nextSection,
          behavior: 'smooth'
        });
      } else {
        // Scrolling up
        const prevSection = Math.floor(st / sectionHeight) * sectionHeight;
        container.scrollTo({
          top: prevSection,
          behavior: 'smooth'
        });
      }
      
      lastScrollTop = st;
    };

    container.addEventListener('scroll', handleScroll);
    
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="h-screen overflow-y-scroll scroll-smooth"
      style={{ scrollSnapType: 'y mandatory' }}
    >
      <section className="h-screen flex items-center justify-center scroll-snap-align-start bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white"
        >
          محتوای بخش اول
        </motion.div>
      </section>

      <section className="h-screen flex items-center justify-center scroll-snap-align-start bg-gray-900">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white"
        >
          محتوای بخش دوم
        </motion.div>
      </section>

      <section className="h-screen flex items-center justify-center scroll-snap-align-start bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white"
        >
          محتوای بخش سوم
        </motion.div>
      </section>
    </div>
  );
}