import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? 'glass-effect h-16' : 'bg-surface h-20'
      } shadow-[0px_4px_20px_rgba(15,23,42,0.05)]`}
    >
      <div className="flex justify-between items-center px-margin-desktop w-full max-w-container-max mx-auto h-full">
        <Link to="/" className="text-display-lg-mobile font-bold text-primary">DriveTrust</Link>
        <div className="hidden md:flex items-center gap-8">
          {/* <a className="text-body-md text-secondary hover:text-primary transition-colors" href="#">Inventory</a>
          <a className="text-body-md text-secondary hover:text-primary transition-colors" href="#">Financing</a>
          <a className="text-body-md text-secondary hover:text-primary transition-colors" href="#">Sell/Trade</a>
          <a className="text-body-md text-secondary hover:text-primary transition-colors" href="#">Reviews</a> */}
        </div>
        <div className="flex items-center gap-4">
          <Link to="/admin/login" className="p-2 text-secondary hover:bg-surface-container-low rounded-full transition-colors" title="Admin">
            <span className="material-symbols-outlined">lock</span>
          </Link>
          <button className="p-2 text-secondary hover:bg-surface-container-low rounded-full transition-colors">
            <span className="material-symbols-outlined">person</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
