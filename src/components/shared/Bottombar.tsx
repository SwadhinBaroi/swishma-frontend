import React from 'react';
import QuickLinks from './home/QuickLinks';

const Bottombar = () => {
  return (
    <>
      <QuickLinks />
      <footer className="w-full bg-[#082C14]">
        <div className="max-w-[1152px] mx-auto px-6 lg:px-4 pt-10 pb-6.5">
          {/* Top Row */}
          <div className="flex items-center justify-between mb-3">
            {/* Left Logo */}
            <img
              src="/assets/icons/logo-body.svg"
              alt="Logo"
              className="w-[180px] h-auto"
            />

            {/* Right SVG Logos */}
            <div className="flex gap-4">
              <img
                src="/assets/icons/facebook.svg"
                alt="Facebook"
                className="h-7.5 w-7.5"
              />
              <img
                src="/assets/icons/instagram.svg"
                alt="Twitter"
                className="h-7.5 w-7.5"
              />
            </div>
          </div>

          {/* Bottom Text */}
          <div className="text-[16px] text-anotherWhite font-poppins font-normal space-y-3">
            <p>Ali Mounji Marketplaces AS © 2025</p>
            <p className="space-x-3 hidden md:block">
              <a href="#" className="hover:underline">
                Privacy Statement
              </a>
              <span>•</span>
              <a href="#" className="hover:underline">
                Sitemap
              </a>
              <span>•</span>
              <a href="#" className="hover:underline">
                Term
              </a>
              <span>•</span>
              <a href="#" className="hover:underline">
                Cookie settings
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Bottombar;
