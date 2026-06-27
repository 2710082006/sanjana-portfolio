import  { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const requestRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only apply custom cursor on non-touch desktop screens
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) return;

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const updatePosition = () => {
      // Ring follows the cursor with ease/inertia
      const ease = 0.12;
      ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * ease;
      ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      requestRef.current = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', onMouseMove);
    requestRef.current = requestAnimationFrame(updatePosition);

    // Event delegation for cursor reactions
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.classList.contains('interactive-hover') ||
        target.getAttribute('role') === 'button';

      if (isInteractive) {
        if (ringRef.current) {
          ringRef.current.classList.add('scale-[1.8]', 'border-neonCyan', 'bg-neonCyan/5');
          ringRef.current.classList.remove('border-neonPurple/40');
        }
        if (dotRef.current) {
          dotRef.current.classList.add('bg-neonCyan', 'scale-75');
          dotRef.current.classList.remove('bg-neonPurple');
        }
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.classList.contains('interactive-hover') ||
        target.getAttribute('role') === 'button';

      if (isInteractive) {
        if (ringRef.current) {
          ringRef.current.classList.remove('scale-[1.8]', 'border-neonCyan', 'bg-neonCyan/5');
          ringRef.current.classList.add('border-neonPurple/40');
        }
        if (dotRef.current) {
          dotRef.current.classList.remove('bg-neonCyan', 'scale-75');
          dotRef.current.classList.add('bg-neonPurple');
        }
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <>
      {/* Small Core Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 -ml-[5px] -mt-[5px] bg-neonPurple rounded-full pointer-events-none z-50 transition-colors duration-300 ease-out will-change-transform hidden lg:block"
      />
      {/* Floating Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 -ml-[18px] -mt-[18px] border border-neonPurple/40 rounded-full pointer-events-none z-50 transition-all duration-300 ease-out will-change-transform hidden lg:block shadow-[0_0_12px_rgba(127,0,255,0.15)]"
      />
    </>
  );
}
