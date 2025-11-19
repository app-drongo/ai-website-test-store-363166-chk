'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface NavigationItem {
  label: string;
  href: string;
  section?: string;
}

const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/', section: 'hero' },
  { label: 'Products', href: '/', section: 'products' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useSmartNavigation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item: NavigationItem) => {
    if (item.section) {
      navigate(`#${item.section}`);
    } else {
      navigate(item.href);
    }
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Button
              variant="ghost"
              className="text-xl font-bold text-foreground hover:text-primary p-0 h-auto"
              onClick={() => navigate('/')}
            >
              <span data-editable="logo">Brand</span>
            </Button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="text-foreground hover:text-primary hover:bg-accent/50 px-3 py-2 text-sm font-medium transition-colors duration-200"
                  onClick={() => handleNavClick(item)}
                >
                  <span data-editable={`nav-${item.label.toLowerCase()}`}>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
              onClick={() => navigate('#products')}
            >
              <span data-editable="cta-button">Get Started</span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="text-foreground hover:text-primary hover:bg-accent/50 p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-96 opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-md border-t border-border">
            {navigationItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start text-foreground hover:text-primary hover:bg-accent/50 px-3 py-2 text-base font-medium transition-colors duration-200"
                onClick={() => handleNavClick(item)}
              >
                <span data-editable={`nav-mobile-${item.label.toLowerCase()}`}>{item.label}</span>
              </Button>
            ))}

            {/* Mobile CTA Button */}
            <div className="pt-4 pb-2">
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                onClick={() => {
                  navigate('#products');
                  setIsOpen(false);
                }}
              >
                <span data-editable="cta-button-mobile">Get Started</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
