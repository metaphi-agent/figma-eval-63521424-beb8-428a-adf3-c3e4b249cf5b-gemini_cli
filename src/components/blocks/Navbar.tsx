import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <img src="./assets/logo.svg" alt="Saasto Logo" className="h-8 md:h-10 transition-transform group-hover:scale-105" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          <a href="#" className="text-primary font-bold">Home</a>
          <a href="#" className="text-grey hover:text-primary font-semibold transition-colors">About us</a>
          <div className="flex items-center gap-1 group cursor-pointer relative">
            <span className="text-grey hover:text-primary font-semibold transition-colors">Services</span>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="group-hover:text-primary stroke-current text-grey transition-transform group-hover:rotate-180">
                <path d="M1 1L5 5L9 1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex items-center gap-1 group cursor-pointer relative">
             <span className="text-grey hover:text-primary font-semibold transition-colors">Blog</span>
             <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="group-hover:text-primary stroke-current text-grey transition-transform group-hover:rotate-180">
                <path d="M1 1L5 5L9 1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <a href="#" className="text-grey hover:text-primary font-semibold transition-colors">Contact us</a>
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" size="sm" className='font-bold text-primary'>Login</Button>
          <Button variant="primary" size="sm" className="bg-[#FF553E] hover:bg-[#ff4025] shadow-none">Sign up</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-dark p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white px-6 py-6 border-b border-gray-100 absolute w-full flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-2">
          <a href="#" className="text-primary font-bold text-lg">Home</a>
          <a href="#" className="text-grey font-semibold text-lg">About us</a>
          <a href="#" className="text-grey font-semibold text-lg">Services</a>
          <a href="#" className="text-grey font-semibold text-lg">Blog</a>
          <a href="#" className="text-grey font-semibold text-lg">Contact us</a>
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
             <Button variant="ghost" className="justify-start px-0 text-primary">Login</Button>
             <Button variant="primary" className="bg-[#FF553E] justify-center">Sign up</Button>
          </div>
        </div>
      )}
    </nav>
  );
};
