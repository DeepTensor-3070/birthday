import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Home',           href: '#hero' },
  { label: 'Memories',       href: '#gallery' },
  { label: 'Nicknames',      href: '#nicknames' },
  { label: 'Our Stories',    href: '#stories' },
  { label: 'Birthday Letter',href: '#letter' },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const handleClick = (e, href) => {
    e.preventDefault();
    scrollTo(href);
    setOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background:   'rgba(247,220,229,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(217,148,170,0.3)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <span className="font-handwritten text-xl" style={{ color: '#89566B', fontWeight: 700 }}>
          🎀 Himmo's Day ♡
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 list-none m-0 p-0">
          {LINKS.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={e => handleClick(e, l.href)}
                className="font-sans-custom text-sm font-medium transition-all duration-200"
                style={{ color: '#89566B', textDecoration: 'none' }}
                onMouseEnter={e => { e.target.style.color = '#D994AA'; e.target.style.textDecoration = 'underline'; }}
                onMouseLeave={e => { e.target.style.color = '#89566B'; e.target.style.textDecoration = 'none'; }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          style={{ color: '#89566B', background: 'rgba(217,148,170,0.2)', border: 'none', cursor: 'pointer' }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ background: 'rgba(247,220,229,0.98)', borderBottom: '1px solid rgba(217,148,170,0.3)' }}
          >
            <ul className="list-none m-0 p-0 px-4 pb-4 flex flex-col gap-3">
              {LINKS.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={e => handleClick(e, l.href)}
                    className="font-handwritten text-lg block py-2 px-3 rounded-lg"
                    style={{
                      color:      '#89566B',
                      textDecoration: 'none',
                      background: 'rgba(217,148,170,0.12)',
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
