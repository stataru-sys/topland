// Scroll reveal observer
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Detect touch / coarse pointer (disables hover-only effects on mobile)
const isTouchDevice = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
};

// 3D tilt hook for cards
function useTilt(ref, strength = 8) {
  React.useEffect(() => {
    if (isTouchDevice()) return;
    const el = ref.current;
    if (!el) return;
    let raf;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * strength;
      const ry = (x - 0.5) * strength;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = '';
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [ref, strength]);
}

// Cursor spotlight
function CursorSpot() {
  const ref = React.useRef(null);
  const [enabled] = React.useState(() => !isTouchDevice());
  React.useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled]);
  if (!enabled) return null;
  return <div className="cursor-spot" ref={ref} />;
}

// Animated counter
function useCountUp(target, duration = 1600, trigger = true) {
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!trigger) return;
    let raf, start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
      else setVal(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, trigger]);
  return val;
}

function useInView(ref, options = { threshold: 0.2 }) {
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

function TiltCard({ className = '', children, strength = 7, style }) {
  const ref = React.useRef(null);
  useTilt(ref, strength);
  return (
    <div ref={ref} className={`tilt ${className}`} style={style}>
      <div className="tilt-inner">{children}</div>
      <div className="tilt-glow" />
    </div>
  );
}

Object.assign(window, { useReveal, useTilt, CursorSpot, useCountUp, useInView, TiltCard });
