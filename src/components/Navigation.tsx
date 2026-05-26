import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
const LOGO_URL = "/Screenshot_2026-05-26_193619.png";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const navLinks = [
  {
    path: '/',
    label: 'HOME'
  },
  {
    path: '/about',
    label: 'ABOUT'
  },
  {
    path: '/gallery',
    label: 'GALLERY'
  }];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 pattern-adinkra">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src={LOGO_URL}
              alt="CYON Gbaja Logo"
              className="w-14 h-14 object-cover scale-110 transition-transform group-hover:scale-125"
              style={{
                mixBlendMode: 'multiply'
              }} />
            
            <div className="hidden sm:block">
              <div
                className="text-lg lg:text-xl font-bold text-[var(--color-deep-purple)] leading-tight"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Catholic Youth Organization of Nigeria
              </div>
              <div className="text-xs text-[var(--color-terracotta)] font-semibold tracking-wide">
                St. Anthony's Gbaja
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all ${isActive(link.path) ? 'text-[var(--color-terracotta)] bg-[var(--color-cream)]' : 'text-gray-700 hover:text-[var(--color-terracotta)] hover:bg-gray-50'}`}>
              
                {link.label}
              </Link>
            )}
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-6 py-2 bg-[var(--color-terracotta)] text-white rounded-md text-sm font-semibold hover:bg-[var(--color-deep-purple)] transition-colors shadow-md hover:shadow-lg">
              
              REGISTER NOW
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100">
            
            {isOpen ?
            <XIcon className="w-6 h-6" /> :

            <MenuIcon className="w-6 h-6" />
            }
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen &&
        <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) =>
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={`block px-4 py-2 rounded-md text-sm font-semibold ${isActive(link.path) ? 'text-[var(--color-terracotta)] bg-[var(--color-cream)]' : 'text-gray-700 hover:bg-gray-50'}`}>
            
                {link.label}
              </Link>
          )}
            <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-4 py-2 bg-[var(--color-terracotta)] text-white rounded-md text-sm font-semibold text-center">
            
              REGISTER NOW
            </a>
          </div>
        }
      </div>
    </nav>);

}