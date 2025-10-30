import { useEffect, useState } from 'react';

const ReadMoreCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateMouse = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const show = () => setVisible(true);
    const hide = () => setVisible(false);

    document.addEventListener('mousemove', updateMouse);

    const hoverables = document.querySelectorAll('[data-readmore]');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', show);
      el.addEventListener('mouseleave', hide);
    });

    return () => {
      document.removeEventListener('mousemove', updateMouse);
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', show);
        el.removeEventListener('mouseleave', hide);
      });
    };
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 z-[9999] pointer-events-none ${
        visible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
      }`}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
      }}
    >
      <div className="bg-black text-white text-[10px] p-6 rounded-full font-semibold whitespace-nowrap">
        Read <br /> More
      </div>
    </div>
  );
};

export default ReadMoreCursor;

