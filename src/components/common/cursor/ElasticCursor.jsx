import { useEffect, useRef, useState } from "react";

const ElasticCursor = () => {
  const innerRef = useRef(null);
  const outerRef = useRef(null);

  const target = useRef({ x: 0, y: 0 });
  const outer = useRef({ x: 0, y: 0 });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const animate = () => {
      const spring = 0.09; // More spring = more bounce
      const friction = 0.85; // Lower = longer tail

      const dx = target.current.x - outer.current.x;
      const dy = target.current.y - outer.current.y;

      outer.current.x += dx * spring;
      outer.current.y += dy * spring;

      outer.current.vx = (outer.current.vx || 0) * friction + dx * spring;
      outer.current.vy = (outer.current.vy || 0) * friction + dy * spring;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outer.current.x}px, ${outer.current.y}px, 0)`;
      }
      requestAnimationFrame(animate);
    };

    animate();
    document.addEventListener("mousemove", handleMouseMove);

    const hoverTargets = document.querySelectorAll("[data-elastic]");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => setVisible(true));
      el.addEventListener("mouseleave", () => setVisible(false));
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", () => setVisible(true));
        el.removeEventListener("mouseleave", () => setVisible(false));
      });
    };
  }, []);

  return (
    <>
      <div
        ref={outerRef}
        className={`fixed hidden md:block top-0 left-0 w-12 h-12 rounded-full border-2 border-[#ff330f] pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={innerRef}
        className={`fixed hidden md:block top-0 left-0 w-3 h-3 rounded-full bg-[#ff330f] pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
};

export default ElasticCursor;
