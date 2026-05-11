import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";
import React from "react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About Me", href: "/about" },
    { name: "Audiovisual", href: "/audiovisual" },
    { name: "Audio & Podcast", href: "/audio-podcast" },
    { name: "Photography Gallery", href: "/photography" },
    { name: "Articles & Reading", href: "/articles" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md py-4 shadow-[0_1px_0_0_rgba(0,0,0,0.05)] text-black"
          : "bg-transparent py-6 text-black"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className={`text-xl md:text-2xl font-bold tracking-tighter uppercase z-50 relative ${
          mobileMenuOpen ? "text-black" : "text-black"
        }`}>
          Sofía Falero
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center">
          {navLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              <Link
                to={link.href}
                className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-gray-500 text-black`}
              >
                {link.name}
              </Link>
              {index < navLinks.length - 1 && (
                <span className="text-black/30">|</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden z-50 p-2 relative text-black hover:text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8 text-black"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold tracking-tighter uppercase hover:text-gray-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}