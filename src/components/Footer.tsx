import React, { useState } from 'react';
import { Camera, Instagram, Facebook, Youtube, Twitter, ArrowRight } from 'lucide-react';

const PhotographyFooter = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert('Thank you for joining!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0a0a0a] text-gray-400 font-sans selection:bg-white selection:text-black">
      {/* Upper Section: Minimalist Branding & Newsletter */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          
          {/* Brand Identity */}
          <div className="max-w-sm space-y-4">
          <div className="flex items-center gap-3 group cursor-default">

            <img
              src="/assets/vyasjilogonew.png"
              alt="Sharad Vyas Logo"
              className="h-8 w-auto object-contain transition-all duration-500 group-hover:scale-105"
            />
          </div>

            <p className="text-sm leading-relaxed font-light italic">
              "Capturing the soul of every moment." Specializing in visual storytelling and premium event coverage.
            </p>
          </div>

          {/* Aesthetic Newsletter Input */}
          <div className="relative group w-full lg:max-w-md">
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                placeholder="Join the newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border-b border-white/20 px-0 py-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white transition-all duration-500 font-light"
              />
              <button 
                type="submit" 
                className="absolute right-0 p-2 text-white/40 hover:text-white transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            <p className="text-[10px] uppercase tracking-[0.2em] mt-2 opacity-40">Monthly updates • Exclusive projects</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-10"></div>

        {/* Lower Section: Socials & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Social Links - Clean & Uniform */}
          <div className="flex items-center gap-8">
            {[
              { Icon: Instagram, link: "#" },
              { Icon: Facebook, link: "#" },
              { Icon: Youtube, link: "#" },
              { Icon: Twitter, link: "#" }
            ].map(({ Icon, link }, index) => (
              <a 
                key={index} 
                href={link} 
                className="hover:text-white transition-all duration-300 transform hover:-translate-y-1"
              >
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </a>
            ))}
          </div>

          {/* Minimal Copyright */}
          <div className="text-[11px] uppercase tracking-[0.3em] font-medium opacity-50">
            © {currentYear} Sharad Vyas Photography <br/>Design & Developed By  Versai Technology
          </div>
        </div>
      </div>

      {/* Decorative Gradient Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-gray-900 via-gray-400/20 to-gray-900"></div>

    </footer>
  );
};

export default PhotographyFooter;