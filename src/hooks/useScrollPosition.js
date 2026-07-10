import { useState, useEffect } from 'react';

/**
 * Custom hook to track scroll position
 * Used for navbar background transitions and parallax effects
 */
const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [prevScroll, setPrevScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrollDirection(currentScroll > prevScroll ? 'down' : 'up');
      setPrevScroll(currentScroll);
      setScrollPosition(currentScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScroll]);

  return { scrollPosition, scrollDirection };
};

export default useScrollPosition;
