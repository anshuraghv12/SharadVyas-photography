import { Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar = ({ searchQuery, onSearchChange }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-black sticky top-0 z-40 border-b border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Left side - Logo and Navigation */}
          <div className="flex items-center space-x-4 md:space-x-8">
            <Link to="/" className="flex items-center flex-shrink-0">
              <img
                src="/assets/vyasjilogonew.png"
                alt="Vyasji Logo"
                className="h-8 sm:h-10 w-auto object-contain block"
                onError={(e) => {
                  console.error("Logo not found. Check if the file is in the ROOT public folder.");
                }}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              <Link to="/" className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition">
                 Home
              </Link>
              <Link to="/about" className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition">
                About the Artist
              </Link>
              <Link to="/gallery" className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition">
                Photo Gallery
              </Link>
              <Link to="/video-gallery" className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition">
                Video Gallery
              </Link>
              <Link to="/contact" className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition">
                Contact
              </Link>
            </div>
          </div>

          {/* Right side - Search and Mobile Menu Toggle */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Desktop Search */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search assets..."
                className="w-64 xl:w-80 pl-10 pr-4 py-2 bg-gray-800 text-gray-100 text-sm rounded-lg border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            
            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-gray-800 transition"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800">
            {/* Mobile Search */}
            <div className="relative mt-4 mb-3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search assets..."
                className="w-full pl-10 pr-4 py-2 bg-gray-800 text-gray-100 text-sm rounded-lg border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Mobile Navigation Links */}
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About the Artist
              </Link>
              <Link 
                to="/gallery" 
                className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Photo Gallery
              </Link>
              <Link 
                to="/video-gallery" 
                className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Video Gallery
              </Link>
              <Link 
                to="/contact" 
                className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};