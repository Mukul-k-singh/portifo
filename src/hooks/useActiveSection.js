import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to detect active section based on scroll position
 * Uses IntersectionObserver for performance
 */
const useActiveSection = (sectionIds, options = {}) => {
  const [activeSection, setActiveSection] = useState('');
  const observerRef = useRef(null);

  useEffect(() => {
    const { threshold = 0.3, rootMargin = '-80px 0px -50% 0px' } = options;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold, rootMargin }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observerRef.current.observe(element);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [sectionIds, options]);

  return activeSection;
};

export default useActiveSection;
